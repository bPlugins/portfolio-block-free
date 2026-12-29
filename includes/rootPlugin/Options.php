<?php
/**
 * The plugin's settings, kept in one options array: `portfolio_block_options`.
 *
 * - `google_fonts`     Load fonts saved in a Portfolio block from
 *                      Google Fonts. Off by default: until an administrator turns
 *                      it on, no visitor's browser is sent to Google.
 * - `template_consent` The Template Library is connected to templates.bplugins.com
 *                      (written by PortfolioBlock\Templates\Templates). Off by default.
 * - `delete_data`      Delete the portfolios and these settings when the plugin is
 *                      deleted from the Plugins screen (see uninstall.php).
 *
 * @package Portfolio_Block
 */

namespace PortfolioBlock;

if (!defined('ABSPATH')) {
	exit;
}

class Options
{
	/** The options array, shared with the Template Library's consent flag. */
	const KEY = 'portfolio_block_options';

	/** Nonce action for the settings saved from the dashboard. */
	const NONCE = 'portfolio_block_settings';

	public function __construct()
	{
		add_action('wp_ajax_portfolio_block_save_google_fonts', [$this, 'saveGoogleFonts']);
		add_action('wp_ajax_portfolio_block_save_uninstall_option', [$this, 'saveUninstallOption']);
	}

	/**
	 * All settings, with their defaults filled in.
	 *
	 * @return array
	 */
	public static function all()
	{
		return array_merge(
			[
				'google_fonts'     => false,
				'template_consent' => false,
				'delete_data'      => false,
			],
			(array) get_option(self::KEY, [])
		);
	}

	/**
	 * One setting, as a boolean.
	 *
	 * @param string $key Setting name.
	 * @return bool
	 */
	public static function get($key)
	{
		$options = self::all();

		return !empty($options[$key]);
	}

	/**
	 * Save one setting. The other keys of the array (template_consent among
	 * them) are kept as they are.
	 *
	 * @param string $key   Setting name.
	 * @param bool   $value New value.
	 * @return void
	 */
	public static function set($key, $value)
	{
		$options       = (array) get_option(self::KEY, []);
		$options[$key] = (bool) $value;

		update_option(self::KEY, $options);
	}

	/**
	 * Whether Google Fonts may be loaded. Off by default.
	 *
	 * @return bool
	 */
	public static function googleFonts()
	{
		return self::get('google_fonts');
	}

	/**
	 * The dashboard's Settings page.
	 *
	 * @return string
	 */
	public static function settingsUrl()
	{
		return admin_url('edit.php?post_type=pfb&page=pfb-dashboard#/settings');
	}

	/**
	 * Nonce and capability for the dashboard's settings. Ends the request
	 * when either fails.
	 *
	 * @return void
	 */
	private function guard()
	{
		check_ajax_referer(self::NONCE, 'nonce');

		if (!current_user_can('manage_options')) {
			wp_send_json_error(__('Permission denied.', 'portfolio-block'), 403);
		}
	}

	/**
	 * The `enabled` value the dashboard posts: the string "true" or "false".
	 *
	 * @return bool
	 */
	private function postedEnabled()
	{
		// phpcs:ignore WordPress.Security.NonceVerification.Missing -- guard() runs first.
		return isset($_POST['enabled']) && 'true' === sanitize_text_field(wp_unslash($_POST['enabled']));
	}

	/**
	 * Turn Google Fonts on or off. Administrators only.
	 *
	 * @return void
	 */
	public function saveGoogleFonts()
	{
		$this->guard();

		$enabled = $this->postedEnabled();
		self::set('google_fonts', $enabled);

		wp_send_json_success([
			'enabled' => $enabled,
			'message' => $enabled
				? __('Google Fonts are on. Fonts chosen in the Portfolio block now load from Google.', 'portfolio-block')
				: __('Google Fonts are off. Nothing is loaded from Google.', 'portfolio-block'),
		]);
	}

	/**
	 * Turn data deletion on uninstall on or off. Administrators only.
	 *
	 * @return void
	 */
	public function saveUninstallOption()
	{
		$this->guard();

		$enabled = $this->postedEnabled();
		self::set('delete_data', $enabled);

		wp_send_json_success([
			'enabled' => $enabled,
			'message' => $enabled
				? __('Data deletion enabled. Your portfolios and settings will be deleted when the plugin is deleted.', 'portfolio-block')
				: __('Your portfolios and settings will be kept when the plugin is deleted.', 'portfolio-block'),
		]);
	}
}
