<?php

if ( ! defined( 'ABSPATH' ) ) { exit; }

if ( ! function_exists( 'pfbIsPremium' ) ) {
	function pfbIsPremium(){
		return PFB_HAS_PRO ? pfb_fs()->can_use_premium_code() : false;
	}
}

if ( ! function_exists( 'pfbGreetingName' ) ) {
	/**
	 * A visitor's name for the "Hi {name}," line of a mail sent to the address
	 * they typed in. Visitors can enter any address, so links are removed: the
	 * form must not be usable to mail someone else a URL of the sender's choice.
	 *
	 * @param string $name Already sanitised visitor name.
	 * @return string
	 */
	function pfbGreetingName( $name ) {
		$name = preg_replace( '#\b(?:[a-z][a-z0-9+.-]*://|www\.)\S*#i', '', (string) $name );
		$name = preg_replace( '#\S+\.(?:com|net|org|info|biz|io|co|me|ru|cn|xyz|top|site|online|link|click|live|shop|app|dev|ly|gl|to)\b\S*#i', '', $name );
		$name = trim( preg_replace( '/\s+/', ' ', $name ) );
		$name = mb_substr( $name, 0, 50 );

		return '' !== $name ? $name : __( 'there', 'portfolio-block' );
	}
}

require_once __DIR__ . '/Css.php';
