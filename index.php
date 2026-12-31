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

/*
 * Names in this plugin start with PORTFOLIO_BLOCK_, Portfolio_Block_,
 * portfolio_block_ or the PortfolioBlock namespace. Two older kinds of name
 * still start with "pfb" on purpose:
 * - pfb_fs(): Portfolio Block Pro calls it to see that this plugin is active
 *   (includes/pro-handoff.php).
 * - The post type and shortcode (pfb), the block (pfb/portfolio), the options
 *   and the post and user meta: they are saved in users' sites, and renaming
 *   them would break existing portfolios and settings.
 *   So are older names on the page, such as window.pfbTemplateLibrary and the
 *   pfb classes, which site owners may use in their own CSS.
 */

/*
 * Another copy can be active in another folder: Pro, an older version, or a
 * second copy of this one. Wait until WordPress has read every plugin file,
 * whatever the order, and load only when no other copy did. This plugin takes
 * over again when that copy is deactivated. A closure, because a second copy of
 * this file must not declare the same function again.
 */
$portfolio_block_load = static function () {
	if (defined('PORTFOLIO_BLOCK_DIR_PATH') || function_exists('pfb_fs')) {
		return;
	}

	define('PORTFOLIO_BLOCK_PLUGIN_VERSION', '2.3.1');
	define('PORTFOLIO_BLOCK_DIR_URL', plugin_dir_url(__FILE__));
	define('PORTFOLIO_BLOCK_DIR_PATH', plugin_dir_path(__FILE__));
	define('PORTFOLIO_BLOCK_PLUGIN_BASENAME', plugin_basename(__FILE__));

	require_once PORTFOLIO_BLOCK_DIR_PATH . 'includes/pro-handoff.php';
	require_once PORTFOLIO_BLOCK_DIR_PATH . 'includes/plugin.php';
};

if (did_action('plugins_loaded')) {
	$portfolio_block_load(); // The request that activates this plugin.
} else {
	add_action('plugins_loaded', $portfolio_block_load, 1);
}

unset($portfolio_block_load);
