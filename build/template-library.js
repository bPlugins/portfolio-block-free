/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "../bpl-tools/Components/SafeHTML/SafeHTML.js":
/*!****************************************************!*\
  !*** ../bpl-tools/Components/SafeHTML/SafeHTML.js ***!
  \****************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   SAFE_HTML_TAGS: () => (/* binding */ SAFE_HTML_TAGS),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__),
/* harmony export */   htmlToReact: () => (/* binding */ htmlToReact)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _utils_common__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../utils/common */ "../bpl-tools/utils/common.js");
/**
	* SafeHTML Component
	*
	* Renders an HTML string from another server (api.bplugins.com, api.wordpress.org, the template
	* server…) as React elements, without dangerouslySetInnerHTML or innerHTML.
	*
	* The string is parsed in an inert DOMParser document (nothing in it runs or loads), and only the
	* allowed elements are turned into React elements; text is rendered as text, so React escapes it.
	*  - Elements not in `tags` are unwrapped: their text stays, the element goes.
	*  - script, style, iframe, svg, form fields and the like are dropped together with their content.
	*  - Attributes: only class, href (http, https, mailto, tel or relative) and target="_blank", which
	*    gets rel="noopener noreferrer". Everything else (on*, style, src, id…) is dropped.
	*
	* @props html (required): The HTML string (String)
	* @props as (optional): 'span' - the wrapping element (String)
	* @props tags (optional): b, strong, i, em, span, a, br - the elements kept (Array)
	* @props …rest (optional): Passed to the wrapping element (className etc.)
	*
	* @example <SafeHTML html={feature.title} />
	* @example <SafeHTML as='p' className='desc' html={plugin.short_description} />
	*/



const SAFE_HTML_TAGS = ['b', 'strong', 'i', 'em', 'span', 'a', 'br'];

// Dropped with everything inside them, so their content doesn't show up as page text either
const DROP_TAGS = ['script', 'style', 'template', 'noscript', 'iframe', 'frame', 'frameset', 'object', 'embed', 'svg', 'math', 'title', 'head', 'textarea', 'select', 'option', 'button', 'input', 'form'];
const VOID_TAGS = ['br', 'hr', 'wbr'];
const toProps = (node, key) => {
  const props = {
    key
  };
  const className = node.getAttribute('class');
  if (className) {
    props.className = className;
  }
  if ('a' === node.tagName.toLowerCase()) {
    const href = (0,_utils_common__WEBPACK_IMPORTED_MODULE_1__.sanitizeURL)(node.getAttribute('href'));
    if (href) {
      props.href = href;
    }

    // A new tab must not get a handle on this page (window.opener)
    if ('_blank' === node.getAttribute('target')) {
      props.target = '_blank';
      props.rel = 'noopener noreferrer';
    }
  }
  return props;
};
const toReact = (node, tags, key) => {
  if (Node.TEXT_NODE === node.nodeType) {
    return node.nodeValue;
  }
  if (Node.ELEMENT_NODE !== node.nodeType) {
    return null; // Comments, processing instructions
  }
  const tag = node.tagName.toLowerCase();
  if (DROP_TAGS.includes(tag)) {
    return null;
  }
  const children = [...node.childNodes].map((child, i) => toReact(child, tags, i));
  if (!tags.includes(tag)) {
    return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(react__WEBPACK_IMPORTED_MODULE_0__.Fragment, {
      key
    }, ...children);
  }
  return VOID_TAGS.includes(tag) ? (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(tag, {
    key
  }) : (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(tag, toProps(node, key), ...children);
};

/**
 * The React elements for an HTML string, as SafeHTML renders them.
 */
const htmlToReact = (html, tags = SAFE_HTML_TAGS) => {
  const input = String(html !== null && html !== void 0 ? html : '');
  if (!input || 'undefined' === typeof DOMParser) {
    return input;
  }
  const doc = new DOMParser().parseFromString(input, 'text/html');
  return [...doc.body.childNodes].map((child, i) => toReact(child, tags, i));
};
const SafeHTML = ({
  html,
  as: Tag = 'span',
  tags = SAFE_HTML_TAGS,
  ...props
}) => {
  const content = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => htmlToReact(html, tags), [html, tags]);
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(Tag, {
    ...props
  }, content);
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (SafeHTML);

/***/ }),

/***/ "../bpl-tools/TemplateLibrary/Components/Portal.js":
/*!*********************************************************!*\
  !*** ../bpl-tools/TemplateLibrary/Components/Portal.js ***!
  \*********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react_dom__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react-dom */ "react-dom");
/* harmony import */ var react_dom__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react_dom__WEBPACK_IMPORTED_MODULE_1__);


const Portal = ({
  children,
  show
}) => {
  const [container, setContainer] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    if (!show) {
      // Clean up when modal closes
      const el = document.getElementById('bpl-template-library-portal');
      if (el && document.body.contains(el)) {
        document.body.removeChild(el);
      }
      setContainer(null);
      return;
    }

    // Create container only once when show is true
    let el = document.getElementById('bpl-template-library-portal');
    if (!el) {
      el = document.createElement('div');
      el.id = 'bpl-template-library-portal';
      document.body.appendChild(el);
    }
    setContainer(el);

    // Cleanup function
    return () => {
      // Don't remove on unmount if still showing
      if (!show) return;
    };
  }, [show]);
  if (!container) {
    return null;
  }
  return (0,react_dom__WEBPACK_IMPORTED_MODULE_1__.createPortal)(children, container);
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (Portal);

/***/ }),

/***/ "../bpl-tools/TemplateLibrary/hooks/useAccessCounts.js":
/*!*************************************************************!*\
  !*** ../bpl-tools/TemplateLibrary/hooks/useAccessCounts.js ***!
  \*************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);


// Accurate Free/Pro counts per category, computed server-side from the full
// catalog. Fetched once the modal is open, per type; the server caches it
// so repeat opens are instant.
//
// Shape: { all, free, pro, categories: { <cat>: { total, free, pro } } }
const useAccessCounts = (nonce, type, enabled, ajaxAction) => {
  const [counts, setCounts] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    if (!enabled || !nonce) {
      return undefined;
    }
    let cancelled = false;
    setCounts(null);
    wp.ajax.post(ajaxAction, {
      _wpnonce: nonce,
      type
    }).done(res => {
      if (!cancelled) setCounts(res);
    })
    // eslint-disable-next-line no-console
    .fail(err => console.error(err));
    return () => {
      cancelled = true;
    };
  }, [nonce, type, enabled, ajaxAction]);
  return counts;
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (useAccessCounts);

/***/ }),

/***/ "../bpl-tools/TemplateLibrary/hooks/useFavoriteTemplates.js":
/*!******************************************************************!*\
  !*** ../bpl-tools/TemplateLibrary/hooks/useFavoriteTemplates.js ***!
  \******************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);


/**
 * Resolves the full template objects for the favorited IDs.
 *
 * The catalog endpoint has no by-ID lookup, so each type is fetched once (up
 * to 100 items) and matched against the favorite IDs. Results are cached, so:
 *	- un-favoriting drops an item instantly (client-side filter, no request)
 *	- re-favoriting a previously seen item is free (cache hit)
 *	- a request only fires when a favorite ID hasn't been fetched yet
 *
 * Each item is tagged with `__type` so mixed patterns/pages render correctly.
 */
const useFavoriteTemplates = (nonce, ajaxAction, favorites, enabled) => {
  const [cache, setCache] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)([]);
  const [isLoading, setIsLoading] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    if (!enabled || !nonce) return undefined;
    const have = new Set(cache.map(i => `${i.__type}-${i.ID}`));
    const missing = ['patterns', 'pages'].some(t => (favorites[t] || []).some(id => !have.has(`${t}-${id}`)));
    if (!missing) return undefined;
    const types = ['patterns', 'pages'].filter(t => favorites[t]?.length);
    let cancelled = false;
    setIsLoading(true);
    Promise.all(types.map(t => new Promise(resolve => {
      wp.ajax.post(ajaxAction, {
        _wpnonce: nonce,
        type: t,
        category: 'all',
        pageNumber: 1,
        perPage: 100,
        search: ''
      }).done(res => resolve((res?.patterns || []).map(item => ({
        ...item,
        __type: t
      })))).fail(() => resolve([]));
    }))).then(lists => {
      if (cancelled) return;
      setCache(prev => {
        const seen = new Set(prev.map(i => `${i.__type}-${i.ID}`));
        const merged = [...prev];
        lists.flat().forEach(i => {
          const key = `${i.__type}-${i.ID}`;
          if (!seen.has(key)) {
            seen.add(key);
            merged.push(i);
          }
        });
        return merged;
      });
      setIsLoading(false);
    });
    return () => {
      cancelled = true;
    };
  }, [enabled, nonce, favorites]);

  // Expose only the currently-favorited items (drops unfavorited ones instantly)
  const favTemplates = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => cache.filter(i => (favorites[i.__type] || []).includes(i.ID)), [cache, favorites]);
  return {
    favTemplates,
    isLoading
  };
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (useFavoriteTemplates);

/***/ }),

/***/ "../bpl-tools/TemplateLibrary/hooks/useFavorites.js":
/*!**********************************************************!*\
  !*** ../bpl-tools/TemplateLibrary/hooks/useFavorites.js ***!
  \**********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);


/**
 * Favorite template IDs, persisted in the `{prefix}FavoritesTemplates` option
 * via the `{prefix}_template_favorites` AJAX endpoint.
 *
 * Shape: { patterns: [...ids], pages: [...ids] }
 */
const useFavorites = (nonce, prefix, enabled) => {
  const [favorites, setFavorites] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)({
    patterns: [],
    pages: []
  });
  const [loaded, setLoaded] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const ajaxAction = `${prefix}_template_favorites`;
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    if (!enabled || !nonce || !prefix || loaded) return;
    wp.ajax.post(ajaxAction, {
      _wpnonce: nonce,
      prefix
    }).done(res => {
      setFavorites({
        patterns: res?.patterns || [],
        pages: res?.pages || []
      });
      setLoaded(true);
    })
    // eslint-disable-next-line no-console
    .fail(err => console.error(err));
  }, [enabled, nonce, prefix]);
  const toggleFavorite = (type, id) => {
    const list = favorites[type] || [];
    const next = {
      ...favorites,
      [type]: list.includes(id) ? list.filter(x => x !== id) : [...list, id]
    };
    setFavorites(next);
    wp.ajax.post(ajaxAction, {
      _wpnonce: nonce,
      prefix,
      favorites: JSON.stringify(next)
    })
    // eslint-disable-next-line no-console
    .fail(err => console.error(err));
  };
  return {
    favorites,
    toggleFavorite
  };
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (useFavorites);

/***/ }),

/***/ "../bpl-tools/TemplateLibrary/hooks/useTemplates.js":
/*!**********************************************************!*\
  !*** ../bpl-tools/TemplateLibrary/hooks/useTemplates.js ***!
  \**********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _hooks__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../hooks */ "../bpl-tools/hooks/useWPAjax.js");



/**
 * Templates for the current tab, category, page and search.
 *
 * Nothing is fetched until `enabled` is true (the modal is open): every fetch
 * is a catalog request on the pattern library, and the library counts those
 * as someone browsing templates.
 */
const useTemplates = (nonce, type = 'patterns', category = 'all', pageNumber = 1, search = '', ajaxAction, perPage = 9, enabled = true) => {
  const src = search.split(' ').join(',');
  const {
    data = null,
    saveData,
    isLoading
  } = (0,_hooks__WEBPACK_IMPORTED_MODULE_1__["default"])(ajaxAction, {
    _wpnonce: nonce,
    type,
    category,
    pageNumber,
    search: src,
    perPage
  }, false);
  const [templates, setTemplates] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)([]);
  const [totalCount, setTotalCount] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(0);

  // Fetch when the modal opens and whenever a filter changes while it is
  // open ('favorites' is a client-side tab).
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    if (enabled && nonce && type && 'favorites' !== type && category !== undefined && pageNumber) {
      saveData({
        type,
        category,
        pageNumber,
        search: src,
        perPage
      });
    }
  }, [enabled, type, category, pageNumber, search, nonce, perPage]);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    if (data) {
      setTemplates(data?.patterns || []);
      setTotalCount(parseInt(data?.count) || 0);
    }
  }, [data]);
  return {
    templates,
    totalCount,
    refetchTemplates: saveData,
    isLoading
  };
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (useTemplates);

/***/ }),

/***/ "../bpl-tools/TemplateLibrary/hooks/useTemplatesMain.js":
/*!**************************************************************!*\
  !*** ../bpl-tools/TemplateLibrary/hooks/useTemplatesMain.js ***!
  \**************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _hooks__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../hooks */ "../bpl-tools/hooks/useWPAjax.js");



/**
 * The library's categories for the current tab.
 *
 * Nothing is fetched until `enabled` is true (the modal is open and, where the plugin asks for
 * consent, the library is connected): every fetch is a request to the pattern library.
 */
const useTemplatesMain = (nonce, type, ajaxAction, enabled = true) => {
  const {
    data = null,
    saveData,
    isLoading
  } = (0,_hooks__WEBPACK_IMPORTED_MODULE_1__["default"])(ajaxAction, {
    _wpnonce: nonce
  }, false);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    if (enabled && nonce && 'favorites' !== type) {
      saveData({
        type
      });
    }
  }, [enabled, nonce, type]);
  const [main, setMain] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)([]);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    if (data) {
      setMain(data);
    }
  }, [data]);
  return {
    main,
    isLoading
  };
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (useTemplatesMain);

/***/ }),

/***/ "../bpl-tools/TemplateLibrary/style.scss":
/*!***********************************************!*\
  !*** ../bpl-tools/TemplateLibrary/style.scss ***!
  \***********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ }),

/***/ "../bpl-tools/hooks/useWPAjax.js":
/*!***************************************!*\
  !*** ../bpl-tools/hooks/useWPAjax.js ***!
  \***************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);

const useWPAjax = (action, params = {}, set = true) => {
  const [isLoading, setIsLoading] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const [isError, setIsError] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const [error, setError] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  const [data, setData] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  if (!wp.ajax) {
    // eslint-disable-next-line no-console
    console.error('Please use wp-util as a dependency');
    return;
  }
  const sendRequest = (payload = {}) => {
    setIsLoading(true);
    setIsError(false);
    setError(null);
    wp.ajax.post(action, {
      ...params,
      ...payload
    }).done(res => {
      setIsLoading(false);
      setData(res);
    }).fail(error => {
      setIsLoading(false);
      setIsError(true);
      setError(error);
    });
  };
  const request = (payload = {}) => {
    sendRequest(payload);
  };
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    if (set) {
      sendRequest(params);
    }
  }, []);
  return {
    data,
    saveData: request,
    refetch: request,
    isLoading,
    isError,
    error
  };
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (useWPAjax);

/***/ }),

/***/ "../bpl-tools/utils/common.js":
/*!************************************!*\
  !*** ../bpl-tools/utils/common.js ***!
  \************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   SVGSanitizer: () => (/* binding */ SVGSanitizer),
/* harmony export */   escapeHTML: () => (/* binding */ escapeHTML),
/* harmony export */   isExist: () => (/* binding */ isExist),
/* harmony export */   sanitizeCSSValue: () => (/* binding */ sanitizeCSSValue),
/* harmony export */   sanitizeHTML: () => (/* binding */ sanitizeHTML),
/* harmony export */   sanitizeInput: () => (/* binding */ sanitizeInput),
/* harmony export */   sanitizeSVG: () => (/* binding */ sanitizeSVG),
/* harmony export */   sanitizeURL: () => (/* binding */ sanitizeURL),
/* harmony export */   svgSanitizer: () => (/* binding */ svgSanitizer)
/* harmony export */ });
const isExist = value => {
  if (value === undefined || value === null || value === '') {
    return false;
  }
  if (Array.isArray(value) && value.length === 0) {
    return false;
  }
  if (typeof value === 'object' && Object.keys(value).length === 0) {
    return false;
  }
  if (typeof value === 'string' && value.trim() === '') {
    return false;
  }
  if (typeof value === 'number' && value === 0) {
    return false;
  }
  return true;
};
const escapeHTML = (input = '') => {
  if (!input) {
    return '';
  }

  // Regular expression to match all HTML tags and their attributes
  return input?.replace(/<([a-z][a-z0-9]*)\b([^>]*)>/gi, (match, tagName, attrs) => {
    // List of allowed tags and their attributes
    const allowedTags = ['b', 'strong', 'i', 'em', 'span', 'a', 'br'];
    const allowedAttrs = ['style', 'href', 'target', 'rel', 'class'];

    // If the tag is allowed, keep it, but sanitize its attributes
    if (allowedTags.includes(tagName.toLowerCase())) {
      // Process the tag's attributes
      const sanitizedAttrs = attrs.replace(/([a-z0-9-]+)=["'][^"']*["']/gi, (attrMatch, attrName) => {
        // Only keep allowed attributes
        if (allowedAttrs.includes(attrName.toLowerCase())) {
          return attrMatch; // Keep allowed attributes as they are
        }
        return ''; // Remove any other attributes
      });
      return `<${tagName}${sanitizedAttrs}>`;
    }
    return match?.replace(/</g, '&lt;').replace(/>/g, '&gt;');
  });
};

/**
 * Returns a URL that is safe for href, src or CSS url(), or null.
 * Absolute URLs must use an allowed protocol; relative URLs (#section, ?query, /path, page.html) are kept as written.
 */
const sanitizeURL = (inputUrl, allowedProtocols = ['http:', 'https:', 'mailto:', 'tel:']) => {
  if (typeof inputUrl !== 'string') {
    return null;
  }

  // Browsers ignore tabs/newlines inside URLs (java\nscript:), so drop control characters before checking
  // eslint-disable-next-line no-control-regex
  const value = inputUrl.replace(/[\u0000-\u001F\u007F]/g, '').trim();
  if (!value) {
    return null;
  }
  try {
    // Absolute URL (https://…, javascript:…, mailto:…)
    const url = new URL(value);
    return allowedProtocols.includes(url.protocol) ? url.toString() : null;
  } catch (err) {
    // No scheme, so it resolves against the current page and can't be javascript:, data:, etc.
    return value;
  }
};

/**
 * Returns a value that stays one CSS value: it can't end its declaration (;), its rule ({ }) or the
 * <style> element it is printed in (< >), can't hide characters behind CSS escapes (\) or comment
 * out what follows, and can't make the browser load anything. Control characters become spaces;
 * numbers are kept; a value that would load a resource, and anything that is not a string, becomes ''.
 * Images go through safeCSSUrl() in getCSS.js instead.
 */
