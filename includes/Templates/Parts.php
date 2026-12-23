<?php
/**
 * The pieces every built-in template is assembled from.
 *
 * Serialising blocks by hand is where templates break, so it happens in one
 * place: attributes go through wp_json_encode because they are JSON, and the
 * static core blocks print the class names and inline styles the editor would
 * have saved. A group that omits them renders with no background until
 * somebody opens the page and saves it again.
 *
 * @package Portfolio_Block
 */

namespace PortfolioBlock\Templates;

if (!defined('ABSPATH')) {
	exit;
}

class Parts {

	/**
	 * block.json defaults, decoded once per request and keyed by block name.
	 *
	 * @var array
	 */
	private static $defaults = [];

	/* ------------------------------------------------------------ blocks */

	/**
	 * One block with nothing inside it.
	 *
	 * Every portfolio block renders on the server and saves `null`, so this is
	 * the shape all of them take.
	 *
	 * @param string $name  Block name, e.g. pfb/portfolio.
	 * @param array  $attrs Block attributes.
	 * @return string
	 */
	public static function block($name, array $attrs = []) {
		// The space after the closing brace is not cosmetic. WordPress's block
		// grammar matches attributes as `{...}\s+`, so `{...}/-->` parses as a
		// block with no attributes at all — or not at all — and the editor drops
		// it without saying anything.
		$json = $attrs ? ' ' . wp_json_encode($attrs) . ' ' : ' ';

		return '<!-- wp:' . $name . $json . '/-->';
	}

	/**
	 * One block with content inside it.
	 *
	 * @param string $name
	 * @param array  $attrs
	 * @param string $inner Already-serialised inner blocks.
	 * @return string
	 */
	public static function wrap($name, array $attrs, $inner) {
		$json = $attrs ? ' ' . wp_json_encode($attrs) . ' ' : ' ';

		return '<!-- wp:' . $name . $json . '-->' . $inner . '<!-- /wp:' . $name . ' -->';
	}

	/* -------------------------------------------------------- attributes */

	/**
	 * A block's attributes, built on top of its own block.json defaults.
	 *
	 * The portfolio blocks keep their styles in deep nested objects, and the
	 * front end destructures them without a fallback — so a template that
	 * supplies half of `portfolioStyles` takes the block down with it. This
	 * fills every override in over the default it replaces, so a template only
	 * has to write what it changes and still saves a complete object.
	 *
	 * Only the keys a template touches are written out. Everything else is
	 * left to WordPress, which fills missing top-level attributes from
	 * block.json at render time — that keeps the saved markup small.
	 *
	 * @param string $name      Block name, e.g. pfb/case-study.
	 * @param array  $overrides What the template changes, merged in deep.
	 * @param array  $base      Whole top-level values to start from instead of
	 *                          the defaults — what a theme preset hands over.
	 * @return array
	 */
	public static function attrs($name, array $overrides, array $base = []) {
		$defaults = self::defaults($name);
		$out      = [];

		foreach (array_unique(array_merge(array_keys($base), array_keys($overrides))) as $key) {
			$value = array_key_exists($key, $base) ? $base[$key] : ($defaults[$key] ?? null);

			$out[$key] = array_key_exists($key, $overrides) ? self::merge($value, $overrides[$key]) : $value;
		}

		return $out;
	}

	/**
	 * Every default a block declares, keyed by attribute.
	 *
	 * Read from the built block.json — that is the one WordPress registered —
	 * and from src only when the build has not been run.
	 *
	 * Empty JSON objects are kept as objects. Decoded to PHP arrays they would
	 * come back out as `[]`, and a style object that was `{}` in block.json
	 * would reach the block as an array.
	 *
	 * @param string $name Block name.
	 * @return array
	 */
	public static function defaults($name) {
		if (isset(self::$defaults[$name])) {
			return self::$defaults[$name];
		}

		$slug = substr($name, strpos($name, '/') + 1);
		$out  = [];

		foreach (['build', 'src'] as $dir) {
			$file = PORTFOLIO_BLOCK_DIR_PATH . $dir . '/blocks/' . $slug . '/block.json';

			if (!file_exists($file)) {
				continue;
			}

			$json = json_decode(file_get_contents($file)); // phpcs:ignore WordPress.WP.AlternativeFunctions.file_get_contents_file_get_contents -- a local file inside the plugin.

			if (isset($json->attributes)) {
				foreach ($json->attributes as $key => $attribute) {
					if (property_exists($attribute, 'default')) {
						$out[$key] = self::to_array($attribute->default);
					}
				}
			}

			break;
		}

		self::$defaults[$name] = $out;

		return $out;
	}

