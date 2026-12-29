<?php
/**
 * The demo page each built-in template's "View" button opens.
 *
 * One line per template, so a wrong link is fixed by editing that line only.
 * Templates are keyed by their thumbnail file name (without ".webp") rather
 * than their title, because titles are translated and thumbnails are not.
 *
 * A template missing from the list falls back to DEFAULT_URL. One set to '' has
 * no demo of its own yet: the library shows it without a preview link, rather
 * than linking to a different design.
 *
 * @package Portfolio_Block
 */

namespace PortfolioBlock\Templates;

if (!defined('ABSPATH')) {
	exit;
}

class PreviewUrls {

	const DEFAULT_URL = 'https://bblockswp.com/demo/clean-project-grid-portfolio-block-template/';

	const URLS = [
		/* Project Pages — ProjectSet.php */
		'recent-work-cards'        => 'https://bblockswp.com/demo/recent-work-cards-portfolio-block-template/', // Recent Work Cards
		'featured-project-split'   => '', // Featured Project

		/* Free Starters — StarterSet.php */
		'starter-clean-grid'       => 'https://bblockswp.com/demo/clean-project-grid-portfolio-block-template/', // Clean Project Grid
		'starter-studio-cards'     => 'https://bblockswp.com/demo/studio-hover-cards-portfolio-template/', // Studio Hover Cards
		'starter-masonry-wall'     => 'https://bblockswp.com/demo/photo-masonry-wall-portfolio-template/', // Photo Masonry Wall
		'starter-minimal-gallery'  => 'https://bblockswp.com/demo/minimal-gallery-portfolio-template/', // Minimal Gallery
	];

	/**
	 * The demo URL for a template.
	 *
	 * @param string $thumbnail The template's thumbnail file, e.g. "starter-clean-grid.webp".
	 * @return string The URL, or '' when the template has no demo.
	 */
	public static function get($thumbnail) {
		$key = preg_replace('/\.webp$/', '', (string) $thumbnail);

		return isset(self::URLS[$key]) ? self::URLS[$key] : self::DEFAULT_URL;
	}
}