const sanitizeCSSValue = value => {
  if ('number' === typeof value) {
    return Number.isFinite(value) ? String(value) : '';
  }
  if ('string' !== typeof value) {
    return '';
  }
  const clean = value
  // eslint-disable-next-line no-control-regex
  .replace(/[\u0000-\u001F\u007F]+/g, ' ').replace(/\/\*|\*\//g, '').replace(/[{}<>;\\]/g, '').trim();
  return /(?:url|image|image-set|cross-fade|element|expression|paint)\s*\(|@import|javascript:/i.test(clean) ? '' : clean;
};

/**
 * Keeps only simple inline markup, for HTML rendered with dangerouslySetInnerHTML.
 *
 * Allowed: b, strong, i, em, span, a and br, with class, target, rel, href (http, https, mailto, tel
 * or relative) and, unless `style: false`, style. Any other element is removed together with its
 * content, and any other attribute (onerror, onclick, src…) is dropped. Links that open a new tab
 * get rel="noopener noreferrer".
 *
 * The input is parsed in an inert DOMParser document, so nothing in it runs or loads while it is
 * cleaned.
 *
 * HTML from another server (api.bplugins.com, api.wordpress.org, the template server) must not go
 * into dangerouslySetInnerHTML at all, even cleaned: render it with <SafeHTML> (Components/SafeHTML),
 * which builds React elements instead.
 */
const sanitizeHTML = (input, {
  style = true
} = {}) => {
  const parser = new DOMParser();
  const doc = parser.parseFromString(String(input !== null && input !== void 0 ? input : ''), 'text/html');
  const allowedTags = ['b', 'strong', 'i', 'em', 'span', 'a', 'br'];
  const allowedAttrs = ['href', 'target', 'rel', 'class', ...(style ? ['style'] : [])];
  doc.body.querySelectorAll('*').forEach(node => {
    // Remove disallowed tags
    if (!allowedTags.includes(node.tagName.toLowerCase())) {
      node.remove();
      return;
    }

    // Loop through attributes and sanitize
    [...node.attributes].forEach(attr => {
      if (!allowedAttrs.includes(attr.name)) {
        node.removeAttribute(attr.name);
        return;
      }
      if (attr.name === 'href') {
        const sanitizeHref = sanitizeURL(attr.value);
        if (sanitizeHref) {
          node.setAttribute('href', sanitizeHref);
        } else {
          node.removeAttribute('href');
        }
      }
    });

    // A new tab must not get a handle on this page (window.opener)
    if ('_blank' === node.getAttribute('target')) {
      const rel = new Set((node.getAttribute('rel') || '').split(/\s+/).filter(Boolean));
      rel.add('noopener');
      rel.add('noreferrer');
      node.setAttribute('rel', [...rel].join(' '));
    }
  });
  return doc.body.innerHTML;
};
const sanitizeInput = input => {
  return input.replace(/[<>]/g, '').replace(/javascript:/gi, '').replace(/on\w+=/gi, '').trim();
};

//-------- Sanitize SVG ----------//
class SVGSanitizer {
  constructor(options = {}) {
    this.defaultOptions = {
      allowedTags: ['svg', 'g', 'path', 'rect', 'circle', 'ellipse', 'line', 'polyline', 'polygon', 'text', 'tspan', 'defs', 'clipPath', 'mask', 'linearGradient', 'radialGradient', 'stop', 'style', 'title', 'desc'],
      allowedAttributes: [
      // Core
      'id', 'class', 'style', 'transform', 'xmlns', 'xmlns:xlink', 'version', 'baseProfile', 'xml:space',
      // Geometry
      'd', 'x', 'y', 'width', 'height', 'cx', 'cy', 'r', 'rx', 'ry', 'points', 'x1', 'y1', 'x2', 'y2', 'viewBox', 'preserveAspectRatio', 'overflow',
      // Paint
      'fill', 'fill-opacity', 'fill-rule', 'stroke', 'stroke-width', 'stroke-linecap', 'stroke-linejoin', 'stroke-opacity', 'stroke-dasharray', 'stroke-dashoffset', 'stroke-miterlimit', 'opacity', 'color', 'paint-order', 'vector-effect', 'shape-rendering', 'display', 'visibility',
      // Clipping and masking
      'clip-path', 'clip-rule', 'clipPathUnits', 'mask', 'maskUnits', 'maskContentUnits',
      // Gradients
      'offset', 'stop-color', 'stop-opacity', 'gradientUnits', 'gradientTransform', 'spreadMethod', 'fx', 'fy', 'fr',
      // Text
      'dx', 'dy', 'text-anchor', 'dominant-baseline', 'alignment-baseline', 'font-family', 'font-size', 'font-style', 'font-weight', 'letter-spacing', 'word-spacing', 'textLength', 'lengthAdjust',
      // Accessibility
      'role', 'focusable', 'aria-hidden', 'aria-label', 'aria-labelledby', 'aria-describedby'],
      allowedProtocols: ['http', 'https', 'data'],
      removeScripts: true,
      removeEvents: true,
      removeExternalResources: true,
      sanitizeStyle: true
    };
    this.options = {
      ...this.defaultOptions,
      ...options
    };

    // The markup is parsed as XML, which is case sensitive, but the markup this
    // output is injected into (innerHTML) is not. Names are therefore matched
    // lower-cased, so `onLoad` is caught the same way `onload` is - it would
    // otherwise survive here and turn back into a live handler in the page.
    this.allowedTagSet = new Set(this.options.allowedTags.map(tag => tag.toLowerCase()));
    this.allowedAttributeSet = new Set(this.options.allowedAttributes.map(attr => attr.toLowerCase()));
  }
  sanitize(svgString) {
    if ('string' !== typeof svgString || '' === svgString.trim()) {
      return '';
    }
    const doc = new DOMParser().parseFromString(svgString, 'image/svg+xml');
    const root = doc.documentElement;

    // Malformed markup does not throw: the parser hands back a <parsererror>
    // tree, which would otherwise be serialised straight into the page.
    if (!root || 'svg' !== root.localName.toLowerCase() || doc.getElementsByTagName('parsererror').length) {
      return '';
    }
    this.removeScripts(doc);
    this.sanitizeElements(doc);
    return new XMLSerializer().serializeToString(doc.documentElement);
  }

  // Sanitize from a File object / URL
  async sanitizeFile(file) {
    const response = await fetch(file);
    const svgText = await response.text();
    return this.sanitize(`${svgText}`);
  }
  removeScripts(doc) {
    if (!this.options.removeScripts) {
      return;
    }
    Array.from(doc.querySelectorAll('*')).forEach(element => {
      if (element.localName.toLowerCase().includes('script')) {
        element.remove();
      }
    });
  }
  sanitizeElements(doc) {
    Array.from(doc.querySelectorAll('*')).forEach(element => {
      const tagName = element.localName.toLowerCase();
      if (!this.allowedTagSet.has(tagName)) {
        element.remove();
        return;
      }

      // A <style> element's CSS is never seen by sanitizeAttributes().
      if ('style' === tagName && this.options.sanitizeStyle) {
        element.textContent = this.sanitizeCss(element.textContent);
      }
      this.sanitizeAttributes(element);
    });
  }
  sanitizeAttributes(element) {
    Array.from(element.attributes).forEach(attr => {
      // The case-preserved name: removeAttribute() is case sensitive on an XML
      // document, so removing by a lower-cased name silently does nothing.
      const name = attr.name;
      const lowerName = name.toLowerCase();
      const value = attr.value;
      if (this.options.removeEvents && lowerName.startsWith('on')) {
        element.removeAttribute(name);
        return;
      }
      if (this.options.removeExternalResources && ('href' === lowerName || lowerName.endsWith(':href')) && !this.isAllowedUrl(value)) {
        element.removeAttribute(name);
        return;
      }
      const baseName = lowerName.replace('xlink:', '');
      if (!this.allowedAttributeSet.has(lowerName) && !this.allowedAttributeSet.has(baseName)) {
        element.removeAttribute(name);
        return;
      }

      // url() may only reference a fragment of this same document; anything
      // else - fill, clip-path, mask, style - is an external reference.
      if (this.options.removeExternalResources && this.hasExternalUrl(value)) {
        element.removeAttribute(name);
        return;
      }
      if ('style' === lowerName && this.options.sanitizeStyle) {
        element.setAttribute(name, this.sanitizeCss(value));
      }
    });
  }
  hasExternalUrl(value) {
    if ('string' !== typeof value || !/url\s*\(/i.test(value)) {
      return false;
    }
    return Array.from(value.matchAll(/url\s*\(\s*['"]?([^'")]*)/gi)).some(([, target]) => !target.trim().startsWith('#'));
  }
  isAllowedUrl(url) {
    const value = String(url || '').trim();
    if (value.startsWith('#')) {
      return true;
    }
    if (/^data:/i.test(value)) {
      // Inline images only - never data:text/html and friends.
      return this.options.allowedProtocols.includes('data') && /^data:image\/(png|jpe?g|gif|webp);base64,/i.test(value);
    }
    try {
      return this.options.allowedProtocols.includes(new URL(value).protocol.replace(':', ''));
    } catch {
      return false;
    }
  }
  sanitizeCss(css) {
    return String(css || '').replace(/expression\s*\(/gi, '').replace(/javascript:/gi, '').replace(/behavior\s*:/gi, '').replace(/binding\s*:/gi, '').replace(/@import[^;]*;?/gi, '').replace(/url\s*\(\s*(['"]?)(?!#)[^)]*\)/gi, 'none');
  }
}

// Shared instance: rebuilding the allow lists on every render is wasted work,
// and a render sink can run this hundreds of times on one page. Memoise the
// result at the call site (useMemo on the raw markup) rather than re-sanitizing.
const svgSanitizer = new SVGSanitizer();
const sanitizeSVG = svg => svgSanitizer.sanitize(svg);

/***/ }),

/***/ "../bpl-tools/utils/data.js":
/*!**********************************!*\
  !*** ../bpl-tools/utils/data.js ***!
  \**********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   contentColor: () => (/* binding */ contentColor),
/* harmony export */   deskBreakpoint: () => (/* binding */ deskBreakpoint),
/* harmony export */   gradient: () => (/* binding */ gradient),
/* harmony export */   mobileBreakpoint: () => (/* binding */ mobileBreakpoint),
/* harmony export */   primaryColor: () => (/* binding */ primaryColor),
/* harmony export */   primaryColor100: () => (/* binding */ primaryColor100),
/* harmony export */   primaryColor1000: () => (/* binding */ primaryColor1000),
/* harmony export */   primaryColor200: () => (/* binding */ primaryColor200),
/* harmony export */   primaryColor300: () => (/* binding */ primaryColor300),
/* harmony export */   primaryColor400: () => (/* binding */ primaryColor400),
/* harmony export */   primaryColor500: () => (/* binding */ primaryColor500),
/* harmony export */   primaryColor600: () => (/* binding */ primaryColor600),
/* harmony export */   primaryColor700: () => (/* binding */ primaryColor700),
/* harmony export */   primaryColor800: () => (/* binding */ primaryColor800),
/* harmony export */   primaryColor900: () => (/* binding */ primaryColor900),
/* harmony export */   secondaryColor: () => (/* binding */ secondaryColor),
/* harmony export */   tabBreakpoint: () => (/* binding */ tabBreakpoint),
/* harmony export */   titleColor: () => (/* binding */ titleColor)
/* harmony export */ });
const deskBreakpoint = '@media only screen and (min-width: 1025px)';
const tabBreakpoint = '@media only screen and (max-width: 1024px)';
const mobileBreakpoint = '@media only screen and (max-width: 640px)';
const primaryColor = '#146EF5';
const primaryColor100 = '#e7f0fe';
const primaryColor200 = '#b6d2fc';
const primaryColor300 = '#85b4fa';
const primaryColor400 = '#5495f8';
const primaryColor500 = '#2377f6';
const primaryColor600 = '#095edc';
const primaryColor700 = '#0749ab';
const primaryColor800 = '#05347a';
const primaryColor900 = '#031f49';
const primaryColor1000 = '#010a18';
const secondaryColor = '#FF7A00';
const titleColor = '#070127';
const contentColor = '#485781';
const gradient = 'linear-gradient(135deg, #0040E3, #18D4FD)';

/***/ }),

/***/ "../bpl-tools/utils/functions.js":
/*!***************************************!*\
  !*** ../bpl-tools/utils/functions.js ***!
  \***************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   MimeTypeChecker: () => (/* binding */ MimeTypeChecker),
/* harmony export */   debounce: () => (/* binding */ debounce),
/* harmony export */   getBoxValue: () => (/* binding */ getBoxValue),
/* harmony export */   getImageSizes: () => (/* binding */ getImageSizes),
/* harmony export */   getRandomColor: () => (/* binding */ getRandomColor),
/* harmony export */   randomNumber: () => (/* binding */ randomNumber),
/* harmony export */   tabController: () => (/* binding */ tabController),
/* harmony export */   updateAttributes: () => (/* binding */ updateAttributes),
/* harmony export */   updateData: () => (/* binding */ updateData)
/* harmony export */ });
/* harmony import */ var immer__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! immer */ "./node_modules/immer/dist/immer.mjs");

const getBoxValue = object => Object.values(object).join(' ');
const getImageSizes = (image, imageSizes) => {
  if (!image) return [];
  let options = [];
  const sizes = image.media_details.sizes;
  for (const key in sizes) {
    const imageSize = imageSizes.find(s => s.slug === key);
    if (imageSize) {
      options.push({
        label: imageSize.name,
        value: sizes[key].source_url
      });
    }
  }
  return options;
};
const tabController = () => {
  setTimeout(() => {
    const panelBodies = document.querySelectorAll('.bPlPanelBody:not(.itemPanelBody) > h2 > button');
    panelBodies.forEach(item => {
      item.addEventListener('click', clickEveryItem);
    });
    function clickEveryItem() {
      this.removeEventListener('click', clickEveryItem);
      panelBodies.forEach(item => {
        if (item.getAttribute('aria-expanded') === 'true' && !item.isEqualNode(this)) {
          item.click();
        }
      });
      setTimeout(() => {
        this.addEventListener('click', clickEveryItem);
      }, 500);
    }
  }, 500);
};
const updateData = (attr, value, ...props) => {
  if (props.length === 0) {
    return value;
  }
  const [currentProp, ...remainingProps] = props;
  if (remainingProps.length === 0) {
    return (0,immer__WEBPACK_IMPORTED_MODULE_0__.produce)(attr, draft => {
      if (Array.isArray(draft[currentProp]) && (draft === null || draft === undefined)) {
        draft = {};
      }
      draft[currentProp] = value;
    });
  }
  return (0,immer__WEBPACK_IMPORTED_MODULE_0__.produce)(attr, draft => {
    if (draft === null || draft === undefined) {
      draft = {};
    }
    if (!Object.prototype.hasOwnProperty.call(draft, currentProp)) {
      draft[currentProp] = {};
    }
    draft[currentProp] = updateData(draft[currentProp], value, ...remainingProps);
  });
};
const updateAttributes = (attributes, setAttributes) => {
  return (object, val, ...props) => {
    setAttributes({
      [object]: updateData(attributes[object], val, ...props)
    });
  };
};
const debounce = (fn, delay) => {
  let timeoutId;
  return (...args) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => {
      fn(...args);
    }, delay);
  };
};
const getRandomColor = () => {
  return '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');
};
const randomNumber = number => parseInt(Math.random() * number);
class MimeTypeChecker {
  // Common MIME types mapping

  static get mimeTypes() {
    return {
      // Images
      'jpg': 'image/jpeg',
      'jpeg': 'image/jpeg',
      'png': 'image/png',
      'gif': 'image/gif',
      'webp': 'image/webp',
      'svg': 'image/svg+xml',
      'bmp': 'image/bmp',
      'ico': 'image/x-icon',
      // Documents
      'pdf': 'application/pdf',
      'doc': 'application/msword',
      'docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'xls': 'application/vnd.ms-excel',
      'xlsx': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      'ppt': 'application/vnd.ms-powerpoint',
      'pptx': 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
      'txt': 'text/plain',
      'csv': 'text/csv',
      // Audio/Video
      'mp3': 'audio/mpeg',
      'wav': 'audio/wav',
      'ogg': 'audio/ogg',
      'mp4': 'video/mp4',
      'webm': 'video/webm',
      'avi': 'video/x-msvideo',
      'mov': 'video/quicktime',
      // Archives
      'zip': 'application/zip',
      'rar': 'application/x-rar-compressed',
      'tar': 'application/x-tar',
      'gz': 'application/gzip',
      // Code
      'js': 'application/javascript',
      'css': 'text/css',
      'html': 'text/html',
      'json': 'application/json',
      'xml': 'application/xml'
    };
  }

  // Check if a file has a valid MIME type (now handles both string and array)
  static isValidMimeType(file, allowedTypes = []) {
    if (!file) return false;
    const fileType = this.getMimeTypeFromFile(file);
    if (!fileType) return false;

    // Convert single string to array for consistent processing
    const typesArray = Array.isArray(allowedTypes) ? allowedTypes : [allowedTypes];
    if (typesArray.length === 0) return true;
    return typesArray.some(allowedType => {
      if (allowedType.includes('*')) {
        // Handle wildcard types like 'image/*'
        const baseType = allowedType.split('/*')[0];
        return fileType.startsWith(baseType);
      }
      return fileType === allowedType;
    });
  }

  // Get MIME type from file extension
  static getMimeTypeFromExtension(filename) {
    if (!filename) return null;
    const extension = filename.split('.').pop().toLowerCase();
    return this.mimeTypes[extension] || null;
  }

  // Get MIME type from File object
  static getMimeTypeFromFile(file) {
    if (file instanceof File || file instanceof Blob) {
      return file.type || this.getMimeTypeFromExtension(file.name);
    }
    return this.getMimeTypeFromExtension(file);
  }

  // Check if file is an image
  static isImage(file) {
    const mimeType = this.getMimeTypeFromFile(file);
    return mimeType ? mimeType.startsWith('image/') : false;
  }

  // Check if file is a video
  static isVideo(file) {
    const mimeType = this.getMimeTypeFromFile(file);
    return mimeType ? mimeType.startsWith('video/') : false;
  }

  // Check if file is an audio file
  static isAudio(file) {
    const mimeType = this.getMimeTypeFromFile(file);
    return mimeType ? mimeType.startsWith('audio/') : false;
  }

  // Check if file is a document
  static isDocument(file) {
    const mimeType = this.getMimeTypeFromFile(file);
    return mimeType ? mimeType.startsWith('application/') || mimeType.startsWith('text/') || mimeType.includes('word') || mimeType.includes('excel') || mimeType.includes('powerpoint') || mimeType.includes('pdf') : false;
  }

  // Validate file against specific MIME types
  // Validate file against specific MIME types (updated to handle string/array)
  static validateFile(file, options = {}) {
    const {
      allowedTypes = [],
      maxSize = Infinity,
      minSize = 0
    } = options;
    const errors = [];

    // Convert allowedTypes to array if it's a string
    const typesArray = Array.isArray(allowedTypes) ? allowedTypes : [allowedTypes];

    // Check MIME type
    if (typesArray.length > 0 && !this.isValidMimeType(file, typesArray)) {
      const allowedTypesString = typesArray.join(', ');
      errors.push(`File type not allowed. Allowed types: ${allowedTypesString}`);
    }

    // Check file size (only if it's a File/Blob object)
    if (file instanceof File || file instanceof Blob) {
      if (file.size > maxSize) {
        errors.push(`File size too large. Maximum size: ${this.formatBytes(maxSize)}`);
      }
      if (file.size < minSize) {
        errors.push(`File size too small. Minimum size: ${this.formatBytes(minSize)}`);
      }
    }
    return {
      isValid: errors.length === 0,
      errors,
      mimeType: this.getMimeTypeFromFile(file),
      size: file instanceof File || file instanceof Blob ? file.size : null
    };
  }

  // Helper to format bytes
  static formatBytes(bytes, decimals = 2) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const dm = decimals < 0 ? 0 : decimals;
    const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
  }
  static addMimeType(extension, mimeType) {
    const types = this.mimeTypes;
    types[extension.toLowerCase()] = mimeType;
  }

  // Add an instance property that references the static methods
  static get helpers() {
    return {
      validateFile: this.validateFile.bind(this),
      isValidMimeType: this.isValidMimeType.bind(this),
      isImage: this.isImage.bind(this),
      isVideo: this.isVideo.bind(this),
      isAudio: this.isAudio.bind(this),
      isDocument: this.isDocument.bind(this),
      getMimeTypeFromFile: this.getMimeTypeFromFile.bind(this),
      getMimeTypeFromExtension: this.getMimeTypeFromExtension.bind(this),
      addMimeType: this.addMimeType.bind(this)
    };
  }
}

/***/ }),

/***/ "../bpl-tools/utils/icons.js":
/*!***********************************!*\
  !*** ../bpl-tools/utils/icons.js ***!
  \***********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   bookIcon: () => (/* binding */ bookIcon),
/* harmony export */   checkIcon: () => (/* binding */ checkIcon),
/* harmony export */   circleCheckIcon: () => (/* binding */ circleCheckIcon),
/* harmony export */   closeIcon: () => (/* binding */ closeIcon),
/* harmony export */   copyIcon: () => (/* binding */ copyIcon),
/* harmony export */   crownIcon: () => (/* binding */ crownIcon),
/* harmony export */   demoIcon: () => (/* binding */ demoIcon),
/* harmony export */   desktopIcon: () => (/* binding */ desktopIcon),
/* harmony export */   docsIcon: () => (/* binding */ docsIcon),
/* harmony export */   externalIcon: () => (/* binding */ externalIcon),
/* harmony export */   filterIcon: () => (/* binding */ filterIcon),
/* harmony export */   gearIcon: () => (/* binding */ gearIcon),
/* harmony export */   gripIcon: () => (/* binding */ gripIcon),
/* harmony export */   headsetIcon: () => (/* binding */ headsetIcon),
/* harmony export */   heartFillIcon: () => (/* binding */ heartFillIcon),
/* harmony export */   heartIcon: () => (/* binding */ heartIcon),
/* harmony export */   linkIcon: () => (/* binding */ linkIcon),
/* harmony export */   listIcon: () => (/* binding */ listIcon),
/* harmony export */   minusIcon: () => (/* binding */ minusIcon),
/* harmony export */   mobileIcon: () => (/* binding */ mobileIcon),
/* harmony export */   nextIcon: () => (/* binding */ nextIcon),
/* harmony export */   playIcon: () => (/* binding */ playIcon),
/* harmony export */   pluginIcon: () => (/* binding */ pluginIcon),
/* harmony export */   plusIcon: () => (/* binding */ plusIcon),
/* harmony export */   prevIcon: () => (/* binding */ prevIcon),
/* harmony export */   questionIcon: () => (/* binding */ questionIcon),
/* harmony export */   rightArrowIcon: () => (/* binding */ rightArrowIcon),
/* harmony export */   scrollIcon: () => (/* binding */ scrollIcon),
/* harmony export */   searchIcon: () => (/* binding */ searchIcon),
/* harmony export */   starIcon: () => (/* binding */ starIcon),
/* harmony export */   tabletIcon: () => (/* binding */ tabletIcon)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _data__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./data */ "../bpl-tools/utils/data.js");


