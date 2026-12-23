/* Product list: pick items, then carry them to the quotation form in the link. Nothing is stored on the device. */
(function(){
  var bar=document.getElementById('lst'),picked=[];if(!bar)return;
  var txt=bar.querySelector('p'),go=bar.querySelector('a'),base=go.getAttribute('href'),btns=[].slice.call(document.querySelectorAll('[data-item]')),MAX=40;
  function paint(){
    btns.forEach(function(b){var on=picked.indexOf(b.dataset.item)>-1;b.setAttribute('aria-pressed',on);if(b.classList.contains('add'))b.textContent=on?'Added':'Add to list'});
    txt.textContent=picked.length===1?'1 item on your list':picked.length+' items on your list'+(picked.length>=MAX?' (the most one enquiry can hold)':'');
    bar.classList.toggle('show',picked.length>0);
    // carry the list to the tile designs page and back, as well as to the form
    var q=picked.length?'items='+encodeURIComponent(picked.join('|')):'';
    go.setAttribute('href',base+(q?'&'+q:''));
    [].forEach.call(document.querySelectorAll('main a[href^="/products"]'),function(a){var h=a.getAttribute('href').split('#'),p=h[0].split('?')[0];a.setAttribute('href',p+(q?'?'+q:'')+(h[1]?'#'+h[1]:''))});
  }
  btns.forEach(function(b){b.addEventListener('click',function(){var i=picked.indexOf(b.dataset.item);if(i>-1)picked.splice(i,1);else if(picked.length<MAX)picked.push(b.dataset.item);paint()})});
  bar.querySelector('button').addEventListener('click',function(){picked=[];paint()});
  var pre=new URLSearchParams(location.search).get('items');if(pre)picked=pre.split('|').filter(Boolean).slice(0,MAX);
  [].forEach.call(document.querySelectorAll('[data-more]'),function(b){b.addEventListener('click',function(){b.parentNode.previousElementSibling.classList.remove('cut');b.parentNode.remove()})});
  // category bar follows the page
  var nav=document.querySelector('.pd-nav div'),links=nav?[].slice.call(nav.children):[];
  if(links.length&&'IntersectionObserver' in window){var io=new IntersectionObserver(function(en){en.forEach(function(e){if(!e.isIntersecting)return;links.forEach(function(l){var on=l.getAttribute('href')==='#'+e.target.id;l.classList.toggle('on',on);if(on)nav.scrollTo({left:l.offsetLeft-nav.clientWidth/2+l.clientWidth/2})})})},{rootMargin:'-30% 0px -65% 0px'});
    [].forEach.call(document.querySelectorAll('.pd'),function(s){io.observe(s)})}
  paint();
})();
