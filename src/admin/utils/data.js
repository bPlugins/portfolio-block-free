import { __ } from "@wordpress/i18n";

import {
  beforeAfter,
  carousel3d,
  caseFile,
  caseStudy,
  clientProofing,
  developerPortfolio,
  dynamicPortfolio,
  fashionPortfolio,
  horizontalPortfolio,
  interactivePortfolio,
  leadForm,
  marketingPortfolio,
  photographyPortfolio,
  pinterestPortfolio,
  portfolioIcon,
  portfolioStudio,
  projectShowcase,
  resumeBuilder,
  slidePortfolio,
  videoPortfolio,
  videoShowreel,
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
      __("A lightweight WordPress block plugin that lets you create and showcase your work portfolio beautifully. It adds a “Portfolio” block to the Gutenberg editor, supporting all image types for a professional presentation of your projects.", "portfolio-block"),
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
      label: __("Start Now", "portfolio-block"),
      url: `${adminUrl}edit.php?post_type=pfb`,
    },
  };
};

export const welcomeInfo = (adminUrl) => ({
  keywords: [
    __("Gutenberg Block", "portfolio-block"),
    __("Portfolio", "portfolio-block"),
    __("Filterable Gallery", "portfolio-block"),
  ],
  keywordsLabel: __("Features", "portfolio-block"),

  gettingStarted: {
    tabs: [
      {
        key: "gutenberg",
        label: __("Gutenberg", "portfolio-block"),
        icon: (
          <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
            <rect width="24" height="24" rx="4" fill="#1e1e1e" />
            <path d="M12 5.5a6.5 6.5 0 100 13 6.5 6.5 0 000-13zm0 11.5a5 5 0 110-10 5 5 0 010 10z" fill="#fff" />
          </svg>
        ),
        steps: [
          {
            num: 1,
            title: __("Add the Block", "portfolio-block"),
            body: __("Click <strong>+</strong> in the Gutenberg editor and search for <strong>Portfolio</strong>.", "portfolio-block"),
            link: { url: `${adminUrl}post-new.php?post_type=pfb`, label: __("Open Editor", "portfolio-block") },
          },
          {
            num: 2,
            title: __("Choose Template & Customize", "portfolio-block"),
            body: __("Choose between Default, Masonry, or Card Hover layouts, and configure styles in the settings sidebar.", "portfolio-block"),
          },
          {
            num: 3,
            title: __("Publish Portfolio", "portfolio-block"),
            body: __("Publish your post or page to showcase your portfolio beautifully.", "portfolio-block"),
          },
        ],
      },
      {
        key: "shortcode",
        label: __("Shortcode", "portfolio-block"),
        icon: (
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="16 18 22 12 16 6" />
            <polyline points="8 6 2 12 8 18" />
          </svg>
        ),
        steps: [
          {
            num: 1,
            title: __("Create a Portfolio", "portfolio-block"),
            body: __("Go to <strong>Portfolios -> Add New Portfolio</strong> to create and save a new portfolio post.", "portfolio-block"),
            link: { url: `${adminUrl}post-new.php?post_type=pfb`, label: __("Add Portfolio", "portfolio-block") },
          },
          {
            num: 2,
            title: __("Copy Shortcode", "portfolio-block"),
            body: __("Go to the <strong>Portfolios</strong> list page and copy the generated shortcode e.g., <code>[pfb id=\"123\"]</code>.", "portfolio-block"),
            link: { url: `${adminUrl}edit.php?post_type=pfb`, label: __("View Portfolios", "portfolio-block") },
          },
          {
            num: 3,
            title: __("Paste Shortcode", "portfolio-block"),
            body: __("Paste your copied shortcode into any page, post, or widget text area.", "portfolio-block"),
          },
          {
            num: 4,
            title: __("Save Page", "portfolio-block"),
            body: __("Save or update the page to see the interactive portfolio load on the frontend.", "portfolio-block"),
          },
        ],
      },
      {
					key: 'elementor',
					label: __('Elementor', 'portfolio-block'),
					steps: [
						{
							num: 1,
							title: __('Copy Shortcode', 'portfolio-block'),
							body: __('Create and configure your portfolio, then copy the shortcode <code>[pfb id="123"]</code> from the list.', 'portfolio-block')
						},
						{
							num: 2,
							title: __('Open Elementor', 'portfolio-block'),
							body: __('Open any page or post with the Elementor Editor.', 'portfolio-block')
						},
						{
							num: 3,
							title: __('Add Shortcode Widget', 'portfolio-block'),
							body: __('Search for the <strong>Shortcode</strong> widget in the Elementor panel and drag it to your section.', 'portfolio-block')
						},
						{
							num: 4,
							title: __('Paste and Save', 'portfolio-block'),
							body: __('Paste your portfolio shortcode into the widget settings and save the page.', 'portfolio-block')
						}
					]
				}
    ],
  },

  changelogsLimit: 5,
  changelogsReadMoreLabel: __("View More Changelogs", "portfolio-block"),
  changelogs: [
    {
      version: "2.3.1 – 30 Dec 26",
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
        "<strong>Security:</strong> Portfolios can be read through the REST API only by users who may edit them",
        "<strong>Security:</strong> Imported templates are sanitized, and template images are downloaded only from the bPlugins template servers and checked to be real images",
        "<strong>Changed:</strong> Built-in templates use sample images that ship with the plugin instead of photos from Pexels",
        "<strong>Changed:</strong> Blocks saved with a Pro layout show as the Default layout while Pro is not active. The saved layout is kept",
        "<strong>Improved:</strong> Category filters, the Masonry layout and the lightbox work better with keyboards and screen readers",
        "<strong>Fixed:</strong> Links in the Masonry and Card Hover layouts no longer open when clicked in the editor",
        "<strong>Fixed:</strong> Feature lists now match the free version, and Pro-only features are labelled (Pro)",
        "<strong>Added:</strong> Blocks and Demos pages in the dashboard",
        "<strong>Removed:</strong> The Freemius SDK and its usage data opt-in. The plugin no longer collects usage data",
        "<strong>Improved:</strong> The default link button text and the name of a new portfolio item can now be translated",
        "<strong>Fixed:</strong> No fatal error when the free and Pro versions are active together, whichever is activated first",
        "<strong>Fixed:</strong> Category filters also work with category names that start with a number",
        "<strong>Changed:</strong> The lightbox shows images only. A YouTube or Vimeo address saved as an image no longer plays there",
        "<strong>Fixed:</strong> A title with a shortcode in it, such as [gallery], no longer empties the portfolio",
        "<strong>Fixed:</strong> The editor shows the saved number of columns as soon as a post is opened",
        "<strong>Fixed:</strong> The lightbox shows only the filtered items, and its link icon only for items that have a link",
        "<strong>Fixed:</strong> Masonry and Card Hover images use the image's alternative text, and the phone filter always offers All",
        "<strong>Fixed:</strong> Template Library search with more than one word, and the message when saving the Blocks page fails",
        "<strong>Added:</strong> Free controls for typography, hover effect, column and row gap, filter type, position, borders and buttons, item radius and shadow, and icon border"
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
        "<strong>Added:</strong> portfolio Click Behavior (Pro): Open Single image lightbox, gallery lightbox or Custom URL",
        "<strong>Fixed:</strong> Resume Builder (Pro) style issue."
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
      version: "2.0.4 - 14 Jan 26",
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

/**
 * Demos page. The ones marked `pro: true` show themes and blocks of the
 * separate Portfolio Block Pro plugin; the page lists them under their own
 * heading with "(Pro)" after the name (Components/Demos.js).
 */
export const demoInfo = {
  allInOneLabel: __("See All Demos", "portfolio-block"),
  allInOneLink: "https://bblockswp.com/demo/portfolio-block-all-demos/",
  demos: [
    {
      icon: portfolioIcon,
      title: __("Portfolio block", "portfolio-block"),
      children: [
        {
          title: __("Default", "portfolio-block"),
          url: "https://bblockswp.com/demo/portfolio-block-default-template/",
        },
        {
          title: __("Masonry Grid", "portfolio-block"),
          url: "https://bblockswp.com/demo/portfolio-block-template-1/",
        },
        {
          title: __("Card Hover", "portfolio-block"),
          url: "https://bblockswp.com/demo/portfolio-block-template-2/",
        },
        {
          title: __("Split Screen", "portfolio-block"),
          url: "https://bblockswp.com/demo/portfolio-block-template-3/",
          pro: true,
        },
        {
          title: __("Slider", "portfolio-block"),
          url: "https://bblockswp.com/demo/portfolio-block-template-4/",
          pro: true,
        },
        {
          title: __("Minimal List", "portfolio-block"),
          url: "https://bblockswp.com/demo/portfolio-block-template-5/",
          pro: true,
        },
        {
          title: __("Stacked Cards", "portfolio-block"),
          url: "https://bblockswp.com/demo/portfolio-block-template-6/",
          pro: true,
        },
      ],
    },
    {
      icon: developerPortfolio,
      title: __("Developer Portfolio", "portfolio-block"),
      url: "https://bblockswp.com/demo/developer-portfolio/",
      pro: true,
    },
    {
      icon: fashionPortfolio,
      title: __("Fashion Portfolio", "portfolio-block"),
      url: "https://bblockswp.com/demo/fashion-portfolio/",
      pro: true,
    },
    {
      icon: marketingPortfolio,
      title: __("Marketing Portfolio", "portfolio-block"),
      url: "https://bblockswp.com/demo/marketing-portfolio/",
      pro: true,
    },
    {
      icon: photographyPortfolio,
      title: __("Photography Portfolio", "portfolio-block"),
      url: "https://bblockswp.com/demo/photography-portfolio/",
      pro: true,
    },
    {
      icon: resumeBuilder,
      title: __("Resume Builder", "portfolio-block"),
      url: "https://bblockswp.com/demo/resume-builder/",
      pro: true,
    },
    {
      icon: dynamicPortfolio,
      title: __("Dynamic Portfolio", "portfolio-block"),
      url: "https://bblockswp.com/demo/dynamic-portfolio-block/",
      pro: true,
    },
    {
      icon: caseStudy,
      title: __("Case Study", "portfolio-block"),
      url: "https://bblockswp.com/demo/case-study-portfolio-block/",
      pro: true,
    },
    {
      icon: carousel3d,
      title: __("3D Carousel Portfolio", "portfolio-block"),
      url: "https://bblockswp.com/demo/3d-carousel-portfolio-block/",
      pro: true,
    },
    {
      icon: beforeAfter,
      title: __("Before After", "portfolio-block"),
      url: "https://bblockswp.com/demo/before-after-portfolio-block/",
      pro: true,
    },
    {
      icon: interactivePortfolio,
      title: __("Interactive Portfolio", "portfolio-block"),
      url: "https://bblockswp.com/demo/interactive-portfolio/",
      pro: true,
    },
    {
      icon: horizontalPortfolio,
      title: __("Horizontal Portfolio", "portfolio-block"),
      url: "https://bblockswp.com/demo/horizontal-portfolio/",
      pro: true,
    },
    {
      icon: pinterestPortfolio,
      title: __("Pinterest Portfolio", "portfolio-block"),
      url: "https://bblockswp.com/demo/pinterest-portfolio/",
      pro: true,
    },
    {
      icon: slidePortfolio,
      title: __("Slide Portfolio", "portfolio-block"),
      url: "https://bblockswp.com/demo/slide-portfolio/",
      pro: true,
    },
    {
      icon: caseFile,
      title: __("Case File", "portfolio-block"),
      url: "https://bblockswp.com/demo/case-file-split-portfolio-template/",
      pro: true,
    },
    {
      icon: clientProofing,
      title: __("Client Proofing", "portfolio-block"),
      url: "https://bblockswp.com/demo/client-proofing-portfolio-block/",
      pro: true,
    },
    {
      icon: portfolioStudio,
      title: __("Portfolio Studio", "portfolio-block"),
      url: "https://bblockswp.com/demo/portfolio-studio/",
      pro: true,
    },
    {
      icon: videoShowreel,
      title: __("Video Showreel", "portfolio-block"),
      url: "https://bblockswp.com/demo/video-showreel-portfolio-block/",
      pro: true,
    },
    {
      icon: videoPortfolio,
      title: __("Video Portfolio", "portfolio-block"),
      url: "https://bblockswp.com/demo/video-portfolio-block/",
      pro: true,
    },
    {
      icon: leadForm,
      title: __("Lead Form", "portfolio-block"),
      url: "https://bblockswp.com/demo/lead-form-portfolio-block/",
      pro: true,
    },
    {
      icon: projectShowcase,
      title: __("Project Showcase", "portfolio-block"),
      url: "https://bblockswp.com/demo/portfolio-block-project-showcase/",
      pro: true,
    },
  ],
};

export const pricingInfo = {
  pluginId: 21321,
  planId: 35588,
  licenses: [1, 3, null],
  button: {
    label: __("Buy Now ➜", "portfolio-block"),
  },
  featured: {
    selected: 3,
  },
  // Own texts: every plan is a lifetime plan, so nothing is prorated or downgraded.
  hero: {
    description: __("Same powerful features on every plan — just choose how many sites you need.", "portfolio-block"),
  },
  faqs: [
    {
      q: __("Will I receive updates if I purchase a lifetime license?", "portfolio-block"),
      a: __("Yes, a lifetime license holds lifetime updates and never expires, ensuring you always have access to the latest features and bug fixes without recurring fees.", "portfolio-block"),
    },
    {
      q: __("Do you offer refunds?", "portfolio-block"),
      a: __("Absolutely. Every plan is backed by a 14 days no-questions-asked money-back guarantee.", "portfolio-block"),
    },
  ],
};

const freeFeatures = [
  { title: __("Grid, Masonry & Hover Layouts", "portfolio-block") },
  { title: __("Unlimited Filter Categories", "portfolio-block") },
  { title: __("Images, Titles & Links per Item", "portfolio-block") },
  { title: __("Add, Duplicate & Delete Items", "portfolio-block") },
  { title: __("Responsive Columns & Spacing", "portfolio-block") },
  { title: __("Colors, Borders & Overlay Styles", "portfolio-block") },
  { title: __("Typography, Hover Effects & Button Styles", "portfolio-block") },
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
      title: __("Free", "portfolio-block"),
      description: null,
      features: freeFeatures,
    },
    {
      id: "35588",
      name: "pro",
      title: __("Pro", "portfolio-block"),
      description: null,
      pricing: [
        { licenses: 1, lifetime: 29 },
        { licenses: 3, lifetime: 69 },
        { licenses: null, lifetime: 199 },
      ],
      features: [
        ...freeFeatures,
        { title: __("Split, Slider & Stacked Layouts", "portfolio-block") },
        { title: __("Autoplay & Loop Slider Options", "portfolio-block") },
        { title: __("20 Specialized Portfolio Blocks", "portfolio-block") },
        { title: __("Image Protection & Age Verification", "portfolio-block") },
        { title: __("Priority Pro Support", "portfolio-block") },
      ],
    },
  ],
};

// Settings page: the "Delete plugin data on uninstall" card (bpl-tools Admin/Settings).
// Saved by PortfolioBlock\Options::saveUninstallOption(); what it lists is what uninstall.php removes.
export const settingsInfo = {
  ajaxAction: "portfolio_block_save_uninstall_option",
  cleanupItems: [
    __("All portfolios (the Portfolio post type)", "portfolio-block"),
    __("Plugin settings: Google Fonts, Template Library connection and disabled blocks", "portfolio-block"),
    __("Favorite templates and cached template lists", "portfolio-block"),
  ],
};
