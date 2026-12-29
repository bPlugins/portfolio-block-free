import { __ } from '@wordpress/i18n';

import Library from './Library';

import { portfolioIcon } from '../admin/utils/icons';

/**
 * The library builds the favourites action from this as
 * `${prefix}_template_favorites`, so it has to match the
 * wp_ajax_portfolio_block_template_favorites handler registered in
 * includes/Templates/Templates.php. It does not choose where favourites are
 * saved: the PHP always uses its own key.
 */
const prefix = 'portfolio_block';

/**
 * Portfolio Block's Template Library button and modal.
 *
 * A thin wrapper: everything specific to this plugin — its name, its icon and
 * the endpoints it talks to — is passed in here, and ./Library owns the rest
 * of the behaviour.
 *
 * The nonce and the connection state arrive on `window.pfbTemplateLibrary`,
 * printed alongside this script by Templates::enqueue(). Without the nonce
 * every endpoint refuses the request, which is why it is read rather than
 * defaulted.
 *
 * The library opens on the templates that ship with the plugin, which this
 * site answers itself. Nothing is requested from the template server until an
 * administrator clicks "Connect online templates" in the sidebar and confirms
 * on the Connect screen (saved by the portfolio_block_template_consent action); the PHP
 * makes no such request before then either (WordPress.org guideline 7).
 * Disconnect, at the bottom of the sidebar, goes back to the bundled templates.
 *
 * ./Library is built on the shared bpl-tools Template Library (its styles,
 * Portal and data hooks) without its Free/Pro parts: the PHP leaves the
 * server's Pro templates out, so every template listed can be imported.
 */
const TemplateLibrary = () => {
	const { nonce = '', consent = {} } = window.pfbTemplateLibrary || {};

	return (
		<Library
			prefix={prefix}
			logo={portfolioIcon}
			buttonLabel={__('Template Library', 'portfolio-block')}
			modalTitle={__('Portfolio Templates', 'portfolio-block')}
			types={['patterns']}
			ajaxActionMain="portfolio_block_templates_main"
			ajaxActionTemplates="portfolio_block_templates"
			ajaxActionImport="portfolio_block_template_import"
			ajaxActionCounts="portfolio_block_template_counts"
			nonce={nonce}
			consent={{
				granted: !!consent.granted,
				canGrant: !!consent.canGrant,
				ajaxAction: 'portfolio_block_template_consent',
				host: 'templates.bplugins.com',
				termsUrl: 'https://bplugins.com/terms-of-service/',
				privacyUrl: 'https://bplugins.com/privacy-policy/',
			}}
		/>
	);
};

export default TemplateLibrary;
