import { __ } from "@wordpress/i18n";

import {
  developerPortfolio,
  fashionPortfolio,
  marketingPortfolio,
  photographyPortfolio,
  portfolioIcon,
  resumeBuilder,
} from "./icons";
import dashboardThumbnail from "./dashboardThumbnail";


const slug = "portfolio-block";

export const dashboardInfo = (info) => {
  const {
    version,
    nonce,
    action,
    adminUrl,
    logo,
    googleFonts = false,
    deleteDataOnUninstall = false,
    settingsNonce = "",
  } = info;

  return {
    name: "Portfolio Block",
    displayName: "Portfolio Block - Create and Display Project Portfolios",
    description:
      "A lightweight WordPress block plugin that lets you create and showcase your work portfolio beautifully. It adds a “Portfolio” block to the Gutenberg editor, supporting all image types for a professional presentation of your projects.",
    slug,
    version,
    adminUrl,
    displayOurPlugins: true,
    // Both images ship with the plugin, so the dashboard requests nothing
    // from another server. The logo URL is printed by PHP (AdminMenu).
    media: {
      logo,
      thumbnail: dashboardThumbnail,
    },
    pages: {
      org: `https://wordpress.org/plugins/${slug}/`,
      landing: `https://bplugins.com/products/${slug}/`,
      docs: `https://bplugins.com/docs/${slug}/`,
      pricing: `https://bplugins.com/products/${slug}/pricing`,
    },
    freemius: {
      product_id: "21321",
      plan_id: "35588",
    },

    nonce,
    action,

    // Settings page (see includes/rootPlugin/Options.php).
    googleFonts,
    deleteDataOnUninstall,
    // bpl-tools' Admin/Settings posts this as `nonce` with its uninstall toggle.
    uninstallNonce: settingsNonce,
    settingsNonce,

    startButton: {
      label: "Start Now",
      url: `${adminUrl}edit.php?post_type=pfb`,
    },
  };
};

