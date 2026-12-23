<?php
namespace PortfolioBlock;

if (!defined('ABSPATH')) {
	exit;
}

class Shortcode
{
	function __construct()
	{
		add_shortcode('pfb', [$this, 'onAddShortcode']);
	}

	function onAddShortcode($atts)
	{
		$atts = shortcode_atts(['id' => 0], $atts, 'pfb');

		$post_id = absint($atts['id']);

		if (!$post_id) {
			return '';
		}

		$post = get_post($post_id);

		if (!$post || 'pfb' !== $post->post_type) {
			return '';
		}

		if (post_password_required($post)) {
			return get_the_password_form($post);
		}

		switch ($post->post_status) {
			case 'publish':
				return $this->displayContent($post);

			case 'private':
				// read_post follows the pfb type's own capabilities (page ones)
				// and also lets the portfolio's author see it.
				if (current_user_can('read_post', $post->ID)) {
					return $this->displayContent($post);
				}
				return '';

			case 'draft':
			case 'pending':
			case 'future':
				if (current_user_can('edit_post', $post_id)) {
					return $this->displayContent($post);
				}
				return '';

			default:
				return '';
		}
	}

	function displayContent($post)
	{
		$blocks = parse_blocks($post->post_content);
		$output = '';

		// parse_blocks() returns whitespace-only "null blocks" around the real
		// one, so render every named block instead of assuming index 0.
		foreach ($blocks as $block) {
			if (empty($block['blockName'])) {
				continue;
			}

			$output .= render_block($block);
		}

		return $output;
	}

}