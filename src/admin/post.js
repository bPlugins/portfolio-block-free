import './post.scss';

// Copies the shortcode when its field on the Portfolios list is clicked.
document.addEventListener('click', (e) => {
	const input = e.target.closest?.('.bPlAdminShortcode input');

	if (!input) {
		return;
	}

	const tooltip = input.parentNode.querySelector('.tooltip');

	input.select();
	input.setSelectionRange(0, 30);
	document.execCommand('copy');
	tooltip.textContent = wp.i18n.__('Copied Successfully!', 'portfolio-block');

	setTimeout(() => {
		tooltip.textContent = wp.i18n.__('Copy To Clipboard', 'portfolio-block');
	}, 1500);
});
