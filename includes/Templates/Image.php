<?php
/**
 * Copies the images a template refers to into this site's media library.
 *
 * A template that keeps pointing at the template server renders until that
 * server moves, so on import every image URL in the markup is downloaded once
 * and swapped for the local copy. The hash meta is what stops the same picture
 * being downloaded again on the second import.
 *
 * @package Portfolio_Block
 */

namespace PFB\Templates;

if (!defined('ABSPATH')) {
	exit;
}

class Image {

	private $already_imported_ids = [];

	private static $instance = null;

	public static function instance() {
		if (null === self::$instance) {
			self::$instance = new self();
		}

		return self::$instance;
	}

	/**
	 * Swap every remote image URL in some block markup for a local one.
	 *
	 * @param string $content Serialised block markup.
	 * @return string
	 */
	public function maybe_import_images($content) {
		preg_match_all('#\bhttps?://[^,\s()<>]+(?:\([\w\d]+\)|([^,[:punct:]\s]|/))#', $content, $match);

		$all_links = array_unique($match[0]);

		if (empty($all_links)) {
			return $content;
		}

		$link_mapping = [];
		$image_links  = [];

		foreach ($all_links as $link) {
			if (!$this->is_valid_image($link)) {
				continue;
			}

			// Skip the generated sizes. WordPress makes its own from the full
			// file, and importing them would land four copies of one picture in
			// the media library.
			if (
				false === strpos($link, '-150x') &&
				false === strpos($link, '-300x') &&
				false === strpos($link, '-1024x')
			) {
				$image_links[] = $link;
			}
		}

		foreach ($image_links as $image_url) {
			$downloaded = $this->import(['url' => $image_url, 'id' => 0]);

			$link_mapping[$image_url] = $downloaded['url'];
		}

		foreach ($link_mapping as $old_url => $new_url) {
			$old_url = (string) $old_url;
			$content = str_replace($old_url, $new_url, $content);

			// The same URL appears twice in a block: once in the saved HTML and
			// once inside the JSON attribute comment, where the slashes are
			// escaped. Replacing only the plain form leaves the attribute
			// pointing at the template server.
			$old_url = str_replace('/', '/\\', $old_url);
			$new_url = str_replace('/', '/\\', $new_url);
			$content = str_replace($old_url, $new_url, $content);
		}

		return $content;
	}

	/**
	 * An attachment this site already has for that URL, if there is one.
	 *
	 * @param array $attachment
	 * @return array {status, attachment}
	 */
	private function get_saved_image($attachment) {
		global $wpdb;

		// phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery, WordPress.DB.DirectDatabaseQuery.NoCaching -- meta_value lookup on a hash; there is no core API for it.
		$post_id = $wpdb->get_var($wpdb->prepare("SELECT post_id FROM {$wpdb->postmeta} WHERE meta_key = '_pfb_templates_image_hash' AND meta_value = %s", $this->get_hash_image($attachment['url'])));

		if (empty($post_id)) {
			$filename = basename($attachment['url']);

			// phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery, WordPress.DB.DirectDatabaseQuery.NoCaching -- same picture imported before this meta key existed, or by another plugin.
			$post_id = $wpdb->get_var($wpdb->prepare("SELECT post_id FROM {$wpdb->postmeta} WHERE meta_key = '_wp_attached_file' AND meta_value LIKE %s", '%/' . $wpdb->esc_like($filename)));
		}

		if ($post_id) {
			$this->already_imported_ids[] = $post_id;

			return [
				'status'     => true,
				'attachment' => [
					'id'  => $post_id,
					'url' => wp_get_attachment_url($post_id),
				],
			];
		}

		return [
			'status'     => false,
			'attachment' => $attachment,
		];
	}

	/**
	 * Download one image into the media library.
	 *
	 * Returns the attachment it was given, untouched, when anything goes wrong
	 * — a failed download should leave the template rendering from the remote
	 * URL rather than with a broken image.
	 *
	 * @param array $attachment {url, id}
	 * @return array
	 */
	public function import($attachment) {
		$saved_image = $this->get_saved_image($attachment);

		if ($saved_image['status']) {
			return $saved_image['attachment'];
		}

		$filename = basename($attachment['url']);

		$file_content = wp_remote_retrieve_body(
			wp_safe_remote_get($attachment['url'], ['timeout' => 60])
		);

		if (empty($file_content)) {
			return $attachment;
		}

		$upload = wp_upload_bits($filename, null, $file_content);

		$info = wp_check_filetype($upload['file']);

		if (!$info || empty($info['type'])) {
			return $attachment;
		}

		$post = [
			'post_title'     => $filename,
			'guid'           => $upload['url'],
			'post_mime_type' => $info['type'],
		];

		if (!function_exists('wp_generate_attachment_metadata')) {
			// Core's own helper for wp_generate_attachment_metadata(), which
			// admin-ajax.php does not load; require_once, so it is never
			// loaded twice.
			require_once ABSPATH . 'wp-admin/includes/image.php';
		}

		$post_id = wp_insert_attachment($post, $upload['file']);

		wp_update_attachment_metadata($post_id, wp_generate_attachment_metadata($post_id, $upload['file']));
		update_post_meta($post_id, '_pfb_templates_image_hash', $this->get_hash_image($attachment['url']));

		$this->already_imported_ids[] = $post_id;

		return [
			'id'  => $post_id,
			'url' => $upload['url'],
		];
	}

	/**
	 * @param string $attachment_url
	 * @return string
	 */
	public function get_hash_image($attachment_url) {
		return sha1($attachment_url);
	}

	/**
	 * @param string $link
	 * @return int
	 */
	public function is_valid_image($link = '') {
		return preg_match('/^((https?:\/\/)|(www\.))([a-z0-9-].?)+(:[0-9]+)?\/[\w\-]+\.(jpg|png|gif|jpeg|webp)\/?$/i', $link);
	}
}