const desktopIcon = (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
  xmlns: "https://www.w3.org/2000/svg",
  width: 15,
  height: 15,
  viewBox: "0 0 548.172 548.172"
}, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  fill: _data__WEBPACK_IMPORTED_MODULE_1__.primaryColor,
  d: "M534.75 49.965c-8.945-8.945-19.694-13.422-32.261-13.422H45.681c-12.562 0-23.313 4.477-32.264 13.422C4.471 58.913 0 69.663 0 82.226v310.633c0 12.566 4.471 23.315 13.417 32.265 8.951 8.945 19.702 13.414 32.264 13.414h155.318c0 7.231-1.524 14.661-4.57 22.269-3.044 7.614-6.09 14.273-9.136 19.981-3.042 5.715-4.565 9.897-4.565 12.56 0 4.948 1.807 9.24 5.424 12.847 3.615 3.621 7.898 5.435 12.847 5.435h146.179c4.949 0 9.233-1.813 12.848-5.435 3.62-3.606 5.427-7.898 5.427-12.847 0-2.468-1.526-6.611-4.571-12.415-3.046-5.801-6.092-12.566-9.134-20.267-3.046-7.71-4.569-15.085-4.569-22.128h155.318c12.56 0 23.309-4.469 32.254-13.414 8.949-8.949 13.422-19.698 13.422-32.265V82.226c.003-12.563-4.474-23.313-13.423-32.261zm-23.123 269.803c0 2.475-.903 4.613-2.711 6.424-1.81 1.804-3.952 2.707-6.427 2.707H45.681c-2.473 0-4.615-.903-6.423-2.707-1.807-1.817-2.712-3.949-2.712-6.424V82.226c0-2.475.902-4.615 2.712-6.423 1.809-1.805 3.951-2.712 6.423-2.712h456.815c2.471 0 4.617.904 6.42 2.712 1.808 1.809 2.711 3.949 2.711 6.423v237.542z"
}));
const tabletIcon = (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
  xmlns: "https://www.w3.org/2000/svg",
  width: 15,
  height: 15,
  viewBox: "0 0 512 512"
}, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  fill: _data__WEBPACK_IMPORTED_MODULE_1__.primaryColor,
  d: "M394.667 0H117.333C87.936 0 64 23.936 64 53.333v405.333C64 488.064 87.936 512 117.333 512h277.333C424.064 512 448 488.064 448 458.667V53.333C448 23.936 424.064 0 394.667 0zM256 480c-11.755 0-21.333-9.579-21.333-21.333s9.579-21.333 21.333-21.333 21.333 9.579 21.333 21.333S267.755 480 256 480zm149.333-64c0 5.888-4.779 10.667-10.667 10.667H117.333c-5.888 0-10.667-4.779-10.667-10.667V53.333c0-5.888 4.779-10.667 10.667-10.667h277.333c5.888 0 10.667 4.779 10.667 10.667V416z"
}));
const mobileIcon = (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
  xmlns: "https://www.w3.org/2000/svg",
  width: 15,
  height: 15,
  viewBox: "0 0 503.604 503.604"
}, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  fill: _data__WEBPACK_IMPORTED_MODULE_1__.primaryColor,
  d: "M337.324 0H167.192c-28.924 0-53.5 23.584-53.5 52.5v398.664c0 28.916 24.056 52.44 52.98 52.44l170.412-.184c28.92 0 52.58-23.528 52.58-52.448l.248-398.5C389.908 23.452 366.364 0 337.324 0zM227.68 31.476h49.36c4.336 0 7.868 3.52 7.868 7.868 0 4.348-3.532 7.868-7.868 7.868h-49.36a7.865 7.865 0 01-7.868-7.868 7.865 7.865 0 017.868-7.868zm-29.66 2.504c2.916-2.912 8.224-2.952 11.136 0a7.973 7.973 0 012.324 5.588c0 2.048-.864 4.088-2.324 5.548-1.452 1.46-3.504 2.32-5.548 2.32-2.084 0-4.088-.86-5.588-2.32-1.452-1.456-2.28-3.5-2.28-5.548-.004-2.088.828-4.132 2.28-5.588zm52.752 454.028c-12.984 0-23.544-10.568-23.544-23.548 0-12.984 10.56-23.548 23.544-23.548s23.544 10.564 23.544 23.548c0 12.98-10.564 23.548-23.544 23.548zm114.716-63.1H141.232V74.756h224.256v350.152z"
}));
const scrollIcon = (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
  xmlns: "https://www.w3.org/2000/svg",
  width: 14,
  height: 14,
  viewBox: "0 0 330 330"
}, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  d: "M100.606 229.393c-5.857-5.857-15.355-5.857-21.213 0-5.858 5.857-5.858 15.355 0 21.213l75 75A14.954 14.954 0 00165 330a14.95 14.95 0 0010.606-4.394l75-75c5.858-5.857 5.858-15.355 0-21.213-5.857-5.857-15.355-5.857-21.213 0L180 278.787V51.212l49.394 49.394A14.95 14.95 0 00240 105a14.95 14.95 0 0010.606-4.394c5.858-5.857 5.858-15.355 0-21.213l-75-75c-5.857-5.858-15.355-5.858-21.213 0l-75 75c-5.858 5.857-5.858 15.355 0 21.213 5.857 5.857 15.355 5.857 21.213 0L150 51.212v227.574l-49.394-49.393z"
}));
const gearIcon = (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  width: 16,
  height: 16,
  viewBox: "0 0 430.848 430.848"
}, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  d: "M286.244,249.537l10.992-45.639c0.035-0.143,0.071-0.285,0.109-0.428c2.909-10.867,11.469-19.426,22.339-22.338 l33.347-8.936c-5.472-6.525-13.678-10.682-22.839-10.682h-9.837c-2.511-7.895-5.7-15.59-9.515-22.957l6.96-6.959 c11.622-11.623,11.622-30.535,0-42.156L296.76,68.4c-5.631-5.629-13.117-8.73-21.079-8.73c-7.961,0-15.447,3.102-21.078,8.732 l-6.96,6.959c-7.369-3.814-15.064-7.004-22.956-9.516V56.01c0-16.436-13.372-29.807-29.808-29.807h-29.758 c-16.436,0-29.808,13.371-29.808,29.807v9.836c-7.893,2.512-15.588,5.701-22.957,9.516l-6.96-6.961 c-5.631-5.629-13.117-8.73-21.078-8.73c-7.961,0-15.447,3.102-21.079,8.732L42.2,89.443c-11.622,11.621-11.622,30.533,0,42.156 l6.959,6.959c-3.815,7.367-7.004,15.063-9.515,22.957h-9.837C13.372,161.516,0,174.887,0,191.324v29.758 c0,16.436,13.372,29.807,29.808,29.807h9.837c2.511,7.895,5.7,15.588,9.515,22.957l-6.96,6.959 c-11.623,11.623-11.623,30.533,0,42.158l21.041,21.039c5.632,5.631,13.118,8.732,21.079,8.732s15.447-3.102,21.077-8.732 l6.96-6.959c7.366,3.815,15.061,7.002,22.957,9.514v9.838c0,16.436,13.372,29.809,29.808,29.809h25.809 c-2.388-5.691-3.644-11.852-3.645-18.209c-0.002-12.572,4.892-24.391,13.781-33.279L286.244,249.537z M180,286.201 c-44.112,0-80-35.887-80-79.998c0-44.113,35.888-80.002,80-80.002s80,35.889,80,80.002C260,250.314,224.112,286.201,180,286.201z"
}), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  d: "M425.267,218.734l-0.319-0.32c-0.939-0.941-2.189-1.428-3.541-1.469c-1.326,0-2.598,0.525-3.536,1.465l-21.596,21.596 c-3.304,3.305-7.699,5.125-12.375,5.125c-4.676,0-9.072-1.82-12.379-5.129c-3.307-3.305-5.128-7.701-5.128-12.377 c0.001-4.676,1.821-9.072,5.126-12.377l21.596-21.596c0.939-0.939,1.465-2.213,1.464-3.539c-0.001-1.328-0.53-2.6-1.47-3.537 l-0.314-0.313c-3.605-3.605-8.399-5.592-13.499-5.592c-1.665,0-3.325,0.219-4.936,0.65l-44.348,11.885 c-6.568,1.76-11.741,6.932-13.498,13.496c-0.011,0.041-0.021,0.08-0.031,0.121l-11.817,49.063l-87.667,87.666 c-6.528,6.527-10.122,15.207-10.121,24.44c0.002,9.232,3.598,17.91,10.126,24.439l2.088,2.088 c6.528,6.529,15.209,10.125,24.443,10.125h0c9.231,0,17.909-3.594,24.437-10.121l87.667-87.666l49.061-11.816 c0.041-0.01,0.082-0.022,0.122-0.031c6.563-1.758,11.735-6.928,13.497-13.496l11.883-44.352 C431.959,230.598,430.066,223.535,425.267,218.734z M257.26,368.406c-1.888,1.889-4.399,2.93-7.071,2.93 c-2.671,0-5.183-1.041-7.072-2.932c-1.887-1.885-2.928-4.397-2.928-7.068c-0.001-2.672,1.041-5.185,2.931-7.072 c1.886-1.887,4.398-2.928,7.069-2.928c2.672,0,5.184,1.041,7.072,2.93c1.887,1.885,2.928,4.396,2.928,7.068 C260.189,364.006,259.148,366.518,257.26,368.406z M316.194,305.935L274.82,347.31c-1.416,1.416-3.3,2.197-5.303,2.197 c-2.003,0-3.887-0.781-5.303-2.197c-1.417-1.416-2.197-3.299-2.197-5.303s0.78-3.887,2.197-5.303l41.374-41.375 c1.417-1.418,3.3-2.197,5.303-2.197s3.887,0.779,5.303,2.197c1.417,1.416,2.197,3.299,2.197,5.303S317.611,304.519,316.194,305.935 z"
}));
const bookIcon = (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  width: 30,
  height: 30,
  viewBox: "0 0 448 512"
}, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  d: "M96 0C43 0 0 43 0 96V416c0 53 43 96 96 96H384h32c17.7 0 32-14.3 32-32s-14.3-32-32-32V384c17.7 0 32-14.3 32-32V32c0-17.7-14.3-32-32-32H384 96zm0 384H352v64H96c-17.7 0-32-14.3-32-32s14.3-32 32-32zm32-240c0-8.8 7.2-16 16-16H336c8.8 0 16 7.2 16 16s-7.2 16-16 16H144c-8.8 0-16-7.2-16-16zm16 48H336c8.8 0 16 7.2 16 16s-7.2 16-16 16H144c-8.8 0-16-7.2-16-16s7.2-16 16-16z"
}));
const headsetIcon = (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  width: 30,
  height: 30,
  viewBox: "0 0 512 512"
}, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  d: "M256 48C141.1 48 48 141.1 48 256v40c0 13.3-10.7 24-24 24s-24-10.7-24-24V256C0 114.6 114.6 0 256 0S512 114.6 512 256V400.1c0 48.6-39.4 88-88.1 88L313.6 488c-8.3 14.3-23.8 24-41.6 24H240c-26.5 0-48-21.5-48-48s21.5-48 48-48h32c17.8 0 33.3 9.7 41.6 24l110.4 .1c22.1 0 40-17.9 40-40V256c0-114.9-93.1-208-208-208zM144 208h16c17.7 0 32 14.3 32 32V352c0 17.7-14.3 32-32 32H144c-35.3 0-64-28.7-64-64V272c0-35.3 28.7-64 64-64zm224 0c35.3 0 64 28.7 64 64v48c0 35.3-28.7 64-64 64H352c-17.7 0-32-14.3-32-32V240c0-17.7 14.3-32 32-32h16z"
}));
const starIcon = (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  width: 30,
  height: 30,
  viewBox: "0 0 576 512"
}, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  d: "M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"
}));
const rightArrowIcon = (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  width: 30,
  height: 30,
  viewBox: "0 0 448 512"
}, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  d: "M438.6 278.6c12.5-12.5 12.5-32.8 0-45.3l-160-160c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L338.8 224 32 224c-17.7 0-32 14.3-32 32s14.3 32 32 32l306.7 0L233.4 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l160-160z"
}));
const copyIcon = (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  width: 18,
  height: 18,
  viewBox: "0 0 448 512"
}, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  d: "M384 336H192c-8.8 0-16-7.2-16-16V64c0-8.8 7.2-16 16-16l140.1 0L400 115.9V320c0 8.8-7.2 16-16 16zM192 384H384c35.3 0 64-28.7 64-64V115.9c0-12.7-5.1-24.9-14.1-33.9L366.1 14.1c-9-9-21.2-14.1-33.9-14.1H192c-35.3 0-64 28.7-64 64V320c0 35.3 28.7 64 64 64zM64 128c-35.3 0-64 28.7-64 64V448c0 35.3 28.7 64 64 64H256c35.3 0 64-28.7 64-64V416H272v32c0 8.8-7.2 16-16 16H64c-8.8 0-16-7.2-16-16V192c0-8.8 7.2-16 16-16H96V128H64z"
}));
const closeIcon = (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 -960 960 960"
}, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  d: "M480-424 284-228q-11 11-28 11t-28-11q-11-11-11-28t11-28l196-196-196-196q-11-11-11-28t11-28q11-11 28-11t28 11l196 196 196-196q11-11 28-11t28 11q11 11 11 28t-11 28L536-480l196 196q11 11 11 28t-11 28q-11 11-28 11t-28-11L480-424Z"
}));
const gripIcon = (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  fill: "currentColor",
  viewBox: "0 0 320 512",
  width: 16,
  height: 16
}, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  d: "M40 352l48 0c22.1 0 40 17.9 40 40l0 48c0 22.1-17.9 40-40 40l-48 0c-22.1 0-40-17.9-40-40l0-48c0-22.1 17.9-40 40-40zm192 0l48 0c22.1 0 40 17.9 40 40l0 48c0 22.1-17.9 40-40 40l-48 0c-22.1 0-40-17.9-40-40l0-48c0-22.1 17.9-40 40-40zM40 320c-22.1 0-40-17.9-40-40l0-48c0-22.1 17.9-40 40-40l48 0c22.1 0 40 17.9 40 40l0 48c0 22.1-17.9 40-40 40l-48 0zM232 192l48 0c22.1 0 40 17.9 40 40l0 48c0 22.1-17.9 40-40 40l-48 0c-22.1 0-40-17.9-40-40l0-48c0-22.1 17.9-40 40-40zM40 160c-22.1 0-40-17.9-40-40L0 72C0 49.9 17.9 32 40 32l48 0c22.1 0 40 17.9 40 40l0 48c0 22.1-17.9 40-40 40l-48 0zM232 32l48 0c22.1 0 40 17.9 40 40l0 48c0 22.1-17.9 40-40 40l-48 0c-22.1 0-40-17.9-40-40l0-48c0-22.1 17.9-40 40-40z"
}));
const listIcon = (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
  stroke: "currentColor",
  fill: "currentColor",
  strokeWidth: "0",
  viewBox: "0 0 512 512",
  height: "1em",
  width: "1em",
  xmlns: "http://www.w3.org/2000/svg"
}, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  d: "M80 368H16a16 16 0 0 0-16 16v64a16 16 0 0 0 16 16h64a16 16 0 0 0 16-16v-64a16 16 0 0 0-16-16zm0-320H16A16 16 0 0 0 0 64v64a16 16 0 0 0 16 16h64a16 16 0 0 0 16-16V64a16 16 0 0 0-16-16zm0 160H16a16 16 0 0 0-16 16v64a16 16 0 0 0 16 16h64a16 16 0 0 0 16-16v-64a16 16 0 0 0-16-16zm416 176H176a16 16 0 0 0-16 16v32a16 16 0 0 0 16 16h320a16 16 0 0 0 16-16v-32a16 16 0 0 0-16-16zm0-320H176a16 16 0 0 0-16 16v32a16 16 0 0 0 16 16h320a16 16 0 0 0 16-16V80a16 16 0 0 0-16-16zm0 160H176a16 16 0 0 0-16 16v32a16 16 0 0 0 16 16h320a16 16 0 0 0 16-16v-32a16 16 0 0 0-16-16z"
}));
const minusIcon = (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 640 640"
}, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  d: "M96 320C96 302.3 110.3 288 128 288L512 288C529.7 288 544 302.3 544 320C544 337.7 529.7 352 512 352L128 352C110.3 352 96 337.7 96 320z"
}));
const plusIcon = (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 640 640"
}, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  d: "M352 128C352 110.3 337.7 96 320 96C302.3 96 288 110.3 288 128L288 288L128 288C110.3 288 96 302.3 96 320C96 337.7 110.3 352 128 352L288 352L288 512C288 529.7 302.3 544 320 544C337.7 544 352 529.7 352 512L352 352L512 352C529.7 352 544 337.7 544 320C544 302.3 529.7 288 512 288L352 288L352 128z"
}));
const prevIcon = (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 320 512"
}, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  d: "M41.4 233.4c-12.5 12.5-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L109.3 256 246.6 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-160 160z"
}));
const nextIcon = (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 320 512"
}, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  d: "M278.6 233.4c12.5 12.5 12.5 32.8 0 45.3l-160 160c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L210.7 256 73.4 118.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l160 160z"
}));
const checkIcon = (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
  className: "check",
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 -960 960 960"
}, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  d: "m382-354 339-339q12-12 28-12t28 12q12 12 12 28.5T777-636L410-268q-12 12-28 12t-28-12L182-440q-12-12-11.5-28.5T183-497q12-12 28.5-12t28.5 12l142 143Z"
}));
const circleCheckIcon = (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 640 640"
}, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  d: "M320 576C178.6 576 64 461.4 64 320C64 178.6 178.6 64 320 64C461.4 64 576 178.6 576 320C576 461.4 461.4 576 320 576zM438 209.7C427.3 201.9 412.3 204.3 404.5 215L285.1 379.2L233 327.1C223.6 317.7 208.4 317.7 199.1 327.1C189.8 336.5 189.7 351.7 199.1 361L271.1 433C276.1 438 282.9 440.5 289.9 440C296.9 439.5 303.3 435.9 307.4 430.2L443.3 243.2C451.1 232.5 448.7 217.5 438 209.7z"
}));
const searchIcon = (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 24 24",
  width: "18px",
  height: "18px"
}, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  d: "M10 2a8 8 0 105.29 13.71l5 5a1 1 0 001.42-1.42l-5-5A8 8 0 0010 2zm0 2a6 6 0 110 12 6 6 0 010-12z"
}));
const demoIcon = (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
  width: 25,
  height: 25,
  viewBox: "0 0 14 14",
  fill: "none",
  xmlns: "http://www.w3.org/2000/svg"
}, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  d: "M4.66667 12.25H11.9C11.9928 12.25 12.0818 12.2131 12.1475 12.1475C12.2131 12.0818 12.25 11.9928 12.25 11.9V2.1C12.25 2.00717 12.2131 1.91815 12.1475 1.85251C12.0818 1.78687 11.9928 1.75 11.9 1.75H2.1C2.00717 1.75 1.91815 1.78687 1.85251 1.85251C1.78687 1.91815 1.75 2.00717 1.75 2.1V9.33333M5.83333 3.5H10.5M3.5 3.5H4.08333M2.04167 11.9583L7 7M7 7V9.33333M7 7H4.66667",
  stroke: "#6A72A5",
  strokeLinecap: "round",
  strokeLinejoin: "round"
}));
const docsIcon = (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
  width: 25,
  height: 25,
  viewBox: "0 0 14 14",
  fill: "none",
  xmlns: "http://www.w3.org/2000/svg"
}, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  d: "M11.6667 6.99999V3.35357C11.6667 3.30753 11.6577 3.26193 11.6401 3.21939C11.6225 3.17684 11.5966 3.1382 11.564 3.10566L9.72771 1.26932C9.66213 1.20367 9.57317 1.16674 9.48037 1.16666H2.68337C2.59055 1.16666 2.50152 1.20353 2.43589 1.26917C2.37025 1.33481 2.33337 1.42383 2.33337 1.51666V12.4833C2.33337 12.5761 2.37025 12.6652 2.43589 12.7308C2.50152 12.7964 2.59055 12.8333 2.68337 12.8333H6.41671M4.66671 5.83332H9.33337M4.66671 3.49999H7.00004M4.66671 8.16666H6.41671",
  stroke: "#6A72A5",
  strokeLinecap: "round",
  strokeLinejoin: "round"
}), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  d: "M9.33337 3.14999V1.37315C9.33345 1.33237 9.3456 1.29251 9.36829 1.25862C9.39099 1.22473 9.42321 1.19832 9.4609 1.18272C9.49859 1.16712 9.54005 1.16303 9.58006 1.17097C9.62007 1.17891 9.65683 1.19852 9.68571 1.22732L11.606 3.14765C11.6351 3.17642 11.655 3.21321 11.6631 3.25331C11.6712 3.29341 11.6672 3.33502 11.6515 3.37283C11.6359 3.41063 11.6093 3.44291 11.5752 3.46556C11.5412 3.48821 11.5011 3.5002 11.4602 3.49999H9.68337C9.59055 3.49999 9.50152 3.46311 9.43589 3.39748C9.37025 3.33184 9.33337 3.24281 9.33337 3.14999V3.14999Z",
  fill: "#6A72A5",
  stroke: "#6A72A5",
  strokeLinecap: "round",
  strokeLinejoin: "round"
}), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  d: "M10.4731 9.88165L11.0565 9.29832C11.1172 9.23754 11.1893 9.18932 11.2687 9.15643C11.3481 9.12353 11.4331 9.1066 11.5191 9.1066C11.605 9.1066 11.6901 9.12353 11.7694 9.15643C11.8488 9.18932 11.9209 9.23754 11.9816 9.29832C12.1042 9.42095 12.1731 9.58723 12.1731 9.76061C12.1731 9.93399 12.1042 10.1003 11.9816 10.2229L11.3983 10.8062M10.4731 9.88107L8.7284 11.6258C8.64116 11.7133 8.58397 11.8263 8.56506 11.9484L8.42273 12.8567L9.33098 12.7149C9.45309 12.696 9.56605 12.6388 9.65356 12.5516L11.3977 10.8062M10.4731 9.88107L11.3983 10.8062",
  stroke: "#6A72A5",
  strokeLinecap: "round",
  strokeLinejoin: "round"
}));
const playIcon = (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 640 640"
}, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  d: "M187.2 100.9C174.8 94.1 159.8 94.4 147.6 101.6C135.4 108.8 128 121.9 128 136L128 504C128 518.1 135.5 531.2 147.6 538.4C159.7 545.6 174.8 545.9 187.2 539.1L523.2 355.1C536 348.1 544 334.6 544 320C544 305.4 536 291.9 523.2 284.9L187.2 100.9z"
}));
const questionIcon = (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 640 640"
}, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  d: "M320 576C461.4 576 576 461.4 576 320C576 178.6 461.4 64 320 64C178.6 64 64 178.6 64 320C64 461.4 178.6 576 320 576zM320 240C302.3 240 288 254.3 288 272C288 285.3 277.3 296 264 296C250.7 296 240 285.3 240 272C240 227.8 275.8 192 320 192C364.2 192 400 227.8 400 272C400 319.2 364 339.2 344 346.5L344 350.3C344 363.6 333.3 374.3 320 374.3C306.7 374.3 296 363.6 296 350.3L296 342.2C296 321.7 310.8 307 326.1 302C332.5 299.9 339.3 296.5 344.3 291.7C348.6 287.5 352 281.7 352 272.1C352 254.4 337.7 240.1 320 240.1zM288 432C288 414.3 302.3 400 320 400C337.7 400 352 414.3 352 432C352 449.7 337.7 464 320 464C302.3 464 288 449.7 288 432z"
}));
const pluginIcon = (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 640 640"
}, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  d: "M224 32C241.7 32 256 46.3 256 64L256 160L384 160L384 64C384 46.3 398.3 32 416 32C433.7 32 448 46.3 448 64L448 160L512 160C529.7 160 544 174.3 544 192C544 209.7 529.7 224 512 224L512 288C512 383.1 442.8 462.1 352 477.3L352 544C352 561.7 337.7 576 320 576C302.3 576 288 561.7 288 544L288 477.3C197.2 462.1 128 383.1 128 288L128 224C110.3 224 96 209.7 96 192C96 174.3 110.3 160 128 160L192 160L192 64C192 46.3 206.3 32 224 32z"
}));
const linkIcon = (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 640 640"
}, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  d: "M451.5 160C434.9 160 418.8 164.5 404.7 172.7C388.9 156.7 370.5 143.3 350.2 133.2C378.4 109.2 414.3 96 451.5 96C537.9 96 608 166 608 252.5C608 294 591.5 333.8 562.2 363.1L491.1 434.2C461.8 463.5 422 480 380.5 480C294.1 480 224 410 224 323.5C224 322 224 320.5 224.1 319C224.6 301.3 239.3 287.4 257 287.9C274.7 288.4 288.6 303.1 288.1 320.8C288.1 321.7 288.1 322.6 288.1 323.4C288.1 374.5 329.5 415.9 380.6 415.9C405.1 415.9 428.6 406.2 446 388.8L517.1 317.7C534.4 300.4 544.2 276.8 544.2 252.3C544.2 201.2 502.8 159.8 451.7 159.8zM307.2 237.3C305.3 236.5 303.4 235.4 301.7 234.2C289.1 227.7 274.7 224 259.6 224C235.1 224 211.6 233.7 194.2 251.1L123.1 322.2C105.8 339.5 96 363.1 96 387.6C96 438.7 137.4 480.1 188.5 480.1C205 480.1 221.1 475.7 235.2 467.5C251 483.5 269.4 496.9 289.8 507C261.6 530.9 225.8 544.2 188.5 544.2C102.1 544.2 32 474.2 32 387.7C32 346.2 48.5 306.4 77.8 277.1L148.9 206C178.2 176.7 218 160.2 259.5 160.2C346.1 160.2 416 230.8 416 317.1C416 318.4 416 319.7 416 321C415.6 338.7 400.9 352.6 383.2 352.2C365.5 351.8 351.6 337.1 352 319.4C352 318.6 352 317.9 352 317.1C352 283.4 334 253.8 307.2 237.5z"
}));
const crownIcon = (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 544 432"
}, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  d: "m297 71.2c9.2-7.3 15-18.6 15-31.2 0-22.1-17.9-40-40-40-22.1 0-40 17.9-40 40 0 12.6 5.9 23.9 15 31.2l-68.4 107.6c-10 15.7-31.3 19.6-46.2 8.4l-59.5-44.5c4.5-6.4 7.1-14.3 7.1-22.7 0-22.1-17.9-40-40-40-22.1 0-40 17.9-40 40 0 21.8 17.5 39.6 39.2 40l32.6 217.5c4.7 31.3 31.6 54.5 63.3 54.5h273.8c31.7 0 58.6-23.2 63.3-54.5l32.6-217.5c21.7-0.4 39.2-18.2 39.2-40 0-22.1-17.9-40-40-40-22.1 0-40 17.9-40 40 0 8.4 2.6 16.3 7.1 22.7l-59.4 44.6c-14.9 11.2-36.2 7.3-46.2-8.4z"
}));
const externalIcon = (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 512 512"
}, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  d: "m290.4 19.8c5-12 16.7-19.8 29.6-19.8h160c17.7 0 32 14.3 32 32v160c0 12.9-7.8 24.6-19.8 29.6-12 5-25.7 2.2-34.9-6.9l-57.3-57.4-153.4 153.3c-12.5 12.5-32.8 12.5-45.3 0-12.5-12.5-12.5-32.8 0-45.3l153.4-153.3-57.3-57.4c-9.2-9.2-11.9-22.9-6.9-34.9zm-290.4 156.2c0-44.2 35.8-80 80-80h80c17.7 0 32 14.3 32 32 0 17.7-14.3 32-32 32h-80c-8.8 0-16 7.2-16 16v256c0 8.8 7.2 16 16 16h256c8.8 0 16-7.2 16-16v-80c0-17.7 14.3-32 32-32 17.7 0 32 14.3 32 32v80c0 44.2-35.8 80-80 80h-256c-44.2 0-80-35.8-80-80z"
}));
const heartIcon = (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 512 448"
}, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  d: "m271 55.1c25-34.6 65.2-55.1 107.9-55.1 73.5 0 133.1 59.6 133.1 133.1 0 68.6-42.9 128.9-79.1 172.8-44.1 53.6-97.3 100.1-133.8 127.9-12.3 9.4-27.5 14.1-43.1 14.1-15.6 0-30.8-4.7-43.1-14.1-36.5-27.8-89.7-74.3-133.8-127.8-36.2-43.9-79.1-104.3-79.1-172.9 0-73.5 59.6-133.1 133.1-133.1 42.7 0 82.9 20.5 107.9 55.1l15 20.7zm107.9-7.1c-27.3 0-53 13.1-69 35.2l-34.4 47.6c-4.5 6.2-11.7 9.9-19.4 9.9-7.7 0-14.9-3.7-19.4-9.9l-34.4-47.6c-16-22.1-41.7-35.2-69-35.2-47 0-85.1 38.1-85.1 85.1 0 49.9 32 98.4 68.1 142.3 41.1 50 91.4 94 125.9 120.3 3.2 2.4 7.9 4.2 14 4.2 6.1 0 10.8-1.8 14-4.2 34.5-26.3 84.8-70.4 125.9-120.3 36.2-43.9 68.1-92.4 68.1-142.3 0-47-38.1-85.1-85.1-85.1z"
}));
const heartFillIcon = (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 512 448"
}, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  d: "m241 55.1l15 20.7 15-20.7c25-34.6 65.2-55.1 107.9-55.1 73.5 0 133.1 59.6 133.1 133.1v2.6c0 112.2-139.9 242.5-212.9 298.2-12.4 9.4-27.6 14.1-43.1 14.1-15.5 0-30.8-4.6-43.1-14.1-73-55.7-212.9-186-212.9-298.2v-2.6c0-73.5 59.6-133.1 133.1-133.1 42.7 0 82.9 20.5 107.9 55.1z"
}));
const filterIcon = (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 512 512",
  fill: "currentColor"
}, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  d: "M3.9 54.9C10.5 40.9 24.5 32 40 32l432 0c15.5 0 29.5 8.9 36.1 22.9s4.6 30.5-5.2 42.5L320 320.9 320 448c0 12.1-6.8 23.2-17.7 28.6s-23.8 4.3-33.5-3l-64-48c-8.1-6-12.8-15.5-12.8-25.6l0-79.1L9 97.3C-.7 85.4-2.8 68.8 3.9 54.9z"
}));

/***/ }),

/***/ "./node_modules/immer/dist/immer.mjs":
/*!*******************************************!*\
  !*** ./node_modules/immer/dist/immer.mjs ***!
  \*******************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Immer: () => (/* binding */ Immer2),
/* harmony export */   applyPatches: () => (/* binding */ applyPatches),
/* harmony export */   castDraft: () => (/* binding */ castDraft),
/* harmony export */   castImmutable: () => (/* binding */ castImmutable),
/* harmony export */   createDraft: () => (/* binding */ createDraft),
/* harmony export */   current: () => (/* binding */ current),
/* harmony export */   enableArrayMethods: () => (/* binding */ enableArrayMethods),
/* harmony export */   enableMapSet: () => (/* binding */ enableMapSet),
/* harmony export */   enablePatches: () => (/* binding */ enablePatches),
/* harmony export */   finishDraft: () => (/* binding */ finishDraft),
/* harmony export */   freeze: () => (/* binding */ freeze),
/* harmony export */   immerable: () => (/* binding */ DRAFTABLE),
/* harmony export */   isDraft: () => (/* binding */ isDraft),
/* harmony export */   isDraftable: () => (/* binding */ isDraftable),
/* harmony export */   isModified: () => (/* binding */ isModified),
/* harmony export */   nothing: () => (/* binding */ NOTHING),
/* harmony export */   original: () => (/* binding */ original),
/* harmony export */   produce: () => (/* binding */ produce),
/* harmony export */   produceWithPatches: () => (/* binding */ produceWithPatches),
/* harmony export */   setAutoFreeze: () => (/* binding */ setAutoFreeze),
/* harmony export */   setUseStrictIteration: () => (/* binding */ setUseStrictIteration),
/* harmony export */   setUseStrictShallowCopy: () => (/* binding */ setUseStrictShallowCopy)
/* harmony export */ });
// src/utils/env.ts
var NOTHING = Symbol.for("immer-nothing");
var DRAFTABLE = Symbol.for("immer-draftable");
var DRAFT_STATE = Symbol.for("immer-state");

// src/utils/errors.ts
var errors =  true ? [
  // All error codes, starting by 0:
  function(plugin) {
    return `The plugin for '${plugin}' has not been loaded into Immer. To enable the plugin, import and call \`enable${plugin}()\` when initializing your application.`;
  },
  function(thing) {
    return `produce can only be called on things that are draftable: plain objects, arrays, Map, Set or classes that are marked with '[immerable]: true'. Got '${thing}'`;
  },
  "This object has been frozen and should not be mutated",
  function(data) {
    return "Cannot use a proxy that has been revoked. Did you pass an object from inside an immer function to an async process? " + data;
  },
  "An immer producer returned a new value *and* modified its draft. Either return a new value *or* modify the draft.",
  "Immer forbids circular references",
  "The first or second argument to `produce` must be a function",
  "The third argument to `produce` must be a function or undefined",
  "First argument to `createDraft` must be a plain object, an array, or an immerable object",
  "First argument to `finishDraft` must be a draft returned by `createDraft`",
  function(thing) {
    return `'current' expects a draft, got: ${thing}`;
  },
  "Object.defineProperty() cannot be used on an Immer draft",
  "Object.setPrototypeOf() cannot be used on an Immer draft",
  "Immer only supports deleting array indices",
  "Immer only supports setting array indices and the 'length' property",
  function(thing) {
    return `'original' expects a draft, got: ${thing}`;
  }
  // Note: if more errors are added, the errorOffset in Patches.ts should be increased
  // See Patches.ts for additional errors
] : 0;
function die(error, ...args) {
  if (true) {
    const e = errors[error];
    const msg = isFunction(e) ? e.apply(null, args) : e;
    throw new Error(`[Immer] ${msg}`);
  }
  // removed by dead control flow

}