	/**
	 * Decoded JSON to PHP arrays, keeping `{}` as an object.
	 *
	 * @param mixed $value
	 * @return mixed
	 */
	private static function to_array($value) {
		if (is_object($value)) {
			$vars = get_object_vars($value);

			return $vars ? array_map([__CLASS__, 'to_array'], $vars) : new \stdClass();
		}

		return is_array($value) ? array_map([__CLASS__, 'to_array'], $value) : $value;
	}

	/**
	 * Lay an override over a default.
	 *
	 * Objects merge key by key. A list replaces the list under it, but each
	 * object in it is first laid over the default entry at the same position —
	 * so an item can name only its title and text and keep the icons, images
	 * and flags that item already had.
	 *
	 * @param mixed $base
	 * @param mixed $over
	 * @return mixed
	 */
	private static function merge($base, $over) {
		if (!is_array($over) || !is_array($base)) {
			return $over;
		}

		if (self::is_list($over)) {
			if (!self::is_list($base) || !$base) {
				return $over;
			}

			$out = [];

			foreach ($over as $index => $item) {
				$shape = $base[$index] ?? $base[0];
				$out[] = is_array($item) && !self::is_list($item) && is_array($shape) && !self::is_list($shape)
					? self::merge($shape, $item)
					: $item;
			}

			return $out;
		}

		if (self::is_list($base) && $base) {
			return $over;
		}

		foreach ($over as $key => $value) {
			$base[$key] = array_key_exists($key, $base) ? self::merge($base[$key], $value) : $value;
		}

		return $base;
	}

	/**
	 * @param array $value
	 * @return bool
	 */
	private static function is_list(array $value) {
		return [] === $value || array_keys($value) === range(0, count($value) - 1);
	}

	/* ------------------------------------------------------------ layout */

	/**
	 * A tinted section around a template.
	 *
	 * This is what gives each template a look of its own without reaching
	 * further into the block's style attributes than it needs to. A core group
	 * around the outside is what an author would reach for anyway, and stays
	 * theirs to change afterwards.
	 *
	 * core/group is a static block: the markup below is its saved output, so
	 * the class and the inline style have to be printed here or the background
	 * does not appear until the page is opened and saved again.
	 *
	 * @param string $inner      Already-serialised inner blocks.
	 * @param string $background Hex colour, or '' for no background.
	 * @param string $radius     Corner radius, e.g. '20px', or '' for none.
	 * @return string
	 */
	public static function section($inner, $background = '', $radius = '20px') {
		/*
		 * Fluid rather than fixed. 64px above and below is right on a desktop
		 * and a third of the screen on a phone — and block spacing has no
		 * breakpoints to set it per device, so the value itself has to bend.
		 */
		$pad = [
			'top'    => 'clamp(32px, 6vw, 72px)',
			'right'  => 'clamp(16px, 4vw, 40px)',
			'bottom' => 'clamp(32px, 6vw, 72px)',
			'left'   => 'clamp(16px, 4vw, 40px)',
		];

		$style = ['spacing' => ['padding' => $pad]];
		$css   = '';

		if ('' !== $radius) {
			$style['border'] = ['radius' => $radius];
			$css            .= 'border-radius:' . $radius . ';';
		}

		if ('' !== $background) {
			$style['color'] = ['background' => $background];
			$css           .= 'background-color:' . $background . ';';
		}

		$css .= 'padding-top:' . $pad['top'] . ';padding-right:' . $pad['right']
			. ';padding-bottom:' . $pad['bottom'] . ';padding-left:' . $pad['left'] . ';';

		$attrs = ['align' => 'wide', 'style' => $style, 'layout' => ['type' => 'constrained', 'wideSize' => '1200px']];
		$class = 'wp-block-group alignwide' . ('' !== $background ? ' has-background' : '');

		return '<!-- wp:group ' . wp_json_encode($attrs) . ' -->'
			. '<div class="' . esc_attr($class) . '" style="' . esc_attr(rtrim($css, ';')) . '">'
			. $inner
			. '</div>'
			. '<!-- /wp:group -->';
	}

