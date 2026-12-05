(()=>{'use strict';
function path(value){let p=value.replace(/\/index\.html?$/i,'/');return p.replace(/\/+$/,'')||'/'}
function update(){const current=path(location.pathname);for(const selector of ['.gold-nav','#bc-menu']){const links=[...document.querySelectorAll(selector+' a[href]')];let best='',exact=false;for(const a of links){a.classList.remove('banda-current');a.removeAttribute('aria-current');const u=new URL(a.getAttribute('href'),location.href);if(u.origin!==location.origin)continue;const target=path(u.pathname);if(target===current||(target!=='/'&&current.startsWith(target+'/'))){if(target.length>best.length){best=target;exact=target===current}}}for(const a of links){const u=new URL(a.getAttribute('href'),location.href);if(u.origin===location.origin&&best&&path(u.pathname)===best){a.classList.add('banda-current');a.setAttribute('aria-current',exact?'page':'location')}}}}
update();addEventListener('popstate',update);
})();
