<?php
/**
 * Template library — the endpoints behind the editor's Template Library button.
 *
 * Two sources, one contract. The templates that ship with the plugin are
 * answered from PHP (see BuiltIn), and anything published for this plugin on
 * the template server is appended after them. The library UI reads both through
 * the same shape and does not need to know which is which — so the built-ins
 * work offline and on day one, and remote templates arrive without a release.
 *
 * @package Portfolio_Block
 */

namespace PortfolioBlock\Templates;

if (!defined('ABSPATH')) {
	exit;
}

require_once PORTFOLIO_BLOCK_DIR_PATH . 'includes/Templates/Image.php';
require_once PORTFOLIO_BLOCK_DIR_PATH . 'includes/Templates/BuiltIn.php';

class Templates {

	/** The slug this plugin's templates are published under on the server. */
	const REMOTE_PLUGIN = 'portfolio-block';

	/** Where the shared template server lives. */
	const REMOTE_ROOT = 'https://templates.bplugins.com/wp-json/gutenberg-templates/v1';

	/** Nonce action shared by every endpoint here. */
	const NONCE = 'portfolio_block_template';

	/** How long a remote answer is reused before it is asked for again. */
	const CACHE_TTL = 6 * HOUR_IN_SECONDS;

	/** Limits for one list request, all above what the library asks for. */
	const MAX_PAGE     = 100;
	const MAX_PER_PAGE = 100;
	const MAX_SEARCH   = 50;

	/** Page sizes whose answers are kept: the library's grid, the default, the favorites. */
	const CACHED_PAGE_SIZES = [9, 12, 100];

	/**
	 * The plugin's options array. It holds one flag, `template_consent`: has an
	 * administrator connected the Template Library to the template server?
	 */
	const OPTIONS_KEY = 'portfolio_block_options';

	/**
	 * The bPlugins hosts online templates and their images are published on.
	 * A thumbnail anywhere else is not shown (see allowed_thumbnail()), and an
	 * image anywhere else is never downloaded on import (Image::is_valid_image()).
	 */
	const THUMBNAIL_HOSTS = ['templates.bplugins.com', 'forum.bplugins.com', 'csb.bplugins.com'];

	public function __construct() {
		add_action('enqueue_block_editor_assets', [$this, 'enqueue']);
		add_action('wp_ajax_portfolio_block_templates_main', [$this, 'templates_main']);
		add_action('wp_ajax_portfolio_block_templates', [$this, 'templates']);
		add_action('wp_ajax_portfolio_block_template_import', [$this, 'template_import']);
		add_action('wp_ajax_portfolio_block_template_counts', [$this, 'template_counts']);
		add_action('wp_ajax_portfolio_block_template_favorites', [$this, 'template_favorites']);
		add_action('wp_ajax_portfolio_block_template_consent', [$this, 'template_consent']);
	}

	/**
	 * Has an administrator connected the Template Library?
	 *
	 * Until then nothing is requested from the template server, from the
	 * browser or from here (WordPress.org guideline 7). A missing key means
	 * "not connected".
	 *
	 * @return bool
	 */
	public static function has_consent() {
		return !empty(((array) get_option(self::OPTIONS_KEY, []))['template_consent']);
	}

	/**
	 * Connect (allow=1) or disconnect (allow=0) the Template Library.
	 * Administrators only.
	 *
	 * @return void
	 */
	public function template_consent() {
		check_ajax_referer(self::NONCE, '_wpnonce');

		if (!current_user_can('manage_options')) {
			wp_send_json_error(__('Insufficient Permissions', 'portfolio-block'));
		}

		$options                     = (array) get_option(self::OPTIONS_KEY, []);
		$options['template_consent'] = '1' === sanitize_text_field(wp_unslash($_POST['allow'] ?? ''));
		update_option(self::OPTIONS_KEY, $options);

		wp_send_json_success(['granted' => self::has_consent()]);
	}

