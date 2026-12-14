"use strict";define("widget-downloadFile-view",["jquery","U","icon-set-loader","goals/handlers"],function(t,n,o,e){var i=Object.create({name:"downloadFile-view",opened:!1,init:function(){n.params.isULanding&&!n.constructor.isConstructor&&t(document).on("click",".ul-w-downloadFile-showButton",function(){var o=t(this).closest(".ul-widget"),i=o.data("goalsData"),a=e.getHandlerFunction(i),r="";window.localStorage&&(r=localStorage.getItem("firstReferrer")),t.ajax({url:n.sprintf("/old_version/api/stats/lead?site={site}&action=button",[n.params.site]),type:"POST",data:JSON.stringify({referrer:r}),contentType:"application/json"}).done(function(){a()})})},open:function(n){var o=this,e=t("#"+n);return this.opened||(this.init(n),this.opened=!0),e&&0!=e.length?void o.initIcon(e):void console.log("el not found: "+n)},_close:function(){},initIcon:function(t){var n=t.data("iconSet"),e=t.data("isIconShown");e!==!1&&o.loadIconSet(n,function(){t.attr("data-is-icon-font-loaded","true")})},destroy:function(n){t("#"+n).remove()}});return i});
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