// src/utils/common.ts
var O = Object;
var getPrototypeOf = O.getPrototypeOf;
var CONSTRUCTOR = "constructor";
var PROTOTYPE = "prototype";
var CONFIGURABLE = "configurable";
var ENUMERABLE = "enumerable";
var WRITABLE = "writable";
var VALUE = "value";
var isDraft = (value) => !!value && !!value[DRAFT_STATE];
function isModified(value) {
  if (!isDraft(value))
    return false;
  return value[DRAFT_STATE].modified_;
}
function isDraftable(value) {
  if (!value || typeof value !== "object" && typeof value !== "function")
    return false;
  return isArray(value) || isPlainObject(value) || !!value[DRAFTABLE] || !!value[CONSTRUCTOR]?.[DRAFTABLE] || isMap(value) || isSet(value);
}
var objectCtorString = O[PROTOTYPE][CONSTRUCTOR].toString();
var cachedCtorStrings = /* @__PURE__ */ new WeakMap();
function isPlainObject(value) {
  if (!value || !isObjectish(value))
    return false;
  const proto = getPrototypeOf(value);
  if (proto === null || proto === O[PROTOTYPE])
    return true;
  const Ctor = O.hasOwnProperty.call(proto, CONSTRUCTOR) && proto[CONSTRUCTOR];
  if (Ctor === Object)
    return true;
  if (!isFunction(Ctor))
    return false;
  let ctorString = cachedCtorStrings.get(Ctor);
  if (ctorString === void 0) {
    ctorString = Function.toString.call(Ctor);
    cachedCtorStrings.set(Ctor, ctorString);
  }
  return ctorString === objectCtorString;
}
function original(value) {
  if (!isDraft(value))
    die(15, value);
  return value[DRAFT_STATE].base_;
}
function each(obj, iter, strict = true) {
  const type = getArchtype(obj);
  if (type === 0 /* Object */) {
    const keys = strict ? Reflect.ownKeys(obj) : O.keys(obj);
    for (let i = 0; i < keys.length; i++) {
      const key = keys[i];
      iter(key, obj[key], obj);
    }
  } else if (type === 1 /* Array */) {
    for (let i = 0; i < obj.length; i++)
      iter(i, obj[i], obj);
  } else {
    obj.forEach((entry, index) => iter(index, entry, obj));
  }
}
function getArchtype(thing) {
  const state = thing[DRAFT_STATE];
  return state ? state.type_ : isArray(thing) ? 1 /* Array */ : isMap(thing) ? 2 /* Map */ : isSet(thing) ? 3 /* Set */ : 0 /* Object */;
}
var has = (thing, prop, type = getArchtype(thing)) => type === 2 /* Map */ ? thing.has(prop) : O[PROTOTYPE].hasOwnProperty.call(thing, prop);
var get = (thing, prop, type = getArchtype(thing)) => (
  // @ts-ignore
  type === 2 /* Map */ ? thing.get(prop) : thing[prop]
);
var set = (thing, propOrOldValue, value, type = getArchtype(thing)) => {
  if (type === 2 /* Map */)
    thing.set(propOrOldValue, value);
  else if (type === 3 /* Set */) {
    thing.add(value);
  } else
    thing[propOrOldValue] = value;
};
function is(x, y) {
  if (x === y) {
    return x !== 0 || 1 / x === 1 / y;
  } else {
    return x !== x && y !== y;
  }
}
var isArray = Array.isArray;
var isMap = (target) => target instanceof Map;
var isSet = (target) => target instanceof Set;
var isObjectish = (target) => typeof target === "object";
var isFunction = (target) => typeof target === "function";
var isBoolean = (target) => typeof target === "boolean";
function isArrayIndex(value) {
  const n = +value;
  return n >>> 0 === n && "" + n === "" + value;
}
var getProxyDraft = (value) => {
  if (!isObjectish(value))
    return null;
  return value?.[DRAFT_STATE];
};
var latest = (state) => state.copy_ || state.base_;
var getValue = (value) => {
  const proxyDraft = getProxyDraft(value);
  return proxyDraft ? getFinalValue(proxyDraft) : value;
};
var getFinalValue = (state) => state.modified_ ? state.copy_ : state.base_;
var arrayValues = Array[PROTOTYPE][Symbol.iterator];
var isIndexKey = (key) => typeof key === "string" && key.charCodeAt(0) - 48 < 10 && isArrayIndex(key);
function shallowCopy(base, strict, indexKeys) {
  if (isMap(base)) {
    return new Map(base);
  }
  if (isSet(base)) {
    return new Set(base);
  }
  if (isArray(base)) {
    if (O.isFrozen(base) && O.getPrototypeOf(base) === Array[PROTOTYPE] && base[Symbol.iterator] === arrayValues && (strict !== true || !base.includes(void 0))) {
      return [...base];
    }
    return Array[PROTOTYPE].slice.call(base);
  }
  const isPlain = isPlainObject(base);
  if (strict === true || strict === "class_only" && !isPlain) {
    const proto = getPrototypeOf(base);
    const isSafeProto = proto === O[PROTOTYPE] || proto === null;
    const keys = Reflect.ownKeys(base);
    const copy = proto === O[PROTOTYPE] ? {} : O.create(proto);
    for (let i = 0; i < keys.length; i++) {
      const key = keys[i];
      if (key === DRAFT_STATE)
        continue;
      const desc = O.getOwnPropertyDescriptor(base, key);
      if (desc.get || desc.set) {
        O.defineProperty(copy, key, {
          [CONFIGURABLE]: true,
          [WRITABLE]: true,
          // could live with !!desc.set as well here...
          [ENUMERABLE]: desc[ENUMERABLE],
          [VALUE]: base[key]
        });
      } else if (isSafeProto && desc[ENUMERABLE] && (desc[CONFIGURABLE] || desc[WRITABLE] === false) && key !== "__proto__") {
        copy[key] = desc[VALUE];
      } else {
        if (desc[WRITABLE] === false) {
          desc[WRITABLE] = true;
          desc[CONFIGURABLE] = true;
        }
        O.defineProperty(copy, key, desc);
      }
    }
    return copy;
  } else {
    const proto = getPrototypeOf(base);
    if (proto !== null && isPlain) {
      return indexKeys && !O[PROTOTYPE].hasOwnProperty.call(base, "__proto__") ? O.assign({}, base) : { ...base };
    }
    const obj = O.create(proto);
    return O.assign(obj, base);
  }
}
function freeze(obj, deep = false) {
  if (!freezeShallow(obj) || !deep)
    return obj;
  const stack = [obj];
  function freezeChild(value) {
    if (freezeShallow(value))
      stack.push(value);
  }
  while (stack.length) {
    const cur = stack.pop();
    const type = getArchtype(cur);
    if (type < 2 /* Map */) {
      const keys = type === 0 /* Object */ ? O.keys(cur) : void 0;
      const length = keys ? keys.length : cur.length;
      for (let i = 0; i < length; i++) {
        freezeChild(cur[keys ? keys[i] : i]);
      }
    } else {
      cur.forEach(freezeChild);
    }
  }
  return obj;
}
function freezeShallow(obj) {
  if (isFrozen(obj) || isDraft(obj) || !isDraftable(obj))
    return false;
  if (getArchtype(obj) > 1) {
    O.defineProperties(obj, {
      set: dontMutateMethodOverride,
      add: dontMutateMethodOverride,
      clear: dontMutateMethodOverride,
      delete: dontMutateMethodOverride
    });
    if (isMap(obj))
      O.defineProperties(obj, {
        getOrInsert: dontMutateMethodOverride,
        getOrInsertComputed: dontMutateMethodOverride
      });
  }
  O.freeze(obj);
  return true;
}
function dontMutateFrozenCollections() {
  die(2);
}
var dontMutateMethodOverride = {
  [VALUE]: dontMutateFrozenCollections
};
function isFrozen(obj) {
  if (obj === null || !isObjectish(obj))
    return true;
  return O.isFrozen(obj);
}

// src/utils/plugins.ts
var PluginMapSet = "MapSet";
var PluginPatches = "Patches";
var PluginArrayMethods = "ArrayMethods";
var plugins = {};
function getPlugin(pluginKey) {
  const plugin = plugins[pluginKey];
  if (!plugin) {
    die(0, pluginKey);
  }
  return plugin;
}
function getOptionalPlugin(pluginKey) {
  return plugins[pluginKey];
}
function loadPlugin(pluginKey, implementation) {
  if (!plugins[pluginKey])
    plugins[pluginKey] = implementation;
}

// src/core/scope.ts
var currentScope;
var getCurrentScope = () => currentScope;
var createScope = (parent_, immer_) => ({
  drafts_: [],
  parent_,
  immer_,
  unfinalizedDrafts_: 0,
  handledSet_: void 0,
  processedForPatches_: void 0,
  mapSetPlugin_: getOptionalPlugin(PluginMapSet),
  arrayMethodsPlugin_: getOptionalPlugin(PluginArrayMethods)
});
function usePatchesInScope(scope, patchListener) {
  if (patchListener) {
    scope.patchPlugin_ = getPlugin(PluginPatches);
    scope.patches_ = [];
    scope.inversePatches_ = [];
    scope.patchListener_ = patchListener;
  }
}
function revokeScope(scope) {
  leaveScope(scope);
  scope.drafts_.forEach(revokeDraft);
  scope.drafts_ = null;
}
function leaveScope(scope) {
  if (scope === currentScope) {
    currentScope = scope.parent_;
  }
}
var enterScope = (immer2) => currentScope = createScope(currentScope, immer2);
function revokeDraft(state) {
  if (state.type_ === 0 /* Object */ || state.type_ === 1 /* Array */)
    state.revoke_();
  else
    state.revoked_ = true;
}

// src/core/finalize.ts
function processResult(result, scope) {
  scope.unfinalizedDrafts_ = scope.drafts_.length;
  const baseDraft = scope.drafts_[0].draft_;
  const isReplaced = result !== void 0 && result !== baseDraft;
  if (isReplaced) {
    if (baseDraft[DRAFT_STATE].modified_) {
      revokeScope(scope);
      die(4);
    }
    if (isDraftable(result)) {
      result = finalize(scope, result);
    }
    const { patchPlugin_ } = scope;
    if (patchPlugin_) {
      patchPlugin_.generateReplacementPatches_(
        baseDraft[DRAFT_STATE].base_,
        result,
        scope
      );
    }
  } else {
    result = finalize(scope, baseDraft);
  }
  if (shouldAutoFreeze(scope)) {
    freezeDraftCopies(scope);
    freeze(result, true);
  }
  revokeScope(scope);
  if (scope.patches_) {
    scope.patchListener_(scope.patches_, scope.inversePatches_);
  }
  return result !== NOTHING ? result : void 0;
}
function finalize(rootScope, value) {
  if (isFrozen(value))
    return value;
  const state = value[DRAFT_STATE];
  if (!state) {
    return handleValue(value, rootScope);
  }
  if (!isSameScope(state, rootScope)) {
    return value;
  }
  if (!state.modified_) {
    return state.base_;
  }
  if (!state.finalized_) {
    finalizeDrafts(rootScope, state.callbacks_);
    generatePatchesAndFinalize(state, rootScope);
  }
  return state.copy_;
}
var shouldAutoFreeze = (scope) => !scope.parent_ && scope.immer_.autoFreeze_;
function freezeDraftCopies(scope) {
  const drafts = scope.drafts_;
  for (let i = drafts.length - 1; i >= 0; i--) {
    const state = drafts[i];
    const { copy_ } = state;
    if (!state.modified_ || !copy_ || isFrozen(copy_))
      continue;
    if (!isFrozen(state.base_) || state.type_ === 3 /* Set */) {
      freeze(copy_, true);
      continue;
    }
    const { assigned_ } = state;
    if (state.type_ === 1 /* Array */ && state.allIndicesReassigned_) {
      if (hasAssignedIndex(assigned_)) {
        freeze(copy_, true);
        continue;
      }
    } else if (assigned_) {
      assigned_.forEach((isAssigned, key) => {
        if (isAssigned && isWalkedByFreeze(state, copy_, key))
          freeze(get(copy_, key, state.type_), true);
      });
    }
    freeze(copy_);
  }
}
function hasAssignedIndex(assigned) {
  for (const [key, isAssigned] of assigned) {
    if (isAssigned && key !== "length")
      return true;
  }
  return false;
}
function isWalkedByFreeze(state, copy, key) {
  switch (state.type_) {
    case 2 /* Map */:
      return true;
    case 1 /* Array */:
      return isArrayIndex(key);
    default:
      return typeof key === "string" && Object.prototype.propertyIsEnumerable.call(copy, key);
  }
}
function markStateFinalized(state) {
  state.finalized_ = true;
  state.scope_.unfinalizedDrafts_--;
}
function markReplacedDraft(state, rootScope) {
  if (!state.finalized_ && !(state.modified_ && rootScope.patches_)) {
    markStateFinalized(state);
  }
}
var isSameScope = (state, rootScope) => state.scope_ === rootScope;
var EMPTY_LOCATIONS_RESULT = [];
function updateDraftInParent(parent, draftValue, finalizedValue, originalKey) {
  const parentCopy = latest(parent);
  const parentType = parent.type_;
  if (originalKey !== void 0) {
    const currentValue = get(parentCopy, originalKey, parentType);
    if (currentValue === draftValue) {
      set(parentCopy, originalKey, finalizedValue, parentType);
      return;
    }
  }
  if (parentType === 1 /* Array */ && !parent.draftLocations_ && parent.scope_.drafts_.length <= 16) {
    parent.draftLocations_ = { values_: parentCopy, remaining_: 4 };
  }
  if (!parent.draftLocations_ && parentType === 0 /* Object */ && !parent.scope_.immer_.useStrictShallowCopy_ && !Object.getOwnPropertySymbols(parentCopy).length) {
    parent.draftLocations_ = {
      values_: Object.values(parentCopy),
      remaining_: 16
    };
  }
  if (parent.draftLocations_ && !(parent.draftLocations_ instanceof Map)) {
    const cache = parent.draftLocations_;
    if (cache.absent_ === draftValue)
      return;
    if (cache.remaining_ > 0) {
      cache.remaining_--;
      if (parentType === 1 /* Array */) {
        let from = 0;
        while ((from = Array.prototype.indexOf.call(
          parentCopy,
          draftValue,
          from
        )) !== -1) {
          parentCopy[from++] = finalizedValue;
        }
        return;
      }
      if (!cache.values_.includes(draftValue)) {
        cache.absent_ = draftValue;
        return;
      }
    } else if (parentType === 0 /* Object */ && !cache.values_.some(isDraft)) {
      parent.draftLocations_ = /* @__PURE__ */ new Map();
      return;
    }
    parent.draftLocations_ = void 0;
  }
  if (!parent.draftLocations_) {
    const draftLocations = parent.draftLocations_ = /* @__PURE__ */ new Map();
    each(parentCopy, (key, value) => {
      if (isDraft(value)) {
        const keys = draftLocations.get(value) || [];
        keys.push(key);
        draftLocations.set(value, keys);
      }
    });
  }
  const locations = parent.draftLocations_.get(draftValue) ?? EMPTY_LOCATIONS_RESULT;
  for (const location of locations) {
    set(parentCopy, location, finalizedValue, parentType);
  }
}
function finalizeDrafts(rootScope, callbacks) {
  const drafts = rootScope.drafts_;
  const mapSetPlugin = rootScope.mapSetPlugin_;
  for (let i = drafts.length - 1; i >= 0; i--) {
    const state = drafts[i];
    mapSetPlugin?.fixSetContents(state);
    const parent = state.parent_;
    if (parent?.copy_ && state.key_ !== void 0) {
      updateDraftInParent(
        parent,
        state.draft_,
        getFinalValue(state),
        state.key_
      );
    }
  }
  while (callbacks.length > 0) {
    callbacks.pop()(rootScope);
  }
  const { patchPlugin_ } = rootScope;
  for (let i = drafts.length - 1; i >= 0; i--) {
    const state = drafts[i];
    if (state.parent_ && state.key_ !== void 0) {
      generatePatchesAndFinalize(state, rootScope);
    } else if (state.modified_ && patchPlugin_) {
      patchPlugin_.generatePatches_(state, [], rootScope);
    }
  }
}
function generatePatchesAndFinalize(state, rootScope) {
  const shouldFinalize = state.modified_ && !state.finalized_ && (state.type_ === 3 /* Set */ || state.type_ === 1 /* Array */ && state.allIndicesReassigned_ || (state.assigned_?.size ?? 0) > 0);
  if (shouldFinalize) {
    const { patchPlugin_ } = rootScope;
    if (patchPlugin_) {
      const basePath = patchPlugin_.getPath(state);
      if (basePath) {
        patchPlugin_.generatePatches_(state, basePath, rootScope);
      }
    }
    markStateFinalized(state);
  }
}
function handleCrossReference(target, key, value) {
  const { scope_ } = target;
  if (isDraft(value)) {
    const state = value[DRAFT_STATE];
    if (isSameScope(state, scope_)) {
      state.callbacks_.push(function crossReferenceCleanup() {
        prepareCopy(target, key);
        const finalizedValue = getFinalValue(state);
        updateDraftInParent(target, value, finalizedValue, key);
      });
    }
  } else if (isDraftable(value)) {
    target.callbacks_.push(function nestedDraftCleanup() {
      const targetCopy = latest(target);
      if (target.type_ === 3 /* Set */) {
        if (targetCopy.has(value)) {
          handleValue(value, scope_);
        }
      } else {
        if (scope_.drafts_.length < 2 || !target.copy_)
          return;
        const { assigned_, allIndicesReassigned_ } = target;
        if (get(targetCopy, key, target.type_) === value ? assigned_.get(key) === true : (
          // The array methods plugin moves elements on the copy directly,
          // so the value may no longer be at the index it was inserted at.
          allIndicesReassigned_ && targetCopy.includes(value)
        )) {
          handleValue(
            value,
            scope_,
            isWalkedByFreeze(target, target.copy_, key)
          );
        }
      }
    });
  }
}
function handleValue(target, rootScope, freezable = true) {
  if (!rootScope.immer_.autoFreeze_ && rootScope.unfinalizedDrafts_ < 1) {
    return target;
  }
  if (!isDraft(target) && isDraftable(target)) {
    const strict = rootScope.immer_.shouldUseStrictIteration();
    const doFreeze = freezable && !strict && shouldAutoFreeze(rootScope);
    walkValue(
      target,
      rootScope,
      doFreeze ? void 0 : rootScope.handledSet_ ?? (rootScope.handledSet_ = /* @__PURE__ */ new Set()),
      strict,
      doFreeze
    );
  }
  return target;
}
function walkValue(root, rootScope, handledSet, strict, doFreeze) {
  const stack = [root];
  while (stack.length) {
    const target = stack.pop();
    if (isFrozen(target) || handledSet?.has(target))
      continue;
    if (!strict) {
      if (isArray(target)) {
        const length = target.length;
        let hasObjects = false;
        for (let i = 0; i < length; i++) {
          const value = target[i];
          if (value === null || typeof value !== "object")
            continue;
          hasObjects = true;
          const state = value[DRAFT_STATE];
          if (state) {
            if (isSameScope(state, rootScope)) {
              const finalValue = getFinalValue(state);
              target[i] = finalValue;
              markReplacedDraft(state, rootScope);
              if (doFreeze && !state.modified_)
                stack.push(finalValue);
            }
          } else {
            stack.push(value);
          }
        }
        if (handledSet && (hasObjects || length > 8))
          handledSet.add(target);
        if (doFreeze)
          Object.freeze(target);
        continue;
      }
      if (getPrototypeOf(target) === Object.prototype) {
        let hasObjects = false;
        let count = 0;
        for (const key in target) {
          count++;
          const value = target[key];
          if (value === null || typeof value !== "object")
            continue;
          hasObjects = true;
          const state = value[DRAFT_STATE];
          if (state) {
            if (isSameScope(state, rootScope)) {
              const finalValue = getFinalValue(state);
              target[key] = finalValue;
              markReplacedDraft(state, rootScope);
              if (doFreeze && !state.modified_)
                stack.push(finalValue);
            }
          } else {
            stack.push(value);
          }
        }
        if (handledSet && (hasObjects || count > 8))
          handledSet.add(target);
        if (doFreeze)
          Object.freeze(target);
        continue;
      }
      if (!isDraftable(target))
        continue;
    }
    const targetType = getArchtype(target);
    handledSet?.add(target);
    const entries = targetType === 3 /* Set */ ? new Set(target) : target;
    if (targetType === 3 /* Set */)
      target.clear();
    each(
      entries,
      (key, value) => {
        if (value === null || typeof value !== "object" && typeof value !== "function") {
          if (targetType === 3 /* Set */)
            target.add(value);
        } else if (isDraft(value)) {
          const state = value[DRAFT_STATE];
          if (isSameScope(state, rootScope)) {
            const updatedValue = getFinalValue(state);
            set(target, key, updatedValue, targetType);
            markReplacedDraft(state, rootScope);
            if (doFreeze && !state.modified_)
              stack.push(updatedValue);
          } else if (targetType === 3 /* Set */) {
            target.add(value);
          }
        } else {
          if (isDraftable(value))
            stack.push(value);
          if (targetType === 3 /* Set */)
            target.add(value);
        }
      },
      strict
    );
    if (doFreeze)
      freeze(target);
  }
}

// src/core/proxy.ts
function createProxyProxy(base, parent) {
  const baseIsArray = isArray(base);
  const state = {
    type_: baseIsArray ? 1 /* Array */ : 0 /* Object */,
    // Track which produce call this is associated with.
    scope_: parent ? parent.scope_ : getCurrentScope(),
    // True for both shallow and deep changes.
    modified_: false,
    // Used during finalization.
    finalized_: false,
    // Track which properties have been assigned (true) or deleted (false).
    // actually instantiated in `prepareCopy()`
    assigned_: void 0,
    // The parent draft state.
    parent_: parent,
    // The base state.
    base_: base,
    // The base proxy.
    draft_: null,
    // set below
    // The base copy with any updated values.
    copy_: null,
    // Called by the `produce` function.
    revoke_: null,
    isManual_: false,
    // `callbacks` actually gets assigned in `createProxy`
    callbacks_: void 0,
    childKey_: void 0,
    childDraft_: void 0,
    baseIsDraft_: !!base[DRAFT_STATE]
  };
  let target = state;
  let traps = objectTraps;
  if (baseIsArray) {
    target = [state];
    traps = arrayTraps;
  }
  const { revoke, proxy } = Proxy.revocable(target, traps);
  state.draft_ = proxy;
  state.revoke_ = revoke;
  return [proxy, state];
}
var hasOwn = Object.prototype.hasOwnProperty;
var objectTraps = {
  get(state, prop) {
    if (prop === DRAFT_STATE)
      return state;
    const source = latest(state);
    if (!hasOwn.call(source, prop)) {
      if (state.type_ === 1 /* Array */ && typeof prop === "string") {
        const arrayPlugin = state.scope_.arrayMethodsPlugin_;
        if (arrayPlugin?.isArrayOperationMethod(prop)) {
          return arrayPlugin.createMethodInterceptor(state, prop);
        }
      }
      return readPropFromProto(state, source, prop);
    }
    const value = source[prop];
    if (state.finalized_ || value === null || typeof value !== "object" && typeof value !== "function") {
      return value;
    }
    if (value === (state.baseIsDraft_ ? peek(state.base_, prop) : state.base_[prop]) || isRelocatedBaseRef(state, prop, value)) {
      if (!isDraftable(value))
        return value;
      if (state.type_ === 1 /* Array */ && state.operationMethod && typeof prop === "string" && isArrayIndex(prop)) {
        return value;
      }
      const childKey = state.type_ === 1 /* Array */ ? +prop : prop;
      if (!state.copy_) {
        if (state.childDraft_ === void 0) {
          state.childKey_ = childKey;
          return state.childDraft_ = createProxy(
            state.scope_,
            value,
            state,
            childKey
          );
        }
        if (state.childKey_ === childKey)
          return state.childDraft_;
      }
      prepareCopy(state, prop);
      const childDraft = createProxy(state.scope_, value, state, childKey);
      return state.copy_[childKey] = childDraft;
    }
    return value;
  },
  has(state, prop) {
    return prop in latest(state);
  },
  ownKeys(state) {
    return Reflect.ownKeys(latest(state));
  },
  set(state, prop, value) {
    const source = latest(state);
    const desc = hasOwn.call(source, prop) ? void 0 : getDescriptorFromProto(source, prop);
    if (desc?.set) {
      desc.set.call(state.draft_, value);
      return true;
    }
    if (!state.modified_) {
      const current2 = cachedChild(state, prop) ?? peek(latest(state), prop);
      const currentState = current2?.[DRAFT_STATE];
      if (currentState && currentState.base_ === value) {
        prepareCopy(state, prop);
        state.copy_[prop] = value;
        state.assigned_.delete(prop);
        return true;
      }
      if (is(value, current2) && (value !== void 0 || has(state.base_, prop, state.type_)))
        return true;
      prepareCopy(state, prop);
      markChanged(state);
    }
    if (state.copy_[prop] === value && // special case: handle new props with value 'undefined'
    (value !== void 0 || has(state.copy_, prop, state.type_)) || // special case: NaN
    Number.isNaN(value) && Number.isNaN(state.copy_[prop]))
      return true;
    state.copy_[prop] = value;
    state.assigned_.set(prop, true);
    handleCrossReference(state, prop, value);
    return true;
  },
  deleteProperty(state, prop) {
    prepareCopy(state, prop);
    if (peek(state.base_, prop) !== void 0 || prop in state.base_) {
      state.assigned_.set(prop, false);
      markChanged(state);
    } else {
      state.assigned_.delete(prop);
    }
    if (state.copy_) {
      delete state.copy_[prop];
    }
    return true;
  },
  // Note: We never coerce `desc.value` into an Immer draft, because we can't make
  // the same guarantee in ES5 mode.
  getOwnPropertyDescriptor(state, prop) {
    const owner = latest(state);
    const desc = Reflect.getOwnPropertyDescriptor(owner, prop);
    if (!desc)
      return desc;
    return {
      [WRITABLE]: true,
      [CONFIGURABLE]: state.type_ !== 1 /* Array */ || prop !== "length",
      [ENUMERABLE]: desc[ENUMERABLE],
      [VALUE]: cachedChild(state, prop) ?? owner[prop]
    };
  },
  defineProperty() {
    die(11);
  },
  getPrototypeOf(state) {
    return getPrototypeOf(state.base_);
  },
  setPrototypeOf() {
    die(12);
  }
};
var arrayTraps = {
  get(state, prop, receiver) {
    return objectTraps.get(state[0], prop, receiver);
  },
  has(state, prop) {
    return prop in latest(state[0]);
  },
  ownKeys(state) {
    return Reflect.ownKeys(latest(state[0]));
  },
  getOwnPropertyDescriptor(state, prop) {
    return objectTraps.getOwnPropertyDescriptor(state[0], prop);
  },
  defineProperty() {
    die(11);
  },
  getPrototypeOf(state) {
    return getPrototypeOf(state[0].base_);
  },
  setPrototypeOf() {
    die(12);
  }
};
arrayTraps.deleteProperty = function(state, prop) {
  if ( true && isNaN(parseInt(prop)))
    die(13);
  return arrayTraps.set.call(this, state, prop, void 0);
};
arrayTraps.set = function(state, prop, value) {
  if ( true && prop !== "length" && isNaN(parseInt(prop)))
    die(14);
  const arrayState = state[0];
  if (prop !== "length" || !getOptionalPlugin(PluginPatches))
    return objectTraps.set.call(this, arrayState, prop, value, arrayState);
  const oldLength = latest(arrayState).length;
  const result = objectTraps.set.call(
    this,
    arrayState,
    prop,
    value,
    arrayState
  );
  const end = Math.min(oldLength, arrayState.base_.length);
  for (let i = +value; i < end; i++)
    arrayState.assigned_.set("" + i, true);
  return result;
};
function cachedChild(state, prop) {
  if (state.copy_ || state.childDraft_ === void 0)
    return void 0;
  const key = state.type_ === 1 /* Array */ ? +prop : prop;
  return state.childKey_ === key ? state.childDraft_ : void 0;
}
function peek(draft, prop) {
  const state = draft[DRAFT_STATE];
  if (!state)
    return draft[prop];
  return cachedChild(state, prop) ?? latest(state)[prop];
}
function isRelocatedBaseRef(state, prop, value) {
  if (state.type_ !== 1 /* Array */ || !state.allIndicesReassigned_ || !isDraftable(value) || value[DRAFT_STATE]) {
    return false;
  }
  const arrayState = state;
  return (arrayState.baseRefs_ ?? (arrayState.baseRefs_ = new Set(arrayState.base_))).has(value);
}
function readPropFromProto(state, source, prop) {
  const desc = getDescriptorFromProto(source, prop);
  return desc ? VALUE in desc ? desc[VALUE] : (
    // This is a very special case, if the prop is a getter defined by the
    // prototype, we should invoke it with the draft as context!
    desc.get?.call(state.draft_)
  ) : void 0;
}
function getDescriptorFromProto(source, prop) {
  if (!(prop in source))
    return void 0;
  let proto = getPrototypeOf(source);
  while (proto) {
    const desc = Object.getOwnPropertyDescriptor(proto, prop);
    if (desc)
      return desc;
    proto = getPrototypeOf(proto);
  }
  return void 0;
}
function markChanged(state) {
  let current2 = state;
  while (current2 && !current2.modified_) {
    current2.modified_ = true;
    const parent = current2.parent_;
    if (parent && !parent.copy_ && parent.type_ < 2 /* Map */)
      prepareCopy(parent, current2.key_);
    current2 = parent;
  }
}
function prepareCopy(state, key) {
  if (!state.copy_) {
    state.assigned_ = /* @__PURE__ */ new Map();
    state.copy_ = shallowCopy(
      state.base_,
      state.scope_.immer_.useStrictShallowCopy_,
      state.type_ === 0 /* Object */ && isIndexKey(key)
    );
    const childDraft = state.childDraft_;
    if (childDraft !== void 0) {
      const proxyState = state;
      state.copy_[proxyState.childKey_] = childDraft;
      proxyState.childKey_ = proxyState.childDraft_ = void 0;
    }
  }
}

