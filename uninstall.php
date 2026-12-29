<?php
/**
 * Runs when Portfolio Block is deleted from the Plugins screen.
 *
 * Each site is cleaned on its own; on multisite every site of the network is
 * visited, and each follows its own "Delete plugin data on uninstall" setting
 * (Portfolio > Help & Demos > Settings). With that setting off, which is the
 * default, the portfolios and settings are kept, so reinstalling the plugin
 * brings them back.
 *
 * @package Portfolio_Block
 */

if (!defined('WP_UNINSTALL_PLUGIN')) {
	exit;
}

/**
 * Whether Portfolio Block Pro is installed, active or not.
 *
 * Pro works on the same portfolios (the pfb posts) and the same settings, so
 * while it is installed none of them is deleted, even with "Delete plugin
 * data" turned on. Asked through get_plugins(), so a moved plugins folder is
 * followed.
 *
 * @return bool
 */
function portfolio_block_uninstall_pro_is_installed() {
	if (!function_exists('get_plugins')) {
		require_once ABSPATH . 'wp-admin/includes/plugin.php';
	}

	foreach (array_keys(get_plugins()) as $portfolio_block_plugin_file) {
		if (0 === strpos($portfolio_block_plugin_file, 'portfolio-block-pro/')) {
			return true;
		}
	}

	return false;
}

/**
 * Clean up the current site.
 *
 * @param bool $pro_installed Whether Portfolio Block Pro is installed.
 * @return bool Whether this site's portfolios and settings were deleted.
 */
function portfolio_block_uninstall_site($pro_installed) {
	global $wpdb;

	/*
	 * Cached Template Library answers (transients named
	 * portfolio_block_tpl_<md5>, pfb_tpl_<md5> before 2.3.1). They are only a
	 * cache of what templates.bplugins.com returned, so they are always removed, whatever the "Delete plugin data" setting.
	 */
	$wpdb->query( // phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery, WordPress.DB.DirectDatabaseQuery.NoCaching -- one-off cleanup on uninstall.
		$wpdb->prepare(
			"DELETE FROM {$wpdb->options} WHERE option_name LIKE %s OR option_name LIKE %s OR option_name LIKE %s OR option_name LIKE %s",
			$wpdb->esc_like('_transient_portfolio_block_tpl_') . '%',
			$wpdb->esc_like('_transient_timeout_portfolio_block_tpl_') . '%',
			$wpdb->esc_like('_transient_pfb_tpl_') . '%',
			$wpdb->esc_like('_transient_timeout_pfb_tpl_') . '%'
		)
	);

	/*
	 * Everything below only when an administrator turned on "Delete plugin
	 * data on uninstall", and never while Portfolio Block Pro is installed,
	 * which uses the same portfolios, settings and opt-in answers.
	 */
	$portfolio_block_options = (array) get_option('portfolio_block_options', []);

	if (empty($portfolio_block_options['delete_data']) || $pro_installed) {
		return false;
	}

	$portfolio_block_ids = get_posts([
		'post_type'        => 'pfb',
		'post_status'      => 'any',
		'numberposts'      => -1,
		'fields'           => 'ids',
	]);

	// 'any' leaves out trashed and auto-draft posts.
	$portfolio_block_ids = array_merge($portfolio_block_ids, get_posts([
		'post_type'        => 'pfb',
		'post_status'      => ['trash', 'auto-draft'],
		'numberposts'      => -1,
		'fields'           => 'ids',
	]));

	foreach (array_unique($portfolio_block_ids) as $portfolio_block_id) {
		wp_delete_post($portfolio_block_id, true);
	}

	foreach (['portfolio_block_options', 'pfb_disabled_blocks', 'pfbFavoritesTemplates'] as $portfolio_block_option) {
		delete_option($portfolio_block_option);
	}

	/*
	 * Options the opt-in SDK (Freemius Lite), or an older version of it, keeps
	 * for this plugin only. The options of the full Freemius SDK (unique_id,
	 * fs_accounts and the other fs_* options) belong to every plugin that uses
	 * them and are never touched.
	 */
	foreach (['portfolio-block-redirect', 'portfolio-block-opt_in', 'portfolio-block-info-check', 'portfolio-block-marketing-allowed'] as $portfolio_block_option) {
		delete_option($portfolio_block_option);
	}

	/*
	 * This plugin's own entries in the option Freemius Lite shares between
	 * plugins (fs_lite_accounts). Other plugins' entries are kept; the shared
	 * options go only when no plugin has an entry left. Nothing is sent.
	 */
	$portfolio_block_fs_uninstall = __DIR__ . '/vendor/freemius-lite/inc/Uninstall.php';

	if (file_exists($portfolio_block_fs_uninstall)) {
		require_once $portfolio_block_fs_uninstall;
		fs_lite_uninstall('portfolio-block');
	}

	/*
	 * The marker the Template Library puts on images it imported, so the same
	 * image isn't downloaded twice (includes/Templates/Image.php). Only the
	 * marker is removed: the images stay in the Media Library.
	 */
	delete_post_meta_by_key('_pfb_templates_image_hash');

	return true;
}

$portfolio_block_pro_installed = portfolio_block_uninstall_pro_is_installed();

// Stays true only if every site had "Delete plugin data" turned on.
$portfolio_block_all_deleted = true;

if (is_multisite()) {
	foreach (get_sites(['fields' => 'ids', 'number' => 0]) as $portfolio_block_site_id) {
		switch_to_blog($portfolio_block_site_id);
		$portfolio_block_all_deleted = portfolio_block_uninstall_site($portfolio_block_pro_installed) && $portfolio_block_all_deleted;
		restore_current_blog();
	}
} else {
	$portfolio_block_all_deleted = portfolio_block_uninstall_site($portfolio_block_pro_installed);
}

/*
 * Each user's favourite templates (user meta since 2.3.1; the site-wide option
 * of older versions is deleted above). User meta is shared by the whole
 * network, so it goes only when no site keeps its data.
 */
if ($portfolio_block_all_deleted) {
	delete_metadata('user', 0, 'pfbFavoritesTemplates', '', true);
}

/*
 * Every user's "dismissed" mark for the sale banner. User meta is shared by
 * the whole network and is only a dismissal, so it is always removed.
 */
delete_metadata('user', 0, 'pfb_promo_banner_dismissed_permanent', '', true);
