<?php

namespace PFB;

if (!defined('ABSPATH')) {
	exit;
}

class Enqueue
{
	function __construct()
	{
		add_action('enqueue_block_assets', [$this, 'enqueueBlockAssets']);

		add_action('admin_enqueue_scripts', [$this, 'adminEnqueueScripts']);

		// After the Freemius opt-in script is enqueued (priority 10).
		add_action('admin_enqueue_scripts', [$this, 'optInImages'], 20);
	}

	function enqueueBlockAssets()
	{
		wp_register_script('isotope', PFB_DIR_URL . 'public/js/isotope.pkgd.min.js', [], '3.0.6', false);

		// Block themes load the editor canvas in an iframe; editorScript deps only
		// load in the parent window, so Isotope must also be enqueued in the iframe.
		if (is_admin()) {
			wp_enqueue_script('isotope');
		}
	}


	function adminEnqueueScripts($screen)
	{
		global $typenow;

		if ('pfb' === $typenow) {
			wp_enqueue_style('admin-post-css', PFB_DIR_URL . 'build/admin-post.css', [], PFB_PLUGIN_VERSION);
			// The copy-shortcode script reads its "Copied" text through wp.i18n.
			wp_enqueue_script('admin-post-js', PFB_DIR_URL . 'build/admin-post.js', ['wp-i18n'], PFB_PLUGIN_VERSION, true);
			wp_set_script_translations('admin-post-js', 'portfolio-block', PFB_DIR_PATH . 'languages');



			// Help & Demos dashboard
			if ('pfb_page_pfb-dashboard' === $screen) {
				wp_enqueue_script('bpl-admin-dashboard-js', PFB_DIR_URL . 'build/admin-dashboard.js', ['react', 'react-dom', 'wp-data', "wp-api", "wp-util", "wp-i18n"], PFB_PLUGIN_VERSION, true);
				wp_set_script_translations('bpl-admin-dashboard-js', 'portfolio-block', PFB_DIR_PATH . 'languages');
				wp_enqueue_style('bpl-admin-dashboard-css', PFB_DIR_URL . 'build/admin-dashboard.css', [], PFB_PLUGIN_VERSION);
			}

		}
	}

	/**
	 * Gives the Freemius opt-in screen (Plugins page and the plugin's opt-in
	 * page) its two images from this plugin's folder, so the browser requests
	 * nothing from ps.w.org or img.freemius.com. vendor/freemius-lite's
	 * build/opt-in-form.js reads them from window.bsdkOptInImages, keyed by
	 * plugin slug, and shows nothing in their place for a slug it isn't given.
	 * Other plugins' slugs already in the object are kept.
	 *
	 * @return void
	 */
	function optInImages()
	{
		if (!wp_script_is('bsdk-opt-in', 'enqueued')) {
			return;
		}

		$images = [
			'portfolio-block' => PFB_DIR_URL . 'public/images/banner-icon.svg',
			'_connect' => PFB_DIR_URL . 'public/images/freemius-connect.svg',
		];

		wp_add_inline_script(
			'bsdk-opt-in',
			sprintf('window.bsdkOptInImages = Object.assign(window.bsdkOptInImages || {}, %s);', wp_json_encode($images)),
			'before'
		);
	}

}
