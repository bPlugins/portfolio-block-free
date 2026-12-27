<?php

/**
 * Plugin Name: Portfolio Block – show off your work with stunning layouts
 * Description: Display interactive portfolio / project on the web.
 * Version: 2.3.1
 * Author: bPlugins
 * Author URI: https://bplugins.com
 * License: GPLv3
 * License URI: https://www.gnu.org/licenses/gpl-3.0.txt
 * Text Domain: portfolio-block
 * Requires at least: 6.5
 * Requires PHP: 7.4
 */

// ABS PATH 
if (!defined('ABSPATH')) {
	exit;
}  

if (function_exists('pfb_fs')) {
	pfb_fs()->set_basename(true, __FILE__);
} else {

	/*
	 * Names in this plugin start with PORTFOLIO_BLOCK_, Portfolio_Block_,
	 * portfolio_block_ or the PortfolioBlock namespace. Three older kinds of name
	 * still start with "pfb" on purpose:
	 * - pfb_fs(): Portfolio Block Pro calls it to see that this plugin is active.
	 * - The post type and shortcode (pfb), the block (pfb/portfolio), the options
	 *   and the post and user meta: they are saved in users' sites, and renaming
	 *   them would break existing portfolios and settings.
	 * - The window.pfb* script values: a cached page may still print the old ones.
	 */

	// Constant
	define('PORTFOLIO_BLOCK_PLUGIN_VERSION', isset($_SERVER['HTTP_HOST']) && 'localhost' === $_SERVER['HTTP_HOST'] ? time() : '2.3.1');
	define('PORTFOLIO_BLOCK_DIR_URL', plugin_dir_url(__FILE__));
	define('PORTFOLIO_BLOCK_DIR_PATH', plugin_dir_path(__FILE__));
	define('PORTFOLIO_BLOCK_PLUGIN_BASENAME', plugin_basename(__FILE__));

	if (!class_exists('Portfolio_Block_FS_Handoff')) {
		/**
		 * Wraps the opt-in SDK object that pfb_fs() returns.
		 *
		 * Portfolio Block Pro's main file starts with
		 *   if (function_exists('pfb_fs')) { pfb_fs()->set_basename(true, __FILE__); } else { ...load Pro... }
		 * In the request that activates Pro while this plugin is active, that
		 * call reaches this object. The SDK's own set_basename() deactivated
		 * both copies, Pro included, so Pro switched itself off again.
		 *
		 * Here set_basename() does nothing: this plugin deactivates no plugin,
		 * itself included. From the next page load Pro is loaded first and
		 * this plugin stays idle (see the function_exists('pfb_fs') check
		 * above); it takes over again if Pro is deactivated. Every other call
		 * goes to the SDK object unchanged.
		 */
		class Portfolio_Block_FS_Handoff
		{
			/** @var object The opt-in SDK object. */
			private $fs;

			public function __construct($fs)
			{
				$this->fs = $fs;
			}

			/**
			 * Does nothing; see the class comment.
			 *
			 * @param bool   $is_premium Unused.
			 * @param string $file       Unused; Pro's main plugin file.
			 * @return void
			 */
			public function set_basename($is_premium, $file) // phpcs:ignore Generic.CodeAnalysis.UnusedFunctionParameter.FoundAfterLastUsed -- Signature Pro calls.
			{
			}

			/**
			 * Whether the full Freemius SDK answers these calls instead of Freemius
			 * Lite, because another active plugin loaded it first.
			 *
			 * @return bool
			 */
			public function is_full_sdk()
			{
				return $this->fs instanceof \Freemius;
			}

			public function __call($name, $arguments)
			{
				return $this->fs->$name(...$arguments);
			}
		}
	}

	if (!function_exists('pfb_fs')) {
		function pfb_fs()
		{
			global $pfb_fs;

			if (!isset($pfb_fs)) {

				require_once dirname(__FILE__) . '/vendor/freemius-lite/start.php';

				$pfbConfig = array(
					'id' => '21321',
					'slug' => 'portfolio-block',
					'premium_slug' => 'portfolio-block-pro',
					'type' => 'plugin',
					'public_key' => 'pk_98bee5fd04ff2afd384aca969621a',
					'is_premium' => false,
					'premium_suffix' => 'Pro',
					'has_premium_version' => true,
					'has_addons' => false,
					'has_paid_plans' => true,
					'is_org_compliant' => true,
					'__FILE__' => __FILE__,
					'icon' => PORTFOLIO_BLOCK_DIR_URL . 'public/images/banner-icon.svg',
					'menu' => array(
						'slug' => 'edit.php?post_type=pfb',
						'first-path' => 'edit.php?post_type=pfb&page=pfb-dashboard#/welcome',
						'contact' => false,
						'support' => false,
						'affiliation' => false,
						'pricing' => false,
					),
				);


				$pfb_fs = new Portfolio_Block_FS_Handoff(fs_lite_dynamic_init($pfbConfig));
			}

			return $pfb_fs;
		}

		// Init Freemius.
		pfb_fs();
		// Signal that SDK was initiated.
		do_action('portfolio_block_fs_loaded');

		/*
		 * Only when another active plugin has loaded the full Freemius SDK, which
		 * Freemius Lite then hands over to. Its Upgrade (pricing) and Contact Us
		 * pages are hidden in the menu config above, but it still registers them and
		 * links to them from a few places. Send those links to the dashboard's own
		 * Pricing tab, drop the "Contact Support" link from the deactivation form, and
		 * redirect anyone who opens either page by URL. The pricing page with
		 * ?checkout=true is left alone: it only forwards to checkout.freemius.com (see
		 * readme). Freemius Lite has none of these pages and no add_filter().
		 */
		if (pfb_fs()->is_full_sdk()) {
			// Use the plugin's own icon, so the full SDK never looks for one online.
			pfb_fs()->add_filter('plugin_icon', function () {
				return PORTFOLIO_BLOCK_DIR_PATH . 'public/images/banner-icon.svg';
			});

			pfb_fs()->add_filter('pricing_url', function ($url) {
				return null === $url ? $url : admin_url('edit.php?post_type=pfb&page=pfb-dashboard#/pricing');
			});

			pfb_fs()->add_filter('uninstall_reasons', function ($reasons) {
				foreach ($reasons as $type => $list) {
					foreach ((array) $list as $i => $reason) {
						if (isset($reason['internal_message']) && false !== strpos($reason['internal_message'], 'page=portfolio-block-contact')) {
							$reasons[$type][$i]['internal_message'] = '';
						}
					}
				}
				return $reasons;
			});

			add_action('admin_init', function () {
				$page = isset($_GET['page']) ? sanitize_key(wp_unslash($_GET['page'])) : ''; // phpcs:ignore WordPress.Security.NonceVerification.Recommended -- Read-only redirect.
				$is_checkout = isset($_GET['checkout']) && 'true' === sanitize_text_field(wp_unslash($_GET['checkout'])); // phpcs:ignore WordPress.Security.NonceVerification.Recommended -- Read-only check.
				if ('portfolio-block-contact' === $page || ('portfolio-block-pricing' === $page && ! $is_checkout)) {
					wp_safe_redirect(admin_url('edit.php?post_type=pfb&page=pfb-dashboard#/pricing'));
					exit;
				}
			}, 1);
		}
	}

	require_once PORTFOLIO_BLOCK_DIR_PATH . 'includes/utils/functions.php';
	require_once PORTFOLIO_BLOCK_DIR_PATH . 'includes/plugin.php';

}