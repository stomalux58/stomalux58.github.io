"use strict";define("ulErrorHandler",["jquery","eventDispatcher","error-stack-parser"],function(r,t,o){var e=5,n=function(r){t.apply(this,{}),this._url=r,this.isDevelopmentMode=window.developmentMode,this.errorSendCount=0,this.init()};return n.prototype=Object.create(t.prototype),n.prototype.constructor=t,n.prototype.init=function(){this.registerEvent("onWindowError"),this.registerEvent("onAjaxError"),this.registerEvent("sendError"),this.initWindowError(),this.initRequireError(),this.initAjaxError(),this.initOtherError()},n.prototype.initWindowError=function(){var r=this;window.onerror=function(t,e,n,i,s){r.dispatchEvent("onWindowError",{msg:t,url:e,line:n,col:i,error:s});var p=null;try{p=s?o.parse(s):null}catch(d){}r._sendErrorOnServer({type:"runtime error",msg:t,stack:p},s)}},n.prototype.initRequireError=function(){require.onError=function(r){throw r}},n.prototype.initAjaxError=function(){var t=this;r(document).ajaxError(function(r,o,e,n){return e.url.match(/\/admin\/reg_day/)?(r.preventDefault(),!1):(t.dispatchEvent("onAjaxError",{event:r,jqXHR:o,ajaxSettings:e,errorThrown:n}),void t._sendErrorOnServer({type:"ajax error",msg:n,status:o.status,method:e.type,url:e.url,body:e.data},new Error(n)))})},n.prototype.initOtherError=function(){},n.prototype.sendErrorOnServer=function(r){this._sendErrorOnServer(r)},n.prototype._sendErrorOnServer=function(r,t){this.dispatchEvent("sendError",r),this.isDevelopmentMode||window.browserSupportIgnored||this.errorSendCount>e||(window.dispatch&&window.actions.reportError&&window.dispatch(window.actions.reportError(t||r)),++this.errorSendCount)},n});
//# sourceMappingURL=ulErrorHandler.js.map

//# sourceMappingURL=ulErrorHandler.js.map

//# sourceMappingURL=ulErrorHandler.js.map

//# sourceMappingURL=ulErrorHandler.js.map

//# sourceMappingURL=ulErrorHandler.js.map

//# sourceMappingURL=ulErrorHandler.js.map

//# sourceMappingURL=ulErrorHandler.js.map

//# sourceMappingURL=ulErrorHandler.js.map

//# sourceMappingURL=ulErrorHandler.js.map

//# sourceMappingURL=ulErrorHandler.js.map

//# sourceMappingURL=ulErrorHandler.js.map

//# sourceMappingURL=ulErrorHandler.js.map

//# sourceMappingURL=ulErrorHandler.js.map

//# sourceMappingURL=ulErrorHandler.js.map

//# sourceMappingURL=ulErrorHandler.js.map

//# sourceMappingURL=ulErrorHandler.js.map

//# sourceMappingURL=ulErrorHandler.js.map

//# sourceMappingURL=ulErrorHandler.js.map

//# sourceMappingURL=ulErrorHandler.js.map

//# sourceMappingURL=ulErrorHandler.js.map

//# sourceMappingURL=ulErrorHandler.js.map

//# sourceMappingURL=ulErrorHandler.js.map

//# sourceMappingURL=ulErrorHandler.js.map

//# sourceMappingURL=ulErrorHandler.js.map

//# sourceMappingURL=ulErrorHandler.js.map

//# sourceMappingURL=ulErrorHandler.js.map

//# sourceMappingURL=ulErrorHandler.js.map

//# sourceMappingURL=ulErrorHandler.js.map

//# sourceMappingURL=ulErrorHandler.js.map

//# sourceMappingURL=ulErrorHandler.js.map

//# sourceMappingURL=ulErrorHandler.js.map

//# sourceMappingURL=ulErrorHandler.js.map

//# sourceMappingURL=ulErrorHandler.js.map

//# sourceMappingURL=ulErrorHandler.js.map

//# sourceMappingURL=ulErrorHandler.js.map

//# sourceMappingURL=ulErrorHandler.js.map

//# sourceMappingURL=ulErrorHandler.js.map

//# sourceMappingURL=ulErrorHandler.js.map

//# sourceMappingURL=ulErrorHandler.js.map

//# sourceMappingURL=ulErrorHandler.js.map

//# sourceMappingURL=ulErrorHandler.js.map

//# sourceMappingURL=ulErrorHandler.js.map

//# sourceMappingURL=ulErrorHandler.js.map

//# sourceMappingURL=ulErrorHandler.js.map

//# sourceMappingURL=ulErrorHandler.js.map

//# sourceMappingURL=ulErrorHandler.js.map

//# sourceMappingURL=ulErrorHandler.js.map

//# sourceMappingURL=ulErrorHandler.js.map

//# sourceMappingURL=ulErrorHandler.js.map

//# sourceMappingURL=ulErrorHandler.js.map

//# sourceMappingURL=ulErrorHandler.js.map

//# sourceMappingURL=ulErrorHandler.js.map

//# sourceMappingURL=ulErrorHandler.js.map

//# sourceMappingURL=ulErrorHandler.js.map

//# sourceMappingURL=ulErrorHandler.js.map

//# sourceMappingURL=ulErrorHandler.js.map

//# sourceMappingURL=ulErrorHandler.js.map