// src/core/immerClass.ts
var Immer2 = class {
  constructor(config) {
    this.autoFreeze_ = true;
    this.useStrictShallowCopy_ = false;
    this.useStrictIteration_ = false;
    /**
     * The `produce` function takes a value and a "recipe function" (whose
     * return value often depends on the base state). The recipe function is
     * free to mutate its first argument however it wants. All mutations are
     * only ever applied to a __copy__ of the base state.
     *
     * Pass only a function to create a "curried producer" which relieves you
     * from passing the recipe function every time.
     *
     * Only plain objects and arrays are made mutable. All other objects are
     * considered uncopyable.
     *
     * Note: This function is __bound__ to its `Immer` instance.
     *
     * @param {any} base - the initial state
     * @param {Function} recipe - function that receives a proxy of the base state as first argument and which can be freely modified
     * @param {Function} patchListener - optional function that will be called with all the patches produced here
     * @returns {any} a new state, or the initial state if nothing was modified
     */
    this.produce = (base, recipe, patchListener) => {
      if (isFunction(base) && !isFunction(recipe)) {
        const defaultBase = recipe;
        recipe = base;
        const self = this;
        return function curriedProduce(base2 = defaultBase, ...args) {
          return self.produce(base2, (draft) => recipe.call(this, draft, ...args));
        };
      }
      if (!isFunction(recipe))
        die(6);
      if (patchListener !== void 0 && !isFunction(patchListener))
        die(7);
      let result;
      if (isDraftable(base)) {
        const scope = enterScope(this);
        const proxy = createProxy(scope, base, void 0);
        let hasError = true;
        try {
          result = recipe(proxy);
          hasError = false;
        } finally {
          if (hasError)
            revokeScope(scope);
          else
            leaveScope(scope);
        }
        usePatchesInScope(scope, patchListener);
        return processResult(result, scope);
      } else if (!base || !isObjectish(base)) {
        result = recipe(base);
        if (result === void 0)
          result = base;
        if (result === NOTHING)
          result = void 0;
        if (this.autoFreeze_)
          freeze(result, true);
        if (patchListener) {
          const p = [];
          const ip = [];
          getPlugin(PluginPatches).generateReplacementPatches_(base, result, {
            patches_: p,
            inversePatches_: ip
          });
          patchListener(p, ip);
        }
        return result;
      } else
        die(1, base);
    };
    this.produceWithPatches = (base, recipe) => {
      if (isFunction(base)) {
        const defaultBase = recipe;
        const self = this;
        return function curriedProduceWithPatches(state = defaultBase, ...args) {
          return self.produceWithPatches(state, (draft) => base.call(this, draft, ...args));
        };
      }
      let patches, inversePatches;
      const result = this.produce(base, recipe, (p, ip) => {
        patches = p;
        inversePatches = ip;
      });
      return [result, patches, inversePatches];
    };
    if (isBoolean(config?.autoFreeze))
      this.setAutoFreeze(config.autoFreeze);
    const strictShallowCopy = config?.useStrictShallowCopy;
    if (isBoolean(strictShallowCopy) || strictShallowCopy === "class_only")
      this.setUseStrictShallowCopy(strictShallowCopy);
    if (isBoolean(config?.useStrictIteration))
      this.setUseStrictIteration(config.useStrictIteration);
  }
  createDraft(base) {
    if (!isDraftable(base))
      die(8);
    if (isDraft(base))
      base = current(base);
    const scope = enterScope(this);
    const proxy = createProxy(scope, base, void 0);
    proxy[DRAFT_STATE].isManual_ = true;
    leaveScope(scope);
    return proxy;
  }
  finishDraft(draft, patchListener) {
    const state = draft && draft[DRAFT_STATE];
    if (!state || !state.isManual_)
      die(9);
    const { scope_: scope } = state;
    usePatchesInScope(scope, patchListener);
    return processResult(void 0, scope);
  }
  /**
   * Pass true to automatically freeze all copies created by Immer.
   *
   * By default, auto-freezing is enabled.
   */
  setAutoFreeze(value) {
    this.autoFreeze_ = value;
  }
  /**
   * Pass true to enable strict shallow copy.
   *
   * By default, immer does not copy the object descriptors such as getter, setter and non-enumrable properties.
   */
  setUseStrictShallowCopy(value) {
    this.useStrictShallowCopy_ = value;
  }
  /**
   * Pass false to use faster iteration that skips symbols and non-enumerable
   * properties.
   *
   * By default, strict iteration is disabled (only enumerable string properties).
   */
  setUseStrictIteration(value) {
    this.useStrictIteration_ = value;
  }
  shouldUseStrictIteration() {
    return this.useStrictIteration_;
  }
  applyPatches(base, patches) {
    let i;
    for (i = patches.length - 1; i >= 0; i--) {
      const patch = patches[i];
      if (patch.path.length === 0 && patch.op === "replace") {
        base = patch.value;
        break;
      }
    }
    if (i > -1) {
      patches = patches.slice(i + 1);
    }
    const applyPatchesImpl = getPlugin(PluginPatches).applyPatches_;
    if (isDraft(base)) {
      return applyPatchesImpl(base, patches);
    }
    return this.produce(
      base,
      (draft) => applyPatchesImpl(draft, patches)
    );
  }
};
function createProxy(rootScope, value, parent, key) {
  const [draft, state] = isMap(value) ? getPlugin(PluginMapSet).proxyMap_(value, parent) : isSet(value) ? getPlugin(PluginMapSet).proxySet_(value, parent) : createProxyProxy(value, parent);
  const scope = parent?.scope_ ?? getCurrentScope();
  scope.drafts_.push(state);
  state.callbacks_ = parent?.callbacks_ ?? [];
  state.key_ = key;
  return draft;
}

// src/core/current.ts
function current(value) {
  if (!isDraft(value))
    die(10, value);
  return currentImpl(value);
}
function currentImpl(value) {
  if (!isDraftable(value) || isFrozen(value))
    return value;
  const state = value[DRAFT_STATE];
  const baseIsDraft = state && isDraft(state.base_);
  let copy;
  let strict = true;
  let keys;
  if (state) {
    if (!state.modified_)
      return baseIsDraft ? currentImpl(state.base_) : state.base_;
    strict = state.scope_.immer_.shouldUseStrictIteration();
    const { copy_ } = state;
    if (state.type_ === 0 /* Object */) {
      keys = strict ? Reflect.ownKeys(copy_) : Object.keys(copy_);
      copy = shallowCopy(
        copy_,
        state.scope_.immer_.useStrictShallowCopy_,
        isIndexKey(keys[0])
      );
    } else {
      copy = shallowCopy(
        state.type_ === 3 /* Set */ ? value : copy_,
        state.scope_.immer_.useStrictShallowCopy_
      );
    }
  } else {
    copy = shallowCopy(value, true);
  }
  const source = copy;
  const setCopy = isSet(copy);
  if (setCopy)
    copy = /* @__PURE__ */ new Set();
  const base = state && !setCopy && !baseIsDraft ? state.base_ : void 0;
  const visit = (key, childValue) => {
    if (base !== void 0 && childValue === get(base, key, state.type_))
      return;
    const childCopy = currentImpl(childValue);
    if (setCopy || childCopy !== childValue)
      set(copy, key, childCopy);
  };
  if (keys) {
    for (let i = 0; i < keys.length; i++)
      visit(keys[i], source[keys[i]]);
  } else {
    each(source, visit, strict);
  }
  return copy;
}

// src/plugins/patches.ts
function enablePatches() {
  const errorOffset = 16;
  if (true) {
    errors.push(
      'Sets cannot have "replace" patches.',
      function(op) {
        return "Unsupported patch operation: " + op;
      },
      function(path) {
        return "Cannot apply patch, path doesn't resolve: " + path;
      },
      "Patching reserved attributes like __proto__, prototype and constructor is not allowed"
    );
  }
  function getPath(target, path = []) {
    let state = target;
    while (true) {
      if (state.key_ !== void 0) {
        const parentCopy = state.parent_.copy_ ?? state.parent_.base_;
        const proxyDraft = getProxyDraft(get(parentCopy, state.key_));
        const valueAtKey = get(parentCopy, state.key_);
        if (valueAtKey === void 0) {
          return null;
        }
        if (valueAtKey !== state.draft_ && valueAtKey !== state.copy_) {
          return null;
        }
        if (proxyDraft != null && proxyDraft.base_ !== state.base_) {
          return null;
        }
        const isSet2 = state.parent_.type_ === 3 /* Set */;
        let key;
        if (isSet2) {
          const setParent = state.parent_;
          key = Array.from(setParent.drafts_.keys()).indexOf(state.key_);
        } else {
          key = state.key_;
        }
        if (!(isSet2 && parentCopy.size > key || has(parentCopy, key))) {
          return null;
        }
        if (state.parent_.type_ === 1 /* Array */ && state.parent_.allIndicesReassigned_) {
          return null;
        }
        path.push(key);
      }
      if (!state.parent_)
        break;
      state = state.parent_;
    }
    path.reverse();
    try {
      resolvePath(state.copy_, path);
    } catch (e) {
      return null;
    }
    return path;
  }
  function resolvePath(base, path) {
    let current2 = base;
    for (let i = 0; i < path.length - 1; i++) {
      const key = path[i];
      current2 = get(current2, key);
      if (!isObjectish(current2) || current2 === null) {
        throw new Error(`Cannot resolve path at '${path.join("/")}'`);
      }
    }
    return current2;
  }
  const REPLACE = "replace";
  const ADD = "add";
  const REMOVE = "remove";
  function generatePatches_(state, basePath, scope) {
    var _a;
    const processed = (_a = state.scope_).processedForPatches_ ?? (_a.processedForPatches_ = /* @__PURE__ */ new Set());
    if (processed.has(state)) {
      return;
    }
    processed.add(state);
    const { patches_, inversePatches_ } = scope;
    switch (state.type_) {
      case 0 /* Object */:
      case 2 /* Map */:
        return generatePatchesFromAssigned(
          state,
          basePath,
          patches_,
          inversePatches_
        );
      case 1 /* Array */:
        return generateArrayPatches(
          state,
          basePath,
          patches_,
          inversePatches_
        );
      case 3 /* Set */:
        return generateSetPatches(
          state,
          basePath,
          patches_,
          inversePatches_
        );
    }
  }
  function generateArrayPatches(state, basePath, patches, inversePatches) {
    let { base_, assigned_ } = state;
    let copy_ = state.copy_;
    if (copy_.length < base_.length) {
      ;
      [base_, copy_] = [copy_, base_];
      [patches, inversePatches] = [inversePatches, patches];
    }
    const baseLength = base_.length;
    const pushReplace = (i) => {
      const copiedItem = copy_[i];
      const baseItem = base_[i];
      if (copiedItem === baseItem)
        return;
      const childState = copiedItem?.[DRAFT_STATE];
      if (childState && childState.modified_) {
        return;
      }
      const path = basePath.concat([i]);
      patches.push({
        op: REPLACE,
        path,
        // Need to maybe clone it, as it can in fact be the original value
        // due to the base/copy inversion at the start of this function
        value: clonePatchValueIfNeeded(copiedItem)
      });
      inversePatches.push({
        op: REPLACE,
        path,
        value: clonePatchValueIfNeeded(baseItem)
      });
    };
    if (state.allIndicesReassigned_ === true) {
      for (let i = 0; i < baseLength; i++)
        pushReplace(i);
    } else if (assigned_) {
      const indices = [];
      assigned_.forEach((isAssigned, key) => {
        const i = +key;
        if (isAssigned && i < baseLength && "" + i === key)
          indices.push(i);
      });
      if (indices.length > 1)
        indices.sort((x, y) => x - y);
      for (let j = 0; j < indices.length; j++)
        pushReplace(indices[j]);
    }
    for (let i = base_.length; i < copy_.length; i++) {
      const path = basePath.concat([i]);
      patches.push({
        op: ADD,
        path,
        // Need to maybe clone it, as it can in fact be the original value
        // due to the base/copy inversion at the start of this function
        value: clonePatchValueIfNeeded(copy_[i])
      });
    }
    for (let i = copy_.length - 1; base_.length <= i; --i) {
      const path = basePath.concat([i]);
      inversePatches.push({
        op: REMOVE,
        path
      });
    }
  }
  function generatePatchesFromAssigned(state, basePath, patches, inversePatches) {
    const { base_, copy_, type_ } = state;
    each(state.assigned_, (key, assignedValue) => {
      const origValue = get(base_, key, type_);
      const value = get(copy_, key, type_);
      const op = !assignedValue ? REMOVE : has(base_, key) ? REPLACE : ADD;
      if (origValue === value && op === REPLACE)
        return;
      const path = basePath.concat([key]);
      patches.push(
        op === REMOVE ? { op, path } : { op, path, value: clonePatchValueIfNeeded(value) }
      );
      inversePatches.push(
        op === ADD ? { op: REMOVE, path } : op === REMOVE ? { op: ADD, path, value: clonePatchValueIfNeeded(origValue) } : { op: REPLACE, path, value: clonePatchValueIfNeeded(origValue) }
      );
    });
  }
  function generateSetPatches(state, basePath, patches, inversePatches) {
    let { base_, copy_ } = state;
    const newInverse = [];
    let i = 0;
    base_.forEach((value) => {
      if (!copy_.has(value)) {
        const path = basePath.concat([i]);
        patches.push({
          op: REMOVE,
          path,
          value
        });
        newInverse.push({
          op: ADD,
          path,
          value
        });
      }
      i++;
    });
    i = 0;
    copy_.forEach((value) => {
      if (!base_.has(value)) {
        const path = basePath.concat([i]);
        patches.push({
          op: ADD,
          path,
          value
        });
        newInverse.push({
          op: REMOVE,
          path,
          value
        });
      }
      i++;
    });
    for (let j = newInverse.length - 1; j >= 0; j--)
      inversePatches.push(newInverse[j]);
  }
  function generateReplacementPatches_(baseValue, replacement, scope) {
    const { patches_, inversePatches_ } = scope;
    patches_.push({
      op: REPLACE,
      path: [],
      value: replacement === NOTHING ? void 0 : replacement
    });
    inversePatches_.push({
      op: REPLACE,
      path: [],
      value: baseValue
    });
  }
  function applyPatches_(draft, patches) {
    patches.forEach((patch) => {
      const { path, op } = patch;
      let base = draft;
      for (let i = 0; i < path.length - 1; i++) {
        const parentType = getArchtype(base);
        let p = path[i];
        if (typeof p !== "string" && typeof p !== "number" && typeof p !== "symbol") {
          p = "" + p;
        }
        if ((parentType === 0 /* Object */ || parentType === 1 /* Array */) && (p === "__proto__" || p === CONSTRUCTOR))
          die(errorOffset + 3);
        if (isFunction(base) && p === PROTOTYPE)
          die(errorOffset + 3);
        base = get(base, p);
        if (base === null || !isObjectish(base))
          die(errorOffset + 2, path.join("/"));
      }
      const type = getArchtype(base);
      const value = deepClonePatchValue(
        patch.value,
        draft[DRAFT_STATE].scope_.immer_.useStrictShallowCopy_
      );
      const key = path[path.length - 1];
      switch (op) {
        case REPLACE:
          switch (type) {
            case 2 /* Map */:
              return base.set(key, value);
            case 3 /* Set */:
              die(errorOffset);
            default:
              return base[key] = value;
          }
        case ADD:
          switch (type) {
            case 1 /* Array */:
              return key === "-" ? base.push(value) : base.splice(key, 0, value);
            case 2 /* Map */:
              return base.set(key, value);
            case 3 /* Set */:
              return base.add(value);
            default:
              return base[key] = value;
          }
        case REMOVE:
          switch (type) {
            case 1 /* Array */:
              return base.splice(key, 1);
            case 2 /* Map */:
              return base.delete(key);
            case 3 /* Set */:
              return base.delete(patch.value);
            default:
              return delete base[key];
          }
        default:
          die(errorOffset + 1, op);
      }
    });
    return draft;
  }
  function deepClonePatchValue(obj, strict) {
    if (!isDraftable(obj))
      return obj;
    if (isArray(obj))
      return obj.map((value) => deepClonePatchValue(value, strict));
    if (isMap(obj))
      return new Map(
        Array.from(obj.entries()).map(([k, v]) => [
          k,
          deepClonePatchValue(v, strict)
        ])
      );
    if (isSet(obj))
      return new Set(
        Array.from(obj).map((value) => deepClonePatchValue(value, strict))
      );
    const cloned = shallowCopy(obj, strict);
    each(cloned, (key, value) => {
      if (isObjectish(value))
        cloned[key] = deepClonePatchValue(value, strict);
    });
    if (has(obj, DRAFTABLE))
      cloned[DRAFTABLE] = obj[DRAFTABLE];
    return cloned;
  }
  function clonePatchValueIfNeeded(obj) {
    if (isDraft(obj)) {
      return deepClonePatchValue(
        obj,
        obj[DRAFT_STATE].scope_.immer_.useStrictShallowCopy_
      );
    } else
      return obj;
  }
  loadPlugin(PluginPatches, {
    applyPatches_,
    generatePatches_,
    generateReplacementPatches_,
    getPath
  });
}

// src/plugins/mapset.ts
var _globalIterator = globalThis.Iterator;
var hasIteratorFrom = typeof _globalIterator?.from === "function";
function enableMapSet() {
  class DraftMap extends Map {
    constructor(target, parent) {
      super();
      this[DRAFT_STATE] = {
        type_: 2 /* Map */,
        parent_: parent,
        scope_: parent ? parent.scope_ : getCurrentScope(),
        modified_: false,
        finalized_: false,
        copy_: void 0,
        assigned_: void 0,
        base_: target,
        draft_: this,
        isManual_: false,
        revoked_: false,
        callbacks_: []
      };
    }
    get size() {
      const state = this[DRAFT_STATE];
      assertUnrevoked(state);
      return latest(state).size;
    }
    has(key) {
      const state = this[DRAFT_STATE];
      assertUnrevoked(state);
      return latest(state).has(key);
    }
    set(key, value) {
      const state = this[DRAFT_STATE];
      assertUnrevoked(state);
      if (!latest(state).has(key) || !is(latest(state).get(key), value)) {
        prepareMapCopy(state);
        markChanged(state);
        state.assigned_.set(key, true);
        state.copy_.set(key, value);
        state.assigned_.set(key, true);
        handleCrossReference(state, key, value);
      }
      return this;
    }
    delete(key) {
      if (!this.has(key)) {
        return false;
      }
      const state = this[DRAFT_STATE];
      assertUnrevoked(state);
      prepareMapCopy(state);
      markChanged(state);
      if (state.base_.has(key)) {
        state.assigned_.set(key, false);
      } else {
        state.assigned_.delete(key);
      }
      state.copy_.delete(key);
      return true;
    }
    clear() {
      const state = this[DRAFT_STATE];
      assertUnrevoked(state);
      if (latest(state).size) {
        prepareMapCopy(state);
        markChanged(state);
        state.assigned_ = /* @__PURE__ */ new Map();
        each(state.base_, (key) => {
          state.assigned_.set(key, false);
        });
        state.copy_.clear();
      }
    }
    forEach(cb, thisArg) {
      const state = this[DRAFT_STATE];
      assertUnrevoked(state);
      prepareMapCopy(state);
      latest(state).forEach((_value, key, _map) => {
        cb.call(thisArg, this.get(key), key, this);
      });
    }
    get(key) {
      const state = this[DRAFT_STATE];
      assertUnrevoked(state);
      const value = latest(state).get(key);
      if (state.finalized_ || !isDraftable(value)) {
        return value;
      }
      if (value !== state.base_.get(key)) {
        return value;
      }
      const draft = createProxy(state.scope_, value, state, key);
      prepareMapCopy(state);
      state.copy_.set(key, draft);
      return draft;
    }
    getOrInsert(key, value) {
      if (this.has(key)) {
        return this.get(key);
      }
      this.set(key, value);
      return value;
    }
    getOrInsertComputed(key, callback) {
      assertUnrevoked(this[DRAFT_STATE]);
      if (typeof callback !== "function") {
        throw new TypeError("getOrInsertComputed callback is not a function");
      }
      if (this.has(key)) {
        return this.get(key);
      }
      const canonicalKey = Object.is(key, -0) ? 0 : key;
      const value = callback(canonicalKey);
      this.set(canonicalKey, value);
      return value;
    }
    keys() {
      const state = this[DRAFT_STATE];
      assertUnrevoked(state);
      prepareMapCopy(state);
      return latest(state).keys();
    }
    values() {
      const iterator = this.keys();
      return iteratorFrom({
        next: () => {
          const r = iterator.next();
          if (r.done)
            return r;
          const value = this.get(r.value);
          return {
            done: false,
            value
          };
        }
      });
    }
    entries() {
      const iterator = this.keys();
      return iteratorFrom({
        next: () => {
          const r = iterator.next();
          if (r.done)
            return r;
          const value = this.get(r.value);
          return {
            done: false,
            value: [r.value, value]
          };
        }
      });
    }
    [(DRAFT_STATE, Symbol.iterator)]() {
      return this.entries();
    }
  }
  function iteratorFrom(iterable) {
    if (hasIteratorFrom) {
      return _globalIterator.from(iterable);
    }
    const iterator = {
      ...iterable,
      [Symbol.iterator]: () => iterator
    };
    return iterator;
  }
  function proxyMap_(target, parent) {
    const map = new DraftMap(target, parent);
    return [map, map[DRAFT_STATE]];
  }
  function prepareMapCopy(state) {
    if (!state.copy_) {
      state.assigned_ = /* @__PURE__ */ new Map();
      state.copy_ = new Map(state.base_);
    }
  }
  class DraftSet extends Set {
    constructor(target, parent) {
      super();
      this[DRAFT_STATE] = {
        type_: 3 /* Set */,
        parent_: parent,
        scope_: parent ? parent.scope_ : getCurrentScope(),
        modified_: false,
        finalized_: false,
        copy_: void 0,
        base_: target,
        draft_: this,
        drafts_: /* @__PURE__ */ new Map(),
        revoked_: false,
        isManual_: false,
        assigned_: void 0,
        callbacks_: []
      };
    }
    get size() {
      const state = this[DRAFT_STATE];
      assertUnrevoked(state);
      return latest(state).size;
    }
    has(value) {
      const state = this[DRAFT_STATE];
      assertUnrevoked(state);
      if (!state.copy_) {
        return state.base_.has(value);
      }
      if (state.copy_.has(value))
        return true;
      if (state.drafts_.has(value) && state.copy_.has(state.drafts_.get(value)))
        return true;
      return false;
    }
    add(value) {
      const state = this[DRAFT_STATE];
      assertUnrevoked(state);
      if (!this.has(value)) {
        prepareSetCopy(state);
        markChanged(state);
        state.copy_.add(value);
        handleCrossReference(state, value, value);
      }
      return this;
    }
    delete(value) {
      if (!this.has(value)) {
        return false;
      }
      const state = this[DRAFT_STATE];
      assertUnrevoked(state);
      prepareSetCopy(state);
      markChanged(state);
      return state.copy_.delete(value) || (state.drafts_.has(value) ? state.copy_.delete(state.drafts_.get(value)) : (
        /* istanbul ignore next */
        false
      ));
    }
    clear() {
      const state = this[DRAFT_STATE];
      assertUnrevoked(state);
      if (latest(state).size) {
        if (state.copy_)
          state.copy_.clear();
        else
          state.copy_ = /* @__PURE__ */ new Set();
        markChanged(state);
      }
    }
    values() {
      const state = this[DRAFT_STATE];
      assertUnrevoked(state);
      prepareSetCopy(state);
      return state.copy_.values();
    }
    entries() {
      const state = this[DRAFT_STATE];
      assertUnrevoked(state);
      prepareSetCopy(state);
      return state.copy_.entries();
    }
    keys() {
      return this.values();
    }
    [(DRAFT_STATE, Symbol.iterator)]() {
      return this.values();
    }
    forEach(cb, thisArg) {
      const iterator = this.values();
      let result = iterator.next();
      while (!result.done) {
        cb.call(thisArg, result.value, result.value, this);
        result = iterator.next();
      }
    }
  }
  for (const name of [
    "union",
    "intersection",
    "difference",
    "symmetricDifference",
    "isSubsetOf",
    "isSupersetOf",
    "isDisjointFrom"
  ]) {
    const method = Set.prototype[name];
    if (method)
      DraftSet.prototype[name] = function(other) {
        const values = /* @__PURE__ */ new Map();
        const toOriginals = (source) => new Set(
          Array.from(source.keys(), (value) => {
            let original2 = value;
            let state;
            while (state = getProxyDraft(original2))
              original2 = state.base_;
            values.set(original2, value);
            return original2;
          })
        );
        if (other.size >= 0)
          other = toOriginals(other);
        const result = method.call(toOriginals(this), other);
        return isSet(result) ? new Set(Array.from(result, (value) => values.get(value))) : result;
      };
  }
  function proxySet_(target, parent) {
    const set2 = new DraftSet(target, parent);
    return [set2, set2[DRAFT_STATE]];
  }
  function prepareSetCopy(state) {
    if (!state.copy_) {
      state.copy_ = /* @__PURE__ */ new Set();
      state.base_.forEach((value) => {
        if (isDraftable(value)) {
          const draft = createProxy(state.scope_, value, state, value);
          state.drafts_.set(value, draft);
          state.copy_.add(draft);
        } else {
          state.copy_.add(value);
        }
      });
    }
  }
  function assertUnrevoked(state) {
    if (state.revoked_)
      die(3, JSON.stringify(latest(state)));
  }
  function fixSetContents(target) {
    if (target.type_ === 3 /* Set */ && target.copy_) {
      const copy = new Set(target.copy_);
      target.copy_.clear();
      copy.forEach((value) => {
        target.copy_.add(getValue(value));
      });
    }
  }
  loadPlugin(PluginMapSet, { proxyMap_, proxySet_, fixSetContents });
}

