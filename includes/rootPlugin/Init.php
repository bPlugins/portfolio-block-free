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

			$this->googleFontsFlags($block);
			$this->placeholderImage($block);
			$this->linkTexts($block);
		}
	}

	/**
	 * Gives the block's scripts the translated text of the link button, shown
	 * when a block has no button text of its own. Printed from PHP so the
	 * front end does not load wp-i18n only for these two strings.
	 *
	 * @param \WP_Block_Type $block The registered Portfolio block.
	 * @return void
	 */
	private function linkTexts($block)
	{
		$texts = [
			'explore' => __('Explore', 'portfolio-block'),
			'viewProject' => __('View Project', 'portfolio-block'),
		];
		$script = sprintf('window.pfbLinkTexts = %s;', wp_json_encode($texts, JSON_HEX_TAG | JSON_HEX_AMP));

		foreach (array_merge($block->editor_script_handles, $block->view_script_handles) as $handle) {
			wp_add_inline_script($handle, $script, 'before');
		}
	}

	/**
	 * Gives the block's scripts the sample cover image shipped with the plugin,
	 * shown for an item with no image (or with the old placehold.co sample
	 * address), so no image is requested from another server.
	 *
	 * @param \WP_Block_Type $block The registered Portfolio block.
	 * @return void
	 */
	private function placeholderImage($block)
	{
		$script = sprintf('window.pfbPlaceholderImage = %s;', wp_json_encode(PORTFOLIO_BLOCK_DIR_URL . 'public/images/placeholder-cover.svg'));

		foreach (array_merge($block->editor_script_handles, $block->view_script_handles) as $handle) {
			wp_add_inline_script($handle, $script, 'before');
		}
	}

	/**
	 * Tells the block's scripts whether Google Fonts may be loaded (Portfolio >
	 * Help & Demos > Settings, off by default). Always printed, true or false,
	 * as properties of window, so the editor and view scripts can never declare
	 * the same name twice. The settings URL is only given to users who can
	 * change the setting.
	 *
	 * @param \WP_Block_Type $block The registered Portfolio block.
	 * @return void
	 */
	private function googleFontsFlags($block)
	{
		$enabled = Options::googleFonts();

		foreach ($block->view_script_handles as $handle) {
			wp_add_inline_script($handle, sprintf('window.pfbGoogleFonts = %s;', wp_json_encode($enabled)), 'before');
		}

		foreach ($block->editor_script_handles as $handle) {
			// Editor scripts load in wp-admin, where current_user_can() is known.
			$url = !$enabled && is_admin() && current_user_can('manage_options') ? Options::settingsUrl() : '';

			wp_add_inline_script(
				$handle,
				sprintf('window.pfbGoogleFonts = %s; window.pfbGoogleFontsUrl = %s;', wp_json_encode($enabled), wp_json_encode($url)),
				'before'
			);
		}
	}
}