	/**
	 * The Template Library button, in the editor.
	 *
	 * The bundle only exists once bpl-tools ships the shared TemplateLibrary
	 * component — webpack.config.js leaves the entry out until then — so this
	 * checks for the built file rather than assuming it. The endpoints above
	 * work either way, which is what lets the front of it be added later.
	 *
	 * @return void
	 */
	public function enqueue() {
		if (!current_user_can('edit_posts')) {
			return;
		}

		$asset_path = PORTFOLIO_BLOCK_DIR_PATH . 'build/template-library.asset.php';

		if (!file_exists($asset_path)) {
			return;
		}

		$asset = include $asset_path;

		wp_enqueue_script(
			'portfolio-block-template-library',
			PORTFOLIO_BLOCK_DIR_URL . 'build/template-library.js',
			// wp-util is added by hand: the library talks to these endpoints
			// through wp.ajax, and @wordpress/scripts only detects @wordpress/*
			// imports when it writes the dependency list. Without it the shared
			// component logs "Please use wp-util as a dependency" and stops.
			array_merge($asset['dependencies'], ['wp-util']),
			$asset['version'],
			true
		);

		if (file_exists(PORTFOLIO_BLOCK_DIR_PATH . 'build/template-library.css')) {
			wp_enqueue_style(
				'portfolio-block-template-library',
				PORTFOLIO_BLOCK_DIR_URL . 'build/template-library.css',
				[],
				$asset['version']
			);
		}

		// One object on `window`: a property assignment cannot collide with
		// another script's global and cannot throw.
		wp_add_inline_script(
			'portfolio-block-template-library',
			'window.pfbTemplateLibrary = ' . wp_json_encode(
				[
					'nonce'   => wp_create_nonce(self::NONCE),
					'consent' => [
						'granted'  => self::has_consent(),
						'canGrant' => current_user_can('manage_options'),
					],
				]
			) . ';',
			'before'
		);

		wp_set_script_translations('portfolio-block-template-library', 'portfolio-block', PORTFOLIO_BLOCK_DIR_PATH . 'languages');
	}

	/**
	 * Nonce and capability, checked the same way by every endpoint.
	 *
	 * Each endpoint verifies the nonce itself and passes the result in, as
	 * `$this->guard(check_ajax_referer(self::NONCE, '_wpnonce', false))`. The
	 * check has to sit in the endpoint's own body: PHPCS / Plugin Check only
	 * look for it in the function that reads $_POST, not in a helper it calls.
	 *
	 * Ends the request itself when either fails, so a caller that returns from
	 * this has already passed both.
	 *
	 * @param int|false $nonce_ok What check_ajax_referer() returned.
	 * @return void
	 */
	private function guard($nonce_ok) {
		if (!$nonce_ok) {
			wp_send_json_error(__('Invalid Request', 'portfolio-block'));
		}

		if (!current_user_can('edit_posts')) {
			wp_send_json_error(__('Insufficient Permissions', 'portfolio-block'));
		}
	}

	/**
	 * @return string patterns|pages
	 */
	private function requested_type() {
		$type = sanitize_key(wp_unslash($_POST['type'] ?? 'patterns')); // phpcs:ignore WordPress.Security.NonceVerification.Missing -- every caller verifies the nonce first.

		return 'pages' === $type ? 'pages' : 'patterns';
	}

