"use strict";function _typeof(e){"@babel/helpers - typeof";return(_typeof="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e})(e)}function ownKeys(e,t){var r=Object.keys(e);if(Object.getOwnPropertySymbols){var o=Object.getOwnPropertySymbols(e);t&&(o=o.filter(function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable})),r.push.apply(r,o)}return r}function _objectSpread(e){for(var t=1;t<arguments.length;t++){var r=null!=arguments[t]?arguments[t]:{};t%2?ownKeys(Object(r),!0).forEach(function(t){_defineProperty(e,t,r[t])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(r)):ownKeys(Object(r)).forEach(function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(r,t))})}return e}function _classCallCheck(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}function _defineProperties(e,t){for(var r=0;r<t.length;r++){var o=t[r];o.enumerable=o.enumerable||!1,o.configurable=!0,"value"in o&&(o.writable=!0),Object.defineProperty(e,o.key,o)}}function _createClass(e,t,r){return t&&_defineProperties(e.prototype,t),r&&_defineProperties(e,r),e}function _get(e,t,r){return(_get="undefined"!=typeof Reflect&&Reflect.get?Reflect.get:function(e,t,r){var o=_superPropBase(e,t);if(o){var n=Object.getOwnPropertyDescriptor(o,t);return n.get?n.get.call(r):n.value}})(e,t,r||e)}function _superPropBase(e,t){for(;!Object.prototype.hasOwnProperty.call(e,t)&&(e=_getPrototypeOf(e),null!==e););return e}function _inherits(e,t){if("function"!=typeof t&&null!==t)throw new TypeError("Super expression must either be null or a function");e.prototype=Object.create(t&&t.prototype,{constructor:{value:e,writable:!0,configurable:!0}}),t&&_setPrototypeOf(e,t)}function _setPrototypeOf(e,t){return(_setPrototypeOf=Object.setPrototypeOf||function(e,t){return e.__proto__=t,e})(e,t)}function _createSuper(e){var t=_isNativeReflectConstruct();return function(){var r,o=_getPrototypeOf(e);if(t){var n=_getPrototypeOf(this).constructor;r=Reflect.construct(o,arguments,n)}else r=o.apply(this,arguments);return _possibleConstructorReturn(this,r)}}function _possibleConstructorReturn(e,t){if(t&&("object"===_typeof(t)||"function"==typeof t))return t;if(void 0!==t)throw new TypeError("Derived constructors may only return object or undefined");return _assertThisInitialized(e)}function _assertThisInitialized(e){if(void 0===e)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return e}function _isNativeReflectConstruct(){if("undefined"==typeof Reflect||!Reflect.construct)return!1;if(Reflect.construct.sham)return!1;if("function"==typeof Proxy)return!0;try{return Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],function(){})),!0}catch(e){return!1}}function _getPrototypeOf(e){return(_getPrototypeOf=Object.setPrototypeOf?Object.getPrototypeOf:function(e){return e.__proto__||Object.getPrototypeOf(e)})(e)}function _defineProperty(e,t,r){return t in e?Object.defineProperty(e,t,{value:r,enumerable:!0,configurable:!0,writable:!0}):e[t]=r,e}define("map-helper/yandex",["jquery","yandex-maps-api","U","mapHelper"],function(e,t,r,o){var n=function(e){function n(){var e;return _classCallCheck(this,n),e=a.call(this),_defineProperty(_assertThisInitialized(e),"provider","yandex"),_defineProperty(_assertThisInitialized(e),"mapMarkersEventHandlers",{}),e.mapOpts=_objectSpread({},o.defaultMapOpts),e}_inherits(n,e);var a=_createSuper(n);return _createClass(n,[{key:"init",value:function(e){var r=this;return _get(_getPrototypeOf(n.prototype),"init",this).call(this,e),new Promise(function(o,a){t().then(function(){n.yandexAPI=window.ymaps,r.createMap(e),o(r)})["catch"](a)})}},{key:"createMap",value:function(e){if(!r.params.isScreenshotMode){var t=n.yandexAPI,o=n.mapTypes;this.markers=new t.GeoObjectCollection,this.addMarkers(e.markers);var a=[];e.markers.forEach(function(e){a.push([e.latitude,e.longitude])});var i=this.mapOpts.bounds?t.util.bounds.fromPoints([[this.mapOpts.bounds.southEast.latitude,this.mapOpts.bounds.southEast.longitude],[this.mapOpts.bounds.northWest.latitude,this.mapOpts.bounds.northWest.longitude]]):t.util.bounds.fromPoints(a),s=["dblClickZoom","multiTouch"];this.mapOpts.draggable&&s.push("drag");var u=[];this.mapOpts.zoomControl&&u.push("zoomControl"),this.mapOpts.mapTypeControl&&u.push("typeSelector");var p={adjustZoomOnTypeChange:!0,type:o[this.mapOpts.mapTypeId],behaviors:s,controls:u,bounds:i},c={},l=e.isContactsWidget;l&&(c.maxZoom=n.maxZoom,c.autoFitToViewport="always"),this.map=new t.Map(this.$el.get(0),p,c),this.isInit=!0,l&&this.map.setZoom(this.mapOpts.zoom),this.map.geoObjects.add(this.markers),this.map.geoObjects.options.set("visible",this.mapOpts.visible),this.addListeners();var d=""===r.params.yandexMapsApiKey&&r.params.yandexMapsApiKeyEnabled;this.insertPlaceholder(d)}}},{key:"destroy",value:function(){if(this.isInited&&this.map){var e=this.map;e.behaviors.disable(["scrollZoom"]),Object.values(this.mapMarkersEventHandlers).forEach(function(e){e.removeAll()}),e.behaviors.disable(["scrollZoom"]),e.mapEventHandlers.removeAll(),e.destroy(),this.markers=null,this.map=null,this.mapMarkersEventHandlers=null}}},{key:"geocode",value:function(e){var t=n.yandexAPI;return new Promise(function(r,o){t.geocode(e).then(function(e){if(!e.geoObjects.get(0))return void o(new Error("no results"));var t=e.geoObjects.get(0).geometry.getCoordinates();r([t[0],t[1]])},function(){o(new Error("geocoding error"))})})}},{key:"geocodeReverse",value:function(e,t){var r=n.yandexAPI;return new Promise(function(o,n){r.geocode([e,t]).then(function(e){o(e.geoObjects.get(0).properties.get("text"))},n)})}},{key:"getMarker",value:function(e){var t=null;if(this.markers.each(function(r){r.markerId===e&&(t=r)}),!t)throw new Error("NotFind!");return t}},{key:"addMarkers",value:function(e){var t=this,r=n.yandexAPI;Array.isArray(e)||(e=[e]),e.forEach(function(e){var o={};e.text.length&&(o.balloonContent=e.text);var n=new r.Placemark([e.latitude,e.longitude],o,{draggable:!0});n.markerId=e.id,t.markers.add(n),e.isDraggable&&(t.mapMarkersEventHandlers[e.id]=n.events.group().add("dragend",function(){var r=n.geometry.getCoordinates();t.callbacks.onMarkerDragEnd(e.id,r[0],r[1])}).add("dragstart",function(){var r=n.geometry.getCoordinates();t.callbacks.onMarkerDragStart(e.id,r[0],r[1])}).add("click",function(){t.callbacks.onMarkerClick(e.id)}))})}},{key:"removeMarkers",value:function(e){var t=this;Array.isArray(e)||(e=[e]),e.forEach(function(e){var r=t.getMarker(e);t.markers.remove(r)})}},{key:"fitMapToMarkers",value:function(e){var t=this;if(!e){var r=this.markers.getLength();if(!r)return;return void(1===r?this.markers.each(function(e){t.map.setCenter(e.geometry.getCoordinates(),n.maxZoom)}):this.map.setBounds(this.markers.getBounds(),{checkZoomRange:!0}))}var o=Array.isArray(e)?e:[e],a=[],i=n.yandexAPI;return this.markers.each(function(e){o.indexOf(e.markerId)>-1&&a.push(e.geometry.getCoordinates())}),a.length?1===a.length?void this.map.setCenter(a[0],n.maxZoom):void this.map.setBounds(i.util.bounds.fromPoints(a)):void 0}},{key:"fitToViewport",value:function(e){var t=this;if(!e)return this.fitMapToMarkers(),void this.map.container.fitToViewport();var r=this.getMapZoom(),o=n.yandexAPI;this.map.setBounds(o.util.bounds.fromPoints([[this.mapOpts.bounds.southEast.latitude,this.mapOpts.bounds.southEast.longitude],[this.mapOpts.bounds.northWest.latitude,this.mapOpts.bounds.northWest.longitude]])).then(function(){return t.map.setZoom(r)}).then(function(){t.map.container.fitToViewport()})}},{key:"setMarkerPosition",value:function(e,t,r){var o=this.getMarker(e);o.latitude=t,o.longitude=r,o.geometry.setCoordinates([t,r])}},{key:"setMarkerText",value:function(e,t){var r=this.getMarker(e);r.properties.set("balloonContent",t)}},{key:"getMapBounds",value:function(){var e=this.map.getBounds();return{northWest:{latitude:e[1][0],longitude:e[0][1]},southEast:{latitude:e[0][0],longitude:e[1][1]}}}},{key:"addListeners",value:function(){var e=this;this.map.mapEventHandlers=this.map.events.group().add("typechange",function(){var t=n.typesMap[e.map.getType()];if(t){var r=e.callbacks.onMapOptsChange;if("function"!=typeof r)return;r.call(e,"mapTypeId",t)}}).add("boundschange",function(){var t=e.callbacks.onMapOptsChange;"function"==typeof t&&t.call(e,"bounds",e.getMapBounds())})}},{key:"setMapOpts",value:function(e){var t=this;Object.keys(e).forEach(function(r){var o=e[r];switch(r){case"zoomControl":t.map.controls[o?"add":"remove"]("zoomControl");break;case"draggable":t.map.behaviors[o?"enable":"disable"]("drag");break;case"mapTypeControl":t.map.controls[o?"add":"remove"]("typeSelector");break;case"scrollWheel":t.map.behaviors[o?"enable":"disable"]("scrollZoom")}})}},{key:"updateApiKey",value:function(){return t()}}]),n}(o);return _defineProperty(n,"yandexAPI",null),_defineProperty(n,"defaultZoom",10),_defineProperty(n,"maxZoom",17),_defineProperty(n,"mapTypes",{roadmap:"yandex#map",hybrid:"yandex#hybrid",satellite:"yandex#satellite"}),_defineProperty(n,"typesMap",{"yandex#map":"roadmap","yandex#satellite":"satellite","yandex#hybrid":"hybrid"}),n});
//# sourceMappingURL=mapHelperYandex.js.map

//# sourceMappingURL=mapHelperYandex.js.map

//# sourceMappingURL=mapHelperYandex.js.map

//# sourceMappingURL=mapHelperYandex.js.map

//# sourceMappingURL=mapHelperYandex.js.map

//# sourceMappingURL=mapHelperYandex.js.map

//# sourceMappingURL=mapHelperYandex.js.map

//# sourceMappingURL=mapHelperYandex.js.map

//# sourceMappingURL=mapHelperYandex.js.map

//# sourceMappingURL=mapHelperYandex.js.map

//# sourceMappingURL=mapHelperYandex.js.map

//# sourceMappingURL=mapHelperYandex.js.map

//# sourceMappingURL=mapHelperYandex.js.map

//# sourceMappingURL=mapHelperYandex.js.map

//# sourceMappingURL=mapHelperYandex.js.map

//# sourceMappingURL=mapHelperYandex.js.map

//# sourceMappingURL=mapHelperYandex.js.map

//# sourceMappingURL=mapHelperYandex.js.map

//# sourceMappingURL=mapHelperYandex.js.map

//# sourceMappingURL=mapHelperYandex.js.map

//# sourceMappingURL=mapHelperYandex.js.map

//# sourceMappingURL=mapHelperYandex.js.map

//# sourceMappingURL=mapHelperYandex.js.map

//# sourceMappingURL=mapHelperYandex.js.map

//# sourceMappingURL=mapHelperYandex.js.map

//# sourceMappingURL=mapHelperYandex.js.map

//# sourceMappingURL=mapHelperYandex.js.map

//# sourceMappingURL=mapHelperYandex.js.map

//# sourceMappingURL=mapHelperYandex.js.map

//# sourceMappingURL=mapHelperYandex.js.map

//# sourceMappingURL=mapHelperYandex.js.map

//# sourceMappingURL=mapHelperYandex.js.map

//# sourceMappingURL=mapHelperYandex.js.map

//# sourceMappingURL=mapHelperYandex.js.map

//# sourceMappingURL=mapHelperYandex.js.map

//# sourceMappingURL=mapHelperYandex.js.map

//# sourceMappingURL=mapHelperYandex.js.map

//# sourceMappingURL=mapHelperYandex.js.map

//# sourceMappingURL=mapHelperYandex.js.map

//# sourceMappingURL=mapHelperYandex.js.map

//# sourceMappingURL=mapHelperYandex.js.map

//# sourceMappingURL=mapHelperYandex.js.map

//# sourceMappingURL=mapHelperYandex.js.map

//# sourceMappingURL=mapHelperYandex.js.map

//# sourceMappingURL=mapHelperYandex.js.map

//# sourceMappingURL=mapHelperYandex.js.map

//# sourceMappingURL=mapHelperYandex.js.map

//# sourceMappingURL=mapHelperYandex.js.map

//# sourceMappingURL=mapHelperYandex.js.map

//# sourceMappingURL=mapHelperYandex.js.map

//# sourceMappingURL=mapHelperYandex.js.map

//# sourceMappingURL=mapHelperYandex.js.map

//# sourceMappingURL=mapHelperYandex.js.map

//# sourceMappingURL=mapHelperYandex.js.map

//# sourceMappingURL=mapHelperYandex.js.map

//# sourceMappingURL=mapHelperYandex.js.map

//# sourceMappingURL=mapHelperYandex.js.map
