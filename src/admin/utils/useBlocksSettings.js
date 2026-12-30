import { useEffect, useState } from 'react';

/**
 * The blocks switched off on the Blocks page: read once, saved on a change.
 *
 * Requests are sent here, not through bpl-tools' useWPAjax: its saveData()
 * returns nothing, so the page could not know when, or whether, a save worked.
 *
 * `internalStatus` stays null until something is saved, then goes 'loading' →
 * 'success' | 'error'. After a failed save `data` returns to what is stored,
 * so the switch shows the real state.
 */
const useBlocksSettings = (action, nonce) => {
    const [saved, setSaved] = useState([]);
    const [pending, setPending] = useState(null);
    const [internalStatus, setInternalStatus] = useState(null);

    useEffect(() => {
        if (!nonce || !action) {
            return;
        }

        window.wp.ajax
            .post(action, { _wpnonce: nonce })
            .done((names) => setSaved(Array.isArray(names) ? names : []))
            .fail((error) => {
                // eslint-disable-next-line no-console
                console.error('Could not read the blocks setting:', error);
            });
    }, [nonce, action]);

    const saveToBackend = (updatedBlocksName) => {
        setPending(updatedBlocksName);
        setInternalStatus('loading');

        window.wp.ajax
            .post(action, { _wpnonce: nonce, data: JSON.stringify(updatedBlocksName) })
            .done((names) => {
                setSaved(Array.isArray(names) ? names : updatedBlocksName);
                setPending(null);
                setInternalStatus('success');
            })
            .fail((error) => {
                // eslint-disable-next-line no-console
                console.error('Save failed:', error);
                setPending(null);
                setInternalStatus('error');
            });
    };

    return { data: pending || saved, internalStatus, saveToBackend };
};

export default useBlocksSettings;
