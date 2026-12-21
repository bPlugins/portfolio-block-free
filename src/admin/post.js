import './post.scss';

window.copyBPlAdminShortcode = id => {
	var input = document.querySelector('#bPlAdminShortcode-' + id + ' input');
	var tooltip = document.querySelector('#bPlAdminShortcode-' + id + ' .tooltip');
	input.select();
	input.setSelectionRange(0, 30);
	document.execCommand('copy');
	tooltip.textContent = wp.i18n.__('Copied Successfully!', 'portfolio-block');
	setTimeout(() => {
		tooltip.textContent = wp.i18n.__('Copy To Clipboard', 'portfolio-block');
	}, 1500);
} 