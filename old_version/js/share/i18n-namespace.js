"use strict";function _typeof(t){"@babel/helpers - typeof";return(_typeof="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(t){return typeof t}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t})(t)}!function(t){if("function"==typeof define&&define.amd)define("i18n-namespace",["_"],t);else{if("object"!==("undefined"==typeof exports?"undefined":_typeof(exports)))throw new Error("Unexpected environment");module.exports=t(require("lib/separatedPartsOfE/lodash"))}}(function(t){function r(){var t=Array.prototype.slice.call(arguments),r=t[0].match(/(\%[\d]+)/gi);return Array.isArray(r)&&r.forEach(function(r){t[0]=t[0].replace(r,t[r.replace("%","")])}),t[0]}function n(r,n){if("object"===_typeof(n)||!n||""===n.toString())return!1;var e=n.split(".");if(e.length>1){var o=r.getSnapshot();return e.forEach(function(r){(t.isString(o[r])||t.isObject(o[r]))&&(o=o[r])}),o}var i=r.getSnapshot()[n];return t.isString(i)||t.isObject(i)?i:!1}function e(t){var e=Array.prototype.slice.call(arguments,1),o=e[0],i=n(t,e[0]);return i&&Object.keys(i).forEach(function(t){var n=i[t];return new RegExp(t).test(e[1])?(e[0]=n,o=r.apply(null,e),!1):void 0}),o}function o(t){var e=Array.prototype.slice.call(arguments,1),o=e[0],i=n(t,e[0]);return i&&(e[0]=i),o=r.apply(null,e)}var i=function(t){var r=this;this.w=o.bind(null,this),this.d=e.bind(null,this),this.snapshot=t,r.__=r.__Constructor.bind(this),r.__.toString=function(){return'Not correct call for "__"'}};return i.prototype.__Constructor=function(){var t=this,r=Array.prototype.slice.call(arguments,0),e=n(t,r[0]);if(1===r.length){if(e&&"object"===_typeof(e))return new i(t.getSnapshot(r[0])).__;e===!1&&(console.warn('No translate for "'+r.toString()+'"'),e=r.toString())}return r.length>1&&(e&&"object"===_typeof(e)?e=t.d.apply(null,r):e&&"string"==typeof e?e=t.w.apply(null,r):(console.warn('No translate for "'+r.toString()+'"'),e=r.toString())),e},i.prototype.getSnapshot=function(t){var r=this;if(t){var n=t.split(".");if(n.length>1){var e=r.snapshot;return n.forEach(function(t){e[t]&&(e=e[t])}),e}if(r.snapshot[t])return r.snapshot[t];throw new Error("Not exist nameSpace "+t)}return r.snapshot},i});
//# sourceMappingURL=i18n-namespace.js.map

//# sourceMappingURL=i18n-namespace.js.map

//# sourceMappingURL=i18n-namespace.js.map

//# sourceMappingURL=i18n-namespace.js.map

//# sourceMappingURL=i18n-namespace.js.map

//# sourceMappingURL=i18n-namespace.js.map

//# sourceMappingURL=i18n-namespace.js.map

//# sourceMappingURL=i18n-namespace.js.map

//# sourceMappingURL=i18n-namespace.js.map

//# sourceMappingURL=i18n-namespace.js.map

//# sourceMappingURL=i18n-namespace.js.map

//# sourceMappingURL=i18n-namespace.js.map

//# sourceMappingURL=i18n-namespace.js.map

//# sourceMappingURL=i18n-namespace.js.map

//# sourceMappingURL=i18n-namespace.js.map

//# sourceMappingURL=i18n-namespace.js.map

//# sourceMappingURL=i18n-namespace.js.map

//# sourceMappingURL=i18n-namespace.js.map

//# sourceMappingURL=i18n-namespace.js.map

//# sourceMappingURL=i18n-namespace.js.map

//# sourceMappingURL=i18n-namespace.js.map

//# sourceMappingURL=i18n-namespace.js.map

//# sourceMappingURL=i18n-namespace.js.map

//# sourceMappingURL=i18n-namespace.js.map

//# sourceMappingURL=i18n-namespace.js.map

//# sourceMappingURL=i18n-namespace.js.map

//# sourceMappingURL=i18n-namespace.js.map

//# sourceMappingURL=i18n-namespace.js.map

//# sourceMappingURL=i18n-namespace.js.map

//# sourceMappingURL=i18n-namespace.js.map

//# sourceMappingURL=i18n-namespace.js.map

//# sourceMappingURL=i18n-namespace.js.map

//# sourceMappingURL=i18n-namespace.js.map

//# sourceMappingURL=i18n-namespace.js.map

//# sourceMappingURL=i18n-namespace.js.map

//# sourceMappingURL=i18n-namespace.js.map

//# sourceMappingURL=i18n-namespace.js.map

//# sourceMappingURL=i18n-namespace.js.map

//# sourceMappingURL=i18n-namespace.js.map

//# sourceMappingURL=i18n-namespace.js.map

//# sourceMappingURL=i18n-namespace.js.map

//# sourceMappingURL=i18n-namespace.js.map

//# sourceMappingURL=i18n-namespace.js.map

//# sourceMappingURL=i18n-namespace.js.map

//# sourceMappingURL=i18n-namespace.js.map

//# sourceMappingURL=i18n-namespace.js.map

//# sourceMappingURL=i18n-namespace.js.map

//# sourceMappingURL=i18n-namespace.js.map

//# sourceMappingURL=i18n-namespace.js.map

//# sourceMappingURL=i18n-namespace.js.map

//# sourceMappingURL=i18n-namespace.js.map

//# sourceMappingURL=i18n-namespace.js.map

//# sourceMappingURL=i18n-namespace.js.map

//# sourceMappingURL=i18n-namespace.js.map

//# sourceMappingURL=i18n-namespace.js.map

//# sourceMappingURL=i18n-namespace.js.map

//# sourceMappingURL=i18n-namespace.js.map