export const welcomeInfo = (adminUrl) => ({
  keywords: ["Gutenberg Block", "Portfolio", "Filterable Gallery"],
  keywordsLabel: "Features",

  gettingStarted: {
    tabs: [
      {
        key: "gutenberg",
        label: "Gutenberg",
        icon: (
          <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
            <rect width="24" height="24" rx="4" fill="#1e1e1e" />
            <path d="M12 5.5a6.5 6.5 0 100 13 6.5 6.5 0 000-13zm0 11.5a5 5 0 110-10 5 5 0 010 10z" fill="#fff" />
          </svg>
        ),
        steps: [
          {
            num: 1,
            title: "Add the Block",
            body: "Click <strong>+</strong> in the Gutenberg editor and search for <strong>Portfolio</strong>.",
            link: { url: `${adminUrl}post-new.php?post_type=pfb`, label: "Open Editor" },
          },
          {
            num: 2,
            title: "Choose Template & Customize",
            body: "Choose between Default, Masonry, or Card Hover layouts, and configure styles in the settings sidebar.",
          },
          {
            num: 3,
            title: "Publish Portfolio",
            body: "Publish your post or page to showcase your portfolio beautifully.",
          },
        ],
      },
      {
        key: "shortcode",
        label: "Shortcode",
        icon: (
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="16 18 22 12 16 6" />
            <polyline points="8 6 2 12 8 18" />
          </svg>
        ),
        steps: [
          {
            num: 1,
            title: "Create a Portfolio",
            body: "Go to <strong>Portfolio -> Add New</strong> to create and save a new portfolio post.",
            link: { url: `${adminUrl}post-new.php?post_type=pfb`, label: "Add Portfolio" },
          },
          {
            num: 2,
            title: "Copy Shortcode",
            body: "Go to the <strong>Portfolio</strong> list page and copy the generated shortcode e.g., <code>[pfb id=\"123\"]</code>.",
            link: { url: `${adminUrl}edit.php?post_type=pfb`, label: "View Portfolios" },
          },
          {
            num: 3,
            title: "Paste Shortcode",
            body: "Paste your copied shortcode into any page, post, or widget text area.",
          },
          {
            num: 4,
            title: "Save Page",
            body: "Save or update the page to see the interactive portfolio load on the frontend.",
          },
        ],
      },
      {
					key: 'elementor',
					label: 'Elementor',
					steps: [
						{
							num: 1,
							title: 'Copy Shortcode',
							body: 'Create and configure your portfolio, then copy the shortcode <code>[pfb id="123"]</code> from the list.'
						},
						{
							num: 2,
							title: 'Open Elementor',
							body: 'Open any page or post with the Elementor Editor.'
						},
						{
							num: 3,
							title: 'Add Shortcode Widget',
							body: 'Search for the <strong>Shortcode</strong> widget in the Elementor panel and drag it to your section.'
						},
						{
							num: 4,
							title: 'Paste and Save',
							body: 'Paste your portfolio shortcode into the widget settings and save the page.'
						}
					]
				}
    ],
  },

  changelogsLimit: 5,
  changelogsReadMoreLabel: "View More Changelogs",
  changelogs: [
    {
      version: "2.3.1 – 21 Dec 26",
      type: "update",
      list: [
        "<strong>Added:</strong> Keyboard and screen reader support for the Copy shortcode button in the editor",
        "<strong>Changed:</strong> The lightbox now uses Peekbox (MIT) in place of Fancybox, with the same gallery, caption, zoom, slideshow and thumbnails",
        "<strong>Improved:</strong> Portfolio block now uses Block API version 3, ready for the iframed editor in WordPress 7.0 and later",
        "<strong>Improved:</strong> Card Hover theme images load lazily for faster pages",
        "<strong>Improved:</strong> Tested up to WordPress 7.2",
        "<strong>Improved:</strong> Shortcode copy box, link option and Shortcode column are now translatable",
        "<strong>Improved:</strong> Shared library updated for safer handling of saved style values",
        "<strong>Fixed:</strong> Double arrow on the Getting Started links and uninstall cleanup coding standards",
        "<strong>Security:</strong> Imported templates are sanitized, and template images are downloaded only from the bPlugins template servers and checked to be real images",
        "<strong>Changed:</strong> Built-in templates use sample images that ship with the plugin instead of photos from Pexels",
        "<strong>Fixed:</strong> Feature lists now match the free version, and Pro-only features are labelled (Pro)"
      ]
    },
    {
      version: "2.3.0 – 02 Dec 26",
      type: "update",
      list: [
        "<strong>Added:</strong> Project Showcase block (Pro) - Circle (Portal, Orbit, Wipe) and Projects Carousel themes with autoplay, swipe, keyboard navigation and a project popup",
        "<strong>Added:</strong> Showcase Rail theme for 3D Carousel, Hover Reveal layout for Interactive Portfolio and Portfolio Pigeonhole layout for Portfolio Studio (Pro)",
        "<strong>Added:</strong> Client Proofing workflow (Pro) - status (New / In progress / Done), bulk actions, gallery filter, CSV export, private notes, setup checklist, client copy and deadline closing",
        "<strong>Security:</strong> Safer handling of user-entered text and links in blocks and lightboxes, stricter permission checks, and protected blocks are no longer page-cached",
        "<strong>Improved:</strong> Resume Builder (Pro) PDF / PNG libraries now ship with the plugin (no CDN) and WordPress Plugin Check compliance",
        "<strong>Fixed:</strong> Pinterest Portfolio (Pro) editor style preview and Photography Portfolio (Pro) lightbox new-tab link"
      ]
    },
    {
      version: "2.2.1 – 17 Nov 26",
      type: "update",
      list: [
        "<strong>Added:</strong> Discount Promo Banner in Dashboard.",
      ]
    },
    {
      version: "2.2.0 – 18 Oct 26",
      type: "update",
      list: [
        "<strong>Added:</strong> 14 new blocks (Pro) - Dynamic Portfolio, Case Study, Case File, Slide Portfolio, Pinterest Portfolio, Portfolio Studio, Lead Form, Client Proofing, Before After, 3D Carousel, Interactive Portfolio, Horizontal Portfolio, Video Portfolio and Video Showreel",
        "<strong>Added:</strong> Password and age protection for portfolio blocks (Pro)",
        "<strong>Added:</strong> Leads and Proofing Submissions screens (Pro) with email notifications and CSV export",
        "<strong>Added:</strong> Duplicate portfolio action and template library",
        "<strong>Fixed:</strong> Shortcode rendering when the portfolio content has more than one block",
        "<strong>Improved:</strong> Much smaller editor scripts - icons load only when needed"
      ]
    },
    {
      version: "2.1.5 – 30 June 26",
      type: "update",
      list: [
        "<strong>Added:</strong> Added root plugin functionality",
        "<strong>Updated:</strong> Updated Admin Dashboard"
      ]
    },
    {
      version: "2.1.3 - 06 June 26",
      type: "update",
      list: [
        "<strong>Added:</strong> portfolio Click Behavior: Open Single image lightbox, gallery lightbox or Custom URL",
        "<strong>Fixed:</strong> resume builder style issue."
      ],
    },
    {
      version: "2.1.1 - 09 Mar 2026",
      type: "update",
      list: ["<strong>Update:</strong> Reduced file size."],
    },
    {
      version: "2.1.0 - 08 Mar 2026",
      type: "fix",
      list: ["<strong>Fixed:</strong> Fixed dashboard issue."],
    },
    {
      version: "2.0.9 - 07 Mar 2026",
      type: "fix",
      list: ["<strong>Fixed:</strong> Fixed toast issue."],
    },
    {
      version: "2.0.8 - 05 Mar 2026",
      type: "update",
      list: ["<strong>Improvement:</strong> improved design and customization"],
    },
    {
      version: "2.0.7 - 25 Feb 2026",
      type: "update",
      list: ["<strong>Update:</strong> Update Admin Dashboard"],
    },
    {
      version: "2.0.6 – 21 Feb 26",
      type: "fix",
      list: ["<strong>Fixed:</strong> Fixed dropdown visibility issue."],
    },
    {
      version: "2.0.5 - 26 Jan 26",
      type: "update",
      list: [
        "<strong>Improvement:</strong> Improved category filter controls with new customization options",
      ],
    },
    {
      version: "2.0.4 - 14 Dec 26",
      type: "update",
      list: ["<strong>Improvement:</strong> Performance improvements"],
    },
    {
      version: "2.0.3 - 24 Dec 25",
      type: "fix",
      list: ["<strong>Fixed:</strong> Bug fixes and performance improvements"],
    },
    {
      version: "2.0.2 – 18 Dec 25",
      type: "fix",
      list: ["<strong>Fixed:</strong> corrected broken links"],
    },
    {
      version: "2.0.1 – 13 Dec 25",
      type: "fix",
      list: ["<strong>Improvement:</strong> UI improvements and bug fixes"],
    },
    {
      version: "2.0.0 - 22 Nov 25",
      type: "new",
      list: ["<strong>Added:</strong> Added six new themes for improved design and customization."],
    },
    {
      version: "1.0.4 - 16 Apr 25",
      type: "fix",
      list: ["<strong>Fixed:</strong> Bug fixes and performance improvements"],
    },
    {
      version: "1.0.3",
      type: "update",
      list: ["<strong>Update:</strong> Library updates"],
    },
    {
      version: "1.0.2",
      type: "new",
      list: ["<strong>Added:</strong> Added external link icon"],
    },
    {
      version: "1.0.1",
      type: "update",
      list: ["<strong>Added:</strong> Added translation support"],
    },
    {
      version: "1.0.0",
      type: "new",
      list: ["<strong>New:</strong> Initial release"],
    },
  ],

});

