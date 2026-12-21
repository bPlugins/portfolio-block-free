<?php
namespace PFB;

if (!defined('ABSPATH')) {
	exit;
}

class AdminMenu  {
    function __construct() {
        add_action('admin_menu', [$this, 'adminMenu']);
        add_action('admin_head', [$this, 'adminMenuStyle']);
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

    public function adminMenuStyle() {
        ?>
        <style id="pfb-admin-menu-style">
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
            }
        </style>
        <?php
    }

    public function renderHelpAndDemoPage(){
    ?>
<div id='pfbHelpAndDemos' data-info='<?php echo esc_attr(wp_json_encode([
        'version' => PFB_PLUGIN_VERSION,
        // Bundled with the plugin, so the dashboard loads no image from another server.
        'logo' => PFB_DIR_URL . 'public/images/banner-icon.svg',
        'adminUrl' => admin_url() ,
        'nonce' => wp_create_nonce( 'pfb_admin_nonce' ),
        'action' => 'pfb_get_blocks',
        // Settings page (see includes/rootPlugin/Options.php).
        'googleFonts' => Options::googleFonts(),
        'deleteDataOnUninstall' => Options::get( 'delete_data' ),
        'settingsNonce' => wp_create_nonce( Options::NONCE ),
    ])); ?>'>
</div>
<?php
        }

}