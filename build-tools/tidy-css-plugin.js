/**
 * Tidies the shared bpl-tools styles in this plugin's CSS files.
 *
 * bpl-tools' stylesheets serve many plugins. Compiled into this one they brought
 * two things it should not have:
 *
 * 1. Rules for parts this plugin does not use (see UNUSED). They are removed.
 * 2. In the editor stylesheet, short helper classes (.mt15, .gap5 …) and a few
 *    editor rules that match anything in the editor, other plugins' blocks and
 *    panels included. They are limited to this plugin's own controls and blocks.
 *    `:where()` adds no specificity, so they win and lose as before.
 */
const postcss = require('postcss');
const { Compilation, sources } = require('webpack');

const PLUGIN = 'TidyCssPlugin';

const UNUSED = /\.(onSale|sidebarAccess|is-pro|toPricing|bPlVideoModal|CalendarDay[\w-]*|DayPicker[\w-]*|bPlColorPopover|bPlMediaArea|bplMediaAreaErrorMessage|bPlMediaPlaceholder|bPlUrlInput|bPlCustomPopover\w*|bPlAutoTab|bPlDashboardContainer|bPlDashboardDemosGallery|pricingLicenseSwitcher|pricingLicenseBtn|fcSpinner|blocksGroup)(?![\w-])/;

const CONTROLS = ':where([class*="bPl"], [class*="bpl"], [class*="pfb"])';
const HAS_BLOCK = ':where(:has([data-type^="pfb/"]))';
const IS_BLOCK = ':where([data-type^="pfb/"], :has(> [data-type^="pfb/"]))';

/** @param {string} selector One selector of a rule. */
function narrow(selector) {
	if (/^\.(gap|m[tblr])\d+$/.test(selector) || /^\.components-button\.has-icon\b/.test(selector)) {
		return `${CONTROLS} ${selector}`;
	}

	if (/^\.edit-post-visual-editor \.editor-styles-wrapper$/.test(selector)) {
		return `${selector}${HAS_BLOCK}`;
	}

	if (/^\.(wp-block|block-editor-block-list__block)\[data-align=["']?full["']?\]$/.test(selector)) {
		return `${selector}${IS_BLOCK}`;
	}

	return selector;
}

/**
 * @param {string} css
 * @return {string} The tidied stylesheet.
 */
function tidy(css) {
	const root = postcss.parse(css);

	root.walkRules((rule) => {
		if ('atrule' === rule.parent.type && /keyframes$/.test(rule.parent.name)) {
			return;
		}

		const kept = rule.selectors.filter((selector) => !UNUSED.test(selector)).map(narrow);

		if (!kept.length) {
			rule.remove();
		} else if (kept.join() !== rule.selectors.join()) {
			rule.selectors = kept;
		}
	});

	root.walkAtRules('media', (media) => {
		if (!media.nodes.length) {
			media.remove();
		}
	});

	return root.toString();
}

class TidyCssPlugin {
	apply(compiler) {
		compiler.hooks.thisCompilation.tap(PLUGIN, (compilation) => {
			compilation.hooks.processAssets.tap(
				// Before the minifier, and before MaxLineLengthPlugin looks at the files.
				{ name: PLUGIN, stage: Compilation.PROCESS_ASSETS_STAGE_OPTIMIZE },
				(assets) => {
					Object.keys(assets)
						.filter((name) => name.endsWith('.css'))
						.forEach((name) => {
							const css = assets[name].source().toString();
							const next = tidy(css);

							if (next !== css) {
								compilation.updateAsset(name, new sources.RawSource(next));
							}
						});
				}
			);
		});
	}
}

module.exports = TidyCssPlugin;
module.exports.tidy = tidy;
