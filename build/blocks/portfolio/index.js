/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "../bpl-tools/Components/Background/Background.js":
/*!********************************************************!*\
  !*** ../bpl-tools/Components/Background/Background.js ***!
  \********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _wordpress_data__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/data */ "@wordpress/data");
/* harmony import */ var _wordpress_data__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_wordpress_data__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @wordpress/components */ "@wordpress/components");
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _Label_Label__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../Label/Label */ "../bpl-tools/Components/Label/Label.js");
/* harmony import */ var _BtnGroup_BtnGroup__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../BtnGroup/BtnGroup */ "../bpl-tools/Components/BtnGroup/BtnGroup.js");
/* harmony import */ var _ColorControl_ColorControl__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../ColorControl/ColorControl */ "../bpl-tools/Components/ColorControl/ColorControl.js");
/* harmony import */ var _MediaControl_MediaControl__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../MediaControl/MediaControl */ "../bpl-tools/Components/MediaControl/MediaControl.js");
/* harmony import */ var _options__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./options */ "../bpl-tools/Components/Background/options.js");
/* harmony import */ var _utils_data__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../utils/data */ "../bpl-tools/utils/data.js");

/**
 * Background Component
 * 
 * @props className (optional): '' (String)
 * @props label (optional): __('Background') (String|Node)
 * @props value (required): { type, color, gradient, image, position, attachment, repeat, size, overlayColor } (Object)
 * @props onChange (required): (Function)
 * @props defaults (optional): { type, color, gradient, image, position, attachment, repeat, size, overlayColor } (Object)
 * @props isSolid (optional): true (Boolean)
 * @props isGradient (optional): true (Boolean)
 * @props isImage (optional): true (Boolean)
 * @props gradients (optional): Array of gradients (Array)
 */




const Gradient = _wordpress_components__WEBPACK_IMPORTED_MODULE_3__.__experimentalGradientPicker || _wordpress_components__WEBPACK_IMPORTED_MODULE_3__.GradientPicker;






const Background = props => {
  const {
    className = '',
    label = (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Background', "portfolio-block"),
    value = {},
    onChange,
    defaults = {},
    isSolid = true,
    isGradient = true,
    isImage = true,
    gradients
  } = props;
  const defaultVal = {
    type: 'solid',
    color: '',
    gradient: _utils_data__WEBPACK_IMPORTED_MODULE_9__.gradient,
    image: {},
    position: 'center center',
    attachment: '',
    repeat: '',
    size: '',
    overlayColor: ''
  };
  const getDefault = property => defaults?.[property] || defaultVal[property];
  const setDefault = property => onChange({
    ...value,
    [property]: getDefault(property)
  });
  const getValue = property => value?.[property] || getDefault(property);
  const setValue = (property, val) => onChange({
    ...value,
    [property]: val
  });
  const resetValue = property => value?.[property] && value?.[property] !== getDefault(property) ? (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.Button, {
    icon: "image-rotate",
    className: "bPlResetVal",
    onClick: () => setDefault(property)
  }) : null;
  const clearImageSettings = () => {
    onChange({
      ...value,
      type: 'image',
      image: getDefault('image'),
      position: getDefault('position'),
      attachment: getDefault('attachment'),
      repeat: getDefault('repeat'),
      size: getDefault('size'),
      overlayColor: getDefault('overlayColor')
    });
  };
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.PanelRow, {
    className: `bPlDropdown ${className}`
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Label_Label__WEBPACK_IMPORTED_MODULE_4__["default"], {
    className: "mb5"
  }, label), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.Dropdown, {
    className: "bPlDropdownContainer",
    contentClassName: "bPlDropdownPopover",
    popoverProps: {
      placement: 'bottom-end'
    },
    renderToggle: ({
      isOpen,
      onToggle
    }) => (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.Button, {
      icon: "edit",
      onClick: onToggle,
      "aria-expanded": isOpen
    }),
    renderContent: () => (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(react__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.PanelRow, null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Label_Label__WEBPACK_IMPORTED_MODULE_4__["default"], {
      className: ""
    }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Type:', "portfolio-block")), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_BtnGroup_BtnGroup__WEBPACK_IMPORTED_MODULE_5__["default"], {
      value: getValue('type'),
      onChange: val => setValue('type', val),
      options: _options__WEBPACK_IMPORTED_MODULE_8__.bgTypes.filter(bgType => {
        switch (bgType.value) {
          case 'solid':
            return isSolid;
          case 'gradient':
            return isGradient;
          case 'image':
            return isImage;
          default:
            return true;
        }
      })
    })), 'solid' === getValue('type') && isSolid && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(react__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_ColorControl_ColorControl__WEBPACK_IMPORTED_MODULE_6__.ColorControl, {
      className: "mt20",
      label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Color:', "portfolio-block"),
      value: getValue('color'),
      onChange: val => setValue('color', val),
      defaultColor: getDefault('color')
    }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.Flex, {
      justify: "flex-end",
      className: "mt10"
    }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.Button, {
      variant: "tertiary",
      onClick: () => setDefault('color')
    }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Clear', "portfolio-block")))), 'gradient' === getValue('type') && isGradient && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(Gradient, {
      className: "mt20",
      value: getValue('gradient'),
      onChange: val => setValue('gradient', val),
      gradients: gradients
    }), 'image' === getValue('type') && isImage && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(react__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Label_Label__WEBPACK_IMPORTED_MODULE_4__["default"], {
      className: "mb5"
    }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Image', "portfolio-block")), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_MediaControl_MediaControl__WEBPACK_IMPORTED_MODULE_7__.InlineDetailMediaUpload, {
      types: ['image'],
      value: getValue('image'),
      onChange: val => setValue('image', val)
    }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.PanelRow, null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Label_Label__WEBPACK_IMPORTED_MODULE_4__["default"], {
      className: ""
    }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Position', "portfolio-block")), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.__experimentalAlignmentMatrixControl, {
      value: getValue('position'),
      onChange: val => setValue('position', val)
    }), resetValue('position')), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.PanelRow, null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Label_Label__WEBPACK_IMPORTED_MODULE_4__["default"], {
      className: ""
    }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Attachment:', "portfolio-block")), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.SelectControl, {
      value: getValue('attachment'),
      onChange: val => setValue('attachment', val),
      options: _options__WEBPACK_IMPORTED_MODULE_8__.attachments
    }), resetValue('attachments')), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.PanelRow, null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Label_Label__WEBPACK_IMPORTED_MODULE_4__["default"], {
      className: ""
    }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Repeat:', "portfolio-block")), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.SelectControl, {
      value: getValue('repeat'),
      onChange: val => setValue('repeat', val),
      options: _options__WEBPACK_IMPORTED_MODULE_8__.repeats
    }), resetValue('repeat')), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.PanelRow, null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Label_Label__WEBPACK_IMPORTED_MODULE_4__["default"], {
      className: ""
    }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Size:', "portfolio-block")), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.SelectControl, {
      value: getValue('size'),
      onChange: val => setValue('size', val),
      options: _options__WEBPACK_IMPORTED_MODULE_8__.sizes
    }), resetValue('size')), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_ColorControl_ColorControl__WEBPACK_IMPORTED_MODULE_6__.ColorControl, {
      className: "mt20",
      label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Overlay Color:', "portfolio-block"),
      value: getValue('overlayColor'),
      onChange: val => setValue('overlayColor', val),
      defaultColor: getDefault('overlayColor')
    }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.Flex, {
      justify: "flex-end",
      className: "mt10"
    }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.Button, {
      variant: "tertiary",
      onClick: clearImageSettings
    }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Clear', "portfolio-block")))))
  }));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((0,_wordpress_data__WEBPACK_IMPORTED_MODULE_2__.withSelect)(select => {
  const {
    gradients
  } = select('core/block-editor').getSettings();
  return {
    gradients: gradients.length > 12 ? gradients.slice(0, 12) : gradients
  };
})(Background));

/***/ }),

/***/ "../bpl-tools/Components/Background/options.js":
/*!*****************************************************!*\
  !*** ../bpl-tools/Components/Background/options.js ***!
  \*****************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   attachments: () => (/* binding */ attachments),
/* harmony export */   bgTypes: () => (/* binding */ bgTypes),
/* harmony export */   repeats: () => (/* binding */ repeats),
/* harmony export */   sizes: () => (/* binding */ sizes)
/* harmony export */ });
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__);

const bgTypes = [{
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Solid', "portfolio-block"),
  value: 'solid'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Gradient', "portfolio-block"),
  value: 'gradient'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Image', "portfolio-block"),
  value: 'image'
}];
const attachments = [{
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Default', "portfolio-block"),
  value: ''
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Initial', "portfolio-block"),
  value: 'initial'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Scroll', "portfolio-block"),
  value: 'scroll'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Fixed', "portfolio-block"),
  value: 'fixed'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Local', "portfolio-block"),
  value: 'local'
}];
const repeats = [{
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Default', "portfolio-block"),
  value: ''
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('No Repeat', "portfolio-block"),
  value: 'no-repeat'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Repeat', "portfolio-block"),
  value: 'repeat'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Repeat X', "portfolio-block"),
  value: 'repeat-x'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Repeat Y', "portfolio-block"),
  value: 'repeat-y'
}];
const sizes = [{
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Default', "portfolio-block"),
  value: ''
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Cover', "portfolio-block"),
  value: 'cover'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Auto', "portfolio-block"),
  value: 'auto'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Contain', "portfolio-block"),
  value: 'contain'
}];

/***/ }),

/***/ "../bpl-tools/Components/BoxControl/BoxControl.js":
/*!********************************************************!*\
  !*** ../bpl-tools/Components/BoxControl/BoxControl.js ***!
  \********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/components */ "@wordpress/components");
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _Label_Label__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../Label/Label */ "../bpl-tools/Components/Label/Label.js");
/* harmony import */ var _BoxControl_scss__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./BoxControl.scss */ "../bpl-tools/Components/BoxControl/BoxControl.scss");

/**
	* BoxControl Component
	*
	* @props className (optional): '' (String)
	* @props label (optional): (String)
	* @props values (optional): { top, right, bottom, left } (Object)
	* @props onChange (optional): (Function)
	* @props resetValues (optional): Values used when resetting (Object)
	* @props units (optional): Available units (Array)
	* @props sides (optional): Sides to display (Array)
	* @props style (optional): Inline style object (Object)
	* @props disableUnits (optional): false (Boolean)
	*/





const BoxControl = props => {
  const {
    label,
    values = {},
    onChange = () => {},
    resetValues,
    units,
    sides,
    style,
    className = '',
    disableUnits = false
  } = props;
  const [link, setLink] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const unitSides = sides || ['top', 'right', 'bottom', 'left'];
  const resetOption = resetValues && Object.keys(resetValues).map(key => {
    let isReset = false;
    if (Object.keys(values) && resetValues[key] !== values[key]) {
      isReset = false;
    } else {
      isReset = true;
    }
    return isReset;
  });
  const isReset = resetValues && resetOption.includes(false) && Object.keys(values)?.length > 0;
  const defaultUnits = [{
    label: 'px',
    value: 'px'
  }, {
    label: '%',
    value: '%'
  }, {
    label: 'em',
    value: 'em'
  }, {
    label: 'rem',
    value: 'rem'
  }, {
    label: 'vw',
    value: 'vw'
  }, {
    label: 'vh',
    value: 'vh'
  }];
  const handleChange = (val, dimension) => {
    if (link) {
      onChange({
        top: val,
        right: val,
        bottom: val,
        left: val
      });
    } else {
      if (sides) {
        dimension === 'horizontal' ? onChange({
          ...values,
          right: val,
          left: val
        }) : dimension === 'vertical' && onChange({
          ...values,
          top: val,
          bottom: val
        });
      } else {
        onChange({
          ...values,
          [dimension]: val
        });
      }
    }
  };
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    style: {
      ...style
    },
    className: `bPlBoxControl ${className}`
  }, label && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Label_Label__WEBPACK_IMPORTED_MODULE_2__["default"], {
    className: "mb5"
  }, label), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: `sides ${sides && sides.includes('horizontal', 'vertical') ? 'gap' : ''}`
  }, unitSides.map((val, i) => (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bplUnitControlWrapper",
    key: i
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__.__experimentalUnitControl, {
    onChange: v => handleChange(v, val),
    value: sides ? val === 'horizontal' ? values?.right : val === 'vertical' && values?.top : values?.[val],
    units: units || defaultUnits,
    disableUnits: disableUnits
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "sideLabel"
  }, val))), !sides && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("button", {
    className: `bplBoxControlLinkButton ${link ? 'activeLink' : ''}`,
    onClick: () => setLink(!link)
  }, link ? (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", {
    className: "dashicons dashicons-admin-links"
  }) : (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", {
    className: "dashicons dashicons-editor-unlink"
  })), isReset && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("button", {
    className: "bplBoxControlLinkButton",
    onClick: () => onChange(resetValues)
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", {
    className: "dashicons dashicons-image-rotate"
  }))));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (BoxControl);

/***/ }),

/***/ "../bpl-tools/Components/BoxControl/BoxControl.scss":
/*!**********************************************************!*\
  !*** ../bpl-tools/Components/BoxControl/BoxControl.scss ***!
  \**********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ }),

/***/ "../bpl-tools/Components/BtnGroup/BtnGroup.js":
/*!****************************************************!*\
  !*** ../bpl-tools/Components/BtnGroup/BtnGroup.js ***!
  \****************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/components */ "@wordpress/components");
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _Label_Label__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../Label/Label */ "../bpl-tools/Components/Label/Label.js");

/**
 * Button Group Component
 * @param {Object} props
 * @param {string} [props.className] - Additional CSS class for styling (e.g. 'mt20')
 * @param {string} [props.label=''] - Label text to display above the button group
 * @param {string} [props.labelPosition='left'] - Layout position of the label
 * @param {string} props.value - Currently selected button value
 * @param {string} [props.defaultValue=''] - Value passed to onChange when the already selected button is clicked again
 * @param {Function} props.onChange - Callback function when button selection changes
 * Receives (value, default) as parameters
 * @param {Object[]} props.options - Array of button options
 * @param {string} props.options[].value - Unique value for the button
 * @param {string} props.options[].label - Display text for the button
 * @param {string} [props.options[].icon] - Icon for the button (when isIcon is true)
 * @param {string} [props.options[].def] - Default value passed to onChange
 * @param {boolean} [props.isIcon=false] - Whether to show icons instead of text
 * @param {boolean} [props.isTextIcon=false] - Whether to show icon as text
 * @param {string} [props.size='compact'] - Button size ('compact' | 'small' | 'default')
 * @returns {JSX.Element} Button Group component
 */



const BtnGroup = props => {
  const {
    className,
    label = '',
    labelPosition = 'left',
    value,
    defaultValue = '',
    onChange,
    options,
    isIcon = false,
    isTextIcon = false,
    size = 'compact'
  } = props;
  const Buttons = ({
    className = ''
  }) => (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    role: "group",
    className: `components-button-group bPlBtnGroup ${className || ''}`
  }, Object.values(options).map(obj => {
    const {
      value: val,
      icon = '',
      label = '',
      def = ''
    } = obj;
    const isActive = value === val;
    return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__.Button, {
      key: val,
      value: val,
      label: label,
      showTooltip: true,
      tooltipPosition: "top",
      icon: isIcon ? icon : null,
      variant: isActive ? 'primary' : '',
      "aria-pressed": isActive,
      size: size,
      onClick: () => onChange(isActive ? defaultValue : val, def && def)
    }, isTextIcon ? icon : isIcon ? '' : label);
  }));
  return label ? 'left' === labelPosition ? (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__.PanelRow, {
    className: className
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Label_Label__WEBPACK_IMPORTED_MODULE_2__["default"], {
    className: ""
  }, label), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(Buttons, null)) : (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(react__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Label_Label__WEBPACK_IMPORTED_MODULE_2__["default"], null, label), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(Buttons, {
    className: className
  })) : (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(Buttons, {
    className: className
  });
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (BtnGroup);

/***/ }),

/***/ "../bpl-tools/Components/ColorControl/ColorControl.js":
/*!************************************************************!*\
  !*** ../bpl-tools/Components/ColorControl/ColorControl.js ***!
  \************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ColorControl: () => (/* binding */ ColorControl),
/* harmony export */   HexColorControl: () => (/* binding */ HexColorControl)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/components */ "@wordpress/components");
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _wordpress_data__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/data */ "@wordpress/data");
/* harmony import */ var _wordpress_data__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_wordpress_data__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _Label_Label__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../Label/Label */ "../bpl-tools/Components/Label/Label.js");
/* harmony import */ var _ColorControl_scss__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./ColorControl.scss */ "../bpl-tools/Components/ColorControl/ColorControl.scss");
/* harmony import */ var _GlobalColors_config__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../GlobalColors/config */ "../bpl-tools/GlobalColors/config.js");
/* harmony import */ var _GlobalColors_utils__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../GlobalColors/utils */ "../bpl-tools/GlobalColors/utils.js");

/**
 * @props className (optional): 'mt20' (String)
 * @props label: 'Color' (String)
 * @props value: value of color (String)
 * @props defaultColor: default color for reset color
 * @props fallback (optional): the colour an empty value renders, e.g. var(--apb-color-primary, #146EF5). Reset then empties the value.
 * @props onChange: (Function)
 * @props disableAlpha: Disable alpha of color (Boolean)
 * @props palette (optional): false keeps the classic picker, without Global Colors (Boolean)
 * @return color (String)
 */









const ThemeColors = (0,_wordpress_data__WEBPACK_IMPORTED_MODULE_2__.withSelect)(select => {
  return {
    themeColors: select('core/block-editor').getSettings().colors
  };
})(({
  isOpen,
  onClose,
  onChange,
  themeColors
}) => {
  return themeColors.length ? (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bPlThemeColors"
  }, themeColors.map(({
    color
  }) => (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    key: color,
    className: "bPlColorButtonContainer"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("button", {
    type: "button",
    className: "bPlColorButton",
    "aria-expanded": isOpen,
    style: {
      backgroundColor: color || 'transparent'
    },
    onClick: () => {
      onChange(color);
      onClose();
    }
  })))) : null;
});
const EMPTY = [];
const Swatches = ({
  label,
  action,
  colors,
  onPick
}) => colors.length ? (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
  className: "bPlColorGroup"
}, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
  className: "bPlColorGroupHead"
}, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", null, label), action), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
  className: "bPlThemeColors"
}, colors.map(({
  slug,
  name,
  color,
  saved,
  active
}) => (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__.Tooltip, {
  key: slug,
  text: name || slug
}, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
  className: `bPlColorButtonContainer ${active ? 'bPlColorActive' : ''}`
}, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("button", {
  type: "button",
  className: "bPlColorButton",
  "aria-label": name || slug,
  "aria-pressed": active,
  style: {
    backgroundColor: color
  },
  onClick: () => onPick(saved)
})))))) : null;

// Palette + Custom tabs. A palette or theme swatch saves a reference; the Custom tab saves a plain colour.
const PaletteContent = ({
  value,
  resolved,
  palette,
  themeColors,
  onChange,
  onClose,
  disableAlpha
}) => {
  const ref = (0,_GlobalColors_utils__WEBPACK_IMPORTED_MODULE_7__.parseRef)(value);
  const [tab, setTab] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(ref || !value ? 'palette' : 'custom');

  // The fallback saved with a reference is the colour at the time it was picked, so the active swatch is matched by slug.
  const global = (0,_GlobalColors_utils__WEBPACK_IMPORTED_MODULE_7__.paletteColors)(palette).map(c => ({
    ...c,
    saved: (0,_GlobalColors_utils__WEBPACK_IMPORTED_MODULE_7__.toVar)(c.slug, c.color),
    active: 'global' === ref?.type && ref.slug === c.slug
  }));
  // A theme colour whose slug WordPress would rewrite is saved as a plain colour, as before.
  const theme = themeColors.map(c => (0,_GlobalColors_utils__WEBPACK_IMPORTED_MODULE_7__.isSafeThemeSlug)(c.slug) ? {
    ...c,
    saved: (0,_GlobalColors_utils__WEBPACK_IMPORTED_MODULE_7__.toThemeVar)(c.slug, c.color),
    active: 'theme' === ref?.type && ref.slug === c.slug
  } : {
    ...c,
    saved: c.color,
    active: !ref && value === c.color
  });
  const pick = saved => {
    onChange(saved);
    onClose();
  };
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bPlColorPalette"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bPlColorTabs",
    role: "tablist"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("button", {
    type: "button",
    role: "tab",
    "aria-selected": 'palette' === tab,
    className: 'palette' === tab ? 'active' : '',
    onClick: () => setTab('palette')
  }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_3__.__)('Palette', "portfolio-block")), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("button", {
    type: "button",
    role: "tab",
    "aria-selected": 'custom' === tab,
    className: 'custom' === tab ? 'active' : '',
    onClick: () => setTab('custom')
  }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_3__.__)('Custom', "portfolio-block"))), 'palette' === tab ? (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(react__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(Swatches, {
    label: (0,_GlobalColors_config__WEBPACK_IMPORTED_MODULE_6__.getConfig)().title || (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_3__.__)('Global Colors', "portfolio-block"),
    colors: global,
    onPick: pick,
    action: (0,_GlobalColors_config__WEBPACK_IMPORTED_MODULE_6__.getConfig)().hasSidebar ? (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("button", {
      type: "button",
      className: "bPlColorCustomize",
      onClick: () => {
        onClose();
        (0,_GlobalColors_config__WEBPACK_IMPORTED_MODULE_6__.openGlobalColors)();
      }
    }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_3__.__)('Customize', "portfolio-block")) : null
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(Swatches, {
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_3__.__)('Theme Colors', "portfolio-block"),
    colors: theme,
    onPick: pick
  })) : (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__.ColorPicker, {
    color: resolved || '',
    disableAlpha: disableAlpha,
    onChangeComplete: c => onChange(`rgba(${c.rgb.r}, ${c.rgb.g}, ${c.rgb.b}, ${c.rgb.a})`)
  }));
};

// With a fallback, an empty value is the default: Reset empties it. Otherwise Reset sets defaultColor.
const ColorControlLayout = (0,react__WEBPACK_IMPORTED_MODULE_0__.forwardRef)(({
  className,
  label,
  value,
  display,
  onChange,
  defaultColor,
  fallback,
  renderContent
}, ref) => (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__.PanelRow, {
  ref: ref,
  className: className
}, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Label_Label__WEBPACK_IMPORTED_MODULE_4__["default"], {
  className: ""
}, label), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__.Dropdown, {
  className: "bPlDropdownContainer bPlColor",
  contentClassName: "bPlDropdownPopover",
  popoverProps: {
    placement: 'top-end'
  },
  renderToggle: ({
    isOpen,
    onToggle
  }) => {
    return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(react__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
      className: "bPlColorButtonContainer"
    }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("button", {
      type: "button",
      className: "bPlColorButton",
      onClick: onToggle,
      "aria-expanded": isOpen,
      style: {
        backgroundColor: display || 'transparent'
      }
    })), fallback ? value && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__.Button, {
      className: "bPlResetVal",
      icon: "image-rotate",
      label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_3__.__)('Reset', "portfolio-block"),
      onClick: () => onChange('')
    }) : defaultColor && defaultColor != value && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__.Button, {
      className: "bPlResetVal",
      icon: "image-rotate",
      label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_3__.__)('Reset', "portfolio-block"),
      onClick: () => onChange(defaultColor)
    }));
  },
  renderContent: renderContent
})));

// The swatch can show a fallback reference as it is: the browser resolves the variable like the block does.
const ClassicColorControl = (0,react__WEBPACK_IMPORTED_MODULE_0__.forwardRef)(({
  value,
  onChange,
  disableAlpha,
  ...rest
}, ref) => (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(ColorControlLayout, {
  ref: ref,
  ...rest,
  value: value,
  display: value || rest.fallback,
  onChange: onChange,
  renderContent: ({
    isOpen,
    onClose
  }) => {
    var _parseRef$fallback;
    return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(react__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__.ColorPicker, {
      color: value || ((_parseRef$fallback = (0,_GlobalColors_utils__WEBPACK_IMPORTED_MODULE_7__.parseRef)(rest.fallback)?.fallback) !== null && _parseRef$fallback !== void 0 ? _parseRef$fallback : rest.fallback) || '',
      disableAlpha: disableAlpha,
      onChangeComplete: c => onChange(`rgba(${c.rgb.r}, ${c.rgb.g}, ${c.rgb.b}, ${c.rgb.a})`)
    }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(ThemeColors, {
      isOpen,
      onClose,
      onChange
    }));
  }
}));
const PaletteColorControl = (0,react__WEBPACK_IMPORTED_MODULE_0__.forwardRef)(({
  value,
  onChange,
  disableAlpha,
  ...rest
}, ref) => {
  const {
    palette,
    isActive,
    themeColors
  } = (0,_wordpress_data__WEBPACK_IMPORTED_MODULE_2__.useSelect)(select => ({
    palette: select((0,_GlobalColors_config__WEBPACK_IMPORTED_MODULE_6__.getStore)())?.getPalette(),
    isActive: select((0,_GlobalColors_config__WEBPACK_IMPORTED_MODULE_6__.getStore)())?.isActive(),
    themeColors: select('core/block-editor')?.getSettings()?.colors || EMPTY
  }), []);
  // The picker and the preview dot need the real colour, not the reference. An empty value shows the
  // fallback it renders, and a reference resolves to the palette only while the variables are printed.
  const effective = value || rest.fallback || '';
  const resolved = (0,_GlobalColors_utils__WEBPACK_IMPORTED_MODULE_7__.resolveColor)(effective, isActive ? palette : null, themeColors);
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(ColorControlLayout, {
    ref: ref,
    ...rest,
    value: value,
    display: resolved,
    onChange: onChange,
    renderContent: ({
      onClose
    }) => (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(PaletteContent, {
      value: effective,
      resolved,
      palette,
      themeColors,
      onChange,
      onClose,
      disableAlpha
    })
  });
});

/**
 * ColorControl Component - A color picker component that supports RGBA color format
 * @component
 * @param {Object} props
 * @param {string} [props.className=''] - Additional CSS class for styling
 * @param {string} [props.label='Color:'] - Label text for the color control
 * @param {string} [props.value=''] - Current color value: RGBA, or a palette reference such as var(--apb-color-primary, #3b4bdb)
 * @param {Function} props.onChange - Callback function when color changes, receives color string as parameter
 * @param {string} [props.defaultColor] - Default color value for reset functionality
 * @param {string} [props.fallback=''] - The colour an empty value renders (often a palette reference). The control shows it
 *                                        for an empty value, and Reset empties the value instead of setting defaultColor.
 * @param {boolean} [props.disableAlpha=false] - Whether to disable alpha channel in color picker
 * @param {boolean} [props.palette=true] - Offer Global Colors when the plugin has enabled them. Pass false where the
 *                                          colour is handed to a script (chart, canvas, animation) that cannot read a CSS variable.
 * @returns {JSX.Element} ColorControl component with color picker and theme colors
 */
const ColorControl = (0,react__WEBPACK_IMPORTED_MODULE_0__.forwardRef)((props, ref) => {
  const {
    className = '',
    label = (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_3__.__)('Color:', "portfolio-block"),
    value = '',
    onChange,
    defaultColor,
    fallback = '',
    disableAlpha = false,
    palette = true
  } = props;
  const Control = palette && (0,_GlobalColors_config__WEBPACK_IMPORTED_MODULE_6__.isGlobalColorsEnabled)() ? PaletteColorControl : ClassicColorControl;
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(Control, {
    ref: ref,
    className,
    label,
    value,
    onChange,
    defaultColor,
    fallback,
    disableAlpha
  });
});
const HexColorControl = props => {
  const {
    className = '',
    label = (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_3__.__)('Color:', "portfolio-block"),
    value,
    onChange,
    defaultColor,
    disableAlpha
  } = props;
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__.PanelRow, {
    className: className
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Label_Label__WEBPACK_IMPORTED_MODULE_4__["default"], {
    className: ""
  }, label), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__.Dropdown, {
    className: "bPlDropdownContainer bPlColor",
    contentClassName: "bPlDropdownPopover",
    popoverProps: {
      placement: 'top-end'
    },
    renderToggle: ({
      isOpen,
      onToggle
    }) => (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(react__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
      className: "bPlColorButtonContainer"
    }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("button", {
      type: "button",
      className: "bPlColorButton",
      onClick: onToggle,
      "aria-expanded": isOpen,
      style: {
        backgroundColor: value || 'transparent'
      }
    })), defaultColor && defaultColor != value && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__.Button, {
      className: "bPlResetVal",
      icon: "image-rotate",
      label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_3__.__)('Reset', "portfolio-block"),
      onClick: () => onChange(defaultColor)
    })),
    renderContent: ({
      isOpen,
      onClose
    }) => (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(react__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__.ColorPicker, {
      className: "bPlColorControl",
      color: value || '',
      onChangeComplete: c => {
        const alphaToHex = disableAlpha ? '' : ('0' + Math.round(c.rgb.a * 255).toString(16)).slice(-2);
        onChange(c.hex + alphaToHex);
      },
      disableAlpha: disableAlpha
    }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(ThemeColors, {
      isOpen,
      onClose,
      onChange
    }))
  }));
};

/***/ }),

/***/ "../bpl-tools/Components/ColorControl/ColorControl.scss":
/*!**************************************************************!*\
  !*** ../bpl-tools/Components/ColorControl/ColorControl.scss ***!
  \**************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ }),

/***/ "../bpl-tools/Components/ColorsControl/ColorsControl.js":
/*!**************************************************************!*\
  !*** ../bpl-tools/Components/ColorsControl/ColorsControl.js ***!
  \**************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _wordpress_data__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/data */ "@wordpress/data");
/* harmony import */ var _wordpress_data__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_wordpress_data__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @wordpress/components */ "@wordpress/components");
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _Label_Label__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../Label/Label */ "../bpl-tools/Components/Label/Label.js");
/* harmony import */ var _BtnGroup_BtnGroup__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../BtnGroup/BtnGroup */ "../bpl-tools/Components/BtnGroup/BtnGroup.js");
/* harmony import */ var _ColorControl_ColorControl__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../ColorControl/ColorControl */ "../bpl-tools/Components/ColorControl/ColorControl.js");
/* harmony import */ var _utils_options__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../utils/options */ "../bpl-tools/utils/options.js");
/* harmony import */ var _utils_data__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../utils/data */ "../bpl-tools/utils/data.js");

/**
 * ColorsControl Component
 * 
 * @props className (optional): '' (String)
 * @props label (optional): __('Colors:') (String|Node)
 * @props labelPosition (optional): 'left' (String)
 * @props value (required): { color, bgType, bg, gradient } (Object)
 * @props onChange (required): (Function)
 * @props defaults (optional): { color, bgType, bg, gradient } (Object)
 * @props fallbacks (optional): { color, bg } the colours an empty value renders, e.g. var(--apb-color-primary, #146EF5).
 *                               A property with a fallback stays empty until picked, and Reset empties it again.
 * @props gradients (optional): Array of gradient objects (Array)
 */




const Gradient = _wordpress_components__WEBPACK_IMPORTED_MODULE_3__.__experimentalGradientPicker || _wordpress_components__WEBPACK_IMPORTED_MODULE_3__.GradientPicker;





const ColorsControl = props => {
  const {
    className = '',
    label = (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Colors:', "portfolio-block"),
    labelPosition = 'left',
    value,
    onChange,
    defaults = {},
    fallbacks = {},
    gradients
  } = props;
  const defaultVal = {
    color: '#333',
    bgType: 'solid',
    bg: '',
    gradient: _utils_data__WEBPACK_IMPORTED_MODULE_8__.gradient
  };
  const getDefault = property => defaults?.[property] || defaultVal[property];
  const getFallback = property => fallbacks?.[property] || '';

  // A property with a fallback keeps its empty value; the fallback is only what it shows.
  const getValue = property => value?.[property] || (getFallback(property) ? '' : getDefault(property));
  const getShown = property => getValue(property) || getFallback(property);
  const setValue = (property, val) => onChange({
    ...value,
    [property]: val
  });
  const finalLabel = (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(react__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, label, " ", (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.ColorIndicator, {
    colorValue: getShown('color')
  }), " ", (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.ColorIndicator, {
    colorValue: getShown('gradient' === getValue('bgType') ? 'gradient' : 'bg')
  }));
  return 'left' === labelPosition ? (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.PanelRow, {
    className: `bPlDropdown ${className}`
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Label_Label__WEBPACK_IMPORTED_MODULE_4__["default"], {
    className: ""
  }, finalLabel), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(ColorDropdown, {
    getValue,
    setValue,
    getDefault,
    getFallback,
    gradients,
    bgTypes: _utils_options__WEBPACK_IMPORTED_MODULE_7__.bgTypes
  })) : (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(react__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Label_Label__WEBPACK_IMPORTED_MODULE_4__["default"], null, finalLabel), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(ColorDropdown, {
    getValue,
    setValue,
    getDefault,
    getFallback,
    gradients,
    bgTypes: _utils_options__WEBPACK_IMPORTED_MODULE_7__.bgTypes
  }));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((0,_wordpress_data__WEBPACK_IMPORTED_MODULE_2__.withSelect)(select => {
  const {
    gradients
  } = select('core/block-editor').getSettings();
  return {
    gradients: gradients.length > 12 ? gradients.slice(0, 12) : gradients
  };
})(ColorsControl));
const ColorDropdown = ({
  getValue,
  setValue,
  getDefault,
  getFallback,
  gradients,
  bgTypes
}) => (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.Dropdown, {
  className: "bPlDropdownContainer",
  contentClassName: "bPlDropdownPopover",
  popoverProps: {
    placement: 'bottom-end'
  },
  renderToggle: ({
    isOpen,
    onToggle
  }) => (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.Button, {
    icon: "edit",
    onClick: onToggle,
    "aria-expanded": isOpen
  }),
  renderContent: () => (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(react__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_ColorControl_ColorControl__WEBPACK_IMPORTED_MODULE_6__.ColorControl, {
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Color:', "portfolio-block"),
    value: getValue('color'),
    onChange: val => setValue('color', val),
    defaultColor: getDefault('color'),
    fallback: getFallback('color')
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.PanelRow, {
    className: "mt20"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Label_Label__WEBPACK_IMPORTED_MODULE_4__["default"], {
    className: ""
  }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Background:', "portfolio-block")), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_BtnGroup_BtnGroup__WEBPACK_IMPORTED_MODULE_5__["default"], {
    value: getValue('bgType'),
    onChange: val => setValue('bgType', val),
    options: bgTypes,
    size: "small"
  })), 'gradient' === getValue('bgType') ? (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(Gradient, {
    value: getValue('gradient'),
    onChange: val => setValue('gradient', val),
    gradients: gradients
  }) : (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_ColorControl_ColorControl__WEBPACK_IMPORTED_MODULE_6__.ColorControl, {
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Background Color:', "portfolio-block"),
    value: getValue('bg'),
    onChange: val => setValue('bg', val),
    defaultColor: getDefault('bg'),
    fallback: getFallback('bg')
  }))
});

/***/ }),

/***/ "../bpl-tools/Components/Deprecated/BorderControl/BorderControl.js":
/*!*************************************************************************!*\
  !*** ../bpl-tools/Components/Deprecated/BorderControl/BorderControl.js ***!
  \*************************************************************************/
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
/* harmony import */ var _Label_Label__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../Label/Label */ "../bpl-tools/Components/Label/Label.js");
/* harmony import */ var _ColorControl_ColorControl__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../ColorControl/ColorControl */ "../bpl-tools/Components/ColorControl/ColorControl.js");
/* harmony import */ var _utils_options__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../../utils/options */ "../bpl-tools/utils/options.js");

/**
 * @props className (optional): 'mt20' (String)
 * @props label: 'Border Settings' (String)
 * @props border: { width, style, color, side, radius } (Object)
 * @props onChange: (Function)
 * @props defaults (optional): { width, style, color, side, radius } (Object)
 * @props colorFallback (optional): the colour an empty colour renders, e.g. var(--apb-color-border, #0c0d3c1a). Reset then empties it.
 * @return Border Properties (Object)
 */







const BorderControl = props => {
  const {
    className = '',
    label = (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Border:', "portfolio-block"),
    value,
    onChange,
    defaults = {},
    colorFallback = ''
  } = props;
  const [radiusLinked, setRadiusLinked] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(true);
  const defaultVal = {
    width: '0px',
    style: 'solid',
    color: '',
    side: 'all',
    radius: '0px 0px 0px 0px'
  };
  const parseRadius = radiusVal => {
    if (!radiusVal) return ['0px', '0px', '0px', '0px'];
    const parts = radiusVal.trim().split(/\s+/);
    if (parts.length === 4) return parts;
    if (parts.length === 1) return [parts[0], parts[0], parts[0], parts[0]];
    return ['0px', '0px', '0px', '0px'];
  };
  const joinRadius = radiusArray => {
    return radiusArray.join(' ');
  };
  const getDefault = property => defaults?.[property] || defaultVal[property];
  const setDefault = property => onChange({
    ...value,
    [property]: getDefault(property)
  });
  const getValue = property => value?.[property] || getDefault(property);
  const setValue = (property, val) => onChange({
    ...value,
    [property]: val
  });
  const resetValue = property => (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.Button, {
    icon: "image-rotate",
    className: "bPlResetVal",
    onClick: () => setDefault(property)
  });
  const handleRadiusChange = (val, corner) => {
    const currentRadius = parseRadius(getValue('radius'));
    const cornerIndex = {
      'topLeft': 0,
      'topRight': 1,
      'bottomRight': 2,
      'bottomLeft': 3
    };
    if (radiusLinked) {
      setValue('radius', joinRadius([val, val, val, val]));
    } else {
      currentRadius[cornerIndex[corner]] = val;
      setValue('radius', joinRadius(currentRadius));
    }
  };
  const radiusValues = parseRadius(getValue('radius'));
  const defaultRadiusValues = parseRadius(getDefault('radius'));
  const isRadiusReset = radiusValues.every((val, i) => val === defaultRadiusValues[i]);
  const radiusCorners = [{
    key: 'topLeft',
    index: 0,
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Top-left', "portfolio-block")
  }, {
    key: 'topRight',
    index: 1,
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Top-right', "portfolio-block")
  }, {
    key: 'bottomRight',
    index: 2,
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Bottom-right', "portfolio-block")
  }, {
    key: 'bottomLeft',
    index: 3,
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Bottom-left', "portfolio-block")
  }];
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.PanelRow, {
    className: `bPlDropdown ${className}`
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Label_Label__WEBPACK_IMPORTED_MODULE_3__["default"], {
    className: "mt5"
  }, label), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.Dropdown, {
    className: "bPlDropdownContainer",
    contentClassName: "bPlDropdownPopover",
    popoverProps: {
      placement: 'bottom-end'
    },
    renderToggle: ({
      isOpen,
      onToggle
    }) => (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.Button, {
      icon: "edit",
      onClick: onToggle,
      "aria-expanded": isOpen
    }),
    renderContent: () => (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(react__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.PanelRow, null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.__experimentalUnitControl, {
      label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Width:', "portfolio-block"),
      labelPosition: "left",
      value: getValue('width'),
      onChange: val => setValue('width', val),
      units: [(0,_utils_options__WEBPACK_IMPORTED_MODULE_5__.pxUnit)(), (0,_utils_options__WEBPACK_IMPORTED_MODULE_5__.emUnit)()]
    }), value?.width && value?.width !== getDefault('width') && resetValue('width')), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.PanelRow, null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Label_Label__WEBPACK_IMPORTED_MODULE_3__["default"], {
      className: ""
    }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Style:', "portfolio-block")), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.SelectControl, {
      value: getValue('style'),
      onChange: val => setValue('style', val),
      options: _utils_options__WEBPACK_IMPORTED_MODULE_5__.borderStyles
    }), value?.style && value?.style !== getDefault('style') && resetValue('style')), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_ColorControl_ColorControl__WEBPACK_IMPORTED_MODULE_4__.ColorControl, {
      label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Color:', "portfolio-block"),
      value: colorFallback ? value?.color || '' : getValue('color'),
      onChange: val => setValue('color', val),
      defaultColor: getDefault('color'),
      fallback: colorFallback
    }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.PanelRow, null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Label_Label__WEBPACK_IMPORTED_MODULE_3__["default"], {
      className: ""
    }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Sides:', "portfolio-block")), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.SelectControl, {
      value: getValue('side'),
      onChange: val => setValue('side', val),
      options: _utils_options__WEBPACK_IMPORTED_MODULE_5__.sides
    }), value?.side && value?.side !== getDefault('side') && resetValue('side')), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
      className: "bPlBoxControl mt20"
    }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Label_Label__WEBPACK_IMPORTED_MODULE_3__["default"], {
      className: ""
    }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Radius:', "portfolio-block")), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
      className: "sides"
    }, radiusCorners.map(corner => (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
      className: "bplUnitControlWrapper",
      key: corner.key
    }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.__experimentalUnitControl, {
      onChange: v => handleRadiusChange(v, corner.key),
      value: radiusValues[corner.index],
      units: [(0,_utils_options__WEBPACK_IMPORTED_MODULE_5__.pxUnit)(50), (0,_utils_options__WEBPACK_IMPORTED_MODULE_5__.perUnit)(50), (0,_utils_options__WEBPACK_IMPORTED_MODULE_5__.emUnit)(3), (0,_utils_options__WEBPACK_IMPORTED_MODULE_5__.remUnit)(3)],
      isResetValueOnUnitChange: true
    }))), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("button", {
      className: `bplBoxControlLinkButton ${radiusLinked ? 'activeLink' : ''}`,
      onClick: () => setRadiusLinked(!radiusLinked)
    }, radiusLinked ? (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", {
      className: "dashicons dashicons-admin-links"
    }) : (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", {
      className: "dashicons dashicons-editor-unlink"
    })), !isRadiusReset && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("button", {
      className: "bplBoxControlLinkButton",
      onClick: () => setDefault('radius')
    }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", {
      className: "dashicons dashicons-image-rotate"
    })))))
  }));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (BorderControl);

/***/ }),

/***/ "../bpl-tools/Components/Deprecated/SpaceControl/SpaceControl.js":
/*!***********************************************************************!*\
  !*** ../bpl-tools/Components/Deprecated/SpaceControl/SpaceControl.js ***!
  \***********************************************************************/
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
/* harmony import */ var _SpaceControl_scss__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./SpaceControl.scss */ "../bpl-tools/Components/Deprecated/SpaceControl/SpaceControl.scss");
/* harmony import */ var _Label_Label__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../Label/Label */ "../bpl-tools/Components/Label/Label.js");
/* harmony import */ var _utils_options__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../../utils/options */ "../bpl-tools/utils/options.js");
/* harmony import */ var _utils_icons__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../../utils/icons */ "../bpl-tools/utils/icons.js");

/**
 * @props className (optional): 'mt20' (String)
 * @props label (optional): 'Space' (String)
 * @props space (required): {side, vertical, horizontal, top, right, bottom, left} (Object)
 * @props onChange (required): (Function)
 * @props defaults (optional): { side, vertical, horizontal, top, right, bottom, left } (Object)
 */







const SpaceControl = props => {
  const {
    className = '',
    label = (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Space:', "portfolio-block"),
    value,
    onChange,
    defaults = {}
  } = props;
  const defaultVal = {
    side: 2,
    vertical: '0px',
    horizontal: '0px',
    top: '0px',
    right: '0px',
    bottom: '0px',
    left: '0px'
  };
  const getDefault = property => defaults?.[property] || defaultVal[property];
  const getValue = property => value?.[property] || getDefault(property);
  const setValue = (property, val) => onChange({
    ...value,
    [property]: val
  });
  const getIntVal = property => parseInt(getValue(property)?.replace(/([a-z])+/g, ''));

  // Check if space property and value are equals to defaults or defaultVal
  const isObject = object => object != null && typeof object === 'object';
  const triCompare = (main, defaults, defaultVal) => {
    const mainAllKeys = Object.keys(main || {});
    const mainKeys = mainAllKeys.filter(arr => arr !== 'styles');
    const equalSpecific = (main, defaults) => {
      const mainKeys = Object.keys(main);
      for (const key of mainKeys) {
        const mainVal = main[key];
        const defaultVal = defaults[key];
        const areObjects = isObject(mainVal) && isObject(defaultVal);
        if (areObjects && !equalSpecific(mainVal, defaultVal) || !areObjects && mainVal !== defaultVal) {
          return false;
        }
      }
      return true;
    };
    for (const key of mainKeys) {
      const mainSingle = main[key];
      const defaultsSingle = defaults[key];
      const defaultValSingle = defaultVal[key];
      const areObjects1 = isObject(mainSingle) && isObject(defaultsSingle);
      const areObjects2 = isObject(mainSingle) && isObject(defaultValSingle);
      if (!defaultsSingle) {
        if (areObjects2 && !equalSpecific(mainSingle, defaultValSingle) || !areObjects2 && mainSingle !== defaultValSingle) {
          return false;
        }
      } else {
        if (areObjects1 && !equalSpecific(mainSingle, defaultsSingle) || !areObjects1 && mainSingle !== defaultsSingle) {
          return false;
        }
      }
    }
    return true;
  };
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: `bPlSpaceControl ${className}`
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.PanelRow, null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Label_Label__WEBPACK_IMPORTED_MODULE_4__["default"], {
    className: ""
  }, label), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    role: "group",
    className: "components-button-group bPlBtnGroup"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.Tooltip, {
    text: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Vertical, Horizontal', "portfolio-block"),
    placement: "top",
    position: "top"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.Button, {
    className: "side2",
    size: "small",
    isPrimary: 2 === getValue('side'),
    "aria-pressed": 2 === getValue('side'),
    onClick: () => onChange({
      ...value,
      ['side']: 2,
      ['vertical']: `${(getIntVal('top') + getIntVal('bottom')) / 2}px`,
      ['horizontal']: `${(getIntVal('left') + getIntVal('right')) / 2}px`
    })
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", {
    className: "scrollIcon"
  }, _utils_icons__WEBPACK_IMPORTED_MODULE_6__.scrollIcon), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", {
    className: "sideScrollIcon"
  }, _utils_icons__WEBPACK_IMPORTED_MODULE_6__.scrollIcon))), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.Tooltip, {
    text: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Top, Right, Bottom, Left', "portfolio-block"),
    placement: "top",
    position: "top"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.Button, {
    size: "small",
    isPrimary: 4 === getValue('side'),
    "aria-pressed": 4 === getValue('side'),
    onClick: () => onChange({
      ...value,
      ['side']: 4,
      ['top']: getValue('vertical'),
      ['right']: getValue('horizontal'),
      ['bottom']: getValue('vertical'),
      ['left']: getValue('horizontal')
    })
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.Dashicon, {
    icon: "arrow-up-alt"
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.Dashicon, {
    icon: "arrow-right-alt"
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.Dashicon, {
    icon: "arrow-down-alt"
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.Dashicon, {
    icon: "arrow-left-alt"
  })))), !triCompare(value, defaults, defaultVal) && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.Button, {
    icon: "image-rotate",
    className: "bPlResetVal",
    onClick: () => {
      const obj = {
        side: getDefault('side'),
        vertical: getDefault('vertical'),
        horizontal: getDefault('horizontal'),
        top: getDefault('top'),
        right: getDefault('right'),
        bottom: getDefault('bottom'),
        left: getDefault('left')
      };
      onChange({
        ...value,
        ...obj
      });
    }
  })), 2 === getValue('side') && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.PanelRow, {
    className: "twoColumn"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.__experimentalUnitControl, {
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Top Bottom:', "portfolio-block"),
    labelPosition: "top",
    value: getValue('vertical'),
    onChange: val => setValue('vertical', val),
    units: [(0,_utils_options__WEBPACK_IMPORTED_MODULE_5__.pxUnit)(), (0,_utils_options__WEBPACK_IMPORTED_MODULE_5__.perUnit)(), (0,_utils_options__WEBPACK_IMPORTED_MODULE_5__.emUnit)(), (0,_utils_options__WEBPACK_IMPORTED_MODULE_5__.remUnit)()]
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.__experimentalUnitControl, {
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Left Right:', "portfolio-block"),
    labelPosition: "top",
    value: getValue('horizontal'),
    onChange: val => setValue('horizontal', val),
    units: [(0,_utils_options__WEBPACK_IMPORTED_MODULE_5__.pxUnit)(), (0,_utils_options__WEBPACK_IMPORTED_MODULE_5__.perUnit)(), (0,_utils_options__WEBPACK_IMPORTED_MODULE_5__.emUnit)(), (0,_utils_options__WEBPACK_IMPORTED_MODULE_5__.remUnit)()]
  })), 4 === getValue('side') && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.PanelRow, {
    className: "fourColumn"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.__experimentalUnitControl, {
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Top:', "portfolio-block"),
    labelPosition: "top",
    value: getValue('top'),
    onChange: val => setValue('top', val),
    units: [(0,_utils_options__WEBPACK_IMPORTED_MODULE_5__.pxUnit)(), (0,_utils_options__WEBPACK_IMPORTED_MODULE_5__.perUnit)(), (0,_utils_options__WEBPACK_IMPORTED_MODULE_5__.emUnit)(), (0,_utils_options__WEBPACK_IMPORTED_MODULE_5__.remUnit)()]
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.__experimentalUnitControl, {
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Right:', "portfolio-block"),
    labelPosition: "top",
    value: getValue('right'),
    onChange: val => setValue('right', val),
    units: [(0,_utils_options__WEBPACK_IMPORTED_MODULE_5__.pxUnit)(), (0,_utils_options__WEBPACK_IMPORTED_MODULE_5__.perUnit)(), (0,_utils_options__WEBPACK_IMPORTED_MODULE_5__.emUnit)(), (0,_utils_options__WEBPACK_IMPORTED_MODULE_5__.remUnit)()]
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.__experimentalUnitControl, {
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Bottom:', "portfolio-block"),
    labelPosition: "top",
    value: getValue('bottom'),
    onChange: val => setValue('bottom', val),
    units: [(0,_utils_options__WEBPACK_IMPORTED_MODULE_5__.pxUnit)(), (0,_utils_options__WEBPACK_IMPORTED_MODULE_5__.perUnit)(), (0,_utils_options__WEBPACK_IMPORTED_MODULE_5__.emUnit)(), (0,_utils_options__WEBPACK_IMPORTED_MODULE_5__.remUnit)()]
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.__experimentalUnitControl, {
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Left:', "portfolio-block"),
    labelPosition: "top",
    value: getValue('left'),
    onChange: val => setValue('left', val),
    units: [(0,_utils_options__WEBPACK_IMPORTED_MODULE_5__.pxUnit)(), (0,_utils_options__WEBPACK_IMPORTED_MODULE_5__.perUnit)(), (0,_utils_options__WEBPACK_IMPORTED_MODULE_5__.emUnit)(), (0,_utils_options__WEBPACK_IMPORTED_MODULE_5__.remUnit)()]
  })));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (SpaceControl);

/***/ }),

/***/ "../bpl-tools/Components/Deprecated/SpaceControl/SpaceControl.scss":
/*!*************************************************************************!*\
  !*** ../bpl-tools/Components/Deprecated/SpaceControl/SpaceControl.scss ***!
  \*************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ }),

/***/ "../bpl-tools/Components/Device/Device.js":
/*!************************************************!*\
  !*** ../bpl-tools/Components/Device/Device.js ***!
  \************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_compose__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/compose */ "@wordpress/compose");
/* harmony import */ var _wordpress_compose__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_compose__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _wordpress_data__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/data */ "@wordpress/data");
/* harmony import */ var _wordpress_data__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_wordpress_data__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _style_scss__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./style.scss */ "../bpl-tools/Components/Device/style.scss");

/**
 * Device Component
 *
 * @props className (optional): (String)
 * @props style (optional): Inline style object (Object)
 * @props position (optional): 'horizontal' (String): 'horizontal': every device in a row; 'vertical': only the
 *        active one, a click on it reveals the others below it, a click on one switches to it
 * @props device (optional): The active device type (String)
 * @props setDevice (optional): (Function)
 * @props onChange (optional): (Function)
 */





const Device = ({
  style,
  className = '',
  position = 'horizontal',
  device = 'desktop',
  setDevice,
  onChange = () => {}
}) => {
  const [isOpen, setIsOpen] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const ref = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null);
  const deviceValue = [{
    label: 'Desktop',
    name: 'desktop',
    icon: 'dashicons-desktop'
  }, {
    label: 'Tablet',
    name: 'tablet',
    icon: 'dashicons-tablet'
  }, {
    label: 'Mobile',
    name: 'mobile',
    icon: 'dashicons-smartphone'
  }];
  const isVertical = 'vertical' === position;
  const active = deviceValue.find(({
    name
  }) => name === (device || '').toLowerCase()) || deviceValue[0];

  // Vertical: close on outside click or Escape
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    if (!isOpen || !isVertical) return undefined;
    const doc = ref.current?.ownerDocument || document;
    const canvasIframe = doc.querySelector('iframe[name="editor-canvas"]');
    const canvasDoc = canvasIframe?.contentDocument;
    const onOutside = event => {
      if (ref.current && !ref.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    const onKey = event => {
      if ('Escape' === event.key) {
        setIsOpen(false);
      }
    };
    doc.addEventListener('mousedown', onOutside);
    doc.addEventListener('keydown', onKey);
    if (canvasDoc) {
      canvasDoc.addEventListener('mousedown', onOutside);
    }
    return () => {
      doc.removeEventListener('mousedown', onOutside);
      doc.removeEventListener('keydown', onKey);
      if (canvasDoc) {
        canvasDoc.removeEventListener('mousedown', onOutside);
      }
    };
  }, [isOpen, isVertical]);
  const handleSelect = (e, targetDevice) => {
    e.preventDefault();
    e.stopPropagation();
    if (isVertical && targetDevice.name === active.name) {
      setIsOpen(prev => !prev);
      return;
    }
    if (setDevice) {
      setDevice(targetDevice.label);
    }
    onChange(targetDevice.name);
    setIsOpen(false);
  };
  const renderButton = (item, isTrigger = false) => {
    const {
      label,
      name,
      icon
    } = item;
    const isActive = name === active.name;
    return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("button", {
      key: name,
      type: "button",
      className: `${isActive ? 'active' : ''} ${isTrigger && isOpen ? 'isOpen' : ''}`,
      "aria-label": label,
      title: label,
      "aria-expanded": isTrigger ? isOpen : undefined,
      onMouseDown: e => {
        e.stopPropagation();
      },
      onClick: e => handleSelect(e, item)
    }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", {
      className: `dashicons ${icon} ${isActive ? 'active' : ''}`
    }));
  };
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    ref: ref,
    className: `bPlDeviceControl ${isVertical ? 'bPlDeviceControlVertical' : ''} ${className}`,
    style: {
      display: isVertical ? 'inline-flex' : 'flex',
      ...style
    },
    onMouseDown: e => e.stopPropagation(),
    onClick: e => e.stopPropagation()
  }, isVertical ? (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(react__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, renderButton(active, true), isOpen && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bPlDeviceControlList"
  }, deviceValue.filter(({
    name
  }) => name !== active.name).map(item => renderButton(item, false)))) : deviceValue.map(item => renderButton(item, false)));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((0,_wordpress_compose__WEBPACK_IMPORTED_MODULE_1__.compose)((0,_wordpress_data__WEBPACK_IMPORTED_MODULE_2__.withSelect)((select, ownProps) => {
  const editor = select('core/editor');
  const editPost = select('core/edit-post');
  const getDeviceType = editor?.getDeviceType || editPost?.getDeviceType || editPost?.__experimentalGetPreviewDeviceType;
  return {
    device: ownProps.device !== undefined ? ownProps.device?.toLowerCase() : getDeviceType ? getDeviceType()?.toLowerCase() : 'desktop'
  };
}), (0,_wordpress_data__WEBPACK_IMPORTED_MODULE_2__.withDispatch)((dispatch, ownProps) => {
  return {
    setDevice(device) {
      if (ownProps.setDevice) {
        return ownProps.setDevice(device);
      }
      const editor = dispatch('core/editor');
      const editPost = dispatch('core/edit-post');
      if (editor?.setDeviceType) {
        return editor.setDeviceType(device);
      }
      if (editPost?.setDeviceType) {
        return editPost.setDeviceType(device);
      }
      if (editPost?.__experimentalSetPreviewDeviceType) {
        return editPost.__experimentalSetPreviewDeviceType(device);
      }
    }
  };
}))(Device));

/***/ }),

/***/ "../bpl-tools/Components/Device/style.scss":
/*!*************************************************!*\
  !*** ../bpl-tools/Components/Device/style.scss ***!
  \*************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ }),

/***/ "../bpl-tools/Components/HelpPanel/HelpPanel.js":
/*!******************************************************!*\
  !*** ../bpl-tools/Components/HelpPanel/HelpPanel.js ***!
  \******************************************************/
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
/* harmony import */ var _utils_icons__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../utils/icons */ "../bpl-tools/utils/icons.js");
/* harmony import */ var _HelpPanel_scss__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./HelpPanel.scss */ "../bpl-tools/Components/HelpPanel/HelpPanel.scss");

/**
	* HelpPanel Component
	*
	* @props slug (optional): The plugin/block slug (String)
	* @props docsLink (optional): URL to the documentation (String)
	*/





const HelpPanel = ({
  slug,
  docsLink
}) => {
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.PanelBody, {
    className: "bPlPanelBody bPlHelpPanel",
    title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Help', "portfolio-block"),
    initialOpen: false
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "helpItems"
  }, docsLink && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("a", {
    href: docsLink,
    target: "_blank",
    rel: "noreferrer"
  }, _utils_icons__WEBPACK_IMPORTED_MODULE_3__.bookIcon, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("p", null, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Read Documentation', "portfolio-block"))), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("a", {
    href: "https://bplugins.com/support",
    target: "_blank",
    rel: "noreferrer"
  }, _utils_icons__WEBPACK_IMPORTED_MODULE_3__.headsetIcon, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("p", null, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Contact Support', "portfolio-block"))), slug && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("a", {
    href: `https://wordpress.org/support/plugin/${slug}/reviews/#new-post`,
    target: "_blank",
    rel: "noreferrer"
  }, _utils_icons__WEBPACK_IMPORTED_MODULE_3__.starIcon, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("p", null, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Rate Plugin', "portfolio-block"))), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("a", {
    href: "https://bplugins.com/products",
    target: "_blank",
    rel: "noreferrer"
  }, _utils_icons__WEBPACK_IMPORTED_MODULE_3__.rightArrowIcon, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("p", null, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Other Plugins', "portfolio-block")))));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (HelpPanel);

/***/ }),

/***/ "../bpl-tools/Components/HelpPanel/HelpPanel.scss":
/*!********************************************************!*\
  !*** ../bpl-tools/Components/HelpPanel/HelpPanel.scss ***!
  \********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ }),

/***/ "../bpl-tools/Components/Label/Label.js":
/*!**********************************************!*\
  !*** ../bpl-tools/Components/Label/Label.js ***!
  \**********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);

/**
	* Label Component
	*
	* @props className (optional): 'mt20 mb5' (String)
	* @props htmlFor (optional): The id of the associated form element (String)
	* @props children (required): Label content (Node)
	*/

const Label = props => {
  const {
    className = 'mt20 mb5',
    htmlFor,
    children
  } = props;
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("label", {
    className: `bPlLabel ${className}`,
    htmlFor: htmlFor
  }, children);
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (Label);

/***/ }),

/***/ "../bpl-tools/Components/Mask/assets/shapes/blob.svg":
/*!***********************************************************!*\
  !*** ../bpl-tools/Components/Mask/assets/shapes/blob.svg ***!
  \***********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ReactComponent: () => (/* binding */ SvgBlob),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
var _path;
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }

var SvgBlob = function SvgBlob(props) {
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("svg", _extends({
    xmlns: "http://www.w3.org/2000/svg",
    width: 121,
    height: 89
  }, props), _path || (_path = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("path", {
    d: "M100.016 7.397c-9.77-6.177-26.708-11.063-35.59-3.684-7.442 6.177-2.38 15.204-9.416 21.59-10.6 9.614-28.159-5.442-41.858 2.632C.676 35.255-4.28 59.149 4.278 73.798c13.137 22.524 53.13 13.854 61.194 12.106 4.5-.993 53.495-12.265 55.469-42.705.957-14.946-9.841-28.78-20.925-35.802"
  })));
};

/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMjEuMDAwMiIgaGVpZ2h0PSI4OSIgdmlld0JveD0iMCAwIDEyMS4wMDAyIDg5Ij48cGF0aCBkPSJNMTAwLjAxNiw3LjM5NzJDOTAuMjQ1MiwxLjIyLDczLjMwODQtMy42NjYzLDY0LjQyNTUsMy43MTI2LDU2Ljk4MzYsOS44OSw2Mi4wNDY5LDE4LjkxNzQsNTUuMDEsMjUuMzAzMmMtMTAuNiw5LjYxMzQtMjguMTU4OS01LjQ0MjMtNDEuODU4NCwyLjYzMThDLjY3NTcsMzUuMjU0My00LjI3OTEsNTkuMTQ4OSw0LjI3ODEsNzMuNzk3NWMxMy4xMzY5LDIyLjUyNCw1My4xMywxMy44NTQxLDYxLjE5MzYsMTIuMTA2MSw0LjUwMDctLjk5MzEsNTMuNDk1My0xMi4yNjUsNTUuNDY5My00Mi43MDQzQzEyMS44OTgsMjguMjUyOCwxMTEuMSwxNC40MTg1LDEwMC4wMTYsNy4zOTcyWiIvPjwvc3ZnPg==");

/***/ }),

/***/ "../bpl-tools/Components/Mask/assets/shapes/circle.svg":
/*!*************************************************************!*\
  !*** ../bpl-tools/Components/Mask/assets/shapes/circle.svg ***!
  \*************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ReactComponent: () => (/* binding */ SvgCircle),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
var _circle;
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }

var SvgCircle = function SvgCircle(props) {
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("svg", _extends({
    xmlns: "http://www.w3.org/2000/svg",
    width: 89,
    height: 89
  }, props), _circle || (_circle = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("circle", {
    cx: 44.5,
    cy: 44.5,
    r: 44.5
  })));
};

/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4OSIgaGVpZ2h0PSI4OSIgdmlld0JveD0iMCAwIDg5IDg5Ij48Y2lyY2xlIGN4PSI0NC41IiBjeT0iNDQuNSIgcj0iNDQuNSIvPjwvc3ZnPg==");

/***/ }),

/***/ "../bpl-tools/Components/Mask/assets/shapes/flower.svg":
/*!*************************************************************!*\
  !*** ../bpl-tools/Components/Mask/assets/shapes/flower.svg ***!
  \*************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ReactComponent: () => (/* binding */ SvgFlower),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
var _path;
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }

var SvgFlower = function SvgFlower(props) {
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("svg", _extends({
    xmlns: "http://www.w3.org/2000/svg",
    width: 89,
    height: 89
  }, props), _path || (_path = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("path", {
    d: "m76.133 44.475 6.33-6.328a22.349 22.349 0 0 0-31.613-31.6l-6.318 6.318-6.372-6.318a22.352 22.352 0 1 0-31.612 31.61l6.318 6.318-6.318 6.372a22.352 22.352 0 0 0 31.612 31.61l6.318-6.318 6.372 6.253a22.349 22.349 0 0 0 31.612-31.6Z"
  })));
};

/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4OSIgaGVpZ2h0PSI4OSIgdmlld0JveD0iMCAwIDg5IDg5Ij48cGF0aCBkPSJNNzYuMTMzMiw0NC40NzUybDYuMzI4OS02LjMyODVBMjIuMzQ4NiwyMi4zNDg2LDAsMCwwLDUwLjg1LDYuNTQ3NEw0NC41MzIsMTIuODY1MSwzOC4xNiw2LjU0NzRhMjIuMzUyNCwyMi4zNTI0LDAsMSwwLTMxLjYxMiwzMS42MWw2LjMxODEsNi4zMTc3TDYuNTQ3OCw1MC44NDdhMjIuMzUyNCwyMi4zNTI0LDAsMCwwLDMxLjYxMiwzMS42MWw2LjMxODEtNi4zMTc3TDUwLjg1LDgyLjM5MjJhMjIuMzQ4NiwyMi4zNDg2LDAsMCwwLDMxLjYxMi0zMS41OTkzWiIvPjwvc3ZnPg==");

/***/ }),

/***/ "../bpl-tools/Components/Mask/assets/shapes/hexagon.svg":
/*!**************************************************************!*\
  !*** ../bpl-tools/Components/Mask/assets/shapes/hexagon.svg ***!
  \**************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ReactComponent: () => (/* binding */ SvgHexagon),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
var _path;
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }

var SvgHexagon = function SvgHexagon(props) {
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("svg", _extends({
    xmlns: "http://www.w3.org/2000/svg",
    width: 103,
    height: 89
  }, props), _path || (_path = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("path", {
    d: "M77.211 0H25.752L0 44.505 25.752 89h51.46L103 44.505ZM61.77 62.261H41.222L30.939 44.504 41.222 26.74h20.547l10.283 17.766Z"
  })));
};

/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDMiIGhlaWdodD0iODkiIHZpZXdCb3g9IjAgMCAxMDMgODkiPjxwYXRoIGQ9Ik03Ny4yMTE0LDBIMjUuNzUyM0wwLDQ0LjUwNDUsMjUuNzUyMyw4OUg3Ny4yMTE0TDEwMyw0NC41MDQ1Wk02MS43NjkxLDYyLjI2MUg0MS4yMjE4TDMwLjkzOTEsNDQuNTA0NSw0MS4yMjE4LDI2LjczOUg2MS43NjkxTDcyLjA1MTksNDQuNTA0NVoiLz48L3N2Zz4=");

/***/ }),

/***/ "../bpl-tools/Components/Mask/assets/shapes/sketch.svg":
/*!*************************************************************!*\
  !*** ../bpl-tools/Components/Mask/assets/shapes/sketch.svg ***!
  \*************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ReactComponent: () => (/* binding */ SvgSketch),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
var _path;
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }

var SvgSketch = function SvgSketch(props) {
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("svg", _extends({
    xmlns: "http://www.w3.org/2000/svg",
    width: 91.114,
    height: 89
  }, props), _path || (_path = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("path", {
    d: "m82.175 37.527 1.612-1.612c.948-.949-6.37-5.931-7.05-6.378a45 45 0 0 0-5.776-3.325c-.247-.115-.602-.3-.987-.478q1.781-1.897 3.586-3.771c.949-.98-6.363-5.923-7.05-6.37a44 44 0 0 0-5.76-3.332l-.293-.147 1.396-1.542c.94-1.05-6.332-5.9-7.05-6.37a44 44 0 0 0-5.76-3.34c-.54-.247-2.314-1.265-2.847-.687q-13.458 14.993-28.08 28.891c-7.844 7.45-16.567 15.58-18.11 26.87-.115.825 1.327 1.974 1.744 2.314a41 41 0 0 0 5.314 4.057 44 44 0 0 0 5.76 3.34c.64.293 2.176 1.203 2.847.686l2.074-1.558c1.45 1.859 5.97 4.72 6.671 5.175l1.489.956a257 257 0 0 0-4.435 5.622c-.91 1.188 6.263 5.862 7.05 6.37a44 44 0 0 0 5.76 3.332c.602.278 2.23 1.234 2.846.694l9.255-8.098c.825 2.568 14.569 11.63 15.672 9.972L91.06 45.362c.632-.948-4.335-5.036-8.885-7.835"
  })));
};

/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI5MS4xMTQzIiBoZWlnaHQ9Ijg4Ljk5OTkiIHZpZXdCb3g9IjAgMCA5MS4xMTQzIDg4Ljk5OTkiPjxwYXRoIGQ9Ik04Mi4xNzQ5LDM3LjUyNjZsMS42MTE5LTEuNjExOWMuOTQ4Ni0uOTQ4Ny02LjM3LTUuOTMwOS03LjA0OTItNi4zNzgyYTQ1LjE1MTYsNDUuMTUxNiwwLDAsMC01Ljc3NjYtMy4zMjQxYy0uMjQ2OC0uMTE1Ny0uNjAxNi0uMzAwOC0uOTg3Mi0uNDc4MnExLjc4MTYtMS44OTcyLDMuNTg2My0zLjc3MTNjLjk0ODYtLjk4LTYuMzYyOC01LjkyMzItNy4wNDkyLTYuMzcwNUE0NC4xNTc5LDQ0LjE1NzksMCwwLDAsNjAuNzUsMTIuMjYwNmwtLjI5My0uMTQ2NSwxLjM5NTktMS41NDI1Yy45NDA5LTEuMDQ4OS02LjMzMTktNS45LTcuMDQ5Mi02LjM3QTQ0LjIxMiw0NC4yMTIsMCwwLDAsNDkuMDQyMi44NjE2Yy0uNTQtLjI0NjctMi4zMTM3LTEuMjY0OC0yLjg0NTgtLjY4NjRRMzIuNzM4MSwxNS4xNjgyLDE4LjExNTQsMjkuMDY2Yy03Ljg0MzYsNy40NS0xNi41NjYzLDE1LjU3OTEtMTguMTA4OCwyNi44Ny0uMTE1Ny44MjUzLDEuMzI2NSwxLjk3NDQsMS43NDMsMi4zMTM4YTQwLjc5OSw0MC43OTksMCwwLDAsNS4zMTM5LDQuMDU2Nyw0NC4yMTc0LDQ0LjIxNzQsMCwwLDAsNS43NjExLDMuMzRjLjY0LjI5MzEsMi4xNzUsMS4yMDMxLDIuODQ1OS42ODY0bDIuMDc0Ny0xLjU1NzljMS40NSwxLjg1ODcsNS45Njk0LDQuNzIsNi42NzEyLDUuMTc1bDEuNDg4NS45NTY0QzI0LjQwMSw3Mi43NjQ3LDIyLjkyLDc0LjYzMTEsMjEuNDcsNzYuNTI4M2MtLjkxLDEuMTg3OCw2LjI2MjUsNS44NjE1LDcuMDQ5Miw2LjM3YTQ0LjE2MzMsNDQuMTYzMywwLDAsMCw1Ljc2MTEsMy4zMzE4Yy42MDE2LjI3NzYsMi4yMjg5LDEuMjM0LDIuODQ1OS42OTQxbDkuMjU1LTguMDk4Yy44MjUyLDIuNTY4MiwxNC41Njg3LDExLjYzLDE1LjY3MTYsOS45NzIxTDkxLjA2LDQ1LjM2MjRDOTEuNjkyLDQ0LjQxMzgsODYuNzI1Miw0MC4zMjYyLDgyLjE3NDksMzcuNTI2NloiLz48L3N2Zz4=");

/***/ }),

/***/ "../bpl-tools/Components/Mask/assets/shapes/triangle.svg":
/*!***************************************************************!*\
  !*** ../bpl-tools/Components/Mask/assets/shapes/triangle.svg ***!
  \***************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ReactComponent: () => (/* binding */ SvgTriangle),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
var _path;
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }

var SvgTriangle = function SvgTriangle(props) {
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("svg", _extends({
    xmlns: "http://www.w3.org/2000/svg",
    width: 103,
    height: 89
  }, props), _path || (_path = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("path", {
    d: "M77.255 44.505 51.5 0 25.755 44.505 0 89h103z"
  })));
};

/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDMiIGhlaWdodD0iODkiIHZpZXdCb3g9IjAgMCAxMDMgODkiPjxwb2x5Z29uIHBvaW50cz0iNzcuMjU1IDQ0LjUwNSA1MS41IDAgMjUuNzU1IDQ0LjUwNSAwIDg5IDUxLjUgODkgMTAzIDg5IDc3LjI1NSA0NC41MDUiLz48L3N2Zz4=");

/***/ }),

/***/ "../bpl-tools/Components/MediaControl/MediaControl.js":
/*!************************************************************!*\
  !*** ../bpl-tools/Components/MediaControl/MediaControl.js ***!
  \************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   InlineDetailMediaUpload: () => (/* binding */ InlineDetailMediaUpload),
/* harmony export */   InlineMediaUpload: () => (/* binding */ InlineMediaUpload),
/* harmony export */   MediaArea: () => (/* binding */ MediaArea),
/* harmony export */   MediaEditControl: () => (/* binding */ MediaEditControl),
/* harmony export */   MediaPlaceholder: () => (/* binding */ MediaPlaceholder)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/block-editor */ "@wordpress/block-editor");
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/components */ "@wordpress/components");
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _MediaControl_scss__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./MediaControl.scss */ "../bpl-tools/Components/MediaControl/MediaControl.scss");
/* harmony import */ var _Label_Label__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../Label/Label */ "../bpl-tools/Components/Label/Label.js");








/**
	* InlineMediaUpload component
	* @param {string} className - The class name of the component
	* @param {string} label - The label of the component
	* @param {string} value - The value of the component
	* @param {Array} types - The allowed types of media
	* @param {function} onChange - The function to handle changes in the component value
	* @param {string} placeholder - The placeholder text of the component
	* @returns {JSX.Element} - The MediaUpload component
	*/
const InlineMediaUpload = props => {
  const {
    className,
    label = '',
    value,
    types = ['image'],
    onChange,
    placeholder = (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_3__.__)('Enter URL', "portfolio-block")
  } = props;
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: className
  }, label && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Label_Label__WEBPACK_IMPORTED_MODULE_5__["default"], {
    className: "mb5"
  }, label), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.PanelRow, {
    className: `bPlInlineMediaUpload`
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.TextControl, {
    value: value,
    onChange: val => onChange(val),
    placeholder: placeholder
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_1__.MediaUpload, {
    allowedTypes: types,
    onSelect: val => onChange(val.url),
    render: ({
      open
    }) => (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.Button, {
      className: "button button-primary",
      onClick: open
    }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 24 24"
    }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
      d: "M7.4,10h1.59v5c0,0.55,0.45,1,1,1h4c0.55,0,1-0.45,1-1v-5h1.59c0.89,0,1.34-1.08,0.71-1.71L12.7,3.7 c-0.39-0.39-1.02-0.39-1.41,0L6.7,8.29C6.07,8.92,6.51,10,7.4,10z M5,19c0,0.55,0.45,1,1,1h12c0.55,0,1-0.45,1-1s-0.45-1-1-1H6 C5.45,18,5,18.45,5,19z"
    })))
  })));
};

/**
	* InlineMediaUpload component props
	* @typedef {Object} InlineMediaUploadProps
	* @property {string} [className] - The class name of the component
	* @property {string} [label] - The label of the component
	* @property {string} [value] - The value of the component
	* @property {Array<string>} [types=['image']] - The allowed types of media
	* @property {(val: string) => void} [onChange] - The function to handle changes in the component value
	* @property {string} [placeholder=__('Enter URL')] - The placeholder text of the component
	*/
/**
	* InlineDetailMediaUpload component
	* @param {string} className - The class name of the component
	* @param {string} label - The label of the component
	* @param {Object} value - The current media value ({ id, url, alt, title, caption })
	* @param {Array} types - The allowed types of media
	* @param {function} onChange - The function to handle changes in the component value
	* @param {string} placeholder - The placeholder text of the URL input
	* @returns {JSX.Element} - The inline detail media upload component
	*/
const InlineDetailMediaUpload = props => {
  const {
    className,
    label = '',
    value = {},
    types = ['image'],
    onChange,
    placeholder = (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_3__.__)('Enter URL', "portfolio-block")
  } = props;
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: className
  }, label && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Label_Label__WEBPACK_IMPORTED_MODULE_5__["default"], {
    className: "mb5"
  }, label), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.PanelRow, {
    className: `bPlInlineMediaUpload`
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.TextControl, {
    value: value?.url,
    onChange: url => onChange({
      id: null,
      url,
      alt: '',
      title: '',
      caption: ''
    }),
    placeholder: placeholder
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_1__.MediaUploadCheck, null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_1__.MediaUpload, {
    allowedTypes: types,
    onSelect: ({
      id,
      url,
      alt,
      title,
      caption
    }) => onChange({
      id,
      url,
      alt,
      title,
      caption
    }),
    render: ({
      open
    }) => (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.Button, {
      className: "button button-primary",
      onClick: open,
      icon: 'upload'
    })
  }))));
};

/**
	* MediaArea component props
	* @typedef {Object} MediaAreaProps
	* @property {string} [className] - The class name of the component
	* @property {string} [label='Choose'] - The label of the component
	* @property {Object} [value] - The value of the component
	* @property {Array<string>} [types=['image']] - The allowed types of media
	* @property {(val: Object) => void} [onChange] - The function to handle changes in the component value
	* @property {string} [default=''] - The default value of the component
	* @property {string} [height='50px'] - The height of the component
	* @property {string} [width='50px'] - The width of the component
	* @property {Object} [style] - The style of the component
	*/
/**
	* MediaArea component
	* @param {string} className - The class name of the component
	* @param {string} label - The label / call-to-action text
	* @param {Object} value - The current media value
	* @param {Array} types - The allowed types of media
	* @param {function} onChange - The function to handle changes in the component value
	* @param {string} default - The fallback media used when no value is set
	* @param {string} height - The height of the media area
	* @param {string} width - The width of the media area
	* @param {Object} style - Inline style object
	* @param {function} onClick - Click handler for the media area
	* @param {boolean} isSvgEnabled - Whether SVG uploads are allowed
	* @returns {JSX.Element} - The clickable media area component
	*/
const MediaArea = props => {
  const {
    className = '',
    label = (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_3__.__)('Choose', "portfolio-block"),
    value,
    types = ['image/*'],
    onChange = () => {},
    default: defaults = '',
    height = '50px',
    width = '50px',
    style,
    onClick = () => {},
    isSvgEnabled = false
  } = props;
  // const [validationError, setValidationError] = useState([])
  // const { validateFile } = MimeTypeChecker.helpers;

  const mediaFrame = () => wp.media({
    library: {
      type: ['image/svg+xml']
    },
    mimeType: 'image/svg+xml'
  });
  const imgProps = open => {
    return {
      onClick: () => {
        onClick();
        isSvgEnabled && mediaFrame();
        open();
      }
    };
  };
  const image = open => isSvgEnabled ? (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("img", {
    src: `data:image/svg+xml;utf8,${value?.url || defaults}`,
    alt: "",
    className: "mediaImage",
    ...imgProps(open),
    style: {
      height,
      width
    }
  }) : (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("img", {
    className: "mediaImage",
    src: value?.url || defaults,
    alt: "",
    ...imgProps(open),
    style: {
      height,
      width
    }
  });
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    style: style,
    className: `bPlMediaArea ${className}`
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_1__.MediaUpload, {
    value: value?.id ? [value?.id] : [],
    onSelect: ({
      id,
      url,
      alt,
      title
    }) => {
      // const { isValid, error } = validateFile(url, { allowedTypes: types })
      // if (isValid) {
      // 	onChange({ id, url, alt, title })
      // 	setValidationError([])
      // } else {
      // 	setValidationError(error)
      // }
      onChange({
        id,
        url,
        alt,
        title
      });
    },
    gallery: false,
    allowedTypes: types,
    multiple: false,
    render: ({
      open
    }) => (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
      className: "mediaAreaContainer"
    }, defaults ? image(open) : value?.url ? image(open) : (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
      className: "mediaPlusBtnWrapper",
      ...imgProps(open)
    }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
      className: "mediaPlusBtnCircle"
    }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
      xmlns: "http://www.w3.org/2000/svg",
      className: "mediaPlusBtn",
      width: "1em",
      height: "1em",
      viewBox: "0 0 448 512",
      fill: "currentColor"
    }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
      d: "M256 80c0-17.7-14.3-32-32-32s-32 14.3-32 32V224H48c-17.7 0-32 14.3-32 32s14.3 32 32 32H192V432c0 17.7 14.3 32 32 32s32-14.3 32-32V288H400c17.7 0 32-14.3 32-32s-14.3-32-32-32H256V80z"
    })))), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
      onClick: () => onChange({}),
      className: "mediaDelete"
    }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
      xmlns: "http://www.w3.org/2000/svg",
      width: "1em",
      height: "1em",
      viewBox: "0 0 448 512",
      fill: "currentColor"
    }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
      d: "M268 416h24a12 12 0 0 0 12-12V188a12 12 0 0 0-12-12h-24a12 12 0 0 0-12 12v216a12 12 0 0 0 12 12zM432 80h-82.41l-34-56.7A48 48 0 0 0 274.41 0H173.59a48 48 0 0 0-41.16 23.3L98.41 80H16A16 16 0 0 0 0 96v16a16 16 0 0 0 16 16h16v336a48 48 0 0 0 48 48h288a48 48 0 0 0 48-48V128h16a16 16 0 0 0 16-16V96a16 16 0 0 0-16-16zM171.84 50.91A6 6 0 0 1 177 48h94a6 6 0 0 1 5.15 2.91L293.61 80H154.39zM368 464H80V128h288zm-212-48h24a12 12 0 0 0 12-12V188a12 12 0 0 0-12-12h-24a12 12 0 0 0-12 12v216a12 12 0 0 0 12 12z"
    }))), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
      ...imgProps(open),
      className: "mediaButton"
    }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", null, label)))
  }));
};

/**
	* MediaArea component props:
	* @param {string} className optional: for customizing the component's outermost element
	* @param {string} label optional: for customizing the button label
	* @param {string|array} types optional: for customizing the types of files accepted
	* @param {func} onChange required: for handling the selected media
	* @param {string} default optional: for providing a default image URL
	* @param {string} height optional: for customizing the height of the image
	* @param {string} width optional: for customizing the width of the image
	* @param {object} style optional: for customizing the component's style
	*/

/**
	* MediaPlaceholder component
	* @param {string} className - The class name of the component
	* @param {function} onChange - The function to handle changes in the component value
	* @param {string} icon - The placeholder icon
	* @param {string} type - The media type (e.g. 'image')
	* @param {string} typeName - Display name for the media type
	* @param {string} placeholder - The placeholder text of the URL input
	* @returns {JSX.Element} - The media placeholder component
	*/
const MediaPlaceholder = props => {
  const {
    className = '',
    onChange,
    icon = 'format-image',
    type = 'image',
    typeName = '',
    placeholder = (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_3__.__)('Paste or type a image URL', "portfolio-block")
  } = props;
  const [mediaSource, setMediaSource] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)();
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.Placeholder, {
    className: `bPlMediaPlaceholder ${className}`,
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_3__.sprintf)(/* translators: %s: Media type name, e.g. image. */(0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_3__.__)('Upload %s', "portfolio-block"), typeName || type),
    instructions: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_3__.sprintf)(/* translators: 1: Media type name, e.g. image. */(0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_3__.__)('Upload a %1$s or paste/write %1$s url to get started.', "portfolio-block"), typeName || type),
    icon: icon
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_1__.MediaUploadCheck, null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_1__.MediaUpload, {
    allowedTypes: [type],
    onSelect: ({
      id,
      url,
      alt,
      title
    }) => onChange({
      id,
      url,
      alt,
      title
    }),
    render: ({
      open
    }) => (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.Button, {
      isPrimary: true,
      onClick: open
    }, " ", (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_3__.__)('Upload', "portfolio-block"), " ")
  })), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.PanelRow, {
    className: "bPlUrlInput"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("h3", null, " ", (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_3__.__)('Or', "portfolio-block"), " "), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("input", {
    type: "url",
    "aria-label": (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_3__.__)('URL', "portfolio-block"),
    placeholder: placeholder,
    onChange: src => setMediaSource(src.target.value),
    value: mediaSource
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.Button, {
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_3__.__)('Apply', "portfolio-block"),
    type: "submit",
    onClick: e => {
      e.preventDefault();
      onChange({
        id: null,
        url: mediaSource,
        alt: '',
        title: ''
      });
      setMediaSource('');
    },
    isPrimary: true
  }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_3__.__)('Apply', "portfolio-block"))));
};

/**
	* MediaEditControl component props:
	* @param {string} [label] - The label of the component
	* @param {string} [icon] - The icon of the component
	* @param {Array<string>} [types=['image']] - The allowed types of media
	* @param {Object} [value] - The value of the component
	* @param {(val: Object) => void} [onChange] - The function to handle changes in the component value
	* @param {boolean} [isMultiple=false] - Whether the component is for multiple media or not
	*/
const MediaEditControl = props => {
  const {
    label = (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_3__.__)('Edit Image:', "portfolio-block"),
    icon = 'format-image',
    types = ['image'],
    value = {},
    onChange,
    isMultiple = false
  } = props;
  const isRender = isMultiple ? value?.length : value?.url;
  return isRender && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.ToolbarGroup, {
    className: "bPlToolbar"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_1__.MediaUploadCheck, null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_1__.MediaUpload, {
    allowedTypes: types,
    value: isMultiple ? value.map(val => val.id) : value?.id,
    onSelect: value => {
      if (isMultiple) {
        const newValue = value.map(val => ({
          id: val?.id,
          url: val?.url,
          alt: val?.alt,
          name: val?.name,
          title: val?.title,
          sizes: val?.sizes,
          caption: val?.caption,
          description: val?.description,
          link: val?.link
        }));
        onChange(newValue);
      } else {
        const newValue = {
          id: value?.id,
          url: value?.url,
          alt: value?.alt,
          name: value?.name,
          title: value?.title,
          sizes: value?.sizes,
          caption: value?.caption,
          description: value?.description,
          link: value?.link
        };
        onChange(newValue);
      }
    },
    render: ({
      open
    }) => (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.ToolbarButton, {
      label: label,
      icon: icon,
      onClick: open
    }),
    multiple: isMultiple
  })));
};

/***/ }),

/***/ "../bpl-tools/Components/MediaControl/MediaControl.scss":
/*!**************************************************************!*\
  !*** ../bpl-tools/Components/MediaControl/MediaControl.scss ***!
  \**************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ }),

/***/ "../bpl-tools/Components/style.scss":
/*!******************************************!*\
  !*** ../bpl-tools/Components/style.scss ***!
  \******************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ }),

/***/ "../bpl-tools/GlobalColors/config.js":
/*!*******************************************!*\
  !*** ../bpl-tools/GlobalColors/config.js ***!
  \*******************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   DEFAULT_PALETTE: () => (/* binding */ DEFAULT_PALETTE),
/* harmony export */   ROLES: () => (/* binding */ ROLES),
/* harmony export */   THEME_PREFIX: () => (/* binding */ THEME_PREFIX),
/* harmony export */   getConfig: () => (/* binding */ getConfig),
/* harmony export */   getPluginName: () => (/* binding */ getPluginName),
/* harmony export */   getSidebarId: () => (/* binding */ getSidebarId),
/* harmony export */   getStore: () => (/* binding */ getStore),
/* harmony export */   getVarPrefix: () => (/* binding */ getVarPrefix),
/* harmony export */   isGlobalColorsEnabled: () => (/* binding */ isGlobalColorsEnabled),
/* harmony export */   openGlobalColors: () => (/* binding */ openGlobalColors),
/* harmony export */   serverData: () => (/* binding */ serverData),
/* harmony export */   setConfig: () => (/* binding */ setConfig)
/* harmony export */ });
/* harmony import */ var _wordpress_data__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/data */ "@wordpress/data");
/* harmony import */ var _wordpress_data__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_data__WEBPACK_IMPORTED_MODULE_0__);
/**
 * Plugin colours: names, the per-plugin switch and the roles.
 *
 * Each plugin has its own palette. It turns the feature on from its editor entry with
 * enableGlobalColors({ prefix: 'apb', ... }) (see index.js); every name below comes from that
 * prefix: CSS variables --apb-color-*, the data store apb/global-colors, the sidebar
 * apb-global-colors and the data PHP prints as window.apbGlobalColors.
 * Each plugin bundles its own copy of bpl-tools, so the switch only affects that plugin:
 * plugins that have not been checked for script-fed colours keep the classic picker.
 */

const THEME_PREFIX = '--wp--preset--color--';

// extension: what a plugin's Pro edition adds to the palette (see Pro/index.js). Empty in a free build.
const config = {
  enabled: false,
  prefix: '',
  title: '',
  icon: 'art',
  upgradeUrl: '',
  hasSidebar: false,
  extension: null
};
const setConfig = values => Object.assign(config, values);
const getConfig = () => config;
const getStore = () => `${config.prefix}/global-colors`;
const getVarPrefix = () => `--${config.prefix}-color-`;
const getPluginName = () => `${config.prefix}-global-colors`;
const getSidebarId = () => `${getPluginName()}/panel`;

// Fixed roles: every palette fills the same slots. Keep in sync with ROLES in the plugin's GlobalColors.php (APB: APB\GlobalColors::ROLES).
// Only what a content block needs: the theme owns page backgrounds. `color` is the role's default.
const ROLES = [{
  slug: 'primary',
  name: 'Primary',
  use: 'Buttons, links, active states',
  color: '#3b4bdb'
}, {
  slug: 'secondary',
  name: 'Secondary',
  use: 'Hover states, badges',
  color: '#2a36a8'
}, {
  slug: 'on-primary',
  name: 'On Primary',
  use: 'Text on Primary and Secondary',
  color: '#ffffff'
}, {
  slug: 'heading',
  name: 'Heading',
  use: 'Titles and headings',
  color: '#12142e'
}, {
  slug: 'text',
  name: 'Text',
  use: 'Body text, excerpts',
  color: '#2b2f52'
}, {
  slug: 'muted',
  name: 'Muted',
  use: 'Meta text, icons, captions',
  color: '#5a5f7d'
}, {
  slug: 'surface',
  name: 'Surface',
  use: 'Chips, date badges, light panels',
  color: '#eef0fb'
}, {
  slug: 'border',
  name: 'Border',
  use: 'Borders, lines, dividers',
  color: '#d5d9ee'
}];

// The palette a site starts with: every role at its default colour.
const DEFAULT_PALETTE = {
  colors: Object.fromEntries(ROLES.map(({
    slug,
    color
  }) => [slug, color]))
};

// What the plugin's PHP hands to the editor (APB: APB\GlobalColors::enqueueEditorData).
const serverData = () => config.prefix && window[`${config.prefix}GlobalColors`] || null;

// True when this plugin opted in and its PHP is loaded.
const isGlobalColorsEnabled = () => config.enabled && !!serverData();

// Opens the plugin's colour panel in the editor sidebar.
const openGlobalColors = () => {
  const editPost = (0,_wordpress_data__WEBPACK_IMPORTED_MODULE_0__.dispatch)('core/edit-post');
  if (editPost?.openGeneralSidebar) {
    editPost.openGeneralSidebar(getSidebarId());
    return;
  }
  (0,_wordpress_data__WEBPACK_IMPORTED_MODULE_0__.dispatch)('core/interface')?.enableComplementaryArea?.('core', getSidebarId());
};

/***/ }),

/***/ "../bpl-tools/GlobalColors/utils.js":
/*!******************************************!*\
  !*** ../bpl-tools/GlobalColors/utils.js ***!
  \******************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   isSafeThemeSlug: () => (/* binding */ isSafeThemeSlug),
/* harmony export */   paletteCSS: () => (/* binding */ paletteCSS),
/* harmony export */   paletteColors: () => (/* binding */ paletteColors),
/* harmony export */   parseRef: () => (/* binding */ parseRef),
/* harmony export */   resolveColor: () => (/* binding */ resolveColor),
/* harmony export */   toThemeVar: () => (/* binding */ toThemeVar),
/* harmony export */   toVar: () => (/* binding */ toVar)
/* harmony export */ });
/* harmony import */ var _config__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./config */ "../bpl-tools/GlobalColors/config.js");
/**
 * Global Colors helpers: build, read and resolve colour references.
 *
 * A block saves "var(--apb-color-primary, #3b4bdb)". The part after the comma is the colour at
 * the time it was picked, used when the palette is not printed (plugin off, colour deleted).
 *
 * A tint mixes a reference into another colour, for example light text on a dark image overlay:
 * "color-mix(in srgb, var(--apb-color-primary, #146EF5) 25%, #fff)".
 */

const toVar = (slug, color) => `var(${(0,_config__WEBPACK_IMPORTED_MODULE_0__.getVarPrefix)()}${slug}, ${color})`;
const toThemeVar = (slug, color) => `var(${_config__WEBPACK_IMPORTED_MODULE_0__.THEME_PREFIX}${slug}, ${color})`;

/**
 * @param {string} value A saved colour.
 * @returns {{type: 'global'|'theme', slug: string, fallback: string}|null} null for a plain colour.
 */
const parseRef = value => {
  if ('string' !== typeof value) {
    return null;
  }
  const own = (0,_config__WEBPACK_IMPORTED_MODULE_0__.getVarPrefix)();
  const match = value.trim().match(/^var\(\s*(--[a-z0-9]+-color-|--wp--preset--color--)([a-z0-9-]+)\s*(?:,\s*(.+))?\)$/i);
  // Another plugin's palette is not this one: treat its reference as a plain colour.
  if (!match || _config__WEBPACK_IMPORTED_MODULE_0__.THEME_PREFIX !== match[1].toLowerCase() && own !== match[1].toLowerCase()) {
    return null;
  }
  return {
    type: own === match[1].toLowerCase() ? 'global' : 'theme',
    slug: match[2].toLowerCase(),
    fallback: (match[3] || '').trim()
  };
};

// The colours of a palette: [{ slug, name, color }]. The roles, then the colours the plugin's extension adds.
const paletteColors = palette => [..._config__WEBPACK_IMPORTED_MODULE_0__.ROLES.map(({
  slug,
  name
}) => ({
  slug,
  name,
  color: palette?.colors?.[slug] || ''
})), ...((0,_config__WEBPACK_IMPORTED_MODULE_0__.getConfig)().extension?.colors?.(palette) || [])].filter(({
  color
}) => color);
const isMix = value => 'string' === typeof value && /^\s*color-mix\(.*var\(/i.test(value);
// A var() with its fallback, which may hold one level of brackets: var(--x, rgba(0, 0, 0, .5))
const INNER_REF = /var\((?:[^()]|\([^()]*\))*\)/gi;
const mixed = new Map();

// The browser mixes the colours, so the result is exactly what the block shows.
// Empty when the browser does not know color-mix().
const mixColor = css => {
  if (mixed.has(css)) {
    return mixed.get(css);
  }
  let color = '';
  if ('undefined' !== typeof document && document.body) {
    const probe = document.createElement('i');
    probe.style.display = 'none';
    probe.style.color = css;
    if (probe.style.color) {
      var _parts$;
      document.body.appendChild(probe);
      // Computed as "color(srgb 0.92 0.93 0.98)" or "color(srgb 0.92 0.93 0.98 / 0.5)"
      const computed = getComputedStyle(probe).color;
      const parts = computed.match(/^color\(srgb\s+([\d.e-]+)\s+([\d.e-]+)\s+([\d.e-]+)(?:\s*\/\s*([\d.e-]+))?\)$/i);
      color = parts ? `rgba(${parts.slice(1, 4).map(v => Math.round(parseFloat(v) * 255)).join(', ')}, ${(_parts$ = parts[4]) !== null && _parts$ !== void 0 ? _parts$ : 1})` : computed;
      probe.remove();
    }
  }
  mixed.set(css, color);
  return color;
};

/**
 * The real colour behind a saved value, for places that cannot read a CSS variable:
 * the colour picker, a canvas, a chart or animation library.
 */
const resolveColor = (value, palette, themeColors = []) => {
  const ref = parseRef(value);
  if (!ref) {
    // A tint: resolve the references inside it, then mix what is left.
    return isMix(value) ? mixColor(value.replace(INNER_REF, inner => resolveColor(inner, palette, themeColors) || 'transparent')) || value : value;
  }
  const found = 'global' === ref.type ? paletteColors(palette).find(({
    slug
  }) => slug === ref.slug) : themeColors.find(({
    slug
  }) => slug === ref.slug);
  return found?.color || ref.fallback || '';
};

// WordPress turns a theme slug into kebab-case for the variable name; only slugs it leaves alone can be referenced safely.
const isSafeThemeSlug = slug => 'string' === typeof slug && /^[a-z]+(?:-[a-z0-9]+)*$/.test(slug) && !/[a-z][0-9]|[0-9][a-z]/.test(slug);
const paletteCSS = palette => `:root{${paletteColors(palette).map(({
  slug,
  color
}) => `${(0,_config__WEBPACK_IMPORTED_MODULE_0__.getVarPrefix)()}${slug}:${color};`).join('')}}`;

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

/***/ "../bpl-tools/utils/getCSS.js":
/*!************************************!*\
  !*** ../bpl-tools/utils/getCSS.js ***!
  \************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   getAdvBGCSS: () => (/* binding */ getAdvBGCSS),
/* harmony export */   getBackgroundCSS: () => (/* binding */ getBackgroundCSS),
/* harmony export */   getBorderBoxCSS: () => (/* binding */ getBorderBoxCSS),
/* harmony export */   getBorderCSS: () => (/* binding */ getBorderCSS),
/* harmony export */   getBoxCSS: () => (/* binding */ getBoxCSS),
/* harmony export */   getColorsCSS: () => (/* binding */ getColorsCSS),
/* harmony export */   getGradientCSS: () => (/* binding */ getGradientCSS),
/* harmony export */   getIconCSS: () => (/* binding */ getIconCSS),
/* harmony export */   getMaskCSS: () => (/* binding */ getMaskCSS),
/* harmony export */   getMultiShadowCSS: () => (/* binding */ getMultiShadowCSS),
/* harmony export */   getOverlayCSS: () => (/* binding */ getOverlayCSS),
/* harmony export */   getSeparatorCSS: () => (/* binding */ getSeparatorCSS),
/* harmony export */   getShadowCSS: () => (/* binding */ getShadowCSS),
/* harmony export */   getSpaceCSS: () => (/* binding */ getSpaceCSS),
/* harmony export */   getTransformCSS: () => (/* binding */ getTransformCSS),
/* harmony export */   getTypoCSS: () => (/* binding */ getTypoCSS),
/* harmony export */   isValidCSS: () => (/* binding */ isValidCSS)
/* harmony export */ });
/* harmony import */ var _Components_Mask_assets_shapes_blob_svg__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../Components/Mask/assets/shapes/blob.svg */ "../bpl-tools/Components/Mask/assets/shapes/blob.svg");
/* harmony import */ var _Components_Mask_assets_shapes_circle_svg__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../Components/Mask/assets/shapes/circle.svg */ "../bpl-tools/Components/Mask/assets/shapes/circle.svg");
/* harmony import */ var _Components_Mask_assets_shapes_flower_svg__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../Components/Mask/assets/shapes/flower.svg */ "../bpl-tools/Components/Mask/assets/shapes/flower.svg");
/* harmony import */ var _Components_Mask_assets_shapes_hexagon_svg__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../Components/Mask/assets/shapes/hexagon.svg */ "../bpl-tools/Components/Mask/assets/shapes/hexagon.svg");
/* harmony import */ var _Components_Mask_assets_shapes_sketch_svg__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../Components/Mask/assets/shapes/sketch.svg */ "../bpl-tools/Components/Mask/assets/shapes/sketch.svg");
/* harmony import */ var _Components_Mask_assets_shapes_triangle_svg__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../Components/Mask/assets/shapes/triangle.svg */ "../bpl-tools/Components/Mask/assets/shapes/triangle.svg");
/* harmony import */ var _common__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./common */ "../bpl-tools/utils/common.js");
/* harmony import */ var _data__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./data */ "../bpl-tools/utils/data.js");
/* harmony import */ var _googleFonts__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./googleFonts */ "../bpl-tools/utils/googleFonts.js");







const safeCSSUrl = url => {
  const sanitized = (0,_common__WEBPACK_IMPORTED_MODULE_6__.sanitizeURL)(url);
  if (!sanitized) {
    return 'none';
  }
  const cleanUrl = sanitized.replace(/['"()]/g, '');
  return `url('${cleanUrl}')`;
};



// Nothing is printed when the value is empty or the cleaning leaves nothing of it.
const isValidCSS = (p, v) => {
  const value = (0,_common__WEBPACK_IMPORTED_MODULE_6__.isExist)(v) ? (0,_common__WEBPACK_IMPORTED_MODULE_6__.sanitizeCSSValue)(v) : '';
  return '' !== value ? `${p}: ${value};` : '';
};
const getBackgroundCSS = (bg, isSolid = true, isGradient = true, isImage = true) => {
  const {
    type = 'solid',
    color = '',
    gradient = _data__WEBPACK_IMPORTED_MODULE_7__.gradient,
    image = {},
    position = 'center center',
    attachment = '',
    repeat = 'no-repeat',
    size = '',
    overlayColor = ''
  } = bg || {};
  const styles = 'gradient' === type && isGradient ? isValidCSS('background', gradient) : 'image' === type && isImage ? `background: ${safeCSSUrl(image?.url)};
				${isValidCSS('background-color', overlayColor)}
				${isValidCSS('background-position', position)}
				${isValidCSS('background-size', size)}
				${isValidCSS('background-repeat', repeat)}
				${isValidCSS('background-attachment', attachment)}
				${isValidCSS('background-repeat', repeat)}
				background-blend-mode: overlay;` : isSolid && isValidCSS('background', color);
  return styles;
};
const getBorderCSS = border => {
  const {
    width = '',
    style = 'solid',
    color = '',
    side = 'all',
    radius = ''
  } = border || {};
  const borderSideCheck = s => {
    const bSide = side?.toLowerCase();
    return bSide?.includes('all') || bSide?.includes(s);
  };
  const borderCSS = `${(0,_common__WEBPACK_IMPORTED_MODULE_6__.sanitizeCSSValue)(width)} ${(0,_common__WEBPACK_IMPORTED_MODULE_6__.sanitizeCSSValue)(style)} ${(0,_common__WEBPACK_IMPORTED_MODULE_6__.sanitizeCSSValue)(color)}`;
  const styles = `
		${!width || parseInt(width) === 0 ? '' : ['top', 'right', 'bottom', 'left'].map(side => borderSideCheck(side) ? `border-${side}: ${borderCSS};` : '').join('')}
		${isValidCSS('border-radius', radius)}
	`;
  return styles;
};
const getBorderBoxCSS = border => {
  if (!border) return '';

  // Each part is cleaned on its own, so a bad part drops only itself
  const generateBorderCSS = borderObj => {
    const {
      color = '#000000',
      style = 'solid',
      width = '0px'
    } = 'object' === typeof borderObj && borderObj ? borderObj : {};
    return [width, style, color].map(_common__WEBPACK_IMPORTED_MODULE_6__.sanitizeCSSValue).filter(Boolean).join(' ');
  };
  if ('object' === typeof border && !Array.isArray(border)) {
    if (border.hasOwnProperty('top') || border.hasOwnProperty('right') || border.hasOwnProperty('bottom') || border.hasOwnProperty('left')) {
      const sides = ['top', 'right', 'bottom', 'left'];
      return sides.map(side => border[side] ? isValidCSS(`border-${side}`, generateBorderCSS(border[side])) : '').join(' ').trim();
    } else {
      return isValidCSS('border', generateBorderCSS(border));
    }
  }
  return '';
};
const getColorsCSS = colors => {
  const {
    color = '',
    bgType = 'solid',
    bg = '',
    gradient = _data__WEBPACK_IMPORTED_MODULE_7__.gradient
  } = colors || {};
  const styles = `
		${isValidCSS('color', color)}
		${gradient || bg ? isValidCSS('background', 'gradient' === bgType ? gradient : bg) : ''}
	`;
  return styles;
};
const getIconCSS = (icon, isSize = true, isColor = true) => {
  const {
    fontSize = 16,
    colorType = 'solid',
    color = 'inherit',
    gradient = _data__WEBPACK_IMPORTED_MODULE_7__.gradient
  } = icon || {};
  const colorCSS = 'gradient' === colorType ? `color: transparent; background-image: ${gradient}; -webkit-background-clip: text; background-clip: text;` : isValidCSS('color', color);
  const styles = `
		${!fontSize || !isSize ? '' : isValidCSS('font-size', fontSize ? `${fontSize}px` : '')}
		${isColor ? colorCSS : ''}
	`;
  return styles;
};

// A number from a saved value, or the fallback when it is empty or not a number.
const cssNumber = (value, fallback) => {
  const number = Number(value);
  return (0,_common__WEBPACK_IMPORTED_MODULE_6__.isExist)(value) && Number.isFinite(number) ? number : fallback;
};

// A saved keyword only when it is one of the allowed values, otherwise the fallback.
const oneOf = (value, allowed, fallback = '') => allowed.includes(value) ? value : fallback;

// One shadow (box or text) with every part cleaned, so a saved value can't leave the declaration.
const shadowValue = (shadow, type, defColor) => {
  const {
    hOffset = '0px',
    vOffset = '0px',
    blur = '0px',
    spreed = '0px',
    color = defColor,
    isInset = false
  } = shadow || {};
  const offsetBlur = `${(0,_common__WEBPACK_IMPORTED_MODULE_6__.sanitizeCSSValue)(hOffset)} ${(0,_common__WEBPACK_IMPORTED_MODULE_6__.sanitizeCSSValue)(vOffset)} ${(0,_common__WEBPACK_IMPORTED_MODULE_6__.sanitizeCSSValue)(blur)}`;
  return 'text' === type ? `${offsetBlur} ${(0,_common__WEBPACK_IMPORTED_MODULE_6__.sanitizeCSSValue)(color)}` : `${offsetBlur} ${(0,_common__WEBPACK_IMPORTED_MODULE_6__.sanitizeCSSValue)(spreed)} ${(0,_common__WEBPACK_IMPORTED_MODULE_6__.sanitizeCSSValue)(color)} ${isInset ? 'inset' : ''}`;
};
const getMultiShadowCSS = (value, type = 'box') => {
  if (!Array.isArray(value)) {
    return '';
  }
  return value.map(item => shadowValue(item, type, '#e7f0fe')).join(', ');
};
const getSeparatorCSS = separator => {
  const {
    width = '50%',
    height = '2px',
    style = 'solid',
    color = _data__WEBPACK_IMPORTED_MODULE_7__.primaryColor300
  } = separator || {};
  const styles = `
		${isValidCSS('width', width)}
		${0 === parseInt(height) ? '' : `border-top: ${(0,_common__WEBPACK_IMPORTED_MODULE_6__.sanitizeCSSValue)(height)} ${(0,_common__WEBPACK_IMPORTED_MODULE_6__.sanitizeCSSValue)(style)} ${(0,_common__WEBPACK_IMPORTED_MODULE_6__.sanitizeCSSValue)(color)};`}
	`;
  return styles;
};
const getShadowCSS = (shadow, type = 'box') => shadowValue(shadow, type, '#7090b0') || 'none';
const getSpaceCSS = space => {
  const {
    side = 2,
    vertical = '0px',
    horizontal = '0px',
    top = '0px',
    right = '0px',
    bottom = '0px',
    left = '0px'
  } = space || {};
  const styles = (2 === side ? [vertical, horizontal] : [top, right, bottom, left]).map(_common__WEBPACK_IMPORTED_MODULE_6__.sanitizeCSSValue).join(' ');
  return styles;
};
const getTypoCSS = (selector, typo, isFamily = true) => {
  const {
    fontFamily = 'Default',
    fontCategory = 'sans-serif',
    fontVariant = 400,
    fontWeight,
    isUploadFont = true,
    fontSize = {
      desktop: null,
      tablet: null,
      mobile: null
    },
    fontStyle,
    textTransform,
    textDecoration,
    lineHeight,
    letterSpace
  } = typo || {};
  const isEmptyFamily = !isFamily || !fontFamily || 'Default' === fontFamily;
  const desktopFontSize = fontSize?.desktop || fontSize;
  const tabletFontSize = fontSize?.tablet || desktopFontSize;
  const mobileFontSize = fontSize?.mobile || tabletFontSize;
  const checkUnit = size => {
    const value = String(size);
    const units = ['px', 'em', 'rem', '%', 'vh', 'vw'];
    if (units.some(unit => value.endsWith(unit))) {
      return value;
    } else if (typeof size === 'number') {
      return `${value}px`;
    }
    return '';
  };
  const styles = `
		${isEmptyFamily ? '' : `font-family: '${(0,_common__WEBPACK_IMPORTED_MODULE_6__.sanitizeCSSValue)(fontFamily).replace(/['"]/g, '')}', ${(0,_common__WEBPACK_IMPORTED_MODULE_6__.sanitizeCSSValue)(fontCategory)};`}
		${isValidCSS('font-weight', fontWeight)}
		${isValidCSS('font-size', checkUnit(desktopFontSize))}
		${isValidCSS('font-style', fontStyle)}
		${isValidCSS('text-transform', textTransform)}
		${isValidCSS('text-decoration', textDecoration)}
		${isValidCSS('line-height', lineHeight)}
		${isValidCSS('letter-spacing', letterSpace)}
	`;

  // Google font link
  const linkQuery = !fontVariant || 400 === fontVariant ? '' : '400i' === fontVariant ? ':ital@1' : fontVariant?.includes('00i') ? `: ital, wght@1, ${fontVariant?.replace('00i', '00')} ` : `: wght@${fontVariant} `;
  const link = isEmptyFamily ? '' : `https://fonts.googleapis.com/css2?family=${fontFamily?.split(' ').join('+')}${linkQuery.replace(/ /g, '')}&display=swap`;
  return {
    // The link sits in an unquoted url(), so it must not contain quotes, parentheses, backslashes or whitespace
    // Only once the plugin has turned Google Fonts on (setGoogleFonts in utils/googleFonts.js): off by default
    googleFontLink: !(0,_googleFonts__WEBPACK_IMPORTED_MODULE_8__.isGoogleFontsOn)() || !isUploadFont || isEmptyFamily ? '' : `@import url(${(0,_common__WEBPACK_IMPORTED_MODULE_6__.sanitizeCSSValue)(link).replace(/[()'"\\\s]/g, '')});`,
    styles: `${selector}{
			${styles}
		}
		${_data__WEBPACK_IMPORTED_MODULE_7__.tabBreakpoint} {
			${selector}{
				${isValidCSS('font-size', checkUnit(tabletFontSize))}
			}
		}
		${_data__WEBPACK_IMPORTED_MODULE_7__.mobileBreakpoint} {
			${selector}{
				${isValidCSS('font-size', checkUnit(mobileFontSize))}
			}
		}`.replace(/\s+/g, ' ').trim()
  };
};
const getBoxCSS = val => {
  if (!val) return '';
  if (typeof val === 'string') return val;
  if (typeof val === 'object' && !Array.isArray(val)) {
    const order = ['top', 'right', 'bottom', 'left'];
    const values = order.map(side => val[side] || '');
    const allEmpty = values.every(value => !value);
    return allEmpty ? '' : order.map(side => val[side] || '0').join(' ');
  }
  return '';
};

// Murad Wahid
const getGradientCSS = gradient => {
  const {
    type = 'linear',
    radialType = 'ellipse',
    colors = [],
    centerPositions = {
      x: 0,
      y: 0
    },
    angel = 0
  } = gradient || {};
  if ((0,_common__WEBPACK_IMPORTED_MODULE_6__.isExist)(gradient)) {
    const gradientColors = colors?.map(({
      color,
      position
    }) => `${color} ${position}%`);
    const liner = `linear-gradient(${angel}deg, ${gradientColors})`;
    const radial = `radial-gradient(${radialType} at ${centerPositions?.x}% ${centerPositions?.y}%,${gradientColors})`;
    return isValidCSS('background', type === 'radial' ? radial : liner);
  }
  return '';
};
const getImagePosition = img => {
  const {
    position = 'center center',
    xPosition = 0,
    yPosition = 0,
    attachment = '',
    repeat = 'no-repeat',
    size = 'cover',
    customSize = '0px'
  } = img || {};
  const cd = v => 'initial' !== v || (0,_common__WEBPACK_IMPORTED_MODULE_6__.isExist)(v);
  return `
		${cd(position) ? `background-position: ${'custom' === position ? `${xPosition} ${yPosition}` : position};` : ''}
		${attachment && cd(attachment) ? `background-attachment: ${attachment};` : ''}
		${cd(repeat) ? `background-repeat: ${repeat};` : ''}
		${cd(size) ? `background-size: ${'custom' === size ? `${customSize} auto` : size};` : ''}
	`;
};
const getImageCSS = (img = {}) => {
  if (img) {
    return {
      desktop: (0,_common__WEBPACK_IMPORTED_MODULE_6__.isExist)(img.url) ? `background-image: ${safeCSSUrl(img.url)}; ${getImagePosition(img?.desktop)}` : '',
      tablet: (0,_common__WEBPACK_IMPORTED_MODULE_6__.isExist)(img.url) ? getImagePosition(img?.tablet) : '',
      mobile: (0,_common__WEBPACK_IMPORTED_MODULE_6__.isExist)(img.url) ? getImagePosition(img?.mobile) : ''
    };
  }
  return '';
};
const getVideoCSS = (video, selector) => {
  const {
    url,
    loop
  } = video || {};
  const parentEl = document.querySelector(selector);
  const el = parentEl?.querySelector('.bPlVideo');
  const videoEl = document.createElement('video');
  videoEl.muted = true;
  videoEl.autoplay = true;
  videoEl.classList.add('bPlVideo');
  if (!el) {
    if (parentEl && url) {
      const sanitizedUrl = (0,_common__WEBPACK_IMPORTED_MODULE_6__.sanitizeURL)(url);
      if (sanitizedUrl) {
        const sourceEl = document.createElement('source');
        sourceEl.src = sanitizedUrl;
        videoEl.appendChild(sourceEl);
        parentEl.appendChild(videoEl);
      }
    }
  }
  videoEl.loop = loop;
  videoEl.play();
  return `${selector} .bPlVideo{
		left: 0;
		min-height: 100%;
		min-width: 100%;
		position: absolute;
		width: -webkit-fill-available;
		top: 0;
		z-index: 0;
	}`;
};
const getAdvBGCSS = (background, selector, isHover = false) => {
  const {
    type = 'color',
    color,
    gradient,
    img,
    video
  } = background || {};
  const bgCSS = type === 'color' ? isValidCSS('background', color) : type === 'gradient' ? getGradientCSS(gradient) : type === 'image' ? getImageCSS(img).desktop : '';
  const tablet = type === 'image' ? getImageCSS(img).tablet : '';
  const mobile = type === 'image' ? getImageCSS(img).mobile : '';
  const sl = isHover ? `${selector}:hover` : selector;
  return `
		${type === 'video' ? getVideoCSS(video, selector) : ''}

		${bgCSS ? `${sl}{
			${bgCSS}
		}` : ''}

		${tablet ? `${_data__WEBPACK_IMPORTED_MODULE_7__.tabBreakpoint} {
			${sl}{
				${tablet}
			}
		}` : ''}

		${mobile ? `${_data__WEBPACK_IMPORTED_MODULE_7__.mobileBreakpoint} {
			${sl}{
				${mobile}
			}
		}` : ''}
	`.replace(/\s+/g, ' ').trim();
};
const getOverlayCSS = (overlay, selector, isHover = false) => {
  const {
    isEnabled,
    colors,
    opacity = 1,
    blend,
    filter = '',
    blur = 0,
    brightness = 100,
    contrast = 100,
    saturation = 100,
    hue = 0,
    position = {
      top: 0,
      right: 0,
      bottom: 0,
      left: 0
    },
    zIndex = -1
  } = overlay || {};
  const filterName = oneOf(filter, ['filter', 'backdrop-filter']);
  const [b, c, s, bl, h] = [cssNumber(brightness, 100), cssNumber(contrast, 100), cssNumber(saturation, 100), cssNumber(blur, 0), cssNumber(hue, 0)];
  const filterCSSValue = `${100 !== b ? `brightness(${b}%)` : ''} ${100 !== c ? `contrast(${c}%)` : ''} ${100 !== s ? `saturate(${s}%)` : ''} ${0 !== bl ? `blur(${bl}px)` : ''} ${0 !== h ? `hue-rotate(${h}deg)` : ''}`;
  const filterCSS = filterName ? `${filterName}: ${filterCSSValue}; -webkit-${filterName}: ${filterCSSValue};` : '';
  const sl = isHover ? `${selector}:hover::after` : `${selector}::after`;
  const side = value => (0,_common__WEBPACK_IMPORTED_MODULE_6__.sanitizeCSSValue)((0,_common__WEBPACK_IMPORTED_MODULE_6__.isExist)(value) ? value : 0) || 0;
  return isEnabled ? `
		${selector}{
			position:relative;
			z-index:1;
		}
		${selector}::after{
			content: '';
			position: absolute;
			top:${side(position?.top)};
			right:${side(position?.right)};
			bottom:${side(position?.bottom)};
			left:${side(position?.left)};
			z-index:${cssNumber(zIndex, -1)};
		}
		${getAdvBGCSS(colors, sl, false)}
		${sl}{
			${isValidCSS('opacity', opacity)}
			${isValidCSS('mix-blend-mode', blend)}
			${filterCSS}
		}
	`.replace(/\s+/g, ' ').trim() : '';
};
const getTransformCSS = (transform, selector, isHover = false) => {
  const generateTransformCSS = (value, device = 'desktop') => {
    if (!(0,_common__WEBPACK_IMPORTED_MODULE_6__.isExist)(value)) return '';
    const {
      skew,
      scale,
      rotate,
      offset,
      flipX,
      flipY
    } = value;
    const {
      threeDRotate
    } = rotate || {};
    const {
      isProportion
    } = scale || {};
    const transforms = [];
    //skew
    if ((0,_common__WEBPACK_IMPORTED_MODULE_6__.isExist)(skew)) {
      if ((0,_common__WEBPACK_IMPORTED_MODULE_6__.isExist)(skew?.[device]?.x)) transforms.push(`skewX(${skew[device].x}deg)`);
      if ((0,_common__WEBPACK_IMPORTED_MODULE_6__.isExist)(skew?.[device]?.y)) transforms.push(`skewY(${skew[device].y}deg)`);
    }
    //scale
    if (isProportion) {
      if ((0,_common__WEBPACK_IMPORTED_MODULE_6__.isExist)(scale?.[device]?.scale)) transforms.push(`scale(${scale[device].scale})`);
    } else {
      if ((0,_common__WEBPACK_IMPORTED_MODULE_6__.isExist)(scale?.[device]?.x)) transforms.push(`scaleX(${scale[device].x})`);
      if ((0,_common__WEBPACK_IMPORTED_MODULE_6__.isExist)(scale?.[device]?.y)) transforms.push(`scaleY(${scale[device].y})`);
    }

    //rotate
    if ((0,_common__WEBPACK_IMPORTED_MODULE_6__.isExist)(rotate)) {
      if ((0,_common__WEBPACK_IMPORTED_MODULE_6__.isExist)(rotate?.[device]?.z)) transforms.push(`rotateZ(${rotate[device].z}deg)`);
      if (threeDRotate) {
        if ((0,_common__WEBPACK_IMPORTED_MODULE_6__.isExist)(rotate?.[device]?.x)) transforms.push(`rotateX(${rotate[device].x}deg)`);
        if ((0,_common__WEBPACK_IMPORTED_MODULE_6__.isExist)(rotate?.[device]?.y)) transforms.push(`rotateY(${rotate[device].y}deg)`);
      }
    }

    //offset
    if ((0,_common__WEBPACK_IMPORTED_MODULE_6__.isExist)(offset)) {
      if ((0,_common__WEBPACK_IMPORTED_MODULE_6__.isExist)(offset?.[device]?.x)) transforms.push(`translateX(${offset[device].x})`);
      if ((0,_common__WEBPACK_IMPORTED_MODULE_6__.isExist)(offset?.[device]?.y)) transforms.push(`translateY(${offset[device].y})`);
    }

    //flip
    if ((0,_common__WEBPACK_IMPORTED_MODULE_6__.isExist)(flipX)) transforms.push(flipX ? 'scaleX(-1)' : '');
    if ((0,_common__WEBPACK_IMPORTED_MODULE_6__.isExist)(flipY)) transforms.push(flipY ? 'scaleY(-1)' : '');
    if (transforms.length === 0) return '';
    return isValidCSS('transform', transforms.join(' '));
  };
  const sl = isHover ? `${selector}:hover` : selector;
  // ${isExist(hover?.transition)?`transition:transform ${hover.transition}ms ease-in-out`:'' }

  return `
		${sl} {
			${generateTransformCSS(transform, 'desktop')}
		}
		${_data__WEBPACK_IMPORTED_MODULE_7__.tabBreakpoint}{
			${sl} {
				${generateTransformCSS(transform, 'tablet')}
			}
		}
		${_data__WEBPACK_IMPORTED_MODULE_7__.mobileBreakpoint}{
			${sl} {
				${generateTransformCSS(transform, 'mobile')}
			}
		}
	`;
};
const getMaskCSS = mask => {
  const {
    isMask = false,
    shape = {
      type: 'circle'
    },
    size = {
      type: 'contain',
      scale: '100%'
    },
    position = {
      type: 'center center',
      x: 50,
      y: 50
    },
    repeat = 'no-repeat'
  } = mask || {};
  const svgShape = [{
    svg: _Components_Mask_assets_shapes_circle_svg__WEBPACK_IMPORTED_MODULE_1__["default"],
    type: 'circle'
  }, {
    svg: _Components_Mask_assets_shapes_flower_svg__WEBPACK_IMPORTED_MODULE_2__["default"],
    type: 'flower'
  }, {
    svg: _Components_Mask_assets_shapes_sketch_svg__WEBPACK_IMPORTED_MODULE_4__["default"],
    type: 'sketch'
  }, {
    svg: _Components_Mask_assets_shapes_triangle_svg__WEBPACK_IMPORTED_MODULE_5__["default"],
    type: 'triangle'
  }, {
    svg: _Components_Mask_assets_shapes_blob_svg__WEBPACK_IMPORTED_MODULE_0__["default"],
    type: 'blob'
  }, {
    svg: _Components_Mask_assets_shapes_hexagon_svg__WEBPACK_IMPORTED_MODULE_3__["default"],
    type: 'hexagon'
  }];
  const getShape = type => svgShape.find(e => e.type === type);
  // No type yet means Circle, the first option the Mask control shows.
  const shapeType = shape?.type || 'circle';
  const shapeSvg = 'custom' === shapeType ? null : getShape(shapeType)?.svg;

  // An unknown shape prints no mask instead of throwing.
  if (!isMask || 'custom' !== shapeType && !shapeSvg) {
    return '';
  }
  const sizeType = oneOf(size?.type, ['contain', 'cover', 'custom', 'auto'], 'contain');
  const maskSize = 'custom' === sizeType ? (0,_common__WEBPACK_IMPORTED_MODULE_6__.sanitizeCSSValue)(size?.scale) || '100%' : sizeType;
  const maskRepeat = oneOf(repeat, ['no-repeat', 'repeat', 'repeat-x', 'repeat-y', 'round', 'space'], 'no-repeat');
  return `-webkit-mask-image: ${'custom' === shapeType ? safeCSSUrl(shape.url) : `url(${shapeSvg})`};
		-webkit-mask-size: ${maskSize};
		${position?.type === 'custom' ? `${isValidCSS('-webkit-mask-position-x', position.x)}
			${isValidCSS('-webkit-mask-position-y', position.y)}` : `${isValidCSS('-webkit-mask-position', position?.type)}`}
		${sizeType !== 'cover' ? `-webkit-mask-repeat: ${maskRepeat};` : ''}`;
};

/***/ }),

/***/ "../bpl-tools/utils/googleFonts.js":
/*!*****************************************!*\
  !*** ../bpl-tools/utils/googleFonts.js ***!
  \*****************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   getGoogleFonts: () => (/* binding */ getGoogleFonts),
/* harmony export */   isGoogleFontsOn: () => (/* binding */ isGoogleFontsOn),
/* harmony export */   setGoogleFonts: () => (/* binding */ setGoogleFonts)
/* harmony export */ });
/**
 * Whether this plugin may load Google Fonts. **Off until the plugin turns it on.**
 *
 * While it is off, getTypoCSS() returns an empty googleFontLink, so no request goes to
 * fonts.googleapis.com, and <Typography /> shows a note instead of the "Load Google Font" toggle.
 *
 * Each plugin bundles its own copy of bpl-tools, so the switch belongs to that plugin alone. Turn it
 * on in every bundle that renders block CSS: the editor (Edit.js) and the frontend (view script).
 *
 *   setGoogleFonts({ enabled: Boolean(prefixgooglefonts ?? false), settingsUrl: prefixgooglefontsurl ?? '' });
 *
 * `enabled` should follow a setting an administrator turned on (WordPress.org guideline 7: no
 * request to another server without consent). `settingsUrl` is where that setting is; the
 * Typography note links to it. Leave it '' for users who can't change it.
 *
 * Passing a boolean works too: setGoogleFonts(true).
 */

let state = {
  enabled: false,
  settingsUrl: ''
};
const setGoogleFonts = (value = false) => {
  const {
    enabled = false,
    settingsUrl = ''
  } = 'object' === typeof value && null !== value ? value : {
    enabled: value
  };
  state = {
    enabled: true === enabled,
    settingsUrl: 'string' === typeof settingsUrl ? settingsUrl : ''
  };
};
const getGoogleFonts = () => state;
const isGoogleFontsOn = () => state.enabled;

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

/***/ "../bpl-tools/utils/options.js":
/*!*************************************!*\
  !*** ../bpl-tools/utils/options.js ***!
  \*************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   animationTypes: () => (/* binding */ animationTypes),
/* harmony export */   bgTypes: () => (/* binding */ bgTypes),
/* harmony export */   borderStyles: () => (/* binding */ borderStyles),
/* harmony export */   emUnit: () => (/* binding */ emUnit),
/* harmony export */   gradients: () => (/* binding */ gradients),
/* harmony export */   normalHoverTabs: () => (/* binding */ normalHoverTabs),
/* harmony export */   overflows: () => (/* binding */ overflows),
/* harmony export */   perUnit: () => (/* binding */ perUnit),
/* harmony export */   pxUnit: () => (/* binding */ pxUnit),
/* harmony export */   remUnit: () => (/* binding */ remUnit),
/* harmony export */   sides: () => (/* binding */ sides),
/* harmony export */   vhUnit: () => (/* binding */ vhUnit),
/* harmony export */   vwUnit: () => (/* binding */ vwUnit)
/* harmony export */ });
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__);

const normalHoverTabs = [{
  title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Normal', "portfolio-block"),
  name: 'normal'
}, {
  title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Hover', "portfolio-block"),
  name: 'hover'
}];
const borderStyles = [{
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Solid', "portfolio-block"),
  value: 'solid'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Dashed', "portfolio-block"),
  value: 'dashed'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Dotted', "portfolio-block"),
  value: 'dotted'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Double', "portfolio-block"),
  value: 'double'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Groove', "portfolio-block"),
  value: 'groove'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Inset', "portfolio-block"),
  value: 'inset'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Outset', "portfolio-block"),
  value: 'outset'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Ridge', "portfolio-block"),
  value: 'ridge'
}];
const pxUnit = (def = 0) => ({
  value: 'px',
  label: 'px',
  default: def
});
const perUnit = (def = 0) => ({
  value: '%',
  label: '%',
  default: def
});
const emUnit = (def = 0) => ({
  value: 'em',
  label: 'em',
  default: def
});
const remUnit = (def = 0) => ({
  value: 'rem',
  label: 'rem',
  default: def
});
const vwUnit = (def = 0) => ({
  value: 'vw',
  label: 'vw',
  default: def
});
const vhUnit = (def = 0) => ({
  value: 'vh',
  label: 'vh',
  default: def
});
const sides = [{
  value: 'all',
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('All Sides', "portfolio-block")
}, {
  value: 'top',
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Top', "portfolio-block")
}, {
  value: 'right',
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Right', "portfolio-block")
}, {
  value: 'bottom',
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Bottom', "portfolio-block")
}, {
  value: 'left',
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Left', "portfolio-block")
}, {
  value: 'topRight',
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Top Right', "portfolio-block")
}, {
  value: 'topBottom',
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Top Bottom', "portfolio-block")
}, {
  value: 'topLeft',
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Top Left', "portfolio-block")
}, {
  value: 'topRightBottom',
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Top Right Bottom', "portfolio-block")
}, {
  value: 'topRightLeft',
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Top Right Left', "portfolio-block")
}, {
  value: 'topBottomLeft',
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Top Bottom Left', "portfolio-block")
}, {
  value: 'rightBottom',
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Right Bottom', "portfolio-block")
}, {
  value: 'rightLeft',
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Right Left', "portfolio-block")
}, {
  value: 'rightBottomLeft',
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Right Bottom Left', "portfolio-block")
}, {
  value: 'bottomLeft',
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Bottom Left', "portfolio-block")
}];
const gradients = [{
  name: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Rose Pink', "portfolio-block"),
  slug: 'rose-pink',
  gradient: 'linear-gradient(135deg, #F64C7F, #FC8CAD)'
}, {
  name: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Sky Blue', "portfolio-block"),
  slug: 'sky-blue',
  gradient: 'linear-gradient(135deg, #0040E3, #18D4FD)'
}, {
  name: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Sunset Orange', "portfolio-block"),
  slug: 'sunset-orange',
  gradient: 'linear-gradient(135deg, #E47B00, #FFB460)'
}, {
  name: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Emerald Green', "portfolio-block"),
  slug: 'emerald-green',
  gradient: 'linear-gradient(135deg, #0B8E41, #34E074)'
}, {
  name: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Lavender Red', "portfolio-block"),
  slug: 'lavender-red',
  gradient: 'linear-gradient(135deg, #8237FF, #EF6D7F)'
}, {
  name: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Violet Purple', "portfolio-block"),
  slug: 'violet-purple',
  gradient: 'linear-gradient(135deg, #856BFE, #A997F7)'
}];
const bgTypes = [{
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Solid', "portfolio-block"),
  value: 'solid'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Gradient', "portfolio-block"),
  value: 'gradient'
}];
const overflows = [{
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Default', "portfolio-block"),
  value: ''
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Auto', "portfolio-block"),
  value: 'auto'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Hidden', "portfolio-block"),
  value: 'hidden'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Visible', "portfolio-block"),
  value: 'visible'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Scroll', "portfolio-block"),
  value: 'scroll'
}];
const animationTypes = [{
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('None', "portfolio-block"),
  value: ''
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Fade Up', "portfolio-block"),
  value: 'fade-up'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Fade Down', "portfolio-block"),
  value: 'fade-down'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Fade Left', "portfolio-block"),
  value: 'fade-left'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Fade Right', "portfolio-block"),
  value: 'fade-right'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Fade Up Left', "portfolio-block"),
  value: 'fade-up-left'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Fade Up Right', "portfolio-block"),
  value: 'fade-up-right'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Fade Down Left', "portfolio-block"),
  value: 'fade-down-left'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Fade Down Right', "portfolio-block"),
  value: 'fade-down-right'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Flip Left', "portfolio-block"),
  value: 'flip-left'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Flip Right', "portfolio-block"),
  value: 'flip-right'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Flip Up', "portfolio-block"),
  value: 'flip-up'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Flip Down', "portfolio-block"),
  value: 'flip-down'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Zoom In', "portfolio-block"),
  value: 'zoom-in'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Zoom In Up', "portfolio-block"),
  value: 'zoom-in-up'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Zoom In Down', "portfolio-block"),
  value: 'zoom-in-down'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Zoom In Left', "portfolio-block"),
  value: 'zoom-in-left'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Zoom In Right', "portfolio-block"),
  value: 'zoom-in-right'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Zoom Out', "portfolio-block"),
  value: 'zoom-out'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Zoom Out Up', "portfolio-block"),
  value: 'zoom-out-up'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Zoom Out Down', "portfolio-block"),
  value: 'zoom-out-down'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Zoom Out Right', "portfolio-block"),
  value: 'zoom-out-right'
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Zoom Out Left', "portfolio-block"),
  value: 'zoom-out-left'
}];

/***/ }),

/***/ "./node_modules/dompurify/dist/purify.es.mjs":
/*!***************************************************!*\
  !*** ./node_modules/dompurify/dist/purify.es.mjs ***!
  \***************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ purify_default)
/* harmony export */ });
/*! @license DOMPurify 3.5.2 | (c) Cure53 and other contributors | Released under the Apache license 2.0 and Mozilla Public License 2.0 | github.com/cure53/DOMPurify/blob/3.5.2/LICENSE */
function _OverloadYield(e, d) {
	this.v = e, this.k = d;
}
function _arrayLikeToArray(r, a) {
	(null == a || a > r.length) && (a = r.length);
	for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e];
	return n;
}
function _iterableToArrayLimit(r, l) {
	var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
	if (Array.isArray(r) && (null == t || t === ("undefined" != typeof Symbol && [][Symbol.iterator]) || t === []["@@iterator"])) return r;
	if (null != t) {
		var e, n, i, a, o = [], u = !0, f = !1;
		try {
			if (i = (t = t.call(r)).next, 0 === l) {
				if (Object(t) !== t) return;
				u = !1;
			} else for (; !(u = (e = i.call(t)).done) && (o.push(e.value), o.length !== l); u = !0);
		} catch (r) {
			f = !0, n = r;
		} finally {
			try {
				if (!u && null != (a = t.return) && (a = a.call(t), Object(a) !== a)) return;
			} finally {
				if (f) throw n;
			}
		}
		return o;
	}
}
function _nonIterableRest() {
	throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
/*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */
function _slicedToArray(r, e) {
	return _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest();
}
function _unsupportedIterableToArray(r, a) {
	if (r) {
		if ("string" == typeof r) return _arrayLikeToArray(r, a);
		var t = {}.toString.call(r).slice(8, -1);
		return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0;
	}
}
function AsyncGenerator(e) {
	var t, n;
	function resume(t, n) {
		try {
			var r = e[t](n), o = r.value, u = o instanceof _OverloadYield;
			Promise.resolve(u ? o.v : o).then(function(n) {
				if (u) {
					var i = "return" === t && o.k ? t : "next";
					if (!o.k || n.done) return resume(i, n);
					n = e[i](n).value;
				}
				settle(!!r.done, n);
			}, function(e) {
				resume("throw", e);
			});
		} catch (e) {
			settle(2, e);
		}
	}
	function settle(e, r) {
		2 === e ? t.reject(r) : t.resolve({
			value: r,
			done: e
		}), (t = t.next) ? resume(t.key, t.arg) : n = null;
	}
	this._invoke = function(e, r) {
		return new Promise(function(o, u) {
			var i = {
				key: e,
				arg: r,
				resolve: o,
				reject: u,
				next: null
			};
			n ? n = n.next = i : (t = n = i, resume(e, r));
		});
	}, "function" != typeof e.return && (this.return = void 0);
}
AsyncGenerator.prototype["function" == typeof Symbol && Symbol.asyncIterator || "@@asyncIterator"] = function() {
	return this;
}, AsyncGenerator.prototype.next = function(e) {
	return this._invoke("next", e);
}, AsyncGenerator.prototype.throw = function(e) {
	return this._invoke("throw", e);
}, AsyncGenerator.prototype.return = function(e) {
	return this._invoke("return", e);
};
const entries = Object.entries;
const objectKeys = Object.keys;
const setPrototypeOf = Object.setPrototypeOf;
const getPrototypeOf = Object.getPrototypeOf;
const getOwnPropertyDescriptor = Object.getOwnPropertyDescriptor;
const freeze = Object.freeze;
const seal = Object.seal;
const create = Object.create;
const apply = Reflect.apply;
const construct = Reflect.construct;
const NODE_TYPE = {
	element: 1,
	text: 3,
	processingInstruction: 7,
	comment: 8,
	document: 9,
	documentFragment: 11
};
const arrayForEach = unapply(Array.prototype.forEach);
const arrayLastIndexOf = unapply(Array.prototype.lastIndexOf);
const arrayPop = unapply(Array.prototype.pop);
const arrayPush = unapply(Array.prototype.push);
const arraySlice = unapply(Array.prototype.slice);
const arraySplice = unapply(Array.prototype.splice);
const arrayIsArray = Array.isArray;
const setCreate = unconstruct(Set);
const setAdd = unapply(Set.prototype.add);
const setHas = unapply(Set.prototype.has);
const setDelete = unapply(Set.prototype.delete);
const mapCreate = unconstruct(Map);
const mapGet = unapply(Map.prototype.get);
const mapSet = unapply(Map.prototype.set);
const stringToLowerCase = unapply(String.prototype.toLowerCase);
const stringToString = unapply(String.prototype.toString);
const stringMatch = unapply(String.prototype.match);
const stringReplace = unapply(String.prototype.replace);
const stringIndexOf = unapply(String.prototype.indexOf);
const stringTrim = unapply(String.prototype.trim);
const numberToString = unapply(Number.prototype.toString);
const booleanToString = unapply(Boolean.prototype.toString);
const bigintToString = typeof BigInt === "undefined" ? null : unapply(BigInt.prototype.toString);
const symbolToString = typeof Symbol === "undefined" ? null : unapply(Symbol.prototype.toString);
const objectHasOwnProperty = unapply(Object.prototype.hasOwnProperty);
const objectToString = unapply(Object.prototype.toString);
const regExpTestRaw = RegExp.prototype.test;
const regExpTest = function regExpTest(regExp, value) {
	if (regExp instanceof RegExp) regExp.lastIndex = 0;
	return apply(regExpTestRaw, regExp, [value]);
};
const typeErrorCreate = unconstruct(TypeError);
/**
* Creates a new function that calls the given function with a specified thisArg and arguments.
*
* @param func - The function to be wrapped and called.
* @returns A new function that calls the given function with a specified thisArg and arguments.
*/
function unapply(func) {
	return function(thisArg) {
		for (var _len = arguments.length, args = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++) args[_key - 1] = arguments[_key];
		return apply(func, thisArg, args);
	};
}
/**
* Creates a new function that constructs an instance of the given constructor function with the provided arguments.
*
* @param func - The constructor function to be wrapped and called.
* @returns A new function that constructs an instance of the given constructor function with the provided arguments.
*/
function unconstruct(Func) {
	return function() {
		for (var _len2 = arguments.length, args = new Array(_len2), _key2 = 0; _key2 < _len2; _key2++) args[_key2] = arguments[_key2];
		return construct(Func, args);
	};
}
/**
* Add properties to a lookup table
*
* @param set - The set to which elements will be added.
* @param array - The array containing elements to be added to the set.
* @param transformCaseFunc - An optional function to transform the case of each element before adding to the set.
* @returns The modified set with added elements.
*/
function addToSet(set, array) {
	let transformCaseFunc = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : stringToLowerCase;
	setPrototypeOf(set, null);
	if (!arrayIsArray(array)) return set;
	let l = array.length;
	while (l--) {
		const element = array[l];
		set[typeof element === "string" ? transformCaseFunc(element) : element] = true;
	}
	return set;
}
/**
* Copy an array to harden against CSPP: holes are filled with null, so a
* polluted Array.prototype index cannot show through. The caller's array is
* left untouched.
*
* @param array - The array to be copied.
* @returns The cleaned copy of the array
*/
function cleanArray(array) {
	const copy = [];
	for (let index = 0; index < array.length; index++) copy[index] = objectHasOwnProperty(array, index) ? array[index] : null;
	return copy;
}
/**
* Shallow clone an object
*
* @param object - The object to be cloned.
* @returns A new object that copies the original.
*/
function clone(object) {
	const newObject = create(null);
	for (const _ref of entries(object)) {
		var _ref2 = _slicedToArray(_ref, 2);
		const property = _ref2[0];
		const value = _ref2[1];
		if (arrayIsArray(value)) newObject[property] = cleanArray(value);
		else if (value && typeof value === "object" && value.constructor === Object) newObject[property] = clone(value);
		else newObject[property] = value;
	}
	return newObject;
}
/**
* Copy a flat lookup table
*
* @param set - The set to copy.
* @returns A new prototype-free set with the same entries.
*/
function cloneSet(set) {
	const newSet = create(null);
	const keys = objectKeys(set);
	let l = keys.length;
	while (l--) newSet[keys[l]] = set[keys[l]];
	return newSet;
}
/**
* Convert non-node values into strings without depending on direct property access.
*
* @param value - The value to stringify.
* @returns A string representation of the provided value.
*/
function stringifyValue(value) {
	switch (typeof value) {
		case "string": return value;
		case "number": return numberToString(value);
		case "boolean": return booleanToString(value);
		case "bigint": return bigintToString ? bigintToString(value) : "0";
		case "symbol": return symbolToString ? symbolToString(value) : "Symbol()";
		case "undefined": return objectToString(value);
		case "function":
		case "object": {
			if (value === null) return objectToString(value);
			const valueAsRecord = value;
			const valueToString = lookupGetter(valueAsRecord, "toString");
			if (typeof valueToString === "function") {
				const stringified = valueToString(valueAsRecord);
				return typeof stringified === "string" ? stringified : objectToString(stringified);
			}
			return objectToString(value);
		}
		default: return objectToString(value);
	}
}
/**
* This method automatically checks if the prop is function or getter and behaves accordingly.
*
* @param object - The object to look up the getter function in its prototype chain.
* @param prop - The property name for which to find the getter function.
* @returns The getter function found in the prototype chain or a fallback function.
*/
function lookupGetter(object, prop) {
	while (object !== null) {
		const desc = getOwnPropertyDescriptor(object, prop);
		if (desc) {
			if (desc.get) return unapply(desc.get);
			if (typeof desc.value === "function") return unapply(desc.value);
		}
		object = getPrototypeOf(object);
	}
	function fallbackValue() {
		return null;
	}
	return fallbackValue;
}
/**
* Like lookupGetter, but for accessor properties only, and returns null
* instead of a null-returning fallback when no getter exists on the chain.
* Lets a caller fall back to a direct property read in environments that
* lack the getter, where a fallback returning null would be indistinguishable
* from a legitimate null value (e.g. namespaceURI of a no-namespace element).
*
* @param object - The object (usually a prototype) to start the lookup at.
* @param prop - The accessor property name.
* @returns The unapplied getter, or null if none was found.
*/
function lookupAccessor(object, prop) {
	while (object !== null) {
		const desc = getOwnPropertyDescriptor(object, prop);
		if (desc) return desc.get ? unapply(desc.get) : null;
		object = getPrototypeOf(object);
	}
	return null;
}
function isRegex(value) {
	if (!value) return false;
	try {
		regExpTest(value, "");
		return true;
	} catch (_unused) {
		return false;
	}
}
const html$1 = freeze([
	"a",
	"abbr",
	"acronym",
	"address",
	"area",
	"article",
	"aside",
	"audio",
	"b",
	"bdi",
	"bdo",
	"big",
	"blink",
	"blockquote",
	"body",
	"br",
	"button",
	"canvas",
	"caption",
	"center",
	"cite",
	"code",
	"col",
	"colgroup",
	"content",
	"data",
	"datalist",
	"dd",
	"decorator",
	"del",
	"details",
	"dfn",
	"dialog",
	"dir",
	"div",
	"dl",
	"dt",
	"element",
	"em",
	"fieldset",
	"figcaption",
	"figure",
	"font",
	"footer",
	"form",
	"h1",
	"h2",
	"h3",
	"h4",
	"h5",
	"h6",
	"head",
	"header",
	"hgroup",
	"hr",
	"html",
	"i",
	"img",
	"input",
	"ins",
	"kbd",
	"label",
	"legend",
	"li",
	"main",
	"map",
	"mark",
	"marquee",
	"menu",
	"menuitem",
	"meter",
	"nav",
	"nobr",
	"ol",
	"optgroup",
	"option",
	"output",
	"p",
	"picture",
	"pre",
	"progress",
	"q",
	"rp",
	"rt",
	"ruby",
	"s",
	"samp",
	"search",
	"section",
	"select",
	"shadow",
	"slot",
	"small",
	"source",
	"spacer",
	"span",
	"strike",
	"strong",
	"style",
	"sub",
	"summary",
	"sup",
	"table",
	"tbody",
	"td",
	"template",
	"textarea",
	"tfoot",
	"th",
	"thead",
	"time",
	"tr",
	"track",
	"tt",
	"u",
	"ul",
	"var",
	"video",
	"wbr"
]);
const svg$1 = freeze([
	"svg",
	"a",
	"altglyph",
	"altglyphdef",
	"altglyphitem",
	"animatecolor",
	"animatemotion",
	"animatetransform",
	"circle",
	"clippath",
	"defs",
	"desc",
	"ellipse",
	"filter",
	"font",
	"g",
	"glyph",
	"glyphref",
	"hkern",
	"image",
	"line",
	"lineargradient",
	"marker",
	"mask",
	"metadata",
	"mpath",
	"path",
	"pattern",
	"polygon",
	"polyline",
	"radialgradient",
	"rect",
	"stop",
	"style",
	"switch",
	"symbol",
	"text",
	"textpath",
	"title",
	"tref",
	"tspan",
	"view",
	"vkern"
]);
const svgFilters = freeze([
	"feBlend",
	"feColorMatrix",
	"feComponentTransfer",
	"feComposite",
	"feConvolveMatrix",
	"feDiffuseLighting",
	"feDisplacementMap",
	"feDistantLight",
	"feDropShadow",
	"feFlood",
	"feFuncA",
	"feFuncB",
	"feFuncG",
	"feFuncR",
	"feGaussianBlur",
	"feImage",
	"feMerge",
	"feMergeNode",
	"feMorphology",
	"feOffset",
	"fePointLight",
	"feSpecularLighting",
	"feSpotLight",
	"feTile",
	"feTurbulence"
]);
const svgDisallowed = freeze([
	"animate",
	"color-profile",
	"cursor",
	"discard",
	"font-face",
	"font-face-format",
	"font-face-name",
	"font-face-src",
	"font-face-uri",
	"foreignobject",
	"hatch",
	"hatchpath",
	"mesh",
	"meshgradient",
	"meshpatch",
	"meshrow",
	"missing-glyph",
	"script",
	"set",
	"solidcolor",
	"unknown",
	"use"
]);
const mathMl$1 = freeze([
	"math",
	"menclose",
	"merror",
	"mfenced",
	"mfrac",
	"mglyph",
	"mi",
	"mlabeledtr",
	"mmultiscripts",
	"mn",
	"mo",
	"mover",
	"mpadded",
	"mphantom",
	"mroot",
	"mrow",
	"ms",
	"mspace",
	"msqrt",
	"mstyle",
	"msub",
	"msup",
	"msubsup",
	"mtable",
	"mtd",
	"mtext",
	"mtr",
	"munder",
	"munderover",
	"mprescripts"
]);
const mathMlDisallowed = freeze([
	"maction",
	"maligngroup",
	"malignmark",
	"mlongdiv",
	"mscarries",
	"mscarry",
	"msgroup",
	"mstack",
	"msline",
	"msrow",
	"semantics",
	"annotation",
	"annotation-xml",
	"none"
]);
const text = freeze(["#text"]);
const html = freeze([
	"accept",
	"action",
	"align",
	"alt",
	"autocapitalize",
	"autocomplete",
	"autopictureinpicture",
	"autoplay",
	"background",
	"bgcolor",
	"border",
	"capture",
	"cellpadding",
	"cellspacing",
	"checked",
	"cite",
	"class",
	"clear",
	"color",
	"cols",
	"colspan",
	"command",
	"commandfor",
	"controls",
	"controlslist",
	"coords",
	"crossorigin",
	"datetime",
	"decoding",
	"default",
	"dir",
	"disabled",
	"disablepictureinpicture",
	"disableremoteplayback",
	"download",
	"draggable",
	"enctype",
	"enterkeyhint",
	"exportparts",
	"face",
	"for",
	"headers",
	"height",
	"hidden",
	"high",
	"href",
	"hreflang",
	"id",
	"inert",
	"inputmode",
	"integrity",
	"ismap",
	"kind",
	"label",
	"lang",
	"list",
	"loading",
	"loop",
	"low",
	"max",
	"maxlength",
	"media",
	"method",
	"min",
	"minlength",
	"multiple",
	"muted",
	"name",
	"nonce",
	"noshade",
	"novalidate",
	"nowrap",
	"open",
	"optimum",
	"part",
	"pattern",
	"placeholder",
	"playsinline",
	"popover",
	"popovertarget",
	"popovertargetaction",
	"poster",
	"preload",
	"pubdate",
	"radiogroup",
	"readonly",
	"rel",
	"required",
	"rev",
	"reversed",
	"role",
	"rows",
	"rowspan",
	"spellcheck",
	"scope",
	"selected",
	"shape",
	"size",
	"sizes",
	"slot",
	"span",
	"srclang",
	"start",
	"src",
	"srcset",
	"step",
	"style",
	"summary",
	"tabindex",
	"title",
	"translate",
	"type",
	"usemap",
	"valign",
	"value",
	"width",
	"wrap",
	"xmlns"
]);
const svg = freeze([
	"accent-height",
	"accumulate",
	"additive",
	"alignment-baseline",
	"amplitude",
	"ascent",
	"attributename",
	"attributetype",
	"azimuth",
	"basefrequency",
	"baseline-shift",
	"begin",
	"bias",
	"by",
	"class",
	"clip",
	"clippathunits",
	"clip-path",
	"clip-rule",
	"color",
	"color-interpolation",
	"color-interpolation-filters",
	"color-profile",
	"color-rendering",
	"cx",
	"cy",
	"d",
	"dx",
	"dy",
	"diffuseconstant",
	"direction",
	"display",
	"divisor",
	"dominant-baseline",
	"dur",
	"edgemode",
	"elevation",
	"end",
	"exponent",
	"fill",
	"fill-opacity",
	"fill-rule",
	"filter",
	"filterunits",
	"flood-color",
	"flood-opacity",
	"font-family",
	"font-size",
	"font-size-adjust",
	"font-stretch",
	"font-style",
	"font-variant",
	"font-weight",
	"fx",
	"fy",
	"g1",
	"g2",
	"glyph-name",
	"glyphref",
	"gradientunits",
	"gradienttransform",
	"height",
	"href",
	"id",
	"image-rendering",
	"in",
	"in2",
	"intercept",
	"k",
	"k1",
	"k2",
	"k3",
	"k4",
	"kerning",
	"keypoints",
	"keysplines",
	"keytimes",
	"lang",
	"lengthadjust",
	"letter-spacing",
	"kernelmatrix",
	"kernelunitlength",
	"lighting-color",
	"local",
	"marker-end",
	"marker-mid",
	"marker-start",
	"markerheight",
	"markerunits",
	"markerwidth",
	"maskcontentunits",
	"maskunits",
	"max",
	"mask",
	"mask-type",
	"media",
	"method",
	"mode",
	"min",
	"name",
	"numoctaves",
	"offset",
	"operator",
	"opacity",
	"order",
	"orient",
	"orientation",
	"origin",
	"overflow",
	"paint-order",
	"path",
	"pathlength",
	"patterncontentunits",
	"patterntransform",
	"patternunits",
	"pointer-events",
	"points",
	"preservealpha",
	"preserveaspectratio",
	"primitiveunits",
	"r",
	"rx",
	"ry",
	"radius",
	"refx",
	"refy",
	"repeatcount",
	"repeatdur",
	"restart",
	"result",
	"rotate",
	"scale",
	"seed",
	"shape-rendering",
	"slope",
	"specularconstant",
	"specularexponent",
	"spreadmethod",
	"startoffset",
	"stddeviation",
	"stitchtiles",
	"stop-color",
	"stop-opacity",
	"stroke-dasharray",
	"stroke-dashoffset",
	"stroke-linecap",
	"stroke-linejoin",
	"stroke-miterlimit",
	"stroke-opacity",
	"stroke",
	"stroke-width",
	"style",
	"surfacescale",
	"systemlanguage",
	"tabindex",
	"tablevalues",
	"targetx",
	"targety",
	"transform",
	"transform-origin",
	"text-anchor",
	"text-decoration",
	"text-orientation",
	"text-rendering",
	"textlength",
	"type",
	"u1",
	"u2",
	"unicode",
	"values",
	"vector-effect",
	"viewbox",
	"visibility",
	"version",
	"vert-adv-y",
	"vert-origin-x",
	"vert-origin-y",
	"width",
	"word-spacing",
	"wrap",
	"writing-mode",
	"xchannelselector",
	"ychannelselector",
	"x",
	"x1",
	"x2",
	"xmlns",
	"y",
	"y1",
	"y2",
	"z",
	"zoomandpan"
]);
const mathMl = freeze([
	"accent",
	"accentunder",
	"align",
	"bevelled",
	"close",
	"columnalign",
	"columnlines",
	"columnspacing",
	"columnspan",
	"denomalign",
	"depth",
	"dir",
	"display",
	"displaystyle",
	"encoding",
	"fence",
	"frame",
	"height",
	"href",
	"id",
	"largeop",
	"length",
	"linethickness",
	"lquote",
	"lspace",
	"mathbackground",
	"mathcolor",
	"mathsize",
	"mathvariant",
	"maxsize",
	"minsize",
	"movablelimits",
	"notation",
	"numalign",
	"open",
	"rowalign",
	"rowlines",
	"rowspacing",
	"rowspan",
	"rspace",
	"rquote",
	"scriptlevel",
	"scriptminsize",
	"scriptsizemultiplier",
	"selection",
	"separator",
	"separators",
	"stretchy",
	"subscriptshift",
	"supscriptshift",
	"symmetric",
	"voffset",
	"width",
	"xmlns"
]);
const xml = freeze([
	"xlink:href",
	"xml:id",
	"xlink:title",
	"xml:space",
	"xmlns:xlink"
]);
const MUSTACHE_EXPR = seal(/{{[\w\W]*|^[\w\W]*}}/g);
const ERB_EXPR = seal(/<%[\w\W]*|^[\w\W]*%>/g);
const TMPLIT_EXPR = seal(/\${[\w\W]*/g);
const TMPL_MARKER = seal(/{{|}}|\${|<%|%>/);
const TMPL_MARKER_TRAILING = seal(/[{}%$<]+$/g);
const NON_WHITESPACE = seal(/[^\t\n\f\r ]/);
const NUL = seal(/\u0000/g);
const DATA_ATTR = seal(/^data-[\-\w.\u00B7-\uFFFF]+$/);
const ARIA_ATTR = seal(/^aria-[\-\w]+$/);
const IS_ALLOWED_URI = seal(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i);
const IS_SCRIPT_OR_DATA = seal(/^(?:\w+script|data):/i);
const ATTR_WHITESPACE = seal(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g);
const DOCTYPE_NAME = seal(/^html$/i);
const CUSTOM_ELEMENT = seal(/^[a-z][.\w]*(-[.\w]+)+$/i);
const ELEMENT_MARKUP_PROBE = seal(/<[/\w!]/g);
const COMMENT_MARKUP_PROBE = seal(/<[/\w]/g);
const COMMENT_UNSAFE = seal(/<[/\w]|^-?>|--!?>|<!-$/g);
const FALLBACK_TAG_CLOSE = seal(/<\/no(script|embed|frames)/i);
const SELF_CLOSING_TAG = seal(/\/>/i);
const ATTR_VALUE_BREAKOUT = seal(/((--!?|])>)|<\/(style|script|title|xmp|textarea|noscript|iframe|noembed|noframes)/i);
const LEADING_WHITESPACE = seal(/^[\r\n\t ]+/);
/**
* What the in-place machinery needs from the DOMPurify instance it serves.
* The DOM accessors are the instance's cached, clobber-safe ones. The
* functions below them read state that changes with every sanitize() call,
* or reach back into the walk.
*/
/**
* Everything IN_PLACE needs beyond the normal walk: the caller's tree is
* live, so nodes that leave it have to be disarmed, nodes the walk missed
* have to be caught up on, and a tree that cannot be returned has to be
* emptied.
*
* @param env the owning instance's accessors and callbacks
* @returns the in-place helpers
*/
function createInPlaceSanitizer(env) {
	const getAttributes = env.getAttributes, getChildNodes = env.getChildNodes, getParentNode = env.getParentNode, getShadowRoot = env.getShadowRoot, removeChild = env.removeChild, MutationObserver = env.MutationObserver, readNodeType = env.readNodeType, readNodeName = env.readNodeName, isDocumentFragment = env.isDocumentFragment, stripAttributeNode = env.stripAttributeNode, isPatchLinkageAttribute = env.isPatchLinkageAttribute, transformCase = env.transformCase, isAllowedAttribute = env.isAllowedAttribute, isSafeForXml = env.isSafeForXml, getRemoved = env.getRemoved, createNodeIterator = env.createNodeIterator, sanitizeNode = env.sanitizeNode, runShadowNodeHooks = env.runShadowNodeHooks;
	let visitedNodes = null;
	let returnCounts = null;
	const saveTracking = function saveTracking() {
		return {
			visitedNodes,
			returnCounts
		};
	};
	const startTracking = function startTracking() {
		visitedNodes = setCreate();
		returnCounts = mapCreate();
	};
	const restoreTracking = function restoreTracking(saved) {
		visitedNodes = saved.visitedNodes;
		returnCounts = saved.returnCounts;
	};
	/**
	* Iterative depth-first walk, so deep trees cannot overflow the call stack,
	* reading through the cached getters, so clobbering cannot hide children.
	* When `visit` returns false, the node's children are skipped. With
	* `intoShadow`, open shadow roots are walked after their host's children.
	*
	* @param root where to start
	* @param visit called for every node
	* @param intoShadow whether to enter open shadow roots
	*/
	const walkTree = function walkTree(root, visit) {
		let intoShadow = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : false;
		const stack = [root];
		while (stack.length > 0) {
			const node = stack.pop();
			if (visit(node) === false) continue;
			if (intoShadow && readNodeType(node) === NODE_TYPE.element) {
				const shadowRoot = getShadowRoot(node);
				if (isDocumentFragment(shadowRoot)) stack.push(shadowRoot);
			}
			const childNodes = getChildNodes(node);
			if (childNodes) for (let i = childNodes.length - 1; i >= 0; --i) stack.push(childNodes[i]);
		}
	};
	/**
	* Removes an element's attributes without book-keeping. Used to neutralize
	* nodes discarded from an in-place tree.
	*
	* @param element the element to strip
	* @param keepAllowed whether attributes on the allowlist stay
	*/
	const stripAttributes = function stripAttributes(element, keepAllowed) {
		const attributes = getAttributes(element);
		if (!attributes) return;
		for (let i = attributes.length - 1; i >= 0; --i) {
			const attribute = attributes[i];
			const name = attribute && attribute.name;
			if (typeof name === "string" && !(keepAllowed && isAllowedAttribute(name))) stripAttributeNode(element, attribute, name);
		}
	};
	/**
	* Strips disallowed attributes from every element of a discarded subtree,
	* so a handler that is already queued (a loading image) cannot fire.
	*
	* @param root the root of a removed subtree
	*/
	const neutralizeSubtree = function neutralizeSubtree(root) {
		walkTree(root, (node) => {
			if (readNodeType(node) === NODE_TYPE.element) stripAttributes(node, true);
		});
	};
	/**
	* Fail-closed teardown of an in-place root: strip every disallowed attribute
	* in the subtree first, so nothing armed is left behind, then remove all
	* children and the root's own attributes.
	*
	* @param root the in-place root to empty
	*/
	const neutralizeRoot = function neutralizeRoot(root) {
		neutralizeSubtree(root);
		const childNodes = getChildNodes(root);
		if (childNodes) arrayForEach(arraySlice(childNodes), (child) => {
			try {
				removeChild(root, child);
			} catch (_) {}
		});
		if (readNodeType(root) === NODE_TYPE.element) stripAttributes(root, false);
	};
	/**
	* All nodes under `root`, root first, including open shadow roots. Template
	* content is not entered, it is inert.
	*
	* @param root the in-place root
	* @return the nodes
	*/
	const collectLiveNodes = function collectLiveNodes(root) {
		const nodes = [];
		walkTree(root, (node) => {
			nodes.push(node);
		}, true);
		return nodes;
	};
	/**
	* Watches every <selectedcontent> under the in-place root. The engine
	* re-mirrors the selected <option> into it whenever the walk changes the
	* selection, and drops the previous copy armed and otherwise out of reach.
	*
	* @param before the root's nodes, collected before the walk
	* @return the observer, or null if there is nothing to watch
	*/
	const observeMirrorTargets = function observeMirrorTargets(before) {
		let observer = null;
		if (!MutationObserver) return observer;
		arrayForEach(before, (node) => {
			if (readNodeType(node) === NODE_TYPE.element && transformCase(readNodeName(node)) === "selectedcontent") {
				observer = observer || new MutationObserver(() => void 0);
				observer.observe(node, { childList: true });
			}
		});
		return observer;
	};
	/**
	* Neutralizes every mirror copy that entered or left a watched
	* <selectedcontent>, wherever it is now.
	*
	* @param observer the observer from observeMirrorTargets
	*/
	const neutralizeMirrorCopies = function neutralizeMirrorCopies(observer) {
		arrayForEach(observer.takeRecords(), (record) => {
			arrayForEach(record.addedNodes, neutralizeSubtree);
			arrayForEach(record.removedNodes, neutralizeSubtree);
		});
		observer.disconnect();
	};
	/**
	* Strips disallowed attributes from every element that was under the
	* in-place root when the call started and no longer is, whatever removed
	* or moved it.
	*
	* @param root the in-place root
	* @param before the root's nodes, collected before the walk
	*/
	const neutralizeEscapedElements = function neutralizeEscapedElements(root, before) {
		const reachable = setCreate();
		arrayForEach(collectLiveNodes(root), (node) => {
			if (readNodeType(node) === NODE_TYPE.element) setAdd(reachable, node);
		});
		arrayForEach(before, (node) => {
			if (readNodeType(node) === NODE_TYPE.element && !setHas(reachable, node)) stripAttributes(node, true);
		});
	};
	/**
	* Neutralizes everything that left the in-place tree during the call: what
	* DOMPurify removed, and what hooks or custom elements removed or moved out.
	*
	* @param root the in-place root
	* @param before the root's nodes, collected before the walk
	* @return true if the root itself was removed
	*/
	const neutralizeDiscarded = function neutralizeDiscarded(root, before) {
		let rootRemoved = false;
		arrayForEach(getRemoved(), (entry) => {
			if (entry.element) {
				rootRemoved = rootRemoved || entry.element === root;
				neutralizeSubtree(entry.element);
			}
		});
		neutralizeEscapedElements(root, before);
		return rootRemoved;
	};
	/**
	* Fail-closed teardown of an in-place tree that cannot be returned: empties
	* the root and neutralizes everything that was under it, open shadow roots
	* included.
	*
	* @param root the in-place root
	* @param before the root's nodes, collected before the walk
	*/
	const failClosed = function failClosed(root, before) {
		neutralizeRoot(root);
		neutralizeDiscarded(root, before);
	};
	const MAX_UNVISITED_ROUNDS = 8;
	const TREE_KEPT_CHANGING = "the tree kept changing during in-place sanitization; refusing to return it";
	/**
	* Records that _sanitizeElements processed `node`. No-op outside IN_PLACE.
	* Fails closed when a node that left the tree comes back too often.
	*
	* @param node the node being processed
	*/
	const markVisited = function markVisited(node) {
		if (!visitedNodes) return;
		setAdd(visitedNodes, node);
		const returns = mapGet(returnCounts, node);
		if (returns === void 0) return;
		if (returns >= MAX_UNVISITED_ROUNDS) throw typeErrorCreate(TREE_KEPT_CHANGING);
		mapSet(returnCounts, node, returns + 1);
	};
	/**
	* Forgets that `node` was processed: it was removed or detached. If a hook
	* or custom element puts it back, sanitizeUnvisitedNodes handles it again.
	*
	* @param node the node that left the tree
	*/
	const unmarkVisited = function unmarkVisited(node) {
		if (!visitedNodes) return;
		setDelete(visitedNodes, node);
		if (mapGet(returnCounts, node) === void 0) mapSet(returnCounts, node, 0);
	};
	/**
	* One sanitizeUnvisitedNodes pass over the root or an open shadow root.
	*
	* @param container the root or an open shadow root
	* @param inShadow whether container is a shadow root
	* @param root the in-place root
	* @param original the root's nodes collected before the walk, as a set
	*/
	const sanitizeUnvisitedIn = function sanitizeUnvisitedIn(container, inShadow, root, original) {
		const iterator = createNodeIterator(container);
		let node;
		while (node = iterator.nextNode()) {
			if (!setHas(original, node) || setHas(visitedNodes, node)) continue;
			if (inShadow) runShadowNodeHooks(node);
			sanitizeNode(node, root);
		}
	};
	return {
		saveTracking,
		startTracking,
		restoreTracking,
		markVisited,
		unmarkVisited,
		neutralizeSubtree,
		neutralizePatchLinkage: function neutralizePatchLinkage(root) {
			if (!isSafeForXml()) return;
			walkTree(root, (node) => {
				const nodeType = readNodeType(node);
				if (nodeType === NODE_TYPE.processingInstruction || nodeType === NODE_TYPE.comment && regExpTest(COMMENT_MARKUP_PROBE, node.data)) {
					const parentNode = node === root ? null : getParentNode(node);
					if (parentNode) {
						arrayPush(getRemoved(), { element: node });
						removeChild(parentNode, node);
					}
					return false;
				}
				if (nodeType === NODE_TYPE.element) {
					const element = node;
					const lcTag = transformCase(readNodeName(node));
					try {
						if (element.hasAttribute && element.hasAttribute("patchsrc")) element.removeAttribute("patchsrc");
						if (element.hasAttribute && element.hasAttribute("for") && isPatchLinkageAttribute("for", lcTag)) element.removeAttribute("for");
					} catch (_) {}
				}
				return true;
			});
		},
		collectLiveNodes,
		observeMirrorTargets,
		neutralizeMirrorCopies,
		sanitizeUnvisitedNodes: function sanitizeUnvisitedNodes(root, before) {
			const visited = visitedNodes;
			let original = null;
			const getOriginal = () => {
				if (!original) {
					original = setCreate();
					arrayForEach(before, (beforeNode) => {
						setAdd(original, beforeNode);
					});
				}
				return original;
			};
			for (let round = 0;; round++) {
				const live = collectLiveNodes(root);
				const containers = [root];
				let pending = false;
				arrayForEach(live, (node) => {
					if (readNodeType(node) === NODE_TYPE.documentFragment) arrayPush(containers, node);
					else if (!pending && !setHas(visited, node)) pending = setHas(getOriginal(), node);
				});
				if (!pending) return;
				if (round >= MAX_UNVISITED_ROUNDS) throw typeErrorCreate(TREE_KEPT_CHANGING);
				arrayForEach(containers, (container, index) => {
					sanitizeUnvisitedIn(container, index > 0, root, getOriginal());
				});
			}
		},
		neutralizeDiscarded,
		failClosed
	};
}
const LITERAL_TEXT_ELEMENTS = freeze(addToSet({}, [
	"style",
	"script",
	"xmp",
	"iframe",
	"noembed",
	"noframes",
	"plaintext",
	"noscript"
]));
const ESCAPABLE_TEXT_ELEMENTS = freeze(addToSet({}, ["textarea", "title"]));
const VOID_ELEMENTS = freeze(addToSet({}, [
	"area",
	"base",
	"basefont",
	"bgsound",
	"br",
	"col",
	"embed",
	"frame",
	"hr",
	"img",
	"input",
	"keygen",
	"link",
	"meta",
	"param",
	"source",
	"track",
	"wbr"
]));
const getGlobal = function getGlobal() {
	return typeof window === "undefined" ? null : window;
};
/**
* Creates a no-op policy for internal use only.
* Don't export this function outside this module!
* @param trustedTypes The policy factory.
* @param purifyHostElement The Script element used to load DOMPurify (to determine policy name suffix).
* @return The policy created (or null, if Trusted Types
* are not supported or creating the policy failed).
*/
const _createTrustedTypesPolicy = function _createTrustedTypesPolicy(trustedTypes, purifyHostElement) {
	if (typeof trustedTypes !== "object" || typeof trustedTypes.createPolicy !== "function") return null;
	let suffix = null;
	const ATTR_NAME = "data-tt-policy-suffix";
	if (purifyHostElement && purifyHostElement.hasAttribute(ATTR_NAME)) suffix = purifyHostElement.getAttribute(ATTR_NAME);
	const policyName = "dompurify" + (suffix ? "#" + suffix : "");
	try {
		return trustedTypes.createPolicy(policyName, {
			createHTML(html) {
				return html;
			},
			createScriptURL(scriptUrl) {
				return scriptUrl;
			}
		});
	} catch (_) {
		console.warn("TrustedTypes policy " + policyName + " could not be created.");
		return null;
	}
};
const _createHooksMap = function _createHooksMap() {
	return {
		afterSanitizeAttributes: [],
		afterSanitizeElements: [],
		afterSanitizeShadowDOM: [],
		beforeSanitizeAttributes: [],
		beforeSanitizeElements: [],
		beforeSanitizeShadowDOM: [],
		uponSanitizeAttribute: [],
		uponSanitizeElement: [],
		uponSanitizeShadowNode: []
	};
};
/**
* Resolve a set-valued configuration option.
*
* @param cfg the cloned, prototype-free configuration object
* @param key the configuration property to read
* @param fallback the set to use when the option is absent or not an array
* @param options case transform, and an optional base set to extend a copy of
* @returns a fresh set built from cfg[key], or the fallback
*/
const _resolveSetOption = function _resolveSetOption(cfg, key, fallback, options) {
	return objectHasOwnProperty(cfg, key) && arrayIsArray(cfg[key]) ? addToSet(options.base ? cloneSet(options.base) : {}, cfg[key], options.transform) : fallback;
};
/**
* Resolve an object-valued configuration option.
*
* @param cfg the cloned, prototype-free configuration object
* @param key the configuration property to read
* @param fallback the read-only value to use when the option is absent
* @returns a prototype-free clone of cfg[key], or the fallback
*/
const _resolveObjectOption = function _resolveObjectOption(cfg, key, fallback) {
	const value = objectHasOwnProperty(cfg, key) ? cfg[key] : void 0;
	return value && typeof value === "object" ? clone(value) : fallback;
};
function createDOMPurify() {
	let window = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : getGlobal();
	const DOMPurify = (root) => createDOMPurify(root);
	DOMPurify.version = "3.5.2";
	DOMPurify.removed = [];
	if (!window || !window.document || window.document.nodeType !== NODE_TYPE.document || !window.Element) {
		DOMPurify.isSupported = false;
		return DOMPurify;
	}
	let document = window.document;
	const originalDocument = document;
	const HTMLTemplateElement = window.HTMLTemplateElement, Node = window.Node, Element = window.Element, NodeFilter = window.NodeFilter, DOMParser = window.DOMParser, MutationObserver = window.MutationObserver, trustedTypes = window.trustedTypes;
	const ElementPrototype = Element.prototype;
	const removeChild = lookupGetter(ElementPrototype, "removeChild");
	const removeAttributeNode = lookupGetter(ElementPrototype, "removeAttributeNode");
	const getNextSibling = lookupGetter(ElementPrototype, "nextSibling");
	const closest = lookupGetter(ElementPrototype, "closest");
	const getChildNodes = lookupGetter(ElementPrototype, "childNodes");
	const getParentNode = lookupGetter(ElementPrototype, "parentNode");
	const getShadowRoot = lookupGetter(ElementPrototype, "shadowRoot");
	const getAttributes = lookupGetter(ElementPrototype, "attributes");
	const getNodeType = Node && Node.prototype ? lookupGetter(Node.prototype, "nodeType") : null;
	const getNodeName = Node && Node.prototype ? lookupGetter(Node.prototype, "nodeName") : null;
	const getOwnerDocument = Node && Node.prototype ? lookupGetter(Node.prototype, "ownerDocument") : null;
	const _readNodeType = function _readNodeType(node) {
		return getNodeType ? getNodeType(node) : node.nodeType;
	};
	const _readNodeName = function _readNodeName(node) {
		return getNodeName ? getNodeName(node) : node.nodeName;
	};
	const hostScript = originalDocument.currentScript;
	const currentScript = hostScript && getNodeName && stringToLowerCase(getNodeName(hostScript)) === "script" ? hostScript : null;
	const getNamespaceURI = lookupAccessor(ElementPrototype, "namespaceURI");
	const _readNamespaceURI = function _readNamespaceURI(element) {
		return getNamespaceURI ? getNamespaceURI(element) : element.namespaceURI;
	};
	const _readAttributes = function _readAttributes(node) {
		return _readNodeType(node) === NODE_TYPE.element ? getAttributes(node) : null;
	};
	if (typeof HTMLTemplateElement === "function") {
		const template = document.createElement("template");
		if (template.content && template.content.ownerDocument) document = template.content.ownerDocument;
	}
	let trustedTypesPolicy;
	let emptyHTML = "";
	let defaultTrustedTypesPolicy;
	let defaultTrustedTypesPolicyResolved = false;
	let IN_TRUSTED_TYPES_POLICY = 0;
	const _assertNotInTrustedTypesPolicy = function _assertNotInTrustedTypesPolicy() {
		if (IN_TRUSTED_TYPES_POLICY > 0) throw typeErrorCreate("A configured TRUSTED_TYPES_POLICY callback (createHTML or createScriptURL) must not call DOMPurify.sanitize, as that causes infinite recursion. Do not pass a policy whose callbacks wrap DOMPurify as TRUSTED_TYPES_POLICY; see the \"DOMPurify and Trusted Types\" section of the README.");
	};
	const _callTrustedTypesPolicy = function _callTrustedTypesPolicy(method, value) {
		_assertNotInTrustedTypesPolicy();
		IN_TRUSTED_TYPES_POLICY++;
		try {
			return trustedTypesPolicy[method](value);
		} finally {
			IN_TRUSTED_TYPES_POLICY--;
		}
	};
	const _createTrustedHTML = function _createTrustedHTML(html) {
		return _callTrustedTypesPolicy("createHTML", html);
	};
	const _createTrustedScriptURL = function _createTrustedScriptURL(scriptUrl) {
		return _callTrustedTypesPolicy("createScriptURL", scriptUrl);
	};
	const _signOutput = function _signOutput(html) {
		return trustedTypesPolicy && RETURN_TRUSTED_TYPE ? _createTrustedHTML(html) : html;
	};
	const _getDefaultTrustedTypesPolicy = function _getDefaultTrustedTypesPolicy() {
		if (!defaultTrustedTypesPolicyResolved) {
			defaultTrustedTypesPolicy = _createTrustedTypesPolicy(trustedTypes, currentScript);
			defaultTrustedTypesPolicyResolved = true;
		}
		return defaultTrustedTypesPolicy;
	};
	const _document = document, implementation = _document.implementation, createNodeIterator = _document.createNodeIterator, createDocumentFragment = _document.createDocumentFragment, getElementsByTagName = _document.getElementsByTagName;
	const importNode = originalDocument.importNode;
	let hooks = _createHooksMap();
	/**
	* Expose whether this browser supports running the full DOMPurify.
	*/
	DOMPurify.isSupported = Boolean(implementation) && typeof implementation.createDocument === "function";
	const MUSTACHE_EXPR$1 = MUSTACHE_EXPR, ERB_EXPR$1 = ERB_EXPR, TMPLIT_EXPR$1 = TMPLIT_EXPR, DATA_ATTR$1 = DATA_ATTR, ARIA_ATTR$1 = ARIA_ATTR, IS_SCRIPT_OR_DATA$1 = IS_SCRIPT_OR_DATA, ATTR_WHITESPACE$1 = ATTR_WHITESPACE, CUSTOM_ELEMENT$1 = CUSTOM_ELEMENT;
	let IS_ALLOWED_URI$1 = IS_ALLOWED_URI;
	/**
	* We consider the elements and attributes below to be safe. Ideally
	* don't add any new ones but feel free to remove unwanted ones.
	*/
	let ALLOWED_TAGS = null;
	const DEFAULT_ALLOWED_TAGS = addToSet({}, [
		...html$1,
		...svg$1,
		...svgFilters,
		...mathMl$1,
		...text
	]);
	let ALLOWED_ATTR = null;
	const DEFAULT_ALLOWED_ATTR = addToSet({}, [
		...html,
		...svg,
		...mathMl,
		...xml
	]);
	let CUSTOM_ELEMENT_HANDLING = null;
	let FORBID_TAGS = null;
	let FORBID_ATTR = null;
	let extraTagCheck = null;
	let extraAttrCheck = null;
	let ALLOW_ARIA_ATTR = true;
	let ALLOW_DATA_ATTR = true;
	let ALLOW_UNKNOWN_PROTOCOLS = false;
	let ALLOW_SELF_CLOSE_IN_ATTR = true;
	let SAFE_FOR_TEMPLATES = false;
	let SAFE_FOR_XML = true;
	let WHOLE_DOCUMENT = false;
	let SET_CONFIG = false;
	let SET_CONFIG_ALLOWED_TAGS = null;
	let SET_CONFIG_ALLOWED_ATTR = null;
	let FORCE_BODY = false;
	let RETURN_DOM = false;
	let RETURN_DOM_FRAGMENT = false;
	let RETURN_TRUSTED_TYPE = false;
	let SANITIZE_DOM = true;
	let SANITIZE_NAMED_PROPS = false;
	const SANITIZE_NAMED_PROPS_PREFIX = "user-content-";
	let KEEP_CONTENT = true;
	let IN_PLACE = false;
	let SANITIZED_SHADOW_ROOTS = null;
	let USE_PROFILES = false;
	let FORBID_CONTENTS = null;
	const DEFAULT_FORBID_CONTENTS = addToSet({}, [
		"annotation-xml",
		"audio",
		"colgroup",
		"desc",
		"foreignobject",
		"head",
		"iframe",
		"math",
		"mi",
		"mn",
		"mo",
		"ms",
		"mtext",
		"noembed",
		"noframes",
		"noscript",
		"plaintext",
		"script",
		"selectedcontent",
		"style",
		"svg",
		"template",
		"thead",
		"title",
		"video",
		"xmp"
	]);
	let DATA_URI_TAGS = null;
	const DEFAULT_DATA_URI_TAGS = addToSet({}, [
		"audio",
		"video",
		"img",
		"source",
		"image",
		"track"
	]);
	let URI_SAFE_ATTRIBUTES = null;
	const DEFAULT_URI_SAFE_ATTRIBUTES = addToSet({}, [
		"alt",
		"class",
		"for",
		"id",
		"label",
		"name",
		"pattern",
		"placeholder",
		"role",
		"summary",
		"title",
		"value",
		"style",
		"xmlns"
	]);
	const MATHML_NAMESPACE = "http://www.w3.org/1998/Math/MathML";
	const SVG_NAMESPACE = "http://www.w3.org/2000/svg";
	const HTML_NAMESPACE = "http://www.w3.org/1999/xhtml";
	let NAMESPACE = HTML_NAMESPACE;
	let ALLOWED_NAMESPACES = null;
	const DEFAULT_ALLOWED_NAMESPACES = addToSet({}, [
		MATHML_NAMESPACE,
		SVG_NAMESPACE,
		HTML_NAMESPACE
	], stringToString);
	const DEFAULT_MATHML_TEXT_INTEGRATION_POINTS = freeze(addToSet({}, [
		"mi",
		"mo",
		"mn",
		"ms",
		"mtext"
	]));
	let MATHML_TEXT_INTEGRATION_POINTS = null;
	const DEFAULT_HTML_INTEGRATION_POINTS = freeze(addToSet({}, ["annotation-xml"]));
	let HTML_INTEGRATION_POINTS = null;
	const DEFAULT_CUSTOM_ELEMENT_HANDLING = freeze(create(null));
	const COMMON_SVG_AND_HTML_ELEMENTS = addToSet({}, [
		"title",
		"style",
		"font",
		"a",
		"script"
	]);
	let PARSER_MEDIA_TYPE = null;
	const SUPPORTED_PARSER_MEDIA_TYPES = ["application/xhtml+xml", "text/html"];
	const DEFAULT_PARSER_MEDIA_TYPE = "text/html";
	let transformCaseFunc = null;
	let CONFIG = null;
	let ACTIVE_CONFIG = null;
	const formElement = document.createElement("form");
	const isRegexOrFunction = function isRegexOrFunction(testValue) {
		return testValue instanceof RegExp || testValue instanceof Function;
	};
	/**
	* _parseConfig
	*
	* @param cfg optional config literal
	*/
	const _parseConfig = function _parseConfig() {
		let cfg = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
		if (!cfg || typeof cfg !== "object") cfg = {};
		cfg = clone(cfg);
		PARSER_MEDIA_TYPE = SUPPORTED_PARSER_MEDIA_TYPES.indexOf(cfg.PARSER_MEDIA_TYPE) === -1 ? DEFAULT_PARSER_MEDIA_TYPE : cfg.PARSER_MEDIA_TYPE;
		transformCaseFunc = PARSER_MEDIA_TYPE === "application/xhtml+xml" ? stringToString : stringToLowerCase;
		ALLOWED_TAGS = _resolveSetOption(cfg, "ALLOWED_TAGS", DEFAULT_ALLOWED_TAGS, { transform: transformCaseFunc });
		ALLOWED_ATTR = _resolveSetOption(cfg, "ALLOWED_ATTR", DEFAULT_ALLOWED_ATTR, { transform: transformCaseFunc });
		ALLOWED_NAMESPACES = _resolveSetOption(cfg, "ALLOWED_NAMESPACES", DEFAULT_ALLOWED_NAMESPACES, { transform: stringToString });
		URI_SAFE_ATTRIBUTES = _resolveSetOption(cfg, "ADD_URI_SAFE_ATTR", DEFAULT_URI_SAFE_ATTRIBUTES, {
			transform: transformCaseFunc,
			base: DEFAULT_URI_SAFE_ATTRIBUTES
		});
		DATA_URI_TAGS = _resolveSetOption(cfg, "ADD_DATA_URI_TAGS", DEFAULT_DATA_URI_TAGS, {
			transform: transformCaseFunc,
			base: DEFAULT_DATA_URI_TAGS
		});
		FORBID_CONTENTS = _resolveSetOption(cfg, "FORBID_CONTENTS", DEFAULT_FORBID_CONTENTS, { transform: transformCaseFunc });
		FORBID_TAGS = _resolveSetOption(cfg, "FORBID_TAGS", create(null), { transform: transformCaseFunc });
		FORBID_ATTR = _resolveSetOption(cfg, "FORBID_ATTR", create(null), { transform: transformCaseFunc });
		USE_PROFILES = objectHasOwnProperty(cfg, "USE_PROFILES") ? cfg.USE_PROFILES && typeof cfg.USE_PROFILES === "object" ? clone(cfg.USE_PROFILES) : cfg.USE_PROFILES : false;
		ALLOW_ARIA_ATTR = cfg.ALLOW_ARIA_ATTR !== false;
		ALLOW_DATA_ATTR = cfg.ALLOW_DATA_ATTR !== false;
		ALLOW_UNKNOWN_PROTOCOLS = cfg.ALLOW_UNKNOWN_PROTOCOLS || false;
		ALLOW_SELF_CLOSE_IN_ATTR = cfg.ALLOW_SELF_CLOSE_IN_ATTR !== false;
		SAFE_FOR_TEMPLATES = cfg.SAFE_FOR_TEMPLATES || false;
		SAFE_FOR_XML = cfg.SAFE_FOR_XML !== false;
		WHOLE_DOCUMENT = cfg.WHOLE_DOCUMENT || false;
		RETURN_DOM = cfg.RETURN_DOM || false;
		RETURN_DOM_FRAGMENT = cfg.RETURN_DOM_FRAGMENT || false;
		RETURN_TRUSTED_TYPE = cfg.RETURN_TRUSTED_TYPE || false;
		FORCE_BODY = cfg.FORCE_BODY || false;
		SANITIZE_DOM = cfg.SANITIZE_DOM !== false;
		SANITIZE_NAMED_PROPS = cfg.SANITIZE_NAMED_PROPS || false;
		KEEP_CONTENT = cfg.KEEP_CONTENT !== false;
		IN_PLACE = cfg.IN_PLACE || false;
		IS_ALLOWED_URI$1 = isRegex(cfg.ALLOWED_URI_REGEXP) ? cfg.ALLOWED_URI_REGEXP : IS_ALLOWED_URI;
		NAMESPACE = typeof cfg.NAMESPACE === "string" ? cfg.NAMESPACE : HTML_NAMESPACE;
		MATHML_TEXT_INTEGRATION_POINTS = _resolveObjectOption(cfg, "MATHML_TEXT_INTEGRATION_POINTS", DEFAULT_MATHML_TEXT_INTEGRATION_POINTS);
		HTML_INTEGRATION_POINTS = _resolveObjectOption(cfg, "HTML_INTEGRATION_POINTS", DEFAULT_HTML_INTEGRATION_POINTS);
		const customElementHandling = _resolveObjectOption(cfg, "CUSTOM_ELEMENT_HANDLING", DEFAULT_CUSTOM_ELEMENT_HANDLING);
		CUSTOM_ELEMENT_HANDLING = create(null);
		if (objectHasOwnProperty(customElementHandling, "tagNameCheck") && isRegexOrFunction(customElementHandling.tagNameCheck)) CUSTOM_ELEMENT_HANDLING.tagNameCheck = customElementHandling.tagNameCheck;
		if (objectHasOwnProperty(customElementHandling, "attributeNameCheck") && isRegexOrFunction(customElementHandling.attributeNameCheck)) CUSTOM_ELEMENT_HANDLING.attributeNameCheck = customElementHandling.attributeNameCheck;
		if (objectHasOwnProperty(customElementHandling, "allowCustomizedBuiltInElements") && typeof customElementHandling.allowCustomizedBuiltInElements === "boolean") CUSTOM_ELEMENT_HANDLING.allowCustomizedBuiltInElements = customElementHandling.allowCustomizedBuiltInElements;
		seal(CUSTOM_ELEMENT_HANDLING);
		if (SAFE_FOR_TEMPLATES) ALLOW_DATA_ATTR = false;
		if (RETURN_DOM_FRAGMENT) RETURN_DOM = true;
		if (USE_PROFILES) {
			if ((objectHasOwnProperty(cfg, "ALLOWED_TAGS") || objectHasOwnProperty(cfg, "ALLOWED_ATTR")) && typeof console !== "undefined" && typeof console.warn === "function") console.warn("DOMPurify: USE_PROFILES overrides ALLOWED_TAGS and ALLOWED_ATTR. Do not use these options together.");
			ALLOWED_TAGS = addToSet({}, text);
			ALLOWED_ATTR = create(null);
			if (USE_PROFILES.html === true) {
				addToSet(ALLOWED_TAGS, html$1);
				addToSet(ALLOWED_ATTR, html);
			}
			if (USE_PROFILES.svg === true) {
				addToSet(ALLOWED_TAGS, svg$1);
				addToSet(ALLOWED_ATTR, svg);
				addToSet(ALLOWED_ATTR, xml);
			}
			if (USE_PROFILES.svgFilters === true) {
				addToSet(ALLOWED_TAGS, svgFilters);
				addToSet(ALLOWED_ATTR, svg);
				addToSet(ALLOWED_ATTR, xml);
			}
			if (USE_PROFILES.mathMl === true) {
				addToSet(ALLOWED_TAGS, mathMl$1);
				addToSet(ALLOWED_ATTR, mathMl);
				addToSet(ALLOWED_ATTR, xml);
			}
		}
		extraTagCheck = null;
		extraAttrCheck = null;
		if (objectHasOwnProperty(cfg, "ADD_TAGS")) {
			if (typeof cfg.ADD_TAGS === "function") extraTagCheck = cfg.ADD_TAGS;
			else if (arrayIsArray(cfg.ADD_TAGS)) {
				if (ALLOWED_TAGS === DEFAULT_ALLOWED_TAGS) ALLOWED_TAGS = cloneSet(ALLOWED_TAGS);
				addToSet(ALLOWED_TAGS, cfg.ADD_TAGS, transformCaseFunc);
			}
		}
		if (objectHasOwnProperty(cfg, "ADD_ATTR")) {
			if (typeof cfg.ADD_ATTR === "function") extraAttrCheck = cfg.ADD_ATTR;
			else if (arrayIsArray(cfg.ADD_ATTR)) {
				if (ALLOWED_ATTR === DEFAULT_ALLOWED_ATTR) ALLOWED_ATTR = cloneSet(ALLOWED_ATTR);
				addToSet(ALLOWED_ATTR, cfg.ADD_ATTR, transformCaseFunc);
			}
		}
		if (objectHasOwnProperty(cfg, "ADD_FORBID_CONTENTS") && arrayIsArray(cfg.ADD_FORBID_CONTENTS)) {
			if (FORBID_CONTENTS === DEFAULT_FORBID_CONTENTS) FORBID_CONTENTS = cloneSet(FORBID_CONTENTS);
			addToSet(FORBID_CONTENTS, cfg.ADD_FORBID_CONTENTS, transformCaseFunc);
		}
		if (KEEP_CONTENT) ALLOWED_TAGS["#text"] = true;
		if (WHOLE_DOCUMENT) addToSet(ALLOWED_TAGS, [
			"html",
			"head",
			"body"
		]);
		if (ALLOWED_TAGS.table) {
			ALLOWED_TAGS.tbody = true;
			delete FORBID_TAGS.tbody;
		}
		if (cfg.TRUSTED_TYPES_POLICY) {
			if (typeof cfg.TRUSTED_TYPES_POLICY.createHTML !== "function") throw typeErrorCreate("TRUSTED_TYPES_POLICY configuration option must provide a \"createHTML\" hook.");
			if (typeof cfg.TRUSTED_TYPES_POLICY.createScriptURL !== "function") throw typeErrorCreate("TRUSTED_TYPES_POLICY configuration option must provide a \"createScriptURL\" hook.");
			const previousTrustedTypesPolicy = trustedTypesPolicy;
			trustedTypesPolicy = cfg.TRUSTED_TYPES_POLICY;
			try {
				emptyHTML = _createTrustedHTML("");
			} catch (error) {
				trustedTypesPolicy = previousTrustedTypesPolicy;
				throw error;
			}
		} else if (cfg.TRUSTED_TYPES_POLICY === null) {
			trustedTypesPolicy = void 0;
			emptyHTML = "";
		} else {
			if (trustedTypesPolicy === void 0) trustedTypesPolicy = _getDefaultTrustedTypesPolicy();
			if (trustedTypesPolicy && typeof emptyHTML === "string") emptyHTML = _createTrustedHTML("");
		}
		CONFIG = freeze(cfg);
	};
	const ALL_SVG_TAGS = addToSet({}, [
		...svg$1,
		...svgFilters,
		...svgDisallowed
	]);
	const ALL_MATHML_TAGS = addToSet({}, [...mathMl$1, ...mathMlDisallowed]);
	/**
	* Namespace rules for an element in the SVG namespace.
	*
	* @param tagName the element's lowercase tag name
	* @param parentNamespace the (possibly simulated) parent's namespace
	* @param parentTagName the parent's lowercase tag name
	* @returns true if a spec-compliant parser could produce this element
	*/
	const _checkSvgNamespace = function _checkSvgNamespace(tagName, parentNamespace, parentTagName) {
		if (parentNamespace === HTML_NAMESPACE) return tagName === "svg";
		if (parentNamespace === MATHML_NAMESPACE) return tagName === "svg" && (parentTagName === "annotation-xml" || MATHML_TEXT_INTEGRATION_POINTS[parentTagName]);
		return Boolean(ALL_SVG_TAGS[tagName]);
	};
	/**
	* Namespace rules for an element in the MathML namespace.
	*
	* @param tagName the element's lowercase tag name
	* @param parentNamespace the (possibly simulated) parent's namespace
	* @param parentTagName the parent's lowercase tag name
	* @returns true if a spec-compliant parser could produce this element
	*/
	const _checkMathMlNamespace = function _checkMathMlNamespace(tagName, parentNamespace, parentTagName) {
		if (parentNamespace === HTML_NAMESPACE) return tagName === "math";
		if (parentNamespace === SVG_NAMESPACE) return tagName === "math" && HTML_INTEGRATION_POINTS[parentTagName];
		return Boolean(ALL_MATHML_TAGS[tagName]);
	};
	/**
	* Namespace rules for an element in the HTML namespace.
	*
	* @param tagName the element's lowercase tag name
	* @param parentNamespace the (possibly simulated) parent's namespace
	* @param parentTagName the parent's lowercase tag name
	* @returns true if a spec-compliant parser could produce this element
	*/
	const _checkHtmlNamespace = function _checkHtmlNamespace(tagName, parentNamespace, parentTagName) {
		if (parentNamespace === SVG_NAMESPACE && !HTML_INTEGRATION_POINTS[parentTagName]) return false;
		if (parentNamespace === MATHML_NAMESPACE && !MATHML_TEXT_INTEGRATION_POINTS[parentTagName]) return false;
		return !ALL_MATHML_TAGS[tagName] && (COMMON_SVG_AND_HTML_ELEMENTS[tagName] || !ALL_SVG_TAGS[tagName]);
	};
	/**
	* @param element a DOM element whose namespace is being checked
	* @returns Return false if the element has a
	*  namespace that a spec-compliant parser would never
	*  return. Return true otherwise.
	*/
	const _checkValidNamespace = function _checkValidNamespace(element) {
		const elementNamespace = _readNamespaceURI(element);
		const tagName = stringToLowerCase(_readNodeName(element));
		const parentNode = getParentNode(element);
		let parentNamespace = NAMESPACE;
		let parentTagName = "template";
		if (parentNode && _readNodeType(parentNode) === NODE_TYPE.element) {
			parentNamespace = _readNamespaceURI(parentNode);
			parentTagName = stringToLowerCase(_readNodeName(parentNode));
		}
		if (!ALLOWED_NAMESPACES[elementNamespace]) return false;
		if (elementNamespace === SVG_NAMESPACE) return _checkSvgNamespace(tagName, parentNamespace, parentTagName);
		if (elementNamespace === MATHML_NAMESPACE) return _checkMathMlNamespace(tagName, parentNamespace, parentTagName);
		if (elementNamespace === HTML_NAMESPACE) return _checkHtmlNamespace(tagName, parentNamespace, parentTagName);
		return PARSER_MEDIA_TYPE === "application/xhtml+xml";
	};
	/**
	* _forceRemove
	*
	* @param node a DOM node
	*/
	const _forceRemove = function _forceRemove(node) {
		arrayPush(DOMPurify.removed, { element: node });
		inPlaceTree.unmarkVisited(node);
		const parentNode = node ? getParentNode(node) : null;
		if (!parentNode) throw typeErrorCreate("a node selected for removal could not be detached from its tree and cannot be safely returned; refusing to sanitize in place");
		removeChild(parentNode, node);
	};
	/**
	* Removes an Attr node as that exact node, without book-keeping. Name-based
	* removal lowercases the name in HTML documents and would miss a
	* case-preserved one such as `ONERROR`, so it is only the fallback for
	* clobbered or detached nodes.
	*
	* @param element the element to strip the attribute from
	* @param attribute the Attr node to remove
	* @param name the attribute's name, for the fallback path
	*/
	const _stripAttributeNode = function _stripAttributeNode(element, attribute, name) {
		try {
			removeAttributeNode(element, attribute);
		} catch (_) {
			try {
				element.removeAttribute(name);
			} catch (_) {}
		}
	};
	/**
	* Removes an attribute, preferably as its exact Attr node: name-based
	* removal lowercases the name in HTML documents and misses case-preserved
	* names, e.g. from imported XHTML.
	*
	* @param name an Attribute name
	* @param element a DOM node
	* @param attr the exact Attr node to remove, when the caller has it
	*/
	const _removeAttribute = function _removeAttribute(name, element, attr) {
		if (!attr) try {
			attr = element.getAttributeNode(name);
		} catch (_) {
			attr = null;
		}
		arrayPush(DOMPurify.removed, {
			attribute: attr || null,
			from: element
		});
		if (attr) _stripAttributeNode(element, attr, name);
		else try {
			element.removeAttribute(name);
		} catch (_) {}
		if (name === "is") {
			if (RETURN_DOM || RETURN_DOM_FRAGMENT) try {
				_forceRemove(element);
			} catch (_) {}
			else try {
				element.setAttribute(name, "");
			} catch (_) {}
		}
	};
	/**
	* Patch-linkage attributes (declarative partial updates): `patchsrc`
	* always, `for` everywhere except on <label> and <output>. Gated on
	* SAFE_FOR_XML. Shared by the IN_PLACE pre-pass and _isValidAttribute.
	*
	* @param lcName the transformCaseFunc'd attribute name
	* @param lcTag the transformCaseFunc'd tag name of the carrying element
	* @return true if the attribute is patch linkage and must be dropped
	*/
	const _isPatchLinkageAttribute = function _isPatchLinkageAttribute(lcName, lcTag) {
		if (!SAFE_FOR_XML) return false;
		if (lcName === "patchsrc") return true;
		return lcName === "for" && lcTag !== "label" && lcTag !== "output";
	};
	const inPlaceTree = createInPlaceSanitizer({
		getAttributes,
		getChildNodes,
		getParentNode,
		getShadowRoot,
		removeChild,
		MutationObserver,
		readNodeType: _readNodeType,
		readNodeName: _readNodeName,
		isDocumentFragment: (value) => _isDocumentFragment(value),
		stripAttributeNode: _stripAttributeNode,
		isPatchLinkageAttribute: _isPatchLinkageAttribute,
		transformCase: (name) => transformCaseFunc(name),
		isAllowedAttribute: (name) => Boolean(ALLOWED_ATTR[transformCaseFunc(name)]),
		isSafeForXml: () => SAFE_FOR_XML,
		getRemoved: () => DOMPurify.removed,
		createNodeIterator: (root) => _createNodeIterator(root),
		sanitizeNode(node, root) {
			_sanitizeNode(node, root);
		},
		runShadowNodeHooks(node) {
			_executeHooks(hooks.uponSanitizeShadowNode, node, null);
		}
	});
	/**
	* Takes the FORCE_BODY marker out again. Works on the real body: the walk
	* root is <html> under WHOLE_DOCUMENT, and for DOM input the body may be
	* replaced by the caller's own.
	*
	* @param body the body of the freshly parsed document
	*/
	const _removeForceBodyMarker = function _removeForceBodyMarker(body) {
		const marker = getChildNodes(body)[0];
		if (marker && stringToLowerCase(_readNodeName(marker)) === "remove") _forceRemove(marker);
	};
	/**
	* _initDocument
	*
	* @param dirty - a string of dirty markup
	* @return a DOM, filled with the dirty markup
	*/
	const _initDocument = function _initDocument(dirty) {
		let doc = null;
		let leadingWhitespace = null;
		if (FORCE_BODY) dirty = "<remove></remove>" + dirty;
		else {
			const matches = stringMatch(dirty, LEADING_WHITESPACE);
			leadingWhitespace = matches && matches[0];
		}
		if (PARSER_MEDIA_TYPE === "application/xhtml+xml" && NAMESPACE === HTML_NAMESPACE) dirty = "<html xmlns=\"http://www.w3.org/1999/xhtml\"><head></head><body>" + dirty + "</body></html>";
		const dirtyPayload = trustedTypesPolicy ? _createTrustedHTML(dirty) : dirty;
		if (NAMESPACE === HTML_NAMESPACE) try {
			doc = new DOMParser().parseFromString(dirtyPayload, PARSER_MEDIA_TYPE);
		} catch (_) {}
		if (!doc || !doc.documentElement) {
			doc = implementation.createDocument(NAMESPACE, "template", null);
			try {
				doc.documentElement.innerHTML = dirtyPayload;
			} catch (_) {}
		}
		const body = doc.body || doc.documentElement;
		if (FORCE_BODY) _removeForceBodyMarker(body);
		if (dirty && leadingWhitespace) body.insertBefore(document.createTextNode(leadingWhitespace), body.childNodes[0] || null);
		if (NAMESPACE === HTML_NAMESPACE) return getElementsByTagName.call(doc, WHOLE_DOCUMENT ? "html" : "body")[0];
		return WHOLE_DOCUMENT ? doc.documentElement : body;
	};
	/**
	* Creates a NodeIterator over `root`. ownerDocument is read through the
	* cached getter: a form child named "ownerDocument" shadows the direct
	* read and would make createNodeIterator throw.
	*
	* @param root The node to start traversing on.
	* @param characterDataOnly whether to skip elements
	* @return The created NodeIterator
	*/
	const _createNodeIterator = function _createNodeIterator(root) {
		let characterDataOnly = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : false;
		const doc = getOwnerDocument ? getOwnerDocument(root) : root.ownerDocument;
		return createNodeIterator.call(doc || root, root, (characterDataOnly ? 0 : NodeFilter.SHOW_ELEMENT) | NodeFilter.SHOW_COMMENT | NodeFilter.SHOW_TEXT | NodeFilter.SHOW_PROCESSING_INSTRUCTION | NodeFilter.SHOW_CDATA_SECTION, null);
	};
	/**
	* Replace template expression syntax (mustache, ERB, template
	* literal) with a space; shared by all SAFE_FOR_TEMPLATES scrub
	* sites. Order matters: mustache, then ERB, then template literal.
	*
	* @param value the string to scrub
	* @returns the scrubbed string
	*/
	const _stripTemplateExpressions = function _stripTemplateExpressions(value) {
		value = stringReplace(value, MUSTACHE_EXPR$1, " ");
		value = stringReplace(value, ERB_EXPR$1, " ");
		value = stringReplace(value, TMPLIT_EXPR$1, " ");
		return value;
	};
	/**
	* Strips template expressions from the character data under `node`,
	* template contents included. Runs after the walk, since an expression can
	* also form when a removed element leaves two text nodes adjacent. Works on
	* the nodes rather than on markup, which keeps node references intact and
	* sees `<%` unescaped. Attribute values are handled in _sanitizeAttributes.
	*
	* @param node The root element whose character data should be scrubbed.
	*/
	const _scrubTemplateExpressions2 = function _scrubTemplateExpressions(node) {
		var _node$querySelectorAl;
		_scrubOwnCharacterData(node);
		const templates = (_node$querySelectorAl = node.querySelectorAll) === null || _node$querySelectorAl === void 0 ? void 0 : _node$querySelectorAl.call(node, "template");
		if (templates) arrayForEach(templates, (tmpl) => {
			if (_isDocumentFragment(tmpl.content)) _scrubTemplateExpressions2(tmpl.content);
		});
	};
	const TABLE_STRUCTURE = "table,tbody,thead,tfoot,tr,colgroup";
	const TABLE_REORDERING_PARTS = "caption caption,caption col,caption colgroup,caption tbody,caption td,caption tfoot,caption th,caption thead,caption tr,td caption,td col,td colgroup,td tbody,td td,td tfoot,td th,td thead,td tr,th caption,th col,th colgroup,th tbody,th td,th tfoot,th th,th thead,th tr";
	const TABLE_CONTENT = addToSet({}, [
		"caption",
		"colgroup",
		"col",
		"thead",
		"tbody",
		"tfoot",
		"tr",
		"td",
		"th",
		"style",
		"script",
		"template"
	]);
	/**
	* Moves content the HTML parser would foster-parent to where it would put
	* it: in front of the table. Only a tree the parser did not build, or one
	* changed after the parse, holds such content. Without this, a reparse
	* reorders the text and can join fragments that were not neighbours.
	*
	* @param root The root whose tables should be checked.
	*/
	const _fosterTableContent = function _fosterTableContent(root) {
		var _root$querySelectorAl;
		if (PARSER_MEDIA_TYPE === "application/xhtml+xml") return;
		const structures = (_root$querySelectorAl = root.querySelectorAll) === null || _root$querySelectorAl === void 0 ? void 0 : _root$querySelectorAl.call(root, TABLE_STRUCTURE);
		if (!structures || structures.length === 0) return;
		arrayForEach(structures, (structure) => {
			arrayForEach(arraySlice(getChildNodes(structure)), (child) => {
				const nodeType = _readNodeType(child);
				if (!(nodeType === NODE_TYPE.text ? regExpTest(NON_WHITESPACE, child.data) : nodeType === NODE_TYPE.element && !TABLE_CONTENT[stringToLowerCase(_readNodeName(child))])) return;
				let table = structure;
				while (table && stringToLowerCase(_readNodeName(table)) !== "table") table = table === root ? null : getParentNode(table);
				const tableParent = table && table !== root ? getParentNode(table) : null;
				if (tableParent) try {
					tableParent.insertBefore(child, table);
				} catch (_) {}
			});
		});
	};
	/**
	* Whether a table part sits inside a cell or caption with no table between,
	* a shape the parser repairs by closing the cell or caption and moving the
	* text that follows.
	*
	* @param root The root whose table nesting should be checked.
	* @return true if the parser would reorder table content on a reparse
	*/
	const _tablePartReorders = function _tablePartReorders(root) {
		var _root$querySelectorAl2;
		if (PARSER_MEDIA_TYPE === "application/xhtml+xml") return false;
		const parts = (_root$querySelectorAl2 = root.querySelectorAll) === null || _root$querySelectorAl2 === void 0 ? void 0 : _root$querySelectorAl2.call(root, TABLE_REORDERING_PARTS);
		if (!parts || parts.length === 0) return false;
		let reorders = false;
		arrayForEach(parts, (part) => {
			if (reorders) return;
			const parent = getParentNode(part);
			const nearest = parent && _readNodeType(parent) === NODE_TYPE.element ? closest(parent, "table,caption,td,th") : null;
			if (nearest && stringToLowerCase(_readNodeName(nearest)) !== "table") reorders = true;
		});
		return reorders;
	};
	const MARKER_TAIL_CHARS = "{}%$<";
	const MARKER_HEAD_CHARS = "{}%>";
	/**
	* Whether any two text nodes could complete a marker if reordering brought
	* them together.
	*
	* @param trailing characters ending text nodes
	* @param leading characters starting text nodes
	* @return true if a marker pair is possible
	*/
	const _mayFormMarker = function _mayFormMarker(trailing, leading) {
		return stringIndexOf(trailing, "{") !== -1 && stringIndexOf(leading, "{") !== -1 || stringIndexOf(trailing, "}") !== -1 && stringIndexOf(leading, "}") !== -1 || stringIndexOf(trailing, "$") !== -1 && stringIndexOf(leading, "{") !== -1 || stringIndexOf(trailing, "<") !== -1 && stringIndexOf(leading, "%") !== -1 || stringIndexOf(trailing, "%") !== -1 && stringIndexOf(leading, ">") !== -1;
	};
	/**
	* Normalizes `node` and strips template expressions from its own character
	* data. Template contents and shadow roots are not entered, their own
	* _sanitizeShadowDOM call scrubs them.
	*
	* @param node The root whose own character data should be scrubbed.
	*/
	const _scrubOwnCharacterData = function _scrubOwnCharacterData(node) {
		_fosterTableContent(node);
		node.normalize();
		const walker = _createNodeIterator(node, true);
		let previousText = null;
		const trailingHalfNodes = [];
		let trailingChars = "";
		let leadingChars = "";
		let currentNode = walker.nextNode();
		while (currentNode) {
			let data = currentNode.data;
			if (regExpTest(NUL, data)) {
				data = stringReplace(data, NUL, "");
				currentNode.data = data;
			}
			if (regExpTest(TMPL_MARKER, data)) {
				data = _stripTemplateExpressions(data);
				currentNode.data = data;
			}
			if (data && _readNodeType(currentNode) === NODE_TYPE.text) {
				const first = data[0];
				const last = data.slice(-1);
				if (stringIndexOf(MARKER_TAIL_CHARS, last) !== -1) {
					trailingChars += last;
					arrayPush(trailingHalfNodes, currentNode);
				}
				if (stringIndexOf(MARKER_HEAD_CHARS, first) !== -1) leadingChars += first;
				if (previousText) {
					const tail = previousText.data;
					const boundary = tail[tail.length - 1] + data[0];
					if (regExpTest(TMPL_MARKER, boundary)) previousText.data = _stripTemplateExpressions(tail + data[0]);
				}
				previousText = currentNode;
			}
			currentNode = walker.nextNode();
		}
		if (_mayFormMarker(trailingChars, leadingChars) && _tablePartReorders(node)) arrayForEach(trailingHalfNodes, (textNode) => {
			textNode.data = stringReplace(textNode.data, TMPL_MARKER_TRAILING, "");
		});
	};
	/**
	* Detects DOM clobbering on a form, the only element whose named children
	* shadow its own properties. Each probe compares a direct read with what
	* the property has to be.
	*
	* @param element element to check for clobbering attacks
	* @return true if clobbered, false if safe
	*/
	const _isClobbered = function _isClobbered(element) {
		const realTagName = getNodeName ? getNodeName(element) : null;
		if (typeof realTagName !== "string") return false;
		if (transformCaseFunc(realTagName) !== "form") return false;
		return typeof element.nodeName !== "string" || typeof element.textContent !== "string" || typeof element.removeChild !== "function" || element.attributes !== getAttributes(element) || typeof element.removeAttribute !== "function" || typeof element.removeAttributeNode !== "function" || typeof element.getAttributeNode !== "function" || typeof element.setAttribute !== "function" || typeof element.namespaceURI !== "string" || typeof element.insertBefore !== "function" || typeof element.hasChildNodes !== "function" || element.nodeType !== getNodeType(element) || element.childNodes !== getChildNodes(element);
	};
	/**
	* Reads nodeType through the cached getter, so the result holds for nodes
	* from any realm (GHSA-4w3q-35jp-p934) and cannot be clobbered.
	*
	* @param value anything
	* @return the node type, or null if value is not a DOM node
	*/
	const _nodeTypeOf = function _nodeTypeOf(value) {
		if (!getNodeType || typeof value !== "object" || value === null) return null;
		try {
			const nodeType = getNodeType(value);
			return typeof nodeType === "number" ? nodeType : null;
		} catch (_) {
			return null;
		}
	};
	const _isDocumentFragment = function _isDocumentFragment(value) {
		return _nodeTypeOf(value) === NODE_TYPE.documentFragment;
	};
	const _isNode = function _isNode(value) {
		return _nodeTypeOf(value) !== null;
	};
	function _executeHooks(hooks, currentNode, data) {
		if (hooks.length === 0) return;
		arrayForEach(hooks, (hook) => {
			hook.call(DOMPurify, currentNode, data, CONFIG);
		});
	}
	/**
	* Elements in a state the HTML parser never produces: a void element with
	* children, a text-only element with an element child or, for literal-text
	* elements, with markup-like text. See VOID_ELEMENTS, LITERAL_TEXT_ELEMENTS
	* and ESCAPABLE_TEXT_ELEMENTS. Reads textContent, as an XML document
	* escapes innerHTML. Elements only: a processing instruction's nodeName is
	* its target and can collide with these names.
	*
	* @param currentNode the element to inspect
	* @param tagName the element's transformCaseFunc'd tag name
	* @return true if the element must be removed
	*/
	const _isMalformedElement = function _isMalformedElement(currentNode, tagName) {
		const isVoid = Boolean(VOID_ELEMENTS[tagName]);
		const literal = Boolean(LITERAL_TEXT_ELEMENTS[tagName]);
		if (!isVoid && !literal && !ESCAPABLE_TEXT_ELEMENTS[tagName]) return false;
		if (_readNamespaceURI(currentNode) !== HTML_NAMESPACE) return false;
		if (isVoid) return currentNode.hasChildNodes();
		if (_isNode(currentNode.firstElementChild)) return true;
		return literal && typeof currentNode.textContent === "string" && regExpTest(ELEMENT_MARKUP_PROBE, currentNode.textContent);
	};
	/**
	* Structural-threat checks that condemn a node regardless of the
	* allowlists: mXSS via namespace confusion, risky CSS construction,
	* processing instructions, markup-bearing comments. Pure predicate;
	* the caller removes. Check order is load-bearing.
	*
	* @param currentNode the node to inspect
	* @param tagName the node's transformCaseFunc'd tag name
	* @param nodeType the node's type, read through the cached getter
	* @param root the current walk root
	* @return true if the node must be removed
	*/
	const _isUnsafeNode = function _isUnsafeNode(currentNode, tagName, nodeType, root) {
		if (SAFE_FOR_XML && nodeType === NODE_TYPE.element && !(tagName === "body" && getParentNode(currentNode) === root) && currentNode.hasChildNodes() && !_isNode(currentNode.firstElementChild) && regExpTest(ELEMENT_MARKUP_PROBE, currentNode.textContent) && regExpTest(ELEMENT_MARKUP_PROBE, currentNode.innerHTML)) return true;
		if (SAFE_FOR_XML && nodeType === NODE_TYPE.element && _isMalformedElement(currentNode, tagName)) return true;
		if (nodeType === NODE_TYPE.processingInstruction) return true;
		if (SAFE_FOR_XML && nodeType === NODE_TYPE.comment && regExpTest(COMMENT_UNSAFE, currentNode.data)) return true;
		return false;
	};
	/**
	* Evaluate a CUSTOM_ELEMENT_HANDLING check (a RegExp or a predicate
	* function, per the validation in _parseConfig) against a name.
	* Additional arguments are forwarded to predicate functions - the
	* attributeNameCheck predicate receives the tag name as its second
	* argument. A null/absent check never matches.
	*
	* @param check the configured tagNameCheck / attributeNameCheck value
	* @param name the name to test
	* @param args extra arguments forwarded to a predicate function
	* @return true if the check matches the name
	*/
	const _matchesNameCheck = function _matchesNameCheck(check, name) {
		if (check instanceof RegExp) return regExpTest(check, name);
		if (check instanceof Function) {
			for (var _len = arguments.length, args = new Array(_len > 2 ? _len - 2 : 0), _key = 2; _key < _len; _key++) args[_key - 2] = arguments[_key];
			return Boolean(check(name, ...args));
		}
		return false;
	};
	/**
	* Handles a node whose tag is forbidden or not allowlisted: hoists its
	* content per KEEP_CONTENT and removes it. The one exception is a custom
	* element allowed via CUSTOM_ELEMENT_HANDLING, which is kept.
	*
	* @param currentNode the disallowed node
	* @param tagName the node's transformCaseFunc'd tag name
	* @return true if the node was removed, false if kept
	*/
	const _sanitizeDisallowedNode = function _sanitizeDisallowedNode(currentNode, tagName, root) {
		if (!FORBID_TAGS[tagName] && _isBasicCustomElement(tagName) && _matchesNameCheck(CUSTOM_ELEMENT_HANDLING.tagNameCheck, tagName)) return false;
		if (KEEP_CONTENT && !FORBID_CONTENTS[tagName] && !FORBID_CONTENTS[stringToLowerCase(tagName)]) {
			const parentNode = getParentNode(currentNode);
			const childNodes = getChildNodes(currentNode);
			if (childNodes && parentNode && currentNode !== root) {
				const childCount = childNodes.length;
				for (let i = childCount - 1; i >= 0; --i) parentNode.insertBefore(childNodes[i], getNextSibling(currentNode));
			}
		}
		_forceRemove(currentNode);
		return true;
	};
	/**
	* Forks an allowlist off its shared binding (the instance default or the
	* setConfig() capture) before a hook sees it, so a hook's widening stays
	* within the call. A set that is already call-local is returned as is.
	*
	* @param hookList the uponSanitize* hook array for this event
	* @param set the current ALLOWED_TAGS / ALLOWED_ATTR binding
	* @param defaultSet the per-instance DEFAULT_ALLOWED_* constant
	* @param setConfigSet the captured setConfig() binding, or null
	* @return a call-local clone if a hook is present and set is still shared,
	*   else set unchanged
	*/
	const _forkSharedAllowlist = function _forkSharedAllowlist(hookList, set, defaultSet, setConfigSet) {
		if (hookList.length === 0) return set;
		return set === defaultSet || set === setConfigSet ? cloneSet(set) : set;
	};
	/**
	* A hook may have detached the node it was called for. If so, treat it as
	* removed and stop processing it; the walk root is exempt. On the IN_PLACE
	* path the detached subtree is neutralized right away.
	*
	* @param currentNode the node a hook may have detached
	* @param root the current walk root
	* @return true if the node was detached
	*/
	const _handleHookDetachedNode = function _handleHookDetachedNode(currentNode, root) {
		if (currentNode === root || getParentNode(currentNode) !== null) return false;
		if (IN_PLACE) inPlaceTree.neutralizeSubtree(currentNode);
		inPlaceTree.unmarkVisited(currentNode);
		return true;
	};
	/**
	* _sanitizeElements
	*
	* @protect nodeName
	* @protect textContent
	* @protect removeChild
	* @param currentNode to check for permission to exist
	* @return true if node was killed, false if left alive
	*/
	const _sanitizeElements = function _sanitizeElements(currentNode, root) {
		inPlaceTree.markVisited(currentNode);
		_executeHooks(hooks.beforeSanitizeElements, currentNode, null);
		if (_handleHookDetachedNode(currentNode, root)) return true;
		if (_isClobbered(currentNode)) {
			_forceRemove(currentNode);
			return true;
		}
		const tagName = transformCaseFunc(_readNodeName(currentNode));
		const nodeType = _readNodeType(currentNode);
		ALLOWED_TAGS = _forkSharedAllowlist(hooks.uponSanitizeElement, ALLOWED_TAGS, DEFAULT_ALLOWED_TAGS, SET_CONFIG_ALLOWED_TAGS);
		_executeHooks(hooks.uponSanitizeElement, currentNode, {
			tagName,
			allowedTags: ALLOWED_TAGS
		});
		if (_handleHookDetachedNode(currentNode, root)) return true;
		if (_isUnsafeNode(currentNode, tagName, nodeType, root)) {
			_forceRemove(currentNode);
			return true;
		}
		if ((FORBID_TAGS[tagName] || !ALLOWED_TAGS[tagName] && !(extraTagCheck && extraTagCheck(tagName))) && _sanitizeDisallowedNode(currentNode, tagName, root)) return true;
		if (nodeType === NODE_TYPE.element && !_checkValidNamespace(currentNode)) {
			_forceRemove(currentNode);
			return true;
		}
		if ((tagName === "noscript" || tagName === "noembed" || tagName === "noframes") && regExpTest(FALLBACK_TAG_CLOSE, currentNode.innerHTML)) {
			_forceRemove(currentNode);
			return true;
		}
		if (SAFE_FOR_TEMPLATES && nodeType === NODE_TYPE.text) {
			const text = currentNode.textContent;
			const content = _stripTemplateExpressions(text);
			if (text !== content) {
				arrayPush(DOMPurify.removed, { element: currentNode.cloneNode() });
				currentNode.textContent = content;
			}
		}
		_executeHooks(hooks.afterSanitizeElements, currentNode, null);
		return _handleHookDetachedNode(currentNode, root);
	};
	/**
	* _isValidAttribute
	*
	* @param lcTag Lowercase tag name of containing element.
	* @param lcName Lowercase attribute name.
	* @param value Attribute value.
	* @return Returns true if `value` is valid, otherwise false.
	*/
	const _isValidAttribute = function _isValidAttribute(lcTag, lcName, value) {
		if (FORBID_ATTR[lcName]) return false;
		if (_isPatchLinkageAttribute(lcName, lcTag)) return false;
		if (SANITIZE_DOM && (lcName === "id" || lcName === "name") && (value in document || value in formElement)) return false;
		if (ALLOW_DATA_ATTR && regExpTest(DATA_ATTR$1, lcName)) return true;
		if (ALLOW_ARIA_ATTR && regExpTest(ARIA_ATTR$1, lcName)) return true;
		if (!(ALLOWED_ATTR[lcName] || extraAttrCheck && extraAttrCheck(lcName, lcTag))) return _isBasicCustomElement(lcTag) && _matchesNameCheck(CUSTOM_ELEMENT_HANDLING.tagNameCheck, lcTag) && _matchesNameCheck(CUSTOM_ELEMENT_HANDLING.attributeNameCheck, lcName, lcTag) || lcName === "is" && CUSTOM_ELEMENT_HANDLING.allowCustomizedBuiltInElements && _matchesNameCheck(CUSTOM_ELEMENT_HANDLING.tagNameCheck, value);
		if (URI_SAFE_ATTRIBUTES[lcName]) return true;
		const compactValue = stringReplace(value, ATTR_WHITESPACE$1, "");
		if (regExpTest(IS_ALLOWED_URI$1, compactValue)) return true;
		if ((lcName === "src" || lcName === "xlink:href" || lcName === "href") && lcTag !== "script" && stringIndexOf(value, "data:") === 0 && DATA_URI_TAGS[lcTag]) return true;
		if (ALLOW_UNKNOWN_PROTOCOLS && !regExpTest(IS_SCRIPT_OR_DATA$1, compactValue)) return true;
		return !value;
	};
	const RESERVED_CUSTOM_ELEMENT_NAMES = addToSet({}, [
		"annotation-xml",
		"color-profile",
		"font-face",
		"font-face-format",
		"font-face-name",
		"font-face-src",
		"font-face-uri",
		"missing-glyph"
	]);
	/**
	* _isBasicCustomElement
	* checks if at least one dash is included in tagName, and it's not the first char
	* for more sophisticated checking see https://github.com/sindresorhus/validate-element-name
	*
	* @param tagName name of the tag of the node to sanitize
	* @returns Returns true if the tag name meets the basic criteria for a custom element, otherwise false.
	*/
	const _isBasicCustomElement = function _isBasicCustomElement(tagName) {
		return !RESERVED_CUSTOM_ELEMENT_NAMES[stringToLowerCase(tagName)] && regExpTest(CUSTOM_ELEMENT$1, tagName);
	};
	/**
	* Wrap an attribute value in the matching Trusted Types object when
	* the active policy requires it. Namespaced attributes pass through
	* unchanged (no TT support yet, see
	* https://bugs.chromium.org/p/chromium/issues/detail?id=1305293).
	*
	* @param lcTag lowercase tag name of the containing element
	* @param lcName lowercase attribute name
	* @param namespaceURI the attribute's namespace, if any
	* @param value the attribute value to wrap
	* @return the value, wrapped when Trusted Types demand it
	*/
	const _applyTrustedTypesToAttribute = function _applyTrustedTypesToAttribute(lcTag, lcName, namespaceURI, value) {
		if (trustedTypesPolicy && typeof trustedTypes === "object" && typeof trustedTypes.getAttributeType === "function" && !namespaceURI) switch (trustedTypes.getAttributeType(lcTag, lcName)) {
			case "TrustedHTML": return _createTrustedHTML(value);
			case "TrustedScriptURL": return _createTrustedScriptURL(value);
		}
		return value;
	};
	/**
	* Writes a changed attribute value back. If the new value clobbers, the
	* element is removed; if the write fails, the attribute is.
	*
	* @param currentNode the element carrying the attribute
	* @param name the attribute name as present on the element
	* @param namespaceURI the attribute's namespace, if any
	* @param value the new attribute value
	* @return true if the value was written without introducing clobbering
	*/
	const _setAttributeValue = function _setAttributeValue(currentNode, name, namespaceURI, value) {
		try {
			if (namespaceURI) currentNode.setAttributeNS(namespaceURI, name, value);
			else currentNode.setAttribute(name, value);
			if (_isClobbered(currentNode)) {
				_forceRemove(currentNode);
				return false;
			}
			return true;
		} catch (_) {
			_removeAttribute(name, currentNode);
			return false;
		}
	};
	/**
	* Value checks that apply before a hook can force-keep an attribute. Also
	* used by isValidAttribute(), so it never approves a value that sanitize()
	* would strip.
	*
	* @param name the attribute name as found on the node (case preserved)
	* @param value the attribute value
	* @returns true if the attribute must be removed because of its value
	*/
	const _isUnsafeAttributeValue = function _isUnsafeAttributeValue(name, value) {
		if (SAFE_FOR_XML && regExpTest(ATTR_VALUE_BREAKOUT, value)) return true;
		return stringToLowerCase(name) === "attributename" && stringIndexOf(value, "href") !== -1;
	};
	/**
	* _sanitizeAttributes
	*
	* @protect attributes
	* @protect nodeName
	* @protect removeAttribute
	* @protect setAttribute
	*
	* @param currentNode to sanitize
	* @param root the current walk root
	*/
	const _sanitizeAttributes = function _sanitizeAttributes(currentNode, root) {
		_executeHooks(hooks.beforeSanitizeAttributes, currentNode, null);
		if (_handleHookDetachedNode(currentNode, root)) return;
		const attributes = _readAttributes(currentNode);
		if (!attributes || _isClobbered(currentNode)) return;
		ALLOWED_ATTR = _forkSharedAllowlist(hooks.uponSanitizeAttribute, ALLOWED_ATTR, DEFAULT_ALLOWED_ATTR, SET_CONFIG_ALLOWED_ATTR);
		const hookEvent = {
			attrName: "",
			attrValue: "",
			keepAttr: true,
			allowedAttributes: ALLOWED_ATTR,
			forceKeepAttr: void 0
		};
		let l = attributes.length;
		const lcTag = transformCaseFunc(_readNodeName(currentNode));
		while (l--) {
			const attr = attributes[l];
			if (!attr) continue;
			const name = attr.name, namespaceURI = attr.namespaceURI, attrValue = attr.value;
			const lcName = transformCaseFunc(name);
			const initValue = attrValue;
			let value = name === "value" ? initValue : stringTrim(initValue);
			let recreatedNamedProp = false;
			hookEvent.attrName = lcName;
			hookEvent.attrValue = value;
			hookEvent.keepAttr = true;
			hookEvent.forceKeepAttr = void 0;
			_executeHooks(hooks.uponSanitizeAttribute, currentNode, hookEvent);
			value = hookEvent.attrValue;
			if (SANITIZE_NAMED_PROPS && (lcName === "id" || lcName === "name") && stringIndexOf(value, SANITIZE_NAMED_PROPS_PREFIX) !== 0) {
				_removeAttribute(name, currentNode, attr);
				value = SANITIZE_NAMED_PROPS_PREFIX + value;
				recreatedNamedProp = true;
			}
			if (_isUnsafeAttributeValue(name, value)) {
				_removeAttribute(name, currentNode, attr);
				continue;
			}
			if (hookEvent.forceKeepAttr) continue;
			if (!hookEvent.keepAttr) {
				_removeAttribute(name, currentNode, attr);
				continue;
			}
			if (!ALLOW_SELF_CLOSE_IN_ATTR && regExpTest(SELF_CLOSING_TAG, value)) {
				_removeAttribute(name, currentNode, attr);
				continue;
			}
			if (SAFE_FOR_TEMPLATES) value = _stripTemplateExpressions(value);
			if (!_isValidAttribute(lcTag, lcName, value)) {
				_removeAttribute(name, currentNode, attr);
				continue;
			}
			value = _applyTrustedTypesToAttribute(lcTag, lcName, namespaceURI, value);
			if (value !== initValue) {
				if (_setAttributeValue(currentNode, name, namespaceURI, value) && recreatedNamedProp) arrayPop(DOMPurify.removed);
			}
		}
		_executeHooks(hooks.afterSanitizeAttributes, currentNode, null);
		_handleHookDetachedNode(currentNode, root);
	};
	/**
	* Sanitizes one node: the node itself, its attributes and, for a
	* template, its content.
	*
	* @param node the node to sanitize
	* @param root the current walk root
	*/
	const _sanitizeNode = function _sanitizeNode(node, root) {
		_sanitizeElements(node, root);
		_sanitizeAttributes(node, root);
		if (_isDocumentFragment(node.content)) _sanitizeShadowDOM2(node.content);
	};
	/**
	* The engine copies the selected <option> into <selectedcontent>, and
	* copies it again whenever the walk changes the selection, e.g. by removing
	* a wrapper around the option. A copy made after the walk passed
	* <selectedcontent> holds whatever the option held at that moment, so
	* every surviving copy gets a pass of its own once the walk is done.
	* Nothing to do unless a configuration allows the element; IN_PLACE has
	* its own handling, see in-place.ts.
	*
	* @param root the walk root or a template's content
	*/
	const _sanitizeMirrorCopies = function _sanitizeMirrorCopies(root) {
		var _root$querySelectorAl3;
		if (!ALLOWED_TAGS.selectedcontent && !extraTagCheck) return;
		const mirrors = (_root$querySelectorAl3 = root.querySelectorAll) === null || _root$querySelectorAl3 === void 0 ? void 0 : _root$querySelectorAl3.call(root, "selectedcontent");
		if (!mirrors || mirrors.length === 0) return;
		arrayForEach(arraySlice(mirrors), (mirror) => {
			const iterator = _createNodeIterator(mirror);
			let node = iterator.nextNode();
			while (node = iterator.nextNode()) _sanitizeNode(node, mirror);
		});
	};
	const _isSanitizedShadowRoot = function _isSanitizedShadowRoot(shadowRoot) {
		return SANITIZED_SHADOW_ROOTS !== null && setHas(SANITIZED_SHADOW_ROOTS, shadowRoot);
	};
	/**
	* _sanitizeShadowDOM
	*
	* @param fragment to iterate over recursively
	*/
	const _sanitizeShadowDOM2 = function _sanitizeShadowDOM(fragment) {
		if (SANITIZED_SHADOW_ROOTS) setAdd(SANITIZED_SHADOW_ROOTS, fragment);
		let shadowNode = null;
		const shadowIterator = _createNodeIterator(fragment);
		_executeHooks(hooks.beforeSanitizeShadowDOM, fragment, null);
		while (shadowNode = shadowIterator.nextNode()) {
			_executeHooks(hooks.uponSanitizeShadowNode, shadowNode, null);
			_sanitizeNode(shadowNode, fragment);
			if (_readNodeType(shadowNode) === NODE_TYPE.element) {
				const innerSr = getShadowRoot(shadowNode);
				if (_isDocumentFragment(innerSr) && !_isSanitizedShadowRoot(innerSr)) {
					_sanitizeAttachedShadowRoots(innerSr);
					_sanitizeShadowDOM2(innerSr);
				}
			}
		}
		_sanitizeMirrorCopies(fragment);
		if (SAFE_FOR_TEMPLATES) _scrubOwnCharacterData(fragment);
		_executeHooks(hooks.afterSanitizeShadowDOM, fragment, null);
	};
	/**
	* Sanitizes every attached shadow root under `root`, since the node
	* iterator does not enter shadow trees. Needed for IN_PLACE input and for
	* DOM input whose clonable shadow roots were copied by importNode().
	*
	* @param root the subtree root to walk for attached shadow roots
	*/
	const _sanitizeAttachedShadowRoots = function _sanitizeAttachedShadowRoots(root) {
		const stack = [{
			node: root,
			shadow: null
		}];
		while (stack.length > 0) {
			const item = stack.pop();
			if (item.shadow) {
				if (!_isSanitizedShadowRoot(item.shadow)) _sanitizeShadowDOM2(item.shadow);
				continue;
			}
			const node = item.node;
			const isElement = _readNodeType(node) === NODE_TYPE.element;
			const childNodes = getChildNodes(node);
			if (childNodes) for (let i = childNodes.length - 1; i >= 0; --i) stack.push({
				node: childNodes[i],
				shadow: null
			});
			if (isElement) {
				const rootName = getNodeName ? getNodeName(node) : null;
				if (typeof rootName === "string" && transformCaseFunc(rootName) === "template") {
					const content = node.content;
					if (_isDocumentFragment(content)) stack.push({
						node: content,
						shadow: null
					});
				}
			}
			if (isElement) {
				const sr = getShadowRoot(node);
				if (_isDocumentFragment(sr)) stack.push({
					node: null,
					shadow: sr
				}, {
					node: sr,
					shadow: null
				});
			}
		}
	};
	const _sanitize = function _sanitize(dirty) {
		let cfg = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
		let body = null;
		let importedNode = null;
		let currentNode = null;
		let returnNode = null;
		if (!dirty) dirty = "";
		if (typeof dirty !== "string" && !_isNode(dirty)) {
			dirty = stringifyValue(dirty);
			if (typeof dirty !== "string") throw typeErrorCreate("dirty is not a string, aborting");
		}
		if (!DOMPurify.isSupported) return dirty;
		if (SET_CONFIG) {
			ALLOWED_TAGS = SET_CONFIG_ALLOWED_TAGS;
			ALLOWED_ATTR = SET_CONFIG_ALLOWED_ATTR;
		} else _parseConfig(cfg);
		ACTIVE_CONFIG = CONFIG;
		DOMPurify.removed = [];
		const inPlace = IN_PLACE && typeof dirty !== "string" && _isNode(dirty);
		let inPlaceNodes = [];
		const outerTracking = inPlaceTree.saveTracking();
		SANITIZED_SHADOW_ROOTS = _isNode(dirty) ? setCreate() : null;
		if (inPlace) {
			inPlaceTree.neutralizePatchLinkage(dirty);
			inPlaceNodes = inPlaceTree.collectLiveNodes(dirty);
			const nn = _readNodeName(dirty);
			if (typeof nn === "string") {
				const tagName = transformCaseFunc(nn);
				if (!ALLOWED_TAGS[tagName] || FORBID_TAGS[tagName]) {
					inPlaceTree.failClosed(dirty, inPlaceNodes);
					throw typeErrorCreate("root node is forbidden and cannot be sanitized in-place");
				}
			}
			if (_isClobbered(dirty)) {
				inPlaceTree.failClosed(dirty, inPlaceNodes);
				throw typeErrorCreate("root node is clobbered and cannot be sanitized in-place");
			}
			inPlaceTree.startTracking();
		} else if (_isNode(dirty)) {
			body = _initDocument("<!---->");
			const scratchDocument = body.ownerDocument;
			importedNode = scratchDocument.importNode(dirty, true);
			const isHtmlElement = importedNode.nodeType === NODE_TYPE.element && _readNamespaceURI(importedNode) === HTML_NAMESPACE;
			if (isHtmlElement && scratchDocument.body && importedNode.nodeName === "BODY") {
				scratchDocument.documentElement.replaceChild(importedNode, scratchDocument.body);
				body = importedNode;
			} else if (isHtmlElement && importedNode.nodeName === "HTML") {
				scratchDocument.replaceChild(importedNode, scratchDocument.documentElement);
				body = importedNode;
			} else body.appendChild(importedNode);
			_sanitizeAttachedShadowRoots(body);
		} else {
			if (!RETURN_DOM && !SAFE_FOR_TEMPLATES && !WHOLE_DOCUMENT && dirty.indexOf("<") === -1) return _signOutput(dirty);
			body = _initDocument(dirty);
			if (!body) return RETURN_DOM ? null : RETURN_TRUSTED_TYPE ? emptyHTML : "";
		}
		const walkRoot = inPlace ? dirty : body;
		let mirrorObserver = null;
		try {
			if (inPlace) {
				mirrorObserver = inPlaceTree.observeMirrorTargets(inPlaceNodes);
				_sanitizeAttachedShadowRoots(dirty);
			}
			const nodeIterator = _createNodeIterator(walkRoot);
			while (currentNode = nodeIterator.nextNode()) _sanitizeNode(currentNode, walkRoot);
			if (inPlace) inPlaceTree.sanitizeUnvisitedNodes(dirty, inPlaceNodes);
			else _sanitizeMirrorCopies(body);
		} catch (error) {
			if (inPlace) inPlaceTree.failClosed(dirty, inPlaceNodes);
			throw error;
		} finally {
			if (mirrorObserver) inPlaceTree.neutralizeMirrorCopies(mirrorObserver);
			inPlaceTree.restoreTracking(outerTracking);
		}
		if (inPlace) {
			if (inPlaceTree.neutralizeDiscarded(dirty, inPlaceNodes)) throw typeErrorCreate("a node selected for removal could not be safely returned; refusing to sanitize in place");
			if (SAFE_FOR_TEMPLATES) _scrubTemplateExpressions2(dirty);
			return dirty;
		}
		if (RETURN_DOM) {
			if (SAFE_FOR_TEMPLATES) _scrubTemplateExpressions2(body);
			if (RETURN_DOM_FRAGMENT) {
				returnNode = createDocumentFragment.call(body.ownerDocument);
				while (body.firstChild) returnNode.appendChild(body.firstChild);
			} else returnNode = body;
			if (ALLOWED_ATTR.shadowroot || ALLOWED_ATTR.shadowrootmode) returnNode = importNode.call(originalDocument, returnNode, true);
			return returnNode;
		}
		if (SAFE_FOR_TEMPLATES) _scrubOwnCharacterData(body);
		let serializedHTML = WHOLE_DOCUMENT ? body.outerHTML : body.innerHTML;
		if (WHOLE_DOCUMENT && ALLOWED_TAGS["!doctype"] && body.ownerDocument && body.ownerDocument.doctype && body.ownerDocument.doctype.name && regExpTest(DOCTYPE_NAME, body.ownerDocument.doctype.name)) serializedHTML = "<!DOCTYPE " + body.ownerDocument.doctype.name + ">\n" + serializedHTML;
		return _signOutput(serializedHTML);
	};
	DOMPurify.sanitize = function(dirty) {
		let cfg = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
		const outerConfig = ACTIVE_CONFIG;
		const outerTags = ALLOWED_TAGS;
		const outerAttr = ALLOWED_ATTR;
		const outerRemoved = DOMPurify.removed;
		const outerShadowRoots = SANITIZED_SHADOW_ROOTS;
		ACTIVE_CONFIG = null;
		try {
			return _sanitize(dirty, cfg);
		} finally {
			ACTIVE_CONFIG = outerConfig;
			SANITIZED_SHADOW_ROOTS = outerShadowRoots;
			if (outerConfig) {
				if (!SET_CONFIG) _parseConfig(outerConfig);
				ALLOWED_TAGS = outerTags;
				ALLOWED_ATTR = outerAttr;
				DOMPurify.removed = outerRemoved;
			}
		}
	};
	DOMPurify.setConfig = function() {
		let cfg = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
		_parseConfig(cfg);
		SET_CONFIG = true;
		SET_CONFIG_ALLOWED_TAGS = ALLOWED_TAGS;
		SET_CONFIG_ALLOWED_ATTR = ALLOWED_ATTR;
	};
	DOMPurify.clearConfig = function() {
		CONFIG = null;
		SET_CONFIG = false;
		SET_CONFIG_ALLOWED_TAGS = null;
		SET_CONFIG_ALLOWED_ATTR = null;
		trustedTypesPolicy = defaultTrustedTypesPolicy;
		emptyHTML = "";
	};
	DOMPurify.isValidAttribute = function(tag, attr, value) {
		if (!CONFIG) _parseConfig({});
		const lcTag = transformCaseFunc(tag);
		const lcName = transformCaseFunc(attr);
		if (typeof value === "string" && (_isUnsafeAttributeValue(attr, value) || !ALLOW_SELF_CLOSE_IN_ATTR && regExpTest(SELF_CLOSING_TAG, value))) return false;
		return _isValidAttribute(lcTag, lcName, value);
	};
	DOMPurify.addHook = function(entryPoint, hookFunction) {
		if (typeof hookFunction !== "function") return;
		if (!objectHasOwnProperty(hooks, entryPoint)) return;
		arrayPush(hooks[entryPoint], hookFunction);
	};
	DOMPurify.removeHook = function(entryPoint, hookFunction) {
		if (!objectHasOwnProperty(hooks, entryPoint)) return;
		if (hookFunction !== void 0) {
			const index = arrayLastIndexOf(hooks[entryPoint], hookFunction);
			return index === -1 ? void 0 : arraySplice(hooks[entryPoint], index, 1)[0];
		}
		return arrayPop(hooks[entryPoint]);
	};
	DOMPurify.removeHooks = function(entryPoint) {
		if (!objectHasOwnProperty(hooks, entryPoint)) return;
		hooks[entryPoint] = [];
	};
	DOMPurify.removeAllHooks = function() {
		hooks = _createHooksMap();
	};
	return DOMPurify;
}
var purify_default = createDOMPurify();


//# sourceMappingURL=purify.es.mjs.map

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

/***/ "./node_modules/peekbox/dist/peekbox.js":
/*!**********************************************!*\
  !*** ./node_modules/peekbox/dist/peekbox.js ***!
  \**********************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Peekbox: () => (/* binding */ Peekbox),
/* harmony export */   Slider: () => (/* binding */ Slider),
/* harmony export */   VERSION: () => (/* binding */ VERSION),
/* harmony export */   "default": () => (/* binding */ src_default),
/* harmony export */   icons: () => (/* binding */ icons),
/* harmony export */   sanitizeHtml: () => (/* binding */ sanitizeHtml)
/* harmony export */ });
/*! Peekbox v1.1.1 | MIT License | (c) bPlugins | Source: https://github.com/bPlugins/peekbox */
// src/core/Emitter.js
/**
* Event handling shared by Peekbox and Slider.
* Listeners receive the instance first: on('change', (viewer, item) => …).
*/
var Emitter = class {
	#listeners = /* @__PURE__ */ new Map();
	/** Listen to one event or several ('open close') or '*' for every event. Returns an "off" function. */
	on(names, listener) {
		if (typeof listener !== "function") return () => {};
		for (const name of String(names).split(/\s+/).filter(Boolean)) {
			if (!this.#listeners.has(name)) this.#listeners.set(name, /* @__PURE__ */ new Set());
			this.#listeners.get(name).add(listener);
		}
		return () => this.off(names, listener);
	}
	/** Listen once. */
	once(names, listener) {
		const off = this.on(names, (...args) => {
			off();
			listener(...args);
		});
		return off;
	}
	/** Remove a listener; without one, remove every listener for those events. */
	off(names, listener) {
		for (const name of String(names).split(/\s+/).filter(Boolean)) if (listener) this.#listeners.get(name)?.delete(listener);
		else this.#listeners.delete(name);
	}
	/** Remove every listener. */
	clear() {
		this.#listeners.clear();
	}
	/** Call the listeners. A listener that throws is reported and does not stop the others. */
	emit(name, ...args) {
		const run = (set, withName) => {
			for (const listener of [...set || []]) try {
				if (withName) listener(this, name, ...args);
				else listener(this, ...args);
			} catch (error) {
				setTimeout(() => {
					throw error;
				});
			}
		};
		run(this.#listeners.get(name), false);
		run(this.#listeners.get("*"), true);
	}
	/** Add listeners from an { event: fn } object (the `on` option). */
	listen(map) {
		if (!map || typeof map !== "object") return;
		for (const [name, listener] of Object.entries(map)) this.on(name, listener);
	}
};
// src/core/icons.js
/** Line icons on a 24px grid; colour and stroke come from CSS (currentColor). */
var svg = (body) => `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">${body}</svg>`;
var icons = {
	close: svg("<path d=\"M6 6l12 12M18 6L6 18\"/>"),
	prev: svg("<path d=\"M14.5 5.5L8 12l6.5 6.5\"/>"),
	next: svg("<path d=\"M9.5 5.5L16 12l-6.5 6.5\"/>"),
	zoomIn: svg("<circle cx=\"10.5\" cy=\"10.5\" r=\"6\"/><path d=\"M15 15l5 5M8 10.5h5M10.5 8v5\"/>"),
	zoomOut: svg("<circle cx=\"10.5\" cy=\"10.5\" r=\"6\"/><path d=\"M15 15l5 5M8 10.5h5\"/>"),
	actualSize: svg("<rect x=\"3.5\" y=\"5\" width=\"17\" height=\"14\" rx=\"2\"/><path d=\"M8 10l1.5-1v6M14.5 10l1.5-1v6M12 11v.01M12 14v.01\"/>"),
	rotateLeft: svg("<path d=\"M4.5 9.5A8 8 0 1 1 6 16.5\"/><path d=\"M4 4.5v5h5\"/>"),
	rotateRight: svg("<path d=\"M19.5 9.5A8 8 0 1 0 18 16.5\"/><path d=\"M20 4.5v5h-5\"/>"),
	flipH: svg("<path d=\"M12 3v18M9 6.5L4 17h5zM15 6.5L20 17h-5z\"/>"),
	flipV: svg("<path d=\"M3 12h18M6.5 9L17 4v5zM6.5 15L17 20v-5z\"/>"),
	zoom: svg("<circle cx=\"10.5\" cy=\"10.5\" r=\"6\"/><path d=\"M15 15l5 5M10.5 7.5v6M8.5 9.5l2-2 2 2\"/>"),
	reset: svg("<path d=\"M4.5 12A7.5 7.5 0 1 0 7 6.4\"/><path d=\"M4.5 4v4.5H9\"/><circle cx=\"12\" cy=\"12\" r=\"1.6\"/>"),
	fullscreen: svg("<path d=\"M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5\"/>"),
	exitFullscreen: svg("<path d=\"M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5\"/>"),
	download: svg("<path d=\"M12 4v11M7 10.5l5 5 5-5M5 19.5h14\"/>"),
	play: svg("<path d=\"M8 5.5v13l10.5-6.5z\"/>"),
	pause: svg("<path d=\"M8.5 5.5v13M15.5 5.5v13\"/>"),
	thumbnails: svg("<rect x=\"3.5\" y=\"4\" width=\"17\" height=\"10\" rx=\"1.5\"/><path d=\"M4 18.5h3M10.5 18.5h3M17 18.5h3\"/>"),
	video: svg("<rect x=\"3.5\" y=\"5\" width=\"17\" height=\"14\" rx=\"2.5\"/><path d=\"M10 9.5v5l4.5-2.5z\"/>"),
	document: svg("<path d=\"M14 3.5H7A1.5 1.5 0 0 0 5.5 5v14A1.5 1.5 0 0 0 7 20.5h10a1.5 1.5 0 0 0 1.5-1.5V8z\"/><path d=\"M14 3.5V8h4.5M9 12.5h6M9 16h6\"/>"),
	page: svg("<rect x=\"3.5\" y=\"4.5\" width=\"17\" height=\"15\" rx=\"2\"/><path d=\"M3.5 8.5h17\"/>")
};
// src/core/url.js
/**
* URL checks. Everything is decided on the parsed URL, never on the raw
* string, so tricks like "java\tscript:" or "//evil.example" can't slip past.
*/
var DUMMY_BASE = "https://x.invalid/";
/** Parse `value` (relative URLs allowed). Returns { url, value } or null. */
function parseUrl(value) {
	if (typeof value !== "string") return null;
	const clean = value.replace(/^[\u0000- ]+|[\u0000- ]+$/g, "");
	if (!clean) return null;
	try {
		return {
			url: new URL(clean, DUMMY_BASE),
			value: clean
		};
	} catch {
		return null;
	}
}
var RASTER_DATA = /^data:image\/(?:png|jpe?g|gif|webp|avif)[;,]/i;
/** A URL that is fine to load as media: http(s), relative, blob: or a raster data: image. */
function isSafeUrl(value) {
	const parsed = parseUrl(value);
	if (!parsed) return false;
	const { protocol } = parsed.url;
	if (protocol === "http:" || protocol === "https:" || protocol === "blob:") return true;
	return protocol === "data:" && RASTER_DATA.test(parsed.value);
}
/** A URL that is fine for a download link: http(s), relative or a raster data: image. */
function isSafeDownloadUrl(value) {
	const parsed = parseUrl(value);
	if (!parsed) return false;
	const { protocol } = parsed.url;
	if (protocol === "http:" || protocol === "https:") return true;
	return protocol === "data:" && RASTER_DATA.test(parsed.value);
}
/** Resolve `value` against the page (or `base`). Returns '' for unparsable input. */
function resolveUrl(value, base) {
	try {
		return new URL(value, base || (typeof document !== "undefined" ? document.baseURI : DUMMY_BASE)).href;
	} catch {
		return "";
	}
}
/** True when `value` points at the page's own origin. */
function isSameOrigin(value, base) {
	if (typeof location === "undefined") return false;
	const href = resolveUrl(value, base);
	if (!href) return false;
	try {
		return new URL(href).origin === location.origin;
	} catch {
		return false;
	}
}
/**
* Frames that items from page markup may load, as "host" or "host/path"
* entries. Path entries match that path and anything below it.
*/
var DEFAULT_FRAME_HOSTS = [
	"www.youtube-nocookie.com/embed",
	"www.youtube.com/embed",
	"player.vimeo.com/video",
	"www.google.com/maps/embed",
	"maps.google.com/maps"
];
/**
* May `value` be shown in an iframe? http(s) only; `hosts` is a list of
* "host" / "host/path" entries or '*'. The page's own origin counts only with
* `sameOrigin: true` or when it is listed (e.g. location.host).
*/
function isFrameAllowed(value, hosts = DEFAULT_FRAME_HOSTS, { sameOrigin = false } = {}) {
	const href = resolveUrl(value);
	if (!href) return false;
	let url;
	try {
		url = new URL(href);
	} catch {
		return false;
	}
	if (url.protocol !== "http:" && url.protocol !== "https:") return false;
	if (hosts === "*" || sameOrigin && isSameOrigin(href)) return true;
	const list = Array.isArray(hosts) ? hosts : [hosts];
	const host = url.hostname.toLowerCase();
	const hostWithPort = url.host.toLowerCase();
	return list.some((entry) => {
		if (entry === "*") return true;
		if (typeof entry !== "string" || !entry) return false;
		const slash = entry.indexOf("/");
		const entryHost = (slash === -1 ? entry : entry.slice(0, slash)).toLowerCase();
		if (entryHost !== host && entryHost !== hostWithPort) return false;
		if (slash === -1) return true;
		const path = entry.slice(slash).replace(/\/+$/, "");
		return url.pathname === path || url.pathname.startsWith(`${path}/`);
	});
}
var YT_HOSTS = /* @__PURE__ */ new Set([
	"youtube.com",
	"www.youtube.com",
	"m.youtube.com",
	"youtube-nocookie.com",
	"www.youtube-nocookie.com",
	"youtu.be"
]);
var VIMEO_HOSTS = /* @__PURE__ */ new Set([
	"vimeo.com",
	"www.vimeo.com",
	"player.vimeo.com"
]);
var ID = /^[\w-]{6,20}$/;
/** Work out the YouTube or Vimeo video behind a link: { service, id, start } or null. */
function videoService(value) {
	const parsed = parseUrl(value);
	if (!parsed || !/^https?:$/.test(parsed.url.protocol)) return null;
	const { url } = parsed;
	const host = url.hostname.toLowerCase();
	url.host.toLowerCase();
	const parts = url.pathname.split("/").filter(Boolean);
	if (YT_HOSTS.has(host)) {
		let id = "";
		if (host === "youtu.be") id = parts[0];
		else if (parts[0] === "watch") id = url.searchParams.get("v");
		else if ([
			"embed",
			"shorts",
			"live",
			"v"
		].includes(parts[0])) id = parts[1];
		if (!id || !ID.test(id)) return null;
		const t = url.searchParams.get("t") || url.searchParams.get("start") || "";
		const start = /^\d+$/.test(t) ? Number(t) : timeToSeconds(t);
		return {
			service: "youtube",
			id,
			start
		};
	}
	if (VIMEO_HOSTS.has(host)) {
		const numeric = parts.filter((p) => /^\d+$/.test(p));
		if (!numeric.length) return null;
		const at = parts.indexOf(numeric[0]);
		const hash = url.searchParams.get("h") || (/^[\da-f]{6,}$/i.test(parts[at + 1] || "") ? parts[at + 1] : "");
		return {
			service: "vimeo",
			id: numeric[0],
			hash,
			start: 0
		};
	}
	return null;
}
function timeToSeconds(text) {
	const m = /^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s)?$/.exec(text || "");
	if (!m || !text) return 0;
	return (Number(m[1]) || 0) * 3600 + (Number(m[2]) || 0) * 60 + (Number(m[3]) || 0);
}
/** The embed address for a YouTube / Vimeo video (privacy-friendly hosts). */
function videoEmbedUrl(video, { autoplay = true } = {}) {
	if (!video) return "";
	if (video.service === "youtube") {
		const q = new URLSearchParams({
			rel: "0",
			playsinline: "1",
			enablejsapi: "1"
		});
		if (autoplay) q.set("autoplay", "1");
		if (video.start) q.set("start", String(video.start));
		return `https://www.youtube-nocookie.com/embed/${encodeURIComponent(video.id)}?${q}`;
	}
	if (video.service === "vimeo") {
		const q = new URLSearchParams({ dnt: "1" });
		if (video.hash) q.set("h", video.hash);
		if (autoplay) q.set("autoplay", "1");
		return `https://player.vimeo.com/video/${encodeURIComponent(video.id)}?${q}`;
	}
	return "";
}
var PLAYER_ORIGINS = {
	youtube: "https://www.youtube-nocookie.com",
	vimeo: "https://player.vimeo.com"
};
/** Pause a YouTube / Vimeo player in `frame`; the message goes only to that player's origin. */
function pauseEmbeddedPlayer(frame, service) {
	const origin = PLAYER_ORIGINS[service];
	if (!origin || !frame?.contentWindow) return;
	const message = service === "youtube" ? JSON.stringify({
		event: "command",
		func: "pauseVideo",
		args: []
	}) : JSON.stringify({ method: "pause" });
	try {
		frame.contentWindow.postMessage(message, origin);
	} catch {}
}
// src/core/sanitize.js
/**
* A small allowlist HTML cleaner for HTML that comes from page markup
* (data-caption, data-src with data-type="html"). In WordPress, authors who
* may not post scripts can still write data-* attributes, so their HTML is
* cleaned before it is shown. HTML passed in from JavaScript is trusted
* unless the `sanitize` option says otherwise.
*
* Keeps text formatting, links, images and tables; drops scripts, event
* handlers, inline styles, ids, forms, frames and unsafe URLs.
*/
/** Removed together with everything inside them. */
var DROP = /* @__PURE__ */ new Set([
	"script",
	"style",
	"template",
	"iframe",
	"frame",
	"frameset",
	"object",
	"embed",
	"applet",
	"form",
	"input",
	"button",
	"textarea",
	"select",
	"option",
	"svg",
	"math",
	"base",
	"link",
	"meta",
	"noscript",
	"title",
	"head",
	"portal",
	"audio",
	"video"
]);
/** Kept with the listed attributes (plus SHARED). Any other tag is unwrapped: its text stays. */
var KEEP = {
	a: [
		"href",
		"target",
		"rel"
	],
	abbr: [],
	b: [],
	bdi: [],
	bdo: [],
	blockquote: ["cite"],
	br: [],
	caption: [],
	cite: [],
	code: [],
	dd: [],
	del: [],
	div: [],
	dl: [],
	dt: [],
	em: [],
	figcaption: [],
	figure: [],
	h1: [],
	h2: [],
	h3: [],
	h4: [],
	h5: [],
	h6: [],
	hr: [],
	i: [],
	img: [
		"src",
		"alt",
		"width",
		"height",
		"loading",
		"decoding"
	],
	ins: [],
	kbd: [],
	li: [],
	mark: [],
	ol: ["start", "reversed"],
	p: [],
	pre: [],
	q: ["cite"],
	s: [],
	small: [],
	span: [],
	strong: [],
	sub: [],
	sup: [],
	table: [],
	tbody: [],
	td: ["colspan", "rowspan"],
	tfoot: [],
	th: [
		"colspan",
		"rowspan",
		"scope"
	],
	thead: [],
	time: ["datetime"],
	tr: [],
	u: [],
	ul: [],
	wbr: []
};
var SHARED = /* @__PURE__ */ new Set([
	"class",
	"title",
	"lang",
	"dir",
	"aria-label",
	"aria-hidden",
	"aria-describedby"
]);
var URL_ATTRS = /* @__PURE__ */ new Set([
	"href",
	"src",
	"cite"
]);
function urlAllowed(value, tag, name) {
	const parsed = parseUrl(value);
	if (!parsed) return false;
	const { protocol } = parsed.url;
	if (protocol === "http:" || protocol === "https:") return true;
	if (name === "href" && (protocol === "mailto:" || protocol === "tel:")) return true;
	return tag === "img" && name === "src" && /^data:image\/(?:png|jpe?g|gif|webp|avif)[;,]/i.test(parsed.value);
}
function clean(parent) {
	for (const node of [...parent.childNodes]) {
		if (node.nodeType === 3) continue;
		if (node.nodeType !== 1) {
			node.remove();
			continue;
		}
		const tag = node.localName;
		if (DROP.has(tag)) {
			node.remove();
			continue;
		}
		clean(node);
		const allowed = Object.prototype.hasOwnProperty.call(KEEP, tag) ? KEEP[tag] : null;
		if (!allowed) {
			node.replaceWith(...node.childNodes);
			continue;
		}
		for (const { name, value } of [...node.attributes]) if (!((SHARED.has(name) || allowed.includes(name)) && (!URL_ATTRS.has(name) || urlAllowed(value, tag, name)))) node.removeAttribute(name);
		if (tag === "a" && node.hasAttribute("target")) {
			const rel = new Set((node.getAttribute("rel") || "").split(/\s+/).filter(Boolean));
			rel.add("noopener");
			rel.add("noreferrer");
			node.setAttribute("rel", [...rel].join(" "));
		}
	}
}
/** Return a cleaned copy of the HTML string. */
function sanitizeHtml(html) {
	if (html === null || html === void 0 || html === "" || typeof document === "undefined") return "";
	const holder = document.createElement("template");
	holder.innerHTML = String(html);
	clean(holder.content);
	return holder.innerHTML;
}
/**
* Apply the `sanitize` option: 'markup' (default) cleans HTML that came from
* page markup, true cleans all HTML, false trusts everything, and a function
* (html, { item, field }) does its own cleaning.
*/
function cleanHtml(option, html, { item = null, field = "", fromMarkup = false } = {}) {
	if (typeof html !== "string" || html === "") return html;
	if (typeof option === "function") return String(option(html, {
		item,
		field
	}) ?? "");
	if (option === false) return html;
	if (option === true || fromMarkup) return sanitizeHtml(html);
	return html;
}
// src/core/dom.js
/** Small DOM helpers shared by the lightbox and the slider. */
var hasDOM = typeof window !== "undefined" && typeof document !== "undefined";
/** Create an element: h('button', { class: 'x', type: 'button' }, child, 'text'). */
function h(tag, attrs = {}, ...children) {
	const el = document.createElement(tag);
	for (const [name, value] of Object.entries(attrs)) {
		if (value === false || value === null || value === void 0) continue;
		if (name === "html") el.innerHTML = value;
		else if (name === "text") el.textContent = value;
		else el.setAttribute(name, value === true ? "" : String(value));
	}
	for (const child of children) {
		if (child === null || child === void 0 || child === false) continue;
		el.append(child);
	}
	return el;
}
/** Deep-merge plain objects; arrays and everything else are replaced. */
function merge(target, ...sources) {
	for (const source of sources) {
		if (!isPlainObject(source)) continue;
		for (const [key, value] of Object.entries(source)) {
			if (key === "__proto__" || key === "constructor" || key === "prototype") continue;
			if (isPlainObject(value)) target[key] = merge(isPlainObject(target[key]) ? { ...target[key] } : {}, value);
			else if (value !== void 0) target[key] = value;
		}
	}
	return target;
}
function isPlainObject(value) {
	if (!value || typeof value !== "object") return false;
	const proto = Object.getPrototypeOf(value);
	return proto === Object.prototype || proto === null;
}
/** Fill {name} placeholders. */
function format(text, values = {}) {
	return String(text ?? "").replace(/\{(\w+)\}/g, (match, key) => key in values ? String(values[key]) : match);
}
function clamp(value, min, max) {
	return Math.min(Math.max(value, min), max);
}
var reducedMotion = () => hasDOM && !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
var FOCUSABLE = "a[href], area[href], button:not([disabled]), input:not([disabled]):not([type=\"hidden\"]), select:not([disabled]), textarea:not([disabled]), iframe, audio[controls], video[controls], [contenteditable]:not([contenteditable=\"false\"]), [tabindex]:not([tabindex=\"-1\"])";
/** Take everything inside `root` out of (or back into) the tab order. */
function setInert(root, inert) {
	if (!root) return;
	if ("inert" in root) {
		root.inert = inert;
		return;
	}
	for (const el of root.querySelectorAll(FOCUSABLE)) if (inert) {
		if (!el.hasAttribute("data-peekbox-tabindex")) el.setAttribute("data-peekbox-tabindex", el.getAttribute("tabindex") ?? "");
		el.setAttribute("tabindex", "-1");
	} else if (el.hasAttribute("data-peekbox-tabindex")) {
		const before = el.getAttribute("data-peekbox-tabindex");
		if (before === "") el.removeAttribute("tabindex");
		else el.setAttribute("tabindex", before);
		el.removeAttribute("data-peekbox-tabindex");
	}
}
var locks = 0;
var saved = null;
function lockScroll() {
	if (!hasDOM) return;
	if (locks++ > 0) return;
	const root = document.documentElement;
	const gap = window.innerWidth - root.clientWidth;
	saved = {
		overflow: root.style.overflow,
		paddingRight: document.body.style.paddingRight
	};
	root.style.overflow = "hidden";
	if (gap > 0) {
		const current = parseFloat(getComputedStyle(document.body).paddingRight) || 0;
		document.body.style.paddingRight = `${current + gap}px`;
	}
	root.classList.add("peekbox-locked");
}
function unlockScroll() {
	if (!hasDOM || locks === 0) return;
	if (--locks > 0) return;
	const root = document.documentElement;
	root.style.overflow = saved?.overflow || "";
	document.body.style.paddingRight = saved?.paddingRight || "";
	root.classList.remove("peekbox-locked");
	saved = null;
}
/** Wait for a CSS transition on `el` (or `fallback` ms, whichever comes first). */
function afterTransition(el, fallback, done) {
	let finished = false;
	const finish = () => {
		if (finished) return;
		finished = true;
		el.removeEventListener("transitionend", onEnd);
		clearTimeout(timer);
		done();
	};
	const onEnd = (event) => {
		if (event.target === el) finish();
	};
	el.addEventListener("transitionend", onEnd);
	const timer = setTimeout(finish, fallback);
}
/** Text direction for an element: its own dir, the closest ancestor's, or the page's. */
function directionOf(el) {
	const dir = (el?.closest?.("[dir]") || el?.ownerDocument?.documentElement || (hasDOM ? document.documentElement : null))?.getAttribute?.("dir");
	if (dir === "rtl" || dir === "ltr") return dir;
	if (el && hasDOM && el.ownerDocument?.defaultView) try {
		return el.ownerDocument.defaultView.getComputedStyle(el).direction === "rtl" ? "rtl" : "ltr";
	} catch {}
	return "ltr";
}
// src/lightbox/items.js
/**
* Turning triggers (links, buttons) and plain objects into gallery items.
*
* An item is { type, src, caption, thumb, alt, … }. `type` is one of
* image, video, embed (YouTube / Vimeo), iframe, pdf, html, element.
*/
var IMAGE = /\.(avif|bmp|gif|ico|jpe?g|png|svg|webp)(?:[?#]|$)/i;
var VIDEO = /\.(mp4|m4v|mov|ogv|webm)(?:[?#]|$)/i;
var PDF = /\.pdf(?:[?#]|$)/i;
var ELEMENT_ID$1 = /^#[A-Za-z_][\w:.-]*$/;
var TYPES = /* @__PURE__ */ new Set([
	"image",
	"video",
	"embed",
	"iframe",
	"pdf",
	"html",
	"element"
]);
/** data-* attributes a trigger may use, mapped to item fields. */
var ATTRS = {
	src: "src",
	type: "type",
	caption: "caption",
	thumb: "thumb",
	alt: "alt",
	download: "download",
	downloadName: "download-name",
	width: "width",
	height: "height",
	poster: "poster",
	srcset: "srcset",
	sizes: "sizes"
};
/** Read an item from a trigger element. */
function itemFromElement(el) {
	const item = {
		trigger: el,
		fromMarkup: true
	};
	for (const [field, attr] of Object.entries(ATTRS)) {
		const value = el.getAttribute(`data-${attr}`);
		if (value !== null && value !== "") item[field] = value;
	}
	if (!item.src) {
		const href = el.getAttribute("href");
		if (href && href !== "#") item.src = href;
	}
	const img = el.querySelector?.("img");
	if (!item.thumb && img) item.thumb = img.currentSrc || img.getAttribute("src") || void 0;
	if (!item.alt && img?.alt) item.alt = img.alt;
	return item;
}
/** Work out the type of an item. */
function detectType(item, fallback = "image") {
	const requested = typeof item.type === "string" ? item.type.toLowerCase() : "";
	const src = typeof item.src === "string" ? item.src.trim() : "";
	if (typeof item.html === "string" && !src) return "html";
	if (src && ELEMENT_ID$1.test(src) && (!requested || requested === "html" || requested === "element")) return "element";
	if (requested === "html") return "html";
	if ((!requested || requested === "video" || requested === "embed") && videoService(src)) return "embed";
	if (TYPES.has(requested) && requested !== "element" && requested !== "embed") return requested;
	if (!src) return "none";
	if (IMAGE.test(src)) return "image";
	if (VIDEO.test(src)) return "video";
	if (PDF.test(src)) return "pdf";
	return TYPES.has(fallback) ? fallback : "image";
}
/**
* Normalise a list of elements and/or objects into items.
* HTML (captions, html items) from markup is cleaned according to `sanitize`.
*/
function normalizeItems(list, { sanitize = "markup", defaultType = "image" } = {}) {
	const items = [];
	for (const entry of list) {
		let item;
		if (entry && entry.nodeType === 1) item = itemFromElement(entry);
		else if (isPlainObject(entry)) item = {
			...entry,
			fromMarkup: !!entry.fromMarkup
		};
		else if (typeof entry === "string") item = { src: entry };
		else continue;
		item.type = detectType(item, defaultType);
		if (item.type === "html" && typeof item.html !== "string") {
			item.html = typeof item.src === "string" ? item.src : "";
			delete item.src;
		}
		if (typeof item.html === "string") item.html = cleanHtml(sanitize, item.html, {
			item,
			field: "html",
			fromMarkup: item.fromMarkup
		});
		if (typeof item.caption === "string") item.caption = cleanHtml(sanitize, item.caption, {
			item,
			field: "caption",
			fromMarkup: item.fromMarkup
		});
		if (item.thumb && !isSafeUrl(item.thumb)) delete item.thumb;
		item.index = items.length;
		item.state = "idle";
		items.push(item);
	}
	return items;
}
// src/lightbox/ImageZoom.js
/**
* Zoom, pan, rotate and flip for one image inside a box.
*
* The image is laid out at its "fit" size (as large as fits the box, never
* upscaled) and centred; zoom and pan are a CSS transform on top:
*   translate(x, y) scale(s · flipX, s · flipY) rotate(r)
* s = 1 is the fit size. Pan is limited so the image never leaves a gap
* at an edge it could cover.
*/
var ImageZoom = class {
	constructor(box, img, { onChange } = {}) {
		this.box = box;
		this.img = img;
		this.onChange = onChange || (() => {});
		this.x = 0;
		this.y = 0;
		this.scale = 1;
		this.rotation = 0;
		this.flipX = 1;
		this.flipY = 1;
		this.fitW = 0;
		this.fitH = 0;
		this.layout();
	}
	get naturalWidth() {
		return this.img.naturalWidth || Number(this.img.getAttribute("width")) || this.box.clientWidth || 1;
	}
	get naturalHeight() {
		return this.img.naturalHeight || Number(this.img.getAttribute("height")) || this.box.clientHeight || 1;
	}
	/** Is the image turned on its side? */
	get sideways() {
		return Math.abs(this.rotation / 90) % 2 === 1;
	}
	/** Scale at which the image shows at its real pixel size. */
	get actualScale() {
		return this.fitW ? this.naturalWidth / this.fitW : 1;
	}
	/** Largest zoom allowed. */
	get maxScale() {
		return Math.max(this.actualScale, 1) * 2;
	}
	get isZoomed() {
		return this.scale > 1.01;
	}
	/** Can the image be shown larger than it is now? */
	get canZoomIn() {
		return this.scale < this.maxScale - .01;
	}
	/** Size the image to fit the box. Call after the box changes size. */
	layout() {
		const boxW = this.box.clientWidth;
		const boxH = this.box.clientHeight;
		if (!boxW || !boxH) return;
		const w = this.naturalWidth;
		const h = this.naturalHeight;
		const [roomW, roomH] = this.sideways ? [boxH, boxW] : [boxW, boxH];
		const fit = Math.min(roomW / w, roomH / h, 1);
		this.fitW = w * fit;
		this.fitH = h * fit;
		Object.assign(this.img.style, {
			width: `${this.fitW}px`,
			height: `${this.fitH}px`,
			left: `${(boxW - this.fitW) / 2}px`,
			top: `${(boxH - this.fitH) / 2}px`
		});
		this.set({});
	}
	/** Pan limits for a given scale. */
	limits(scale = this.scale) {
		const [w, h] = this.sideways ? [this.fitH, this.fitW] : [this.fitW, this.fitH];
		return {
			x: Math.max(0, (w * scale - this.box.clientWidth) / 2),
			y: Math.max(0, (h * scale - this.box.clientHeight) / 2)
		};
	}
	/** Change the state and redraw. Pan is kept inside the limits. */
	set({ x = this.x, y = this.y, scale = this.scale, rotation = this.rotation, flipX = this.flipX, flipY = this.flipY }, animate = false) {
		this.scale = clamp(scale, 1, this.maxScale);
		this.rotation = rotation;
		this.flipX = flipX;
		this.flipY = flipY;
		const lim = this.limits();
		this.x = clamp(x, -lim.x, lim.x);
		this.y = clamp(y, -lim.y, lim.y);
		this.img.classList.toggle("is-animated", !!animate);
		this.img.style.transform = `translate(${this.x}px, ${this.y}px) scale(${this.scale * this.flipX}, ${this.scale * this.flipY}) rotate(${this.rotation}deg)`;
		this.box.classList.toggle("is-zoomed", this.isZoomed);
		this.box.classList.toggle("can-zoom", !this.isZoomed && this.actualScale > 1.05);
		this.onChange(this);
	}
	/**
	* Zoom to `scale`, keeping the point under (px, py) in place.
	* px / py are client coordinates; without them the centre is kept.
	*/
	zoomTo(scale, px, py, animate = true) {
		const target = clamp(scale, 1, this.maxScale);
		const rect = this.box.getBoundingClientRect();
		const dx = px === void 0 ? 0 : px - (rect.left + rect.width / 2);
		const dy = py === void 0 ? 0 : py - (rect.top + rect.height / 2);
		const ratio = target / this.scale;
		this.set({
			scale: target,
			x: dx - (dx - this.x) * ratio,
			y: dy - (dy - this.y) * ratio
		}, animate);
	}
	zoomBy(factor, px, py, animate = true) {
		this.zoomTo(this.scale * factor, px, py, animate);
	}
	/** Click / double-tap: fit ↔ real size (or 2× when the image is small). */
	toggle(px, py) {
		if (this.isZoomed) this.reset();
		else this.zoomTo(this.actualScale > 1.05 ? this.actualScale : 2, px, py);
	}
	/** Show at real pixel size (1:1), or back to fit. */
	toggleActualSize() {
		if (Math.abs(this.scale - this.actualScale) < .01 || this.actualScale <= 1) this.reset();
		else this.zoomTo(this.actualScale);
	}
	panBy(dx, dy) {
		this.set({
			x: this.x + dx,
			y: this.y + dy
		});
	}
	rotate(degrees) {
		this.rotation += degrees;
		this.scale = 1;
		this.x = 0;
		this.y = 0;
		this.layout();
		this.set({}, true);
	}
	flip(axis) {
		if (axis === "y") this.set({ flipY: -this.flipY }, true);
		else this.set({ flipX: -this.flipX }, true);
	}
	/** Next zoom level, one step per call: fit → real size (when larger) → largest → fit. */
	step(px, py) {
		const next = [this.actualScale, this.maxScale].find((s) => s > 1.05 && s > this.scale + .01);
		if (next) this.zoomTo(next, px, py);
		else this.reset();
	}
	/** Has the image been zoomed, rotated or flipped? */
	get isChanged() {
		return this.isZoomed || this.rotation % 360 !== 0 || this.flipX !== 1 || this.flipY !== 1;
	}
	/** Back to fit: zoom and pan only. */
	reset(animate = true) {
		this.set({
			scale: 1,
			x: 0,
			y: 0
		}, animate);
	}
	/** Back to how the image first appeared: zoom, pan, rotation and flips. */
	restore(animate = true) {
		const turned = this.sideways;
		this.rotation = 0;
		this.flipX = 1;
		this.flipY = 1;
		this.scale = 1;
		this.x = 0;
		this.y = 0;
		if (turned) this.layout();
		this.set({}, animate);
	}
};
// src/lightbox/content.js
/**
* Building what an item shows: one function per type. Each fills
* `item.media` (the element inside the item's area) and calls `done` when
* the content is ready, or `fail` with a message.
*/
var ELEMENT_ID = /^#([A-Za-z_][\w:.-]*)$/;
function media(type) {
	return h("div", { class: `peekbox-media peekbox-media--${type}` });
}
function setSize(el, item) {
	const w = Number(item.width);
	const hgt = Number(item.height);
	if (w > 0) el.style.width = `${w}px`;
	if (hgt > 0) el.style.height = `${hgt}px`;
}
/**
* `allowfullscreen` only when `allow` doesn't already grant full screen: with
* both, Chrome warns that `allow` takes precedence.
*/
function fullscreenAttr(allow) {
	return /(^|[\s;])fullscreen\b/.test(String(allow || "")) ? {} : { allowfullscreen: true };
}
/** A srcset whose every address is safe, or ''. */
function safeSrcset(value) {
	if (typeof value !== "string" || !value.trim()) return "";
	const parts = value.split(",").map((part) => part.trim()).filter(Boolean);
	return parts.every((part) => isSafeUrl(part.split(/\s+/)[0])) ? parts.join(", ") : "";
}
/** An error panel in place of the content. */
function errorPanel(message, link) {
	const box = media("error");
	box.setAttribute("role", "status");
	box.append(h("p", {
		class: "peekbox-error",
		text: message
	}));
	if (link) box.append(h("a", {
		class: "peekbox-error__link",
		href: link.href,
		target: "_blank",
		rel: "noopener noreferrer",
		text: link.text
	}));
	return box;
}
var builders = {
	image(item, viewer, done, fail) {
		const box = media("image");
		const img = h("img", {
			class: "peekbox-image",
			alt: item.alt || "",
			draggable: "false",
			decoding: "async"
		});
		const spinner = h("span", {
			class: "peekbox-spinner",
			role: "status",
			"aria-label": viewer.label("loading")
		});
		box.append(img, spinner);
		item.media = box;
		if (!isSafeUrl(item.src)) {
			fail(viewer.label("imageError"));
			return;
		}
		img.addEventListener("load", () => {
			if (!viewer.root) return;
			spinner.remove();
			item.zoom = new ImageZoom(box, img, { onChange: () => viewer.refreshControls() });
			done();
		}, { once: true });
		img.addEventListener("error", () => viewer.root && fail(viewer.label("imageError")), { once: true });
		const srcset = safeSrcset(item.srcset);
		if (srcset) {
			img.srcset = srcset;
			if (item.sizes) img.sizes = item.sizes;
		}
		img.src = item.src;
	},
	video(item, viewer, done, fail) {
		const box = media("video");
		const video = h("video", {
			class: "peekbox-video",
			controls: true,
			playsinline: true,
			preload: "metadata"
		});
		if (item.poster && isSafeUrl(item.poster)) video.poster = item.poster;
		setSize(video, item);
		box.append(video);
		item.media = box;
		if (!isSafeUrl(item.src)) {
			fail(viewer.label("contentError"));
			return;
		}
		video.addEventListener("error", () => fail(viewer.label("contentError")), { once: true });
		video.src = item.src;
		done();
	},
	embed(item, viewer, done, fail) {
		const video = videoService(item.src);
		const box = media("embed");
		item.media = box;
		if (!video) {
			fail(viewer.label("contentError"));
			return;
		}
		box.classList.add(`peekbox-media--${video.service}`);
		const frame = h("iframe", {
			class: "peekbox-frame",
			title: item.alt || viewer.label("video"),
			allow: viewer.options.iframe.allow,
			...fullscreenAttr(viewer.options.iframe.allow),
			referrerpolicy: viewer.options.iframe.referrerpolicy
		});
		frame.dataset.src = videoEmbedUrl(video, { autoplay: viewer.options.autoplay });
		item.service = video.service;
		box.append(frame);
		done();
	},
	iframe(item, viewer, done, fail) {
		const box = media(item.type === "pdf" ? "pdf" : "iframe");
		item.media = box;
		if (!(isSafeUrl(item.src) && (!item.fromMarkup || isFrameAllowed(item.src, viewer.options.frameHosts, { sameOrigin: item.type === "pdf" })))) {
			const parsed = parseUrl(item.src);
			const web = parsed && /^https?:$/.test(parsed.url.protocol);
			fail(viewer.label("frameBlocked"), web ? {
				href: item.src,
				text: viewer.label("openInTab")
			} : null);
			return;
		}
		const frame = h("iframe", {
			class: "peekbox-frame",
			title: item.alt || viewer.label("page"),
			allow: viewer.options.iframe.allow,
			...fullscreenAttr(viewer.options.iframe.allow),
			referrerpolicy: viewer.options.iframe.referrerpolicy
		});
		frame.dataset.src = item.src;
		setSize(box, item);
		box.append(frame);
		done();
	},
	html(item, viewer, done) {
		const box = media("html");
		box.innerHTML = item.html || "";
		setSize(box, item);
		item.media = box;
		done();
	},
	element(item, viewer, done, fail) {
		const id = ELEMENT_ID.exec(item.src || "")?.[1];
		const doc = item.trigger?.ownerDocument;
		const source = id && (doc?.getElementById(id) || document.getElementById(id)) || null;
		const box = media("element");
		item.media = box;
		if (!source || source.closest(".peekbox")) {
			fail(viewer.label("elementMissing"));
			return;
		}
		const view = source.ownerDocument?.defaultView || window;
		const hidden = source.style.display === "none" || view.getComputedStyle(source).display === "none";
		const marker = (source.ownerDocument || document).createComment("peekbox");
		source.before(marker);
		item.restore = {
			el: source,
			marker,
			style: source.getAttribute("style")
		};
		box.append(source);
		if (hidden) source.style.setProperty("display", viewer.options.inlineDisplay || "block");
		setSize(box, item);
		done();
	}
};
builders.pdf = builders.iframe;
/** Build the content for `item` into `area`. */
function buildContent(item, area, viewer) {
	if (item.state !== "idle") return;
	item.state = "loading";
	const builder = builders[item.type];
	const finish = () => {
		if (item.state !== "loading") return;
		item.state = "ready";
		if (item.media && !item.media.parentNode) area.append(item.media);
		viewer.contentReady(item);
	};
	const fail = (message, link) => {
		if (item.state === "error") return;
		item.state = "error";
		const panel = errorPanel(message, link);
		if (item.media?.parentNode) item.media.replaceWith(panel);
		else area.append(panel);
		item.media = panel;
		item.zoom = null;
		viewer.contentReady(item);
	};
	if (!builder) {
		fail(viewer.label("contentError"));
		return;
	}
	try {
		builder(item, viewer, finish, fail);
	} catch {
		fail(viewer.label("contentError"));
		return;
	}
	if (item.media && !item.media.parentNode) area.append(item.media);
}
/** Start what should run only while the item is on screen. */
function activateContent(item, viewer) {
	const frame = item.media?.querySelector("iframe.peekbox-frame");
	if (frame && !frame.getAttribute("src") && frame.dataset.src) frame.src = frame.dataset.src;
	const video = item.media?.querySelector("video.peekbox-video");
	if (video && viewer.options.autoplay) video.play?.()?.catch?.(() => {});
}
/** Pause audio / video when the item leaves the screen. */
function deactivateContent(item, pausePlayer) {
	if (!item.media) return;
	for (const el of item.media.querySelectorAll("video, audio")) try {
		el.pause();
	} catch {}
	if (item.service) pausePlayer(item.media.querySelector("iframe.peekbox-frame"), item.service);
	if (item.zoom?.isZoomed) item.zoom.reset(false);
}
/** Put moved page elements back where they were. */
function restoreContent(item) {
	const r = item.restore;
	if (!r) return;
	if (r.style === null) r.el.removeAttribute("style");
	else r.el.setAttribute("style", r.style);
	if (r.marker.parentNode) r.marker.replaceWith(r.el);
	else r.el.remove();
	item.restore = null;
}
/** An icon for items without a thumbnail. */
function typeIcon(type) {
	if (type === "video" || type === "embed") return icons.video;
	if (type === "pdf") return icons.document;
	return icons.page;
}
// src/lightbox/Peekbox.js
/**
* Peekbox: a modal viewer for images, video, YouTube / Vimeo, iframes, PDFs
* and HTML, built on the native <dialog> element.
*
*   Peekbox.bind('[data-peekbox]')            // links on the page
*   Peekbox.open([{ src: 'a.jpg' }, …], opts) // from code
*/
var VERSION = "1.1.1";
var DEFAULTS = {
	/** Attribute whose value groups links into one gallery (used by bind()). */
	groupAttr: "data-peekbox",
	/** Item to show first. */
	start: 0,
	/** 'dark' | 'light' | 'auto' (follows the system setting). */
	theme: "dark",
	/** Extra class names for the viewer. */
	className: "",
	/**
	* Where the viewer is placed: an element, a shadow root, or a function
	* returning one. Default: the page's <body>.
	*/
	parent: null,
	/**
	* Give the open item its own address (#name-2), so it can be linked to and
	* the Back button closes the viewer. With bind(), true uses the gallery
	* name from the link's attribute; with open(), pass the name as a string.
	*/
	hash: false,
	/** 'auto' (from the link or the page), 'ltr' or 'rtl'. */
	dir: "auto",
	/** How items change: 'slide' | 'fade' | 'none'. */
	transition: "slide",
	/** Go from the last item to the first and back. */
	loop: true,
	/** Items on each side of the current one to load ahead. */
	preload: 1,
	/** Previous / next buttons at the sides. */
	arrows: true,
	/** Buttons in the top bar, by name, in three groups. */
	toolbar: {
		start: ["counter"],
		center: [],
		end: [
			"zoomIn",
			"zoomOut",
			"fullscreen",
			"slideshow",
			"thumbnails",
			"close"
		]
	},
	/** Your own toolbar buttons: { name: { label, icon, onClick(viewer, event), className } }. */
	buttons: {},
	/** Thumbnail bar, or false. style: 'strip' | 'compact'. */
	thumbnails: {
		style: "strip",
		open: true,
		minItems: 2
	},
	/** Slideshow: time per item (ms) and whether it starts on open. */
	slideshow: {
		interval: 4e3,
		autostart: false
	},
	/** Show captions: true, false, or function(item, viewer) returning HTML. */
	captions: true,
	/** Click on an image: 'zoom' | 'close' | 'next' | false | function(viewer, item, event). */
	imageClick: "zoom",
	/** Click outside the content: 'close' | false | function(viewer, event). */
	backdropClick: "close",
	/** Mouse wheel: 'zoom' (images) | 'navigate' | false. */
	wheel: "zoom",
	/** Swipe sideways to move between items. */
	swipe: true,
	/** Swipe up or down to close. */
	swipeToClose: true,
	/** Arrow keys, Home / End and +/- zoom. */
	keyboard: true,
	/** Stop the page scrolling while open. */
	lockScroll: true,
	/** Put focus back on the link that opened the viewer. */
	returnFocus: true,
	/**
	* Clean HTML before showing it: 'markup' (default) cleans captions and HTML
	* items that come from data-* attributes, true cleans all of them, false
	* trusts everything, or function(html, { item, field }).
	*/
	sanitize: "markup",
	/** Iframes from page markup may load only these "host" or "host/path" entries ('*' for any). */
	frameHosts: DEFAULT_FRAME_HOSTS,
	/** Attributes for iframes. */
	iframe: {
		allow: "autoplay; fullscreen; picture-in-picture; encrypted-media",
		referrerpolicy: "strict-origin-when-cross-origin"
	},
	/** Type for links whose type can't be told from the address. */
	defaultType: "image",
	/** CSS display for a hidden page element shown in the viewer. */
	inlineDisplay: "block",
	/** Start videos when they are shown. */
	autoplay: true,
	/** Text, for translation. {current}, {total} and {n} are filled in. */
	labels: {
		dialog: "Gallery",
		hint: "Use the arrow keys to move between items. Press Escape to close.",
		position: "Item {current} of {total}",
		counter: "{current} / {total}",
		close: "Close",
		prev: "Previous",
		next: "Next",
		zoomIn: "Zoom in",
		zoomOut: "Zoom out",
		zoom: "Zoom",
		reset: "Reset",
		actualSize: "Actual size",
		rotateLeft: "Rotate left",
		rotateRight: "Rotate right",
		flipH: "Flip horizontally",
		flipV: "Flip vertically",
		fullscreen: "Full screen",
		exitFullscreen: "Exit full screen",
		download: "Download",
		play: "Play slideshow",
		pause: "Pause slideshow",
		thumbnails: "Thumbnails",
		goTo: "Show item {n}",
		loading: "Loading",
		video: "Video",
		page: "Embedded page",
		imageError: "This image could not be loaded.",
		contentError: "This item could not be shown.",
		elementMissing: "The content for this item was not found on the page.",
		frameBlocked: "This page cannot be shown here.",
		openInTab: "Open in a new tab"
	},
	/** Event listeners: { open, change, load, close, destroy }. */
	on: {}
};
var BUILT_IN = [
	"counter",
	"zoomIn",
	"zoomOut",
	"zoom",
	"reset",
	"actualSize",
	"rotateLeft",
	"rotateRight",
	"flipH",
	"flipV",
	"fullscreen",
	"download",
	"slideshow",
	"thumbnails",
	"close"
];
var ZOOM_BUTTONS = /* @__PURE__ */ new Set([
	"zoomIn",
	"zoomOut",
	"zoom",
	"reset",
	"actualSize",
	"rotateLeft",
	"rotateRight",
	"flipH",
	"flipV"
]);
var TYPING$1 = "input, textarea, select, [contenteditable]:not([contenteditable=\"false\"]), video, audio";
var NO_DRAG = "input, textarea, select, button, [contenteditable]:not([contenteditable=\"false\"]), video, audio, iframe, .peekbox-caption, [data-peekbox-no-drag]";
var HASH = /^#(.+)-(\d+)$/;
/** "#name-3" → { name, index: 2 }, or null. */
function parseHash(hash) {
	const match = HASH.exec(hash || "");
	if (!match) return null;
	try {
		return {
			name: decodeURIComponent(match[1]),
			index: Number(match[2]) - 1
		};
	} catch {
		return null;
	}
}
var hashFor = (name, index) => `#${encodeURIComponent(name)}-${index + 1}`;
var open$1 = /* @__PURE__ */ new Set();
var uid = 0;
/** Disabled, but still focusable, so keyboard focus never drops out of the dialog. */
function setDisabled(button, disabled) {
	if (disabled) button.setAttribute("aria-disabled", "true");
	else button.removeAttribute("aria-disabled");
}
var Peekbox = class Peekbox extends Emitter {
	static defaults = DEFAULTS;
	static version = VERSION;
	/**
	* @param {Array<Element|object|string>} list  links, item objects or URLs
	* @param {object} options
	*/
	constructor(list = [], options = {}) {
		super();
		this.options = merge({}, Peekbox.defaults, options);
		this.id = `peekbox-${++uid}`;
		this.state = "idle";
		this.index = 0;
		this.items = normalizeItems(Array.isArray(list) ? list : [list], this.options);
		this.listen(this.options.on);
		if (!hasDOM || !this.items.length) {
			this.state = "closed";
			return;
		}
		this.trigger = this.options.trigger || this.items[clamp(this.options.start | 0, 0, this.items.length - 1)]?.trigger || null;
		this.returnTo = this.trigger || (document.activeElement !== document.body ? document.activeElement : null);
		try {
			this.#build();
			this.#show();
		} catch (error) {
			this.destroy();
			throw error;
		}
	}
	/** Open a viewer. Returns the instance. */
	static open(list, options = {}) {
		return new Peekbox(list, options);
	}
	/** The viewer on top, if one is open. */
	static current() {
		for (const viewer of [...open$1]) if (!viewer.root?.isConnected) viewer.destroy();
		return [...open$1].pop() || null;
	}
	/** Close every open viewer. */
	static closeAll() {
		for (const viewer of [...open$1]) if (viewer.root?.isConnected) viewer.close();
		else viewer.destroy();
	}
	get current() {
		return this.items[this.index] || null;
	}
	get isOpen() {
		return this.state === "open" || this.state === "opening";
	}
	get isRtl() {
		return this.dir === "rtl";
	}
	/** A label from options.labels, with placeholders filled in. */
	label(key, values) {
		return format(this.options.labels[key] ?? DEFAULTS.labels[key] ?? key, values);
	}
	#build() {
		const o = this.options;
		const dir = o.dir === "rtl" || o.dir === "ltr" ? o.dir : directionOf(this.trigger);
		this.dir = dir;
		const hintId = `${this.id}-hint`;
		this.root = h("dialog", {
			class: [
				"peekbox",
				`peekbox--${o.theme}`,
				`peekbox--${o.transition}`,
				o.className
			].filter(Boolean).join(" "),
			id: this.id,
			dir,
			"aria-label": this.label("dialog"),
			"aria-describedby": hintId,
			autofocus: true,
			tabindex: "-1"
		});
		this.root.classList.add("is-entering");
		this.shell = h("div", { class: "peekbox-shell" });
		this.root.append(this.shell);
		this.bar = h("div", { class: "peekbox-bar" });
		this.stage = h("div", { class: "peekbox-stage" });
		this.live = h("div", {
			class: "peekbox-sr",
			"aria-live": "polite",
			"aria-atomic": "true"
		});
		this.shell.append(h("p", {
			class: "peekbox-sr",
			id: hintId,
			text: this.label("hint")
		}), this.bar, this.stage, this.live);
		for (const item of this.items) {
			const area = h("div", { class: "peekbox-item__area" });
			const el = h("div", {
				class: `peekbox-item peekbox-item--${item.type} is-far`,
				role: "group",
				"aria-label": this.label("position", {
					current: item.index + 1,
					total: this.items.length
				}),
				"data-index": item.index
			}, area);
			const caption = this.#captionFor(item);
			if (caption) el.append(h("div", {
				class: "peekbox-caption",
				html: caption
			}));
			item.el = el;
			item.area = area;
			this.stage.append(el);
		}
		if (o.arrows && this.items.length > 1) {
			this.prevButton = this.#button("prev", "peekbox-arrow peekbox-arrow--prev", () => this.prev());
			this.nextButton = this.#button("next", "peekbox-arrow peekbox-arrow--next", () => this.next());
			this.shell.append(this.prevButton, this.nextButton);
		}
		this.#buildToolbar();
		this.#buildThumbnails();
		this.progress = h("div", {
			class: "peekbox-progress",
			"aria-hidden": "true"
		});
		this.shell.append(this.progress);
	}
	#captionFor(item) {
		const o = this.options;
		if (!o.captions) return "";
		if (typeof o.captions === "function") {
			const html = o.captions(item, this);
			return typeof html === "string" ? cleanHtml(o.sanitize, html, {
				item,
				field: "caption",
				fromMarkup: !!item.fromMarkup
			}) : "";
		}
		return typeof item.caption === "string" ? item.caption : "";
	}
	#button(name, className, onClick, icon = icons[name], label = this.label(name)) {
		const button = h("button", {
			type: "button",
			class: className,
			"aria-label": label,
			title: label,
			html: icon || ""
		});
		button.dataset.peekboxButton = name;
		button.addEventListener("click", (event) => {
			if (button.getAttribute("aria-disabled") !== "true") onClick(event);
		});
		return button;
	}
	#buildToolbar() {
		const groups = this.options.toolbar || {};
		this.controls = /* @__PURE__ */ new Map();
		for (const group of [
			"start",
			"center",
			"end"
		]) {
			const wrap = h("div", { class: `peekbox-bar__${group}` });
			for (const name of groups[group] || []) {
				const control = this.#control(name);
				if (control) {
					wrap.append(control);
					this.controls.set(name, control);
				}
			}
			this.bar.append(wrap);
		}
	}
	#control(name) {
		const custom = this.options.buttons?.[name];
		if (custom && typeof custom === "object") {
			const label = custom.label || name;
			return this.#button(name, `peekbox-button ${custom.className || ""}`.trim(), (event) => custom.onClick?.(this, event), custom.icon || "", label);
		}
		if (!BUILT_IN.includes(name)) return null;
		const cls = `peekbox-button peekbox-button--${name}`;
		switch (name) {
			case "counter": return h("span", {
				class: "peekbox-counter",
				"aria-hidden": "true"
			});
			case "download": {
				const link = h("a", {
					class: cls,
					"aria-label": this.label("download"),
					title: this.label("download"),
					html: icons.download,
					download: ""
				});
				link.dataset.peekboxButton = name;
				return link;
			}
			case "zoomIn": return this.#button(name, cls, () => this.zoomIn());
			case "zoomOut": return this.#button(name, cls, () => this.zoomOut());
			case "zoom": return this.#button(name, cls, () => this.current?.zoom?.step());
			case "reset": return this.#button(name, cls, () => this.current?.zoom?.restore());
			case "actualSize": return this.#button(name, cls, () => this.current?.zoom?.toggleActualSize());
			case "rotateLeft": return this.#button(name, cls, () => this.current?.zoom?.rotate(this.isRtl ? 90 : -90));
			case "rotateRight": return this.#button(name, cls, () => this.current?.zoom?.rotate(this.isRtl ? -90 : 90));
			case "flipH": return this.#button(name, cls, () => this.current?.zoom?.flip("x"));
			case "flipV": return this.#button(name, cls, () => this.current?.zoom?.flip("y"));
			case "fullscreen":
				if (!document.fullscreenEnabled) return null;
				return this.#button(name, cls, () => this.toggleFullscreen());
			case "slideshow": return this.#button(name, cls, () => this.toggleSlideshow(), icons.play, this.label("play"));
			case "thumbnails": return this.#button(name, cls, () => this.toggleThumbnails());
			case "close": return this.#button(name, cls, () => this.close());
			default: return null;
		}
	}
	#buildThumbnails() {
		const t = this.options.thumbnails;
		if (!t || this.items.length < (t.minItems ?? 2)) {
			this.thumbs = null;
			return;
		}
		this.thumbs = h("nav", {
			class: `peekbox-thumbs peekbox-thumbs--${t.style === "compact" ? "compact" : "strip"}`,
			"aria-label": this.label("thumbnails")
		});
		this.thumbsTrack = h("div", { class: "peekbox-thumbs__track" });
		this.thumbs.append(this.thumbsTrack);
		for (const item of this.items) {
			const button = h("button", {
				type: "button",
				class: "peekbox-thumb",
				"aria-label": this.label("goTo", { n: item.index + 1 })
			});
			const src = item.thumb || (item.type === "image" && isSafeUrl(item.src) ? item.src : "");
			if (src) button.append(h("img", {
				src,
				alt: "",
				loading: "lazy",
				decoding: "async",
				draggable: "false"
			}));
			else button.insertAdjacentHTML("beforeend", typeIcon(item.type));
			button.addEventListener("click", () => this.goTo(item.index));
			item.thumbButton = button;
			this.thumbsTrack.append(button);
		}
		this.shell.append(this.thumbs);
		this.root.classList.toggle("has-thumbs", t.open !== false);
	}
	#show() {
		const o = this.options;
		this.state = "opening";
		open$1.add(this);
		this.#mountPoint().append(this.root);
		this.index = clamp(o.start | 0, 0, this.items.length - 1);
		this.#startHistory();
		this.#attach();
		if (o.lockScroll) {
			lockScroll();
			this.locked = true;
		}
		if (typeof this.root.showModal === "function") this.root.showModal();
		else this.root.setAttribute("open", "");
		try {
			this.root.focus({ preventScroll: true });
		} catch {}
		this.openedAt = performance.now();
		this.emit("open");
		this.goTo(this.index, { animate: false });
		requestAnimationFrame(() => {
			requestAnimationFrame(() => {
				if (this.state !== "opening") return;
				this.root.classList.remove("is-entering");
				this.state = "open";
			});
		});
		if (o.slideshow?.autostart && this.items.length > 1 && !reducedMotion()) this.startSlideshow();
	}
	/** The element (or shadow root) the viewer goes in. */
	#mountPoint() {
		let target = this.options.parent;
		if (typeof target === "function") target = target(this);
		if (target && typeof target.append === "function" && target.isConnected !== false) return target;
		return document.body;
	}
	#startHistory() {
		const name = typeof this.options.hash === "string" ? this.options.hash : "";
		if (!name || typeof history === "undefined") return;
		this.hashName = name;
		const hash = hashFor(name, this.index);
		if (location.hash === hash) this.history = "replace";
		else {
			this.history = "push";
			history.pushState({
				...history.state || {},
				peekbox: this.id
			}, "", hash);
		}
	}
	#updateHistory() {
		if (!this.history) return;
		history.replaceState(history.state, "", hashFor(this.hashName, this.index));
	}
	#endHistory() {
		const mode = this.history;
		if (!mode) return;
		this.history = null;
		if (mode === "push" && history.state?.peekbox === this.id) history.back();
		else if (parseHash(location.hash)?.name === this.hashName) history.replaceState(history.state, "", location.pathname + location.search);
	}
	/** Close with the closing animation. */
	close() {
		if (this.state === "closing" || this.state === "closed") return;
		this.state = "closing";
		this.stopSlideshow();
		this.#endHistory();
		this.emit("close");
		for (const item of this.items) deactivateContent(item, pauseEmbeddedPlayer);
		if (this.#isFullscreen()) document.exitFullscreen?.().catch(() => {});
		this.root.classList.add("is-leaving");
		const speed = reducedMotion() ? 0 : 400;
		if (!speed) this.destroy();
		else afterTransition(this.root, speed, () => this.destroy());
	}
	/** Remove at once, without an animation. */
	destroy() {
		if (this.state === "closed" && !this.root) return;
		const wasOpen = !!this.root;
		this.state = "closed";
		this.stopSlideshow();
		this.#endHistory();
		this.#detach();
		for (const item of this.items) {
			restoreContent(item);
			item.zoom = null;
		}
		if (this.#isFullscreen()) document.exitFullscreen?.().catch(() => {});
		if (this.root) {
			try {
				if (this.root.open && typeof this.root.close === "function") this.root.close();
			} catch {}
			this.root.remove();
		}
		if (this.locked) {
			unlockScroll();
			this.locked = false;
		}
		open$1.delete(this);
		if (wasOpen && this.options.returnFocus && this.returnTo?.isConnected) try {
			this.returnTo.focus({ preventScroll: true });
		} catch {}
		this.root = null;
		this.shell = null;
		if (wasOpen) this.emit("destroy");
		this.clear();
	}
	next() {
		this.goTo(this.index + 1, { direction: 1 });
	}
	prev() {
		this.goTo(this.index - 1, { direction: -1 });
	}
	/** Show item `index`. */
	goTo(index, { animate = true, direction } = {}) {
		if (!this.root || this.state === "closing") return;
		const count = this.items.length;
		let target = Number(index) || 0;
		if (this.options.loop && count > 1) target = (target % count + count) % count;
		else target = clamp(target, 0, count - 1);
		const previous = this.shown ? this.current : null;
		if (previous && previous.index === target) {
			this.#settleDrag();
			return;
		}
		const dir = direction || (previous ? Math.sign(target - previous.index) : 1);
		if (previous?.el.contains(this.#activeElement())) this.#focusRoot();
		this.index = target;
		this.shown = true;
		this.#position(animate && this.options.transition !== "none" && !reducedMotion(), dir);
		for (let d = -this.options.preload; d <= this.options.preload; d++) {
			const item = this.#itemAt(target + d);
			if (item) buildContent(item, item.area, this);
		}
		if (previous) deactivateContent(previous, pauseEmbeddedPlayer);
		const item = this.current;
		if (item.state === "ready") activateContent(item, this);
		this.live.textContent = this.label("position", {
			current: target + 1,
			total: count
		});
		if (previous) this.#updateHistory();
		this.refreshControls();
		this.#restartSlideshowTimer();
		this.emit("change", item, previous);
	}
	#itemAt(index) {
		const count = this.items.length;
		if (this.options.loop && count > 1) return this.items[(index % count + count) % count];
		return this.items[index] || null;
	}
	/** The focused element, also when the viewer sits in a shadow root. */
	#activeElement() {
		return this.root?.getRootNode?.().activeElement ?? document.activeElement;
	}
	/** Is the viewer full screen? (In a shadow root, document.fullscreenElement is the host.) */
	#isFullscreen() {
		return !!this.shell && this.shell.getRootNode?.().fullscreenElement === this.shell;
	}
	#focusRoot() {
		try {
			this.root?.focus({ preventScroll: true });
		} catch {}
	}
	/**
	* With two items in a loop, the other item can be on either side. Put it
	* (without animating) on `side`: +1 after, -1 before.
	*/
	#placeOther(side) {
		const other = this.items.find((item) => item.index !== this.index);
		if (!other || other.offset === side) return;
		other.el.classList.add("is-instant");
		other.el.style.setProperty("--peekbox-offset", String(side));
		other.offset = side;
		other.el.offsetWidth;
	}
	/** Place every item relative to the current one: -1 left, 0 centre, 1 right. */
	#position(animate, direction) {
		const count = this.items.length;
		const current = this.index;
		const pair = this.options.loop && count === 2;
		if (pair && animate) {
			const incoming = this.items[current];
			if (incoming.offset !== direction) {
				incoming.el.classList.add("is-instant");
				incoming.el.style.setProperty("--peekbox-offset", String(direction));
				incoming.offset = direction;
				incoming.el.offsetWidth;
			}
		}
		for (const item of this.items) {
			let offset = item.index - current;
			if (this.options.loop && count > 1) {
				if (pair && offset !== 0) offset = direction >= 0 ? -1 : 1;
				else if (offset > count / 2) offset -= count;
				else if (offset < -count / 2) offset += count;
			}
			const before = item.offset;
			item.offset = offset;
			const far = Math.abs(offset) > 1;
			const jump = before === void 0 || Math.abs(before - offset) > 1 || far;
			item.el.classList.toggle("is-instant", !animate || jump);
			item.el.classList.toggle("is-far", far);
			item.el.classList.toggle("is-current", offset === 0);
			item.el.style.setProperty("--peekbox-offset", String(offset));
			const hidden = offset !== 0;
			item.el.setAttribute("aria-hidden", hidden ? "true" : "false");
			setInert(item.el, hidden);
		}
		this.stage.style.setProperty("--peekbox-drag", "0px");
	}
	/** Called by the content builders when an item is ready (or failed). */
	contentReady(item) {
		if (!this.root) return;
		item.el.classList.toggle("is-error", item.state === "error");
		item.el.classList.add("is-loaded");
		if (item === this.current) {
			activateContent(item, this);
			this.refreshControls();
		}
		this.emit("load", item);
	}
	/** Update buttons, counter and thumbnails for the current item. */
	refreshControls() {
		if (!this.root) return;
		const item = this.current;
		const count = this.items.length;
		const zoom = item?.zoom;
		const single = count < 2;
		const counter = this.controls.get("counter");
		if (counter) {
			counter.textContent = this.label("counter", {
				current: this.index + 1,
				total: count
			});
			counter.hidden = single;
		}
		for (const name of ZOOM_BUTTONS) {
			const button = this.controls.get(name);
			if (!button) continue;
			button.hidden = !zoom;
			if (!zoom) continue;
			if (name === "zoomIn") setDisabled(button, !zoom.canZoomIn);
			if (name === "zoomOut") setDisabled(button, !zoom.isZoomed);
			if (name === "reset") setDisabled(button, !zoom.isChanged);
			if (name === "zoom") {
				const out = !zoom.canZoomIn;
				if (button.dataset.state !== String(out)) {
					button.dataset.state = String(out);
					button.innerHTML = out ? icons.zoomOut : icons.zoom;
				}
			}
		}
		const download = this.controls.get("download");
		if (download) {
			const href = item?.download || (item?.type === "image" ? item.src : "");
			if (href && isSafeDownloadUrl(href)) {
				download.href = href;
				download.setAttribute("download", item.downloadName || "");
				download.hidden = false;
			} else {
				download.removeAttribute("href");
				download.hidden = true;
			}
		}
		const slideshow = this.controls.get("slideshow");
		if (slideshow) slideshow.hidden = single;
		const thumbsButton = this.controls.get("thumbnails");
		if (thumbsButton) {
			thumbsButton.hidden = !this.thumbs;
			thumbsButton.setAttribute("aria-pressed", String(!!this.thumbs && this.root.classList.contains("has-thumbs")));
		}
		if (this.prevButton) {
			const loop = this.options.loop;
			setDisabled(this.prevButton, !loop && this.index === 0);
			setDisabled(this.nextButton, !loop && this.index === count - 1);
		}
		if (this.thumbs) {
			for (const it of this.items) {
				const on = it.index === this.index;
				it.thumbButton.classList.toggle("is-current", on);
				if (on) it.thumbButton.setAttribute("aria-current", "true");
				else it.thumbButton.removeAttribute("aria-current");
			}
			this.#centerThumb();
		}
		this.root.classList.toggle("is-zoomed", !!zoom?.isZoomed);
	}
	#centerThumb() {
		const button = this.current?.thumbButton;
		const track = this.thumbsTrack;
		if (!button || !track || !track.clientWidth) return;
		const b = button.getBoundingClientRect();
		const t = track.getBoundingClientRect();
		const delta = b.left + b.width / 2 - (t.left + t.width / 2);
		if (Math.abs(delta) > 1) track.scrollBy({
			left: delta,
			behavior: reducedMotion() ? "auto" : "smooth"
		});
	}
	zoomIn() {
		this.current?.zoom?.zoomBy(1.5);
	}
	zoomOut() {
		const zoom = this.current?.zoom;
		if (zoom) zoom.zoomTo(zoom.scale / 1.5 < 1.05 ? 1 : zoom.scale / 1.5);
	}
	toggleThumbnails(force) {
		if (!this.thumbs) return;
		const on = force ?? !this.root.classList.contains("has-thumbs");
		this.root.classList.toggle("has-thumbs", on);
		this.refreshControls();
		this.#relayout();
	}
	toggleFullscreen() {
		if (!document.fullscreenEnabled) return;
		if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
		else this.shell?.requestFullscreen?.().catch(() => {});
	}
	get isPlaying() {
		return !!this.playing;
	}
	startSlideshow() {
		if (!this.root || this.items.length < 2) return;
		this.playing = true;
		this.root.classList.add("is-playing");
		this.live.setAttribute("aria-live", "off");
		this.#setPlayButton();
		this.#restartSlideshowTimer();
	}
	stopSlideshow() {
		this.playing = false;
		clearTimeout(this.timer);
		this.root?.classList.remove("is-playing");
		this.live?.setAttribute("aria-live", "polite");
		this.#setPlayButton();
	}
	/** Without a play/pause button, any key or touch stops the slideshow (so it can always be paused). */
	#userActed() {
		if (this.playing && !this.controls?.get("slideshow")) this.stopSlideshow();
	}
	toggleSlideshow() {
		if (this.playing) this.stopSlideshow();
		else this.startSlideshow();
	}
	#setPlayButton() {
		const button = this.controls?.get("slideshow");
		if (!button) return;
		const key = this.playing ? "pause" : "play";
		button.innerHTML = icons[key];
		button.setAttribute("aria-label", this.label(key));
		button.title = this.label(key);
		button.setAttribute("aria-pressed", String(!!this.playing));
	}
	#restartSlideshowTimer() {
		clearTimeout(this.timer);
		if (!this.playing || !this.root) return;
		const interval = Math.max(500, Number(this.options.slideshow?.interval) || 4e3);
		this.root.style.setProperty("--peekbox-interval", `${interval}ms`);
		this.progress.classList.remove("is-running");
		this.progress.offsetWidth;
		this.progress.classList.add("is-running");
		this.timer = setTimeout(() => {
			if (!this.options.loop && this.index >= this.items.length - 1) this.stopSlideshow();
			else this.next();
		}, interval);
	}
	#attach() {
		const on = (target, type, fn, opts) => {
			target.addEventListener(type, fn, opts);
			this.cleanups.push(() => target.removeEventListener(type, fn, opts));
		};
		this.cleanups = [];
		on(this.root, "cancel", (event) => {
			event.preventDefault();
			this.close();
		});
		on(this.root.ownerDocument, "keydown", (event) => {
			if (Peekbox.current() !== this) return;
			this.#userActed();
			this.#onKey(event);
		});
		on(this.root, "pointerdown", () => this.#userActed());
		on(this.root, "close", () => {
			if (this.state !== "closing" && this.state !== "closed") this.destroy();
		});
		if (this.history) on(window, "popstate", () => {
			if (history.state?.peekbox === this.id || this.state === "closing" || this.state === "closed") return;
			this.history = null;
			this.close();
		});
		on(this.stage, "click", (event) => this.#onClick(event));
		on(this.stage, "pointerdown", (event) => this.#onPointerDown(event));
		on(this.stage, "wheel", (event) => this.#onWheel(event), { passive: false });
		on(document, "fullscreenchange", () => {
			const button = this.controls?.get("fullscreen");
			if (!button) return;
			const full = this.#isFullscreen();
			button.innerHTML = full ? icons.exitFullscreen : icons.fullscreen;
			button.setAttribute("aria-label", this.label(full ? "exitFullscreen" : "fullscreen"));
			button.title = this.label(full ? "exitFullscreen" : "fullscreen");
		});
		if (typeof ResizeObserver !== "undefined") {
			const observer = new ResizeObserver(() => this.#relayout());
			observer.observe(this.stage);
			this.cleanups.push(() => observer.disconnect());
		} else on(window, "resize", () => this.#relayout());
	}
	#detach() {
		for (const cleanup of this.cleanups || []) cleanup();
		this.cleanups = [];
		this.#endGesture();
	}
	#relayout() {
		for (const item of this.items) item.zoom?.layout();
		this.#centerThumb();
	}
	#onKey(event) {
		if (!this.options.keyboard || event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return;
		if ((event.composedPath?.()[0] || event.target).closest?.(TYPING$1)) return;
		const back = this.isRtl ? "ArrowRight" : "ArrowLeft";
		const zoom = this.current?.zoom;
		let handled = true;
		switch (event.key) {
			case "ArrowLeft":
			case "ArrowRight":
				if (zoom?.isZoomed) zoom.panBy(event.key === "ArrowLeft" ? 80 : -80, 0);
				else if (event.key === back) this.prev();
				else this.next();
				break;
			case "ArrowUp":
				if (zoom?.isZoomed) zoom.panBy(0, 80);
				else handled = false;
				break;
			case "ArrowDown":
				if (zoom?.isZoomed) zoom.panBy(0, -80);
				else handled = false;
				break;
			case "Home":
				this.goTo(0);
				break;
			case "End":
				this.goTo(this.items.length - 1);
				break;
			case "+":
			case "=":
				if (zoom) this.zoomIn();
				else handled = false;
				break;
			case "-":
				if (zoom) this.zoomOut();
				else handled = false;
				break;
			case "0":
				if (zoom) zoom.reset();
				else handled = false;
				break;
			default: handled = false;
		}
		if (handled) event.preventDefault();
	}
	#onClick(event) {
		if (this.state === "opening" || performance.now() - (this.openedAt || 0) < 350) return;
		if (this.suppressClick) {
			this.suppressClick = false;
			event.preventDefault();
			event.stopPropagation();
			return;
		}
		const item = this.current;
		if (!item) return;
		const target = event.target;
		if (target.classList?.contains("peekbox-image")) {
			this.#run(this.options.imageClick, event, item);
			return;
		}
		if (target === this.stage || target.classList?.contains("peekbox-item") || target.classList?.contains("peekbox-item__area") || target.classList?.contains("peekbox-media--image")) this.#run(this.options.backdropClick, event, item);
	}
	#run(action, event, item) {
		if (typeof action === "function") {
			action(this, item, event);
			return;
		}
		if (action === "close") this.close();
		else if (action === "next") this.next();
		else if (action === "prev") this.prev();
		else if (action === "zoom" && item.zoom) item.zoom.toggle(event.clientX, event.clientY);
	}
	#onWheel(event) {
		const mode = this.options.wheel;
		if (!mode) return;
		const item = this.current;
		if (event.target.closest?.(".peekbox-media--html, .peekbox-media--element, .peekbox-caption")) return;
		if ((mode === "zoom" || event.ctrlKey) && item?.zoom) {
			event.preventDefault();
			const delta = event.deltaMode === 1 ? event.deltaY * 16 : event.deltaY;
			item.zoom.zoomBy(Math.exp(-clamp(delta, -100, 100) * .004), event.clientX, event.clientY, false);
			return;
		}
		if (mode === "navigate") {
			event.preventDefault();
			const now = Date.now();
			if (now - (this.lastWheel || 0) < 450) return;
			const delta = Math.abs(event.deltaY) > Math.abs(event.deltaX) ? event.deltaY : event.deltaX;
			if (Math.abs(delta) < 4) return;
			this.lastWheel = now;
			if (delta > 0) this.next();
			else this.prev();
		}
	}
	#onPointerDown(event) {
		if (event.button !== 0 && event.pointerType === "mouse") return;
		if (event.target.closest?.(NO_DRAG)) return;
		if (event.pointerType === "mouse" && event.target.closest?.(".peekbox-media--html, .peekbox-media--element")) return;
		const g = this.gesture || (this.gesture = {
			pointers: /* @__PURE__ */ new Map(),
			mode: null
		});
		g.pointers.set(event.pointerId, {
			x: event.clientX,
			y: event.clientY
		});
		if (g.pointers.size === 1) {
			g.startX = event.clientX;
			g.startY = event.clientY;
			g.lastX = event.clientX;
			g.lastY = event.clientY;
			g.time = performance.now();
			g.mode = null;
			g.moved = false;
			const move = (e) => this.#onPointerMove(e);
			const up = (e) => this.#onPointerUp(e);
			const cancel = (e) => this.#onPointerCancel(e);
			window.addEventListener("pointermove", move);
			window.addEventListener("pointerup", up);
			window.addEventListener("pointercancel", cancel);
			g.remove = () => {
				window.removeEventListener("pointermove", move);
				window.removeEventListener("pointerup", up);
				window.removeEventListener("pointercancel", cancel);
			};
		} else if (g.pointers.size === 2 && this.current?.zoom) {
			const [a, b] = [...g.pointers.values()];
			g.mode = "pinch";
			g.moved = true;
			this.root.style.removeProperty("--peekbox-pull");
			this.root.style.removeProperty("--peekbox-fade");
			g.startDistance = Math.hypot(a.x - b.x, a.y - b.y) || 1;
			g.startScale = this.current.zoom.scale;
			this.stage.style.setProperty("--peekbox-drag", "0px");
		}
		if (event.pointerType === "mouse") event.preventDefault();
	}
	#onPointerMove(event) {
		const g = this.gesture;
		if (!g || !g.pointers.has(event.pointerId)) return;
		g.pointers.set(event.pointerId, {
			x: event.clientX,
			y: event.clientY
		});
		const zoom = this.current?.zoom;
		if (g.mode === "pinch" && zoom && g.pointers.size >= 2) {
			const [a, b] = [...g.pointers.values()];
			const distance = Math.hypot(a.x - b.x, a.y - b.y);
			zoom.zoomTo(g.startScale * (distance / g.startDistance), (a.x + b.x) / 2, (a.y + b.y) / 2, false);
			return;
		}
		const dx = event.clientX - g.startX;
		const dy = event.clientY - g.startY;
		if (!g.mode) {
			if (Math.hypot(dx, dy) < 8) return;
			g.moved = true;
			if (zoom?.isZoomed) g.mode = "pan";
			else if (Math.abs(dx) > Math.abs(dy)) g.mode = this.options.swipe && this.items.length > 1 ? "swipe" : "none";
			else g.mode = this.options.swipeToClose ? "pull" : "none";
			this.root.classList.add("is-dragging");
			try {
				this.stage.setPointerCapture?.(event.pointerId);
			} catch {}
		}
		if (g.mode === "pan" && zoom) zoom.panBy(event.clientX - g.lastX, event.clientY - g.lastY);
		else if (g.mode === "swipe") {
			if (this.options.loop && this.items.length === 2) {
				const forward = this.isRtl ? dx > 0 : dx < 0;
				this.#placeOther((forward ? 1 : -1) * 1);
			}
			let offset = dx;
			const atStart = this.index === 0 && (this.isRtl ? dx < 0 : dx > 0);
			const atEnd = this.index === this.items.length - 1 && (this.isRtl ? dx > 0 : dx < 0);
			if (!this.options.loop && (atStart || atEnd)) offset = dx / 3;
			this.stage.style.setProperty("--peekbox-drag", `${offset}px`);
		} else if (g.mode === "pull") {
			this.root.style.setProperty("--peekbox-pull", `${dy}px`);
			this.root.style.setProperty("--peekbox-fade", String(clamp(1 - Math.abs(dy) / 500, .3, 1)));
		}
		g.lastX = event.clientX;
		g.lastY = event.clientY;
	}
	#onPointerUp(event) {
		const g = this.gesture;
		if (!g) return;
		g.pointers.delete(event.pointerId);
		if (g.pointers.size > 0) {
			if (g.mode === "pinch") {
				const [p] = [...g.pointers.values()];
				g.mode = "pan";
				g.lastX = p.x;
				g.lastY = p.y;
			}
			return;
		}
		const dx = event.clientX - g.startX;
		const dy = event.clientY - g.startY;
		const elapsed = Math.max(1, performance.now() - g.time);
		if (g.moved) this.suppressClick = true;
		setTimeout(() => this.suppressClick = false, 0);
		const mode = g.mode;
		this.#endGesture();
		if (mode === "swipe") {
			const fast = Math.abs(dx) / elapsed > .45;
			if (Math.abs(dx) > 60 || fast && Math.abs(dx) > 20) {
				if (this.isRtl ? dx > 0 : dx < 0) this.next();
				else this.prev();
			}
			this.#settleDrag();
		} else if (mode === "pull") {
			const fast = Math.abs(dy) / elapsed > .5;
			if (Math.abs(dy) > 110 || fast && Math.abs(dy) > 40) {
				this.root.classList.add(dy > 0 ? "is-pulled-down" : "is-pulled-up");
				this.close();
			} else {
				this.root.style.removeProperty("--peekbox-pull");
				this.root.style.removeProperty("--peekbox-fade");
			}
		}
	}
	/** The browser took the pointer over (scrolling, a system gesture): undo, commit nothing. */
	#onPointerCancel(event) {
		const g = this.gesture;
		if (!g) return;
		g.pointers.delete(event.pointerId);
		if (g.pointers.size > 0) return;
		this.#endGesture();
		this.#settleDrag();
		this.root?.style.removeProperty("--peekbox-pull");
		this.root?.style.removeProperty("--peekbox-fade");
	}
	#settleDrag() {
		this.stage?.style.setProperty("--peekbox-drag", "0px");
	}
	#endGesture() {
		this.gesture?.remove?.();
		this.gesture = null;
		this.root?.classList.remove("is-dragging");
	}
};
// src/lightbox/bind.js
/**
* Opening the viewer from links on the page, with one delegated click
* listener per root (document, or a container you pass).
*
*   const unbind = Peekbox.bind('[data-peekbox]', options);
*   Peekbox.bind(container, 'a.zoom', options);
*/
var roots = /* @__PURE__ */ new Map();
var watchingHash = false;
/** The links in `group` for a binding, in page order. */
function groupList(doc, binding, group) {
	const attr = binding.options.groupAttr || "data-peekbox";
	return [...doc.querySelectorAll(binding.selector)].filter((el) => el.getAttribute(attr) === group);
}
/** With `hash: true`, an address like #gallery-3 opens item 3 of that gallery. */
function openFromHash(open) {
	const target = parseHash(location.hash);
	if (!target || Peekbox.current()) return;
	for (const [root, entry] of roots) for (const binding of entry.bindings) {
		if (binding.options.hash !== true) continue;
		const doc = root.nodeType === 9 ? root : root.ownerDocument || document;
		const list = groupList(doc, binding, target.name).filter((el) => !root.contains || root === doc || root.contains(el));
		const trigger = list[target.index];
		if (!trigger) continue;
		open(list, {
			...binding.options,
			hash: target.name,
			start: target.index,
			trigger
		});
		return;
	}
}
function watchHash(open) {
	const check = () => openFromHash(open);
	if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", check, { once: true });
	else setTimeout(check, 0);
	if (!watchingHash) {
		watchingHash = true;
		window.addEventListener("hashchange", check);
	}
}
function onClick(root, event, open) {
	if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
	const entry = roots.get(root);
	if (!entry) return;
	const start = event.target?.nodeType === 1 ? event.target : event.target?.parentElement;
	if (!start) return;
	for (const binding of [...entry.bindings].reverse()) {
		const trigger = start.closest(binding.selector);
		if (!trigger || root.contains && !root.contains(trigger)) continue;
		if (trigger.closest(".peekbox")) return;
		event.preventDefault();
		const attr = binding.options.groupAttr || "data-peekbox";
		const group = trigger.getAttribute(attr);
		let list = [trigger];
		if (group) {
			list = groupList(trigger.ownerDocument || document, binding, group);
			if (!list.includes(trigger)) list = [trigger];
		}
		const options = {
			...binding.options,
			start: list.indexOf(trigger),
			trigger
		};
		if (options.hash === true) options.hash = group || false;
		open(list, options);
		return;
	}
}
/**
* bind(selector, options) or bind(root, selector, options).
* Returns a function that removes this binding.
*/
function bind(open, ...args) {
	if (!hasDOM) return () => {};
	let [root, selector, options] = args;
	if (typeof root === "string") {
		options = selector;
		selector = root;
		root = document;
	}
	if (!root || typeof root.addEventListener !== "function" || typeof selector !== "string" || !selector) return () => {};
	let entry = roots.get(root);
	if (!entry) {
		const listener = (event) => onClick(root, event, open);
		entry = {
			bindings: /* @__PURE__ */ new Set(),
			listener
		};
		roots.set(root, entry);
		root.addEventListener("click", listener);
	}
	const binding = {
		selector,
		options: options || {}
	};
	entry.bindings.add(binding);
	if (binding.options.hash === true) watchHash(open);
	return () => removeBinding(root, binding);
}
function removeBinding(root, binding) {
	const entry = roots.get(root);
	if (!entry) return;
	entry.bindings.delete(binding);
	if (!entry.bindings.size) {
		root.removeEventListener("click", entry.listener);
		roots.delete(root);
	}
}
/** Remove bindings: all of them, those for a selector, or those for a selector on a root. */
function unbind(selector, root) {
	for (const [r, entry] of [...roots]) {
		if (root && r !== root) continue;
		for (const binding of [...entry.bindings]) if (!selector || binding.selector === selector) removeBinding(r, binding);
	}
}
/** Is `el` matched by any binding? */
function isBound(el) {
	for (const [r, entry] of roots) for (const binding of entry.bindings) if (el.matches?.(binding.selector) && (!r.contains || r.contains(el))) return true;
	return false;
}
// src/slider/Slider.js
/**
* Slider: an in-page row of slides built on native scrolling with CSS
* scroll snap, plus arrows, dots and thumbnails.
*
*   <div class="peekbox-slider">            (or any element)
*     <div class="peekbox-slider__rail">    (optional; created if missing)
*       <div>slide</div> <div>slide</div> …
*
*   const slider = new Slider(el, { thumbnails: 'strip' });
*/
var SLIDER_DEFAULTS = {
	/** Slide to show first. */
	start: 0,
	/** Previous / next buttons. */
	arrows: true,
	/** A dot per slide. */
	dots: false,
	/** Thumbnails under the slider: false | 'strip' | 'compact'. */
	thumbnails: false,
	/** From the last slide, "next" goes back to the first (and the other way round). */
	loop: false,
	/** 'auto' | 'ltr' | 'rtl'. */
	dir: "auto",
	/** Let a mouse drag the slides (touch always can). */
	mouseDrag: true,
	labels: {
		slider: "Slider",
		carousel: "carousel",
		slideRole: "slide",
		slide: "Slide {current} of {total}",
		prev: "Previous slide",
		next: "Next slide",
		goTo: "Show slide {n}",
		thumbnails: "Slide thumbnails"
	},
	/** Event listeners: { change, destroy }. */
	on: {}
};
var TYPING = "input, textarea, select, [contenteditable]:not([contenteditable=\"false\"])";
var Slider = class Slider extends Emitter {
	static defaults = SLIDER_DEFAULTS;
	constructor(element, options = {}) {
		super();
		this.options = merge({}, Slider.defaults, options);
		this.root = typeof element === "string" ? hasDOM ? document.querySelector(element) : null : element;
		this.index = 0;
		this.cleanups = [];
		this.added = [];
		this.listen(this.options.on);
		if (!hasDOM || !this.root || this.root.peekboxSlider) {
			this.root = this.root && !this.root.peekboxSlider ? this.root : null;
			return;
		}
		this.root.peekboxSlider = this;
		this.#build();
		this.#attach();
		this.goTo(this.options.start | 0, { animate: false });
	}
	label(key, values) {
		return format(this.options.labels[key] ?? SLIDER_DEFAULTS.labels[key] ?? key, values);
	}
	get isRtl() {
		return this.dir === "rtl";
	}
	#build() {
		const root = this.root;
		this.dir = this.options.dir === "rtl" || this.options.dir === "ltr" ? this.options.dir : directionOf(root);
		this.hadClass = root.classList.contains("peekbox-slider");
		root.classList.add("peekbox-slider");
		root.classList.toggle("is-rtl", this.isRtl);
		this.originalAttrs = [
			"role",
			"aria-roledescription",
			"aria-label"
		].map((name) => [name, root.getAttribute(name)]);
		root.setAttribute("role", "region");
		root.setAttribute("aria-roledescription", this.label("carousel"));
		if (!root.getAttribute("aria-label")) root.setAttribute("aria-label", this.label("slider"));
		this.rail = root.querySelector(":scope > .peekbox-slider__rail");
		if (!this.rail) {
			this.rail = h("div", { class: "peekbox-slider__rail" });
			this.createdRail = true;
			this.rail.append(...root.childNodes);
			root.append(this.rail);
		}
		this.rail.setAttribute("tabindex", this.rail.getAttribute("tabindex") ?? "0");
		this.#readSlides();
		if (this.options.arrows) {
			this.prevButton = this.#arrow("prev");
			this.nextButton = this.#arrow("next");
			root.append(this.prevButton, this.nextButton);
			this.added.push(this.prevButton, this.nextButton);
		}
		if (this.options.dots) {
			this.dots = h("div", { class: "peekbox-slider__dots" });
			root.append(this.dots);
			this.added.push(this.dots);
		}
		if (this.options.thumbnails) {
			const style = this.options.thumbnails === "compact" ? "compact" : "strip";
			this.thumbs = h("div", {
				class: `peekbox-slider__thumbs peekbox-slider__thumbs--${style}`,
				role: "group",
				"aria-label": this.label("thumbnails")
			});
			root.append(this.thumbs);
			this.added.push(this.thumbs);
		}
		this.#buildIndicators();
	}
	#readSlides() {
		this.slides = [...this.rail.children].filter((el) => el.nodeType === 1 && !el.hidden);
		const total = this.slides.length;
		this.slides.forEach((slide, i) => {
			slide.classList.add("peekbox-slider__slide");
			slide.setAttribute("role", "group");
			slide.setAttribute("aria-roledescription", this.label("slideRole"));
			slide.setAttribute("aria-label", this.label("slide", {
				current: i + 1,
				total
			}));
		});
	}
	#arrow(name) {
		const label = this.label(name);
		const button = h("button", {
			type: "button",
			class: `peekbox-slider__arrow peekbox-slider__arrow--${name}`,
			"aria-label": label,
			title: label,
			html: icons[name]
		});
		button.addEventListener("click", () => name === "prev" ? this.prev() : this.next());
		return button;
	}
	#buildIndicators() {
		if (this.dots) this.dots.replaceChildren(...this.slides.map((slide, i) => {
			const dot = h("button", {
				type: "button",
				class: "peekbox-slider__dot",
				"aria-label": this.label("goTo", { n: i + 1 })
			});
			dot.addEventListener("click", () => this.goTo(i));
			return dot;
		}));
		if (this.thumbs) this.thumbs.replaceChildren(...this.slides.map((slide, i) => {
			const button = h("button", {
				type: "button",
				class: "peekbox-slider__thumb",
				"aria-label": this.label("goTo", { n: i + 1 })
			});
			const src = slide.getAttribute("data-thumb") || slide.querySelector("img")?.getAttribute("src") || "";
			if (src && isSafeUrl(src)) button.append(h("img", {
				src,
				alt: "",
				loading: "lazy",
				decoding: "async",
				draggable: "false"
			}));
			button.addEventListener("click", () => this.goTo(i));
			return button;
		}));
	}
	/** Re-read the slides after you add or remove some. */
	update() {
		if (!this.rail) return;
		this.#readSlides();
		this.#buildIndicators();
		this.index = clamp(this.index, 0, Math.max(0, this.slides.length - 1));
		this.#sync();
	}
	next() {
		if (!this.rail || !this.slides.length) return;
		if (this.#atEnd()) {
			if (this.options.loop) this.goTo(0);
			return;
		}
		this.goTo(this.index + 1);
	}
	prev() {
		if (!this.rail || !this.slides.length) return;
		if (this.#atStart()) {
			if (this.options.loop) this.goTo(this.slides.length - 1);
			return;
		}
		this.goTo(Math.min(this.index, this.#endIndex()) - 1);
	}
	/** The last slide that scrolling can bring to the start edge. */
	#endIndex() {
		const max = this.rail.scrollWidth - this.rail.clientWidth;
		const edge = this.#railEdge();
		for (let i = 0; i < this.slides.length; i++) if (Math.abs(this.rail.scrollLeft + (this.#edge(this.slides[i]) - edge)) >= max - 1) return i;
		return this.slides.length - 1;
	}
	/** Scroll to slide `index`. */
	goTo(index, { animate = true } = {}) {
		if (!this.rail || !this.slides.length) return;
		const target = clamp(Number(index) || 0, 0, this.slides.length - 1);
		const slide = this.slides[Math.min(target, this.#endIndex())];
		const delta = this.#edge(slide) - this.#railEdge();
		const smooth = animate && !reducedMotion();
		if (Math.abs(delta) > .5) {
			if (smooth) {
				this.scrolling = true;
				clearTimeout(this.scrollTimer);
				this.scrollTimer = setTimeout(() => this.#scrollDone(), 1500);
			}
			this.rail.scrollBy({
				left: delta,
				behavior: smooth ? "smooth" : "auto"
			});
		}
		this.#setIndex(target);
	}
	#edge(el) {
		const r = el.getBoundingClientRect();
		return this.isRtl ? r.right : r.left;
	}
	#railEdge() {
		const r = this.rail.getBoundingClientRect();
		const style = getComputedStyle(this.rail);
		const pad = parseFloat(this.isRtl ? style.scrollPaddingRight : style.scrollPaddingLeft) || 0;
		return this.isRtl ? r.right - pad : r.left + pad;
	}
	#atStart() {
		return Math.abs(this.rail.scrollLeft) < 2;
	}
	#atEnd() {
		return Math.abs(this.rail.scrollLeft) + this.rail.clientWidth >= this.rail.scrollWidth - 2;
	}
	#scrollDone() {
		clearTimeout(this.scrollTimer);
		if (!this.scrolling || !this.rail) return;
		this.scrolling = false;
		this.#updateArrows();
	}
	/** Work out the current slide from the scroll position. */
	#sync() {
		if (!this.rail || !this.slides.length) return;
		if (this.scrolling) {
			this.#updateArrows();
			return;
		}
		const edge = this.#railEdge();
		let best = 0;
		let bestDistance = 1e400;
		this.slides.forEach((slide, i) => {
			const distance = Math.abs(this.#edge(slide) - edge);
			if (distance < bestDistance) {
				bestDistance = distance;
				best = i;
			}
		});
		if (this.#atEnd() && !this.#atStart() && this.scrolledByUser) best = Math.max(best, this.#lastReachable());
		this.#setIndex(best);
	}
	#lastReachable() {
		const edge = this.isRtl ? this.rail.getBoundingClientRect().left : this.rail.getBoundingClientRect().right;
		let last = this.index;
		this.slides.forEach((slide, i) => {
			const r = slide.getBoundingClientRect();
			if (this.isRtl ? r.left >= edge - 2 : r.right <= edge + 2) last = i;
		});
		return last;
	}
	#setIndex(index) {
		const previous = this.index;
		this.index = index;
		this.slides.forEach((slide, i) => slide.classList.toggle("is-current", i === index));
		[...this.dots?.children || []].forEach((dot, i) => {
			dot.classList.toggle("is-current", i === index);
			if (i === index) dot.setAttribute("aria-current", "true");
			else dot.removeAttribute("aria-current");
		});
		const thumbs = [...this.thumbs?.children || []];
		thumbs.forEach((thumb, i) => {
			thumb.classList.toggle("is-current", i === index);
			if (i === index) thumb.setAttribute("aria-current", "true");
			else thumb.removeAttribute("aria-current");
		});
		const current = thumbs[index];
		if (current && this.thumbs.scrollWidth > this.thumbs.clientWidth) {
			const t = this.thumbs.getBoundingClientRect();
			const c = current.getBoundingClientRect();
			this.thumbs.scrollBy({
				left: c.left + c.width / 2 - (t.left + t.width / 2),
				behavior: reducedMotion() ? "auto" : "smooth"
			});
		}
		this.#updateArrows();
		if (previous !== index) this.emit("change", index, previous);
	}
	#updateArrows() {
		if (!this.prevButton || !this.rail) return;
		const loop = this.options.loop && this.slides.length > 1;
		const scrollable = this.rail.scrollWidth > this.rail.clientWidth + 2;
		const set = (button, off) => off ? button.setAttribute("aria-disabled", "true") : button.removeAttribute("aria-disabled");
		set(this.prevButton, !loop && (!scrollable || this.#atStart()));
		set(this.nextButton, !loop && (!scrollable || this.#atEnd()));
		this.root.classList.toggle("is-static", !scrollable);
	}
	#attach() {
		const on = (target, type, fn, opts) => {
			target.addEventListener(type, fn, opts);
			this.cleanups.push(() => target.removeEventListener(type, fn, opts));
		};
		on(this.rail, "scroll", () => {
			cancelAnimationFrame(this.frame);
			this.frame = requestAnimationFrame(() => this.#sync());
		}, { passive: true });
		on(this.rail, "scrollend", () => {
			if (this.scrolling) this.#scrollDone();
			else this.#sync();
		});
		const userScroll = () => {
			this.scrolledByUser = true;
			this.scrolling = false;
		};
		on(this.rail, "pointerdown", userScroll, { passive: true });
		on(this.rail, "wheel", userScroll, { passive: true });
		on(this.rail, "touchstart", userScroll, { passive: true });
		on(this.root, "keydown", (event) => {
			if (event.defaultPrevented || event.target.closest?.(TYPING)) return;
			const back = this.isRtl ? "ArrowRight" : "ArrowLeft";
			const forward = this.isRtl ? "ArrowLeft" : "ArrowRight";
			if (event.key === back) this.prev();
			else if (event.key === forward) this.next();
			else return;
			event.preventDefault();
		});
		if (typeof ResizeObserver !== "undefined") {
			const observer = new ResizeObserver(() => this.#updateArrows());
			observer.observe(this.rail);
			this.cleanups.push(() => observer.disconnect());
		}
		if (this.options.mouseDrag) this.#mouseDrag(on);
	}
	/** Drag with the mouse; a drag never counts as a click on a link inside. */
	#mouseDrag(on) {
		let drag = null;
		let suppress = false;
		const view = this.root.ownerDocument.defaultView || window;
		const move = (event) => {
			if (!drag || event.pointerId !== drag.id) return;
			const dx = event.clientX - drag.x;
			if (!drag.moved && Math.abs(dx) < 6) return;
			if (!drag.moved) {
				drag.moved = true;
				this.root.classList.add("is-dragging");
			}
			this.rail.scrollLeft = drag.scroll - dx;
		};
		const stop = () => {
			view.removeEventListener("pointermove", move);
			view.removeEventListener("pointerup", end);
			view.removeEventListener("pointercancel", end);
		};
		const end = (event) => {
			if (!drag || event.pointerId !== drag.id) return;
			stop();
			const { moved, from } = drag;
			const dx = event.clientX - drag.x;
			drag = null;
			if (!moved || !this.rail) return;
			suppress = true;
			setTimeout(() => suppress = false, 0);
			this.root.classList.remove("is-dragging");
			this.#sync();
			const forward = this.isRtl ? dx > 0 : dx < 0;
			let target = this.index;
			if (Math.abs(dx) > 40 && target === from) target += forward ? 1 : -1;
			this.goTo(target);
		};
		this.cleanups.push(stop);
		on(this.rail, "pointerdown", (event) => {
			if (event.pointerType !== "mouse" || event.button !== 0 || event.target.closest?.(TYPING)) return;
			drag = {
				x: event.clientX,
				scroll: this.rail.scrollLeft,
				moved: false,
				id: event.pointerId,
				from: this.index
			};
			view.addEventListener("pointermove", move);
			view.addEventListener("pointerup", end);
			view.addEventListener("pointercancel", end);
		});
		on(this.rail, "click", (event) => {
			if (!suppress) return;
			suppress = false;
			event.preventDefault();
			event.stopPropagation();
		}, true);
		on(this.rail, "dragstart", (event) => {
			if (event.target.closest?.("a, img")) event.preventDefault();
		});
	}
	/** Remove everything the slider added. */
	destroy() {
		if (!this.root) return;
		for (const cleanup of this.cleanups) cleanup();
		this.cleanups = [];
		clearTimeout(this.scrollTimer);
		cancelAnimationFrame(this.frame);
		this.scrolling = false;
		for (const el of this.added) el.remove();
		this.added = [];
		for (const slide of this.slides || []) {
			slide.classList.remove("peekbox-slider__slide", "is-current");
			for (const name of [
				"role",
				"aria-roledescription",
				"aria-label"
			]) slide.removeAttribute(name);
		}
		if (this.createdRail) this.rail.replaceWith(...this.rail.childNodes);
		else if (this.rail.getAttribute("tabindex") === "0") this.rail.removeAttribute("tabindex");
		for (const [name, value] of this.originalAttrs) if (value === null) this.root.removeAttribute(name);
		else this.root.setAttribute(name, value);
		if (!this.hadClass) this.root.classList.remove("peekbox-slider");
		this.root.classList.remove("is-rtl", "is-static", "is-dragging");
		delete this.root.peekboxSlider;
		this.root = null;
		this.rail = null;
		this.emit("destroy");
		this.clear();
	}
};
// src/index.js
var open = (list, options) => new Peekbox(list, options);
Peekbox.bind = (...args) => bind(open, ...args);
Peekbox.unbind = unbind;
Peekbox.isBound = isBound;
Peekbox.Slider = Slider;
Peekbox.sanitizeHtml = sanitizeHtml;
Peekbox.icons = icons;
var src_default = Peekbox;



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

/***/ "./src/blocks/portfolio/Components/Backend/Edit.js":
/*!*********************************************************!*\
  !*** ./src/blocks/portfolio/Components/Backend/Edit.js ***!
  \*********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/block-editor */ "@wordpress/block-editor");
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _wordpress_data__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/data */ "@wordpress/data");
/* harmony import */ var _wordpress_data__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_wordpress_data__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _Settings_Settings__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./Settings/Settings */ "./src/blocks/portfolio/Components/Backend/Settings/Settings.js");
/* harmony import */ var _Common_theme_theme__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../Common/theme/theme */ "./src/blocks/portfolio/Components/Common/theme/theme.js");
/* harmony import */ var _Common_Style__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../Common/Style */ "./src/blocks/portfolio/Components/Common/Style.js");
/* harmony import */ var _shortcode_FrontShortCode__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../../../shortcode/FrontShortCode */ "./src/shortcode/FrontShortCode.js");
/* harmony import */ var _bpl_tools_utils_googleFonts__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../../../../../bpl-tools/utils/googleFonts */ "../bpl-tools/utils/googleFonts.js");










/*
 * Google Fonts load only after an administrator turns them on in Portfolio >
 * Help & Demos > Settings. Both values are printed by PortfolioBlock\Init before this
 * script; the settings URL is empty for anyone who cannot change the setting.
 */
(0,_bpl_tools_utils_googleFonts__WEBPACK_IMPORTED_MODULE_7__.setGoogleFonts)({
  enabled: true === window.pfbGoogleFonts,
  settingsUrl: "string" === typeof window.pfbGoogleFontsUrl ? window.pfbGoogleFontsUrl : ""
});
const Edit = props => {
  const {
    attributes,
    setAttributes,
    clientId,
    device,
    postType,
    postId
  } = props;
  const [activeIndex, setActiveIndex] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(0);
  const [isTitleEdit, setIsTitleEdit] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const id = `block-${clientId}`;
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(react__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Settings_Settings__WEBPACK_IMPORTED_MODULE_3__["default"], {
    clientId: clientId,
    device: device,
    attributes: attributes,
    setAttributes: setAttributes,
    activeIndex: activeIndex,
    setActiveIndex: setActiveIndex,
    setIsTitleEdit: setIsTitleEdit
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    ...(0,_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_1__.useBlockProps)({
      id
    })
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Common_Style__WEBPACK_IMPORTED_MODULE_5__["default"], {
    attributes: attributes,
    id: id,
    device: device,
    isTitleEdit: isTitleEdit
  }), postType == "pfb" && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_shortcode_FrontShortCode__WEBPACK_IMPORTED_MODULE_6__["default"], {
    shortCode: `[pfb id=${postId}]`
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Common_theme_theme__WEBPACK_IMPORTED_MODULE_4__["default"], {
    device: device,
    isEditor: true,
    attributes: attributes,
    id: id,
    isTitleEdit: isTitleEdit,
    activeIndex: activeIndex,
    setActiveIndex: setActiveIndex,
    setIsTitleEdit: setIsTitleEdit
  })));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((0,_wordpress_data__WEBPACK_IMPORTED_MODULE_2__.withSelect)(select => {
  const {
    getDeviceType,
    getCurrentPostId,
    getCurrentPostType
  } = select("core/editor");
  return {
    device: getDeviceType()?.toLowerCase(),
    postType: getCurrentPostType(),
    postId: getCurrentPostId()
  };
})(Edit));

/***/ }),

/***/ "./src/blocks/portfolio/Components/Backend/Settings/General/General.js":
/*!*****************************************************************************!*\
  !*** ./src/blocks/portfolio/Components/Backend/Settings/General/General.js ***!
  \*****************************************************************************/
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
/* harmony import */ var _utils_options__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../../utils/options */ "./src/blocks/portfolio/utils/options.js");
/* harmony import */ var _utils_functions__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../../../utils/functions */ "./src/blocks/portfolio/utils/functions.js");
/* harmony import */ var immer__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! immer */ "./node_modules/immer/dist/immer.mjs");
/* harmony import */ var _utils_placeholder__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../../../utils/placeholder */ "./src/blocks/portfolio/utils/placeholder.js");
/* harmony import */ var _bpl_tools_Components__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../../../../../../../bpl-tools/Components */ "../bpl-tools/Components/Device/Device.js");
/* harmony import */ var _bpl_tools_Components__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../../../../../../../bpl-tools/Components */ "../bpl-tools/Components/HelpPanel/HelpPanel.js");
/* harmony import */ var _bpl_tools_Components__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../../../../../../../bpl-tools/Components */ "../bpl-tools/Components/Label/Label.js");
/* harmony import */ var _bpl_tools_Components__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../../../../../../../bpl-tools/Components */ "../bpl-tools/Components/MediaControl/MediaControl.js");
/* harmony import */ var _bpl_tools_utils_icons__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../../../../../../../bpl-tools/utils/icons */ "../bpl-tools/utils/icons.js");
/* harmony import */ var _bpl_tools_utils_functions__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../../../../../../../bpl-tools/utils/functions */ "../bpl-tools/utils/functions.js");










const General = ({
  attributes,
  setAttributes,
  device,
  activeIndex,
  setActiveIndex
}) => {
  const {
    theme,
    portfolioBlock,
    categories,
    portfolios,
    columns
  } = attributes;
  const {
    linkSettings,
    filter
  } = portfolioBlock;
  const addPortfolio = () => {
    setAttributes({
      portfolios: [...portfolios, {
        image: {
          id: null,
          url: "",
          alt: "",
          title: ""
        },
        title: `Portfolio ${portfolios.length + 1}`,
        link: "#",
        cats: [],
        height: "medium",
        description: ""
      }]
    });
    setActiveIndex(portfolios.length);
  };
  const updatePortfolio = (type, val, otherIndex = null) => {
    const newPortfolios = (0,immer__WEBPACK_IMPORTED_MODULE_5__.produce)(portfolios, draft => {
      if (null !== otherIndex) {
        draft[activeIndex][type][otherIndex] = val;
      } else {
        draft[activeIndex][type] = val;
      }
    });
    setAttributes({
      portfolios: newPortfolios
    });
  };
  const duplicatePortfolio = e => {
    e.preventDefault();
    setAttributes({
      portfolios: [...portfolios.slice(0, activeIndex), {
        ...portfolios[activeIndex]
      }, ...portfolios.slice(activeIndex)]
    });
    setActiveIndex(activeIndex + 1);
  };
  const removePortfolio = e => {
    e.preventDefault();
    setAttributes({
      portfolios: [...portfolios.slice(0, activeIndex), ...portfolios.slice(activeIndex + 1)]
    });
    setActiveIndex(0 === activeIndex ? 0 : activeIndex - 1);
  };
  const {
    image = {},
    title = "",
    link = "",
    cats = [],
    height = ""
  } = portfolios[activeIndex] || {};
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(react__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_bpl_tools_Components__WEBPACK_IMPORTED_MODULE_8__["default"], {
    slug: "portfolio-block",
    docsLink: "https://bblockswp.com/docs/portfolio-block"
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.PanelBody, {
    className: "bPlPanelBody"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.SelectControl, {
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Themes:", "portfolio-block"),
    labelPosition: "left",
    value: theme,
    options: _utils_options__WEBPACK_IMPORTED_MODULE_3__.themeOptions,
    onChange: val => setAttributes((0,_utils_functions__WEBPACK_IMPORTED_MODULE_4__.themeSwitch)(val, attributes)),
    help: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Changing the theme also changes some settings.", "portfolio-block")
  })), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.PanelBody, {
    className: "bPlPanelBody addRemoveItems",
    title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Add or Remove Categories", "portfolio-block"),
    initialOpen: true
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.TextControl, {
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)(`"All Category" Button Label:`, "portfolio-block"),
    value: filter?.allCategoryTxt,
    onChange: v => setAttributes({
      portfolioBlock: (0,_bpl_tools_utils_functions__WEBPACK_IMPORTED_MODULE_12__.updateData)(portfolioBlock, v, "filter", "allCategoryTxt")
    }),
    help: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Leave this field empty to hide the 'All Category' button.", "portfolio-block")
  }), categories.map((category, index) => (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.PanelRow, {
    key: index
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_bpl_tools_Components__WEBPACK_IMPORTED_MODULE_9__["default"], {
    className: ""
  }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.sprintf)(/* translators: %d: Category number. */
  (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Cat %d:", "portfolio-block"), index + 1)), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.TextControl, {
    value: category,
    onChange: val => {
      const newCategories = [...categories];
      newCategories[index] = val;
      setAttributes({
        categories: newCategories
      });
    }
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.Tooltip, {
    text: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Remove this category", "portfolio-block"),
    placement: "top",
    position: "top"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.Button, {
    className: "removeCategory",
    onClick: e => {
      e.preventDefault();
      const removedCategory = categories[index];
      const newCategories = [...categories.slice(0, index), ...categories.slice(index + 1)];

      // Remove the category from portfolio items
      const newPortfolios = portfolios.map(portfolio => ({
        ...portfolio,
        cats: portfolio.cats.filter(cat => cat !== removedCategory)
      }));
      setAttributes({
        categories: newCategories,
        portfolios: newPortfolios
      });
    }
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.Dashicon, {
    icon: "no"
  }))))), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "addItem mt15"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.Button, {
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Add New Category", "portfolio-block"),
    onClick: () => setAttributes({
      categories: [...categories, ""]
    })
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.Dashicon, {
    icon: "plus"
  }), (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Add New Category", "portfolio-block")))), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.PanelBody, {
    className: "bPlPanelBody addRemoveItems editItem",
    title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Add or Remove Portfolio", "portfolio-block"),
    initialOpen: false
  }, null !== activeIndex && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(react__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("h3", {
    className: "bplItemTitle"
  }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.sprintf)(/* translators: %d: Portfolio item number. */
  (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Portfolio No %d:", "portfolio-block"), activeIndex + 1)), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_bpl_tools_Components__WEBPACK_IMPORTED_MODULE_9__["default"], null, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Image:", "portfolio-block")), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_bpl_tools_Components__WEBPACK_IMPORTED_MODULE_10__.InlineDetailMediaUpload
  // The old remote sample image shows as an empty field, so its
  // preview requests nothing from placehold.co (see utils/placeholder.js).
  , {
    value: (0,_utils_placeholder__WEBPACK_IMPORTED_MODULE_6__.isLegacyPlaceholder)(image?.url) ? {
      ...image,
      url: ""
    } : image,
    onChange: val => updatePortfolio("image", val),
    placeholder: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Enter Image URL", "portfolio-block")
  }), theme === "masonryGrid" && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.SelectControl, {
    className: "mt15",
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Image Height:", "portfolio-block"),
    labelPosition: "left",
    value: height,
    options: _utils_options__WEBPACK_IMPORTED_MODULE_3__.heightOptions,
    onChange: val => updatePortfolio("height", val)
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_bpl_tools_Components__WEBPACK_IMPORTED_MODULE_9__["default"], {
    className: "mt15"
  }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Title:", "portfolio-block")), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.TextControl, {
    value: title,
    onChange: val => updatePortfolio("title", val)
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_bpl_tools_Components__WEBPACK_IMPORTED_MODULE_9__["default"], {
    className: "mt15"
  }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Link:", "portfolio-block")), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.TextControl, {
    value: link,
    onChange: val => updatePortfolio("link", val)
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_bpl_tools_Components__WEBPACK_IMPORTED_MODULE_9__["default"], null, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Select Categories:", "portfolio-block")), categories.map(cat => {
    const isInc = cats.includes(cat);
    return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.CheckboxControl, {
      label: cat,
      key: cat,
      checked: isInc,
      onChange: val => {
        updatePortfolio("cats", val ? [...cats, cat] : cats.filter(id => id !== cat));
      }
    });
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.PanelRow, {
    className: "itemAction mt15 mb15"
  }, 1 < portfolios?.length && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.Button, {
    className: "removeItem",
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Remove", "portfolio-block"),
    onClick: removePortfolio
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.Dashicon, {
    icon: "no"
  }), (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Remove", "portfolio-block")), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.Button, {
    className: "duplicateItem",
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Duplicate", "portfolio-block"),
    onClick: duplicatePortfolio
  }, _bpl_tools_utils_icons__WEBPACK_IMPORTED_MODULE_11__.gearIcon, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Duplicate", "portfolio-block")))), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "addItem"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.Button, {
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Add New Portfolio", "portfolio-block"),
    onClick: addPortfolio
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.Dashicon, {
    icon: "plus"
  }), (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Add New Portfolio", "portfolio-block")))), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.PanelBody, {
    className: "bPlPanelBody",
    title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Layout Settings", "portfolio-block"),
    initialOpen: false
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.PanelRow, null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_bpl_tools_Components__WEBPACK_IMPORTED_MODULE_9__["default"], {
    className: "mb5"
  }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Columns:", "portfolio-block")), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_bpl_tools_Components__WEBPACK_IMPORTED_MODULE_7__["default"], null)), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.RangeControl, {
    value: columns[device],
    onChange: val => {
      setAttributes({
        columns: {
          ...columns,
          [device]: val
        }
      });
    },
    min: 1,
    max: 6,
    step: 1,
    beforeIcon: "grid-view"
  })), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.PanelBody, {
    className: "bPlPanelBody",
    title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Link Settings", "portfolio-block"),
    initialOpen: false
  }, theme !== "default" && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.TextControl, {
    labelPosition: "left",
    className: "mt15",
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Text:", "portfolio-block"),
    value: linkSettings?.text,
    onChange: v => setAttributes({
      portfolioBlock: (0,_bpl_tools_utils_functions__WEBPACK_IMPORTED_MODULE_12__.updateData)(portfolioBlock, v, "linkSettings", "text")
    })
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.ToggleControl, {
    className: "mt15",
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Open links in new tab", "portfolio-block"),
    checked: linkSettings?.openInNewTab,
    onChange: v => setAttributes({
      portfolioBlock: (0,_bpl_tools_utils_functions__WEBPACK_IMPORTED_MODULE_12__.updateData)(portfolioBlock, v, "linkSettings", "openInNewTab")
    })
  })));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (General);

/***/ }),

/***/ "./src/blocks/portfolio/Components/Backend/Settings/Settings.js":
/*!**********************************************************************!*\
  !*** ./src/blocks/portfolio/Components/Backend/Settings/Settings.js ***!
  \**********************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/block-editor */ "@wordpress/block-editor");
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/components */ "@wordpress/components");
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _utils_options__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../utils/options */ "./src/blocks/portfolio/utils/options.js");
/* harmony import */ var _General_General__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./General/General */ "./src/blocks/portfolio/Components/Backend/Settings/General/General.js");
/* harmony import */ var _Style_Style__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./Style/Style */ "./src/blocks/portfolio/Components/Backend/Settings/Style/Style.js");
/* harmony import */ var _utils_BlockPreveiw_BlockPreview__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../../utils/BlockPreveiw/BlockPreview */ "./src/blocks/portfolio/utils/BlockPreveiw/BlockPreview.js");
/* harmony import */ var _utils_functions__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../../utils/functions */ "./src/blocks/portfolio/utils/functions.js");
/* harmony import */ var _bpl_tools_utils_functions__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../../../../../../bpl-tools/utils/functions */ "../bpl-tools/utils/functions.js");









const Settings = ({
  attributes,
  setAttributes,
  activeIndex,
  setActiveIndex,
  setIsTitleEdit,
  device,
  clientId
}) => {
  const {
    theme
  } = attributes;
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(react__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_1__.InspectorControls, null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.TabPanel, {
    className: "bPlTabPanel",
    activeClass: "activeTab",
    tabs: _utils_options__WEBPACK_IMPORTED_MODULE_3__.generalStyleTabs,
    onSelect: () => (0,_bpl_tools_utils_functions__WEBPACK_IMPORTED_MODULE_8__.tabController)()
  }, tab => (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(react__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, "general" === tab.name && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_General_General__WEBPACK_IMPORTED_MODULE_4__["default"], {
    attributes,
    setAttributes,
    device,
    activeIndex,
    setActiveIndex,
    setIsTitleEdit,
    clientId
  }), "style" === tab.name && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Style_Style__WEBPACK_IMPORTED_MODULE_5__["default"], {
    attributes,
    setAttributes,
    device,
    activeIndex,
    setActiveIndex,
    setIsTitleEdit,
    clientId
  })))), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_1__.BlockControls, null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_utils_BlockPreveiw_BlockPreview__WEBPACK_IMPORTED_MODULE_6__["default"], {
    options: _utils_options__WEBPACK_IMPORTED_MODULE_3__.previewOptions,
    value: theme,
    onChange: val => {
      setAttributes((0,_utils_functions__WEBPACK_IMPORTED_MODULE_7__.themeSwitch)(val, attributes));
    }
  })));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (Settings);

/***/ }),

/***/ "./src/blocks/portfolio/Components/Backend/Settings/Style/Style.js":
/*!*************************************************************************!*\
  !*** ./src/blocks/portfolio/Components/Backend/Settings/Style/Style.js ***!
  \*************************************************************************/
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
/* harmony import */ var _bpl_tools_Components__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../../../../../../bpl-tools/Components */ "../bpl-tools/Components/Background/Background.js");
/* harmony import */ var _bpl_tools_Components__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../../../../../../../bpl-tools/Components */ "../bpl-tools/Components/BoxControl/BoxControl.js");
/* harmony import */ var _bpl_tools_Components__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../../../../../../../bpl-tools/Components */ "../bpl-tools/Components/ColorControl/ColorControl.js");
/* harmony import */ var _bpl_tools_Components__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../../../../../../../bpl-tools/Components */ "../bpl-tools/Components/ColorsControl/ColorsControl.js");
/* harmony import */ var _bpl_tools_Components__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../../../../../../../bpl-tools/Components */ "../bpl-tools/Components/Device/Device.js");
/* harmony import */ var _bpl_tools_Components__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../../../../../../../bpl-tools/Components */ "../bpl-tools/Components/Label/Label.js");
/* harmony import */ var _bpl_tools_Components_Deprecated__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../../../../../../../bpl-tools/Components/Deprecated */ "../bpl-tools/Components/Deprecated/BorderControl/BorderControl.js");
/* harmony import */ var _bpl_tools_Components_Deprecated__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../../../../../../../bpl-tools/Components/Deprecated */ "../bpl-tools/Components/Deprecated/SpaceControl/SpaceControl.js");
/* harmony import */ var _bpl_tools_utils_options__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../../../../../../../bpl-tools/utils/options */ "../bpl-tools/utils/options.js");
/* harmony import */ var _utils_options__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../../../utils/options */ "./src/blocks/portfolio/utils/options.js");
/* harmony import */ var _bpl_tools_utils_functions__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../../../../../../../bpl-tools/utils/functions */ "../bpl-tools/utils/functions.js");








const Style = ({
  attributes,
  setAttributes,
  device,
  setIsTitleEdit
}) => {
  const {
    background,
    padding,
    border,
    filterBtnColors,
    filterBtnHoverColors,
    itemHeight,
    isLink,
    titleStyle,
    titleBG,
    titleColor,
    theme,
    portfolioStyles
  } = attributes;
  const {
    filter,
    item,
    content
  } = portfolioStyles;
  const {
    categoryText,
    linkText = {},
    icon = {}
  } = content;
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(react__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.PanelBody, {
    initialOpen: true,
    className: "bPlPanelBody",
    title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Portfolio", "portfolio-block")
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_bpl_tools_Components__WEBPACK_IMPORTED_MODULE_3__["default"], {
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Background:", "portfolio-block"),
    value: background,
    onChange: val => setAttributes({
      background: val
    })
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_bpl_tools_Components_Deprecated__WEBPACK_IMPORTED_MODULE_10__["default"], {
    className: "mt15",
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Padding:", "portfolio-block"),
    value: padding,
    onChange: val => setAttributes({
      padding: val
    })
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_bpl_tools_Components_Deprecated__WEBPACK_IMPORTED_MODULE_9__["default"], {
    className: "mt15",
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Border:", "portfolio-block"),
    value: border,
    onChange: val => setAttributes({
      border: val
    })
  })), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.PanelBody, {
    className: "bPlPanelBody",
    title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Filter/Categories", "portfolio-block"),
    initialOpen: false
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.PanelRow, null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_bpl_tools_Components__WEBPACK_IMPORTED_MODULE_8__["default"], {
    className: "m0"
  }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Padding:", "portfolio-block")), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_bpl_tools_Components__WEBPACK_IMPORTED_MODULE_7__["default"], {
    className: "mb0"
  })), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_bpl_tools_Components__WEBPACK_IMPORTED_MODULE_4__["default"], {
    values: filter?.padding?.[device],
    onChange: v => setAttributes({
      portfolioStyles: (0,_bpl_tools_utils_functions__WEBPACK_IMPORTED_MODULE_13__.updateData)(portfolioStyles, v, "filter", "padding", device)
    })
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.PanelRow, {
    className: "mt10"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_bpl_tools_Components__WEBPACK_IMPORTED_MODULE_8__["default"], {
    className: "m0"
  }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Margin:", "portfolio-block")), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_bpl_tools_Components__WEBPACK_IMPORTED_MODULE_7__["default"], null)), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_bpl_tools_Components__WEBPACK_IMPORTED_MODULE_4__["default"], {
    values: filter?.margin?.[device],
    onChange: v => setAttributes({
      portfolioStyles: (0,_bpl_tools_utils_functions__WEBPACK_IMPORTED_MODULE_13__.updateData)(portfolioStyles, v, "filter", "margin", device)
    })
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_bpl_tools_Components__WEBPACK_IMPORTED_MODULE_6__["default"], {
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Button Colors", "portfolio-block"),
    value: filterBtnColors,
    onChange: val => setAttributes({
      filterBtnColors: val
    })
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_bpl_tools_Components__WEBPACK_IMPORTED_MODULE_6__["default"], {
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Button Hover/Active Colors", "portfolio-block"),
    value: filterBtnHoverColors,
    onChange: val => setAttributes({
      filterBtnHoverColors: val
    })
  })), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.PanelBody, {
    className: "bPlPanelBody",
    title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Item", "portfolio-block"),
    initialOpen: false
  }, theme === "cardHover" && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_bpl_tools_Components__WEBPACK_IMPORTED_MODULE_3__["default"], {
    isImage: false,
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Background:", "portfolio-block"),
    value: item?.background,
    onChange: v => setAttributes({
      portfolioStyles: (0,_bpl_tools_utils_functions__WEBPACK_IMPORTED_MODULE_13__.updateData)(portfolioStyles, v, "item", "background")
    })
  }), theme !== "masonryGrid" && theme !== "cardHover" && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(react__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.__experimentalUnitControl, {
    className: "mt15",
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Height:", "portfolio-block"),
    labelPosition: "left",
    value: itemHeight,
    onChange: val => setAttributes({
      itemHeight: val
    }),
    units: [(0,_bpl_tools_utils_options__WEBPACK_IMPORTED_MODULE_11__.pxUnit)(), (0,_bpl_tools_utils_options__WEBPACK_IMPORTED_MODULE_11__.perUnit)(), (0,_bpl_tools_utils_options__WEBPACK_IMPORTED_MODULE_11__.emUnit)(), (0,_bpl_tools_utils_options__WEBPACK_IMPORTED_MODULE_11__.remUnit)()]
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.ToggleControl, {
    className: "mt15",
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Enable Link in preview", "portfolio-block"),
    checked: isLink,
    onChange: val => setAttributes({
      isLink: val
    })
  }))), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.PanelBody, {
    className: "bPlPanelBody",
    title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Title", "portfolio-block"),
    initialOpen: false,
    onToggle: e => setIsTitleEdit(e)
  }, theme !== "masonryGrid" && theme !== "cardHover" && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(react__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.PanelRow, null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_bpl_tools_Components__WEBPACK_IMPORTED_MODULE_8__["default"], {
    className: ""
  }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Title Styles:", "portfolio-block")), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.SelectControl, {
    value: titleStyle,
    onChange: val => setAttributes({
      titleStyle: val,
      titleBG: "overlayTop" === val ? {
        type: "gradient",
        gradient: "linear-gradient(0deg, #0000 30%, #000000d9)"
      } : "overlayBottom" === val ? {
        type: "gradient",
        gradient: "linear-gradient(180deg, #0000 30%, #000000d9)"
      } : {
        type: "solid",
        color: "#0006"
      }
    }),
    options: _utils_options__WEBPACK_IMPORTED_MODULE_12__.titleStyles
  })), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_bpl_tools_Components__WEBPACK_IMPORTED_MODULE_3__["default"], {
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Background Overlay:", "portfolio-block"),
    value: titleBG,
    onChange: val => setAttributes({
      titleBG: val
    }),
    isImage: false
  })), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_bpl_tools_Components__WEBPACK_IMPORTED_MODULE_5__.ColorControl, {
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Color:", "portfolio-block"),
    value: titleColor,
    onChange: val => setAttributes({
      titleColor: val
    })
  })), (theme === "masonryGrid" || theme === "cardHover") && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(react__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.PanelBody, {
    className: "bPlPanelBody",
    title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Category Text", "portfolio-block"),
    initialOpen: false,
    onToggle: e => setIsTitleEdit(e)
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_bpl_tools_Components__WEBPACK_IMPORTED_MODULE_5__.ColorControl, {
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Color:", "portfolio-block"),
    value: categoryText.color,
    onChange: v => setAttributes({
      portfolioStyles: (0,_bpl_tools_utils_functions__WEBPACK_IMPORTED_MODULE_13__.updateData)(portfolioStyles, v, "content", "categoryText", "color")
    })
  })), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.PanelBody, {
    className: "bPlPanelBody",
    title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Link", "portfolio-block"),
    initialOpen: false,
    onToggle: e => setIsTitleEdit(e)
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_bpl_tools_Components__WEBPACK_IMPORTED_MODULE_5__.ColorControl, {
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Color:", "portfolio-block"),
    value: linkText.color,
    onChange: v => setAttributes({
      portfolioStyles: (0,_bpl_tools_utils_functions__WEBPACK_IMPORTED_MODULE_13__.updateData)(portfolioStyles, v, "content", "linkText", "color")
    })
  })), theme === "cardHover" && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.PanelBody, {
    className: "bPlPanelBody",
    title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Icon", "portfolio-block"),
    initialOpen: false
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_bpl_tools_Components__WEBPACK_IMPORTED_MODULE_6__["default"], {
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Colors:", "portfolio-block"),
    value: icon.colors,
    onChange: v => setAttributes({
      portfolioStyles: (0,_bpl_tools_utils_functions__WEBPACK_IMPORTED_MODULE_13__.updateData)(portfolioStyles, v, "content", "icon", "colors")
    })
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_bpl_tools_Components__WEBPACK_IMPORTED_MODULE_6__["default"], {
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Hover Colors:", "portfolio-block"),
    value: icon.hoverColors,
    onChange: v => setAttributes({
      portfolioStyles: (0,_bpl_tools_utils_functions__WEBPACK_IMPORTED_MODULE_13__.updateData)(portfolioStyles, v, "content", "icon", "hoverColors")
    })
  }))));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (Style);

/***/ }),

/***/ "./src/blocks/portfolio/Components/Common/Filter.js":
/*!**********************************************************!*\
  !*** ./src/blocks/portfolio/Components/Common/Filter.js ***!
  \**********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _utils_camelCase__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../utils/camelCase */ "./src/blocks/portfolio/utils/camelCase.js");


const Filter = ({
  id,
  allCategoryTxt,
  categories = [],
  filterKey,
  setFilterKey
}) => {
  const handleChange = e => {
    setFilterKey(e.target.value);
  };
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    id: id,
    className: "filter"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("select", {
    value: filterKey,
    onChange: handleChange,
    className: "filter-select"
  }, allCategoryTxt && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("option", {
    value: "*"
  }, allCategoryTxt), categories.map(cat => {
    const key = (0,_utils_camelCase__WEBPACK_IMPORTED_MODULE_1__["default"])(cat);
    return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("option", {
      key: key,
      value: key
    }, cat);
  })), allCategoryTxt && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("button", {
    className: filterKey === "*" ? "current" : "",
    onClick: () => setFilterKey("*")
  }, allCategoryTxt), categories.map(cat => {
    const key = (0,_utils_camelCase__WEBPACK_IMPORTED_MODULE_1__["default"])(cat);
    return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("button", {
      key: key,
      className: filterKey === key ? "current" : "",
      onClick: () => setFilterKey(key)
    }, cat);
  }));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (Filter);

/***/ }),

/***/ "./src/blocks/portfolio/Components/Common/Style.js":
/*!*********************************************************!*\
  !*** ./src/blocks/portfolio/Components/Common/Style.js ***!
  \*********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _bpl_tools_utils_data__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../../../../bpl-tools/utils/data */ "../bpl-tools/utils/data.js");
/* harmony import */ var _bpl_tools_utils_getCSS__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../../../../bpl-tools/utils/getCSS */ "../bpl-tools/utils/getCSS.js");
/* harmony import */ var _bpl_tools_utils_common__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../../../../bpl-tools/utils/common */ "../bpl-tools/utils/common.js");





/*
 * Block attributes are saved in post content, so anyone who can edit a post
 * (Contributors and Authors included) controls them. Every value printed
 * straight into the <style> below goes through css(): a valid value comes out
 * unchanged, while braces, semicolons, angle brackets, comments, url() and
 * @import are removed, so a value cannot close the rule and add CSS of its own.
 * The bpl-tools helpers (getBoxCSS, getColorsCSS, …) already clean their input.
 */
const css = value => (0,_bpl_tools_utils_common__WEBPACK_IMPORTED_MODULE_3__.sanitizeCSSValue)(value);
const Style = ({
  attributes = {},
  id: rawId,
  isTitleEdit
}) => {
  // The id is read from the page, where anyone who can write a post could type
  // the block's wrapper by hand. Escaped, it can only ever match that one id:
  // it cannot close a rule and add CSS of its own. Normal ids do not change.
  const id = CSS.escape(rawId);
  const {
    columns: rawColumns = {},
    columnGap: rawColumnGap,
    rowGap: rawRowGap,
    background,
    padding,
    border,
    filterBtnTypo,
    filterBtnColors,
    filterBtnHoverColors,
    isLink,
    itemHeight: rawItemHeight,
    titleBG,
    titleTypo,
    titleColor: rawTitleColor,
    portfolioStyles,
    theme
  } = attributes;
  const {
    filter: rawFilter,
    item: rawItem,
    content
  } = portfolioStyles;
  const {
    categoryText: rawCategoryText,
    linkText: rawLinkText,
    icon: rawIcon = {}
  } = content;

  // The raw values, cleaned once (see css() above).
  const columns = {
    desktop: css(rawColumns?.desktop),
    tablet: css(rawColumns?.tablet),
    mobile: css(rawColumns?.mobile)
  };
  const columnGap = css(rawColumnGap);
  const rowGap = css(rawRowGap);
  const itemHeight = css(rawItemHeight);
  const titleColor = css(rawTitleColor);
  const filter = {
    ...rawFilter,
    position: css(rawFilter?.position),
    btnRadius: css(rawFilter?.btnRadius),
    gap: {
      desktop: css(rawFilter?.gap?.desktop),
      tablet: css(rawFilter?.gap?.tablet),
      mobile: css(rawFilter?.gap?.mobile)
    }
  };
  const item = {
    ...rawItem,
    borderRadius: css(rawItem?.borderRadius)
  };
  const categoryText = {
    ...rawCategoryText,
    color: css(rawCategoryText?.color)
  };
  const linkText = {
    ...rawLinkText,
    color: css(rawLinkText?.color)
  };
  const icon = {
    ...rawIcon,
    radius: css(rawIcon?.radius)
  };

  // A chosen font's @import, only while Google Fonts are turned on in
  // Portfolio > Help & Demos > Settings (bpl-tools returns '' while they are
  // off). @import is only honoured at the top of a stylesheet, so it goes first.
  const googleFontLinks = [filterBtnTypo, titleTypo, rawCategoryText?.typo, rawLinkText?.typo].map(typo => (0,_bpl_tools_utils_getCSS__WEBPACK_IMPORTED_MODULE_2__.getTypoCSS)("", typo)?.googleFontLink || "").filter((link, index, links) => link && links.indexOf(link) === index).join(" ");

  // A theme this build does not ship renders as Default (see theme.js).
  const isDefault = theme !== "masonryGrid" && theme !== "cardHover";
  const portfolioSl = `#${id} .pfbPortfolio`;
  const filterSl = `${portfolioSl} .filter`;
  const galleryItemSl = `${portfolioSl}  .galleryItem`;
  const fancyCapBodySl = `.pfbFancyBox-${id} .peekbox-caption`;
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("style", {
    dangerouslySetInnerHTML: {
      __html: `
      ${googleFontLinks}
      ${(0,_bpl_tools_utils_getCSS__WEBPACK_IMPORTED_MODULE_2__.getTypoCSS)(`${filterSl} button`, filterBtnTypo)?.styles}
      ${(0,_bpl_tools_utils_getCSS__WEBPACK_IMPORTED_MODULE_2__.getTypoCSS)(`${galleryItemSl} figcaption p`, titleTypo)?.styles}
      ${(0,_bpl_tools_utils_getCSS__WEBPACK_IMPORTED_MODULE_2__.getTypoCSS)(`${galleryItemSl} .pfbcontent .title`, titleTypo)?.styles}
      ${(0,_bpl_tools_utils_getCSS__WEBPACK_IMPORTED_MODULE_2__.getTypoCSS)(`${galleryItemSl} .pfbcontent .category`, categoryText?.typo)?.styles}
      ${(0,_bpl_tools_utils_getCSS__WEBPACK_IMPORTED_MODULE_2__.getTypoCSS)(`${galleryItemSl}  .button`, linkText?.typo)?.styles}

      ${portfolioSl}{
        ${(0,_bpl_tools_utils_getCSS__WEBPACK_IMPORTED_MODULE_2__.getBackgroundCSS)(background)}
        padding: ${(0,_bpl_tools_utils_getCSS__WEBPACK_IMPORTED_MODULE_2__.getSpaceCSS)(padding)};
        ${(0,_bpl_tools_utils_getCSS__WEBPACK_IMPORTED_MODULE_2__.getBorderCSS)(border)};
      }

      ${filterSl} {
        text-align: ${filter?.position};
        justify-content: ${filter?.position};
        gap: ${filter?.gap?.desktop};
        padding:${(0,_bpl_tools_utils_getCSS__WEBPACK_IMPORTED_MODULE_2__.getBoxCSS)(filter?.padding?.desktop)};
        margin:${(0,_bpl_tools_utils_getCSS__WEBPACK_IMPORTED_MODULE_2__.getBoxCSS)(filter?.margin?.desktop)};

        ${(0,_bpl_tools_utils_getCSS__WEBPACK_IMPORTED_MODULE_2__.getBorderBoxCSS)(filter.borders)}
      }


      ${_bpl_tools_utils_data__WEBPACK_IMPORTED_MODULE_1__.tabBreakpoint} {
        ${filterSl}{
          gap: ${filter?.gap?.tablet};

          padding:${(0,_bpl_tools_utils_getCSS__WEBPACK_IMPORTED_MODULE_2__.getBoxCSS)(filter?.padding?.tablet)};
          margin:${(0,_bpl_tools_utils_getCSS__WEBPACK_IMPORTED_MODULE_2__.getBoxCSS)(filter?.margin?.tablet)};
        }

      }

      ${_bpl_tools_utils_data__WEBPACK_IMPORTED_MODULE_1__.mobileBreakpoint} {
        ${filterSl} {
          gap: ${filter?.gap?.mobile};
          padding:${(0,_bpl_tools_utils_getCSS__WEBPACK_IMPORTED_MODULE_2__.getBoxCSS)(filter?.padding?.mobile)};
          padding:${(0,_bpl_tools_utils_getCSS__WEBPACK_IMPORTED_MODULE_2__.getBoxCSS)(filter?.padding?.mobile)};
          margin:${(0,_bpl_tools_utils_getCSS__WEBPACK_IMPORTED_MODULE_2__.getBoxCSS)(filter?.margin?.mobile)};
        }
      }




      ${filterSl} select{
        ${filter?.type?.desktop === "dropdown" ? `display:block` : `display:none`};
      }

      ${_bpl_tools_utils_data__WEBPACK_IMPORTED_MODULE_1__.tabBreakpoint} {
        ${filterSl} select{
          ${filter?.type?.tablet === "dropdown" ? `display:block` : `display:none`};
        }
      }

      ${_bpl_tools_utils_data__WEBPACK_IMPORTED_MODULE_1__.mobileBreakpoint} {
        ${filterSl} select{
          ${filter?.type?.mobile === "dropdown" ? `display:block` : `display:none`};
        }
      }

      ${filterSl} button{
        ${(0,_bpl_tools_utils_getCSS__WEBPACK_IMPORTED_MODULE_2__.getColorsCSS)(filterBtnColors)}
        border-radius: ${filter?.btnRadius};
        padding:${(0,_bpl_tools_utils_getCSS__WEBPACK_IMPORTED_MODULE_2__.getBoxCSS)(filter?.btnPadding?.desktop)};

        ${filter?.type?.desktop !== "dropdown" ? `display:block` : `display:none`};
      }

${_bpl_tools_utils_data__WEBPACK_IMPORTED_MODULE_1__.tabBreakpoint} {
        ${filterSl} button{
          padding:${(0,_bpl_tools_utils_getCSS__WEBPACK_IMPORTED_MODULE_2__.getBoxCSS)(filter?.btnPadding?.tablet)};

          ${filter?.type?.tablet !== "dropdown" ? `display:block` : `display:none`};
        }
      }

      ${_bpl_tools_utils_data__WEBPACK_IMPORTED_MODULE_1__.mobileBreakpoint} {
        ${filterSl} button{
          padding:${(0,_bpl_tools_utils_getCSS__WEBPACK_IMPORTED_MODULE_2__.getBoxCSS)(filter?.btnPadding?.mobile)};
          ${filter?.type?.mobile !== "dropdown" ? `display:block` : `display:none`};
        }
      }


      ${filterSl} button:hover,
      ${filterSl} button.current{
        ${(0,_bpl_tools_utils_getCSS__WEBPACK_IMPORTED_MODULE_2__.getColorsCSS)(filterBtnHoverColors)}
      }

      ${portfolioSl} .pfbColumnSizer {
        grid-column-gap: ${columnGap}px;
      }

      ${portfolioSl} .galleryItem{
        ${isDefault ? `height: ${itemHeight};` : ""};

        border-radius: ${item?.borderRadius};
        margin-bottom: ${rowGap}px;
        ${(0,_bpl_tools_utils_getCSS__WEBPACK_IMPORTED_MODULE_2__.getBackgroundCSS)(item?.background)}

        ${theme === "cardHover" ? `box-shadow:${(0,_bpl_tools_utils_getCSS__WEBPACK_IMPORTED_MODULE_2__.getMultiShadowCSS)(item?.shadow)}` : ""};
      }

      ${portfolioSl} .galleryItem:hover {
        ${theme === "cardHover" ? `box-shadow:${(0,_bpl_tools_utils_getCSS__WEBPACK_IMPORTED_MODULE_2__.getMultiShadowCSS)(item?.boxShadow)}` : ""};
      }

      ${galleryItemSl} figcaption{
        ${(0,_bpl_tools_utils_getCSS__WEBPACK_IMPORTED_MODULE_2__.getBackgroundCSS)(titleBG)};
        ${isTitleEdit ? "opacity: 1;" : ""};
      }

      ${galleryItemSl} figcaption p{
        color: ${titleColor};
      }

      ${fancyCapBodySl} a {
        display: ${isLink ? "inline-flex" : "none"};
        width: 18px;
        height: 18px;
        background-repeat: no-repeat;
        background-position: center;
        background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='20px' height='20px' viewBox='0 0 24 24' fill='%23ffffff'%3E%3Cpath d='M10 6v2H5v11h11v-5h2v6a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h6zm11-3v8h-2V6.413l-7.793 7.794-1.414-1.414L17.585 5H13V3h8z' /%3E%3C/svg%3E");
      }

      ${fancyCapBodySl} a:hover {
        background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='20px' height='20px' viewBox='0 0 24 24' fill='%23a78bff'%3E%3Cpath d='M10 6v2H5v11h11v-5h2v6a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h6zm11-3v8h-2V6.413l-7.793 7.794-1.414-1.414L17.585 5H13V3h8z' /%3E%3C/svg%3E");
      }

      ${galleryItemSl} .pfbcontent .title{
        color: ${titleColor};
      }

      ${galleryItemSl} .pfbcontent .category{
        color: ${categoryText.color};
      }

      ${galleryItemSl} .button .button-icon {
        ${(0,_bpl_tools_utils_getCSS__WEBPACK_IMPORTED_MODULE_2__.getBorderBoxCSS)(icon?.border)};
        border-radius: ${icon?.radius};
        ${(0,_bpl_tools_utils_getCSS__WEBPACK_IMPORTED_MODULE_2__.getColorsCSS)(icon?.colors)};
      }

      ${galleryItemSl} .button:hover .button-icon {
        ${(0,_bpl_tools_utils_getCSS__WEBPACK_IMPORTED_MODULE_2__.getColorsCSS)(icon?.hoverColors)};
      }

      ${galleryItemSl}  .button{
        

        color: ${linkText?.color};
      }

      #${id} .masonry-grid .gallery{
        column-count: ${columns.desktop};
        column-gap: ${columnGap}px;
      }

      #${id} .masonry-grid .gallery .galleryItem{
        margin-bottom: ${rowGap}px;
      }

      ${_bpl_tools_utils_data__WEBPACK_IMPORTED_MODULE_1__.tabBreakpoint} {
        #${id} .masonry-grid .gallery{
          column-count: ${columns.tablet};
        }
      }

      ${_bpl_tools_utils_data__WEBPACK_IMPORTED_MODULE_1__.mobileBreakpoint} {
        #${id} .masonry-grid .gallery{
          column-count: ${columns.mobile};
        }
      }

      #${id} .card-hover .gallery {
        display: grid;
        grid-template-columns: repeat(${columns.desktop}, 1fr);
        column-gap: ${columnGap}px;
        row-gap: ${rowGap}px;
      }

      ${_bpl_tools_utils_data__WEBPACK_IMPORTED_MODULE_1__.tabBreakpoint} {
        #${id} .card-hover .gallery{
          grid-template-columns: repeat(${columns.tablet}, 1fr);
        }
      }

      ${_bpl_tools_utils_data__WEBPACK_IMPORTED_MODULE_1__.mobileBreakpoint} {
        #${id} .card-hover .gallery{
          grid-template-columns: repeat(${columns.mobile}, 1fr);
        }
      }

      `.replace(/\s+/g, " ")
    }
  });
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (Style);

/***/ }),

/***/ "./src/blocks/portfolio/Components/Common/theme/CardHover.js":
/*!*******************************************************************!*\
  !*** ./src/blocks/portfolio/Components/Common/theme/CardHover.js ***!
  \*******************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ CardHover)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _utils_security__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../../../utils/security */ "./src/utils/security.js");
/* harmony import */ var _utils_camelCase__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../utils/camelCase */ "./src/blocks/portfolio/utils/camelCase.js");
/* harmony import */ var _Filter__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../Filter */ "./src/blocks/portfolio/Components/Common/Filter.js");
/* harmony import */ var _utils_placeholder__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../../utils/placeholder */ "./src/blocks/portfolio/utils/placeholder.js");
/* harmony import */ var _utils_icons__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../../utils/icons */ "./src/blocks/portfolio/utils/icons.js");







function CardHover({
  attributes,
  isEditor,
  activeIndex,
  setActiveIndex,
  id
}) {
  const {
    portfolios = [],
    categories = [],
    portfolioBlock
  } = attributes;
  const {
    linkSettings,
    filter
  } = portfolioBlock;
  const [filterKey, setFilterKey] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)("*");
  const galleryRef = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    const items = galleryRef.current ? galleryRef.current.querySelectorAll(".galleryItem") : document.querySelectorAll(`#gallery-${CSS.escape(id)} .galleryItem`);
    items.forEach(item => {
      if (filterKey === "*") {
        item.style.display = "";
      } else if (item.classList.contains(filterKey)) {
        item.style.display = "";
      } else {
        item.style.display = "none";
      }
    });
  }, [filterKey, id]);
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "card-hover pfbPortfolio"
  }, (categories?.length > 0 || filter?.allCategoryTxt) && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Filter__WEBPACK_IMPORTED_MODULE_3__["default"], {
    allCategoryTxt: filter?.allCategoryTxt,
    id: `filter-${id}`,
    categories: categories,
    filterKey: filterKey,
    setFilterKey: setFilterKey
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    ref: galleryRef,
    id: `gallery-${id}`,
    className: "gallery"
  }, portfolios.map((item, index) => {
    const {
      image,
      title,
      link,
      cats = []
    } = item;
    const itemClasses = ["galleryItem", cats.map(c => (0,_utils_camelCase__WEBPACK_IMPORTED_MODULE_2__["default"])(c)).join(" "), isEditor && index === activeIndex ? "bPlNowEditing" : ""].filter(Boolean).join(" ");
    return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
      key: index,
      onClick: () => setActiveIndex?.(index),
      className: itemClasses
    }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
      className: "card-image"
    }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("img", {
      src: (0,_utils_placeholder__WEBPACK_IMPORTED_MODULE_4__.imageUrl)(image),
      alt: title,
      loading: "lazy",
      className: "image"
    }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
      className: "card-overlay"
    })), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
      className: "pfbcontent"
    }, cats.length > 0 && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", {
      className: "card-category category"
    }, cats.join(", ")), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("h3", {
      className: "card-title title"
    }, title), link && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("a", {
      href: (0,_utils_security__WEBPACK_IMPORTED_MODULE_1__.safeUrl)(link),
      target: linkSettings?.openInNewTab ? "_blank" : "",
      rel: "noopener noreferrer",
      className: "button"
    }, linkSettings?.text || "Explore", (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
      className: "button-icon"
    }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_utils_icons__WEBPACK_IMPORTED_MODULE_5__.ArrowUpRightIcon, null)))));
  })));
}

/***/ }),

/***/ "./src/blocks/portfolio/Components/Common/theme/MasonryGrid.js":
/*!*********************************************************************!*\
  !*** ./src/blocks/portfolio/Components/Common/theme/MasonryGrid.js ***!
  \*********************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ MasonryGrid)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _utils_security__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../../../utils/security */ "./src/utils/security.js");
/* harmony import */ var _utils_camelCase__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../utils/camelCase */ "./src/blocks/portfolio/utils/camelCase.js");
/* harmony import */ var _Filter__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../Filter */ "./src/blocks/portfolio/Components/Common/Filter.js");
/* harmony import */ var _utils_placeholder__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../../utils/placeholder */ "./src/blocks/portfolio/utils/placeholder.js");
/* harmony import */ var _utils_icons__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../../utils/icons */ "./src/blocks/portfolio/utils/icons.js");







function MasonryGrid({
  attributes,
  isEditor,
  activeIndex,
  setActiveIndex,
  id
}) {
  const {
    portfolios = [],
    categories = [],
    portfolioBlock
  } = attributes;
  const {
    linkSettings,
    filter
  } = portfolioBlock;
  const [filterKey, setFilterKey] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)("*");
  const galleryRef = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    const items = galleryRef.current ? galleryRef.current.querySelectorAll(".galleryItem") : document.querySelectorAll(`#gallery-${CSS.escape(id)} .galleryItem`);
    items.forEach(item => {
      if (filterKey === "*") {
        item.style.display = "";
      } else if (item.classList.contains(filterKey)) {
        item.style.display = "";
      } else {
        item.style.display = "none";
      }
    });
  }, [filterKey, id]);
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "masonry-grid pfbPortfolio"
  }, (categories?.length > 0 || filter?.allCategoryTxt) && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Filter__WEBPACK_IMPORTED_MODULE_3__["default"], {
    allCategoryTxt: filter?.allCategoryTxt,
    id: `filter-${id}`,
    categories: categories,
    filterKey: filterKey,
    setFilterKey: setFilterKey
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    ref: galleryRef,
    id: `gallery-${id}`,
    className: "gallery"
  }, portfolios.map((item, index) => {
    const {
      image,
      title,
      link,
      cats = []
    } = item;
    const itemClasses = ["galleryItem", cats.map(c => (0,_utils_camelCase__WEBPACK_IMPORTED_MODULE_2__["default"])(c)).join(" "), isEditor && index === activeIndex ? "bPlNowEditing" : ""].filter(Boolean).join(" ");
    return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
      key: index,
      onClick: () => setActiveIndex?.(index),
      className: itemClasses
    }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("figure", {
      className: "galleryFigure"
    }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
      className: `image-wrapper ${item.height || "medium"}`
    }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("img", {
      src: (0,_utils_placeholder__WEBPACK_IMPORTED_MODULE_4__.imageUrl)(image),
      alt: title,
      loading: "lazy",
      className: "image"
    }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
      className: "overlay"
    }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("figcaption", {
      className: "pfbcontent"
    }, cats.length > 0 && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", {
      className: "category"
    }, cats.join(", ")), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("h3", {
      className: "title"
    }, title), link && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("a", {
      href: (0,_utils_security__WEBPACK_IMPORTED_MODULE_1__.safeUrl)(link),
      target: linkSettings?.openInNewTab ? "_blank" : "",
      rel: "noopener noreferrer",
      className: "button"
    }, linkSettings?.text || "View Project", (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_utils_icons__WEBPACK_IMPORTED_MODULE_5__.ExternalLinkIcon, null))))));
  })));
}

/***/ }),

/***/ "./src/blocks/portfolio/Components/Common/theme/Portfolio.js":
/*!*******************************************************************!*\
  !*** ./src/blocks/portfolio/Components/Common/theme/Portfolio.js ***!
  \*******************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _utils_camelCase__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../utils/camelCase */ "./src/blocks/portfolio/utils/camelCase.js");
/* harmony import */ var peekbox__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! peekbox */ "./node_modules/peekbox/dist/peekbox.js");
/* harmony import */ var _Filter__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../Filter */ "./src/blocks/portfolio/Components/Common/Filter.js");
/* harmony import */ var _utils_placeholder__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../../utils/placeholder */ "./src/blocks/portfolio/utils/placeholder.js");
/* harmony import */ var _utils_security__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../../../../utils/security */ "./src/utils/security.js");








// The lightbox writes its caption with innerHTML, so every part is escaped.
const captionHtml = (title, link, newTab) => (0,_utils_security__WEBPACK_IMPORTED_MODULE_5__.sanitizeHtml)(`${(0,_utils_security__WEBPACK_IMPORTED_MODULE_5__.escapeHtml)(title)} <a target="${newTab ? "_blank" : ""}" href="${(0,_utils_security__WEBPACK_IMPORTED_MODULE_5__.escapeHtml)((0,_utils_security__WEBPACK_IMPORTED_MODULE_5__.safeUrl)(link))}"></a>`);

// Peekbox centres the image in the space above the caption, so a small image
// leaves its caption far below it. The earlier lightbox kept the caption right
// under the image: measure the empty space below the image and let style.scss
// lift the caption by that much. Measured again when the image or its area
// changes size (window resize, full screen, thumbnails on or off).
const keepCaptionUnderImage = (viewer, {
  el,
  area,
  media,
  zoom
}) => {
  const image = media?.querySelector(".peekbox-image");
  if (!zoom || !image) {
    return;
  }
  const update = () => {
    // Unlike getBoundingClientRect(), these ignore zooming and panning.
    const height = zoom.sideways ? image.offsetWidth : image.offsetHeight;
    const space = Math.max(0, (area.clientHeight - height) / 2);
    el.style.setProperty("--pfb-caption-lift", `${space}px`);
  };
  update();
  if (typeof ResizeObserver !== "undefined") {
    const observer = new ResizeObserver(update);
    observer.observe(image);
    observer.observe(area);
    viewer.once("destroy", () => observer.disconnect());
  }
};
const Portfolio = ({
  attributes,
  id,
  isEditor,
  activeIndex,
  setActiveIndex
}) => {
  const {
    categories,
    portfolios,
    columns,
    columnGap,
    rowGap,
    itemHeight,
    itemHoverEffect,
    titleStyle,
    border,
    portfolioBlock
  } = attributes;
  const {
    linkSettings,
    filter
  } = portfolioBlock;
  const [itemWidth, setItemWidth] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)("");
  const pfbColumn = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null);
  const galleryRef = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null);
  const [filterKey, setFilterKey] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)("*");
  const isotope = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)();

  // Lightbox (Peekbox, MIT). Same layout as the earlier lightbox: counter on
  // the left; zoom, slideshow, full screen, thumbnails and close on the right;
  // a thumbnail strip; click on the image zooms. The pfbFancyBox classes stay,
  // so the caption styles (Style.js) and any custom CSS keep matching.
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    if (!isEditor) {
      const unbind = peekbox__WEBPACK_IMPORTED_MODULE_2__["default"].bind(`[data-peekbox='pfbGallery-${CSS.escape(id)}']`, {
        className: `pfbFancyBox pfbFancyBox-${id}`,
        toolbar: {
          start: ["counter"],
          center: [],
          end: ["zoom", "slideshow", "fullscreen", "thumbnails", "close"]
        },
        thumbnails: {
          style: "strip",
          open: true,
          minItems: 2
        },
        imageClick: "zoom",
        // Items are images only: never turn a link into a YouTube, Vimeo or map embed.
        frameHosts: [],
        defaultType: "image",
        on: {
          load: keepCaptionUnderImage
        }
      });
      return () => {
        unbind();
      };
    }
  }, [id]);

  // Measure column width
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    const updateWidth = () => {
      if (pfbColumn.current) {
        const width = pfbColumn.current.clientWidth;
        if (width > 0) {
          setItemWidth(width);
        }
      }
    };
    updateWidth();
    let observer;
    if (pfbColumn.current && typeof ResizeObserver !== "undefined") {
      observer = new ResizeObserver(() => {
        updateWidth();
      });
      observer.observe(pfbColumn.current);
    } else {
      window.addEventListener("resize", updateWidth);
    }
    return () => {
      if (observer) {
        observer.disconnect();
      } else {
        window.removeEventListener("resize", updateWidth);
      }
    };
  }, [columns, columnGap, border]);

  // Whether an item belongs to the chosen category. Compared directly, not with
  // a CSS selector: a key such as "3DDesign" is not a valid class selector, and
  // the error it threw removed the whole portfolio from the page.
  const matchesFilter = itemEl => {
    if (filterKey === "*") {
      return true;
    }
    const index = Array.from(itemEl.parentNode?.children || []).indexOf(itemEl);
    return !!portfolios?.[index]?.cats?.some(cat => (0,_utils_camelCase__WEBPACK_IMPORTED_MODULE_1__["default"])(cat) === filterKey);
  };

  // Isotope init
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    const galleryEl = galleryRef.current;
    if (!galleryEl || !itemWidth) {
      return;
    }
    const isoOptions = {
      itemSelector: ".galleryItem",
      masonry: {
        fitWidth: true,
        columnWidth: itemWidth,
        gutter: columnGap
      },
      stagger: 30,
      transitionDuration: "0.5s",
      // Call the filter function with the item element, with or without jQuery.
      isJQueryFiltering: false
    };

    // Isotope starts again when the column width changes (window resize, phone
    // rotation): keep the category the visitor chose.
    if (filterKey !== "*") {
      isoOptions.filter = matchesFilter;
    }

    // Block themes render the editor inside an iframe. Isotope must come from
    // the same window as the gallery element, otherwise its
    // `instanceof HTMLElement` check fails and no items get laid out.
    const ownerWindow = galleryEl.ownerDocument?.defaultView || window;
    const IsotopeClass = ownerWindow.Isotope || (ownerWindow === window ? window.Isotope || (typeof Isotope !== "undefined" ? Isotope : null) : null);
    if (IsotopeClass) {
      try {
        isotope.current = new IsotopeClass(galleryEl, isoOptions);
        if (isotope.current && isotope.current.options) {
          galleryEl.classList.remove("isotopeNotInit");
        }
      } catch (error) {
        // eslint-disable-next-line no-console
        console.log("Isotope init error:", error);
      }
    }
    return () => {
      try {
        if (isotope.current && typeof isotope.current.destroy === "function") {
          isotope.current.destroy();
          isotope.current = null;
        }
      } catch (error) {
        // eslint-disable-next-line no-console
        console.log("Isotope cleanup error:", error);
      }
    };
  }, [portfolios?.length, columns, columnGap, rowGap, itemWidth, itemHeight]);

  // Filtering logic
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    if (isotope.current && isotope.current.options && typeof isotope.current.arrange === "function") {
      isotope.current.arrange({
        filter: filterKey === "*" ? "*" : matchesFilter
      });
      return;
    }

    // Fallback when Isotope is unavailable: show/hide items directly
    galleryRef.current?.querySelectorAll(".galleryItem").forEach(itemEl => {
      itemEl.style.display = matchesFilter(itemEl) ? "" : "none";
    });
  }, [filterKey, portfolios?.length]);

  // Escaped, so an id typed by hand cannot add CSS (see Style.js).
  const portfolioSl = `#${CSS.escape(id)} .pfbPortfolio`;
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(react__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("style", {
    dangerouslySetInnerHTML: {
      __html: `
            ${portfolioSl} .gallery .galleryItem {
              width: ${itemWidth}px;
            }
           
          `.replace(/\s+/g, " ")
    }
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "pfbPortfolio"
  }, (categories?.length > 0 || filter?.allCategoryTxt) && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Filter__WEBPACK_IMPORTED_MODULE_3__["default"], {
    allCategoryTxt: filter?.allCategoryTxt,
    id: `filter-${id}`,
    categories: categories,
    filterKey: filterKey,
    setFilterKey: setFilterKey
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: `pfbColumnSizer columns-${columns.desktop} columns-tablet-${columns.tablet} columns-mobile-${columns.mobile}`
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "pfbColumn",
    ref: pfbColumn
  })), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    ref: galleryRef,
    id: `gallery-${id}`,
    className: "gallery isotopeNotInit"
  }, portfolios?.map((item, index) => {
    const {
      image,
      title,
      link,
      cats
    } = item;
    const itemClasses = `galleryItem ${cats?.map(cat => (0,_utils_camelCase__WEBPACK_IMPORTED_MODULE_1__["default"])(cat)).join(" ")} ${isEditor && index === activeIndex ? "bPlNowEditing" : ""}`;
    if (isEditor) {
      return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
        key: index,
        onClick: () => setActiveIndex?.(index),
        className: itemClasses
      }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("figure", {
        className: `galleryFigure ${itemHoverEffect}`
      }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("img", {
        loading: "lazy",
        src: (0,_utils_placeholder__WEBPACK_IMPORTED_MODULE_4__.imageUrl)(image),
        alt: image?.alt || image?.title
      }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("figcaption", {
        className: titleStyle
      }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("p", null, title))));
    }
    return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("a", {
      key: index,
      className: itemClasses,
      "data-peekbox": `pfbGallery-${id}`,
      href: (0,_utils_security__WEBPACK_IMPORTED_MODULE_5__.safeMediaUrl)((0,_utils_placeholder__WEBPACK_IMPORTED_MODULE_4__.imageUrl)(image)),
      "data-caption": captionHtml(title, link, linkSettings?.openInNewTab)
    }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("figure", {
      className: `galleryFigure ${itemHoverEffect}`
    }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("img", {
      loading: "lazy",
      src: (0,_utils_placeholder__WEBPACK_IMPORTED_MODULE_4__.imageUrl)(image),
      alt: image?.alt || image?.title
    }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("figcaption", {
      className: titleStyle
    }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("p", null, title))));
  }))));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (Portfolio);

/***/ }),

/***/ "./src/blocks/portfolio/Components/Common/theme/theme.js":
/*!***************************************************************!*\
  !*** ./src/blocks/portfolio/Components/Common/theme/theme.js ***!
  \***************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _CardHover__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./CardHover */ "./src/blocks/portfolio/Components/Common/theme/CardHover.js");
/* harmony import */ var _MasonryGrid__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./MasonryGrid */ "./src/blocks/portfolio/Components/Common/theme/MasonryGrid.js");
/* harmony import */ var _Portfolio__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./Portfolio */ "./src/blocks/portfolio/Components/Common/theme/Portfolio.js");





// Any other saved theme value (one this build does not ship) renders as the
// Default theme.
const Theme = ({
  device,
  isEditor,
  attributes,
  id,
  isTitleEdit,
  activeIndex,
  setActiveIndex
}) => {
  const {
    theme
  } = attributes;
  const props = {
    device,
    isEditor,
    attributes,
    id,
    isTitleEdit,
    activeIndex,
    setActiveIndex
  };
  switch (theme) {
    case "masonryGrid":
      return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_MasonryGrid__WEBPACK_IMPORTED_MODULE_2__["default"], {
        ...props
      });
    case "cardHover":
      return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_CardHover__WEBPACK_IMPORTED_MODULE_1__["default"], {
        ...props
      });
    default:
      return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_Portfolio__WEBPACK_IMPORTED_MODULE_3__["default"], {
        ...props
      });
  }
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (Theme);

/***/ }),

/***/ "./src/blocks/portfolio/block.json":
/*!*****************************************!*\
  !*** ./src/blocks/portfolio/block.json ***!
  \*****************************************/
/***/ ((module) => {

module.exports = /*#__PURE__*/JSON.parse('{"apiVersion":3,"name":"pfb/portfolio","title":"Portfolio","version":"2.3.1","description":"Display interactive portfolio / project on the web.","category":"portfolio","keywords":["portfolio","projects show","showcase"],"textdomain":"portfolio-block","attributes":{"align":{"type":"string","default":""},"categories":{"type":"array","default":["Web Design","App Design","WordPress"]},"portfolios":{"type":"array","default":[{"image":{"id":null,"url":"","alt":"","title":""},"title":"E-Commerce Platform","link":"#","cats":["Web Design"],"height":"tall","description":"Crafted with attention to detail, this project showcases modern design principles and exceptional user experience."},{"image":{"id":null,"url":"","alt":"","title":""},"title":"Brand Identity","link":"#","cats":["WordPress"],"height":"short","description":"Crafted with attention to detail, this project showcases modern design principles and exceptional user experience."},{"image":{"id":null,"url":"","alt":"","title":""},"title":"Mobile App UI","link":"#","cats":["App Design"],"height":"medium","description":"Crafted with attention to detail, this project showcases modern design principles and exceptional user experience."},{"image":{"id":null,"url":"","alt":"","title":""},"title":"Restaurant Website","link":"#","cats":["Web Design"],"height":"short","description":"Crafted with attention to detail, this project showcases modern design principles and exceptional user experience."},{"image":{"id":null,"url":"","alt":"","title":""},"title":"Fashion Blog","link":"#","cats":["WordPress"],"height":"tall","description":"Crafted with attention to detail, this project showcases modern design principles and exceptional user experience."},{"image":{"id":null,"url":"","alt":"","title":""},"title":"Portfolio Site","link":"#","cats":["Web Design"],"height":"medium","description":"Crafted with attention to detail, this project showcases modern design principles and exceptional user experience."}]},"columns":{"type":"object","default":{"desktop":3,"tablet":2,"mobile":1}},"columnGap":{"type":"number","default":10},"rowGap":{"type":"number","default":10},"background":{"type":"object","default":{"color":""}},"padding":{"type":"object","default":{"vertical":"10px","horizontal":"10px"}},"border":{"type":"object","default":{"radius":"5px"}},"filterBtnTypo":{"type":"object","default":{"fontSize":{"desktop":14,"tablet":14,"mobile":14}}},"filterBtnColors":{"type":"object","default":{"color":"#fff","bg":"#4527a4"}},"filterBtnHoverColors":{"type":"object","default":{"color":"#fff","bg":"#8344c5"}},"itemHeight":{"type":"string","default":"200px"},"itemHoverEffect":{"type":"string","default":"zoomIn"},"isLink":{"type":"boolean","default":true},"clickBehavior":{"type":"string","default":"open_lightbox_single"},"titleStyle":{"type":"string","default":"overlayCenter"},"titleBG":{"type":"object","default":{"color":"#0006"}},"titleTypo":{"type":"object","default":{"fontSize":{"desktop":22,"tablet":20,"mobile":18}}},"titleColor":{"type":"string","default":"#fff"},"theme":{"type":"string","default":"default"},"portfolioBlock":{"type":"object","default":{"filter":{"allCategoryTxt":"All Category"},"linkSettings":{"openInNewTab":true,"text":"View Project"},"viewAllBtnSettings":{"isShow":true,"openInNewTab":true,"text":"View All Project","link":"#"},"sliderSettings":{"infiniteLoop":true,"autoPlay":true,"autoPlayDelay":3000,"autoPlayPauseOnHover":true}}},"portfolioStyles":{"type":"object","default":{"filter":{"type":{"desktop":"button","tablet":"button","mobile":"dropdown"},"position":"center","gap":{"desktop":"12px","tablet":"12px","mobile":"6px"},"padding":{"desktop":{"top":"20px","bottom":"20px","left":"20px","right":"20px"},"tablet":{"top":"20px","bottom":"20px","left":"20px","right":"20px"},"mobile":{"top":"10px","bottom":"10px","left":"5px","right":"5px"}},"borders":{"bottom":{"color":"#e3e3e3","style":"solid","width":"1px"}},"margin":{"desktop":{"top":"0px","bottom":"20px","left":"0px","right":"0px"},"tablet":{"top":"0px","bottom":"20px","left":"0px","right":"0px"},"mobile":{"top":"0px","bottom":"10px","left":"0px","right":"0px"}},"btnRadius":"50px","btnPadding":{"desktop":{"top":"10px","bottom":"10px","left":"20px","right":"20px"},"tablet":{"top":"10px","bottom":"10px","left":"20px","right":"20px"},"mobile":{"top":"5px","bottom":"5px","left":"10px","right":"10px"}}},"itemWrapper":{"background":{"color":"#fff"},"border":{"radius":"0px"}},"item":{"background":{"color":"#fff"},"borderRadius":"0px","borders":{"bottom":{"color":"#e5e7eb","style":"solid","width":"1px"}},"shadow":[{"blur":"6px","color":"#0000001a","hOffset":"0px","isInset":false,"spreed":"","vOffset":"4px"}],"hoveShadow":[{"blur":"20px","color":"#00000026","hOffset":"0px","isInset":false,"spreed":"","vOffset":"10px"}]},"content":{"number":{"typo":{"fontSize":{"desktop":"","tablet":"","mobile":""}},"color":"","hoverColor":"#111827"},"categoryText":{"typo":{"fontSize":{"desktop":"","tablet":"","mobile":""}},"color":"","colors":{"color":"","bg":""}},"description":{"typo":{"fontSize":{"desktop":"","tablet":"","mobile":""}},"color":""},"linkText":{"typo":{"fontSize":{"desktop":"","tablet":"","mobile":""}},"color":"","colors":{"color":"","bg":""},"hoverColors":{"color":"","bg":""}},"icon":{"border":{"color":"#111827","style":"solid","width":"2px"},"radius":"50%","colors":{"color":"#111827","bg":""},"hoverColors":{"color":"#fff","bg":"#111827"}},"underlineBg":{"color":"#111827"}},"viewAllBtn":{"typo":{"fontSize":{"desktop":"","tablet":"","mobile":""}},"colors":{"color":"#fff","bg":"#111827"},"hoverColors":{"color":"#fff","bg":"#1f2937"}},"badge":{"colors":{"color":"#111","bg":"#ffffffe6"},"typo":{"fontSize":{"desktop":"1.25rem","tablet":"","mobile":""},"fontWeight":800},"radius":"50%"}}}},"supports":{"align":["wide","full"],"html":false},"example":{"attributes":{"preview":true,"link":"https://www.youtube.com/watch?v=UMlZbV0dYjw"}},"editorScript":["file:./index.js","portfolio-block-isotope"],"editorStyle":"file:./index.css","style":"file:./view.css","render":"file:./render.php","viewScript":["file:./view.js","portfolio-block-isotope"]}');

/***/ }),

/***/ "./src/blocks/portfolio/editor.scss":
/*!******************************************!*\
  !*** ./src/blocks/portfolio/editor.scss ***!
  \******************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ }),

/***/ "./src/blocks/portfolio/utils/BlockPreveiw/BlockPreview.js":
/*!*****************************************************************!*\
  !*** ./src/blocks/portfolio/utils/BlockPreveiw/BlockPreview.js ***!
  \*****************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/components */ "@wordpress/components");
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _style_scss__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./style.scss */ "./src/blocks/portfolio/utils/BlockPreveiw/style.scss");




const BlockPreview = ({
  options,
  value,
  onChange
}) => {
  const [activeIndex, setActiveIndex] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  const handleButtonClick = blockValue => {
    onChange(blockValue);
    // setActiveIndex(idx);
    handleBlockReplace(blockValue);
  };
  const handleMouseInteraction = (idx, isEnter) => {
    setActiveIndex(isEnter ? idx : null);
  };
  const handleBlockReplace = blockContent => {
    onChange(blockContent);
  };
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bPlBlockPreviewWrapper"
  }, options?.map((theme, idx) => (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    key: idx
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__.Button, {
    className: `bPl-previewBtn ${value === theme.value ? "bPl-activeBtn" : ""}`,
    onClick: () => handleButtonClick(theme.value)
    // onMouseEnter={() => handleMouseInteraction(idx, true)}
    // onMouseLeave={() => handleMouseInteraction(idx, false)}
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", {
    className: "bplOpacity75"
  }, theme.label))), activeIndex === idx && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_1__.Popover, {
    style: {
      cursor: "pointer"
    },
    onClick: () => handleButtonClick(theme.value)
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    onMouseEnter: () => handleMouseInteraction(idx, true),
    onMouseLeave: () => handleMouseInteraction(idx, false),
    style: {
      height: theme.height,
      width: theme.width
    }
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("img", {
    src: theme.img,
    style: {
      minHeight: "100%",
      width: "100%",
      objectFit: "contain"
    }
  }))))));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (BlockPreview);

/***/ }),

/***/ "./src/blocks/portfolio/utils/BlockPreveiw/style.scss":
/*!************************************************************!*\
  !*** ./src/blocks/portfolio/utils/BlockPreveiw/style.scss ***!
  \************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ }),

/***/ "./src/blocks/portfolio/utils/camelCase.js":
/*!*************************************************!*\
  !*** ./src/blocks/portfolio/utils/camelCase.js ***!
  \*************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
const INFINITY = 1 / 0;
const symbolTag = '[object Symbol]';
const reAsciiWord = /[^\x20-\x2f\x3a-\x40\x5b-\x60\x7b-\x7f]+/g;
const reLatin = /[\xc0-\xd6\xd8-\xf6\xf8-\xff\u0100-\u017f]/g;
const rsAstralRange = '\\ud800-\\udfff',
  rsComboMarksRange = '\\u0300-\\u036f\\ufe20-\\ufe23',
  rsComboSymbolsRange = '\\u20d0-\\u20f0',
  rsDingbatRange = '\\u2700-\\u27bf',
  rsLowerRange = 'a-z\\xdf-\\xf6\\xf8-\\xff',
  rsMathOpRange = '\\xac\\xb1\\xd7\\xf7',
  rsNonCharRange = '\\x00-\\x2f\\x3a-\\x40\\x5b-\\x60\\x7b-\\xbf',
  rsPunctuationRange = '\\u2000-\\u206f',
  rsSpaceRange = ' \\t\\x0b\\f\\xa0\\ufeff\\n\\r\\u2028\\u2029\\u1680\\u180e\\u2000\\u2001\\u2002\\u2003\\u2004\\u2005\\u2006\\u2007\\u2008\\u2009\\u200a\\u202f\\u205f\\u3000',
  rsUpperRange = 'A-Z\\xc0-\\xd6\\xd8-\\xde',
  rsVarRange = '\\ufe0e\\ufe0f',
  rsBreakRange = rsMathOpRange + rsNonCharRange + rsPunctuationRange + rsSpaceRange;
let rsApos = "['\u2019]",
  rsAstral = '[' + rsAstralRange + ']',
  rsBreak = '[' + rsBreakRange + ']',
  rsCombo = '[' + rsComboMarksRange + rsComboSymbolsRange + ']',
  rsDigits = '\\d+',
  rsDingbat = '[' + rsDingbatRange + ']',
  rsLower = '[' + rsLowerRange + ']',
  rsMisc = '[^' + rsAstralRange + rsBreakRange + rsDigits + rsDingbatRange + rsLowerRange + rsUpperRange + ']',
  rsFitz = '\\ud83c[\\udffb-\\udfff]',
  rsModifier = '(?:' + rsCombo + '|' + rsFitz + ')',
  rsNonAstral = '[^' + rsAstralRange + ']',
  rsRegional = '(?:\\ud83c[\\udde6-\\uddff]){2}',
  rsSurrPair = '[\\ud800-\\udbff][\\udc00-\\udfff]',
  rsUpper = '[' + rsUpperRange + ']',
  rsZWJ = '\\u200d';
const rsLowerMisc = '(?:' + rsLower + '|' + rsMisc + ')',
  rsUpperMisc = '(?:' + rsUpper + '|' + rsMisc + ')',
  rsOptLowerContr = '(?:' + rsApos + '(?:d|ll|m|re|s|t|ve))?',
  rsOptUpperContr = '(?:' + rsApos + '(?:D|LL|M|RE|S|T|VE))?',
  reOptMod = rsModifier + '?',
  rsOptVar = '[' + rsVarRange + ']?',
  rsOptJoin = '(?:' + rsZWJ + '(?:' + [rsNonAstral, rsRegional, rsSurrPair].join('|') + ')' + rsOptVar + reOptMod + ')*',
  rsSeq = rsOptVar + reOptMod + rsOptJoin,
  rsEmoji = '(?:' + [rsDingbat, rsRegional, rsSurrPair].join('|') + ')' + rsSeq,
  rsSymbol = '(?:' + [rsNonAstral + rsCombo + '?', rsCombo, rsRegional, rsSurrPair, rsAstral].join('|') + ')';
const reApos = RegExp(rsApos, 'g');
const reComboMark = RegExp(rsCombo, 'g');
const reUnicode = RegExp(rsFitz + '(?=' + rsFitz + ')|' + rsSymbol + rsSeq, 'g');
const reUnicodeWord = RegExp([rsUpper + '?' + rsLower + '+' + rsOptLowerContr + '(?=' + [rsBreak, rsUpper, '$'].join('|') + ')', rsUpperMisc + '+' + rsOptUpperContr + '(?=' + [rsBreak, rsUpper + rsLowerMisc, '$'].join('|') + ')', rsUpper + '?' + rsLowerMisc + '+' + rsOptLowerContr, rsUpper + '+' + rsOptUpperContr, rsDigits, rsEmoji].join('|'), 'g');

// eslint-disable-next-line no-misleading-character-class
const reHasUnicode = RegExp(`[${rsZWJ}${rsAstralRange}${rsComboMarksRange}${rsComboSymbolsRange}${rsVarRange}]`);
// const reHasUnicode = RegExp('[' + rsZWJ + rsAstralRange + rsComboMarksRange + rsComboSymbolsRange + rsVarRange + ']');

const reHasUnicodeWord = /[a-z][A-Z]|[A-Z]{2,}[a-z]|[0-9][a-zA-Z]|[a-zA-Z][0-9]|[^a-zA-Z0-9 ]/;
const deburredLetters = {
  '\xc0': 'A',
  '\xc1': 'A',
  '\xc2': 'A',
  '\xc3': 'A',
  '\xc4': 'A',
  '\xc5': 'A',
  '\xe0': 'a',
  '\xe1': 'a',
  '\xe2': 'a',
  '\xe3': 'a',
  '\xe4': 'a',
  '\xe5': 'a',
  '\xc7': 'C',
  '\xe7': 'c',
  '\xd0': 'D',
  '\xf0': 'd',
  '\xc8': 'E',
  '\xc9': 'E',
  '\xca': 'E',
  '\xcb': 'E',
  '\xe8': 'e',
  '\xe9': 'e',
  '\xea': 'e',
  '\xeb': 'e',
  '\xcc': 'I',
  '\xcd': 'I',
  '\xce': 'I',
  '\xcf': 'I',
  '\xec': 'i',
  '\xed': 'i',
  '\xee': 'i',
  '\xef': 'i',
  '\xd1': 'N',
  '\xf1': 'n',
  '\xd2': 'O',
  '\xd3': 'O',
  '\xd4': 'O',
  '\xd5': 'O',
  '\xd6': 'O',
  '\xd8': 'O',
  '\xf2': 'o',
  '\xf3': 'o',
  '\xf4': 'o',
  '\xf5': 'o',
  '\xf6': 'o',
  '\xf8': 'o',
  '\xd9': 'U',
  '\xda': 'U',
  '\xdb': 'U',
  '\xdc': 'U',
  '\xf9': 'u',
  '\xfa': 'u',
  '\xfb': 'u',
  '\xfc': 'u',
  '\xdd': 'Y',
  '\xfd': 'y',
  '\xff': 'y',
  '\xc6': 'Ae',
  '\xe6': 'ae',
  '\xde': 'Th',
  '\xfe': 'th',
  '\xdf': 'ss',
  '\u0100': 'A',
  '\u0102': 'A',
  '\u0104': 'A',
  '\u0101': 'a',
  '\u0103': 'a',
  '\u0105': 'a',
  '\u0106': 'C',
  '\u0108': 'C',
  '\u010a': 'C',
  '\u010c': 'C',
  '\u0107': 'c',
  '\u0109': 'c',
  '\u010b': 'c',
  '\u010d': 'c',
  '\u010e': 'D',
  '\u0110': 'D',
  '\u010f': 'd',
  '\u0111': 'd',
  '\u0112': 'E',
  '\u0114': 'E',
  '\u0116': 'E',
  '\u0118': 'E',
  '\u011a': 'E',
  '\u0113': 'e',
  '\u0115': 'e',
  '\u0117': 'e',
  '\u0119': 'e',
  '\u011b': 'e',
  '\u011c': 'G',
  '\u011e': 'G',
  '\u0120': 'G',
  '\u0122': 'G',
  '\u011d': 'g',
  '\u011f': 'g',
  '\u0121': 'g',
  '\u0123': 'g',
  '\u0124': 'H',
  '\u0126': 'H',
  '\u0125': 'h',
  '\u0127': 'h',
  '\u0128': 'I',
  '\u012a': 'I',
  '\u012c': 'I',
  '\u012e': 'I',
  '\u0130': 'I',
  '\u0129': 'i',
  '\u012b': 'i',
  '\u012d': 'i',
  '\u012f': 'i',
  '\u0131': 'i',
  '\u0134': 'J',
  '\u0135': 'j',
  '\u0136': 'K',
  '\u0137': 'k',
  '\u0138': 'k',
  '\u0139': 'L',
  '\u013b': 'L',
  '\u013d': 'L',
  '\u013f': 'L',
  '\u0141': 'L',
  '\u013a': 'l',
  '\u013c': 'l',
  '\u013e': 'l',
  '\u0140': 'l',
  '\u0142': 'l',
  '\u0143': 'N',
  '\u0145': 'N',
  '\u0147': 'N',
  '\u014a': 'N',
  '\u0144': 'n',
  '\u0146': 'n',
  '\u0148': 'n',
  '\u014b': 'n',
  '\u014c': 'O',
  '\u014e': 'O',
  '\u0150': 'O',
  '\u014d': 'o',
  '\u014f': 'o',
  '\u0151': 'o',
  '\u0154': 'R',
  '\u0156': 'R',
  '\u0158': 'R',
  '\u0155': 'r',
  '\u0157': 'r',
  '\u0159': 'r',
  '\u015a': 'S',
  '\u015c': 'S',
  '\u015e': 'S',
  '\u0160': 'S',
  '\u015b': 's',
  '\u015d': 's',
  '\u015f': 's',
  '\u0161': 's',
  '\u0162': 'T',
  '\u0164': 'T',
  '\u0166': 'T',
  '\u0163': 't',
  '\u0165': 't',
  '\u0167': 't',
  '\u0168': 'U',
  '\u016a': 'U',
  '\u016c': 'U',
  '\u016e': 'U',
  '\u0170': 'U',
  '\u0172': 'U',
  '\u0169': 'u',
  '\u016b': 'u',
  '\u016d': 'u',
  '\u016f': 'u',
  '\u0171': 'u',
  '\u0173': 'u',
  '\u0174': 'W',
  '\u0175': 'w',
  '\u0176': 'Y',
  '\u0177': 'y',
  '\u0178': 'Y',
  '\u0179': 'Z',
  '\u017b': 'Z',
  '\u017d': 'Z',
  '\u017a': 'z',
  '\u017c': 'z',
  '\u017e': 'z',
  '\u0132': 'IJ',
  '\u0133': 'ij',
  '\u0152': 'Oe',
  '\u0153': 'oe',
  '\u0149': "'n",
  '\u017f': 'ss'
};
const freeGlobal = typeof __webpack_require__.g == 'object' && __webpack_require__.g && __webpack_require__.g.Object === Object && __webpack_require__.g;
const freeSelf = typeof self == 'object' && self && self.Object === Object && self;
const root = freeGlobal || freeSelf || Function('return this')();
function arrayReduce(array, iteratee, accumulator, initAccum) {
  let index = -1,
    length = array ? array.length : 0;
  if (initAccum && length) {
    accumulator = array[++index];
  }
  while (++index < length) {
    accumulator = iteratee(accumulator, array[index], index, array);
  }
  return accumulator;
}
function asciiToArray(string) {
  return string.split('');
}
function asciiWords(string) {
  return string.match(reAsciiWord) || [];
}
function basePropertyOf(object) {
  return function (key) {
    return object == null ? undefined : object[key];
  };
}
const deburrLetter = basePropertyOf(deburredLetters);
function hasUnicode(string) {
  return reHasUnicode.test(string);
}
function hasUnicodeWord(string) {
  return reHasUnicodeWord.test(string);
}
function stringToArray(string) {
  return hasUnicode(string) ? unicodeToArray(string) : asciiToArray(string);
}
function unicodeToArray(string) {
  return string.match(reUnicode) || [];
}
function unicodeWords(string) {
  return string.match(reUnicodeWord) || [];
}
const objectProto = Object.prototype;
const objectToString = objectProto.toString;
const Symbol = root.Symbol;
const symbolProto = Symbol ? Symbol.prototype : undefined,
  symbolToString = symbolProto ? symbolProto.toString : undefined;
function baseSlice(array, start, end) {
  let index = -1,
    length = array.length;
  if (start < 0) {
    start = -start > length ? 0 : length + start;
  }
  end = end > length ? length : end;
  if (end < 0) {
    end += length;
  }
  length = start > end ? 0 : end - start >>> 0;
  start >>>= 0;
  const result = Array(length);
  while (++index < length) {
    result[index] = array[index + start];
  }
  return result;
}
function baseToString(value) {
  if (typeof value == 'string') {
    return value;
  }
  if (isSymbol(value)) {
    return symbolToString ? symbolToString.call(value) : '';
  }
  const result = value + '';
  return result == '0' && 1 / value == -INFINITY ? '-0' : result;
}
function castSlice(array, start, end) {
  const length = array.length;
  end = end === undefined ? length : end;
  return !start && end >= length ? array : baseSlice(array, start, end);
}
function createCaseFirst(methodName) {
  return function (string) {
    string = toString(string);
    const strSymbols = hasUnicode(string) ? stringToArray(string) : undefined;
    const chr = strSymbols ? strSymbols[0] : string.charAt(0);
    const trailing = strSymbols ? castSlice(strSymbols, 1).join('') : string.slice(1);
    return chr[methodName]() + trailing;
  };
}
function createCompounder(callback) {
  return function (string) {
    return arrayReduce(words(deburr(string).replace(reApos, '')), callback, '');
  };
}
function isObjectLike(value) {
  return !!value && typeof value == 'object';
}
function isSymbol(value) {
  return typeof value == 'symbol' || isObjectLike(value) && objectToString.call(value) == symbolTag;
}
function toString(value) {
  return value == null ? '' : baseToString(value);
}
function capitalize(string) {
  return upperFirst(toString(string).toLowerCase());
}
function deburr(string) {
  string = toString(string);
  return string && string.replace(reLatin, deburrLetter).replace(reComboMark, '');
}
const upperFirst = createCaseFirst('toUpperCase');
function words(string, pattern, guard) {
  string = toString(string);
  pattern = guard ? undefined : pattern;
  if (pattern === undefined) {
    return hasUnicodeWord(string) ? unicodeWords(string) : asciiWords(string);
  }
  return string.match(pattern) || [];
}
const camelCase = createCompounder(function (result, word, index) {
  word = word.toLowerCase();
  return result + (index ? capitalize(word) : word);
});
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (camelCase);

/***/ }),

/***/ "./src/blocks/portfolio/utils/functions.js":
/*!*************************************************!*\
  !*** ./src/blocks/portfolio/utils/functions.js ***!
  \*************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   themeSwitch: () => (/* binding */ themeSwitch)
/* harmony export */ });
/* harmony import */ var immer__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! immer */ "./node_modules/immer/dist/immer.mjs");

const themeSwitch = (theme = "", attributes) => (0,immer__WEBPACK_IMPORTED_MODULE_0__.produce)(attributes, draft => {
  draft["theme"] = theme;
  switch (theme) {
    case "masonryGrid":
      draft["align"] = "wide";
      draft["columns"] = {
        desktop: 3,
        tablet: 2,
        mobile: 1
      };
      draft["columnGap"] = 24;
      draft["rowGap"] = 24;
      draft["background"] = {
        color: ""
      };
      draft["padding"] = {
        vertical: "10px",
        horizontal: "10px"
      };
      draft["border"] = {
        radius: "5px"
      };
      draft["itemHeight"] = "";
      draft["itemHoverEffect"] = "zoomIn";
      draft["isLink"] = true;
      draft["titleStyle"] = "overlayCenter";
      draft["titleBG"] = {
        color: "#0006"
      };
      draft["titleTypo"] = {
        fontSize: {
          desktop: "1.5rem",
          tablet: "",
          mobile: ""
        },
        fontWeight: 700
      };
      draft["titleColor"] = "#fff";
      draft["portfolioBlock"]["linkSettings"] = {
        openInNewTab: true,
        text: "View Project"
      };
      draft["portfolioStyles"]["item"] = {
        background: {
          color: ""
        },
        borderRadius: "1rem"
      };
      draft["portfolioStyles"]["content"]["categoryText"] = {
        typo: {
          fontSize: {
            desktop: "0.875rem",
            tablet: "",
            mobile: ""
          },
          fontWeight: 500
        },
        color: "rgba(255, 255, 255, 0.8)"
      };
      draft["portfolioStyles"]["content"]["description"] = {
        typo: {
          fontSize: {
            desktop: "",
            tablet: "",
            mobile: ""
          }
        },
        color: ""
      };
      draft["portfolioStyles"]["content"]["linkText"] = {
        typo: {
          fontSize: {
            desktop: "",
            tablet: "",
            mobile: ""
          },
          fontWeight: 500
        },
        color: "#fff",
        colors: {
          color: "",
          bg: ""
        },
        hoverColors: {
          color: "",
          bg: ""
        }
      };
      break;
    case "cardHover":
      draft["align"] = "wide";
      draft["columns"] = {
        desktop: 3,
        tablet: 2,
        mobile: 1
      };
      draft["columnGap"] = 32;
      draft["rowGap"] = 32;
      draft["background"] = {
        color: ""
      };
      draft["padding"] = {
        vertical: "10px",
        horizontal: "10px"
      };
      draft["border"] = {
        radius: "5px"
      };
      draft["itemHeight"] = "";
      draft["itemHoverEffect"] = "zoomIn";
      draft["isLink"] = true;
      draft["titleStyle"] = "overlayCenter";
      draft["titleBG"] = {
        color: "#0006"
      };
      draft["titleTypo"] = {
        fontSize: {
          desktop: "1.5rem",
          tablet: "",
          mobile: ""
        },
        fontWeight: 700
      };
      draft["titleColor"] = "#111827";
      draft["portfolioBlock"]["linkSettings"] = {
        openInNewTab: true,
        text: "Explore"
      };
      draft["portfolioStyles"]["item"] = {
        background: {
          color: "#fff"
        },
        borderRadius: "1.5rem",
        shadow: [{
          blur: "6px",
          color: "#0000001a",
          hOffset: "0px",
          isInset: false,
          spreed: "",
          vOffset: "4px"
        }],
        hoveShadow: [{
          blur: "20px",
          color: "#00000026",
          hOffset: "0px",
          isInset: false,
          spreed: "",
          vOffset: "10px"
        }]
      };
      draft["portfolioStyles"]["content"]["categoryText"] = {
        typo: {
          fontSize: {
            desktop: "0.875rem",
            tablet: "",
            mobile: ""
          },
          fontWeight: 600,
          textTransform: "uppercase",
          letterSpace: "0.05em"
        },
        color: "#6b7280"
      };
      draft["portfolioStyles"]["content"]["title"] = {
        typo: {
          fontSize: {
            desktop: "1.5rem",
            tablet: "",
            mobile: ""
          },
          fontWeight: 700
        },
        color: "#6b7280"
      };
      draft["portfolioStyles"]["content"]["description"] = {
        typo: {
          fontSize: {
            desktop: "",
            tablet: "",
            mobile: ""
          }
        },
        color: ""
      };
      draft["portfolioStyles"]["content"]["linkText"] = {
        typo: {
          fontSize: {
            desktop: "",
            tablet: "",
            mobile: ""
          },
          fontWeight: 600
        },
        color: "#111827",
        colors: {
          color: "",
          bg: ""
        },
        hoverColors: {
          color: "",
          bg: ""
        }
      };
      draft["portfolioStyles"]["content"]["icon"] = {
        border: {
          color: "",
          style: "solid",
          width: "0px"
        },
        radius: "50%",
        colors: {
          color: "#fff",
          bg: "#111827"
        },
        hoverColors: {
          color: "#fff",
          bg: "#374151"
        }
      };
      break;
    default:
      draft["align"] = "wide";
      draft["columns"] = {
        desktop: 3,
        tablet: 2,
        mobile: 1
      };
      draft["columnGap"] = 10;
      draft["rowGap"] = 10;
      draft["background"] = {
        color: ""
      };
      draft["padding"] = {
        vertical: "10px",
        horizontal: "10px"
      };
      draft["border"] = {
        radius: "5px"
      };
      draft["itemHeight"] = "200px";
      draft["itemHoverEffect"] = "zoomIn";
      draft["isLink"] = true;
      draft["titleStyle"] = "overlayCenter";
      draft["titleBG"] = {
        color: "#0006"
      };
      draft["titleTypo"] = {
        fontSize: {
          desktop: 22,
          tablet: 20,
          mobile: 18
        }
      };
      draft["titleColor"] = "#fff";
      draft["portfolioBlock"]["linkSettings"] = {
        openInNewTab: true,
        text: "View Project"
      };
      draft["portfolioStyles"]["item"] = {
        background: {
          color: ""
        },
        borderRadius: "0px"
      };
      draft["portfolioStyles"]["content"]["categoryText"] = {
        typo: {
          fontSize: {
            desktop: "0.875rem",
            tablet: "",
            mobile: ""
          },
          fontWeight: 600,
          textTransform: "uppercase",
          letterSpace: "0.05em"
        },
        color: "#6b7280"
      };
      draft["portfolioStyles"]["content"]["description"] = {
        typo: {
          fontSize: {
            desktop: "",
            tablet: "",
            mobile: ""
          }
        },
        color: ""
      };
      draft["portfolioStyles"]["content"]["linkText"] = {
        typo: {
          fontSize: {
            desktop: "",
            tablet: "",
            mobile: ""
          }
        },
        color: "",
        colors: {
          color: "",
          bg: ""
        },
        hoverColors: {
          color: "",
          bg: ""
        }
      };
      break;
  }
});

/***/ }),

/***/ "./src/blocks/portfolio/utils/icons.js":
/*!*********************************************!*\
  !*** ./src/blocks/portfolio/utils/icons.js ***!
  \*********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ArrowUpRightIcon: () => (/* binding */ ArrowUpRightIcon),
/* harmony export */   ChevronLeftIcon: () => (/* binding */ ChevronLeftIcon),
/* harmony export */   ChevronRightIcon: () => (/* binding */ ChevronRightIcon),
/* harmony export */   ExternalLinkIcon: () => (/* binding */ ExternalLinkIcon),
/* harmony export */   MoveRightIcon: () => (/* binding */ MoveRightIcon)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);

// export const portfolioIcon = (
//   <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256">
//     <path
//       d="M218.8,52.1H110.2v-0.9c0.1-0.5,0.1-1.1,0.1-1.6V38.2c0-7.8-6.4-14.2-14.2-14.2H85.9H33.4H23.3c-7.8,0-14.2,6.4-14.2,14.2 v10.1v1.2V75v130.7c0,15.5,12.6,28,28.1,28.1h181.6c15.5,0,28.1-12.6,28.1-28.1V80.2C246.9,64.7,234.3,52.1,218.8,52.1z
// 		 M218.8,215.1H37.2c-5.2-0.1-9.3-4.2-9.4-9.4V80.3c0.1-5.2,4.2-9.3,9.4-9.4h181.6c5.2,0.1,9.3,4.2,9.4,9.4v125.4h0
// 		C228.1,210.9,224,215,218.8,215.1z M170.2,108.3c0-11.2,9.1-20.4,20.4-20.4s20.4,9.1,20.4,20.4c0,11.2-9.1,20.4-20.4,20.4h-0.1
// 		c0,0,0,0,0,0C179.2,128.7,170.2,119.5,170.2,108.3z M158.8,149.9l54.7,52.5h-173l51-103.7l33.8,75.3L158.8,149.9z"
//     />
//   </svg>
// );
const ChevronRightIcon = () => (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  width: "22",
  height: "22",
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "2",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  className: "lucide lucide-chevron-right",
  "aria-hidden": "true"
}, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
  d: "m9 18 6-6-6-6"
}));
const ChevronLeftIcon = () => {
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    width: "22",
    height: "22",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    className: "lucide lucide-chevron-left",
    "aria-hidden": "true"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
    d: "m15 18-6-6 6-6"
  }));
};
const ArrowUpRightIcon = () => {
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    width: "16",
    height: "16",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    className: "lucide lucide-arrow-up-right",
    "aria-hidden": "true"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
    d: "M7 7h10v10"
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
    d: "M7 17 17 7"
  }));
};
const ExternalLinkIcon = () => {
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    width: "18",
    height: "18",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    className: "lucide lucide-external-link",
    "aria-hidden": "true"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
    d: "M15 3h6v6"
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
    d: "M10 14 21 3"
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
    d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"
  }));
};
const MoveRightIcon = () => {
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    width: "20",
    height: "20",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    className: "lucide lucide-move-right",
    "aria-hidden": "true"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
    d: "M18 8L22 12L18 16"
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
    d: "M2 12H22"
  }));
};

/***/ }),

/***/ "./src/blocks/portfolio/utils/options.js":
/*!***********************************************!*\
  !*** ./src/blocks/portfolio/utils/options.js ***!
  \***********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   cardHoverColorOption: () => (/* binding */ cardHoverColorOption),
/* harmony export */   generalStyleTabs: () => (/* binding */ generalStyleTabs),
/* harmony export */   heightOptions: () => (/* binding */ heightOptions),
/* harmony export */   previewOptions: () => (/* binding */ previewOptions),
/* harmony export */   themeOptions: () => (/* binding */ themeOptions),
/* harmony export */   titleStyles: () => (/* binding */ titleStyles)
/* harmony export */ });
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__);

const titleStyles = [{
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Overlay Top", "portfolio-block"),
  value: "overlayTop"
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Overlay Center", "portfolio-block"),
  value: "overlayCenter"
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Overlay Bottom", "portfolio-block"),
  value: "overlayBottom"
}];
const generalStyleTabs = [{
  name: "general",
  title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("General", "portfolio-block")
}, {
  name: "style",
  title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Style", "portfolio-block")
}];
const heightOptions = [{
  value: "short",
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Short", "portfolio-block")
}, {
  value: "medium",
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Medium", "portfolio-block")
}, {
  value: "tall",
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Tall", "portfolio-block")
}];
const cardHoverColorOption = [{
  value: "gradient-blue-cyan",
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Blue to Cyan", "portfolio-block")
}, {
  value: "gradient-amber-orange",
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Amber to Orange", "portfolio-block")
}, {
  value: "gradient-green-emerald",
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Green to Emerald", "portfolio-block")
}, {
  value: "gradient-violet-fuchsia",
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Violet to Fuchsia", "portfolio-block")
}, {
  value: "gradient-rose-pink",
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Rose to Pink", "portfolio-block")
}, {
  value: "gradient-slate-zinc",
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Slate to Zinc", "portfolio-block")
}];
const themeOptions = [{
  value: "default",
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Default", "portfolio-block")
}, {
  value: "masonryGrid",
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Masonry Grid", "portfolio-block")
}, {
  value: "cardHover",
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Card Hover", "portfolio-block")
}];
const previewOptions = [{
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Default", "portfolio-block"),
  value: "default",
  img: "",
  height: "auto",
  width: "160px"
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Masonry Grid", "portfolio-block"),
  value: "masonryGrid",
  img: "",
  height: "auto",
  width: "160px"
}, {
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Card Hover", "portfolio-block"),
  value: "cardHover",
  img: "",
  height: "auto",
  width: "160px"
}];

/***/ }),

/***/ "./src/blocks/portfolio/utils/placeholder.js":
/*!***************************************************!*\
  !*** ./src/blocks/portfolio/utils/placeholder.js ***!
  \***************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   imageUrl: () => (/* binding */ imageUrl),
/* harmony export */   isLegacyPlaceholder: () => (/* binding */ isLegacyPlaceholder),
/* harmony export */   placeholderUrl: () => (/* binding */ placeholderUrl)
/* harmony export */ });
/**
 * The sample cover image of a portfolio item, served from this plugin.
 *
 * A new block's sample items have no image (block.json: url ""), and show the
 * placeholder shipped in public/images/placeholder-cover.svg instead, so
 * nothing is requested from another server.
 *
 * Blocks saved by earlier versions may still hold the old sample image address on
 * placehold.co in their saved attributes. That address is never loaded: it is
 * shown as the same local placeholder. The saved content is left untouched,
 * so nothing changes for a block until its own image is chosen.
 */

// Matches the old sample address only, to replace it. Nothing is requested from it.
const LEGACY_PLACEHOLDER = /^https?:\/\/placehold\.co\//i;

/** The local placeholder's URL, printed before the block's scripts by PortfolioBlock\Init. */
const placeholderUrl = () => "string" === typeof window.pfbPlaceholderImage ? window.pfbPlaceholderImage : "";

/** Whether a saved URL is the old remote sample image. */
const isLegacyPlaceholder = url => LEGACY_PLACEHOLDER.test(String(url || "").trim());

/**
 * The URL to show for an item's image: its own image, or the local
 * placeholder when it has none or still has the old remote sample.
 */
const imageUrl = image => {
  const url = String(image?.url || "").trim();
  return !url || isLegacyPlaceholder(url) ? placeholderUrl() : url;
};

/***/ }),

/***/ "./src/shortcode/FrontShortCode.js":
/*!*****************************************!*\
  !*** ./src/shortcode/FrontShortCode.js ***!
  \*****************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _FrontShortCode_scss__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./FrontShortCode.scss */ "./src/shortcode/FrontShortCode.scss");




const FrontShortCode = ({
  shortCode
}) => {
  const tooltip = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null);
  const inputRef = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null);
  const [copied, setCopied] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const handleCopy = e => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    if (inputRef.current) {
      inputRef.current.select();
      inputRef.current.setSelectionRange(0, 99999);
    }
    const feedback = () => {
      setCopied(true);
      if (tooltip.current) {
        tooltip.current.textContent = (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Copied Successfully!", "portfolio-block");
        tooltip.current.classList.add("copied");
      }
      setTimeout(() => {
        setCopied(false);
        if (tooltip.current) {
          tooltip.current.textContent = (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Copy To Clipboard", "portfolio-block");
          tooltip.current.classList.remove("copied");
        }
      }, 1500);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(shortCode).then(() => {
        feedback();
      }).catch(err => {
        // eslint-disable-next-line no-console
        console.error("Clipboard API failed, trying fallback", err);
        fallbackCopy();
      });
    } else {
      fallbackCopy();
    }
    function fallbackCopy() {
      try {
        document.execCommand("copy");
        feedback();
      } catch (err) {
        // eslint-disable-next-line no-console
        console.error("Fallback copy failed", err);
      }
    }
  };
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "pfbFrontShortCode"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "pfbFrontShortCodeInner"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "pfbFrontShortCodeInputWrapper"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", {
    ref: tooltip,
    className: "tooltip"
  }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Copy To Clipboard", "portfolio-block")), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "pfbFrontShortCodeInput"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("input", {
    ref: inputRef,
    readOnly: true,
    value: shortCode,
    onClick: handleCopy
  })), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("button", {
    type: "button",
    className: "pfbFrontShortCodeCopyBtn",
    onClick: handleCopy,
    "aria-label": copied ? (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Shortcode copied", "portfolio-block") : (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Copy shortcode", "portfolio-block")
  }, copied ? "✓" : (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
    "aria-hidden": "true",
    focusable: "false",
    viewBox: "0 0 24 24",
    width: "18",
    height: "18",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("rect", {
    x: "9",
    y: "9",
    width: "13",
    height: "13",
    rx: "2",
    ry: "2"
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
    d: "M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"
  })))), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "pfbFrontShortCodeHeader"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", null, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Copy the shortcode and use it anywhere.", "portfolio-block")))));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (FrontShortCode);

/***/ }),

/***/ "./src/shortcode/FrontShortCode.scss":
/*!*******************************************!*\
  !*** ./src/shortcode/FrontShortCode.scss ***!
  \*******************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ }),

/***/ "./src/utils/security.js":
/*!*******************************!*\
  !*** ./src/utils/security.js ***!
  \*******************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   escapeHtml: () => (/* binding */ escapeHtml),
/* harmony export */   safeMediaUrl: () => (/* binding */ safeMediaUrl),
/* harmony export */   safeUrl: () => (/* binding */ safeUrl),
/* harmony export */   sanitizeHtml: () => (/* binding */ sanitizeHtml)
/* harmony export */ });
/* harmony import */ var dompurify__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! dompurify */ "./node_modules/dompurify/dist/purify.es.mjs");


/**
 * Shared output guards for block attributes.
 *
 * Block attributes are stored in post content, so anyone who can edit a post
 * (Contributors and Authors, who lack unfiltered_html) controls them. Anything
 * that goes into innerHTML or an href has to pass through here first.
 */

const ALLOWED_SCHEMES = ["http", "https", "mailto", "tel"];
const schemeOf = value => {
  // Strip control characters and whitespace browsers ignore inside a scheme.
  const probe = Array.from(value).filter(ch => ch.charCodeAt(0) > 32 && 127 !== ch.charCodeAt(0)).join("").toLowerCase();
  const match = probe.match(/^([a-z][a-z0-9+.-]*):/);
  return match ? match[1] : "";
};

/**
 * A link a visitor can safely follow: http(s), mailto, tel or a relative URL.
 * javascript:, data:, vbscript: and any other scheme become "".
 */
const safeUrl = url => {
  const value = String(url || "").trim();
  if (!value) {
    return "";
  }
  const scheme = schemeOf(value);
  return scheme && !ALLOWED_SCHEMES.includes(scheme) ? "" : value;
};

/**
 * Like safeUrl(), but also keeps inline data:image/* URLs, which older blocks
 * may have saved for images. Used for image and lightbox sources.
 */
const safeMediaUrl = url => {
  const value = String(url || "").trim();
  if (!value) {
    return "";
  }
  if ("data" === schemeOf(value)) {
    return /^data:image\/(png|jpe?g|gif|webp|avif|svg\+xml);/i.test(value) ? value : "";
  }
  return safeUrl(value);
};

/**
 * HTML with scripts, event handlers and unsafe URLs removed. Ordinary markup
 * and inline SVG icons are kept, so content saved before this check still
 * looks the same.
 */
const sanitizeHtml = html => {
  if (null === html || undefined === html || "" === html) {
    return "";
  }

  // No DOM during a server render: return text only, never raw markup.
  if (!dompurify__WEBPACK_IMPORTED_MODULE_0__["default"].isSupported) {
    return escapeHtml(html);
  }
  return dompurify__WEBPACK_IMPORTED_MODULE_0__["default"].sanitize(String(html), {
    USE_PROFILES: {
      html: true,
      svg: true,
      svgFilters: true
    },
    ADD_ATTR: ["target"]
  });
};

/** Text for an HTML string: every markup character escaped. */
const escapeHtml = text => String(text !== null && text !== void 0 ? text : "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;");

// Links opened in a new tab must not get a handle on this window.
if (dompurify__WEBPACK_IMPORTED_MODULE_0__["default"].isSupported && dompurify__WEBPACK_IMPORTED_MODULE_0__["default"].addHook) {
  dompurify__WEBPACK_IMPORTED_MODULE_0__["default"].addHook("afterSanitizeAttributes", node => {
    if ("A" === node.tagName && "_blank" === node.getAttribute("target")) {
      node.setAttribute("rel", "noopener noreferrer");
    }
  });
}

/***/ }),

/***/ "@wordpress/block-editor":
/*!*************************************!*\
  !*** external ["wp","blockEditor"] ***!
  \*************************************/
/***/ ((module) => {

module.exports = window["wp"]["blockEditor"];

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

/***/ "@wordpress/compose":
/*!*********************************!*\
  !*** external ["wp","compose"] ***!
  \*********************************/
/***/ ((module) => {

module.exports = window["wp"]["compose"];

/***/ }),

/***/ "@wordpress/data":
/*!******************************!*\
  !*** external ["wp","data"] ***!
  \******************************/
/***/ ((module) => {

module.exports = window["wp"]["data"];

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
/******/ 	/* webpack/runtime/global */
/******/ 	(() => {
/******/ 		__webpack_require__.g = (function() {
/******/ 			if (typeof globalThis === 'object') return globalThis;
/******/ 			try {
/******/ 				return this || new Function('return this')();
/******/ 			} catch (e) {
/******/ 				if (typeof window === 'object') return window;
/******/ 			}
/******/ 		})();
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
  !*** ./src/blocks/portfolio/index.js ***!
  \***************************************/
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _wordpress_blocks__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/blocks */ "@wordpress/blocks");
/* harmony import */ var _wordpress_blocks__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_blocks__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _bpl_tools_Components_style_scss__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../../bpl-tools/Components/style.scss */ "../bpl-tools/Components/style.scss");
/* harmony import */ var _editor_scss__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./editor.scss */ "./src/blocks/portfolio/editor.scss");
/* harmony import */ var _block_json__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./block.json */ "./src/blocks/portfolio/block.json");
/* harmony import */ var _Components_Backend_Edit__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./Components/Backend/Edit */ "./src/blocks/portfolio/Components/Backend/Edit.js");
/* harmony import */ var _admin_utils_icons__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../admin/utils/icons */ "./src/admin/utils/icons.js");


// The shared control styles. Imported here because webpack.config.js marks
// bpl-tools/Components/index.js side-effect free, which drops the barrel's own
// `import './style.scss'`.





(0,_wordpress_blocks__WEBPACK_IMPORTED_MODULE_0__.registerBlockType)(_block_json__WEBPACK_IMPORTED_MODULE_3__, {
  icon: _admin_utils_icons__WEBPACK_IMPORTED_MODULE_5__.portfolioIcon,
  // Build in Functions
  edit: _Components_Backend_Edit__WEBPACK_IMPORTED_MODULE_4__["default"],
  save: () => null
});
})();

/******/ })()
;
//# sourceMappingURL=index.js.map