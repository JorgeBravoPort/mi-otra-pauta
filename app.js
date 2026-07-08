(function(){
  var root=document.documentElement;
  var rm=window.matchMedia('(prefers-reduced-motion:reduce)').matches;

  var btn=document.getElementById('themeBtn');
  function cur(){
    var a=root.getAttribute('data-theme');
    if(a) return a;
    return window.matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light';
  }
  btn && btn.addEventListener('click',function(){
    root.setAttribute('data-theme', cur()==='dark'?'light':'dark');
  });

  function norm(s){return (s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');}
  function esc(s){return (s||'').replace(/[&<>"]/g,function(c){
    return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
  function initials(n){var p=n.trim().split(/\s+/);
    return ((p[0]||' ')[0]+((p.length>1?p[p.length-1]:'')[0]||'')).toUpperCase();}

  var q=document.getElementById('q'), sk=document.getElementById('skill');
  var grid=document.getElementById('grid');
  var cards=[].slice.call(document.querySelectorAll('.card'));
  var count=document.getElementById('count'), empty=document.getElementById('empty');
  function apply(){
    var term=norm(q.value.trim()), skill=sk.value, shown=0;
    cards.forEach(function(c){
      var okS=!skill || (' '+c.getAttribute('data-skills')+' ').indexOf(' '+skill+' ')>=0;
      var okT=!term || norm(c.getAttribute('data-search')).indexOf(term)>=0;
      var on=okS&&okT; c.style.display=on?'':'none'; if(on)shown++;
    });
    count.textContent=shown+' de '+cards.length+' perfiles';
    empty.style.display=shown?'none':'block';
  }
  q && q.addEventListener('input',apply);
  sk && sk.addEventListener('change',apply);
  apply();

  var els=[].slice.call(document.querySelectorAll('.reveal'));
  if(rm || !('IntersectionObserver' in window)){
    els.forEach(function(e){e.classList.add('in');});
  }else{
    var io=new IntersectionObserver(function(en){
      en.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target);}});
    },{rootMargin:'0px 0px -8% 0px',threshold:.06});
    els.forEach(function(e){io.observe(e);});
  }

  var LBL={"sonido": "Sonido", "iluminacion": "Iluminación", "rigging": "Rigging", "video": "Video/LED", "produccion": "Producción", "logistica": "Logística", "carpinteria": "Carpintería", "albanileria": "Albañilería", "electricidad": "Electricidad", "plomeria": "Plomería", "vidrieria": "Vidriería"};
  var modal=document.getElementById('modal');
  var form=document.getElementById('mpForm');
  function openM(){modal.classList.add('open');document.body.style.overflow='hidden';
    var f=form.querySelector('input,select,textarea'); if(f)setTimeout(function(){f.focus();},60);}
  function closeM(){modal.classList.remove('open');document.body.style.overflow='';}
  [].slice.call(document.querySelectorAll('.js-open')).forEach(function(b){b.addEventListener('click',openM);});
  modal && modal.addEventListener('click',function(e){if(e.target===modal)closeM();});
  var xb=document.getElementById('mpClose'); if(xb)xb.addEventListener('click',closeM);
  var cx=document.getElementById('mpCancel'); if(cx)cx.addEventListener('click',closeM);
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&modal.classList.contains('open'))closeM();});

  var photoData=null;
  var pI=document.getElementById('mpPhoto'), pN=document.getElementById('mpPhotoName');
  if(pI)pI.addEventListener('change',function(){
    var f=this.files[0];
    if(!f){photoData=null;pN.textContent='';pN.classList.remove('ok');return;}
    pN.textContent='✓ '+f.name; pN.classList.add('ok');
    var r=new FileReader(); r.onload=function(){photoData=r.result;}; r.readAsDataURL(f);
  });
  var cI=document.getElementById('mpCarta'), cN=document.getElementById('mpCartaName');
  if(cI)cI.addEventListener('change',function(){
    var f=this.files[0];
    cN.textContent=f?('✓ '+f.name):''; if(f)cN.classList.add('ok');else cN.classList.remove('ok');
  });

  var chCounter=cards.length;
  form && form.addEventListener('submit',function(e){
    e.preventDefault();
    var errEl=document.getElementById('mpErr');
    var nombre=form.nombre.value.trim();
    var empresa=form.empresa.value.trim();
    var carta=cI && cI.files[0];
    if(!nombre||!empresa||!carta){
      errEl.textContent='Faltan datos obligatorios: nombre, empresa y la carta de trabajo.'; return;}
    errEl.textContent='';
    var ciudad=form.ciudad.value.trim()||'—';
    var disp=form.disp.value;
    var tel=form.tel.value.replace(/[^0-9]/g,'');
    var bio=form.bio.value.trim();
    var checks=[].slice.call(form.querySelectorAll('.skillbox input:checked')).map(function(i){return i.value;});
    var otros=form.otros.value.trim();
    var labels=checks.map(function(v){return LBL[v]||v;});
    if(otros)labels.push(otros);
    if(!labels.length)labels=['Otros'];
    var rol=labels.slice(0,2).join(' · ');
    chCounter++;
    var ch=('0'+chCounter).slice(-2);
    var chips=labels.map(function(l){return '<span class="chip">'+esc(l)+'</span>';}).join('');
    var av=photoData?('<img src="'+photoData+'" alt="">'):esc(initials(nombre));
    var waHref=tel?('https://wa.me/'+tel):'#';
    var el=document.createElement('article');
    el.className='card';
    el.setAttribute('data-skills',checks.join(' '));
    el.setAttribute('data-search',norm(nombre+' '+rol+' '+ciudad+' '+labels.join(' ')));
    el.innerHTML=
      '<div class="card-top"><span class="ch">CH.'+ch+'</span>'+
        '<span class="verif pend" title="Pendiente de revisión">⧗ Pendiente</span></div>'+
      '<div class="who"><span class="avatar" aria-hidden="true">'+av+'</span>'+
        '<div class="who-t"><h3>'+esc(nombre)+'</h3><p class="rol">'+esc(rol)+'</p></div></div>'+
      '<div class="chips">'+chips+'</div>'+
      (bio?('<p class="bio">'+esc(bio)+'</p>'):'')+
      '<dl class="meta">'+
        '<div><dt>Ciudad</dt><dd><span class="dot"></span>'+esc(ciudad)+'</dd></div>'+
        '<div><dt>Experiencia</dt><dd>—</dd></div>'+
        '<div><dt>Trabajó en</dt><dd>'+esc(empresa)+'</dd></div>'+
        '<div><dt>Disponibilidad</dt><dd>'+esc(disp)+'</dd></div>'+
      '</dl>'+
      '<div class="card-foot"><span class="rec" style="color:var(--muted)">Carta adjunta ✓</span>'+
        '<a class="wa" href="'+waHref+'" target="_blank" rel="noopener">'+
        '<span class="wa-i" aria-hidden="true">✆</span> WhatsApp</a></div>';
    grid.insertBefore(el,grid.firstChild);
    cards.unshift(el);
    apply();
    closeM();
    form.reset(); photoData=null; pN.textContent=''; pN.classList.remove('ok');
    cN.textContent=''; cN.classList.remove('ok');
    var t=document.getElementById('toast');
    t.textContent='¡Perfil recibido! Queda pendiente hasta que el admin lo apruebe.';
    t.classList.add('show'); setTimeout(function(){t.classList.remove('show');},4200);
    document.getElementById('directorio').scrollIntoView({behavior:rm?'auto':'smooth',block:'start'});
    if(!rm && el.animate)setTimeout(function(){
      el.animate([{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'none'}],
        {duration:450,easing:'cubic-bezier(.2,.7,.2,1)'});},60);
  });
})();
