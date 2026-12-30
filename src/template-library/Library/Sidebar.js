import { useMemo } from 'react';
import { __, sprintf } from '@wordpress/i18n';
import { Spinner } from '@wordpress/components';

import SafeHTML from '../../../../bpl-tools/Components/SafeHTML/SafeHTML';
import { debounce } from '../../../../bpl-tools/utils/functions';
import { searchIcon } from '../../../../bpl-tools/utils/icons';

/**
 * The library's sidebar: search, the category list with counts, and the
 * template server line: Disconnect while online templates are connected, or
 * the way to connect them (administrators) while only the bundled templates
 * are listed.
 *
 * There is no plan filter: every template listed can be imported.
 */
const Sidebar = ({
	main,
	mainLoading,
	setTemplates,
	type,
	category,
	setCategory,
	counts,
	setPageNumber,
	setSearch,
	sidebarOpen,
	consent,
	granted = true,
	onConsent,
	onShowConsent,
	consentBusy,
	onlineStatus
}) => {
	const handleSearch = useMemo(() => debounce((sq) => {
		setSearch(sq);
		setPageNumber(1);
		setTemplates([]);
	}, 600), []);

	const handleInputChange = (e) => handleSearch(e.target.value);

	const { 'patterns-category': patternsCats = [], 'pages-category': pagesCats = [] } = main || {};
	const cats = ('pages' === type ? pagesCats : patternsCats) || [];

	const totalAll = counts ? counts.all : cats.reduce((sum, cat) => sum + (cat.count ?? 0), 0);

	const catCount = (name) => (counts ? counts.categories?.[name]?.total : cats.find((c) => c.name === name)?.count);

	const categories = [{ label: __('All', 'portfolio-block'), name: 'all' }, ...cats];

	const pickCategory = (name) => {
		if (name === category) return; // Already active: do not clear the list without a refetch.

		setCategory(name);
		setPageNumber(1);
		setTemplates([]);
	};

	const renderCount = (count) => (Number.isFinite(count) && count > 0 ? <span className='catCount'>{count}</span> : null);

	return <aside className={`modalBodySidebar ${sidebarOpen ? 'isOpen' : ''}`}>
		<div className='sidebarSearch'>
			<div onClick={handleInputChange} className='searchIconWrapper'>{searchIcon}</div>

			<input type='text' placeholder={__('Search templates…', 'portfolio-block')} aria-label={__('Search templates', 'portfolio-block')} onChange={handleInputChange} />
		</div>

		<div className='sidebarHeading'>{__('Categories', 'portfolio-block')}</div>

		<div className='sidebarCategories'>
			{mainLoading ? <div className='bPlPlaceCenter'>
				<Spinner className='bPlSpinner' />
			</div> :
				categories.map(({ name, label }) => {
					const count = renderCount('all' === name ? totalAll : catCount(name));

					return count && <button
						key={name}
						className={name === category ? 'active' : ''}
						onClick={() => pickCategory(name)}
					>
						{/* Labels come from the template server: rendered as React elements, never as raw HTML. */}
						<SafeHTML className='catLabel' html={label} />
						{count}
					</button>;
				})}
		</div>

		{consent && granted && <div className='sidebarService'>
			{sprintf(
				/* translators: %s: The template server's host name. */
				__('Online templates load from %s.', 'portfolio-block'),
				consent.host || 'templates.bplugins.com'
			)}

			{'error' === onlineStatus && <span className='portfolio-block-consent-note' role='status'>
				{__('The online templates could not be loaded right now. The included templates still work.', 'portfolio-block')}
			</span>}

			{'empty' === onlineStatus && <span className='portfolio-block-consent-note' role='status'>
				{__('There are no online templates here yet.', 'portfolio-block')}
			</span>}

			{consent.canGrant && <button disabled={consentBusy} onClick={() => onConsent(false)}>{__('Disconnect', 'portfolio-block')}</button>}
		</div>}

		{consent && !granted && <div className='sidebarService'>
			{sprintf(
				/* translators: %s: The template server's host name. */
				__('Showing the templates included with the plugin. More are available online from %s.', 'portfolio-block'),
				consent.host || 'templates.bplugins.com'
			)}

			{consent.canGrant ?
				<button onClick={onShowConsent}>{__('Connect online templates', 'portfolio-block')}</button> :
				<span className='portfolio-block-consent-note'>{__('An administrator can connect them.', 'portfolio-block')}</span>}
		</div>}
	</aside>;
};

export default Sidebar;
