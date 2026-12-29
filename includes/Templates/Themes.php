<?php
/**
 * What pfb/portfolio looks like in each of its themes.
 *
 * Choosing a theme in the editor does more than set `theme`: themeSwitch() in
 * src/blocks/portfolio/utils/functions.js rewrites a dozen other attributes to
 * suit it — title colour, card radius, shadows, link text. A template that set
 * only `theme` would render the right layout in the wrong colours (white titles
 * on white cards in Card Hover, for one), so this is the same function in PHP.
 *
 * Kept deliberately close to the JS, key for key. When a theme changes there,
 * it changes here.
 *
 * @package Portfolio_Block
 */

namespace PortfolioBlock\Templates;

if (!defined('ABSPATH')) {
	exit;
}

class Themes {

	/**
	 * The attributes themeSwitch() writes for a theme, as whole top-level
	 * values — ready to be handed to Parts::attrs() as its $base.
	 *
	 * Whole values rather than partial ones on purpose. themeSwitch() replaces
	 * sub-objects outright — Masonry's `item` has no shadow because the
	 * assignment drops it — and merging would bring the default's shadow back.
	 *
	 * @param string $theme Theme slug, e.g. masonryGrid.
	 * @return array
	 */
	public static function preset($theme) {
		$defaults = Parts::defaults('pfb/portfolio');

		$attrs = [
			'theme'           => $theme,
			'align'           => 'wide',
			'columns'         => ['desktop' => 3, 'tablet' => 2, 'mobile' => 1],
			'columnGap'       => 10,
			'rowGap'          => 10,
			'background'      => ['color' => ''],
			'padding'         => ['vertical' => '10px', 'horizontal' => '10px'],
			'border'          => ['radius' => '5px'],
			'itemHeight'      => '',
			'itemHoverEffect' => 'zoomIn',
			'isLink'          => true,
			'titleStyle'      => 'overlayCenter',
			'titleBG'         => ['color' => '#0006'],
			'portfolioBlock'  => $defaults['portfolioBlock'],
			'portfolioStyles' => $defaults['portfolioStyles'],
		];

		$block   = &$attrs['portfolioBlock'];
		$styles  = &$attrs['portfolioStyles'];
		$content = &$styles['content'];

		$no_size = ['desktop' => '', 'tablet' => '', 'mobile' => ''];
		$no_pair = ['color' => '', 'bg' => ''];

		switch ($theme) {
			case 'masonryGrid':
				$attrs['columnGap']  = 24;
				$attrs['rowGap']     = 24;
				$attrs['titleTypo']  = ['fontSize' => ['desktop' => '1.5rem', 'tablet' => '', 'mobile' => ''], 'fontWeight' => 700];
				$attrs['titleColor'] = '#fff';

				$block['linkSettings'] = ['openInNewTab' => true, 'text' => __('View Project', 'portfolio-block')];

				$styles['item']          = ['background' => ['color' => ''], 'borderRadius' => '1rem'];
				$content['categoryText'] = [
					'typo'  => ['fontSize' => ['desktop' => '0.875rem', 'tablet' => '', 'mobile' => ''], 'fontWeight' => 500],
					'color' => 'rgba(255, 255, 255, 0.8)',
				];
				$content['description']  = ['typo' => ['fontSize' => $no_size], 'color' => ''];
				$content['linkText']     = [
					'typo'        => ['fontSize' => $no_size, 'fontWeight' => 500],
					'color'       => '#fff',
					'colors'      => $no_pair,
					'hoverColors' => $no_pair,
				];
				break;

			case 'cardHover':
				$attrs['columnGap']  = 32;
				$attrs['rowGap']     = 32;
				$attrs['titleTypo']  = ['fontSize' => ['desktop' => '1.5rem', 'tablet' => '', 'mobile' => ''], 'fontWeight' => 700];
				$attrs['titleColor'] = '#111827';

				$block['linkSettings'] = ['openInNewTab' => true, 'text' => __('Explore', 'portfolio-block')];

				$styles['item']          = [
					'background'   => ['color' => '#fff'],
					'borderRadius' => '1.5rem',
					'shadow'       => [self::shadow('6px', '#0000001a', '4px')],
					'hoveShadow'   => [self::shadow('20px', '#00000026', '10px')],
				];
				$content['categoryText'] = [
					'typo'  => [
						'fontSize'      => ['desktop' => '0.875rem', 'tablet' => '', 'mobile' => ''],
						'fontWeight'    => 600,
						'textTransform' => 'uppercase',
						'letterSpace'   => '0.05em',
					],
					'color' => '#6b7280',
				];
				$content['title']        = [
					'typo'  => ['fontSize' => ['desktop' => '1.5rem', 'tablet' => '', 'mobile' => ''], 'fontWeight' => 700],
					'color' => '#6b7280',
				];
				$content['description']  = ['typo' => ['fontSize' => $no_size], 'color' => ''];
				$content['linkText']     = [
					'typo'        => ['fontSize' => $no_size, 'fontWeight' => 600],
					'color'       => '#111827',
					'colors'      => $no_pair,
					'hoverColors' => $no_pair,
				];
				$content['icon']         = [
					'border'      => ['color' => '', 'style' => 'solid', 'width' => '0px'],
					'radius'      => '50%',
					'colors'      => ['color' => '#fff', 'bg' => '#111827'],
					'hoverColors' => ['color' => '#fff', 'bg' => '#374151'],
				];
				break;

			// The block's own "Default" theme — the default: branch of themeSwitch().
			default:
				$attrs['itemHeight'] = '200px';
				$attrs['titleTypo']  = ['fontSize' => ['desktop' => 22, 'tablet' => 20, 'mobile' => 18]];
				$attrs['titleColor'] = '#fff';

				$block['linkSettings'] = ['openInNewTab' => true, 'text' => __('View Project', 'portfolio-block')];

				$styles['item']          = ['background' => ['color' => ''], 'borderRadius' => '0px'];
				$content['categoryText'] = [
					'typo'  => ['fontSize' => ['desktop' => '0.875rem', 'tablet' => '', 'mobile' => ''], 'fontWeight' => 600, 'textTransform' => 'uppercase', 'letterSpace' => '0.05em'],
					'color' => '#6b7280',
				];
				$content['description']  = ['typo' => ['fontSize' => $no_size], 'color' => ''];
				$content['linkText']     = [
					'typo'        => ['fontSize' => $no_size],
					'color'       => '',
					'colors'      => $no_pair,
					'hoverColors' => $no_pair,
				];
				break;
		}

		unset($block, $styles, $content);

		return $attrs;
	}

	/**
	 * One entry of a shadow list, in the shape the block's shadow control saves.
	 *
	 * `spreed` is the control's own spelling and has to stay that way.
	 *
	 * @param string $blur
	 * @param string $colour
	 * @param string $y Vertical offset.
	 * @return array
	 */
	private static function shadow($blur, $colour, $y) {
		return [
			'blur'    => $blur,
			'color'   => $colour,
			'hOffset' => '0px',
			'isInset' => false,
			'spreed'  => '',
			'vOffset' => $y,
		];
	}
}
