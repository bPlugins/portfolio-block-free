<?php
if (!defined('ABSPATH')) {
	exit;
}

$id = wp_unique_id('pfbPortfolio-');

// esc_attr() leaves an entity that is already in a saved text alone, so the
// browser turned "R &amp; D" (how WordPress saves an Author's "R & D") into the
// text itself, but also &quot; into a quote that broke the JSON. Decode the
// entities here, as the browser did, and write quotes and & as \uXXXX.
$portfolio_block_attributes = map_deep($attributes, function ($value) {
	return is_string($value) ? html_entity_decode(wp_kses_normalize_entities($value), ENT_QUOTES | ENT_HTML5, 'UTF-8') : $value;
});

$portfolio_block_data = wp_json_encode($portfolio_block_attributes, JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT);

// WordPress runs shortcodes over the whole page, attributes included: a title
// such as "[gallery]" was replaced inside the JSON and broke it. As character
// codes the brackets are not seen as a shortcode; the browser reads them back.
$portfolio_block_data = str_replace(['[', ']'], ['&#091;', '&#093;'], esc_attr($portfolio_block_data));
?>
<div <?php echo get_block_wrapper_attributes(); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- core escapes the wrapper attributes. ?> id='<?php echo esc_attr($id); ?>'
    data-attributes='<?php echo $portfolio_block_data; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- escaped with esc_attr() above. ?>'></div>