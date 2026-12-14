"use strict";function _typeof(e){"@babel/helpers - typeof";return(_typeof="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e})(e)}!function(e,t){"function"==typeof define&&define.amd?define(t):"object"===("undefined"==typeof module?"undefined":_typeof(module))&&module.exports?module.exports=t():e.Rellax=t()}(void 0,function(){var e=function t(e,o){var n=Object.create(t.prototype),r=0,i=0,s=[],l=!1,u=window.requestAnimationFrame||window.webkitRequestAnimationFrame||window.mozRequestAnimationFrame||window.msRequestAnimationFrame||window.oRequestAnimationFrame||function(e){setTimeout(e,1e3/60)},a=(window.transformProp||function(){var e=document.createElement("div");if(null==e.style.transform){var t=["Webkit","Moz","ms"];for(var o in t)if(void 0!==e.style[t[o]+"Transform"])return t[o]+"Transform"}return"transform"}(),function(e,t,o){return t>=e?t:e>=o?o:e});n.options={speed:-2,center:!1,round:!0,scrollContainer:null,callback:function(){}},o&&Object.keys(o).forEach(function(e){n.options[e]=o[e]}),n.options.speed=a(n.options.speed,-10,10),e||(e=".rellax");var c=document.querySelectorAll(e);if(!(c.length>0))throw new Error("The elements you're trying to select don't exist.");n.elems=c;var d=function(){b()},f=function(){i=window.innerHeight,m();for(var e=0;e<n.elems.length;e++){var t=p(n.elems[e]);s.push(t)}window.addEventListener("resize",d),w(),b()},p=function(e){var t=e.getAttribute("data-rellax-percentage"),o=e.getAttribute("data-rellax-speed"),r=e.getAttribute("data-rellax-zindex")||0,s=t||n.options.center?window.pageYOffset||document.documentElement.scrollTop||document.body.scrollTop:0,l=s+e.getBoundingClientRect().top,u=e.clientHeight||e.offsetHeight||e.scrollHeight,c=t?t:(s-l+i)/(u+i);n.options.center&&(c=.5);var d=o?a(o,-10,10):n.options.speed;(t||n.options.center)&&(d=a(o||n.options.speed,-5,5));var f=y(c,d),p=e.style.cssText,m="";if(p.indexOf("transform")>=0){var w=p.indexOf("transform"),b=p.slice(w),v=b.indexOf(";");m=v?" "+b.slice(11,v).replace(/\s/g,""):" "+b.slice(11).replace(/\s/g,"")}return{base:f,top:l,height:u,speed:d,style:p,transform:m,zindex:r}},m=function(){var e=r,t=n.options.scrollContainer;return r=t?document.querySelector(t).scrollTop:void 0!==window.pageYOffset?window.pageYOffset:(document.documentElement||document.body.parentNode||document.body).scrollTop,e!=r},y=function(e,t){var o=t*(100*(1-e));return n.options.round?Math.round(10*o)/10:o},w=function v(){m()&&l===!1&&b(),u(v)},b=function(){for(var e=0;e<n.elems.length;e++){var t=(r-s[e].top+i)/(s[e].height+i),o=y(t,s[e].speed)-s[e].base;s[e].zindex;n.elems[e].style.setProperty("background-position-y",o+"px","important")}n.options.callback(o)};return n.destroy=function(){l=!0,window.removeEventListener("resize",d)},setTimeout(f,300),n};return e});
//# sourceMappingURL=parallax-rellax.js.map

//# sourceMappingURL=parallax-rellax.js.map

//# sourceMappingURL=parallax-rellax.js.map

//# sourceMappingURL=parallax-rellax.js.map

//# sourceMappingURL=parallax-rellax.js.map

//# sourceMappingURL=parallax-rellax.js.map

//# sourceMappingURL=parallax-rellax.js.map

//# sourceMappingURL=parallax-rellax.js.map

//# sourceMappingURL=parallax-rellax.js.map

//# sourceMappingURL=parallax-rellax.js.map

//# sourceMappingURL=parallax-rellax.js.map

//# sourceMappingURL=parallax-rellax.js.map

//# sourceMappingURL=parallax-rellax.js.map

//# sourceMappingURL=parallax-rellax.js.map

//# sourceMappingURL=parallax-rellax.js.map

//# sourceMappingURL=parallax-rellax.js.map

//# sourceMappingURL=parallax-rellax.js.map

//# sourceMappingURL=parallax-rellax.js.map

//# sourceMappingURL=parallax-rellax.js.map

//# sourceMappingURL=parallax-rellax.js.map

//# sourceMappingURL=parallax-rellax.js.map

//# sourceMappingURL=parallax-rellax.js.map

//# sourceMappingURL=parallax-rellax.js.map

//# sourceMappingURL=parallax-rellax.js.map

//# sourceMappingURL=parallax-rellax.js.map

//# sourceMappingURL=parallax-rellax.js.map

//# sourceMappingURL=parallax-rellax.js.map

//# sourceMappingURL=parallax-rellax.js.map

//# sourceMappingURL=parallax-rellax.js.map

//# sourceMappingURL=parallax-rellax.js.map

//# sourceMappingURL=parallax-rellax.js.map

//# sourceMappingURL=parallax-rellax.js.map

//# sourceMappingURL=parallax-rellax.js.map

//# sourceMappingURL=parallax-rellax.js.map

//# sourceMappingURL=parallax-rellax.js.map

//# sourceMappingURL=parallax-rellax.js.map

//# sourceMappingURL=parallax-rellax.js.map

//# sourceMappingURL=parallax-rellax.js.map

//# sourceMappingURL=parallax-rellax.js.map

//# sourceMappingURL=parallax-rellax.js.map

//# sourceMappingURL=parallax-rellax.js.map

//# sourceMappingURL=parallax-rellax.js.map

//# sourceMappingURL=parallax-rellax.js.map

//# sourceMappingURL=parallax-rellax.js.map

//# sourceMappingURL=parallax-rellax.js.map

//# sourceMappingURL=parallax-rellax.js.map

//# sourceMappingURL=parallax-rellax.js.map

//# sourceMappingURL=parallax-rellax.js.map

//# sourceMappingURL=parallax-rellax.js.map

//# sourceMappingURL=parallax-rellax.js.map

//# sourceMappingURL=parallax-rellax.js.map

//# sourceMappingURL=parallax-rellax.js.map

//# sourceMappingURL=parallax-rellax.js.map

//# sourceMappingURL=parallax-rellax.js.map

//# sourceMappingURL=parallax-rellax.js.map

//# sourceMappingURL=parallax-rellax.js.map

//# sourceMappingURL=parallax-rellax.js.map
