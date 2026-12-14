(() => {
  const $=id=>document.getElementById(id);
  const box=$('homeMusic'), panel=$('bgmPanel'), toggle=box.querySelector('button');
  const audio=$('bgmMedia'), slider=$('bgmVolume'), status=$('bgmStatus'), play=$('bgmPlay');
  let manual=false, localURL, db;
  try {slider.value=localStorage.getItem('civ6-hd-home-volume')??20} catch {}
  function sync(){
    if(audio.volume!==slider.value/100)audio.volume=slider.value/100;
    $('bgmLevel').value=slider.value+'%';
    box.classList.toggle('is-playing',!audio.paused && audio.volume>0);
    document.getElementById('resetMusic').hidden=!localURL;
    play.textContent=audio.paused?'播放':'暂停';
  }
  function expand(value){
    panel.hidden=!value;
    toggle.setAttribute('aria-expanded',String(value));
  }
  async function start(){
    if(box.hidden || manual || !audio.src || !audio.paused)return;
    try {await audio.play();status.textContent=''}catch(e){
      if(e.name==='NotAllowedError')status.textContent='点播放开启音乐';
      else if(e.name!=='AbortError')status.textContent='音频加载失败，请重试。';
    }
  }
  function route(){
    box.hidden=location.hash.split('/').filter(x=>x && x!=='#').length>1;
    if(box.hidden){audio.pause();expand(false)}else {if(!audio.src)audio.src='assets/audio/sogno-di-volare.mp3';start();}
  }
  function use(file){
    if(localURL)URL.revokeObjectURL(localURL);
    localURL=URL.createObjectURL(file);
    audio.src=localURL;sync();
    box.querySelector('strong').textContent=file.name || 'Sogno di Volare';
    start();
  }
  slider.oninput=()=>{sync();try{localStorage.setItem('civ6-hd-home-volume',slider.value)}catch{}};
  toggle.onclick=()=>{expand(panel.hidden);if(!manual && audio.paused)start()};
  play.onclick=()=>{manual=!audio.paused;if(manual)audio.pause();else {if(audio.error)audio.load();start()}};
  $('importMusic').onclick=()=>$('musicFile').click();
  $('musicFile').onchange=e=>{
    const file=e.target.files[0];if(!file)return;
    manual=false;use(file);
    if(db)db.transaction('tracks','readwrite').objectStore('tracks').put(file,'theme');
  };
  audio.onplay=audio.onpause=sync;
  document.addEventListener('click',e=>{if(!box.contains(e.target))expand(false)});
  document.addEventListener('keydown',e=>{if(e.key==='Escape')expand(false)});
  document.addEventListener('pointerdown',e=>{if(!box.contains(e.target) && audio.paused && !audio.error)start()});
  document.addEventListener('click',e=>{if(!box.contains(e.target))start()});
  document.addEventListener('keydown',e=>{if(e.key==='Enter' && !box.contains(e.target))start()});
  addEventListener('hashchange',route);
  sync();route();
  try {
    const request=indexedDB.open('hd-music',1);
    request.onupgradeneeded=()=>request.result.createObjectStore('tracks');
    request.onsuccess=()=>{
      db=request.result;
      const read=db.transaction('tracks').objectStore('tracks').get('theme');
      read.onsuccess=()=>{if(!localURL && read.result)use(read.result)};
    };
  }catch{}
  $('resetMusic').onclick=()=>{
    if(db)db.transaction('tracks','readwrite').objectStore('tracks').delete('theme');
    if(localURL)URL.revokeObjectURL(localURL);
    localURL=null;
    $('musicFile').value='';
    box.querySelector('strong').textContent='Sogno di Volare';
    audio.src='assets/audio/sogno-di-volare.mp3';
    manual=false;
    start();
  };
})();

