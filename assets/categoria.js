// Páginas de categoría (/plafones/…): contador de visitas propio, el mismo de la tienda y las fichas (sin cookies ni datos personales)
(function(){
  if(!/^(www\.)?carmolamp\.com$/.test(location.hostname))return;
  var p=location.pathname.replace(/^\/|\/(index\.html)?$/g,''),dentro=/^https:\/\/(www\.)?carmolamp\.com(\/|$)/.test(document.referrer);
  var cuenta=function(d){try{navigator.sendBeacon('https://carmolamp-stats.josugarciandia.workers.dev/hit',JSON.stringify(d));}catch(x){}};
  cuenta(dentro?{t:'vista',p:p}:{t:'vista',p:p,e:1,r:document.referrer});
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a[href]');if(!a)return;var u=a.getAttribute('href')||'';
    if(/wa\.me/.test(u))cuenta({t:'wa',p:p});else if(u.indexOf('tel:')===0)cuenta({t:'tel',p:p});
  },true);
})();
