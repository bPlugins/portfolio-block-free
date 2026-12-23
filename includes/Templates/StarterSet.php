<?php
/**
 * Free Starters — four templates on the free pfb/portfolio block, using only
 * its free themes (Default, Card Hover and Masonry Grid), so every install
 * can import them.
 *
 * They are offered free through BuiltIn::FREE_TEMPLATES; needs_pro() checks
 * them as well, so none of them can ever rely on a premium block or theme.
 *
 * @package Portfolio_Block
 */

namespace PortfolioBlock\Templates;

if (!defined('ABSPATH')) {
	exit;
}

class StarterSet {

	/**
	 * @return array
	 */
	public static function all() {
		return [
			self::clean_grid(),
			self::studio_cards(),
			self::masonry_wall(),
			self::minimal_gallery(),
		];
	}

	/**
	 * The Default theme as most people first want it: a white section, three
	 * columns of equal tiles, titles on a soft overlay and a category filter.
	 *
	 * @return array
	 */
	private static function clean_grid() {
		$accent = '#4f46e5';

		$web      = __('Web Design', 'portfolio-block');
		$branding = __('Branding', 'portfolio-block');
		$app      = __('App Design', 'portfolio-block');

		$attrs = Parts::attrs(
			'pfb/portfolio',
			array_replace_recursive(
				Parts::filter_look($accent, '#e5e7eb'),
				[
					'categories'     => [$web, $branding, $app],
					'portfolios'     => [
						Parts::work('neon-studio', __('Neon Studio', 'portfolio-block'), [$branding], __('A glowing identity for a creative co-working space.', 'portfolio-block')),
						Parts::work('pocket-bank', __('Pocket Bank', 'portfolio-block'), [$app], __('A calmer banking app for everyday spending.', 'portfolio-block')),
						Parts::work('gallery-os', __('Gallery OS', 'portfolio-block'), [$web], __('An online gallery for limited-edition prints.', 'portfolio-block')),
						Parts::work('colour-field', __('Colour Field', 'portfolio-block'), [$branding], __('A palette-led rebrand for an art foundation.', 'portfolio-block')),
						Parts::work('wireframe-kit', __('Wireframe Kit', 'portfolio-block'), [$app], __('A shared kit that halved design hand-off time.', 'portfolio-block')),
						Parts::work('checkout-redesign', __('Checkout Redesign', 'portfolio-block'), [$web], __('Fewer steps and 22% more completed orders.', 'portfolio-block')),
					],
					'itemHeight'     => '260px',
					'portfolioBlock' => ['filter' => ['allCategoryTxt' => __('All Work', 'portfolio-block')]],
				]
			),
			Themes::preset('default')
		);

		return [
			'title'     => __('Clean Project Grid', 'portfolio-block'),
			'groups'    => ['starter', 'agency'],
			'keywords'  => ['grid', 'simple', 'clean', 'default', 'free', 'filter', 'projects'],
			'thumbnail' => 'starter-clean-grid.webp',
			'content'   => Parts::section(
				Parts::intro(__('Portfolio', 'portfolio-block'), __('Selected work', 'portfolio-block'), __('A few recent projects across web, brand and product.', 'portfolio-block'), '#111827', '#6b7280')
					. Parts::block('pfb/portfolio', $attrs)
					. Parts::spacer('clamp(24px, 4vw, 40px)')
					. Parts::buttons([['text' => __('See all projects', 'portfolio-block'), 'bg' => $accent, 'radius' => '999px']]),
				'#ffffff'
			),
		];
	}