	/**
	 * A GET against the template server, cached.
	 *
	 * The answer changes rarely and the editor asks for it on every open, so
	 * without this the library would wait on a round trip each time — and every
	 * failure would be paid for again immediately.
	 *
	 * @param string $path  Path under REMOTE_ROOT.
	 * @param array  $query Query arguments.
	 * @param bool  $store Whether to keep the answer. False for a search or an
	 *                     unusual page, so requests cannot fill the options table.
	 *
	 * Nothing is requested until an administrator has connected the library:
	 * until then this answers null, as if the server could not be reached, and
	 * the endpoints answer with the built-in templates alone.
	 *
	 * @return object|array|null Decoded body, or null when the server could not be reached.
	 */
	private function remote($path, array $query = [], $store = true) {
		if (!self::has_consent()) {
			return null;
		}

		// add_query_arg() does not encode: a search such as "a&b" would add an argument.
		$url = add_query_arg(array_map('rawurlencode', $query), self::REMOTE_ROOT . '/' . ltrim($path, '/'));
		$key = 'portfolio_block_tpl_' . md5($url);

		$cached = $store ? get_transient($key) : false;

		if (false !== $cached) {
			return $this->without_pro($cached);
		}

		// An answer that is not kept cannot remember a failure under its own key,
		// so one shared flag stops a server that is down from being asked again
		// on every keystroke of a search.
		if (!$store && false !== get_transient('portfolio_block_tpl_down')) {
			return null;
		}

		// Our own user-agent: WordPress puts the site URL in its default one.
		$response = wp_remote_get(
			$url,
			[
				'timeout'    => 12,
				'user-agent' => 'PortfolioBlock/' . PORTFOLIO_BLOCK_PLUGIN_VERSION,
			]
		);

		if (is_wp_error($response) || 200 !== (int) wp_remote_retrieve_response_code($response)) {
			// Remembered briefly so a server that is down is not asked again on
			// every keystroke, but not so long that a fix goes unnoticed.
			if ($store) {
				set_transient($key, null, MINUTE_IN_SECONDS * 5);
			} elseif (is_wp_error($response) || 500 <= (int) wp_remote_retrieve_response_code($response)) {
				set_transient('portfolio_block_tpl_down', 1, MINUTE_IN_SECONDS * 5);
			}

			return null;
		}

		// Cleaned before it is stored: the cache holds only known, sanitized fields.
		$body = self::sanitize_remote_body(json_decode(wp_remote_retrieve_body($response)));

		if ($store) {
			set_transient($key, $body, self::CACHE_TTL);
		}

		return $this->without_pro($body);
	}

	/**
	 * Clean an answer from the template server: keep the fields the library
	 * uses, each sanitized for what it holds, and drop everything else.
	 *
	 * @param mixed $body Decoded response body.
	 * @return object|null Null when the answer is not in a shape the library knows.
	 */
	private static function sanitize_remote_body($body) {
		if (!is_object($body)) {
			return null;
		}

		$clean = new \stdClass();

		if (isset($body->count)) {
			$clean->count = absint($body->count);
		}

		if (isset($body->patterns) && is_array($body->patterns)) {
			$clean->patterns = array_map([self::class, 'sanitize_remote_pattern'], array_values(array_filter($body->patterns, 'is_object')));
		}

		foreach (['patterns-category', 'pages-category'] as $taxonomy) {
			if (!isset($body->{$taxonomy}) || !is_array($body->{$taxonomy})) {
				continue;
			}

			$clean->{$taxonomy} = [];

			foreach ($body->{$taxonomy} as $category) {
				if (!is_object($category) || !isset($category->name) || !is_string($category->name)) {
					continue;
				}

				$clean->{$taxonomy}[] = (object) [
					'name'  => sanitize_title($category->name),
					'label' => sanitize_text_field(isset($category->label) && is_string($category->label) ? $category->label : $category->name),
					'count' => absint($category->count ?? 0),
				];
			}
		}

		return $clean;
	}

