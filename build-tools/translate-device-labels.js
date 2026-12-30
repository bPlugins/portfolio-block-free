/**
 * Webpack loader for bpl-tools/Components/Device/Device.js: makes the names of
 * the device buttons (Desktop, Tablet, Mobile) translatable. bpl-tools has them
 * as plain text. babel.config.js then adds this plugin's text domain.
 *
 * Only what is shown is translated. `label` stays English, because the button
 * also passes it to WordPress as the preview device: a translated value there
 * would stop the buttons from switching the device.
 *
 * @param {string} source The module.
 * @return {string} The module with translatable button names.
 */
const CHANGES = [
	["label: 'Desktop',", "label: 'Desktop', text: __('Desktop'),"],
	["label: 'Tablet',", "label: 'Tablet', text: __('Tablet'),"],
	["label: 'Mobile',", "label: 'Mobile', text: __('Mobile'),"],
	['const { label, name, icon } = item;', 'const { text, name, icon } = item;'],
	['aria-label={label}', 'aria-label={text}'],
	['title={label}', 'title={text}'],
];

module.exports = function translateDeviceLabels(source) {
	const code = CHANGES.reduce((result, [from, to]) => {
		if (2 !== result.split(from).length) {
			throw new Error(`translate-device-labels: "${from}" not found once; check the bpl-tools version.`);
		}

		return result.replace(from, to);
	}, source);

	return `import { __ } from '@wordpress/i18n';\n${code}`;
};
