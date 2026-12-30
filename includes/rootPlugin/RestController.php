<?php
namespace PortfolioBlock;

if (!defined('ABSPATH')) {
	exit;
}

/**
 * The REST routes of the pfb post type (/wp/v2/pfb), used by the block editor.
 *
 * The post type is not public, but core lets anyone read its published posts
 * through these routes. Here only people who may edit portfolios can. The
 * [pfb] shortcode does not use REST, so visitors see portfolios as before.
 */
class RestController extends \WP_REST_Posts_Controller
{
	public function get_items_permissions_check($request)
	{
		return $this->may_read() ? parent::get_items_permissions_check($request) : $this->refuse();
	}

	public function get_item_permissions_check($request)
	{
		return $this->may_read() ? parent::get_item_permissions_check($request) : $this->refuse();
	}

	private function may_read()
	{
		return current_user_can(get_post_type_object($this->post_type)->cap->edit_posts);
	}

	private function refuse()
	{
		return new \WP_Error('rest_forbidden', __('Sorry, you are not allowed to do that.', 'portfolio-block'), ['status' => rest_authorization_required_code()]);
	}
}