	/**
	 * Clean one template from the template server. Only the fields the answer
	 * has are kept: the count requests ask for the ID and categories alone.
	 *
	 * @param object $pattern A template, as the server sent it.
	 * @return object
	 */
	private static function sanitize_remote_pattern($pattern) {
		$clean = new \stdClass();

		if (isset($pattern->ID)) {
			$clean->ID = absint($pattern->ID);
		}

		if (isset($pattern->title)) {
			$clean->title = is_string($pattern->title) ? sanitize_text_field($pattern->title) : '';
		}

		// Lists of slugs (category, type) and of words (keywords).
		foreach (['category' => 'sanitize_title', 'type' => 'sanitize_title', 'keywords' => 'sanitize_text_field'] as $field => $sanitize) {
			if (isset($pattern->{$field})) {
				$clean->{$field} = array_values(array_map($sanitize, array_filter((array) $pattern->{$field}, 'is_string')));
			}
		}

		foreach (['thumbnail', 'url', 'preview_url'] as $field) {
			if (isset($pattern->{$field})) {
				$clean->{$field} = is_string($pattern->{$field}) ? esc_url_raw($pattern->{$field}, ['http', 'https']) : '';
			}
		}

		if (isset($pattern->original_content)) {
			$clean->original_content = self::sanitize_template_content($pattern->original_content);
		}

		return $clean;
	}

	/**
	 * Drop the server's pro templates from a response.
	 *
	 * The template server also lists templates made for the premium version.
	 * This free plugin holds no Pro content waiting for a licence (WordPress.org
	 * guideline 5), so it never shows them: every template in its library can
	 * be imported.
	 *
	 * @param mixed $body Decoded response body.
	 * @return mixed The same body, without pro templates.
	 */
	private function without_pro($body) {
		if (!is_object($body) || !isset($body->patterns) || !is_array($body->patterns)) {
			return $body;
		}

		$body = clone $body;

		$body->patterns = array_values(
			array_filter(
				$body->patterns,
				static function ($pattern) {
					$categories = isset($pattern->category) && is_array($pattern->category) ? $pattern->category : [];

					return !in_array('pro', $categories, true);
				}
			)
		);

		return $body;
	}

	/* --------------------------------------------------------- endpoints */

	/**
	 * The category list for the sidebar.
	 *
	 * @return void
	 */
	public function templates_main() {
		$this->guard(check_ajax_referer(self::NONCE, '_wpnonce', false));

		$type        = $this->requested_type();
		$taxonomy    = 'patterns' === $type ? 'patterns-category' : 'pages-category';
		$categories  = 'patterns' === $type ? BuiltIn::categories() : [];
		$known_slugs = wp_list_pluck($categories, 'name');

		$body = $this->remote("taxonomy/taxonomies/plugin,type,{$taxonomy}");

		if ($body && isset($body->{$taxonomy}) && is_array($body->{$taxonomy})) {
			$remote_slugs = $this->remote_category_slugs($type);

			foreach ($body->{$taxonomy} as $category) {
				// Only categories that actually hold a template for this plugin,
				// and never a second copy of one the built-ins already offer.
				if (!isset($category->name) || in_array($category->name, $known_slugs, true) || !in_array($category->name, $remote_slugs, true)) {
					continue;
				}

				$categories[]  = $category;
				$known_slugs[] = $category->name;
			}
		}

		wp_send_json_success(
			(object) [
				$taxonomy => $categories,
				'source'  => $body ? 'built-in+remote' : 'built-in',
				'online'  => $this->online_status($type, (bool) $body),
			]
		);
	}

	/**
	 * The categories of every online template for this plugin.
	 *
	 * @param string $type
	 * @return object|null Null when not connected, or when the server did not answer.
	 */
	private function remote_category_list($type) {
		$body = $this->remote(
			'blocks',
			[
				'type'   => $type,
				'plugin' => self::REMOTE_PLUGIN,
				'fields' => 'category',
				'start'  => 0,
				'end'    => 10000,
				'limit'  => 1000,
			]
		);

		return $body && isset($body->patterns) && is_array($body->patterns) ? $body : null;
	}

