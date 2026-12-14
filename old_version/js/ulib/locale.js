"use strict";define("locale",["jquery","json!i18n-config","_","cookie"],function(e,n,a){var t,o,i,r=Object.keys(n.locales),g=e("html"),l=g.attr("lang")||n.defaultBrowserLang,c=!0,s=l,u=g.attr("siteLang"),f=g.attr("lang")||null;t=navigator.languages?navigator.languages[0]:navigator.language;var d=window.location.pathname,w=d.match(/^\/(\w{2})\//);return w&&-1!==r.indexOf(w[1])&&(s=w[1],c=!1),c&&t&&-1!==r.indexOf(t)?s=t:c&&t&&t.length>2&&(i=t.split("-")[0].toLowerCase(),-1!==r.indexOf(i)&&(s=i)),u&&-1!==r.indexOf(u)?(s=u,c=!1):f&&-1!==r.indexOf(f)&&(s=f,c=!1),c&&(o=e.cookie(n.cookie),o&&-1!==r.indexOf(o)&&(s=o)),{get:function(){return s},getUserLang:function(){return f},set:function(t,o){var i=Date.now()+31536e6;e.cookie(n.cookie,t,a.extend({},{expires:new Date(i),path:"/"})),o&&window.location.reload()}}});
//# sourceMappingURL=locale.js.map

//# sourceMappingURL=locale.js.map

//# sourceMappingURL=locale.js.map

//# sourceMappingURL=locale.js.map

//# sourceMappingURL=locale.js.map

//# sourceMappingURL=locale.js.map

//# sourceMappingURL=locale.js.map

//# sourceMappingURL=locale.js.map

//# sourceMappingURL=locale.js.map

//# sourceMappingURL=locale.js.map

//# sourceMappingURL=locale.js.map

//# sourceMappingURL=locale.js.map

//# sourceMappingURL=locale.js.map

//# sourceMappingURL=locale.js.map

//# sourceMappingURL=locale.js.map

//# sourceMappingURL=locale.js.map

//# sourceMappingURL=locale.js.map

//# sourceMappingURL=locale.js.map

//# sourceMappingURL=locale.js.map

//# sourceMappingURL=locale.js.map

//# sourceMappingURL=locale.js.map

//# sourceMappingURL=locale.js.map

//# sourceMappingURL=locale.js.map

//# sourceMappingURL=locale.js.map

//# sourceMappingURL=locale.js.map

//# sourceMappingURL=locale.js.map

//# sourceMappingURL=locale.js.map

//# sourceMappingURL=locale.js.map

//# sourceMappingURL=locale.js.map

//# sourceMappingURL=locale.js.map

//# sourceMappingURL=locale.js.map

//# sourceMappingURL=locale.js.map

//# sourceMappingURL=locale.js.map

//# sourceMappingURL=locale.js.map

//# sourceMappingURL=locale.js.map

//# sourceMappingURL=locale.js.map

//# sourceMappingURL=locale.js.map

//# sourceMappingURL=locale.js.map

//# sourceMappingURL=locale.js.map

//# sourceMappingURL=locale.js.map

//# sourceMappingURL=locale.js.map

//# sourceMappingURL=locale.js.map

//# sourceMappingURL=locale.js.map

//# sourceMappingURL=locale.js.map

//# sourceMappingURL=locale.js.map

//# sourceMappingURL=locale.js.map

//# sourceMappingURL=locale.js.map

//# sourceMappingURL=locale.js.map

//# sourceMappingURL=locale.js.map

//# sourceMappingURL=locale.js.map

//# sourceMappingURL=locale.js.map

//# sourceMappingURL=locale.js.map

//# sourceMappingURL=locale.js.map

//# sourceMappingURL=locale.js.map

//# sourceMappingURL=locale.js.map

//# sourceMappingURL=locale.js.map

//# sourceMappingURL=locale.js.map
