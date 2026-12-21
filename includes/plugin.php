<?php

if (!defined('ABSPATH'))
	exit;

if (!class_exists('PFBPlugin')) {
	class PFBPlugin
	{
		function __construct()
		{
			$this->loaded_classes();
		}

		function loaded_classes()
		{
			require_once PFB_DIR_PATH . 'includes/rootPlugin/Options.php';
			require_once PFB_DIR_PATH . 'includes/rootPlugin/Init.php';
			require_once PFB_DIR_PATH . 'includes/rootPlugin/Enqueue.php';
			require_once PFB_DIR_PATH . 'includes/rootPlugin/AdminMenu.php';
			require_once PFB_DIR_PATH . 'includes/rootPlugin/ShortCode.php';
			require_once PFB_DIR_PATH . 'includes/rootPlugin/CustomColumn.php';
			require_once PFB_DIR_PATH . 'includes/rootPlugin/BlockCategory.php';
			require_once PFB_DIR_PATH . 'includes/rootPlugin/Ajax.php';

			new PFB\Options();
			new PFB\Init();
			new PFB\Enqueue();
			new PFB\AdminMenu();
			new PFB\ShortCode();
			new PFB\CustomColumn();
			new PFB\BlockCategory();
			new PFB\Ajax();

			require_once PFB_DIR_PATH . 'includes/rootPlugin/Duplicate.php';
			new PFB\Duplicate();

			// The template library: the free built-in templates, plus whatever
			// the template server publishes for this plugin.
			require_once PFB_DIR_PATH . 'includes/Templates/Templates.php';
			new PFB\Templates\Templates();

		}

	}
	new PFBPlugin();
}