	/**
	 * What the library tells the user about the online templates. The same cached
	 * answer as the category list, so it asks the server nothing more.
	 *
	 * @param string $type
	 * @param bool   $answered Whether the server answered the category request just now. If
	 *                         not, it is not asked again.
	 * @return string off (not connected), error (no answer), empty (none yet) or ok.
	 */
	private function online_status($type, $answered) {
		if (!self::has_consent()) {
			return 'off';
		}

		$body = $answered ? $this->remote_category_list($type) : null;

		if (!$body) {
			return 'error';
		}

		return $body->patterns ? 'ok' : 'empty';
	}

	/**
	 * Which categories the server actually has templates in, for this plugin.
	 *
	 * @param string $type
	 * @return array
	 */
	private function remote_category_slugs($type) {
		$body = $this->remote_category_list($type);

		if (!$body) {
			return [];
		}

		$slugs = [];

		foreach ($body->patterns as $pattern) {
			if (isset($pattern->category) && is_array($pattern->category)) {
				$slugs = array_merge($slugs, $pattern->category);
			}
		}

		// "free" and "pro" are plan tags, not categories to browse.
		return array_values(array_diff(array_unique($slugs), ['free', 'pro']));
	}

	/**
	 * One page of templates.
	 *
	 * The built-ins are answered on the first page only, and the remote list
	 * carries on paging beneath them. Interleaving two paginations properly
	 * would mean holding the whole remote catalogue in memory to sort it, which
	 * is a lot of work to reorder a handful of cards.
	 *
	 * @return void
	 */
	public function templates() {
		$this->guard(check_ajax_referer(self::NONCE, '_wpnonce', false));

		$type     = $this->requested_type();
		$category = sanitize_text_field(wp_unslash($_POST['category'] ?? 'all'));
		$page     = min(self::MAX_PAGE, max(1, absint(wp_unslash($_POST['pageNumber'] ?? 1))));
		$per_page = min(self::MAX_PER_PAGE, max(1, absint(wp_unslash($_POST['perPage'] ?? 12))));
		$search   = mb_substr(sanitize_text_field(wp_unslash($_POST['search'] ?? '')), 0, self::MAX_SEARCH);

		$all_builtin = BuiltIn::query($type, $category, $search);
		$offset      = ($page - 1) * $per_page;
		$patterns    = array_slice($all_builtin, $offset, $per_page);

		$body = $this->remote(
			'blocks',
			[
				'type'     => $type,
				'start'    => $page - 1,
				'end'      => $page,
				'limit'    => $per_page,
				'plugin'   => self::REMOTE_PLUGIN,
				'category' => $category,
				'keywords' => $search,
				'fields'   => 'ID,category,keywords,original_content,thumbnail,title,type,url,preview_url',
			],
			// Only the first page is kept: the page number comes from the request,
			// and each number would add a row to the options table.
			1 === $page && $this->is_cacheable($type, $category, $search, $per_page)
		);

		if ($body && isset($body->patterns) && is_array($body->patterns)) {
			foreach ($body->patterns as $remote_pattern) {
				if (is_object($remote_pattern) && isset($remote_pattern->thumbnail)) {
					$remote_pattern->thumbnail = self::allowed_thumbnail($remote_pattern->thumbnail);
				}
			}

			$patterns = array_merge($patterns, $body->patterns);
		}

		// Both lists page side by side, so a search has as many pages as the longer one.
		$total = '' !== $search ? max(count($all_builtin), (int) ($body->count ?? 0)) : $this->total_for($type, $category);

		// `count` is how many there are altogether, not how many are in this
		// page — the library divides it by the page size to decide whether to
		// offer Load More.
		wp_send_json_success(
			(object) [
				'patterns' => $patterns,
				'count'    => $total,
			]
		);
	}

