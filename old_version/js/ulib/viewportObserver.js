"use strict";window.viewportObserver={containers:[],addContainerNode:function(t,e){t.addEventListener("inviewport",e),this.containers.push(t),this.checkViewport()},addContainers:function(t,e){var n=[];try{n=Array.prototype.slice.call(window.document.querySelectorAll(t))}catch(i){console.log("viewportObserver Error:",i)}n.length&&(n.forEach(function(t){t.addEventListener("inviewport",e)}),this.containers=this.containers.concat(n),this.checkViewport())},showContainer:function(t){t.showed||(t.showed=!0,t.dispatchEvent(new Event("inviewport")))},checkViewport:function(){var t=this;t.containers.forEach(function(e){t.isElementInViewport(e)&&t.showContainer(e)})},addEvents:function(){var t=this,e=t.limiter(t.checkViewport,100);window.addEventListener("scroll",function(){e.call(t)})},limiter:function(t,e){var n=null;return e||(e=300),function(){var i=this,o=arguments;clearTimeout(n),n=setTimeout(function(){t.apply(i,o)},e)}},isElementInViewport:function(t){var e=arguments.length>1&&void 0!==arguments[1]?arguments[1]:50,n=t.getBoundingClientRect(),i=window.innerHeight||document.documentElement.clientHeight,o=n.top-e<=i&&n.top+n.height+e>=0;return o}},window.viewportObserver.addEvents();
//# sourceMappingURL=viewportObserver.js.map

//# sourceMappingURL=viewportObserver.js.map

//# sourceMappingURL=viewportObserver.js.map

//# sourceMappingURL=viewportObserver.js.map

//# sourceMappingURL=viewportObserver.js.map

//# sourceMappingURL=viewportObserver.js.map

//# sourceMappingURL=viewportObserver.js.map

//# sourceMappingURL=viewportObserver.js.map

//# sourceMappingURL=viewportObserver.js.map

//# sourceMappingURL=viewportObserver.js.map

//# sourceMappingURL=viewportObserver.js.map

//# sourceMappingURL=viewportObserver.js.map

//# sourceMappingURL=viewportObserver.js.map

//# sourceMappingURL=viewportObserver.js.map

//# sourceMappingURL=viewportObserver.js.map

//# sourceMappingURL=viewportObserver.js.map

//# sourceMappingURL=viewportObserver.js.map

//# sourceMappingURL=viewportObserver.js.map

//# sourceMappingURL=viewportObserver.js.map

//# sourceMappingURL=viewportObserver.js.map

//# sourceMappingURL=viewportObserver.js.map

//# sourceMappingURL=viewportObserver.js.map

//# sourceMappingURL=viewportObserver.js.map

//# sourceMappingURL=viewportObserver.js.map

//# sourceMappingURL=viewportObserver.js.map

//# sourceMappingURL=viewportObserver.js.map

//# sourceMappingURL=viewportObserver.js.map

//# sourceMappingURL=viewportObserver.js.map

//# sourceMappingURL=viewportObserver.js.map

//# sourceMappingURL=viewportObserver.js.map

//# sourceMappingURL=viewportObserver.js.map

//# sourceMappingURL=viewportObserver.js.map

//# sourceMappingURL=viewportObserver.js.map

//# sourceMappingURL=viewportObserver.js.map

//# sourceMappingURL=viewportObserver.js.map

//# sourceMappingURL=viewportObserver.js.map

//# sourceMappingURL=viewportObserver.js.map

//# sourceMappingURL=viewportObserver.js.map

//# sourceMappingURL=viewportObserver.js.map

//# sourceMappingURL=viewportObserver.js.map

//# sourceMappingURL=viewportObserver.js.map

//# sourceMappingURL=viewportObserver.js.map

//# sourceMappingURL=viewportObserver.js.map

//# sourceMappingURL=viewportObserver.js.map

//# sourceMappingURL=viewportObserver.js.map

//# sourceMappingURL=viewportObserver.js.map

//# sourceMappingURL=viewportObserver.js.map

//# sourceMappingURL=viewportObserver.js.map

//# sourceMappingURL=viewportObserver.js.map

//# sourceMappingURL=viewportObserver.js.map

//# sourceMappingURL=viewportObserver.js.map

//# sourceMappingURL=viewportObserver.js.map

//# sourceMappingURL=viewportObserver.js.map

//# sourceMappingURL=viewportObserver.js.map

//# sourceMappingURL=viewportObserver.js.map

//# sourceMappingURL=viewportObserver.js.map

//# sourceMappingURL=viewportObserver.js.map
