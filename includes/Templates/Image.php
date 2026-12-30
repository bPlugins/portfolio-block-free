<?php
/**
 * Copies the images a template refers to into this site's media library.
 *
 * A template that keeps pointing at the template server renders until that
 * server moves, so on import every image on a bPlugins template host is
 * downloaded once, checked to be a real image, and swapped for the local copy.
 * One that is not copied is replaced by the plugin's own sample image, so an
 * imported page never loads images from those hosts. Images anywhere else keep
 * their URL. The hash meta is what stops the same picture
 * being downloaded again on the second import.
 *
 * @package Portfolio_Block
 */

namespace PortfolioBlock\Templates;

if (!defined('ABSPATH')) {
	exit;
}

class Image {

	/**
	 * Largest image that is downloaded, in bytes.
	 */
	const MAX_BYTES = 10485760; // 10 MB.

	private $already_imported_ids = [];

	private static $instance = null;

	public static function instance() {
		if (null === self::$instance) {
			self::$instance = new self();
		}

		return self::$instance;
	}

	/**
	 * Swap every remote image URL in some block markup for a local one.
	 *
	 * @param string $content Serialised block markup.
	 * @return string
	 */
	public function maybe_import_images($content) {
		// Quotes end a URL, so src="….jpg"/> is read without its closing "/.
		preg_match_all('#\bhttps?://[^,\s()<>"\']+(?:\([\w\d]+\)|([^,[:punct:]\s]|/))#', $content, $match);

		$all_links = array_unique($match[0]);

		if (empty($all_links)) {
			return $content;
		}

		$link_mapping = [];
		$image_links  = [];
		$sized_links  = [];

		foreach ($all_links as $link) {
			if (!$this->is_valid_image($link)) {
				continue;
			}

			// Skip the generated sizes. WordPress makes its own from the full
			// file, and importing them would land four copies of one picture in
			// the media library.
			if (
				false === strpos($link, '-150x') &&
				false === strpos($link, '-300x') &&
				false === strpos($link, '-1024x')
			) {
				$image_links[] = $link;
			} else {
				$sized_links[] = $link;
			}
		}

		foreach ($image_links as $image_url) {
			$downloaded = $this->import(['url' => $image_url, 'id' => 0]);

			$link_mapping[$image_url] = $downloaded['url'];
		}

		// A generated size shows the local copy of its full file, when the
		// template has that one too.
		foreach ($sized_links as $sized_url) {
			$full_url = preg_replace('/-\d+x\d+(?=\.\w+$)/', '', $sized_url);

			if (isset($link_mapping[$full_url])) {
				$link_mapping[$sized_url] = $link_mapping[$full_url];
			}
		}

		foreach ($link_mapping as $old_url => $new_url) {
			$old_url = (string) $old_url;
			$content = str_replace($old_url, $new_url, $content);

			// The same URL appears twice in a block: once in the saved HTML and
			// once inside the JSON attribute comment, where the slashes are
			// escaped. Replacing only the plain form leaves the attribute
			// pointing at the template server.
			$old_url = str_replace('/', '/\\', $old_url);
			$new_url = str_replace('/', '/\\', $new_url);
			$content = str_replace($old_url, $new_url, $content);
		}

		return $content;
	}

	/**
	 * Swap every image still on a bPlugins template host for the sample image
	 * that ships with the plugin.
	 *
	 * Run after the import step, for every user: some may not upload files, a
	 * download can fail, and the generated sizes are not downloaded. Without it
	 * the visitors of the page would load those images from the template server.
	 *
	 * @param string $content Serialised block markup.
	 * @return string The same markup, untouched when it names none of the hosts.
	 */
	public function replace_remote_images($content) {
		if (!preg_match($this->remote_host_pattern(), $content)) {
			return $content;
		}

		return serialize_blocks($this->replace_in_blocks(parse_blocks($content)));
	}

	/**
	 * Works on parsed blocks, because the block comments write some characters
	 * of a URL ("--", "&") as JSON escapes.
	 *
	 * @param array[] $blocks Parsed blocks.
	 * @return array[]
	 */
	private function replace_in_blocks($blocks) {
		foreach ($blocks as $i => $block) {
			$blocks[$i]['attrs']        = $this->replace_in_value($block['attrs']);
			$blocks[$i]['innerHTML']    = $this->replace_in_value($block['innerHTML']);
			$blocks[$i]['innerContent'] = $this->replace_in_value($block['innerContent']);
			$blocks[$i]['innerBlocks']  = $this->replace_in_blocks($block['innerBlocks']);
		}

		return $blocks;
	}

