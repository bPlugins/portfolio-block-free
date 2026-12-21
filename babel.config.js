/**
 * Translations, as bpl-tools sets them up (see ../bpl-tools/i18n/readme.md).
 *
 * 1. babel-plugin-text-domain gives every __() call under bpl-tools this
 *    plugin's text domain, so the shared components are translated with the
 *    plugin's own language files. Must come before makepot.
 * 2. babel-plugin-makepot writes languages/portfolio-block-js.pot while the
 *    plugin builds. `npm run i18n` merges it into languages/portfolio-block.pot.
 *    Build cold first (npm run clean:cache), or cached files add no strings.
 */
module.exports = {
	presets: ['@wordpress/babel-preset-default'],
	plugins: [
		['../bpl-tools/i18n/babel-plugin-text-domain', { domain: 'portfolio-block' }],
		['@wordpress/babel-plugin-makepot', { output: 'languages/portfolio-block-js.pot' }]
	]
};
