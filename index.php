<?php

/**
 * Plugin Name: Portfolio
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

	// Constant
	define('PFB_PLUGIN_VERSION', isset($_SERVER['HTTP_HOST']) && 'localhost' === $_SERVER['HTTP_HOST'] ? time() : '2.3.1');
	define('PFB_DIR_URL', plugin_dir_url(__FILE__));
	define('PFB_DIR_PATH', plugin_dir_path(__FILE__));
	define('PFB_PLUGIN_BASENAME', plugin_basename(__FILE__));
	// Free build: no Pro code ships with this copy.
	define('PFB_HAS_PRO', false);
	define('PFB_IS_FREE', true);

	if (!class_exists('PFB_FS_Handoff')) {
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
		class PFB_FS_Handoff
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
					'menu' => array(
						'slug' => 'edit.php?post_type=pfb',
						'first-path' => 'edit.php?post_type=pfb&page=pfb-dashboard#/welcome',
						'support' => false,
					),
				);


				$pfb_fs = new PFB_FS_Handoff(fs_lite_dynamic_init($pfbConfig));
			}

			return $pfb_fs;
		}

		// Init Freemius.
		pfb_fs();
		// Signal that SDK was initiated.
		do_action('pfb_fs_loaded');
	}

	require_once PFB_DIR_PATH . 'includes/utils/functions.php';
	require_once PFB_DIR_PATH . 'includes/plugin.php';

}