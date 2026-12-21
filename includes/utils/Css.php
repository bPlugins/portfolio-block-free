<?php

namespace PFB;

if (!defined('ABSPATH')) {
	exit;
}

/**
 * Style-tab CSS for blocks that render on the server, built from the same
 * attribute shapes the bpl-tools controls save, and matching what
 * bpl-tools/utils/getCSS.js prints in the editor.
 *
 * Every value is validated here before it reaches a stylesheet.
 */
class Css
{
	/** "a, b" scoped under $root: "#x a, #x b". */
	public static function scope($root, $selectors)
	{
		return implode(',', array_map(function ($s) use ($root) {
			return $root . ' ' . trim($s);
		}, explode(',', $selectors)));
	}

	public static function color($value)
	{
		$value = is_string($value) ? trim($value) : '';

		return preg_match('/^(#[0-9a-f]{3,8}|(rgb|hsl)a?\([\d\s.,%]+\)|transparent)$/i', $value) ? $value : '';
	}

	/** A CSS length; a bare number is taken as px, as getTypoCSS does. */
	public static function length($value)
	{
		if (is_int($value) || is_float($value) || (is_string($value) && preg_match('/^\d+(\.\d+)?$/', $value))) {
			return $value . 'px';
		}

		return is_string($value) && preg_match('/^-?\d+(\.\d+)?(px|em|rem|%|vh|vw)$/', trim($value)) ? trim($value) : '';
	}

	/** A BoxControl value ({top, right, bottom, left}) as one shorthand, or ''. */
	public static function box($value)
	{
		if (!is_array($value)) {
			return '';
		}

		$sides = array_map(function ($side) use ($value) {
			return self::length($value[$side] ?? '');
		}, ['top', 'right', 'bottom', 'left']);

		if (!array_filter($sides)) {
			return '';
		}

		return implode(' ', array_map(function ($v) {
			return '' === $v ? '0' : $v;
		}, $sides));
	}

	/**
	 * The same output as getTypoCSS(): family, weight, line height and letter
	 * spacing, and the size per device at the bpl-tools breakpoints.
	 *
	 * @return array ['css' => rules, 'font' => a Google Fonts <link> or '']
	 */
	public static function typo($selector, $t)
	{
		if (!is_array($t)) {
			return ['css' => '', 'font' => ''];
		}

		$family = isset($t['fontFamily']) && 'Default' !== $t['fontFamily'] ? sanitize_text_field($t['fontFamily']) : '';
		$family = preg_replace('/[^A-Za-z0-9 \-]/', '', $family);

		$size    = is_array($t['fontSize'] ?? null) ? $t['fontSize'] : ['desktop' => $t['fontSize'] ?? ''];
		$desktop = self::length($size['desktop'] ?? '');
		$tablet  = self::length($size['tablet'] ?? '') ?: $desktop;
		$mobile  = self::length($size['mobile'] ?? '') ?: $tablet;

		$base = '';

		if ($family) {
			$category = preg_replace('/[^a-z\-]/', '', strtolower($t['fontCategory'] ?? 'sans-serif'));
			$base    .= "font-family:'" . $family . "'," . ($category ?: 'sans-serif') . ';';
		}

		$weight = $t['fontWeight'] ?? '';
		if (is_numeric($weight) || in_array($weight, ['normal', 'bold'], true)) {
			$base .= 'font-weight:' . $weight . ';';
		}

		if ($desktop) {
			$base .= 'font-size:' . $desktop . ';';
		}

		$line = $t['lineHeight'] ?? '';
		if (is_numeric($line) || self::length($line)) {
			$base .= 'line-height:' . (is_numeric($line) ? $line : self::length($line)) . ';';
		}

		if ($spacing = self::length($t['letterSpace'] ?? '')) {
			$base .= 'letter-spacing:' . $spacing . ';';
		}

		$css = $base ? $selector . '{' . $base . '}' : '';

		if ($tablet && $tablet !== $desktop) {
			$css .= '@media only screen and (max-width: 1024px){' . $selector . '{font-size:' . $tablet . ';}}';
		}

		if ($mobile && $mobile !== $tablet) {
			$css .= '@media only screen and (max-width: 640px){' . $selector . '{font-size:' . $mobile . ';}}';
		}

		// Enqueued rather than printed: in a block theme it lands in <head>, and
		// in a classic theme WordPress prints it with the footer styles. One
		// handle per family, so a font used twice is loaded once. 'font' stays
		// in the result, empty, for the callers that still concatenate it.
		// Only while an administrator has turned Google Fonts on (Portfolio >
		// Help & Demos > Settings); off by default, so nothing goes to Google.
		if ($family && ($t['isUploadFont'] ?? true) && class_exists(__NAMESPACE__ . '\Options') && Options::googleFonts()) {
			$url = 'https://fonts.googleapis.com/css2?family=' . str_replace('%20', '+', rawurlencode($family)) . '&display=swap';

			// Google Fonts URLs are versioned by the family itself; a ?ver= would
			// only split the browser cache.
			wp_enqueue_style('pfb-gf-' . md5($family), $url, [], null); // phpcs:ignore WordPress.WP.EnqueuedResourceParameters.MissingVersion
		}

		return ['css' => $css, 'font' => ''];
	}
}
