/* Headers: parallax; home also has a drifting network. All pages: fade in on scroll. */
(function(){
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){
      if(e.isIntersecting){e.target.classList.add('in-view');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});
    document.querySelectorAll('main h2, main h3, main section > p, main section > ol, .news-item, .pub, .sw article, .video, .links, .icons').forEach(function(el){
      if(!el.parentElement.closest('.rv') && el.getBoundingClientRect().top>innerHeight*.9){el.classList.add('rv');io.observe(el)}});
  }

  var hero=document.querySelector('.hero[data-motion]'); if(!hero) return;
  var net=hero.hasAttribute('data-net'), cv=document.createElement('canvas'); cv.setAttribute('aria-hidden','true'); if(net) hero.prepend(cv);
  var c=cv.getContext('2d'), text=hero.querySelector('.in'), W, H, mx=0, my=0, sx=0, sy=0, seen=true;
  var nodes=[], colors=['#fff','#fff','#a45cff','#2fc4c2','#ffb33b'];
  function rnd(a,b){return a+Math.random()*(b-a)}
  // kept to the left and lower part of the photo, away from the face
  for(var i=0;net&&i<60;i++){var low=i%3==0;
    nodes.push({x:low?rnd(0,1):rnd(0,.55), y:low?rnd(.75,1):rnd(0,1), z:rnd(.3,1), p:rnd(0,6.3), col:colors[i%colors.length]});}
  function size(){var d=Math.min(2,devicePixelRatio||1); W=hero.clientWidth; H=hero.clientHeight;
    cv.width=W*d; cv.height=H*d; c.setTransform(d,0,0,d,0,0)}
  size(); addEventListener('resize',size);
  addEventListener('pointermove',function(e){mx=e.clientX/innerWidth-.5; my=e.clientY/innerHeight-.5});
  if('IntersectionObserver' in window) new IntersectionObserver(function(es){seen=es[0].isIntersecting}).observe(hero);
  var pos=hero.style.backgroundPosition.split(',').pop().trim().split(' ')[1]||'50%';
  function frame(now){
    requestAnimationFrame(frame); if(!seen) return;
    var t=now/1000, s=Math.max(0,scrollY); sx+=(mx-sx)*.05; sy+=(my-sy)*.05;
    hero.style.backgroundPosition='center top, center calc('+pos+' + '+(s*.4)+'px)';
    text.style.transform='translateY('+(s*.2)+'px)'; text.style.opacity=Math.max(0,1-s/(H*.9));
    c.clearRect(0,0,W,H);
    var P=nodes.map(function(n){return [n.x*W+Math.sin(t*.3+n.p)*14*n.z-sx*50*n.z, n.y*H+Math.cos(t*.25+n.p)*14*n.z-sy*35*n.z-s*.25*n.z]});
    var reach=Math.min(150,W*.2);
    for(var i=0;i<P.length;i++) for(var j=i+1;j<P.length;j++){
      var d=Math.hypot(P[i][0]-P[j][0],P[i][1]-P[j][1]); if(d>reach) continue;
      c.strokeStyle='rgba(255,255,255,'+(.3*(1-d/reach))+')'; c.beginPath(); c.moveTo(P[i][0],P[i][1]); c.lineTo(P[j][0],P[j][1]); c.stroke()}
    nodes.forEach(function(n,i){c.globalAlpha=.25+.55*n.z; c.fillStyle=n.col; c.beginPath(); c.arc(P[i][0],P[i][1],1.5+3*n.z,0,6.3); c.fill()});
    c.globalAlpha=1;
  }
  requestAnimationFrame(frame);
})();
