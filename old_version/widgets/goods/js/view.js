"use strict";function _slicedToArray(e,r){return _arrayWithHoles(e)||_iterableToArrayLimit(e,r)||_unsupportedIterableToArray(e,r)||_nonIterableRest()}function _nonIterableRest(){throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}function _unsupportedIterableToArray(e,r){if(e){if("string"==typeof e)return _arrayLikeToArray(e,r);var t=Object.prototype.toString.call(e).slice(8,-1);return"Object"===t&&e.constructor&&(t=e.constructor.name),"Map"===t||"Set"===t?Array.from(e):"Arguments"===t||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)?_arrayLikeToArray(e,r):void 0}}function _arrayLikeToArray(e,r){(null==r||r>e.length)&&(r=e.length);for(var t=0,o=new Array(r);r>t;t++)o[t]=e[t];return o}function _iterableToArrayLimit(e,r){var t=null==e?null:"undefined"!=typeof Symbol&&e[Symbol.iterator]||e["@@iterator"];if(null!=t){var o,n,i=[],a=!0,u=!1;try{for(t=t.call(e);!(a=(o=t.next()).done)&&(i.push(o.value),!r||i.length!==r);a=!0);}catch(l){u=!0,n=l}finally{try{a||null==t["return"]||t["return"]()}finally{if(u)throw n}}return i}}function _arrayWithHoles(e){return Array.isArray(e)?e:void 0}define("widget-goods-view",[],function(){return{oFormCanBeOpened:!0,open:function(e){var r=document.querySelector("#".concat(e));this.addEvents(e),window.constructorMode||(this.supportOldVersion(r),this.removeNullLink(r)),this.initIcon(r)},supportOldVersion:function(e){var r=e.querySelector(".ul-goods-view-button a");if(r){var t=r.classList;t.contains("js-goods-popup-link")||(t.value="".concat(t.value," js-goods-popup-link"))}},removeNullLink:function(e){var r=e.querySelector(".ul-goods-view-image-wrap2 a");r&&!r.getAttribute("href")&&(r.parentNode.removeChild(r),r=null);var t=e.querySelector("a.ul-goods-view-item");if(t&&!t.getAttribute("href")){for(var o=document.createElement("div"),n=[["class","ul-goods-view-item"],["itemscope"],["itemtype","http://schema.org/Product"]],i=0;i<n.length;i++){var a=n[i],u=_slicedToArray(a,2),l=u[0],c=u[1],d=void 0===c?"":c;o.setAttribute(l,d)}for(var s=t,f=s.childNodes,v=0;v<f.length;v++)o.appendChild(f[v].cloneNode(!0));t.parentNode.replaceChild(o,t),t=null,f=null}var p=e.querySelector("a");if(p){var y=p.getAttribute("href"),m=e.querySelector(".js-goods-link-card");!y&&m&&m.setAttribute("style","cursor: default;")}},showOrderForm:function(e){var r=this;require(["jquery","U","orderForm"],function(t,o,n){var i=t(e),a=o.orderFormUrl.check(t(".js-goods-popup-link",i).attr("href"));return null!==a&&r.oFormCanBeOpened?(r.oFormCanBeOpened=!1,void n.open(a,r.getOrderFormData(o,i),function(){setTimeout(function(){r.oFormCanBeOpened=!0,e.removeAttribute("data-is-disabled-access")},500)})):void e.removeAttribute("data-is-disabled-access")})},addEvents:function(e){var r=this;if(!window.constructorMode){var t=document.getElementById(e);if(!t)throw new Error("Widget is not founded");for(var o=t.querySelectorAll(".js-goods-popup-link"),n=0;n<o.length;n++)o[n].addEventListener("click",function(e){if(t.dataset.isDisabledAccess)return e.preventDefault(),void e.stopPropagation();var o=/#=.{2}-.{2}=/i;o.test(e.currentTarget.href)&&(t.dataset.isDisabledAccess=!0,"function"==typeof window.requireFullConfOnce?window.requireFullConfOnce(function(){r.showOrderForm(t)}):r.showOrderForm(t),e.stopPropagation(),e.preventDefault())});t.addEventListener("click",function(e){var r=e.target,t=e.currentTarget,n=t.querySelector(".js-goods-link-card");n&&o.length&&"A"!==r.tagName&&o[0].click()},!1)}},getOrderFormData:function(e,r){var t=e.escapeHtml(r.find(".ul-goods-view-title").text());return t?"<h3>".concat(t,"</h3>"):t},initIcon:function(e){var r=e.dataset.iconSet;if(r)return window.constructorMode||!window.cache.isNewRequireConf?void window.require(["icon-set-loader"],function(t){t.loadIconSet(r,function(){e.setAttribute("data-is-icon-font-loaded","true")})}):void(r&&e.setAttribute("data-is-icon-font-loaded","true"))}}});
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
