<?php
/**
 * The templates that ship with the plugin.
 *
 * Defined here rather than fetched, so the library has something in it on a
 * fresh install, offline, and on a staging site with no route to the template
 * server. Remote templates are appended after these by Templates.php.
 *
 * Every built-in template here is free: it uses only core blocks and the
 * free Portfolio block with its free themes.
 *
 * Everything returned matches the shape the remote template API uses, because
 * the library UI reads both through the same code path and must not care which
 * one a template came from.
 *
 * @package Portfolio_Block
 */

namespace PortfolioBlock\Templates;

if (!defined('ABSPATH')) {
	exit;
}

require_once PORTFOLIO_BLOCK_DIR_PATH . 'includes/Templates/Parts.php';
require_once PORTFOLIO_BLOCK_DIR_PATH . 'includes/Templates/Themes.php';
require_once PORTFOLIO_BLOCK_DIR_PATH . 'includes/Templates/ProjectSet.php';
require_once PORTFOLIO_BLOCK_DIR_PATH . 'includes/Templates/StarterSet.php';
require_once PORTFOLIO_BLOCK_DIR_PATH . 'includes/Templates/PreviewUrls.php';

class BuiltIn {

	/**
	 * IDs start high so they cannot collide with a template coming back from
	 * the remote server, which is what lets favourites store both in one list.
	 */
	const ID_BASE = 900000;

	/**
	 * Each template's ID, by thumbnail file name.
	 *
	 * Favourites are stored by ID, so these numbers must never change. They
	 * are the positions these templates have always had (ID = ID_BASE + 100 + n).
	 */
	const IDS = [
		'recent-work-cards'       => 19,
		'featured-project-split'  => 20,
		'starter-clean-grid'      => 39,
		'starter-studio-cards'    => 40,
		'starter-masonry-wall'    => 41,
		'starter-minimal-gallery' => 42,
	];

	/**
	 * Built once per request. The list, the counts and the categories all read
	 * it, and each template runs its attributes through block.json merges.
	 *
	 * @var array|null
	 */
	private static $templates = null;

	/**
	 * The categories, in the order the sidebar should list them.
	 *
	 * The field names are the library's, not ours: `name` is the slug templates
	 * are tagged with and what the sidebar keys the active category on, `label`
	 * is what it prints, and `count` is the badge beside it. Renaming any of
	 * them shows a category with no text on it.
	 *
	 * The counts are counted, not written down. A literal is wrong the moment a
	 * template is added — worse than wrong, since the shared sidebar hides any
	 * category whose count comes through as zero.
	 *
	 * @return array
	 */
	public static function categories() {
		$counts = self::counts();
		$out    = [];
		$index  = 0;

		foreach (self::category_labels() as $slug => $label) {
			$index++;

			$out[] = [
				'id'    => self::ID_BASE + $index,
				'name'  => $slug,
				'slug'  => $slug,
				'label' => $label,
				'count' => (int) ($counts['categories'][$slug]['total'] ?? 0),
			];
		}

		return $out;
	}

	/**
	 * Slug to printed name.
	 *
	 * @return array
	 */
	private static function category_labels() {
		return [
			'agency'      => __('Agency & Studio', 'portfolio-block'),
			'personal'    => __('Personal', 'portfolio-block'),
			'photography' => __('Photography & Fashion', 'portfolio-block'),
			'projects'    => __('Project Pages', 'portfolio-block'),
			'starter'     => __('Free Starters', 'portfolio-block'),
		];
	}

	/**
	 * Every built-in template, in the shape the library expects.
	 *
	 * The sets describe themselves with `groups`, `thumbnail` and `content`;
	 * the ID, the thumbnail URL and the free tag are added here so no
	 * template has to remember to do it.
	 *
	 * @return array
	 */
	public static function templates() {
		if (null !== self::$templates) {
			return self::$templates;
		}

		$defined = array_merge(
			ProjectSet::all(),
			StarterSet::all()
		);
		$out     = [];

		foreach ($defined as $template) {
			$slug = pathinfo((string) $template['thumbnail'], PATHINFO_FILENAME);

			if (!isset(self::IDS[$slug])) {
				continue;
			}

			$out[] = [
				'ID'               => self::ID_BASE + 100 + self::IDS[$slug],
				'title'            => $template['title'],
				'type'             => 'patterns',
				'category'         => array_merge($template['groups'], ['free']),
				'keywords'         => $template['keywords'],
				'thumbnail'        => Parts::thumb($template['thumbnail']),
				'preview_url'      => PreviewUrls::get($template['thumbnail']),
				'original_content' => $template['content'],
			];
		}

		self::$templates = $out;

		return $out;
	}

	/* ----------------------------------------------------------- queries */

	/**
	 * The built-in templates a request asks for.
	 *
	 * @param string $type     patterns|pages — built-ins are all patterns.
	 * @param string $category A category slug, "all", "free" or "pro".
	 * @param string $search   Words matched against title and keywords; a template must have
	 *                         them all. The library sends them separated by commas.
	 * @return array
	 */
	public static function query($type = 'patterns', $category = 'all', $search = '') {
		if ('patterns' !== $type) {
			return [];
		}

		$category = strtolower(trim((string) $category));
		$words    = preg_split('/[\s,]+/', strtolower((string) $search), -1, PREG_SPLIT_NO_EMPTY);
		$words    = $words ? $words : [];

		return array_values(
			array_filter(
				self::templates(),
				static function ($template) use ($category, $words) {
					if ('' !== $category && 'all' !== $category && !in_array($category, $template['category'], true)) {
						return false;
					}

					$haystack = strtolower($template['title'] . ' ' . implode(' ', $template['keywords']));

					foreach ($words as $word) {
						if (false === strpos($haystack, $word)) {
							return false;
						}
					}

					return true;
				}
			)
		);
	}

	/**
	 * Free and pro totals, overall and per category, in the shape the counts
	 * endpoint returns.
	 *
	 * @return array
	 */
	public static function counts() {
		$counts = ['all' => 0, 'free' => 0, 'pro' => 0, 'categories' => []];

		foreach (self::templates() as $template) {
			$is_pro = in_array('pro', $template['category'], true);

			$counts['all']++;
			$counts[$is_pro ? 'pro' : 'free']++;

			foreach ($template['category'] as $slug) {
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

		return $counts;
	}
}