	/**
	 * Whether the answer to a list request is kept.
	 *
	 * Only what the library itself asks for: its own page sizes, a category that
	 * exists, no search. Anyone who can write posts can send these requests, and
	 * each different one kept would add a row to the options table.
	 *
	 * @param string $type
	 * @param string $category
	 * @param string $search
	 * @param int    $per_page
	 * @return bool
	 */
	private function is_cacheable($type, $category, $search, $per_page) {
		if ('' !== $search || !in_array($per_page, self::CACHED_PAGE_SIZES, true)) {
			return false;
		}

		if (in_array($category, ['', 'all', 'free', 'pro'], true)) {
			return true;
		}

		return in_array($category, wp_list_pluck(BuiltIn::categories(), 'name'), true)
			|| in_array($category, $this->remote_category_slugs($type), true);
	}

	/**
	 * An online template's thumbnail address, kept only when it is on one of
	 * the bPlugins hosts (THUMBNAIL_HOSTS). Any other address becomes '', and
	 * the library shows its placeholder instead, so the browser never loads a
	 * thumbnail from a server the readme does not name.
	 *
	 * @param mixed $url Thumbnail address from the template server.
	 * @return string
	 */
	private static function allowed_thumbnail($url) {
		if (!is_string($url) || '' === $url) {
			return '';
		}

		$parts = wp_parse_url($url);

		if (empty($parts['host']) || empty($parts['scheme']) || !in_array(strtolower($parts['scheme']), ['http', 'https'], true)) {
			return '';
		}

		return in_array(strtolower($parts['host']), self::THUMBNAIL_HOSTS, true) ? $url : '';
	}

	/**
	 * How many templates match a category, across both sources.
	 *
	 * @param string $type
	 * @param string $category
	 * @return int
	 */
	private function total_for($type, $category) {
		$counts = $this->all_counts($type);

		if ('' === $category || 'all' === $category) {
			return (int) $counts['all'];
		}

		if ('free' === $category || 'pro' === $category) {
			return (int) $counts[$category];
		}

		return (int) ($counts['categories'][$category]['total'] ?? 0);
	}

	/**
	 * How many templates there are, free and pro, overall and per category.
	 *
	 * @return void
	 */
	public function template_counts() {
		$this->guard(check_ajax_referer(self::NONCE, '_wpnonce', false));

		wp_send_json_success($this->all_counts($this->requested_type()));
	}

	/**
	 * Free and pro totals across both sources, overall and per category.
	 *
	 * Shared by the counts endpoint and by the template list, which needs the
	 * same figure to know whether there is another page to offer.
	 *
	 * @param string $type
	 * @return array
	 */
	private function all_counts($type) {
		$counts = 'patterns' === $type ? BuiltIn::counts() : ['all' => 0, 'free' => 0, 'pro' => 0, 'categories' => []];

		$body = $this->remote(
			'blocks',
			[
				'type'   => $type,
				'plugin' => self::REMOTE_PLUGIN,
				'fields' => 'ID,category',
				'limit'  => 10000,
				'start'  => 0,
				'end'    => 10000,
			]
		);

		if ($body && isset($body->patterns) && is_array($body->patterns)) {
			foreach ($body->patterns as $template) {
				$categories = isset($template->category) && is_array($template->category) ? $template->category : [];
				$is_pro     = in_array('pro', $categories, true);

				$counts['all']++;
				$counts[$is_pro ? 'pro' : 'free']++;

				foreach ($categories as $slug) {
					if ('free' === $slug || 'pro' === $slug) {
						continue;
					}

					if (!isset($counts['categories'][$slug])) {
						$counts['categories'][$slug] = ['total' => 0, 'free' => 0, 'pro' => 0];
					}

					$counts['categories'][$slug]['total']++;
					$counts['categories'][$slug][$is_pro ? 'pro' : 'free']++;
				}
			}
		}

		return $counts;
	}

