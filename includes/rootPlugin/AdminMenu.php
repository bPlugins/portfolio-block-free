<?php
namespace PortfolioBlock;

if (!defined('ABSPATH')) {
	exit;
}

class AdminMenu  {
    function __construct() {
        add_action('admin_menu', [$this, 'adminMenu']);
        add_action('admin_enqueue_scripts', [$this, 'adminMenuStyle']);
    }

    public function adminMenu(){

        add_submenu_page(
            "edit.php?post_type=pfb",
            __('Help & Demos - Portfolio', 'portfolio-block'),
            '<span class="pfb-menu-highlight">' . esc_html__('Help & Demos', 'portfolio-block') . '</span>',
            'manage_options',
            'pfb-dashboard',
            [$this, 'renderHelpAndDemoPage'],
        );
    }

    /**
     * Colours the "Help & Demos" submenu item. The menu shows on every admin
     * page, so this CSS loads on every admin page, added with
     * wp_add_inline_style() rather than a <style> tag printed in admin_head.
     */
    public function adminMenuStyle() {
        $css = '
            #adminmenu .wp-submenu a .pfb-menu-highlight,
            #adminmenu a[href="edit.php?post_type=pfb&page=pfb-dashboard"] {
                color: #EE8426 !important;
                font-weight: 600;
            }

            #adminmenu .wp-submenu a:hover .pfb-menu-highlight,
            #adminmenu .wp-submenu a:focus .pfb-menu-highlight,
            #adminmenu .wp-submenu li.current a .pfb-menu-highlight,
            #adminmenu a[href="edit.php?post_type=pfb&page=pfb-dashboard"]:hover,
            #adminmenu a[href="edit.php?post_type=pfb&page=pfb-dashboard"]:focus,
            #adminmenu li.current a[href="edit.php?post_type=pfb&page=pfb-dashboard"] {
                color: #EE8426 !important;
            }';

        wp_register_style('portfolio-block-admin-menu', false, [], PORTFOLIO_BLOCK_PLUGIN_VERSION);
        wp_enqueue_style('portfolio-block-admin-menu');
        wp_add_inline_style('portfolio-block-admin-menu', $css);
    }

    public function renderHelpAndDemoPage(){
    ?>
<div id='pfbHelpAndDemos' data-info='<?php echo esc_attr(wp_json_encode([
        'version' => PORTFOLIO_BLOCK_PLUGIN_VERSION,
        // Bundled with the plugin, so the dashboard loads no image from another server.
        'logo' => PORTFOLIO_BLOCK_DIR_URL . 'public/images/banner-icon.svg',
        'adminUrl' => admin_url() ,
        'nonce' => wp_create_nonce( 'portfolio_block_admin' ),
        'action' => 'portfolio_block_get_blocks',
        // Settings page (see includes/rootPlugin/Options.php).
        'googleFonts' => Options::googleFonts(),
        'deleteDataOnUninstall' => Options::get( 'delete_data' ),
        'settingsNonce' => wp_create_nonce( Options::NONCE ),
    ], JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT)); ?>'>
</div>
<?php
        }

}