	/**
	 * The eyebrow, heading and intro line a template opens with.
	 *
	 * @param string $eyebrow Small kicker above the heading, or ''.
	 * @param string $title   Heading text.
	 * @param string $intro   Line under the heading, or ''.
	 * @param string $ink     Heading colour, or '' to inherit the theme.
	 * @param string $muted   Eyebrow and intro colour, or '' to inherit.
	 * @return string
	 */
	public static function intro($eyebrow, $title, $intro = '', $ink = '', $muted = '') {
		$out = '' !== $eyebrow ? self::paragraph($eyebrow, $muted, 'small') : '';
		$out .= self::heading($title, 2, $ink, 'x-large');

		if ('' !== $intro) {
			$out .= self::paragraph($intro, $muted, 'medium');
		}

		return $out . self::spacer('clamp(20px, 4vw, 40px)');
	}

	/**
	 * A named font size from the theme's own scale — 'small', 'medium',
	 * 'large', 'x-large'.
	 *
	 * A preset slug rather than a px value on purpose. The slug resolves to
	 * whatever scale the active theme defines, so a template keeps its
	 * proportions in every theme it is dropped into.
	 *
	 * @param string $size Preset slug, or '' for the theme default.
	 * @return string The class core adds for that preset, with a leading space.
	 */
	private static function size_class($size) {
		return '' === $size ? '' : ' has-' . $size . '-font-size';
	}

	/**
	 * @param string $text
	 * @param int    $level
	 * @param string $colour Hex colour, or '' to inherit the theme.
	 * @param string $size   Font size preset slug, or '' for the theme default.
	 * @param string $align  'center', 'left', 'right', or '' for none.
	 * @return string
	 */
	public static function heading($text, $level = 2, $colour = '', $size = '', $align = 'center') {
		$attrs = ['level' => (int) $level];
		$class = 'wp-block-heading';
		$css   = '';

		if ('' !== $align) {
			$attrs = ['textAlign' => $align] + $attrs;
			$class = 'wp-block-heading has-text-align-' . $align;
		}

		if ('' !== $colour) {
			$attrs['style'] = ['color' => ['text' => $colour]];
			$class         .= ' has-text-color';
			$css            = ' style="color:' . esc_attr($colour) . '"';
		}

		if ('' !== $size) {
			$attrs['fontSize'] = $size;
			$class            .= self::size_class($size);
		}

		return '<!-- wp:heading ' . wp_json_encode($attrs) . ' -->'
			. '<h' . (int) $level . ' class="' . esc_attr($class) . '"' . $css . '>'
			. esc_html($text)
			. '</h' . (int) $level . '>'
			. '<!-- /wp:heading -->';
	}

	/**
	 * @param string $text
	 * @param string $colour Hex colour, or '' to inherit the theme.
	 * @param string $size   Font size preset slug, or '' for the theme default.
	 * @param string $align  'center', 'left', 'right', or '' for none.
	 * @return string
	 */
	public static function paragraph($text, $colour = '', $size = '', $align = 'center') {
		return self::rich(esc_html($text), $colour, $size, $align);
	}

	/**
	 * A paragraph that keeps a little inline markup — a bold label in front of
	 * a value, or a link. Anything beyond strong, em and a is stripped.
	 *
	 * @param string $html   Inline HTML.
	 * @param string $colour Hex colour, or '' to inherit the theme.
	 * @param string $size   Font size preset slug, or '' for the theme default.
	 * @param string $align  'center', 'left', 'right', or '' for none.
	 * @return string
	 */
	public static function rich($html, $colour = '', $size = '', $align = 'center') {
		$attrs   = [];
		$classes = [];
		$css     = '';

		if ('' !== $align) {
			$attrs['align'] = $align;
			$classes[]      = 'has-text-align-' . $align;
		}

		if ('' !== $colour) {
			$attrs['style'] = ['color' => ['text' => $colour]];
			$classes[]      = 'has-text-color';
			$css            = ' style="color:' . esc_attr($colour) . '"';
		}

		if ('' !== $size) {
			$attrs['fontSize'] = $size;
			$classes[]         = ltrim(self::size_class($size));
		}

		// Both of these have to collapse rather than print empty. An empty
		// attribute list encodes as `[]`, which the block grammar reads as no
		// block at all, and `class=""` is not what core writes either.
		$json  = $attrs ? ' ' . wp_json_encode($attrs) . ' ' : ' ';
		$class = $classes ? ' class="' . esc_attr(implode(' ', $classes)) . '"' : '';

		return '<!-- wp:paragraph' . $json . '-->'
			. '<p' . $class . $css . '>' . wp_kses($html, ['strong' => [], 'em' => [], 'a' => ['href' => true]]) . '</p>'
			. '<!-- /wp:paragraph -->';
	}