	/**
	 * Card Hover on soft mint: cards that lift as you point at them, each with
	 * its category, a short line and a round arrow.
	 *
	 * @return array
	 */
	private static function studio_cards() {
		$accent = '#0f766e';

		$ui       = __('UI/UX', 'portfolio-block');
		$identity = __('Identity', 'portfolio-block');
		$photo    = __('Photography', 'portfolio-block');

		$attrs = Parts::attrs(
			'pfb/portfolio',
			array_replace_recursive(
				Parts::filter_look($accent, '#ccfbf1'),
				[
					'categories'      => [$ui, $identity, $photo],
					'portfolios'      => [
						Parts::work('pulse-dashboard', __('Pulse Dashboard', 'portfolio-block'), [$ui], __('Real-time logistics, at a glance.', 'portfolio-block')),
						Parts::work('coffee-packaging', __('Halden Coffee', 'portfolio-block'), [$identity], __('Packaging for a Nordic roastery.', 'portfolio-block')),
						Parts::work('above-the-clouds', __('Above the Clouds', 'portfolio-block'), [$photo], __('A sunrise series from the coast.', 'portfolio-block')),
						Parts::work('after-hours', __('After Hours', 'portfolio-block'), [$ui], __('A night-mode reading app.', 'portfolio-block')),
						Parts::work('powder-co', __('Powder & Co.', 'portfolio-block'), [$identity], __('A clean beauty label, start to shelf.', 'portfolio-block')),
						Parts::work('street-mural', __('Wild Colours', 'portfolio-block'), [$photo], __('Street murals of one summer.', 'portfolio-block')),
					],
					'portfolioBlock'  => ['filter' => ['allCategoryTxt' => __('Everything', 'portfolio-block')]],
					'portfolioStyles' => [
						'content' => [
							'title' => ['color' => '#0f172a'],
							'icon'  => [
								'colors'      => ['color' => '#ffffff', 'bg' => $accent],
								'hoverColors' => ['color' => '#ffffff', 'bg' => '#115e59'],
							],
						],
					],
				]
			),
			Themes::preset('cardHover')
		);

		return [
			'title'     => __('Studio Hover Cards', 'portfolio-block'),
			'groups'    => ['starter', 'agency'],
			'keywords'  => ['cards', 'hover', 'studio', 'simple', 'free', 'design', 'projects'],
			'thumbnail' => 'starter-studio-cards.webp',
			'content'   => Parts::section(
				Parts::intro(__('Studio', 'portfolio-block'), __('Things we made this year', 'portfolio-block'), __('Interfaces, identities and pictures — point at a card to see more.', 'portfolio-block'), '#0f172a', '#475569')
					. Parts::block('pfb/portfolio', $attrs),
				'#f0fdfa'
			),
		];
	}

	/**
	 * Masonry Grid on charcoal: a photographer's wall where tall, medium and
	 * short frames interlock, filtered by subject.
	 *
	 * @return array
	 */
	private static function masonry_wall() {
		$accent = '#f59e0b';

		$landscape = __('Landscape', 'portfolio-block');
		$city      = __('City', 'portfolio-block');
		$people    = __('People', 'portfolio-block');

		$attrs = Parts::attrs(
			'pfb/portfolio',
			array_replace_recursive(
				[
					'filterBtnColors'      => ['color' => '#e5e7eb', 'bg' => '#1f2937'],
					'filterBtnHoverColors' => ['color' => '#111827', 'bg' => $accent],
					'portfolioStyles'      => [
						'filter'      => ['borders' => ['bottom' => ['color' => '#374151', 'style' => 'solid', 'width' => '1px']]],
						'itemWrapper' => ['background' => ['color' => 'transparent']],
					],
				],
				[
					'categories'     => [$landscape, $city, $people],
					'portfolios'     => [
						Parts::work('alpine-dawn', __('Alpine Dawn', 'portfolio-block'), [$landscape], __('First light on fresh snow.', 'portfolio-block'), 'tall'),
						Parts::work('neon-studio', __('Neon Nights', 'portfolio-block'), [$city], __('A desk lit for the late shift.', 'portfolio-block'), 'short'),
						Parts::work('mustard-knit', __('Mustard Knit', 'portfolio-block'), [$people], __('Autumn light on a stairway.', 'portfolio-block'), 'medium'),
						Parts::work('glass-lake', __('Glass Lake', 'portfolio-block'), [$landscape], __('Still water, red peaks.', 'portfolio-block'), 'medium'),
						Parts::work('street-mural', __('Street Lion', 'portfolio-block'), [$city], __('A mural in a hundred triangles.', 'portfolio-block'), 'tall'),
						Parts::work('yellow-wall', __('Yellow Wall', 'portfolio-block'), [$people], __('Street portrait, bold backdrop.', 'portfolio-block'), 'short'),
						Parts::work('the-falls', __('The Falls', 'portfolio-block'), [$landscape], __('Spray and basalt after rain.', 'portfolio-block'), 'short'),
						Parts::work('soft-curves', __('Soft Curves', 'portfolio-block'), [$city], __('Architecture shaped by light.', 'portfolio-block'), 'medium'),
					],
					'portfolioBlock' => ['filter' => ['allCategoryTxt' => __('All Photos', 'portfolio-block')]],
				]
			),
			Themes::preset('masonryGrid')
		);

		return [
			'title'     => __('Photo Masonry Wall', 'portfolio-block'),
			'groups'    => ['starter', 'photography'],
			'keywords'  => ['masonry', 'photography', 'dark', 'gallery', 'free', 'wall', 'photos'],
			'thumbnail' => 'starter-masonry-wall.webp',
			'content'   => Parts::section(
				Parts::intro(__('Photography', 'portfolio-block'), __('Light, places and people', 'portfolio-block'), __('A wall of recent frames. Filter by subject or open any photo.', 'portfolio-block'), '#f9fafb', '#9ca3af')
					. Parts::block('pfb/portfolio', $attrs),
				'#111827'
			),
		];
	}

