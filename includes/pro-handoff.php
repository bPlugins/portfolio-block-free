<?php

if (!defined('ABSPATH')) {
	exit;
}

/**
 * Lets Portfolio Block Pro be activated while this plugin is active.
 *
 * Pro's main file starts with
 *   if (function_exists('pfb_fs')) { pfb_fs()->set_basename(true, __FILE__); } else { ...load Pro... }
 * In the request that activates Pro, pfb_fs() below answers that call, so both
 * plugins never run in one request. From the next page load Pro runs and this
 * plugin stays idle (see index.php).
 *
 * This is not an SDK: it stores nothing and sends nothing. The function name
 * cannot change, because the Pro copies already installed look for it.
 */
class Portfolio_Block_Pro_Handoff
{
	/**
	 * Called by Pro, and by copies of this plugin before 2.3.1. Does nothing on
	 * purpose: no plugin is deactivated.
	 *
	 * @param bool   $is_premium Unused.
	 * @param string $file       Unused; the main file of the calling plugin.
	 * @return void
	 */
	public function set_basename($is_premium, $file) // phpcs:ignore Generic.CodeAnalysis.UnusedFunctionParameter.FoundAfterLastUsed -- Signature Pro calls.
	{
	}
}

/**
 * @return Portfolio_Block_Pro_Handoff
 */
function pfb_fs()
{
	static $handoff = null;

	if (null === $handoff) {
		$handoff = new Portfolio_Block_Pro_Handoff();
	}

	return $handoff;
}
