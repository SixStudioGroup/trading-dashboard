(function(){try{var d=JSON.parse(localStorage.getItem('sc300Display')||'{}');
document.documentElement.setAttribute('data-theme',d.theme||'auto');
document.documentElement.style.setProperty('--fs',(d.size||100)+'%');}catch(e){}})();
