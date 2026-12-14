"use strict";define("widget-button-view",["nf","i18n"],function(e,o){var r=!(window.constructorMode||window.previewMode||window.backupPreviewMode);return{isAllowedToGo:!0,init:function(){},open:function(e){var o=this;window.localStorage&&document.referrer&&!localStorage.getItem("firstReferrer")&&localStorage.setItem("firstReferrer",document.referrer),"function"==typeof window.requireFullConfOnce?window.requireFullConfOnce(function(){o.addEvents(e)}):this.addEvents(e);var r=document.querySelector("#".concat(e,'.ul-w-button a[href="/shop/order/success"]'));return r?"function"==typeof window.requireFullConfOnce?void window.requireFullConfOnce(function(){o.getShopButtonData(r)}):void this.getShopButtonData(r):void 0},getShopButtonData:function(e){(window.previewMode||window.backupPreviewMode)&&(e.setAttribute("href",""),e.dataset.previewHref="/__shop_order_success");var o=e.getAttribute("href")||e.dataset.previewHref;"/shop/order/success"!==o&&"/__shop_order_success"!==o||require(["jquery","shop/navigation"],function(o,t){r&&o.ajax({url:t.getUrl("shopAvailability",r),type:"GET",contentType:"application/json"}).done(function(o){o[1].isAvailable||(e.dataset.isDisabled=!0)})})},addEvents:function(e){var o=this;if(!window.constructorMode){var r=document.querySelector("#".concat(e,".ul-w-button a"));r&&r.addEventListener("click",function(e){o.isAllowedToGo=!0,(e.cancelBubble||e.defaultPrevented)&&(o.isAllowedToGo=!1),e.preventDefault(),o.eventActions(e,r)})}},eventActions:function(t,n){var i=this;require(["jquery","U","shop/navigation","goals/handlers"],function(a,s,d,c){var u=a(n),l=c.getHandlerFunction(u.data("goalsData"));l();var f=u.attr("href")||u.attr("data-preview-href"),w=s.orderFormUrl.check(f);("/shop/order/success"===f||"/__shop_order_success"===f||u.attr("data-is-disabled"))&&(i.isAllowedToGo=!1,u.attr("data-is-disabled",!0),require(["shop/checkoutAPI","shop/cartAPI"],function(t,n){t.checkout(r,function(t){if(t)if(u.removeAttr("data-is-disabled"),t.limit&&!u.attr("show-error")){u.attr("show-error",!0);var i=a("<p>".concat(t.message,"</p>")).appendTo(u.parent());setTimeout(function(){return i.fadeOut(1e3,function(){return u.removeAttr("show-error")})},5e3)}else["email not valid","phone not valid","register order error","Validation Error","Products Error"].includes(t.message)?e.notify(o("dashboard.orderFormErrors.".concat(t.message)),"error"):"No form received from server"!==t.message&&e.notify(o("dashboard.common.error happened"),"error");else n.clear(),r||d.goTo("orderSuccess",{isPublishedMode:r,replace:!0})})})),null!=w&&i.isAllowedToGo&&(i.isAllowedToGo=!1,u.css({"pointer-events":"none"}),require(["orderForm"],function(e){a(document).trigger("openButtonOrderForm"),e.open(w,null,function(){u.css({"pointer-events":""}),a(document).trigger("closeButtonOrderForm")})})),i.isAllowedToGo&&!window.previewMode&&window.open(t.target.href,t.target.getAttribute("target"))})}}});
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