	/**
	 * Turn a template's markup into something ready to insert.
	 *
	 * @return void
	 */
	public function template_import() {
		$this->guard(check_ajax_referer(self::NONCE, '_wpnonce', false));

		try {
			// Block markup: sanitize_template_content() splits it into blocks and
			// runs every block's HTML, and every attribute that holds markup,
			// through wp_kses() (post tags + SVG). The block comments are written
			// again by serialize_blocks(), so they are never stripped.
			// phpcs:ignore WordPress.Security.ValidatedSanitizedInput.InputNotSanitized -- sanitized by sanitize_template_content(); the nonce is checked by guard() above.
			$content = self::sanitize_template_content(wp_unslash($_POST['original_content'] ?? ''));

			/*
			 * Sideloading downloads the template's images from the bPlugins
			 * template servers (Image::is_valid_image()) into the media library,
			 * so it needs the connection and a user who may upload. An image that
			 * is not copied is then replaced by the plugin's sample image, so the
			 * page never loads images from those servers. The built-in templates
			 * use the plugin's own images, so they import the same either way.
			 */
			$data = self::has_consent() && current_user_can('upload_files') ? Image::instance()->maybe_import_images($content) : $content;
			$data = Image::instance()->replace_remote_images($data);

			wp_send_json_success($data);
		} catch (\Throwable $th) {
			// The exception text can hold server paths; it stays on the server.
			wp_send_json_error(__('The template could not be imported. Please try again.', 'portfolio-block'));
		}
	}

	/**
	 * Sanitize template block markup sent back by the template library.
	 *
	 * Each block is sanitized on its own: its HTML through wp_kses() with the
	 * post tags plus SVG, and every attribute string that holds markup the
	 * same way. Plain-text attributes have no tags to strip and are kept as
	 * they are, so a title like "Powder & Co." is not turned into
	 * "Powder &amp; Co.". serialize_blocks() then writes the block comments
	 * again, encoding the attributes the way core does.
	 *
	 * @param string $content Serialized block markup.
	 * @return string
	 */
	private static function sanitize_template_content($content) {
		if (!is_string($content) || '' === $content) {
			return '';
		}

		return serialize_blocks(self::sanitize_blocks(parse_blocks($content)));
	}

	/**
	 * @param array[] $blocks Parsed blocks.
	 * @return array[]
	 */
	private static function sanitize_blocks($blocks) {
		$allowed = self::allowed_template_html();

		foreach ($blocks as $i => $block) {
			$blocks[$i]['blockName']    = is_string($block['blockName']) && preg_match('#^[a-z][a-z0-9-]*(/[a-z][a-z0-9-]*)?$#', $block['blockName']) ? $block['blockName'] : null;
			$blocks[$i]['attrs']        = self::sanitize_attribute(is_array($block['attrs']) ? $block['attrs'] : [], $allowed);
			$blocks[$i]['innerHTML']    = self::kses_template_html((string) $block['innerHTML'], $allowed);
			$blocks[$i]['innerBlocks']  = self::sanitize_blocks(is_array($block['innerBlocks']) ? $block['innerBlocks'] : []);
			$blocks[$i]['innerContent'] = array_map(
				static function ($chunk) use ($allowed) {
					return is_string($chunk) ? self::kses_template_html($chunk, $allowed) : null;
				},
				is_array($block['innerContent']) ? $block['innerContent'] : []
			);
		}

		return $blocks;
	}

	/**
	 * @param mixed $value   A block attribute value.
	 * @param array $allowed Allowed HTML.
	 * @return mixed
	 */
	private static function sanitize_attribute($value, $allowed) {
		if (is_array($value)) {
			$clean = [];

			foreach ($value as $key => $item) {
				$clean[is_int($key) ? $key : sanitize_text_field($key)] = self::sanitize_attribute($item, $allowed);
			}

			return $clean;
		}

		if (is_string($value)) {
			return false === strpos($value, '<') ? $value : self::kses_template_html($value, $allowed);
		}

		return is_bool($value) || is_int($value) || is_float($value) || null === $value ? $value : '';
	}

