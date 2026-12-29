<?php

namespace PortfolioBlock;

if (!defined('ABSPATH')) {
	exit;
}

class Enqueue
{
	function __construct()
	{
		add_action('enqueue_block_assets', [$this, 'enqueueBlockAssets']);

		add_action('admin_enqueue_scripts', [$this, 'adminEnqueueScripts']);
	}

	function enqueueBlockAssets()
	{
		wp_register_script('portfolio-block-isotope', PORTFOLIO_BLOCK_DIR_URL . 'public/js/isotope.pkgd.min.js', [], '3.0.6', false);

		// Block themes load the editor canvas in an iframe; editorScript deps only
		// load in the parent window, so Isotope must also be enqueued in the iframe.
		if (is_admin()) {
			wp_enqueue_script('portfolio-block-isotope');
		}
	}


	function adminEnqueueScripts($screen)
	{
		global $typenow;

		if ('pfb' === $typenow) {
			wp_enqueue_style('portfolio-block-admin-post', PORTFOLIO_BLOCK_DIR_URL . 'build/admin-post.css', [], PORTFOLIO_BLOCK_PLUGIN_VERSION);
			// The copy-shortcode script reads its "Copied" text through wp.i18n.
			wp_enqueue_script('portfolio-block-admin-post', PORTFOLIO_BLOCK_DIR_URL . 'build/admin-post.js', ['wp-i18n'], PORTFOLIO_BLOCK_PLUGIN_VERSION, true);
			wp_set_script_translations('portfolio-block-admin-post', 'portfolio-block', PORTFOLIO_BLOCK_DIR_PATH . 'languages');



			// Help & Demos dashboard
			if ('pfb_page_pfb-dashboard' === $screen) {
				$asset_file = PORTFOLIO_BLOCK_DIR_PATH . 'build/admin-dashboard.asset.php';
				$asset      = file_exists($asset_file) ? require $asset_file : ['dependencies' => ['react', 'react-dom', 'wp-components', 'wp-data', 'wp-element', 'wp-i18n']];

				// The build lists what the script imports. Two more are used without an
				// import: the "core" data store (wp-core-data) and wp.ajax (wp-util).
				$dependencies = array_values(array_unique(array_merge($asset['dependencies'], ['wp-core-data', 'wp-util'])));

				wp_enqueue_script('portfolio-block-admin-dashboard', PORTFOLIO_BLOCK_DIR_URL . 'build/admin-dashboard.js', $dependencies, PORTFOLIO_BLOCK_PLUGIN_VERSION, true);
				wp_set_script_translations('portfolio-block-admin-dashboard', 'portfolio-block', PORTFOLIO_BLOCK_DIR_PATH . 'languages');
				wp_enqueue_style('portfolio-block-admin-dashboard', PORTFOLIO_BLOCK_DIR_URL . 'build/admin-dashboard.css', [], PORTFOLIO_BLOCK_PLUGIN_VERSION);
			}

		}
	}
}