export const demoInfo = {
  allInOneLabel: "See All Demos",
  allInOneLink: "https://bblockswp.com/demo/portfolio-block-all-demos/",
  demos: [
    {
      icon: portfolioIcon,
      title: "Portfolio block",
      children: [
        {
          title: "Default",
          type: "iframe",
          url: "https://bblockswp.com/demo/portfolio-block-default-template/",
        },
        {
          title: "Masonry Grid",
          type: "iframe",
          url: "https://bblockswp.com/demo/portfolio-block-template-1/",
        },
        {
          title: "Card Hover",
          type: "iframe",
          url: "https://bblockswp.com/demo/portfolio-block-template-2/",
        },
        {
          title: "Split Screen (Pro)",
          type: "iframe",
          url: "https://bblockswp.com/demo/portfolio-block-template-3/",
        },
        {
          title: "Slider (Pro)",
          type: "iframe",
          url: "https://bblockswp.com/demo/portfolio-block-template-4/",
        },
        {
          title: "Minimal List (Pro)",
          type: "iframe",
          url: "https://bblockswp.com/demo/portfolio-block-template-5/",
        },
        {
          title: "Stacked Cards (Pro)",
          type: "iframe",
          url: "https://bblockswp.com/demo/portfolio-block-template-6/",
        },
      ],
    },
    {
      icon: developerPortfolio,
      title: "Developer Portfolio (Pro)",
      type: "iframe",
      url: "https://bblockswp.com/demo/developer-portfolio/",
    },
    {
      icon: fashionPortfolio,
      title: "Fashion Portfolio (Pro)",
      type: "iframe",
      url: "https://bblockswp.com/demo/fashion-portfolio/",
    },
    {
      icon: marketingPortfolio,
      title: "Marketing Portfolio (Pro)",
      type: "iframe",
      url: "https://bblockswp.com/demo/marketing-portfolio/",
    },
    {
      icon: photographyPortfolio,
      title: "Photography Portfolio (Pro)",
      type: "iframe",
      url: "https://bblockswp.com/demo/photography-portfolio/",
    },
    {
      icon: resumeBuilder,
      title: "Resume Builder (Pro)",
      type: "iframe",
      url: "https://bblockswp.com/demo/resume-builder/",
    },
    {
      icon: developerPortfolio,
      title: "Dynamic Portfolio (Pro)",
      type: "iframe",
      url: "https://bblockswp.com/demo/dynamic-portfolio-block/",
    },
    {
      icon: marketingPortfolio,
      title: "Case Study (Pro)",
      type: "iframe",
      url: "https://bblockswp.com/demo/case-study-portfolio-block/",
    },
    {
      icon: fashionPortfolio,
      title: "3D Carousel Portfolio (Pro)",
      type: "iframe",
      url: "https://bblockswp.com/demo/3d-carousel-portfolio-block/",
    },
    {
      title: "Before After (Pro)",
      type: "iframe",
      url: "https://bblockswp.com/demo/before-after-portfolio-block/",
    },
    {
      title: "Interactive Portfolio (Pro)",
      type: "iframe",
      url: "https://bblockswp.com/demo/interactive-portfolio/",
    },
    {
      title: "Horizontal Portfolio (Pro)",
      type: "iframe",
      url: "https://bblockswp.com/demo/horizontal-portfolio/",
    },
    {
      title: "Pinterest Portfolio (Pro)",
      type: "iframe",
      url: "https://bblockswp.com/demo/pinterest-portfolio/",
    },
    {
      title: "Slide Portfolio (Pro)",
      type: "iframe",
      url: "https://bblockswp.com/demo/slide-portfolio/",
    },
    {
      title: "Case File (Pro)",
      type: "iframe",
      url: "https://bblockswp.com/demo/case-file-split-portfolio-template/",
    },
    {
      title: "Client Proofing (Pro)",
      type: "iframe",
      url: "https://bblockswp.com/demo/client-proofing-portfolio-block/",
    },
    {
      title: "Portfolio Studio (Pro)",
      type: "iframe",
      url: "https://bblockswp.com/demo/portfolio-studio/",
    },
    {
      title: "Video Showreel (Pro)",
      type: "iframe",
      url: "https://bblockswp.com/demo/video-showreel-portfolio-block/",
    },
    {
      title: "Video Portfolio (Pro)",
      type: "iframe",
      url: "https://bblockswp.com/demo/video-portfolio-block/",
    },
    {
      title: "Lead Form (Pro)",
      type: "iframe",
      url: "https://bblockswp.com/demo/lead-form-portfolio-block/",
    },
    {
      title: "Project Showcase (Pro)",
      type: "iframe", 
      url: "https://bblockswp.com/demo/portfolio-block-project-showcase/",
    }
  ],
};

