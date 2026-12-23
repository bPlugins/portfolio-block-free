<?php
/**
 * Project Pages — the sections a studio site strings together around its work:
 * a row of recent projects and one featured project.
 *
 * Built from core blocks only. Nothing here loads a script or a stylesheet, so
 * these are the lightest templates in the library, and every part of them stays
 * editable as an ordinary heading, image or button. The grid fits as many
 * columns as it has room for, and the columns stack on a phone.
 *
 * Both share one palette so they read as one site when used together.
 *
 * @package Portfolio_Block
 */

namespace PortfolioBlock\Templates;

if (!defined('ABSPATH')) {
	exit;
}

class ProjectSet {

	const BG     = '#f7f7f9';
	const INK    = '#111827';
	const MUTED  = '#3f5873';
	const ACCENT = '#1d4ed8';
	const LINE   = '#e2e4ea';

	/**
	 * @return array
	 */
	public static function all() {
		return [
			self::recent_work(),
			self::featured_project(),
		];
	}

	/**
	 * A heading with a "view all" button across from it, then one card per
	 * project: image, name, a line about it and a button. Three across on a
	 * desktop, two on a tablet, one on a phone.
	 *
	 * @return array
	 */
	private static function recent_work() {
		$projects = [
			['cafe-bicycle', __('Cafe Bicycle', 'portfolio-block'), __('Cafe Bicycle came to us to refresh their entire brand system in a short period of time.', 'portfolio-block')],
			['coffee-packaging', __('Radical Roast', 'portfolio-block'), __('We redesigned Radical Roast\'s coffee packaging into something more… radical.', 'portfolio-block')],
			['threadline', __('Threadline', 'portfolio-block'), __('New aesthetics and messaging for a forward-thinking, slightly hilarious apparel label.', 'portfolio-block')],
		];

		$cards = '';

		foreach ($projects as $project) {
			list($photo, $title, $text) = $project;

			$cards .= Parts::group(
				Parts::figure($photo, $title, 800, '16/10')
					. Parts::heading($title, 3, self::INK, 'large', '')
					. Parts::paragraph($text, self::INK, '', '')
					. self::button(__('View Project', 'portfolio-block'))
			);
		}

		return [
			'title'     => __('Recent Work Cards', 'portfolio-block'),
			'groups'    => ['projects'],
			'keywords'  => ['recent work', 'projects', 'cards', 'grid', 'agency', 'studio', 'branding'],
			'thumbnail' => 'recent-work-cards.webp',
			'content'   => self::section(
				Parts::row(
					Parts::heading(__('More recent work', 'portfolio-block'), 2, self::INK, 'x-large', '')
						. self::button(__('View All Projects', 'portfolio-block'))
				)
					. Parts::spacer('clamp(16px, 3vw, 40px)')
					. Parts::grid($cards)
			),
		];
	}

	/**
	 * One project given the room to sell itself: copy and a button on the left,
	 * a large image on the right. On a phone the image follows the copy.
	 *
	 * @return array
	 */
	private static function featured_project() {
		$copy = Parts::heading(__('Craft Brew Coffee', 'portfolio-block'), 2, self::INK, 'x-large', '')
			. Parts::paragraph(__('We worked with Craft Brew to reimagine their brand. New coffee merch, stickers, coffee bag design, graphic tees and a whole lot more.', 'portfolio-block'), self::MUTED, 'medium', '')
			. self::button(__('View Featured Project', 'portfolio-block'));

		return [
			'title'     => __('Featured Project', 'portfolio-block'),
			'groups'    => ['projects'],
			'keywords'  => ['featured', 'project', 'split', 'hero', 'image', 'agency', 'branding'],
			'thumbnail' => 'featured-project-split.webp',
			'content'   => self::section(
				Parts::columns(
					[
						['width' => '45%', 'inner' => $copy],
						['width' => '55%', 'inner' => Parts::figure('cafe-table', __('Coffee, pastries and notebooks spread across a café table', 'portfolio-block'), 1200, '4/3')],
					],
					'center'
				)
			),
		];
	}

	/**
	 * The set's one button style: solid accent, small radius, left-aligned.
	 *
	 * @param string $text
	 * @return string
	 */
	private static function button($text) {
		return Parts::buttons([['text' => $text, 'bg' => self::ACCENT, 'radius' => '6px']], 'left');
	}

	/**
	 * The set's section: the shared light grey, square-cornered so stacked
	 * sections run together into one page, with everything inside held to the
	 * wide width.
	 *
	 * @param string $inner
	 * @return string
	 */
	private static function section($inner) {
		return Parts::section(Parts::group($inner, ['align' => 'wide', 'layout' => ['type' => 'default']]), self::BG, '');
	}
}
