<?php
namespace PortfolioBlock;

if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

class Ajax {

    function __construct() {
        add_action( 'wp_ajax_portfolio_block_get_blocks', [ $this, 'portfolio_block_get_blocks' ] );
    }

    /**
     * Reads, and with `data` saves, the list of blocks switched off on the
     * Help & Demos dashboard. Called without `data` it only reads.
     */
    public function portfolio_block_get_blocks() {
        $nonce = isset( $_POST['_wpnonce'] ) ? sanitize_text_field( wp_unslash( $_POST['_wpnonce'] ) ) : '';

        if ( ! wp_verify_nonce( $nonce, 'portfolio_block_admin' ) ) {
            wp_send_json_error( __( 'Invalid Request', 'portfolio-block' ) );
        }

        // The dashboard page itself requires manage_options.
        if ( ! current_user_can( 'manage_options' ) ) {
            wp_send_json_error( __( 'Insufficient Permissions', 'portfolio-block' ), 403 );
        }

        $stored = get_option( 'pfb_disabled_blocks', [] );
        $stored = is_array( $stored ) ? array_values( $stored ) : [];

        if ( ! isset( $_POST['data'] ) ) {
            wp_send_json_success( $stored );
        }

        $data = json_decode( sanitize_text_field( wp_unslash( $_POST['data'] ) ), true );

        // Anything but a list of block slugs leaves the saved setting alone.
        if ( ! is_array( $data ) ) {
            wp_send_json_success( $stored );
        }

        $blocks = array_values( array_unique( array_filter( array_map( function ( $name ) {
            return is_string( $name ) ? sanitize_key( $name ) : '';
        }, $data ) ) ) );

        update_option( 'pfb_disabled_blocks', $blocks );
        wp_send_json_success( $blocks );
    }
}
