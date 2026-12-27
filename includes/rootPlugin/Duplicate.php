<?php

namespace PortfolioBlock;

if (!defined('ABSPATH')) {
	exit;
}

/**
 * "Duplicate" on the Portfolios list: copies a portfolio — its blocks, design,
 * settings and terms — into a new draft, so a finished design can be reused
 * for the next one.
 */
class Duplicate
{
	const POST_TYPE = 'pfb';
	const ACTION    = 'portfolio_block_duplicate';

	/** Meta that belongs to the original post only. */
	const SKIP_META = ['_edit_lock', '_edit_last', '_wp_old_slug', '_wp_old_date', '_wp_trash_meta_status', '_wp_trash_meta_time'];

	function __construct()
	{
		add_filter('post_row_actions', [$this, 'rowAction'], 10, 2);
		add_filter('page_row_actions', [$this, 'rowAction'], 10, 2);
		add_action('admin_action_' . self::ACTION, [$this, 'duplicate']);
		add_action('admin_notices', [$this, 'notice']);
		add_filter('removable_query_args', [$this, 'removableArgs']);
	}

	/** The link, placed straight after Quick Edit. */
	function rowAction($actions, $post)
	{
		if (self::POST_TYPE !== $post->post_type || !current_user_can('edit_post', $post->ID) || 'trash' === $post->post_status) {
			return $actions;
		}

		$url  = wp_nonce_url(admin_url('admin.php?action=' . self::ACTION . '&post=' . $post->ID), self::ACTION . '_' . $post->ID);
		$link = '<a href="' . esc_url($url) . '" aria-label="' . esc_attr(sprintf(/* translators: %s: portfolio title */ __('Duplicate “%s”', 'portfolio-block'), get_the_title($post))) . '">' . esc_html__('Duplicate', 'portfolio-block') . '</a>';

		$out = [];

		foreach ($actions as $key => $html) {
			$out[$key] = $html;

			if ('inline hide-if-no-js' === $key) {
				$out['portfolio_block_duplicate'] = $link;
			}
		}

		// No Quick Edit (e.g. a draft in a filtered view): add it at the end.
		if (!isset($out['portfolio_block_duplicate'])) {
			$out['portfolio_block_duplicate'] = $link;
		}

		return $out;
	}

	function duplicate()
	{
		$source_id = isset($_GET['post']) ? absint($_GET['post']) : 0;

		check_admin_referer(self::ACTION . '_' . $source_id);

		$source = $source_id ? get_post($source_id) : null;
		$type   = get_post_type_object(self::POST_TYPE);

		if (!$source || self::POST_TYPE !== $source->post_type) {
			wp_die(esc_html__('This portfolio could not be found.', 'portfolio-block'), '', ['response' => 404, 'back_link' => true]);
		}

		// Reading the original and creating a new portfolio are both needed.
		if (!current_user_can('edit_post', $source->ID) || !$type || !current_user_can($type->cap->create_posts)) {
			wp_die(esc_html__('You are not allowed to duplicate this portfolio.', 'portfolio-block'), '', ['response' => 403, 'back_link' => true]);
		}

		$new_id = wp_insert_post(wp_slash([
			'post_type'      => self::POST_TYPE,
			'post_status'    => 'draft',
			'post_author'    => get_current_user_id(),
			/* translators: %s: original portfolio title */
			'post_title'     => sprintf(__('%s (Copy)', 'portfolio-block'), $source->post_title),
			'post_content'   => $source->post_content,
			'post_excerpt'   => $source->post_excerpt,
			'post_parent'    => $source->post_parent,
			'menu_order'     => $source->menu_order,
			'comment_status' => $source->comment_status,
			'ping_status'    => $source->ping_status,
		]), true);

		if (is_wp_error($new_id)) {
			wp_die(esc_html($new_id->get_error_message()), '', ['response' => 500, 'back_link' => true]);
		}

		foreach (get_post_meta($source->ID) as $key => $values) {
			if (in_array($key, self::SKIP_META, true)) {
				continue;
			}

			foreach ($values as $value) {
				add_post_meta($new_id, $key, wp_slash(maybe_unserialize($value)));
			}
		}

		foreach (get_object_taxonomies(self::POST_TYPE) as $taxonomy) {
			$terms = wp_get_object_terms($source->ID, $taxonomy, ['fields' => 'ids']);

			if (!is_wp_error($terms) && $terms) {
				wp_set_object_terms($new_id, $terms, $taxonomy);
			}
		}

		// Signed, so notice() only trusts a redirect that came from here.
		wp_safe_redirect(add_query_arg([
			'post_type'                  => self::POST_TYPE,
			'portfolio_block_duplicated' => $new_id,
			'portfolio_block_nonce'      => wp_create_nonce(self::ACTION . '_done'),
		], admin_url('edit.php')));
		exit;
	}

	/** Strips the notice args from the address bar, so a reload does not show it again. */
	function removableArgs($args)
	{
		$args[] = 'portfolio_block_duplicated';
		$args[] = 'portfolio_block_nonce';

		return $args;
	}

	function notice()
	{
		$screen = function_exists('get_current_screen') ? get_current_screen() : null;

		if (!$screen || 'edit-' . self::POST_TYPE !== $screen->id) {
			return;
		}

		$nonce = isset($_GET['portfolio_block_nonce']) ? sanitize_key(wp_unslash($_GET['portfolio_block_nonce'])) : '';

		if (!wp_verify_nonce($nonce, self::ACTION . '_done') || empty($_GET['portfolio_block_duplicated'])) {
			return;
		}

		$new_id = absint(wp_unslash($_GET['portfolio_block_duplicated']));

		if (!$new_id || !current_user_can('edit_post', $new_id)) {
			return;
		}

		printf(
			'<div class="notice notice-success is-dismissible"><p>%s <a href="%s">%s</a></p></div>',
			esc_html__('Portfolio duplicated as a draft.', 'portfolio-block'),
			esc_url(get_edit_post_link($new_id)),
			esc_html__('Edit the copy', 'portfolio-block')
		);
	}
}