	/**
	 * Several buttons in one centred row.
	 *
	 * One core/buttons around all of them, so they sit side by side and wrap
	 * together on a narrow screen. No href: core/button saves the anchor
	 * without one when no URL is set, which is what puts the link prompt in
	 * front of whoever places the template — a placeholder '#' would look
	 * finished and go nowhere.
	 *
	 * An entry takes ['text', 'bg', 'color', 'outline', 'radius'].
	 *
	 * @param array  $buttons One entry per button.
	 * @param string $justify Row alignment: center, left or right.
	 * @return string
	 */
	public static function buttons(array $buttons, $justify = 'center') {
		$inner = '';

		foreach ($buttons as $button) {
			$bg  = isset($button['bg']) ? $button['bg'] : '';
			$ink = isset($button['color']) ? $button['color'] : ('' === $bg ? '' : '#ffffff');

			$attrs = [];
			$outer = 'wp-block-button';
			$link  = 'wp-block-button__link';
			$css   = '';

			if (!empty($button['outline'])) {
				$attrs['className'] = 'is-style-outline';
				$outer             .= ' is-style-outline';
			}

			// Border first: core/button saves its border styles ahead of colour.
			if (!empty($button['radius'])) {
				$attrs['style']['border']['radius'] = $button['radius'];
				$css                               .= 'border-radius:' . $button['radius'] . ';';
			}

			if ('' !== $ink) {
				$attrs['style']['color']['text'] = $ink;
				$link                           .= ' has-text-color';
				$css                            .= 'color:' . $ink . ';';
			}

			if ('' !== $bg) {
				$attrs['style']['color']['background'] = $bg;
				$link                                 .= ' has-background';
				$css                                  .= 'background-color:' . $bg . ';';
			}

			$inner .= self::wrap(
				'button',
				$attrs,
				'<div class="' . esc_attr($outer) . '"><a class="' . esc_attr($link . ' wp-element-button') . '"'
					. ('' === $css ? '' : ' style="' . esc_attr(rtrim($css, ';')) . '"') . '>'
					. esc_html($button['text']) . '</a></div>'
			);
		}

		$row = ['layout' => ['type' => 'flex', 'justifyContent' => $justify, 'flexWrap' => 'wrap']];

		return self::wrap('buttons', $row, '<div class="wp-block-buttons">' . $inner . '</div>');
	}

	/**
	 * Vertical breathing room. The portfolio blocks bring no top margin of
	 * their own.
	 *
	 * core/spacer is static as well, so its saved markup is printed here for
	 * the same reason section() prints its own.
	 *
	 * @param string $height
	 * @return string
	 */
	public static function spacer($height = '24px') {
		$attrs = ['height' => $height];

		return '<!-- wp:spacer ' . wp_json_encode($attrs) . ' -->'
			. '<div style="height:' . esc_attr($height) . '" aria-hidden="true" class="wp-block-spacer"></div>'
			. '<!-- /wp:spacer -->';
	}

	/* ------------------------------------------------------- core layout */

	/*
	 * The templates below are built from core blocks alone. They ship no
	 * script and no stylesheet of their own, and every layout rule they need —
	 * gaps, grid tracks, flex rows — is generated by WordPress from the layout
	 * attribute at render time, which is why none of it appears in the saved
	 * markup here.
	 */

