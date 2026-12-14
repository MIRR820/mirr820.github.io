(function(){var d=document,r=d.documentElement,all=function(s){return Array.prototype.slice.call(d.querySelectorAll(s))};
var top=d.querySelector('.top'),menu=d.querySelector('.menu'),bg=d.querySelector('.burger'),th=d.querySelector('.theme');
function sc(){top.classList.toggle('on',scrollY>8)}sc();addEventListener('scroll',sc,{passive:true});
bg.onclick=function(){bg.setAttribute('aria-expanded',menu.classList.toggle('open'))};
menu.onclick=function(e){if(e.target.closest('a')){menu.classList.remove('open');bg.setAttribute('aria-expanded',false)}};
th.onclick=function(){var k=r.dataset.theme!=='dark';if(k)r.dataset.theme='dark';else delete r.dataset.theme;try{localStorage.setItem('theme',k?'dark':'light')}catch(e){}};
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(a){a.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{rootMargin:'0px 0px -5% 0px'});all('.rv').forEach(function(x){io.observe(x)})}else all('.rv').forEach(function(x){x.classList.add('in')});
all('[data-f]').forEach(function(b){b.onclick=function(){all('[data-f]').forEach(function(x){x.setAttribute('aria-pressed',x===b)});all('[data-g]').forEach(function(c){c.hidden=b.dataset.f!=='all'&&c.dataset.g!==b.dataset.f})}})})();