export const pricingInfo = {
  pluginId: 21321,
  planId: 35588,
  licenses: [1, 3, null],
  button: {
    label: "Buy Now ➜",
  },
  featured: {
    selected: 3,
  },
};

const freeFeatures = [
  { title: __("Grid, Masonry & Hover Layouts", "portfolio-block") },
  { title: __("Unlimited Filter Categories", "portfolio-block") },
  { title: __("Images, Titles & Links per Item", "portfolio-block") },
  { title: __("Add, Duplicate & Delete Items", "portfolio-block") },
  { title: __("Responsive Columns & Spacing", "portfolio-block") },
  { title: __("Colors, Borders & Overlay Styles", "portfolio-block") },
  { title: __("Lightbox Gallery with Zoom & Slideshow", "portfolio-block") },
  { title: __("ShortCode to use Portfolio Block anywhere", "portfolio-block") },
];

/**
 * Plan data for the Pricing and Feature Comparison pages, bundled so the
 * dashboard requests nothing from api.bplugins.com. A copy of
 * https://api.bplugins.com/wp-json/bpl/v1/products/21321 (19 Dec 2026) with only
 * what the pages read. Refresh it when the plans or prices change; the checkout
 * always shows the real price.
 */
export const productInfo = {
  id: "21321",
  plans: [
    {
      id: "35587",
      name: "free",
      title: "Free",
      description: null,
      features: freeFeatures,
    },
    {
      id: "35588",
      name: "pro",
      title: "Pro",
      description: null,
      pricing: [
        { licenses: 1, lifetime: 29 },
        { licenses: 3, lifetime: 69 },
        { licenses: null, lifetime: 199 },
      ],
      features: [
        ...freeFeatures,
        { title: __("Split, Slider & Stacked Layouts", "portfolio-block") },
        { title: __("Advanced Typography Controls", "portfolio-block") },
        { title: __("Premium Hover Animations", "portfolio-block") },
        { title: __("Autoplay & Loop Slider Options", "portfolio-block") },
        { title: __("Advanced Button & Overlay Styles", "portfolio-block") },
        { title: __("Priority Pro Support", "portfolio-block") },
      ],
    },
  ],
};

// Settings page: the "Delete plugin data on uninstall" card (bpl-tools Admin/Settings).
// Saved by PFB\Options::saveUninstallOption(); what it lists is what uninstall.php removes.
export const settingsInfo = {
  ajaxAction: "pfb_save_uninstall_option",
  cleanupItems: [
    __("All portfolios (the Portfolio post type)", "portfolio-block"),
    __("Plugin settings: Google Fonts, Template Library connection and disabled blocks", "portfolio-block"),
    __("Favorite templates and cached template lists", "portfolio-block"),
  ],
};