	/**
	 * @param mixed $value An attribute value, some HTML, or a list of either.
	 * @return mixed
	 */
	private function replace_in_value($value) {
		$sample = PORTFOLIO_BLOCK_DIR_URL . 'public/images/placeholder-cover.svg';

		if (is_array($value)) {
			// An image setting ({ url, alt, … }), also when its address has no file extension.
			if (array_key_exists('alt', $value) && isset($value['url']) && is_string($value['url'])
				&& preg_match($this->remote_host_pattern(), $value['url'])) {
				$value['url'] = $sample;
			}

			return array_map([$this, 'replace_in_value'], $value);
		}

		if (!is_string($value)) {
			return $value;
		}

		// An image file name, up to the quote, space or bracket that ends it.
		$end     = '(?=$|[\s"\'<>()\\\\,]|&(?:quot|apos|\#0?39);)';
		$pattern = substr($this->remote_host_pattern(), 0, -2)
			. '[^\s"\'<>\\\\]*?\.(?:jpe?g|png|gif|webp|avif|svg|bmp|ico)'
			. '(?:[?\#](?:(?!&(?:quot|apos|\#0?39);)[^\s"\'<>()\\\\])*)?' . $end . '#i';
		$value   = (string) preg_replace($pattern, $sample, $value);

		// The src of an <img> is always an image, so it needs no extension.
		$src = '#(<img\b[^>]*?\ssrc=["\'])' . substr($this->remote_host_pattern(), 1, -2) . '[^"\']*#i';

		return (string) preg_replace($src, '${1}' . $sample, $value);
	}

	/**
	 * Matches the start of an address on a template host, with any scheme.
	 *
	 * @return string
	 */
	private function remote_host_pattern() {
		$hosts = array_map('preg_quote', Templates::THUMBNAIL_HOSTS);

		return '#(?:https?:)?//(?:' . implode('|', $hosts) . ')(?::\d+)?/#i';
	}

	/**
	 * An attachment this site already has for that URL, if there is one.
	 *
	 * @param array $attachment
	 * @return array {status, attachment}
	 */
	private function get_saved_image($attachment) {
		global $wpdb;

		// Matched by the URL's hash alone: a file that only has the same name can
		// be a different picture, one of the site's own.
		// phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery, WordPress.DB.DirectDatabaseQuery.NoCaching -- meta_value lookup on a hash; there is no core API for it.
		$post_id = $wpdb->get_var($wpdb->prepare("SELECT post_id FROM {$wpdb->postmeta} WHERE meta_key = '_pfb_templates_image_hash' AND meta_value = %s", $this->get_hash_image($attachment['url'])));

		// An image imported before and later deleted is fetched again.
		if ($post_id && !wp_get_attachment_url($post_id)) {
			$post_id = 0;
		}

		if ($post_id) {
			$this->already_imported_ids[] = $post_id;

			return [
				'status'     => true,
				'attachment' => [
					'id'  => $post_id,
					'url' => wp_get_attachment_url($post_id),
				],
			];
		}

		return [
			'status'     => false,
			'attachment' => $attachment,
		];
	}