	/**
	 * wp_kses(), then the SVG attribute names it lower-cases put back.
	 *
	 * SVG is read as XML, where attribute names are case-sensitive: "viewbox"
	 * is not "viewBox", and an icon without its viewBox is drawn at the wrong
	 * size.
	 *
	 * @param string $html    Markup.
	 * @param array  $allowed Allowed HTML.
	 * @return string
	 */
	private static function kses_template_html($html, $allowed) {
		$clean = wp_kses($html, $allowed);

		if (false === stripos($clean, '<svg')) {
			return $clean;
		}

		return preg_replace_callback(
			'#<svg\b[^>]*>#i',
			static function ($tag) {
				return str_replace([' viewbox=', ' preserveaspectratio='], [' viewBox=', ' preserveAspectRatio='], $tag[0]);
			},
			$clean
		);
	}

	/**
	 * Post HTML plus the SVG tags icons in templates use.
	 *
	 * @return array
	 */
	private static function allowed_template_html() {
		static $allowed = null;

		if (null !== $allowed) {
			return $allowed;
		}

		$svg_attrs = array_fill_keys(
			['class', 'aria-hidden', 'role', 'focusable', 'fill', 'fill-rule', 'clip-rule', 'fill-opacity', 'stroke', 'stroke-width', 'stroke-linecap', 'stroke-linejoin', 'stroke-miterlimit', 'stroke-dasharray', 'stroke-opacity', 'opacity', 'transform', 'style'],
			true
		);

		$allowed = array_merge(
			wp_kses_allowed_html('post'),
			[
				'svg'      => $svg_attrs + array_fill_keys(['xmlns', 'viewbox', 'width', 'height', 'preserveaspectratio'], true),
				'g'        => $svg_attrs,
				'title'    => [],
				'path'     => $svg_attrs + ['d' => true],
				'circle'   => $svg_attrs + array_fill_keys(['cx', 'cy', 'r'], true),
				'ellipse'  => $svg_attrs + array_fill_keys(['cx', 'cy', 'rx', 'ry'], true),
				'line'     => $svg_attrs + array_fill_keys(['x1', 'y1', 'x2', 'y2'], true),
				'polyline' => $svg_attrs + ['points' => true],
				'polygon'  => $svg_attrs + ['points' => true],
				'rect'     => $svg_attrs + array_fill_keys(['x', 'y', 'width', 'height', 'rx', 'ry'], true),
			]
		);

		return $allowed;
	}

	/**
	 * Read, and optionally write, the current user's favourite templates.
	 *
	 * Each user keeps their own list in user meta, so a Contributor starring a
	 * template no longer changes the list an Administrator sees.
	 *
	 * @return void
	 */
	public function template_favorites() {
		$this->guard(check_ajax_referer(self::NONCE, '_wpnonce', false));

		// Always this plugin's own key. The library also sends a prefix, but
		// taking the name from the request would let any editor create keys
		// of their choosing.
		$meta_key = 'pfbFavoritesTemplates';
		$user_id  = get_current_user_id();
		$empty    = ['patterns' => [], 'pages' => []];

		if (isset($_POST['favorites'])) {
			// A JSON list of IDs; every decoded value is also cast through absint() below.
			$raw = json_decode(sanitize_text_field(wp_unslash($_POST['favorites'])), true);

			update_user_meta(
				$user_id,
				$meta_key,
				[
					'patterns' => array_values(array_unique(array_map('absint', (array) ($raw['patterns'] ?? [])))),
					'pages'    => array_values(array_unique(array_map('absint', (array) ($raw['pages'] ?? [])))),
				]
			);
		}

		$favorites = get_user_meta($user_id, $meta_key, true);

		if (!is_array($favorites)) {
			// Not saved per user yet: start from the site-wide list earlier
			// versions kept, so nobody loses the favourites they already had.
			$favorites = get_option($meta_key, $empty);
		}

		wp_send_json_success(is_array($favorites) ? $favorites : $empty);
	}
}
