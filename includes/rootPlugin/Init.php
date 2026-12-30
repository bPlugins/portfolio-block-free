<?php
namespace PortfolioBlock;

if (!defined('ABSPATH')) {
	exit;
}
class Init
{
	function __construct()
	{
		add_action('init', [$this, 'onInit']);
	}
	function onInit()
	{
		$this->register_all_blocks();

		$template = [
			["pfb/portfolio"]
		];


		register_post_type('pfb', [
			'labels' => [
				'name' => __('Portfolios', 'portfolio-block'),
				'singular_name' => __('Portfolio', 'portfolio-block'),
				'add_new' => __('Add New', 'portfolio-block'),
				'add_new_item' => __('Add New Portfolio', 'portfolio-block'),
				'edit_item' => __('Edit Portfolio', 'portfolio-block'),
				'new_item' => __('New Portfolio', 'portfolio-block'),
				'view_item' => __('View Portfolio', 'portfolio-block'),
				'search_items' => __('Search Portfolios', 'portfolio-block'),
				'not_found' => __('Sorry, we couldn\'t find the Portfolio you are looking for.', 'portfolio-block'),
			],

			'public' => false,
			'publicly_queryable' => false,
			'show_ui' => true,
			'show_in_menu' => true,
			'show_in_rest' => true,
			// Reading through REST needs the right to edit portfolios.
			'rest_controller_class' => RestController::class,
			'exclude_from_search' => true,
			'hierarchical' => false,
			'has_archive' => false,
			'capability_type' => 'page',
			'menu_icon' => 'dashicons-portfolio',
			'supports' => ['title', 'editor'],
			// A new portfolio starts with the Portfolio block already in place.
			// Not locked: any block can be added around it, moved or removed,
			// and the [pfb id=…] shortcode renders all of them.
			'template' => $template,
			'rewrite' => false,
		]);
	}

	function register_all_blocks()
	{
		// The free build has one block: Portfolio.
		$block_path = PORTFOLIO_BLOCK_DIR_PATH . 'build/blocks/portfolio';

		if (!file_exists($block_path . '/block.json')) {
			return;
		}

		$disabled_blocks = (array) get_option('pfb_disabled_blocks', []);

		if (in_array('portfolio', $disabled_blocks, true)) {
			return;
		}

		$block = register_block_type($block_path);

		// Editor and view strings, bpl-tools' included (babel.config.js gives
		// them this plugin's text domain), from the plugin's languages folder.
		if ($block) {
			foreach (array_merge($block->editor_script_handles, $block->view_script_handles) as $handle) {
				wp_set_script_translations($handle, 'portfolio-block', PORTFOLIO_BLOCK_DIR_PATH . 'languages');
			}

			$this->scriptData($block);
		}
	}

	/**
	 * Prints window.portfolioBlockData before the block's scripts:
	 * - linkTexts: the translated text of the link button, shown when a block has
	 *   no button text of its own. From PHP, so the front end does not load
	 *   wp-i18n only for these two strings.
	 * - filterLabel: the name of the category dropdown, for screen readers.
	 * - allLabel: the dropdown's first choice when the block has no text for it.
	 * - lightboxLabels: the words of the lightbox (Peekbox), translated.
	 * - placeholderImage: the sample cover image shipped with the plugin, shown
	 *   for an item with no image (or with the old placehold.co sample address),
	 *   so no image is requested from another server.
	 * - googleFonts: whether Google Fonts may be loaded (Portfolio > Help & Demos
	 *   > Settings, off by default).
	 * - googleFontsUrl: the address of that setting, in the editor only, and only
	 *   for users who can change it.
	 *
	 * @param \WP_Block_Type $block The registered Portfolio block.
	 * @return void
	 */
	private function scriptData($block)
	{
		$enabled = Options::googleFonts();
		$data = [
			'linkTexts' => [
				'explore' => __('Explore', 'portfolio-block'),
				'viewProject' => __('View Project', 'portfolio-block'),
			],
			'filterLabel' => __('Filter by category', 'portfolio-block'),
			'allLabel' => __('All', 'portfolio-block'),
			'lightboxLabels' => $this->lightboxLabels(),
			'placeholderImage' => PORTFOLIO_BLOCK_DIR_URL . 'public/images/placeholder-cover.svg',
			'googleFonts' => $enabled,
		];

		foreach ($block->view_script_handles as $handle) {
			$this->printScriptData($handle, $data);
		}

		// Editor scripts load in wp-admin, where current_user_can() is known.
		$data['googleFontsUrl'] = !$enabled && is_admin() && current_user_can('manage_options') ? Options::settingsUrl() : '';

		foreach ($block->editor_script_handles as $handle) {
			$this->printScriptData($handle, $data);
		}
	}

	/**
	 * The words of the lightbox that this plugin can show, by Peekbox's names.
	 *
	 * @return array
	 */
	private function lightboxLabels()
	{
		return [
			'dialog' => __('Gallery', 'portfolio-block'),
			'hint' => __('Use the arrow keys to move between items. Press Escape to close.', 'portfolio-block'),
			/* translators: Keep {current} and {total} as they are: they become numbers. */
			'position' => __('Item {current} of {total}', 'portfolio-block'),
			'close' => __('Close', 'portfolio-block'),
			'prev' => __('Previous', 'portfolio-block'),
			'next' => __('Next', 'portfolio-block'),
			'zoom' => __('Zoom', 'portfolio-block'),
			'zoomIn' => __('Zoom in', 'portfolio-block'),
			'zoomOut' => __('Zoom out', 'portfolio-block'),
			'fullscreen' => __('Full screen', 'portfolio-block'),
			'exitFullscreen' => __('Exit full screen', 'portfolio-block'),
			'play' => __('Play slideshow', 'portfolio-block'),
			'pause' => __('Pause slideshow', 'portfolio-block'),
			'thumbnails' => __('Thumbnails', 'portfolio-block'),
			/* translators: Keep {n} as it is: it becomes a number. */
			'goTo' => __('Show item {n}', 'portfolio-block'),
			'loading' => __('Loading', 'portfolio-block'),
			'video' => __('Video', 'portfolio-block'),
			'imageError' => __('This image could not be loaded.', 'portfolio-block'),
			'contentError' => __('This item could not be shown.', 'portfolio-block'),
			'openInTab' => __('Open in a new tab', 'portfolio-block'),
		];
	}

	/**
	 * Adds to window.portfolioBlockData instead of replacing it: the editor and
	 * view scripts share a handle (Isotope), so both can print on one page.
	 *
	 * @param string $handle Script handle.
	 * @param array  $data   Values to print.
	 * @return void
	 */
	private function printScriptData($handle, $data)
	{
		wp_add_inline_script(
			$handle,
			sprintf('window.portfolioBlockData = Object.assign(window.portfolioBlockData || {}, %s);', wp_json_encode($data, JSON_HEX_TAG | JSON_HEX_AMP)),
			'before'
		);
	}
}