	/**
	 * The plainest of the four: no filter, titles at the foot of each image,
	 * on a warm sand background with one call to action.
	 *
	 * @return array
	 */
	private static function minimal_gallery() {
		$ink = '#292524';

		$attrs = Parts::attrs(
			'pfb/portfolio',
			[
				// No categories and no "All" text: the block then shows no filter.
				'categories'     => [],
				'portfolios'     => [
					Parts::work('city-apartment', __('City Apartment', 'portfolio-block'), [], __('Soft greys and natural light.', 'portfolio-block')),
					Parts::work('open-loft', __('Open Loft', 'portfolio-block'), [], __('Room to cook, work and rest.', 'portfolio-block')),
					Parts::work('marble-kitchen', __('Marble Kitchen', 'portfolio-block'), [], __('A long island for everything.', 'portfolio-block')),
					Parts::work('warm-den', __('Warm Den', 'portfolio-block'), [], __('Timber ceiling, deep rug.', 'portfolio-block')),
					Parts::work('cognac-sofa', __('Cognac Sofa', 'portfolio-block'), [], __('One piece against bare plaster.', 'portfolio-block')),
					Parts::work('guest-room', __('Guest Room', 'portfolio-block'), [], __('Quiet wood and morning light.', 'portfolio-block')),
				],
				'itemHeight'     => '280px',
				'titleStyle'     => 'overlayBottom',
				'titleBG'        => ['color' => 'rgba(41, 37, 36, 0.55)'],
				'portfolioBlock' => ['filter' => ['allCategoryTxt' => '']],
			],
			Themes::preset('default')
		);

		return [
			'title'     => __('Minimal Gallery', 'portfolio-block'),
			'groups'    => ['starter', 'personal'],
			'keywords'  => ['minimal', 'gallery', 'interior', 'simple', 'free', 'warm', 'grid'],
			'thumbnail' => 'starter-minimal-gallery.webp',
			'content'   => Parts::section(
				Parts::intro('', __('Rooms we designed', 'portfolio-block'), __('Six homes, one idea: let the light do the work.', 'portfolio-block'), $ink, '#78716c')
					. Parts::block('pfb/portfolio', $attrs)
					. Parts::spacer('clamp(24px, 4vw, 40px)')
					. Parts::buttons([['text' => __('Book a consultation', 'portfolio-block'), 'bg' => $ink, 'radius' => '999px']]),
				'#f5f0e8'
			),
		];
	}
}
