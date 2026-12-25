(function(){
  var bar=document.getElementById('bar');
  var tabs=[].slice.call(document.querySelectorAll('.dtab'));
  var domains=[].slice.call(document.querySelectorAll('.domain'));
  var current=null;
  function onScroll(){
    if(!current)return;
    var h=document.documentElement.scrollHeight-window.innerHeight,pct=h>0?Math.min(1,window.scrollY/h):0;
    bar.style.width=(pct*100)+'%';
    current.querySelector('.rprog .track>i').style.width=(pct*100)+'%';
    current.querySelector('.rprog>span').textContent='読了 '+Math.round(pct*100)+'%';
    var links=[].slice.call(current.querySelectorAll('.rnav a')),idx=0;
    links.forEach(function(a,i){var s=document.querySelector(a.getAttribute('href'));if(s&&s.getBoundingClientRect().top<=window.innerHeight*0.32)idx=i;});
    links.forEach(function(a,i){a.classList.toggle('active',i===idx);});
    try{localStorage.setItem('pmp-scroll-'+current.dataset.domain,window.scrollY);}catch(e){}
  }
  function activate(n){
    domains.forEach(function(d){var on=d.dataset.domain===String(n);d.classList.toggle('active',on);if(on)current=d;});
    tabs.forEach(function(t){var on=t.dataset.go===String(n);t.classList.toggle('active',on);t.setAttribute('aria-selected',on);});
    try{localStorage.setItem('pmp-domain',n);}catch(e){}
  }
  function openHash(hash){
    var el=hash.length>1&&document.getElementById(hash.slice(1)),dom=el&&el.closest('.domain');
    if(!dom)return false;
    activate(dom.dataset.domain);el.scrollIntoView({behavior:'auto'});onScroll();return true;
  }
  tabs.forEach(function(t){t.addEventListener('click',function(){
    activate(t.dataset.go);
    var y=0;try{y=+localStorage.getItem('pmp-scroll-'+t.dataset.go)||0;}catch(e){}
    window.scrollTo({top:y,behavior:'auto'});onScroll();
  });});
  document.addEventListener('click',function(e){
    var opt=e.target.closest('.qopt');
    if(opt){
      var q=opt.closest('.quizq');if(q.classList.contains('done'))return;
      q.classList.add('done');
      [].forEach.call(q.querySelectorAll('.qopt'),function(o){if(o.hasAttribute('data-correct'))o.classList.add('correct');else if(o===opt)o.classList.add('wrong');o.setAttribute('aria-disabled','true');});
      return;
    }
    var a=e.target.closest('a[href^="#"]');
    if(a&&openHash(a.getAttribute('href'))){e.preventDefault();history.replaceState(null,'',a.getAttribute('href'));}
  });
  window.addEventListener('scroll',onScroll,{passive:true});
  window.addEventListener('hashchange',function(){openHash(location.hash);});
  if(!openHash(location.hash)){
    var n='0';try{n=localStorage.getItem('pmp-domain')||'0';}catch(e){}
    activate(/^[0-3]$/.test(n)?n:'0');onScroll();
  }
})();