	/**
	 * A plain group. Pass a layout in $attrs to make it a row or a grid.
	 *
	 * @param string $inner Already-serialised inner blocks.
	 * @param array  $attrs Group attributes. 'align' => 'wide' adds alignwide.
	 * @return string
	 */
	public static function group($inner, array $attrs = []) {
		$class = 'wp-block-group' . (isset($attrs['align']) ? ' align' . $attrs['align'] : '');

		return self::wrap('group', $attrs, '<div class="' . esc_attr($class) . '">' . $inner . '</div>');
	}

	/**
	 * Children side by side, pushed to either end, wrapping under each other
	 * when the row runs out of room — a heading with its button, say.
	 *
	 * @param string $inner
	 * @return string
	 */
	public static function row($inner) {
		return self::group($inner, [
			'layout' => ['type' => 'flex', 'flexWrap' => 'wrap', 'justifyContent' => 'space-between', 'verticalAlignment' => 'center'],
		]);
	}

	/**
	 * A grid whose column count follows the room it has: as many tracks as fit
	 * at $min wide, down to one on a phone. No breakpoints to maintain.
	 *
	 * @param string $inner
	 * @param string $min Smallest column width, e.g. '20rem'.
	 * @param string $gap Gap between cells.
	 * @return string
	 */
	public static function grid($inner, $min = '20rem', $gap = 'clamp(24px, 3vw, 32px)') {
		return self::group($inner, [
			'style'  => ['spacing' => ['blockGap' => $gap]],
			'layout' => ['type' => 'grid', 'minimumColumnWidth' => $min],
		]);
	}

	/**
	 * core/columns, stacking to one column under 782px.
	 *
	 * @param array  $columns One entry per column: ['inner' => ..., 'width' => '40%'|''].
	 * @param string $valign  top|center|bottom, or '' for stretch.
	 * @param string $gap     Gap between columns.
	 * @return string
	 */
	public static function columns(array $columns, $valign = '', $gap = 'clamp(32px, 5vw, 64px)') {
		$inner = '';

		foreach ($columns as $column) {
			$attrs = [];
			$class = 'wp-block-column';
			$css   = '';

			if ('' !== $valign) {
				$attrs['verticalAlignment'] = $valign;
				$class                     .= ' is-vertically-aligned-' . $valign;
			}

			if (!empty($column['width'])) {
				$attrs['width'] = $column['width'];
				$css            = ' style="flex-basis:' . esc_attr($column['width']) . '"';
			}

			$inner .= self::wrap('column', $attrs, '<div class="' . esc_attr($class) . '"' . $css . '>' . $column['inner'] . '</div>');
		}

		$attrs = ['style' => ['spacing' => ['blockGap' => ['top' => $gap, 'left' => $gap]]]];
		$class = 'wp-block-columns';

		if ('' !== $valign) {
			$attrs = ['verticalAlignment' => $valign] + $attrs;
			$class .= ' are-vertically-aligned-' . $valign;
		}

		return self::wrap('columns', $attrs, '<div class="' . esc_attr($class) . '">' . $inner . '</div>');
	}

	/**
	 * core/image with a fixed aspect ratio, cropped to cover.
	 *
	 * The ratio is what keeps the page from jumping as images arrive: the box
	 * is the right size before a byte of the photo has loaded. WordPress adds
	 * loading="lazy" and decoding="async" to it on the way out.
	 *
	 * @param string $photo  Sample image name (see photo()).
	 * @param string $alt    Alternative text.
	 * @param int    $width  Kept for the callers (see photo()).
	 * @param string $ratio  e.g. '3/2'.
	 * @param string $radius Corner radius, or ''.
	 * @return string
	 */
	public static function figure($photo, $alt, $width = 800, $ratio = '3/2', $radius = '16px') {
		$attrs = ['aspectRatio' => $ratio, 'scale' => 'cover', 'sizeSlug' => 'large'];
		$class = 'wp-block-image size-large';
		$css   = '';

		if ('' !== $radius) {
			$attrs['style'] = ['border' => ['radius' => $radius]];
			$class         .= ' has-custom-border';
			$css           .= 'border-radius:' . $radius . ';';
		}

		$css .= 'aspect-ratio:' . $ratio . ';object-fit:cover';

		// Not esc_url: that writes & as &#038;, and the editor saves &amp;.
		$src = esc_attr(esc_url_raw(self::photo($photo, $width)));

		return self::wrap(
			'image',
			$attrs,
			'<figure class="' . esc_attr($class) . '"><img src="' . $src . '" alt="' . esc_attr($alt) . '" style="' . esc_attr($css) . '"/></figure>'
		);
	}

