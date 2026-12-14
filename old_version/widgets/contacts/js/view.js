"use strict";function _createForOfIteratorHelper(t,r){var e="undefined"!=typeof Symbol&&t[Symbol.iterator]||t["@@iterator"];if(!e){if(Array.isArray(t)||(e=_unsupportedIterableToArray(t))||r&&t&&"number"==typeof t.length){e&&(t=e);var n=0,o=function(){};return{s:o,n:function(){return n>=t.length?{done:!0}:{done:!1,value:t[n++]}},e:function(t){throw t},f:o}}throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}var a,i=!0,u=!1;return{s:function(){e=e.call(t)},n:function(){var t=e.next();return i=t.done,t},e:function(t){u=!0,a=t},f:function(){try{i||null==e["return"]||e["return"]()}finally{if(u)throw a}}}}function _unsupportedIterableToArray(t,r){if(t){if("string"==typeof t)return _arrayLikeToArray(t,r);var e=Object.prototype.toString.call(t).slice(8,-1);return"Object"===e&&t.constructor&&(e=t.constructor.name),"Map"===e||"Set"===e?Array.from(t):"Arguments"===e||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(e)?_arrayLikeToArray(t,r):void 0}}function _arrayLikeToArray(t,r){(null==r||r>t.length)&&(r=t.length);for(var e=0,n=new Array(r);r>e;e++)n[e]=t[e];return n}define("widget-contacts-view",[],function(){return{open:function(t,r){var e=this,n=document.querySelectorAll("#".concat(t," .ul-w-contacts-map"));n.length&&("function"==typeof window.requireFullConfOnce?window.requireFullConfOnce(function(){e.initMaps(n,r)}):this.initMaps(n,r))},initMaps:function(t,r){require(["jquery","_","U","map-helper/google-embed"],function(e,n,o,a){for(var i=o.constructor.isConstructor,u=function(t){var r,e="",n=_createForOfIteratorHelper(t);try{for(n.s();!(r=n.n()).done;){var o=r.value;if(!o)return e;o.each(function(t,r){return e+=", ".concat(r.innerHTML)})}}catch(a){n.e(a)}finally{n.f()}return e},l=0;l<t.length;l++){var c=t[l],s=[],f=e(c),p=f.parent(".ul-w-contacts-item"),d=p.find(".ul-w-contacts-f-address span[itemprop]"),y=p.find('td[itemprop="address"] span[itemprop]'),m=p?p.data("item-id"):"",g=parseFloat(f.data("latitude"))||55.757,h=parseFloat(f.data("longitude"))||37.613,b=parseInt(f.data("zoom"),10)||8,v=u([d,y]);s.push({id:m,latitude:Number(g),longitude:Number(h),text:"",isDraggable:i,address:v});var w=new a;w.init({$el:f,mapOpts:{mapTypeId:"roadmap",styles:null,zoom:b,draggable:!1,mapTypeControl:!1,zoomControl:!0,panControl:!0,streetViewControl:!1,scrollWheel:!1,bounds:null},markers:s,isContactsWidget:!0}).then(function(t){r&&"function"==typeof r&&r(t)})["catch"](function(t){return console.log(t)})}})}}});
//# sourceMappingURL=view.js.map

//# sourceMappingURL=view.js.map

//# sourceMappingURL=view.js.map

//# sourceMappingURL=view.js.map

//# sourceMappingURL=view.js.map

//# sourceMappingURL=view.js.map

//# sourceMappingURL=view.js.map

//# sourceMappingURL=view.js.map

//# sourceMappingURL=view.js.map

//# sourceMappingURL=view.js.map

//# sourceMappingURL=view.js.map

//# sourceMappingURL=view.js.map

//# sourceMappingURL=view.js.map

//# sourceMappingURL=view.js.map

//# sourceMappingURL=view.js.map

//# sourceMappingURL=view.js.map

//# sourceMappingURL=view.js.map

//# sourceMappingURL=view.js.map

//# sourceMappingURL=view.js.map

//# sourceMappingURL=view.js.map

//# sourceMappingURL=view.js.map

//# sourceMappingURL=view.js.map

//# sourceMappingURL=view.js.map

//# sourceMappingURL=view.js.map

//# sourceMappingURL=view.js.map

//# sourceMappingURL=view.js.map

//# sourceMappingURL=view.js.map

//# sourceMappingURL=view.js.map

//# sourceMappingURL=view.js.map

//# sourceMappingURL=view.js.map

//# sourceMappingURL=view.js.map

//# sourceMappingURL=view.js.map

//# sourceMappingURL=view.js.map

//# sourceMappingURL=view.js.map

//# sourceMappingURL=view.js.map

//# sourceMappingURL=view.js.map

//# sourceMappingURL=view.js.map

//# sourceMappingURL=view.js.map

//# sourceMappingURL=view.js.map

//# sourceMappingURL=view.js.map

//# sourceMappingURL=view.js.map

//# sourceMappingURL=view.js.map

//# sourceMappingURL=view.js.map

//# sourceMappingURL=view.js.map

//# sourceMappingURL=view.js.map

//# sourceMappingURL=view.js.map

//# sourceMappingURL=view.js.map

//# sourceMappingURL=view.js.map

//# sourceMappingURL=view.js.map

//# sourceMappingURL=view.js.map

//# sourceMappingURL=view.js.map

//# sourceMappingURL=view.js.map

//# sourceMappingURL=view.js.map

//# sourceMappingURL=view.js.map

//# sourceMappingURL=view.js.map

//# sourceMappingURL=view.js.map

//# sourceMappingURL=view.js.map
