<?php

if (!defined('ABSPATH'))
	exit;

class Portfolio_Block_Plugin
{
	function __construct()
	{
		$this->loaded_classes();
	}

	function loaded_classes()
	{
		require_once PORTFOLIO_BLOCK_DIR_PATH . 'includes/rootPlugin/Options.php';
		require_once PORTFOLIO_BLOCK_DIR_PATH . 'includes/rootPlugin/RestController.php';
		require_once PORTFOLIO_BLOCK_DIR_PATH . 'includes/rootPlugin/Init.php';
		require_once PORTFOLIO_BLOCK_DIR_PATH . 'includes/rootPlugin/Enqueue.php';
		require_once PORTFOLIO_BLOCK_DIR_PATH . 'includes/rootPlugin/AdminMenu.php';
		require_once PORTFOLIO_BLOCK_DIR_PATH . 'includes/rootPlugin/ShortCode.php';
		require_once PORTFOLIO_BLOCK_DIR_PATH . 'includes/rootPlugin/CustomColumn.php';
		require_once PORTFOLIO_BLOCK_DIR_PATH . 'includes/rootPlugin/BlockCategory.php';
		require_once PORTFOLIO_BLOCK_DIR_PATH . 'includes/rootPlugin/Ajax.php';

		new PortfolioBlock\Options();
		new PortfolioBlock\Init();
		new PortfolioBlock\Enqueue();
		new PortfolioBlock\AdminMenu();
		new PortfolioBlock\ShortCode();
		new PortfolioBlock\CustomColumn();
		new PortfolioBlock\BlockCategory();
		new PortfolioBlock\Ajax();

		require_once PORTFOLIO_BLOCK_DIR_PATH . 'includes/rootPlugin/Duplicate.php';
		new PortfolioBlock\Duplicate();

		// The template library: the free built-in templates, plus whatever
		// the template server publishes for this plugin.
		require_once PORTFOLIO_BLOCK_DIR_PATH . 'includes/Templates/Templates.php';
		new PortfolioBlock\Templates\Templates();
	}
}

new Portfolio_Block_Plugin();
