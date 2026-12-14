"use strict";function _slicedToArray(t,e){return _arrayWithHoles(t)||_iterableToArrayLimit(t,e)||_unsupportedIterableToArray(t,e)||_nonIterableRest()}function _nonIterableRest(){throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}function _unsupportedIterableToArray(t,e){if(t){if("string"==typeof t)return _arrayLikeToArray(t,e);var n=Object.prototype.toString.call(t).slice(8,-1);return"Object"===n&&t.constructor&&(n=t.constructor.name),"Map"===n||"Set"===n?Array.from(t):"Arguments"===n||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)?_arrayLikeToArray(t,e):void 0}}function _arrayLikeToArray(t,e){(null==e||e>t.length)&&(e=t.length);for(var n=0,o=new Array(e);e>n;n++)o[n]=t[n];return o}function _iterableToArrayLimit(t,e){var n=null==t?null:"undefined"!=typeof Symbol&&t[Symbol.iterator]||t["@@iterator"];if(null!=n){var o,r,i=[],c=!0,s=!1;try{for(n=n.call(t);!(c=(o=n.next()).done)&&(i.push(o.value),!e||i.length!==e);c=!0);}catch(a){s=!0,r=a}finally{try{c||null==n["return"]||n["return"]()}finally{if(s)throw r}}return i}}function _arrayWithHoles(t){return Array.isArray(t)?t:void 0}function _typeof(t){"@babel/helpers - typeof";return(_typeof="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(t){return typeof t}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t})(t)}!function(t){if("function"==typeof define&&define.amd)define("icon-set-loader",[],t.bind(null,0));else{if("object"!==("undefined"==typeof exports?"undefined":_typeof(exports)))throw new Error("Unexpected environment");module.exports=t(1)}}(function(t){var e=1,n=0,o=function(){var o=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],r=arguments.length>1&&void 0!==arguments[1]?arguments[1]:function(){},i=null;return t===e?i=o.map(function(t){return'<link type="text/css" rel="stylesheet" href="'.concat(t,'">')}).join(""):t===n&&o&&o.forEach(function(t){if(!document.querySelector('link[href*="'.concat(t,'"]'))){var e=document.createElement("link");[["type","text/css"],["rel","stylesheet"],["href",t]].forEach(function(t){var n=_slicedToArray(t,2),o=n[0],r=n[1];e.setAttribute(o,r)}),document.head.appendChild(e)}}),r(),i};return{defaultIconSet:"fontAwesome",iconSetsDeps:{fontAwesome:["//maxcdn.bootstrapcdn.com/font-awesome/4.2.0/css/font-awesome.min.css","/old_version/css/lib/fontawesome-brand.min.css"],octIcons:["//cdnjs.cloudflare.com/ajax/libs/octicons/3.3.0/octicons.min.css"],typIcons:["//cdnjs.cloudflare.com/ajax/libs/typicons/2.0.7/typicons.min.css"],icoMoon:["/old_version/widgets/icon/icon-packs/icomoon/icomoon-free.min.css"],material:["/old_version/widgets/icon/icon-packs/material/material.min.css"],glyphIcons:["/old_version/css/lib/bootstrap.icons.min.css"]},loadIconSet:function(t){var e=arguments.length>1&&void 0!==arguments[1]?arguments[1]:function(){},n=this.iconSetsDeps[t]||this.iconSetsDeps[this.defaultIconSet];return o(n,e)},loadIconSetPack:function(n){var r=this,i=arguments.length>1&&void 0!==arguments[1]?arguments[1]:function(){},c=[];return n.map(function(t){c.push(r.iconSetsDeps[t])}),t===e?c.reduce(function(t,e){return"".concat(t," ").concat(o(e,i))}):void c.forEach(function(t){o(t,i)})},loadAll:function(n){var r=this;return t===e?Object.keys(this.iconSetsDeps).reduce(function(t,e){return"".concat(t," ").concat(o(r.iconSetsDeps[e],function(){return n(e)}))}):void Object.keys(this.iconSetsDeps).forEach(function(t){o(r.iconSetsDeps[t],function(){n(t)})})}}});
//# sourceMappingURL=iconSetLoader.js.map

//# sourceMappingURL=iconSetLoader.js.map

//# sourceMappingURL=iconSetLoader.js.map

//# sourceMappingURL=iconSetLoader.js.map

//# sourceMappingURL=iconSetLoader.js.map

//# sourceMappingURL=iconSetLoader.js.map

//# sourceMappingURL=iconSetLoader.js.map

//# sourceMappingURL=iconSetLoader.js.map

//# sourceMappingURL=iconSetLoader.js.map

//# sourceMappingURL=iconSetLoader.js.map

//# sourceMappingURL=iconSetLoader.js.map

//# sourceMappingURL=iconSetLoader.js.map

//# sourceMappingURL=iconSetLoader.js.map

//# sourceMappingURL=iconSetLoader.js.map

//# sourceMappingURL=iconSetLoader.js.map

//# sourceMappingURL=iconSetLoader.js.map

//# sourceMappingURL=iconSetLoader.js.map

//# sourceMappingURL=iconSetLoader.js.map

//# sourceMappingURL=iconSetLoader.js.map

//# sourceMappingURL=iconSetLoader.js.map

//# sourceMappingURL=iconSetLoader.js.map

//# sourceMappingURL=iconSetLoader.js.map

//# sourceMappingURL=iconSetLoader.js.map

//# sourceMappingURL=iconSetLoader.js.map

//# sourceMappingURL=iconSetLoader.js.map

//# sourceMappingURL=iconSetLoader.js.map

//# sourceMappingURL=iconSetLoader.js.map

//# sourceMappingURL=iconSetLoader.js.map

//# sourceMappingURL=iconSetLoader.js.map

//# sourceMappingURL=iconSetLoader.js.map

//# sourceMappingURL=iconSetLoader.js.map

//# sourceMappingURL=iconSetLoader.js.map

//# sourceMappingURL=iconSetLoader.js.map

//# sourceMappingURL=iconSetLoader.js.map

//# sourceMappingURL=iconSetLoader.js.map

//# sourceMappingURL=iconSetLoader.js.map

//# sourceMappingURL=iconSetLoader.js.map

//# sourceMappingURL=iconSetLoader.js.map

//# sourceMappingURL=iconSetLoader.js.map

//# sourceMappingURL=iconSetLoader.js.map

//# sourceMappingURL=iconSetLoader.js.map

//# sourceMappingURL=iconSetLoader.js.map

//# sourceMappingURL=iconSetLoader.js.map

//# sourceMappingURL=iconSetLoader.js.map

//# sourceMappingURL=iconSetLoader.js.map

//# sourceMappingURL=iconSetLoader.js.map

//# sourceMappingURL=iconSetLoader.js.map

//# sourceMappingURL=iconSetLoader.js.map

//# sourceMappingURL=iconSetLoader.js.map

//# sourceMappingURL=iconSetLoader.js.map

//# sourceMappingURL=iconSetLoader.js.map

//# sourceMappingURL=iconSetLoader.js.map

//# sourceMappingURL=iconSetLoader.js.map

//# sourceMappingURL=iconSetLoader.js.map

//# sourceMappingURL=iconSetLoader.js.map

//# sourceMappingURL=iconSetLoader.js.map

//# sourceMappingURL=iconSetLoader.js.map
