<?php
namespace PortfolioBlock;

if (!defined('ABSPATH')) {
	exit;
}

class CustomColumn {
    function __construct() {
        add_filter('manage_pfb_posts_columns', [$this, 'managePFBPostsColumns'], 10);
		add_action('manage_pfb_posts_custom_column', [$this, 'managePFBPostsCustomColumns'], 10, 2);
	}

    function managePFBPostsColumns($defaults){
		unset($defaults['date']);
		$defaults['shortcode'] = esc_html__('Shortcode', 'portfolio-block');
		$defaults['date'] = esc_html__('Date', 'portfolio-block');
		return $defaults;
	}

	function managePFBPostsCustomColumns($column_name, $post_ID){
		if ('shortcode' === $column_name) {
			echo '<div class="bPlAdminShortcode" id="bPlAdminShortcode-' . esc_attr($post_ID) . '">
				<input value="[pfb id=' . esc_attr($post_ID) . ']" aria-label="' . esc_attr__('Shortcode', 'portfolio-block') . '" readonly>
				<span class="tooltip">' . esc_html__('Copy To Clipboard', 'portfolio-block') . '</span>
			</div>';
		}
	}

}