// src/plugins/arrayMethods.ts
function enableArrayMethods() {
  const SHIFTING_METHODS = /* @__PURE__ */ new Set(["shift", "unshift"]);
  const RESULT_RETURNING_METHODS = /* @__PURE__ */ new Set([
    "push",
    "pop",
    ...SHIFTING_METHODS
  ]);
  const REORDERING_METHODS = /* @__PURE__ */ new Set(["reverse", "sort"]);
  const MUTATING_METHODS = /* @__PURE__ */ new Set([
    ...RESULT_RETURNING_METHODS,
    ...REORDERING_METHODS,
    "splice"
  ]);
  const FIND_METHODS = /* @__PURE__ */ new Set(["find", "findLast"]);
  const NON_MUTATING_METHODS = /* @__PURE__ */ new Set([
    "filter",
    "slice",
    "concat",
    "flat",
    ...FIND_METHODS,
    "findIndex",
    "findLastIndex",
    "some",
    "every",
    "indexOf",
    "lastIndexOf",
    "includes",
    "join",
    "toString",
    "toLocaleString"
  ]);
  function isMutatingArrayMethod(method) {
    return MUTATING_METHODS.has(method);
  }
  function isNonMutatingArrayMethod(method) {
    return NON_MUTATING_METHODS.has(method);
  }
  function isArrayOperationMethod(method) {
    return isMutatingArrayMethod(method) || isNonMutatingArrayMethod(method);
  }
  function enterOperation(state, method) {
    state.operationMethod = method;
  }
  function exitOperation(state) {
    state.operationMethod = void 0;
  }
  function markArrayChanged(state) {
    markChanged(state);
    state.assigned_.set("length", true);
  }
  function markAllIndicesReassigned(state) {
    state.allIndicesReassigned_ = true;
  }
  function normalizeSliceIndex(index, length) {
    if (index < 0) {
      return Math.max(length + index, 0);
    }
    return Math.min(index, length);
  }
  function handleInsertedValues(state, startIndex, values) {
    for (let i = 0; i < values.length; i++) {
      const index = "" + (startIndex + i);
      state.assigned_.set(index, true);
      handleCrossReference(state, index, values[i]);
    }
  }
  function handleSimpleOperation(state, method, args) {
    const isInsert = method === "push" || method === "unshift";
    if (isInsert ? args.length === 0 : latest(state).length === 0) {
      return isInsert ? latest(state).length : void 0;
    }
    prepareCopy(state);
    const lengthBefore = state.copy_.length;
    const result = state.copy_[method](...args);
    markArrayChanged(state);
    if (SHIFTING_METHODS.has(method)) {
      markAllIndicesReassigned(state);
    }
    if (isInsert) {
      handleInsertedValues(state, method === "push" ? lengthBefore : 0, args);
    }
    return result;
  }
  function handleReorderingOperation(state, method, args) {
    if (latest(state).length <= 1)
      return state.draft_;
    prepareCopy(state);
    const copy = state.copy_;
    copy[method](...args);
    markAllIndicesReassigned(state);
    markChanged(state);
    return state.draft_;
  }
  function createMethodInterceptor(state, originalMethod) {
    if (FIND_METHODS.has(originalMethod)) {
      const forward = originalMethod === "find";
      return function interceptedFind(predicate, thisArg) {
        if (state.childDraft_ !== void 0)
          prepareCopy(state);
        const source = latest(state);
        const length = source.length;
        for (let i = forward ? 0 : length - 1; i >= 0 && i < length; i += forward ? 1 : -1) {
          if (predicate.call(thisArg, source[i], i, source)) {
            return state.draft_[i];
          }
        }
        return void 0;
      };
    }
    if (!isMutatingArrayMethod(originalMethod)) {
      const method = originalMethod;
      return function interceptedNonMutating(...args) {
        return handleNonMutatingOperation(state, method, args);
      };
    }
    return function interceptedMethod(...args) {
      const method = originalMethod;
      if (method === "splice") {
        const previousOperation = state.operationMethod;
        state.operationMethod = void 0;
        try {
          return Reflect.apply(Array.prototype[method], state.draft_, args);
        } finally {
          state.operationMethod = previousOperation;
        }
      }
      if (method === "pop" || method === "shift") {
        const length = latest(state).length;
        if (length > 0) {
          const previousOperation = state.operationMethod;
          state.operationMethod = void 0;
          try {
            void state.draft_[method === "pop" ? length - 1 : 0];
          } finally {
            state.operationMethod = previousOperation;
          }
        }
      }
      enterOperation(state, method);
      try {
        if (RESULT_RETURNING_METHODS.has(method)) {
          return handleSimpleOperation(state, method, args);
        }
        if (REORDERING_METHODS.has(method)) {
          return handleReorderingOperation(state, method, args);
        }
      } finally {
        exitOperation(state);
      }
    };
  }
  function handleNonMutatingOperation(state, method, args) {
    if (state.childDraft_ !== void 0)
      prepareCopy(state);
    const source = latest(state);
    if (method === "filter") {
      const predicate = args[0];
      const thisArg = args[1];
      const result = [];
      const length = source.length;
      for (let i = 0; i < length; i++) {
        if (predicate.call(thisArg, source[i], i, source)) {
          result.push(state.draft_[i]);
        }
      }
      return result;
    }
    if (method === "slice") {
      const rawStart = args[0] ?? 0;
      const rawEnd = args[1] ?? source.length;
      const start = normalizeSliceIndex(rawStart, source.length);
      const end = normalizeSliceIndex(rawEnd, source.length);
      const result = [];
      for (let i = start; i < end; i++) {
        result.push(state.draft_[i]);
      }
      return result;
    }
    return source[method](...args);
  }
  loadPlugin(PluginArrayMethods, {
    createMethodInterceptor,
    isArrayOperationMethod,
    isMutatingArrayMethod
  });
}

// src/immer.ts
var immer = new Immer2();
var produce = immer.produce;
var produceWithPatches = /* @__PURE__ */ immer.produceWithPatches.bind(immer);
var setAutoFreeze = /* @__PURE__ */ immer.setAutoFreeze.bind(immer);
var setUseStrictShallowCopy = /* @__PURE__ */ immer.setUseStrictShallowCopy.bind(immer);
var setUseStrictIteration = /* @__PURE__ */ immer.setUseStrictIteration.bind(immer);
var applyPatches = /* @__PURE__ */ immer.applyPatches.bind(immer);
var createDraft = /* @__PURE__ */ immer.createDraft.bind(immer);
var finishDraft = /* @__PURE__ */ immer.finishDraft.bind(immer);
var castDraft = (value) => value;
var castImmutable = (value) => value;

//# sourceMappingURL=immer.mjs.map

/***/ }),

/***/ "./node_modules/react-dom/client.js":
/*!******************************************!*\
  !*** ./node_modules/react-dom/client.js ***!
  \******************************************/
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {



var m = __webpack_require__(/*! react-dom */ "react-dom");
if (false) // removed by dead control flow
{} else {
  var i = m.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED;
  exports.createRoot = function(c, o) {
    i.usingClientEntryPoint = true;
    try {
      return m.createRoot(c, o);
    } finally {
      i.usingClientEntryPoint = false;
    }
  };
  exports.hydrateRoot = function(c, h, o) {
    i.usingClientEntryPoint = true;
    try {
      return m.hydrateRoot(c, h, o);
    } finally {
      i.usingClientEntryPoint = false;
    }
  };
}


/***/ }),

/***/ "./src/admin/utils/icons.js":
/*!**********************************!*\
  !*** ./src/admin/utils/icons.js ***!
  \**********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CrownIcon: () => (/* binding */ CrownIcon),
/* harmony export */   beforeAfter: () => (/* binding */ beforeAfter),
/* harmony export */   carousel3d: () => (/* binding */ carousel3d),
/* harmony export */   caseFile: () => (/* binding */ caseFile),
/* harmony export */   caseStudy: () => (/* binding */ caseStudy),
/* harmony export */   clientProofing: () => (/* binding */ clientProofing),
/* harmony export */   developerPortfolio: () => (/* binding */ developerPortfolio),
/* harmony export */   dynamicPortfolio: () => (/* binding */ dynamicPortfolio),
/* harmony export */   fashionPortfolio: () => (/* binding */ fashionPortfolio),
/* harmony export */   horizontalPortfolio: () => (/* binding */ horizontalPortfolio),
/* harmony export */   interactivePortfolio: () => (/* binding */ interactivePortfolio),
/* harmony export */   leadForm: () => (/* binding */ leadForm),
/* harmony export */   marketingPortfolio: () => (/* binding */ marketingPortfolio),
/* harmony export */   photographyPortfolio: () => (/* binding */ photographyPortfolio),
/* harmony export */   pinterestPortfolio: () => (/* binding */ pinterestPortfolio),
/* harmony export */   portfolioIcon: () => (/* binding */ portfolioIcon),
/* harmony export */   portfolioStudio: () => (/* binding */ portfolioStudio),
/* harmony export */   projectShowcase: () => (/* binding */ projectShowcase),
/* harmony export */   resumeBuilder: () => (/* binding */ resumeBuilder),
/* harmony export */   slidePortfolio: () => (/* binding */ slidePortfolio),
/* harmony export */   videoPortfolio: () => (/* binding */ videoPortfolio),
/* harmony export */   videoShowreel: () => (/* binding */ videoShowreel)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);

const CrownIcon = props => (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
  id: "Capa_1",
  enableBackground: "new 0 0 512.06 512.06",
  height: "25",
  viewBox: "0 0 512.06 512.06",
  width: "25",
  xmlns: "http://www.w3.org/2000/svg",
  ...props
}, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("g", null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("g", null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("g", null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  d: "m69.146 243.953 22.174-110.87c2.537-12.687 18.943-16.413 26.709-6.058l65.676 87.568c10.425 13.9-2.469 17.142-45.676 70.432-57.238-28.073-72.583-22.565-68.883-41.072z",
  fill: "#ffc34d"
}))), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("g", null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("g", null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  d: "m375.029 285.025c-43.45-52.144-57.372-56.171-46.676-70.432l65.676-87.568c7.765-10.352 24.171-6.633 26.709 6.058l22.174 110.87c3.857 19.292-14.686 14.416-67.883 41.072z",
  fill: "#f93"
}))), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("g", null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("g", null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  d: "m488.079 183.985-107.42 79.9-111.61-195.3c-2.87-5.03-7.93-7.55-13.01-7.55-5.07 0-10.15 2.52-13.03 7.55l-111.61 195.3-107.42-79.9c-11.31-8.41-26.95 2.1-23.49 15.74l41 161.3 27.14 16.33-19.52 13.67 12.38 48.7c1.69 6.64 7.68 11.3 14.54 11.3h360c6.86 0 12.85-4.66 14.54-11.3l12.38-48.7-11.92-15 19.54-15 41-161.3c3.47-13.67-12.2-24.13-23.49-15.74z",
  fill: "#ffea80"
}))), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  d: "m511.569 199.725-41 161.3-19.54 15 11.92 15-12.38 48.7c-1.69 6.64-7.68 11.3-14.54 11.3h-179.99v-389.99c5.08 0 10.14 2.52 13.01 7.55l111.61 195.3 107.42-79.9c11.29-8.39 26.96 2.07 23.49 15.74z",
  fill: "#ffc34d"
}), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("g", null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("g", null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  d: "m313.889 293.305-45-75c-2.92-4.86-7.88-7.28-12.85-7.28-4.98 0-9.97 2.44-12.87 7.28l-45 75c-2.85 4.75-2.85 10.69 0 15.44l45 75c2.92 4.86 7.9 7.28 12.87 7.28 4.97-.01 9.95-2.45 12.85-7.28l45-75c2.85-4.75 2.85-10.69 0-15.44z",
  fill: "#ff6a4d"
}))), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  d: "m313.889 308.745-45 75c-2.9 4.83-7.88 7.27-12.85 7.28v-180c4.97 0 9.93 2.42 12.85 7.28l45 75c2.85 4.75 2.85 10.69 0 15.44z",
  fill: "#f03800"
}), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("g", null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  d: "m151.029 376.025c0 8.28-6.72 15-15 15h-86.92l-7.62-30h94.54c8.28 0 15 6.72 15 15z",
  fill: "#ffc34d"
})), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("g", null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  d: "m470.569 361.025-7.62 30h-86.92c-8.28 0-15-6.72-15-15s6.72-15 15-15z",
  fill: "#f93"
}))));
const portfolioIcon = (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 640 640"
}, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  d: "M88 289.6L64.4 360.2L64.4 160C64.4 124.7 93.1 96 128.4 96L267.1 96C280.9 96 294.4 100.5 305.5 108.8L343.9 137.6C349.4 141.8 356.2 144 363.1 144L480.4 144C515.7 144 544.4 172.7 544.4 208L544.4 224L179 224C137.7 224 101 250.4 87.9 289.6zM509.8 512L131 512C98.2 512 75.1 479.9 85.5 448.8L133.5 304.8C140 285.2 158.4 272 179 272L557.8 272C590.6 272 613.7 304.1 603.3 335.2L555.3 479.2C548.8 498.8 530.4 512 509.8 512z"
}));
const developerPortfolio = (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 640 640"
}, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  d: "M64 160C64 124.7 92.7 96 128 96L512 96C547.3 96 576 124.7 576 160L576 400L512 400L512 160L128 160L128 400L64 400L64 160zM0 467.2C0 456.6 8.6 448 19.2 448L620.8 448C631.4 448 640 456.6 640 467.2C640 509.6 605.6 544 563.2 544L76.8 544C34.4 544 0 509.6 0 467.2zM281 273L250 304L281 335C290.4 344.4 290.4 359.6 281 368.9C271.6 378.2 256.4 378.3 247.1 368.9L199.1 320.9C189.7 311.5 189.7 296.3 199.1 287L247.1 239C256.5 229.6 271.7 229.6 281 239C290.3 248.4 290.4 263.6 281 272.9zM393 239L441 287C450.4 296.4 450.4 311.6 441 320.9L393 368.9C383.6 378.3 368.4 378.3 359.1 368.9C349.8 359.5 349.7 344.3 359.1 335L390.1 304L359.1 273C349.7 263.6 349.7 248.4 359.1 239.1C368.5 229.8 383.7 229.7 393 239.1z"
}));
const fashionPortfolio = (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 640 640"
}, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  d: "M290.4 70C288.9 66.4 285.4 64 281.5 64L262.5 64C258.6 64 255 66.4 253.6 70L232.9 121.7C229.7 129.7 218.3 129.7 215.1 121.7L194.4 70C192.9 66.4 189.4 64 185.5 64L176 64C149.5 64 128 85.5 128 112L128 320L512 320L512 112C512 85.5 490.5 64 464 64L358.5 64C354.6 64 351 66.4 349.6 70L328.9 121.7C325.7 129.7 314.3 129.7 311.1 121.7L290.4 70zM128 368L128 384C128 419.3 156.7 448 192 448L256 448L256 512C256 547.3 284.7 576 320 576C355.3 576 384 547.3 384 512L384 448L448 448C483.3 448 512 419.3 512 384L512 368L128 368zM320 528C311.2 528 304 520.8 304 512C304 503.2 311.2 496 320 496C328.8 496 336 503.2 336 512C336 520.8 328.8 528 320 528z"
}));
const marketingPortfolio = (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 640 640"
}, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  d: "M525.2 82.9C536.7 88 544 99.4 544 112L544 528C544 540.6 536.7 552 525.2 557.1C513.7 562.2 500.4 560.3 490.9 552L444.3 511.3C400.7 473.2 345.6 451 287.9 448.3L287.9 544C287.9 561.7 273.6 576 255.9 576L223.9 576C206.2 576 191.9 561.7 191.9 544L191.9 448C121.3 448 64 390.7 64 320C64 249.3 121.3 192 192 192L276.5 192C338.3 191.8 397.9 169.3 444.4 128.7L491 88C500.4 79.7 513.9 77.8 525.3 82.9zM288 384L288 384.2C358.3 386.9 425.8 412.7 480 457.6L480 182.3C425.8 227.2 358.3 253 288 255.7L288 384z"
}));
const photographyPortfolio = (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 640 640"
}, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  d: "M160 144C151.2 144 144 151.2 144 160L144 480C144 488.8 151.2 496 160 496L480 496C488.8 496 496 488.8 496 480L496 160C496 151.2 488.8 144 480 144L160 144zM96 160C96 124.7 124.7 96 160 96L480 96C515.3 96 544 124.7 544 160L544 480C544 515.3 515.3 544 480 544L160 544C124.7 544 96 515.3 96 480L96 160zM224 192C241.7 192 256 206.3 256 224C256 241.7 241.7 256 224 256C206.3 256 192 241.7 192 224C192 206.3 206.3 192 224 192zM360 264C368.5 264 376.4 268.5 380.7 275.8L460.7 411.8C465.1 419.2 465.1 428.4 460.8 435.9C456.5 443.4 448.6 448 440 448L200 448C191.1 448 182.8 443 178.7 435.1C174.6 427.2 175.2 417.6 180.3 410.3L236.3 330.3C240.8 323.9 248.1 320.1 256 320.1C263.9 320.1 271.2 323.9 275.7 330.3L292.9 354.9L339.4 275.9C343.7 268.6 351.6 264.1 360.1 264.1z"
}));
const resumeBuilder = (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 640 640"
}, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  d: "M544 144C552.8 144 560 151.2 560 160L560 480C560 488.8 552.8 496 544 496L96 496C87.2 496 80 488.8 80 480L80 160C80 151.2 87.2 144 96 144L544 144zM96 96C60.7 96 32 124.7 32 160L32 480C32 515.3 60.7 544 96 544L544 544C579.3 544 608 515.3 608 480L608 160C608 124.7 579.3 96 544 96L96 96zM240 312C270.9 312 296 286.9 296 256C296 225.1 270.9 200 240 200C209.1 200 184 225.1 184 256C184 286.9 209.1 312 240 312zM208 352C163.8 352 128 387.8 128 432C128 440.8 135.2 448 144 448L336 448C344.8 448 352 440.8 352 432C352 387.8 316.2 352 272 352L208 352zM408 208C394.7 208 384 218.7 384 232C384 245.3 394.7 256 408 256L488 256C501.3 256 512 245.3 512 232C512 218.7 501.3 208 488 208L408 208zM408 304C394.7 304 384 314.7 384 328C384 341.3 394.7 352 408 352L488 352C501.3 352 512 341.3 512 328C512 314.7 501.3 304 488 304L408 304z"
}));
const caseStudy = (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 640 640"
}, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  d: "M256 96C238.3 96 224 110.3 224 128L224 160L160 160C124.7 160 96 188.7 96 224L96 496C96 531.3 124.7 560 160 560L480 560C515.3 560 544 531.3 544 496L544 224C544 188.7 515.3 160 480 160L416 160L416 128C416 110.3 401.7 96 384 96L256 96zM272 144L368 144L368 160L272 160L272 144zM160 208L480 208C488.8 208 496 215.2 496 224L496 496C496 504.8 488.8 512 480 512L160 512C151.2 512 144 504.8 144 496L144 224C144 215.2 151.2 208 160 208zM224 424C224 437.3 213.3 448 200 448C186.7 448 176 437.3 176 424L176 376C176 362.7 186.7 352 200 352C213.3 352 224 362.7 224 376L224 424zM320 424C320 437.3 309.3 448 296 448C282.7 448 272 437.3 272 424L272 312C272 298.7 282.7 288 296 288C309.3 288 320 298.7 320 312L320 424zM416 424C416 437.3 405.3 448 392 448C378.7 448 368 437.3 368 424L368 264C368 250.7 378.7 240 392 240C405.3 240 416 250.7 416 264L416 424z"
}));
const dynamicPortfolio = (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 640 640"
}, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  d: "M112 96C85.5 96 64 117.5 64 144L64 256C64 282.5 85.5 304 112 304L240 304C266.5 304 288 282.5 288 256L288 144C288 117.5 266.5 96 240 96L112 96zM112 144L240 144L240 256L112 256L112 144zM400 96C373.5 96 352 117.5 352 144L352 256C352 282.5 373.5 304 400 304L528 304C554.5 304 576 282.5 576 256L576 144C576 117.5 554.5 96 528 96L400 96zM400 144L528 144L528 256L400 256L400 144zM64 384C64 357.5 85.5 336 112 336L240 336C266.5 336 288 357.5 288 384L288 496C288 522.5 266.5 544 240 544L112 544C85.5 544 64 522.5 64 496L64 384zM112 384L112 496L240 496L240 384L112 384zM400 336C373.5 336 352 357.5 352 384L352 496C352 522.5 373.5 544 400 544L528 544C554.5 544 576 522.5 576 496L576 384C576 357.5 554.5 336 528 336L400 336zM400 384L528 384L528 496L400 496L400 384z"
}));
const beforeAfter = (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 640 640"
}, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  d: "M128 96C92.7 96 64 124.7 64 160L64 480C64 515.3 92.7 544 128 544L512 544C547.3 544 576 515.3 576 480L576 160C576 124.7 547.3 96 512 96L128 96zM112 160C112 151.2 119.2 144 128 144L296 144L296 496L128 496C119.2 496 112 488.8 112 480L112 160zM344 496L344 144L512 144C520.8 144 528 151.2 528 160L528 480C528 488.8 520.8 496 512 496L344 496z"
}), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  d: "M320 112C331 112 340 121 340 132L340 508C340 519 331 528 320 528C309 528 300 519 300 508L300 132C300 121 309 112 320 112z"
}));
const videoShowreel = (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 640 640"
}, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  d: "M128 96C92.7 96 64 124.7 64 160L64 480C64 515.3 92.7 544 128 544L512 544C547.3 544 576 515.3 576 480L576 160C576 124.7 547.3 96 512 96L128 96zM112 160C112 151.2 119.2 144 128 144L512 144C520.8 144 528 151.2 528 160L528 480C528 488.8 520.8 496 512 496L128 496C119.2 496 112 488.8 112 480L112 160z"
}), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  d: "M244 243C244 230.7 257.4 223.1 267.9 229.4L395.6 306C405.8 312.1 405.8 326.9 395.6 333L267.9 409.6C257.4 415.9 244 408.3 244 396L244 243z"
}));
const carousel3d = (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 640 640"
}, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  d: "M320 128C337.7 128 352 142.3 352 160L352 480C352 497.7 337.7 512 320 512C302.3 512 288 497.7 288 480L288 160C288 142.3 302.3 128 320 128z"
}), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  d: "M176 176C193.7 176 208 190.3 208 208L208 432C208 449.7 193.7 464 176 464C158.3 464 144 449.7 144 432L144 208C144 190.3 158.3 176 176 176zM464 176C481.7 176 496 190.3 496 208L496 432C496 449.7 481.7 464 464 464C446.3 464 432 449.7 432 432L432 208C432 190.3 446.3 176 464 176z"
}), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  d: "M56 232C70.4 232 82 243.6 82 258L82 382C82 396.4 70.4 408 56 408C41.6 408 30 396.4 30 382L30 258C30 243.6 41.6 232 56 232zM584 232C598.4 232 610 243.6 610 258L610 382C610 396.4 598.4 408 584 408C569.6 408 558 396.4 558 382L558 258C558 243.6 569.6 232 584 232z"
}));
const videoPortfolio = (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 640 640"
}, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  d: "M96 96C78.3 96 64 110.3 64 128L64 272C64 289.7 78.3 304 96 304L336 304C353.7 304 368 289.7 368 272L368 128C368 110.3 353.7 96 336 96L96 96zM112 144L320 144L320 256L112 256L112 144zM188 172.6C188 164.9 196.4 160.2 202.9 164.2L262.6 200.6C268.8 204.4 268.8 213.4 262.6 217.2L202.9 253.6C196.4 257.6 188 252.9 188 245.2L188 172.6z"
}), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  d: "M432 96C414.3 96 400 110.3 400 128L400 272C400 289.7 414.3 304 432 304L544 304C561.7 304 576 289.7 576 272L576 128C576 110.3 561.7 96 544 96L432 96zM448 144L528 144L528 256L448 256L448 144z"
}), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  d: "M96 336C78.3 336 64 350.3 64 368L64 512C64 529.7 78.3 544 96 544L208 544C225.7 544 240 529.7 240 512L240 368C240 350.3 225.7 336 208 336L96 336zM112 384L192 384L192 496L112 496L112 384z"
}), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  d: "M304 336C286.3 336 272 350.3 272 368L272 512C272 529.7 286.3 544 304 544L544 544C561.7 544 576 529.7 576 512L576 368C576 350.3 561.7 336 544 336L304 336zM320 384L528 384L528 496L320 496L320 384z"
}));
const clientProofing = (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 640 640"
}, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  d: "M160 96C124.7 96 96 124.7 96 160L96 416C96 451.3 124.7 480 160 480L264 480C277.3 480 288 469.3 288 456C288 442.7 277.3 432 264 432L160 432C151.2 432 144 424.8 144 416L144 160C144 151.2 151.2 144 160 144L416 144C424.8 144 432 151.2 432 160L432 248C432 261.3 442.7 272 456 272C469.3 272 480 261.3 480 248L480 160C480 124.7 451.3 96 416 96L160 96zM224 256C241.7 256 256 241.7 256 224C256 206.3 241.7 192 224 192C206.3 192 192 206.3 192 224C192 241.7 206.3 256 224 256zM192 384L288 384L311 352L344 306L320 272L304 272L262 330L240 304L192 384zM453.3 345.6C431.6 323.9 396.4 323.9 374.7 345.6C353 367.3 353 402.5 374.7 424.2L456 505.5L537.3 424.2C559 402.5 559 367.3 537.3 345.6C515.6 323.9 480.4 323.9 458.7 345.6L456 348.3L453.3 345.6z"
}));
const interactivePortfolio = (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 640 640"
}, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  d: "M96 168C96 154.7 106.7 144 120 144L328 144C341.3 144 352 154.7 352 168C352 181.3 341.3 192 328 192L120 192C106.7 192 96 181.3 96 168zM96 320C96 306.7 106.7 296 120 296L264 296C277.3 296 288 306.7 288 320C288 333.3 277.3 344 264 344L120 344C106.7 344 96 333.3 96 320zM120 448L264 448C277.3 448 288 458.7 288 472C288 485.3 277.3 496 264 496L120 496C106.7 496 96 485.3 96 472C96 458.7 106.7 448 120 448zM368 256L512 256C529.7 256 544 270.3 544 288L544 400C544 417.7 529.7 432 512 432L368 432C350.3 432 336 417.7 336 400L336 288C336 270.3 350.3 256 368 256zM472 160L536 160C549.3 160 560 170.7 560 184L560 200C560 213.3 549.3 224 536 224C524.4 224 514.7 215.8 512.5 204.9L455.6 261.8C446.2 271.2 431 271.2 421.7 261.8C412.4 252.4 412.3 237.2 421.7 227.9L478.6 171C467.7 168.8 459.5 159.1 459.5 147.5L472 160z"
}));
const horizontalPortfolio = (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 640 640"
}, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  d: "M128 112C92.7 112 64 140.7 64 176L64 272C64 307.3 92.7 336 128 336L512 336C547.3 336 576 307.3 576 272L576 176C576 140.7 547.3 112 512 112L128 112zM128 160L240 160L240 288L128 288C119.2 288 112 280.8 112 272L112 176C112 167.2 119.2 160 128 160zM296 184L504 184C517.3 184 528 194.7 528 208C528 221.3 517.3 232 504 232L296 232C282.7 232 272 221.3 272 208C272 194.7 282.7 184 296 184zM296 248L424 248C437.3 248 448 258.7 448 272C448 285.3 437.3 296 424 296L296 296C282.7 296 272 285.3 272 272C272 258.7 282.7 248 296 248zM128 368C92.7 368 64 396.7 64 432L64 464C64 499.3 92.7 528 128 528L512 528C547.3 528 576 499.3 576 464L576 432C576 396.7 547.3 368 512 368L128 368z"
}));
const slidePortfolio = (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 640 640"
}, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  d: "M192 128C156.7 128 128 156.7 128 192L128 448C128 483.3 156.7 512 192 512L448 512C483.3 512 512 483.3 512 448L512 192C512 156.7 483.3 128 448 128L192 128zM176 192C176 183.2 183.2 176 192 176L448 176C456.8 176 464 183.2 464 192L464 448C464 456.8 456.8 464 448 464L192 464C183.2 464 176 456.8 176 448L176 192zM24 240C10.7 240 0 250.7 0 264L0 376C0 389.3 10.7 400 24 400L72 400L72 240L24 240zM568 240L568 400L616 400C629.3 400 640 389.3 640 376L640 264C640 250.7 629.3 240 616 240L568 240zM268 312C268 296.5 280.5 284 296 284C311.5 284 324 296.5 324 312C324 327.5 311.5 340 296 340C280.5 340 268 327.5 268 312zM232 424L408 424L360 344L316 400L296 376L232 424z"
}));
const pinterestPortfolio = (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 640 640"
}, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  d: "M144 96C117.5 96 96 117.5 96 144L96 304C96 330.5 117.5 352 144 352L240 352C266.5 352 288 330.5 288 304L288 144C288 117.5 266.5 96 240 96L144 96zM400 96C373.5 96 352 117.5 352 144L352 208C352 234.5 373.5 256 400 256L496 256C522.5 256 544 234.5 544 208L544 144C544 117.5 522.5 96 496 96L400 96zM400 304C373.5 304 352 325.5 352 352L352 496C352 522.5 373.5 544 400 544L496 544C522.5 544 544 522.5 544 496L544 352C544 325.5 522.5 304 496 304L400 304zM144 400C117.5 400 96 421.5 96 448L96 496C96 522.5 117.5 544 144 544L240 544C266.5 544 288 522.5 288 496L288 448C288 421.5 266.5 400 240 400L144 400z"
}));
const portfolioStudio = (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 640 640"
}, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  d: "M128 96C92.7 96 64 124.7 64 160L64 288C64 305.7 78.3 320 96 320L256 320C273.7 320 288 305.7 288 288L288 128C288 110.3 273.7 96 256 96L128 96zM384 96C366.3 96 352 110.3 352 128L352 192C352 209.7 366.3 224 384 224L544 224C561.7 224 576 209.7 576 192L576 160C576 124.7 547.3 96 512 96L384 96zM352 288L352 512C352 529.7 366.3 544 384 544L512 544C547.3 544 576 515.3 576 480L576 288C576 270.3 561.7 256 544 256L384 256C366.3 256 352 270.3 352 288zM96 352C78.3 352 64 366.3 64 384L64 480C64 515.3 92.7 544 128 544L256 544C273.7 544 288 529.7 288 512L288 384C288 366.3 273.7 352 256 352L96 352z"
}));
const caseFile = (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 640 640"
}, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  d: "M128 64C92.7 64 64 92.7 64 128L64 512C64 547.3 92.7 576 128 576L512 576C547.3 576 576 547.3 576 512L576 224C576 206.3 561.7 192 544 192L320 192L276.7 135.6C264.6 119.8 245.9 112 226.1 112L128 112L128 64zM176 304C176 290.7 186.7 280 200 280L440 280C453.3 280 464 290.7 464 304C464 317.3 453.3 328 440 328L200 328C186.7 328 176 317.3 176 304zM176 400C176 386.7 186.7 376 200 376L344 376C357.3 376 368 386.7 368 400C368 413.3 357.3 424 344 424L200 424C186.7 424 176 413.3 176 400zM416 352L480 352C497.7 352 512 366.3 512 384L512 448C512 465.7 497.7 480 480 480L416 480C398.3 480 384 465.7 384 448L384 384C384 366.3 398.3 352 416 352z"
}));
const leadForm = (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 640 640"
}, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  d: "M112 128C85.5 128 64 149.5 64 176C64 191.1 71.1 205.3 83.2 214.4L291.2 370.4C308.3 383.2 331.7 383.2 348.8 370.4L556.8 214.4C568.9 205.3 576 191.1 576 176C576 149.5 554.5 128 528 128L112 128zM64 260L64 448C64 483.3 92.7 512 128 512L512 512C547.3 512 576 483.3 576 448L576 260L377.6 408.8C343.5 434.4 296.5 434.4 262.4 408.8L64 260z"
}));
const projectShowcase = (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 24 24"
}, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("circle", {
  cx: "12",
  cy: "12",
  r: "9.5",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "1.5"
}), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("circle", {
  cx: "12",
  cy: "12",
  r: "5.5"
}), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("circle", {
  cx: "18.7",
  cy: "5.3",
  r: "2.2"
}));

