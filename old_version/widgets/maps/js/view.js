"use strict";define("widget-maps-view",["jquery","_"],function(e,o){var n=window.constructorMode;return{init:function(){},open:function(o,n){var r=this,t=e("#".concat(o));if(!t.length)return void console.error("Not found widget: ".concat(o));var i=t.data("options");return i?(this.renderMap(t,i,n),void e(window).on("updateMapsApiKey.".concat(i.provider,".").concat(o),function(){r.renderMap(t,i)})):void console.error("Options error")},getMarkerText:function(e,n){if(!e&&!n)return"";var r=[];return e&&r.push("<b>".concat(o.escape(e),"</b>")),n&&r.push(o.escape(n)),'<span style="color: #000;">'.concat(r.join("<br>"),"</span>")},renderMap:function(o,r,t){var i=this,a=o.find(".js-map-container");if(!a.length)return void console.error("No map container found for widget: ".concat(o.id));a.empty();var d=o.data("markers");d&&d.length||r.bounds||(d=[{id:"old_model_marker",title:"",description:r.markerText,address:r.address,latitude:r.lat,longitude:r["long"],isEnabled:!0}]);var l=["yandex","google","google-embed"].includes(r.provider)?r.provider:"yandex",s=["map-helper/".concat(l)];"google"===l&&s.push("widget-maps-styles");var c=r.draggable;/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)&&(n||(c=!1)),require(s,function(o,l){var s=new o;s.init({$el:a,mapOpts:{mapTypeId:r.mapTypeId,styles:l?l[r.styleNumber]:null,zoom:r.zoom,draggable:c,mapTypeControl:r.mapTypeControl,zoomControl:r.zoomControl,panControl:r.panControl,streetViewControl:r.streetViewControl,scrollWheel:!1,bounds:r.bounds},markers:d.filter(function(e){return e.isEnabled}).map(function(e){return{id:e.id,latitude:Number(e.latitude),longitude:Number(e.longitude),address:e.address,text:i.getMarkerText(e.title,e.description),isDraggable:n}})}).then(function(o){e(".ul-loading-indicator",a).hide(),t&&"function"==typeof t&&t(o)})["catch"](function(e){console.log(e)})})}}});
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
