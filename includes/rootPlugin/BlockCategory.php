<?php
namespace PortfolioBlock;

if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

class BlockCategory {

    public function __construct() {
        add_filter( 'block_categories_all', [ $this, 'register_category' ], 10, 2 );
    }

    public function register_category( $categories, $post ) {

        $categories[] = [
            'slug'  => 'portfolio-block',
            'title' => __( 'Portfolio', 'portfolio-block' ),
        ];

        return $categories;
    }
}