/***/ }),

/***/ "./src/template-library/Library/Consent.js":
/*!*************************************************!*\
  !*** ./src/template-library/Library/Consent.js ***!
  \*************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/components */ "@wordpress/components");
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__);

/**
 * The Connect screen: what is shared with the template server, shown before an
 * administrator connects the online templates.
 *
 * The plugin's own copy of bpl-tools/TemplateLibrary/Components/Consent. The
 * shared one also names imports and favorites reported with usage tracking;
 * this plugin has no usage tracking and reports neither, so that line is left
 * out, and the images of an imported template are named instead. Keep the list
 * in step with includes/Templates and "External services" in readme.txt.
 * Styles come from the shared component; the icons are inline SVG, so this
 * screen loads nothing from outside.
 *
 * @param {object}   props
 * @param {object}   props.consent      { host, canGrant, termsUrl, privacyUrl }
 * @param {Function} props.onConsent    Connects (true) or disconnects (false).
 * @param {boolean}  props.consentBusy  Whether the choice is being saved.
 * @param {string}   props.consentError Message when saving failed.
 */



const svgProps = {
  xmlns: 'http://www.w3.org/2000/svg',
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
  focusable: 'false'
};
const libraryIcon = (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
  ...svgProps
}, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("rect", {
  x: "3",
  y: "3",
  width: "7",
  height: "9",
  rx: "1.5"
}), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("rect", {
  x: "14",
  y: "3",
  width: "7",
  height: "5",
  rx: "1.5"
}), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("rect", {
  x: "14",
  y: "12",
  width: "7",
  height: "9",
  rx: "1.5"
}), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("rect", {
  x: "3",
  y: "16",
  width: "7",
  height: "5",
  rx: "1.5"
}));
const linkIcon = (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
  ...svgProps
}, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  d: "M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"
}), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  d: "M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"
}));
const plugIcon = (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
  ...svgProps
}, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  d: "M9 2v5M15 2v5M6 7h12v4a6 6 0 0 1-12 0V7zM12 17v5"
}));
const layersIcon = (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
  ...svgProps
}, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  d: "m12 3 9 4.5-9 4.5-9-4.5L12 3z"
}), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  d: "m3 12 9 4.5 9-4.5"
}), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  d: "m3 16.5 9 4.5 9-4.5"
}));
const searchIcon = (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
  ...svgProps
}, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("circle", {
  cx: "11",
  cy: "11",
  r: "7"
}), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  d: "m20 20-3.5-3.5"
}));
const downloadIcon = (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
  ...svgProps
}, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  d: "M12 3v12M7 10l5 5 5-5M4 21h16"
}));
const imageIcon = (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
  ...svgProps
}, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("rect", {
  x: "3",
  y: "3",
  width: "18",
  height: "18",
  rx: "2"
}), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("circle", {
  cx: "9",
  cy: "9",
  r: "2"
}), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  d: "m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21"
}));
const shieldIcon = (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
  ...svgProps
}, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  d: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"
}), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  d: "m9 12 2 2 4-4"
}));
const lockIcon = (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
  ...svgProps
}, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("rect", {
  x: "4",
  y: "11",
  width: "16",
  height: "10",
  rx: "2"
}), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  d: "M8 11V7a4 4 0 0 1 8 0v4"
}));
const Consent = ({
  consent,
  onConsent,
  consentBusy,
  consentError
}) => {
  const {
    host = 'templates.bplugins.com',
    canGrant,
    termsUrl,
    privacyUrl
  } = consent;
  const sent = [{
    icon: plugIcon,
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Plugin name and version', 'portfolio-block')
  }, {
    icon: layersIcon,
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Template type, category and results page', 'portfolio-block')
  }, {
    icon: searchIcon,
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Your search keywords', 'portfolio-block')
  }, {
    icon: imageIcon,
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Thumbnails, loaded in your browser', 'portfolio-block'),
    note: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('The server sees your IP address, as any website does.', 'portfolio-block')
  }, {
    icon: downloadIcon,
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Images of a template you import, downloaded to your Media Library', 'portfolio-block'),
    note: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('The server sees the IP address of your site\'s server.', 'portfolio-block')
  }];
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "modalBodyCanvas"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "templatesConsent"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "templatesConsentHead"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", {
    className: "templatesConsentBadge"
  }, libraryIcon), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("h2", null, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Connect to the Template Library', 'portfolio-block')), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("p", null, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.sprintf)(/* translators: %s: The template server's host name. */
  (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Ready-made templates are loaded from %s, a service run by bPlugins. Nothing is sent to it until you connect.', 'portfolio-block'), host))), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "templatesConsentBody"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "templatesConsentList"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("h3", null, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Shared while you browse', 'portfolio-block')), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("ul", null, sent.map(({
    icon,
    label,
    note
  }) => (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("li", {
    key: label
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", {
    className: "templatesConsentItemIcon"
  }, icon), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", {
    className: "templatesConsentItemText"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", {
    className: "templatesConsentItemLabel"
  }, label), note && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", {
    className: "templatesConsentItemNote"
  }, note)))))), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("p", {
    className: "templatesConsentNever"
  }, shieldIcon, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("strong", null, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Never shared:', 'portfolio-block')), " ", (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('your site address or any of your content.', 'portfolio-block')))), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "templatesConsentActions"
  }, canGrant ? (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(react__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("button", {
    type: "button",
    className: "templatesConsentBtn",
    disabled: consentBusy,
    "aria-busy": consentBusy || undefined,
    onClick: () => onConsent(true)
  }, consentBusy ? (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.Spinner, {
    className: "bPlSpinner"
  }) : (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(react__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, linkIcon, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Connect', 'portfolio-block'))), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("p", {
    className: "templatesConsentNote"
  }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('You can disconnect at any time from the bottom of the library\'s sidebar.', 'portfolio-block'))) : (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("p", {
    className: "templatesConsentNote isLocked"
  }, lockIcon, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Only an administrator can connect the Template Library.', 'portfolio-block')), consentError && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("p", {
    className: "templatesConsentError",
    role: "alert"
  }, consentError)), (termsUrl || privacyUrl) && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("p", {
    className: "templatesConsentLinks"
  }, termsUrl && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("a", {
    href: termsUrl,
    target: "_blank",
    rel: "noopener noreferrer"
  }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Terms of service', 'portfolio-block')), termsUrl && privacyUrl && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", {
    "aria-hidden": "true"
  }, "\xB7"), privacyUrl && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("a", {
    href: privacyUrl,
    target: "_blank",
    rel: "noopener noreferrer"
  }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Privacy policy', 'portfolio-block')))));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (Consent);

/***/ }),

/***/ "./src/template-library/Library/Modal.js":
/*!***********************************************!*\
  !*** ./src/template-library/Library/Modal.js ***!
  \***********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/components */ "@wordpress/components");
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _bpl_tools_utils_icons__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../../bpl-tools/utils/icons */ "../bpl-tools/utils/icons.js");
/* harmony import */ var _Consent__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./Consent */ "./src/template-library/Library/Consent.js");
/* harmony import */ var _Sidebar__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./Sidebar */ "./src/template-library/Library/Sidebar.js");
/* harmony import */ var _Templates__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./Templates */ "./src/template-library/Library/Templates.js");









/**
 * The library's modal: header with the type tabs, then the sidebar and the
 * template gallery.
 *
 * The gallery is always there: the templates that ship with the plugin need
 * no connection. The Consent screen opens only when someone asks to connect
 * the online templates (from the sidebar), and Back returns to the gallery.
 *
 * Same markup and classes as the shared modal, so it looks the same.
 */
const Modal = props => {
  const {
    granted = true,
    logo,
    show,
    setShow,
    setTemplates,
    totalCount,
    templatesLoading,
    types = ['patterns', 'pages'],
    type,
    setType,
    category,
    setCategory,
    pageNumber,
    setPageNumber,
    modalTitle,
    perPage = 9,
    counts
  } = props;

  // Mobile: the sidebar collapses into an overlay behind a toggle bar.
  const [sidebarOpen, setSidebarOpen] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);

  // The Consent screen, opened from the sidebar's "Connect" button. Once
  // connected, the library is drawn afresh with this closed again.
  const [showConsent, setShowConsent] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const consentOpen = showConsent && !granted;
  const closeSidebar = () => setSidebarOpen(false);
  const contentRef = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)();

  // How many templates match the active category, to decide on Load More.
  const filteredTotal = () => {
    var _counts$all;
    if (!counts) return totalCount;
    if ('all' !== category) {
      var _counts$categories$ca;
      return (_counts$categories$ca = counts.categories?.[category]?.total) !== null && _counts$categories$ca !== void 0 ? _counts$categories$ca : totalCount;
    }
    return (_counts$all = counts.all) !== null && _counts$all !== void 0 ? _counts$all : totalCount;
  };
  const typeTitles = {
    patterns: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Patterns', 'portfolio-block'),
    pages: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Pages', 'portfolio-block')
  };

  // The Favorites tab always sits beside the configured types.
  const tabs = [...types.map(tabName => ({
    name: tabName,
    title: typeTitles[tabName] || (tabName || '').charAt(0).toUpperCase() + (tabName || '').slice(1)
  })), {
    name: 'favorites',
    title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Favorites', 'portfolio-block')
  }];
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    if (!show) {
      setSidebarOpen(false);
      setShowConsent(false);
      return undefined;
    }
    const onMouseDown = e => {
      if (!contentRef.current?.contains(e.target)) {
        setShow(false);
      }
    };
    const onKeyDown = e => {
      if ('Escape' === e.key) setShow(false);
    };
    document.addEventListener('mousedown', onMouseDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onMouseDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [show, setShow]);
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bPlTemplatesModal",
    style: {
      visibility: show ? 'visible' : 'hidden'
    }
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    ref: contentRef,
    role: "dialog",
    "aria-modal": "true",
    "aria-label": modalTitle,
    style: {
      marginTop: show ? '0' : '50px',
      transition: 'margin 0.5s ease-out'
    },
    className: "modalContainer"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("header", {
    className: "modalHeader"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "modalHeaderBrand"
  }, logo, " ", modalTitle), tabs.length > 1 && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "modalHeaderTypes",
    style: consentOpen ? {
      display: 'none'
    } : undefined
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.TabPanel, {
    className: "tabPanel autoTab",
    activeClass: "activeTab",
    initialTabName: types[0] || 'patterns',
    tabs: tabs,
    onSelect: tabName => {
      setType(tabName);
      setCategory('all');
      setPageNumber(1);
      setTemplates([]);
      closeSidebar();
    }
  }, () => (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(react__WEBPACK_IMPORTED_MODULE_0__.Fragment, null))), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    onClick: () => setShow(false),
    onKeyDown: e => ('Enter' === e.key || ' ' === e.key) && setShow(false),
    className: "modalHeaderClose",
    role: "button",
    "aria-label": (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Close', 'portfolio-block'),
    tabIndex: 0
  }, _bpl_tools_utils_icons__WEBPACK_IMPORTED_MODULE_3__.closeIcon)), show && consentOpen && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "modalBody"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "pfbConsentWrap"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("button", {
    type: "button",
    className: "pfbConsentBack",
    onClick: () => setShowConsent(false)
  }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('← Back to templates', 'portfolio-block')), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Consent__WEBPACK_IMPORTED_MODULE_4__["default"], {
    ...props
  }))), show && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "modalBody",
    style: consentOpen ? {
      display: 'none'
    } : undefined
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("button", {
    className: "sidebarToggle",
    onClick: () => setSidebarOpen(prev => !prev),
    "aria-expanded": sidebarOpen
  }, _bpl_tools_utils_icons__WEBPACK_IMPORTED_MODULE_3__.filterIcon, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Filters & Categories', 'portfolio-block')), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Sidebar__WEBPACK_IMPORTED_MODULE_5__["default"], {
    ...props,
    sidebarOpen,
    onShowConsent: () => setShowConsent(true)
  }), sidebarOpen && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "sidebarBackdrop",
    onClick: closeSidebar
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Templates__WEBPACK_IMPORTED_MODULE_6__["default"], {
    ...props,
    setShow
  }, 'favorites' !== type && (templatesLoading || perPage * pageNumber < filteredTotal()) ? (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "modalBodyBottom"
  }, templatesLoading ? (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.Spinner, {
    className: "bPlSpinner"
  }) : (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("button", {
    className: "templatesLoadMore",
    onClick: () => setPageNumber(prev => prev + 1)
  }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Load More', 'portfolio-block'))) : null))));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (Modal);

/***/ }),

/***/ "./src/template-library/Library/Sidebar.js":
/*!*************************************************!*\
  !*** ./src/template-library/Library/Sidebar.js ***!
  \*************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/components */ "@wordpress/components");
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _bpl_tools_Components_SafeHTML_SafeHTML__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../../bpl-tools/Components/SafeHTML/SafeHTML */ "../bpl-tools/Components/SafeHTML/SafeHTML.js");
/* harmony import */ var _bpl_tools_utils_functions__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../../../bpl-tools/utils/functions */ "../bpl-tools/utils/functions.js");
/* harmony import */ var _bpl_tools_utils_icons__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../../../bpl-tools/utils/icons */ "../bpl-tools/utils/icons.js");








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
  consentBusy
}) => {
  const handleSearch = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => (0,_bpl_tools_utils_functions__WEBPACK_IMPORTED_MODULE_4__.debounce)(sq => {
    setSearch(sq);
    setPageNumber(1);
    setTemplates([]);
  }, 600), []);
  const handleInputChange = e => handleSearch(e.target.value);
  const {
    'patterns-category': patternsCats = [],
    'pages-category': pagesCats = []
  } = main || {};
  const cats = ('pages' === type ? pagesCats : patternsCats) || [];
  const totalAll = counts ? counts.all : cats.reduce((sum, cat) => {
    var _cat$count;
    return sum + ((_cat$count = cat.count) !== null && _cat$count !== void 0 ? _cat$count : 0);
  }, 0);
  const catCount = name => counts ? counts.categories?.[name]?.total : cats.find(c => c.name === name)?.count;
  const categories = [{
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('All', 'portfolio-block'),
    name: 'all'
  }, ...cats];
  const pickCategory = name => {
    if (name === category) return; // Already active: do not clear the list without a refetch.

    setCategory(name);
    setPageNumber(1);
    setTemplates([]);
  };
  const renderCount = count => Number.isFinite(count) && count > 0 ? (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", {
    className: "catCount"
  }, count) : null;
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("aside", {
    className: `modalBodySidebar ${sidebarOpen ? 'isOpen' : ''}`
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "sidebarSearch"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    onClick: handleInputChange,
    className: "searchIconWrapper"
  }, _bpl_tools_utils_icons__WEBPACK_IMPORTED_MODULE_5__.searchIcon), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("input", {
    type: "text",
    placeholder: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Search templates…', 'portfolio-block'),
    "aria-label": (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Search templates', 'portfolio-block'),
    onChange: handleInputChange
  })), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "sidebarHeading"
  }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Categories', 'portfolio-block')), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "sidebarCategories"
  }, mainLoading ? (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bPlPlaceCenter"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.Spinner, {
    className: "bPlSpinner"
  })) : categories.map(({
    name,
    label
  }) => {
    const count = renderCount('all' === name ? totalAll : catCount(name));
    return count && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("button", {
      key: name,
      className: name === category ? 'active' : '',
      onClick: () => pickCategory(name)
    }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_bpl_tools_Components_SafeHTML_SafeHTML__WEBPACK_IMPORTED_MODULE_3__["default"], {
      className: "catLabel",
      html: label
    }), count);
  })), consent && granted && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "sidebarService"
  }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.sprintf)(/* translators: %s: The template server's host name. */
  (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Online templates load from %s.', 'portfolio-block'), consent.host || 'templates.bplugins.com'), consent.canGrant && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("button", {
    disabled: consentBusy,
    onClick: () => onConsent(false)
  }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Disconnect', 'portfolio-block'))), consent && !granted && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "sidebarService"
  }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.sprintf)(/* translators: %s: The template server's host name. */
  (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Showing the templates included with the plugin. More are available online from %s.', 'portfolio-block'), consent.host || 'templates.bplugins.com'), consent.canGrant ? (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("button", {
    onClick: onShowConsent
  }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Connect online templates', 'portfolio-block')) : (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", {
    className: "pfbConsentNote"
  }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('An administrator can connect them.', 'portfolio-block'))));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (Sidebar);