	/**
	 * A full-width hairline.
	 *
	 * @param string $colour Hex colour.
	 * @return string
	 */
	public static function separator($colour = '#e5e7eb') {
		$attrs = ['style' => ['color' => ['background' => $colour]], 'className' => 'is-style-wide'];

		return self::wrap(
			'separator',
			$attrs,
			'<hr class="wp-block-separator has-text-color has-alpha-channel-opacity has-background is-style-wide" style="background-color:' . esc_attr($colour) . ';color:' . esc_attr($colour) . '"/>'
		);
	}

	/* ------------------------------------------------------------ assets */

	/**
	 * One of the sample images that ship with the plugin.
	 *
	 * The pictures in public/images/samples were drawn for this plugin
	 * (build-tools/generate-sample-images.js) and are released under its
	 * license, so a template loads nothing from another site. They are
	 * 1000x750 WebP files of 5-35 KB, small enough for any slot.
	 *
	 * @param string $name  File name under public/images/samples/, without ".webp".
	 * @param int    $width Kept for the callers; every sample has one size.
	 * @return string
	 */
	public static function photo($name, $width = 800) {
		unset($width);

		return PORTFOLIO_BLOCK_DIR_URL . 'public/images/samples/' . sanitize_file_name((string) $name) . '.webp';
	}

	/**
	 * The image object pfb/portfolio and pfb/case-study keep an image in.
	 *
	 * @param string $id    Sample image name (see photo()).
	 * @param string $alt   Alternative text.
	 * @param int    $width Kept for the callers (see photo()).
	 * @return array
	 */
	public static function image($id, $alt = '', $width = 800) {
		return [
			'id'    => null,
			'url'   => self::photo($id, $width),
			'alt'   => $alt,
			'title' => '',
		];
	}

	/**
	 * One entry of pfb/portfolio's `portfolios` array.
	 *
	 * `cats` has to name categories the template also lists in `categories`,
	 * or the filter shows a button that matches nothing. `height` is only read
	 * by Masonry Grid — tall, medium or short.
	 *
	 * @param string $photo       Sample image name (see photo()).
	 * @param string $title
	 * @param array  $cats        Category names.
	 * @param string $description
	 * @param string $height      tall|medium|short.
	 * @param int    $width       Kept for the callers (see photo()).
	 * @return array
	 */
	public static function work($photo, $title, array $cats, $description, $height = 'medium', $width = 800) {
		return [
			'image'       => self::image($photo, $title, $width),
			'title'       => $title,
			'link'        => '#',
			'cats'        => $cats,
			'height'      => $height,
			'description' => $description,
		];
	}

	/**
	 * The filter bar look shared by the pfb/portfolio templates: quiet
	 * buttons at rest, the accent for the active one, and no white panel
	 * behind the grid so it sits on the section's own colour.
	 *
	 * @param string $accent Active and hover button colour. Carries white text.
	 * @param string $line   Colour of the rule under the filter bar.
	 * @return array Overrides for Parts::attrs().
	 */
	public static function filter_look($accent, $line = '#e5e7eb') {
		return [
			'filterBtnColors'      => ['color' => '#334155', 'bg' => '#ffffff'],
			'filterBtnHoverColors' => ['color' => '#ffffff', 'bg' => $accent],
			'portfolioStyles'      => [
				'filter'      => ['borders' => ['bottom' => ['color' => $line, 'style' => 'solid', 'width' => '1px']]],
				'itemWrapper' => ['background' => ['color' => 'transparent']],
			],
		];
	}

	/**
	 * The thumbnail shown on a template's card in the library.
	 *
	 * @param string $file File name under public/images/templates/.
	 * @return string
	 */
	public static function thumb($file) {
		// Versioned, so a browser that cached an older thumbnail asks again.
		return PORTFOLIO_BLOCK_DIR_URL . 'public/images/templates/' . $file . '?ver=' . PORTFOLIO_BLOCK_PLUGIN_VERSION;
	}
}
