/* Arsène Genet Sauvage — scripts communs */
// ---- grain animé du fond ----
(function(){
  var c=document.getElementById('grain'); if(!c) return;
  var W=800,H=450; c.width=W; c.height=H;
  var x=c.getContext('2d'),img=x.createImageData(W,H),px=new Uint32Array(img.data.buffer);
  function draw(){
    var n=px.length,seed=(Math.random()*4294967295)>>>0||1;
    for(var i=0;i<n;i++){
      seed^=seed<<13;seed>>>=0;seed^=seed>>>17;seed^=seed<<5;seed>>>=0;
      var g=seed&3;
      if((seed>>>8&2047)>2042)g=18+(seed>>>18&23);
      px[i]=(255<<24)|(g<<16)|(g<<8)|g;
    }
    x.putImageData(img,0,0);
  }
  draw();
  if(!window.matchMedia('(prefers-reduced-motion:reduce)').matches){
    var last=0;
    (function loop(t){ if(t-last>90){draw();last=t;} requestAnimationFrame(loop); })(0);
  }
})();

// ---- vidéo d'accueil : version portrait sur téléphone ----
(function(){
  var v=document.getElementById('fond'); if(!v) return;
  try{
    if(window.matchMedia('(max-width:700px)').matches){
      v.querySelector('source').src='videos/montage-fond-portrait.mp4';
      v.setAttribute('poster','videos/montage-fond-portrait-poster.jpg');
      v.load();
    }
    if(window.matchMedia('(prefers-reduced-motion:reduce)').matches){ v.removeAttribute('autoplay'); v.pause(); }
    else { var p=v.play(); if(p&&p.catch) p.catch(function(){}); }
  }catch(e){}
})();

// ---- vignettes portfolio sans photo : affiche le titre à la place ----
document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('.port-thumb img').forEach(function (img) {
    function fallback(){
      img.style.display='none';
      var t=img.closest('.port-thumb');
      if(t && !t.querySelector('.placeholder')){
        var s=document.createElement('span'); s.className='placeholder'; s.textContent=img.getAttribute('alt')||''; t.appendChild(s);
      }
    }
    img.addEventListener('error', fallback);
    if(img.complete && img.naturalWidth===0) fallback();
  });
});

// ---- filtres du portfolio ----
document.addEventListener('DOMContentLoaded', function () {
  var bar=document.querySelector('.filters'); if(!bar) return;
  var buttons=bar.querySelectorAll('button'), cards=document.querySelectorAll('.port-card');
  bar.hidden=false;
  buttons.forEach(function(btn){
    btn.addEventListener('click', function(){
      var cat=btn.getAttribute('data-filter');
      buttons.forEach(function(b){ b.setAttribute('aria-pressed', b===btn?'true':'false'); });
      cards.forEach(function(card){
        var cats=(card.getAttribute('data-cat')||'').split(' ');
        card.hidden=!(cat==='all'||cats.indexOf(cat)!==-1);
      });
    });
  });
});