/***/ }),

/***/ "./src/template-library/Library/Templates.js":
/*!***************************************************!*\
  !*** ./src/template-library/Library/Templates.js ***!
  \***************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _wordpress_blocks__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/blocks */ "@wordpress/blocks");
/* harmony import */ var _wordpress_blocks__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_wordpress_blocks__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @wordpress/components */ "@wordpress/components");
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _bpl_tools_utils_common__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../../../bpl-tools/utils/common */ "../bpl-tools/utils/common.js");
/* harmony import */ var _bpl_tools_utils_icons__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../../../bpl-tools/utils/icons */ "../bpl-tools/utils/icons.js");








/**
 * The template gallery.
 *
 * Every template here can be imported, so each card has one action, Import,
 * which asks the plugin's PHP to prepare the markup (images are copied to the
 * Media Library) and inserts the blocks into the editor. Same markup and
 * classes as the shared gallery, so it looks the same.
 */
const Templates = ({
  type,
  setShow,
  mainLoading,
  templates,
  templatesLoading,
  children,
  nonce,
  ajaxActionImport,
  favorites,
  toggleFavorite
}) => {
  const [isLoading, setIsLoading] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const importTemplate = (ID, original_content, itemType) => {
    setIsLoading(ID);
    wp.ajax
    // Answered by this site's own PHP; the import is not reported to any server.
    .post(ajaxActionImport, {
      _wpnonce: nonce,
      original_content,
      id: ID,
      type: itemType
    }).done(res => {
      setIsLoading(false);
      if (res) {
        const content = res.replaceAll('\\"', '"').replaceAll(`\\u003cbr\\u003e`, '<br/>').replaceAll(`\\u003cstrong\\u003e`, '<strong>').replaceAll(`\\u003c/strong\\u003e`, '</strong>').replaceAll(`\\u003cem\\u003e`, '<em>').replaceAll(`\\u003c/em\\u003e`, '</em>');
        try {
          wp.data.dispatch('core/block-editor').insertBlocks((0,_wordpress_blocks__WEBPACK_IMPORTED_MODULE_2__.parse)(content));
          setShow(false);
        } catch (error) {
          // eslint-disable-next-line no-console
          console.error(error);
        }
      }
    }).fail(error => {
      // eslint-disable-next-line no-console
      console.error(error);
      setIsLoading(false);
    });
  };

  // Spinner only while a fetch runs and nothing is on screen yet, so Load
  // More keeps the gallery in place.
  const isBusy = (templatesLoading || mainLoading) && !templates?.length;
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "modalBodyCanvas"
  }, isBusy ? (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bPlPlaceCenter"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.Spinner, {
    className: "bPlSpinner"
  })) : templates?.length ? (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(react__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bPlTemplatesGallery"
  }, templates.map(item => {
    const {
      ID,
      original_content,
      title
    } = item;

    // URLs come from the template server: only http(s), never javascript: or data:.
    const preview_url = (0,_bpl_tools_utils_common__WEBPACK_IMPORTED_MODULE_4__.sanitizeURL)(item.preview_url, ['http:', 'https:']);
    const thumbnail = (0,_bpl_tools_utils_common__WEBPACK_IMPORTED_MODULE_4__.sanitizeURL)(item.thumbnail, ['http:', 'https:']);

    // On the Favorites tab items carry their own type in __type.
    const itemType = item.__type || type;
    const isFav = (favorites?.[itemType] || []).includes(ID);
    return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
      className: `template ${'pages' === itemType ? 'isPages' : ''}`,
      key: `${itemType}-${ID}`
    }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
      className: "templatePreview"
    }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
      className: "templateActions"
    }, preview_url && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("a", {
      className: "templatePreviewBtn",
      href: preview_url,
      target: "_blank",
      rel: "noreferrer",
      "aria-label": (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Preview (opens in a new tab)', 'portfolio-block')
    }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 640 640",
      "aria-hidden": "true"
    }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
      d: "M320 96C239.2 96 174.5 132.8 127.4 176.6C80.6 220.1 49.3 272 34.4 307.7C31.1 315.6 31.1 324.4 34.4 332.3C49.3 368 80.6 420 127.4 463.4C174.5 507.1 239.2 544 320 544C400.8 544 465.5 507.2 512.6 463.4C559.4 419.9 590.7 368 605.6 332.3C608.9 324.4 608.9 315.6 605.6 307.7C590.7 272 559.4 220 512.6 176.6C465.5 132.9 400.8 96 320 96zM176 320C176 240.5 240.5 176 320 176C399.5 176 464 240.5 464 320C464 399.5 399.5 464 320 464C240.5 464 176 399.5 176 320zM320 256C320 291.3 291.3 320 256 320C244.5 320 233.7 317 224.3 311.6C223.3 322.5 224.2 333.7 227.2 344.8C240.9 396 293.6 426.4 344.8 412.7C396 399 426.4 346.3 412.7 295.1C400.5 249.4 357.2 220.3 311.6 224.3C316.9 233.6 320 244.4 320 256z"
    }))), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("button", {
      className: `templateFavoriteBtn ${isFav ? 'isFav' : ''}`,
      "aria-pressed": isFav,
      "aria-label": isFav ? (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Remove from favorites', 'portfolio-block') : (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Add to favorites', 'portfolio-block'),
      onClick: () => toggleFavorite(itemType, ID)
    }, isFav ? _bpl_tools_utils_icons__WEBPACK_IMPORTED_MODULE_5__.heartFillIcon : _bpl_tools_utils_icons__WEBPACK_IMPORTED_MODULE_5__.heartIcon)), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
      className: "templateMedia"
    }, thumbnail ? (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("img", {
      src: thumbnail,
      alt: title,
      className: "templateThumbnail",
      referrerPolicy: "no-referrer"
    }) : (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
      className: "pfbTemplateNoThumb",
      "aria-hidden": "true"
    }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "1.5",
      strokeLinecap: "round",
      strokeLinejoin: "round"
    }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("rect", {
      x: "3",
      y: "3",
      width: "18",
      height: "18",
      rx: "2"
    }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
      d: "M3 9h18M9 21V9"
    }))))), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
      className: "templateFooter"
    }, title && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(react__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, preview_url ? (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("a", {
      className: "templateTitle",
      href: preview_url,
      target: "_blank",
      rel: "noreferrer"
    }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", null, title), _bpl_tools_utils_icons__WEBPACK_IMPORTED_MODULE_5__.externalIcon) : (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
      className: "templateTitle"
    }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", null, title))), original_content && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("a", {
      role: "button",
      tabIndex: 0,
      className: `templateImportBtn ${isLoading === ID ? 'disabled' : ''}`,
      onClick: () => false === isLoading && importTemplate(ID, original_content, itemType),
      onKeyDown: e => ('Enter' === e.key || ' ' === e.key) && false === isLoading && importTemplate(ID, original_content, itemType)
    }, isLoading === ID ? (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.Spinner, {
      className: "bPlSpinner"
    }) : (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(react__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, _bpl_tools_utils_icons__WEBPACK_IMPORTED_MODULE_5__.plusIcon, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Import', 'portfolio-block')))));
  })), children) : (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bPlPlaceCenter templatesNotFound"
  }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('No Templates Found!!', 'portfolio-block')));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (Templates);

/***/ }),

/***/ "./src/template-library/Library/index.js":
/*!***********************************************!*\
  !*** ./src/template-library/Library/index.js ***!
  \***********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _bpl_tools_TemplateLibrary_style_scss__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../../bpl-tools/TemplateLibrary/style.scss */ "../bpl-tools/TemplateLibrary/style.scss");
/* harmony import */ var _bpl_tools_TemplateLibrary_Components_Portal__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../../bpl-tools/TemplateLibrary/Components/Portal */ "../bpl-tools/TemplateLibrary/Components/Portal.js");
/* harmony import */ var _bpl_tools_TemplateLibrary_hooks_useTemplatesMain__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../../../bpl-tools/TemplateLibrary/hooks/useTemplatesMain */ "../bpl-tools/TemplateLibrary/hooks/useTemplatesMain.js");
/* harmony import */ var _bpl_tools_TemplateLibrary_hooks_useTemplates__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../../../bpl-tools/TemplateLibrary/hooks/useTemplates */ "../bpl-tools/TemplateLibrary/hooks/useTemplates.js");
/* harmony import */ var _bpl_tools_TemplateLibrary_hooks_useAccessCounts__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../../../bpl-tools/TemplateLibrary/hooks/useAccessCounts */ "../bpl-tools/TemplateLibrary/hooks/useAccessCounts.js");
/* harmony import */ var _bpl_tools_TemplateLibrary_hooks_useFavorites__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../../../bpl-tools/TemplateLibrary/hooks/useFavorites */ "../bpl-tools/TemplateLibrary/hooks/useFavorites.js");
/* harmony import */ var _bpl_tools_TemplateLibrary_hooks_useFavoriteTemplates__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../../../bpl-tools/TemplateLibrary/hooks/useFavoriteTemplates */ "../bpl-tools/TemplateLibrary/hooks/useFavoriteTemplates.js");
/* harmony import */ var _Modal__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./Modal */ "./src/template-library/Library/Modal.js");












/**
 * Portfolio Block's Template Library: the toolbar button and its modal.
 *
 * Built on the shared bpl-tools Template Library: its styles, its Portal and
 * its data hooks are used as they are. The parts that decide what is shown
 * (this file, Modal, Sidebar, Templates, Consent) are the plugin's
 * own, because the shared ones also serve the premium plugin and carry a
 * Free/Pro filter and a "Get Pro" button. Here every template can be imported
 * (the PHP drops the server's premium templates before answering), so there is
 * no plan filter, no badge and no upgrade link: just categories, search,
 * favorites and Import.
 *
 * The templates that ship with the plugin are always listed: they are answered
 * by this site's own PHP and need no connection. Online templates from the
 * template server are added only after an administrator connects; until then
 * the PHP asks the server nothing (see remote() in Templates.php). Connecting
 * shows the Consent screen first, with what is sent and where.
 *
 * Same AJAX actions, same favorites option and same consent flow as before,
 * so nothing a site has saved changes.
 *
 * @param {object}    props
 * @param {string}    props.prefix              Drives the favorites action ({prefix}_template_favorites).
 * @param {ReactNode} props.logo
 * @param {string}    props.buttonLabel
 * @param {string}    props.modalTitle
 * @param {string}    props.nonce
 * @param {object}    props.consent             { granted, canGrant, ajaxAction, host, termsUrl, privacyUrl }
 * @param {string}    props.ajaxActionMain
 * @param {string}    props.ajaxActionTemplates
 * @param {string}    props.ajaxActionImport
 * @param {string}    props.ajaxActionCounts
 * @param {string[]}  props.types               Tabs: 'patterns', 'pages'.
 * @param {number}    props.perPage
 */
const TemplateLibrary = props => {
  const {
    logo,
    buttonLabel,
    consent = null,
    nonce
  } = props;
  const [show, setShow] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);

  // Whether online templates are connected. The bundled ones show either way.
  const [granted, setGranted] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(!consent || !!consent.granted);
  const [consentBusy, setConsentBusy] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const [consentError, setConsentError] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)('');

  // Connects or disconnects the online templates. The PHP stores the choice and answers { granted }.
  const onConsent = allow => {
    if (!consent?.ajaxAction || consentBusy) return;
    setConsentBusy(true);
    setConsentError('');
    wp.ajax.post(consent.ajaxAction, {
      _wpnonce: nonce,
      allow: allow ? '1' : '0'
    }).done(res => {
      setConsentBusy(false);
      setGranted(!!res?.granted);
    }).fail(err => {
      setConsentBusy(false);
      setConsentError('string' === typeof err && err ? err : (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Could not save your choice. Please try again.', 'portfolio-block'));
    });
  };
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(react__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("button", {
    className: "bPlTemplatesButton",
    onClick: () => setShow(true)
  }, logo, buttonLabel), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_bpl_tools_TemplateLibrary_Components_Portal__WEBPACK_IMPORTED_MODULE_3__["default"], {
    show: show
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(Library, {
    key: granted ? 'connected' : 'bundled',
    ...props,
    show,
    setShow,
    granted,
    onConsent,
    consentBusy,
    consentError
  })));
};

/**
 * The library's data and modal, for one connection state.
 */
const Library = ({
  prefix,
  logo,
  modalTitle = (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Templates Library', 'portfolio-block'),
  nonce,
  consent = null,
  ajaxActionMain,
  ajaxActionTemplates,
  ajaxActionImport,
  ajaxActionCounts,
  types = ['patterns', 'pages'],
  perPage = 9,
  show,
  setShow,
  granted,
  onConsent,
  consentBusy,
  consentError
}) => {
  const [type, setType] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(types[0] || 'patterns');
  const [category, setCategory] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)('all');
  const [pageNumber, setPageNumber] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(1);
  const [search, setSearch] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)('');
  const [templates, setTemplates] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)([]);

  // Fetched from this site while the modal is open. The PHP adds the online
  // templates only when connected.
  const active = show;
  const isFavorites = 'favorites' === type;
  const {
    main,
    isLoading: mainLoading
  } = (0,_bpl_tools_TemplateLibrary_hooks_useTemplatesMain__WEBPACK_IMPORTED_MODULE_4__["default"])(nonce, type, ajaxActionMain, active);
  const {
    templates: fTemplates,
    totalCount,
    refetchTemplates,
    isLoading: templatesLoading
  } = (0,_bpl_tools_TemplateLibrary_hooks_useTemplates__WEBPACK_IMPORTED_MODULE_5__["default"])(nonce, type, category, pageNumber, search, ajaxActionTemplates, perPage, active && !isFavorites);

  // { all, categories: { <slug>: { total } } }, from the counts endpoint.
  const counts = (0,_bpl_tools_TemplateLibrary_hooks_useAccessCounts__WEBPACK_IMPORTED_MODULE_6__["default"])(nonce, type, active && !isFavorites, ajaxActionCounts);
  const {
    favorites,
    toggleFavorite
  } = (0,_bpl_tools_TemplateLibrary_hooks_useFavorites__WEBPACK_IMPORTED_MODULE_7__["default"])(nonce, prefix, active);
  const {
    favTemplates,
    isLoading: favLoading
  } = (0,_bpl_tools_TemplateLibrary_hooks_useFavoriteTemplates__WEBPACK_IMPORTED_MODULE_8__["default"])(nonce, ajaxActionTemplates, favorites, active && isFavorites);

  // The Favorites tab is filtered here, by category and search.
  const favVisible = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => favTemplates.filter(item => {
    if ('all' !== category && !(item.category || []).includes(category)) return false;
    if (search) {
      const q = search.toLowerCase();
      const matches = (item.title || '').toLowerCase().includes(q) || (item.category || []).some(c => c.toLowerCase().includes(q)) || (item.keywords || []).some(k => k.toLowerCase().includes(q));
      if (!matches) return false;
    }
    return true;
  }), [favTemplates, category, search]);

  // Sidebar counts for the Favorites tab, from the favorite items.
  const favCounts = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => {
    const result = {
      all: 0,
      categories: {}
    };
    favTemplates.forEach(item => {
      result.all++;
      (item.category || []).forEach(cat => {
        result.categories[cat] = result.categories[cat] || {
          total: 0
        };
        result.categories[cat].total++;
      });
    });
    return result;
  }, [favTemplates]);

  // Category list for the Favorites sidebar: only categories that hold a
  // favorite, labelled like the real taxonomy where it has the slug.
  const favMain = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => {
    const labelOf = {};
    ['patterns-category', 'pages-category'].forEach(key => {
      (main?.[key] || []).forEach(c => {
        labelOf[c.name] = c.label;
      });
    });
    return {
      'patterns-category': Object.keys(favCounts.categories).filter(name => labelOf[name]).map(name => ({
        name,
        label: labelOf[name],
        count: favCounts.categories[name].total
      }))
    };
  }, [favCounts, main]);

  // Closing resets the filters, so the next open starts clean.
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    if (!show) {
      setTemplates([]);
      setPageNumber(1);
      setType(types[0] || 'patterns');
      setCategory('all');
      setSearch('');
    }
  }, [show]);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    if (1 === pageNumber) {
      setTemplates(fTemplates);
    } else if (fTemplates.length > 0) {
      setTemplates(prev => [...prev, ...fTemplates]);
    }
  }, [fTemplates]);
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Modal__WEBPACK_IMPORTED_MODULE_9__["default"], {
    consent,
    granted,
    onConsent,
    consentBusy,
    consentError,
    logo,
    show,
    setShow,
    main: isFavorites ? favMain : main,
    mainLoading: isFavorites ? false : mainLoading,
    templates: isFavorites ? favVisible : templates,
    setTemplates,
    totalCount,
    templatesLoading: isFavorites ? favLoading : templatesLoading,
    types,
    type,
    refetchTemplates,
    setType,
    category,
    setCategory,
    counts: isFavorites ? favCounts : counts,
    pageNumber,
    setPageNumber,
    search,
    setSearch,
    nonce,
    modalTitle,
    ajaxActionImport,
    perPage,
    favorites,
    toggleFavorite
  });
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (TemplateLibrary);

/***/ }),

/***/ "./src/template-library/TemplateLibrary.js":
/*!*************************************************!*\
  !*** ./src/template-library/TemplateLibrary.js ***!
  \*************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _Library__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./Library */ "./src/template-library/Library/index.js");
/* harmony import */ var _admin_utils_icons__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../admin/utils/icons */ "./src/admin/utils/icons.js");





/**
 * `prefix` has to stay "pfb": the library builds the favourites
 * action from it as `${prefix}_template_favorites`, which is the endpoint
 * registered in includes/Templates/Templates.php.
 */
const prefix = 'pfb';

/**
 * Portfolio Block's Template Library button and modal.
 *
 * A thin wrapper: everything specific to this plugin — its name, its icon and
 * the endpoints it talks to — is passed in here, and ./Library owns the rest
 * of the behaviour.
 *
 * The nonce and the connection state arrive on `window.pfbTemplateLibrary`,
 * printed alongside this script by Templates::enqueue(). Without the nonce
 * every endpoint refuses the request, which is why it is read rather than
 * defaulted.
 *
 * The library opens on the templates that ship with the plugin, which this
 * site answers itself. Nothing is requested from the template server until an
 * administrator clicks "Connect online templates" in the sidebar and confirms
 * on the Connect screen (saved by the portfolio_block_template_consent action); the PHP
 * makes no such request before then either (WordPress.org guideline 7).
 * Disconnect, at the bottom of the sidebar, goes back to the bundled templates.
 *
 * ./Library is built on the shared bpl-tools Template Library (its styles,
 * Portal and data hooks) without its Free/Pro parts: the PHP leaves the
 * server's Pro templates out, so every template listed can be imported.
 */
const TemplateLibrary = () => {
  const {
    nonce = '',
    consent = {}
  } = window.pfbTemplateLibrary || {};
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Library__WEBPACK_IMPORTED_MODULE_2__["default"], {
    prefix: prefix,
    logo: _admin_utils_icons__WEBPACK_IMPORTED_MODULE_3__.portfolioIcon,
    buttonLabel: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Template Library', 'portfolio-block'),
    modalTitle: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Portfolio Templates', 'portfolio-block'),
    types: ['patterns'],
    ajaxActionMain: "portfolio_block_templates_main",
    ajaxActionTemplates: "portfolio_block_templates",
    ajaxActionImport: "portfolio_block_template_import",
    ajaxActionCounts: "portfolio_block_template_counts",
    nonce: nonce,
    consent: {
      granted: !!consent.granted,
      canGrant: !!consent.canGrant,
      ajaxAction: 'portfolio_block_template_consent',
      host: 'templates.bplugins.com',
      termsUrl: 'https://bplugins.com/terms-of-service/',
      privacyUrl: 'https://bplugins.com/privacy-policy/'
    }
  });
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (TemplateLibrary);

/***/ }),

/***/ "./src/template-library/style.scss":
/*!*****************************************!*\
  !*** ./src/template-library/style.scss ***!
  \*****************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ }),

/***/ "@wordpress/blocks":
/*!********************************!*\
  !*** external ["wp","blocks"] ***!
  \********************************/
/***/ ((module) => {

module.exports = window["wp"]["blocks"];

/***/ }),

/***/ "@wordpress/components":
/*!************************************!*\
  !*** external ["wp","components"] ***!
  \************************************/
/***/ ((module) => {

module.exports = window["wp"]["components"];

/***/ }),

/***/ "@wordpress/data":
/*!******************************!*\
  !*** external ["wp","data"] ***!
  \******************************/
/***/ ((module) => {

module.exports = window["wp"]["data"];

/***/ }),

/***/ "@wordpress/dom-ready":
/*!**********************************!*\
  !*** external ["wp","domReady"] ***!
  \**********************************/
/***/ ((module) => {

module.exports = window["wp"]["domReady"];

/***/ }),

/***/ "@wordpress/i18n":
/*!******************************!*\
  !*** external ["wp","i18n"] ***!
  \******************************/
/***/ ((module) => {

module.exports = window["wp"]["i18n"];

/***/ }),

/***/ "react":
/*!************************!*\
  !*** external "React" ***!
  \************************/
/***/ ((module) => {

module.exports = window["React"];

/***/ }),

/***/ "react-dom":
/*!***************************!*\
  !*** external "ReactDOM" ***!
  \***************************/
/***/ ((module) => {

module.exports = window["ReactDOM"];

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/compat get default export */
/******/ 	(() => {
/******/ 		// getDefaultExport function for compatibility with non-harmony modules
/******/ 		__webpack_require__.n = (module) => {
/******/ 			var getter = module && module.__esModule ?
/******/ 				() => (module['default']) :
/******/ 				() => (module);
/******/ 			__webpack_require__.d(getter, { a: getter });
/******/ 			return getter;
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/************************************************************************/
var __webpack_exports__ = {};
// This entry needs to be wrapped in an IIFE because it needs to be isolated against other modules in the chunk.
(() => {
/*!***************************************!*\
  !*** ./src/template-library/index.js ***!
  \***************************************/
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_data__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/data */ "@wordpress/data");
/* harmony import */ var _wordpress_data__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_data__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _wordpress_dom_ready__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/dom-ready */ "@wordpress/dom-ready");
/* harmony import */ var _wordpress_dom_ready__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_wordpress_dom_ready__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var react_dom_client__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! react-dom/client */ "./node_modules/react-dom/client.js");
/* harmony import */ var _style_scss__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./style.scss */ "./src/template-library/style.scss");
/* harmony import */ var _TemplateLibrary__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./TemplateLibrary */ "./src/template-library/TemplateLibrary.js");






const MOUNT_CLASS = 'pfbTemplateLibrary';

/**
 * Puts the Template Library button in the editor's top toolbar.
 *
 * The toolbar is React's, and it is torn down and rebuilt as the editor
 * changes mode — so the button is rendered once into a detached element and
 * that same element is re-attached whenever it goes missing. Re-rendering it
 * each time would throw away any open modal along with it.
 */
const mountTemplateLibrary = () => {
  const wrap = document.createElement('div');
  wrap.classList.add(MOUNT_CLASS);
  (0,react_dom_client__WEBPACK_IMPORTED_MODULE_3__.createRoot)(wrap).render((0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_TemplateLibrary__WEBPACK_IMPORTED_MODULE_5__["default"], null));
  (0,_wordpress_data__WEBPACK_IMPORTED_MODULE_1__.subscribe)(() => {
    // A tick behind the store, so the toolbar this reads has finished the
    // render that the change caused.
    setTimeout(() => {
      const toolbar = document.querySelector('.edit-post-header-toolbar, .editor-header__toolbar');
      if (toolbar && !toolbar.querySelector(`.${MOUNT_CLASS}`)) {
        toolbar.appendChild(wrap);
      }
    }, 1);
  });
};
_wordpress_dom_ready__WEBPACK_IMPORTED_MODULE_2___default()(mountTemplateLibrary);
})();

/******/ })()
;
//# sourceMappingURL=template-library.js.map