	/**
	 * Download one image into the media library.
	 *
	 * Returns the attachment it was given, untouched, when anything goes wrong
	 * — replace_remote_images() then puts the sample image in its place, so a
	 * failed download never leaves a broken image.
	 *
	 * @param array $attachment {url, id}
	 * @return array
	 */
	public function import($attachment) {
		$saved_image = $this->get_saved_image($attachment);

		if ($saved_image['status']) {
			return $saved_image['attachment'];
		}

		// Checked here as well as in maybe_import_images(), so import() cannot
		// be used to fetch from another host by calling it directly.
		if (!$this->is_valid_image($attachment['url'])) {
			return $attachment;
		}

		$filename = basename((string) wp_parse_url($attachment['url'], PHP_URL_PATH));

		// Always over https, even when the template markup says http://. The
		// hash below still uses the URL as written, so an image imported
		// before keeps being found.
		$response = wp_safe_remote_get(
			set_url_scheme($attachment['url'], 'https'),
			[
				'timeout'             => 30,
				// No redirects: a redirect could lead off the allowed hosts.
				'redirection'         => 0,
				'limit_response_size' => self::MAX_BYTES,
				// WordPress puts the site URL in its default User-Agent; this one
				// names only the plugin and its version, as in Templates::remote().
				'user-agent'          => 'PortfolioBlock/' . PORTFOLIO_BLOCK_PLUGIN_VERSION,
			]
		);

		if (200 !== (int) wp_remote_retrieve_response_code($response)) {
			return $attachment;
		}

		/*
		 * Too large: rejected, never saved cut short. The server's
		 * Content-Length is checked first. When it sends none,
		 * limit_response_size stops reading at MAX_BYTES, so a body that
		 * reaches the limit is taken as cut off and refused as well.
		 */
		$length = wp_remote_retrieve_header($response, 'content-length');

		if (is_numeric($length) && (int) $length > self::MAX_BYTES) {
			return $attachment;
		}

		$file_content = wp_remote_retrieve_body($response);

		if (empty($file_content) || strlen($file_content) >= self::MAX_BYTES) {
			return $attachment;
		}

		$upload = wp_upload_bits($filename, null, $file_content);

		// wp_upload_bits() answers with ['error' => …] and no 'file' key when
		// it refuses the write: a full disk, an unwritable uploads folder, or
		// an extension the site does not allow.
		if (!empty($upload['error']) || empty($upload['file'])) {
			return $attachment;
		}

		// What was downloaded has to be an image, not merely named like one:
		// wp_getimagesize() reads the bytes, not the extension.
		if (false === wp_getimagesize($upload['file'])) {
			wp_delete_file($upload['file']);

			return $attachment;
		}

		// wp_check_filetype_and_ext() reads the file's real type and checks
		// that its extension matches it and is allowed on this site. A file
		// whose name WordPress would have to correct (proper_filename) is
		// refused rather than saved under the wrong extension.
		$info = wp_check_filetype_and_ext($upload['file'], wp_basename($upload['file']));

		if (empty($info['type']) || empty($info['ext']) || !empty($info['proper_filename']) || 0 !== strpos($info['type'], 'image/')) {
			wp_delete_file($upload['file']);

			return $attachment;
		}

		$post = [
			'post_title'     => $filename,
			'guid'           => $upload['url'],
			'post_mime_type' => $info['type'],
		];

		if (!function_exists('wp_generate_attachment_metadata')) {
			// Core's own helper for wp_generate_attachment_metadata(), which
			// admin-ajax.php does not load; require_once, so it is never
			// loaded twice.
			require_once ABSPATH . 'wp-admin/includes/image.php';
		}

		$post_id = wp_insert_attachment($post, $upload['file']);

		// Not saved to the media library: remove the downloaded file and keep
		// the template's original image URL, as for any other failed download.
		if (!$post_id || is_wp_error($post_id)) {
			wp_delete_file($upload['file']);

			return $attachment;
		}

		wp_update_attachment_metadata($post_id, wp_generate_attachment_metadata($post_id, $upload['file']));
		update_post_meta($post_id, '_pfb_templates_image_hash', $this->get_hash_image($attachment['url']));

		$this->already_imported_ids[] = $post_id;

		return [
			'id'  => $post_id,
			'url' => $upload['url'],
		];
	}

	/**
	 * @param string $attachment_url
	 * @return string
	 */
	public function get_hash_image($attachment_url) {
		return sha1($attachment_url);
	}

	/**
	 * Whether a URL is a template image this plugin may download.
	 *
	 * True only for an http(s) URL with no port, user or password, on one of
	 * the bPlugins template hosts (Templates::THUMBNAIL_HOSTS, matched against
	 * the whole host name), whose path ends in an image extension. The markup
	 * comes from the browser, so its URLs are the sender's choice: anything
	 * else is left in the imported markup as it is and never fetched.
	 *
	 * @param string $link URL found in the template markup.
	 * @return bool
	 */
	public function is_valid_image($link = '') {
		if (!is_string($link) || '' === $link) {
			return false;
		}

		$parts = wp_parse_url($link);

		if (empty($parts['scheme']) || empty($parts['host']) || empty($parts['path'])) {
			return false;
		}

		if (!in_array(strtolower($parts['scheme']), ['http', 'https'], true)) {
			return false;
		}

		// A port or credentials are never part of a template image URL.
		if (isset($parts['port']) || isset($parts['user']) || isset($parts['pass'])) {
			return false;
		}

		if (!in_array(strtolower($parts['host']), Templates::THUMBNAIL_HOSTS, true)) {
			return false;
		}

		$extension = strtolower(pathinfo($parts['path'], PATHINFO_EXTENSION));

		return in_array($extension, ['jpg', 'jpeg', 'png', 'gif', 'webp'], true);
	}
}
