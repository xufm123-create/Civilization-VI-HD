/* 世界地图 · 大洲 / 文明 / 领袖 三级钻取 */
(function () {
  "use strict";
  var DATA = window.HD_WORLDMAP;
  if (!DATA) return;
  var GEO = window.HD_WORLD_GEOMETRY || {};
  var CIVS = window.HD_WORLD_CIVS || {};
  const palette={na:'#49af98',sa:'#bb9450',eu:'#b096dd',af:'#d06d4e',me:'#bf557a',as:'#edac51',oc:'#55b7d4'};
  const labels={na:[220,116],sa:[342,301],eu:[520,103],af:[548,229],me:[627,188],as:[765,131],oc:[878,348]};
  var st = { mode: "all", level: "world", cont: null, civ: null };
  var api = null, root = null;
  function isHd(o) { return !!o.hd; }
  function passFilter(o) { return st.mode === "all" || (st.mode === "vanilla" ? !isHd(o) : isHd(o)); }

  function civList() {
    return DATA.civs.filter(function (c) {
      return st.mode === "all" || (st.mode === "vanilla" ? !c.hd : c.hd || c.leaders.some(isHDLeader));
    });
  }
  function isHDLeader(name) { return /圣母神皇|万国来朝|那莱|兰甘亨|马西尼萨|斯特凡·巴托里|巴伐利亚/.test(name); }
  function civByName(n) { for (var i = 0; i < DATA.civs.length; i++) if (DATA.civs[i].n === n) return DATA.civs[i]; return null }
  function contById(id) { for (var i = 0; i < DATA.continents.length; i++) if (DATA.continents[i].id === id) return DATA.continents[i]; return null }

  function mount(el, options) {
    api = options.api; root = el;
    var groups = options.groups || [];
    var available = new Set(((groups[1] || {}).items || []).map(function (x) { return x.n; }));
    DATA.civs = ((groups[0] || {}).items || []).map(function (item) {
      var entry = CIVS[item.mediaId];
      if (!entry) return null;
      return Object.assign({}, entry, {leaders: entry.leaders.filter(function (name) { return available.has(name); })});
    }).filter(Boolean);
    if (available.has("马西尼萨") && CIVS.CIVILIZATION_BERBER_OPTIONAL) DATA.civs.push(CIVS.CIVILIZATION_BERBER_OPTIONAL);
    DATA.continents.forEach(function (cont) {
      var boxes = {na:[30,45,400,255],sa:[255,230,430,450],eu:[420,60,620,190],af:[390,170,630,380],me:[570,125,690,220],as:[580,65,965,300],oc:[770,245,1000,410]};
      cont.color=palette[cont.id]; cont.bbox = boxes[cont.id];
    });
    var init = options.initial || {};
    st.cont = null; st.civ = null; st.level = "world";
    if (init.mode) st.mode = init.mode;
    if (init.cont) { st.cont = init.cont; st.level = "continent" }
    if (init.civ) { st.civ = init.civ; st.level = "civ" }
    render();
  }
  function navigate() {
    if (api && api.onState) api.onState({ cont: st.cont, civ: st.civ, level: st.level });
  }

  function render() {
    var previous = root.querySelector("#wmVP");
    var previousTransform = previous ? previous.style.transform : "";
    var civs = civList();
    var h = '<div class="wm-bar">';
    h += '<div class="wm-modes">' +
      modeBtn("vanilla", "原版文明") + modeBtn("hd", "HD 新增") + modeBtn("all", "全部") + "</div>";
    h += '<div class="wm-crumb">' + crumbHtml() + "</div></div>";
    h += '<div class="wm-stage" id="wmStage"><div class="wm-vp" id="wmVP">';
    h += '<svg class="wm-svg" viewBox="0 0 1000 520" preserveAspectRatio="xMidYMid meet">';
    h += '<defs><pattern id="gridSea" width="83.33333" height="86.66667" patternUnits="userSpaceOnUse"><path d="M0 87V0H84" stroke="#d5edf5" opacity=".24" stroke-width=".8" fill="none"/></pattern></defs><rect width="100%" height="100%" fill="url(#gridSea)"/>';
    if(st.level==="world") h+='<g class="sea-label"><text x="92" y="274">太平洋</text><text x="402" y="198">大西洋</text><text x="688" y="334">印度洋</text><text x="500" y="30">北冰洋</text></g>';
    DATA.continents.forEach(function (c) {
      var n = civs.filter(function (x) { return x.c === c.id }).length;
      var on = st.cont === c.id;
      h += '<g class="wm-cont' + (on ? " on" : "") + (n ? "" : " dim") + '" data-c="' + c.id + '">' +
        '<path d="' + (GEO[c.id] || "") + '" fill="' + c.color + '" fill-rule="evenodd" fill-opacity="' + (on ? ".64" : ".48") + '" stroke="rgba(255,255,255,.28)" stroke-width=".34" stroke-linejoin="round"/>' +
        '<text x="' + labels[c.id][0] + '" y="' + labels[c.id][1] + '" text-anchor="middle" class="wm-clabel' + (st.level === "world" ? "" : " off") + '">' + c.n + (n ? "　" + n : "") + "</text></g>";
    });
    h += "</svg>";
    h += '<div class="wm-mks">';

    if (st.level === "world") civs=[]; else civs=civs.filter(c=>c.c===st.cont && (!st.civ || c.n===st.civ));
    civs.slice().sort(function (a, b) { return a.y - b.y || a.x - b.x }).forEach(function (c) {
      h += '<button type="button" aria-label="' + c.n + '" class="wm-mk' + (c.hd ? " hd" : "") + (st.civ === c.n ? " on" : "") + '" data-civ="' + c.n + '" style="left:' + (c.x / 10) + "%;top:" + (c.y / 5.2) + '%">' +
        '<span class="wm-dot"></span><span class="wm-lab">' + c.n + "</span></button>";
    });
    h += "</div></div></div>";
    h += '<div class="wm-panel" id="wmPanel">' + panelHtml() + "</div>";
    root.innerHTML = h;
    bind();
    var viewport = root.querySelector("#wmVP");
    if (previousTransform) viewport.style.transform = previousTransform;
    requestAnimationFrame(function () { applyZoom(); });
  }

  function modeBtn(k, label) {
    return '<button type="button" class="wm-mode' + (st.mode === k ? " on" : "") + '" data-mode="' + k + '">' + label + "</button>";
  }
  function crumbHtml() {
    var a = ['<button type="button" class="wm-cb" data-lvl="world">世界</button>'];
    if (st.cont) a.push('<span>›</span><button type="button" class="wm-cb" data-lvl="continent">' + contById(st.cont).n + "</button>");
    if (st.civ) a.push("<span>›</span><b>" + st.civ + "</b>");
    return a.join("");
  }

  function bind() {
    root.querySelectorAll(".wm-mode").forEach(function (b) {
      b.onclick = function () { st.mode = b.getAttribute("data-mode"); st.civ = null; st.level = st.cont ? "continent" : "world"; render(); navigate() };
    });
    root.querySelectorAll(".wm-cont").forEach(function (g) {
      g.onclick = function () { st.cont = g.getAttribute("data-c"); st.civ = null; st.level = "continent"; render(); navigate() };
    });
    root.querySelectorAll(".wm-mk").forEach(function (b) {
      b.onclick = function (ev) { ev.stopPropagation(); st.civ = b.getAttribute("data-civ"); st.cont = civByName(st.civ).c; st.level = "civ"; render(); navigate() };
    });
    root.querySelectorAll(".wm-cb").forEach(function (b) {
      b.onclick = function () {
        var lvl = b.getAttribute("data-lvl");
        if (lvl === "world") { st.cont = null; st.civ = null; st.level = "world" }
        else { st.civ = null; st.level = "continent" }
        render(); navigate();
      };
    });
    root.querySelectorAll("[data-leader]").forEach(function (b) {
      b.onclick = function () { api.openLeader(b.getAttribute("data-leader")) };
    });
    root.querySelectorAll("[data-entry]").forEach(function (b) {
      b.onclick = function () { api.openEntry(b.getAttribute("data-entry")) };
    });
    root.querySelectorAll("[data-cont]").forEach(function (b) {
      b.onclick = function () { st.cont = b.getAttribute("data-cont"); st.civ = null; st.level = "continent"; render(); navigate() };
    });
    root.querySelectorAll("[data-civgo]").forEach(function (b) {
      b.onclick = function () { st.civ = b.getAttribute("data-civgo"); st.cont = civByName(st.civ).c; st.level = "civ"; render(); navigate() };
    });
  }

  function applyZoom() {
    var stage = root.querySelector("#wmStage"), vp = root.querySelector("#wmVP");
    if (!stage || !vp) return;
    var W = stage.clientWidth || 1000, H = W * 0.52;
    stage.style.height = H + "px";
    var base = W / 1000, box = [0, 0, 1000, 520];
    if (st.civ) {
      var cv = civByName(st.civ);
      box = [cv.x - 150, cv.y - 78, 300, 156];
    } else if (st.cont) {
      var c = contById(st.cont), b = c.bbox;
      box = [b[0], b[1], b[2] - b[0], b[3] - b[1]];
    }
    var z = Math.min(1000 / box[2], 520 / box[3]) * 0.92;
    z = st.civ ? 4.6 : st.cont ? Math.min(z,3.5) : 1;
    var S = base * z;
    var tx = W / 2 - S * (box[0] + box[2] / 2);
    var ty = H / 2 - S * (box[1] + box[3] / 2);
    tx=Math.max(W-1000*S,Math.min(0,tx)); ty=Math.max(H-520*S,Math.min(0,ty));
    vp.style.transformOrigin = "0 0";
    vp.style.transform = "translate(" + tx.toFixed(1) + "px," + ty.toFixed(1) + "px) scale(" + S.toFixed(3) + ")";
    vp.style.setProperty("--inv", (1 / z).toFixed(3));
    vp.style.opacity = "1";
    const scale=Math.max(.78,Math.min(1.2,base));
    vp.style.setProperty("--inv",scale/S);
    const points=[...vp.querySelectorAll(".wm-mk")].map(el=>({
      x:parseFloat(el.style.left)*10*S+tx,y:parseFloat(el.style.top)*5.2*S+ty,el
    }));
    const occupied=points.map(({x,y})=>[x-4,y-4,x+4,y+4]);
    for(const {x,y,el} of points){
      const label=el.querySelector(".wm-lab");
      label.hidden=false;const w=label.offsetWidth*scale,h=label.offsetHeight*scale;
      let found=false;
      for(let radius=0;radius<130&&!found;radius+=h+3){
        for(const [dx,dy] of [[0,h/2+6+radius],[0,-h/2-6-radius],[w/2+6+radius,0],[-w/2-6-radius,0],[w/2+radius,h+radius],[-w/2-radius,-h-radius],[-w/2-radius,h+radius],[w/2+radius,-h-radius]]){
          const l=x+dx-w/2,t=y+dy-h/2,r=l+w,b=t+h;
          if(l<3||t<3||r>W-3||b>H-3||occupied.some(([a,b1,c,d])=>l<c+1&&r>a-1&&t<d+1&&b>b1-1))continue;
          occupied.push([l,t,r,b]);
          label.style.transform="translate("+dx/scale+"px,"+dy/scale+"px)";
          const leader=document.createElement('i');
          leader.style.cssText='position:absolute;pointer-events:none;top:50%;left:50%;height:1px;background:#fff4ca;transform-origin:left;width:'+Math.hypot(dx,dy)/scale+'px;transform:rotate('+Math.atan2(dy,dx)+'rad);z-index:-1';
          el.querySelector('i')?.remove();el.append(leader);
          found=true;break;
        }
      }
      label.hidden=!found;
    }
  }

  function panelHtml() {
    if (st.civ) return civPanel(st.civ);
    if (st.cont) return contPanel(st.cont);
    return worldPanel();
  }
  function worldPanel() {
    var civs = civList();
    var byC = DATA.continents.map(function (c) {
      var list = civs.filter(function (x) { return x.c === c.id });
      return '<button type="button" class="wm-row" data-cont="' + c.id + '"><i style="background:' + c.color + '"></i>' +
        "<b>" + c.n + "</b><span>" + list.length + " 个文明</span><em>" + list.map(function (x) { return x.n }).join("、") + "</em></button>";
    });
    return '<div class="wm-ptitle">世界 · 按大洲浏览</div><p class="wm-pnote">' + DATA.note +
      '</p><div class="wm-rows" id="wmRows">' + byC.join("") + "</div>" +
      '<div class="wm-legend"><a href="https://www.naturalearthdata.com/" target="_blank" rel="noopener">地图数据：Natural Earth</a></div>';
  }
  function contPanel(id) {
    var c = contById(id);
    var civs = civList().filter(function (x) { return x.c === id });
    var rows = civs.map(function (x) {
      return '<button type="button" class="wm-row civ" data-civgo="' + x.n + '"><b>' + x.n + "</b>" +
        (x.hd ? '<span class="wm-tag">HD 新增</span>' : "") +
        "<em>" + (DATA.uniques[x.n] || []).map(function (u) { return u[0] }).join("、") + "</em></button>";
    }).join("");
    return '<div class="wm-ptitle">' + c.n + " · " + civs.length + " 个文明</div>" +
      (civs.length ? '<div class="wm-rows">' + rows + "</div>" : '<p class="wm-pnote">该模式下此大洲没有条目。</p>');
  }
  function civPanel(name) {
    var c = civByName(name);
    var info = api.civInfo(name);
    var visibleLeaders = c.leaders.filter(function (ln) { return st.mode === "all" || (st.mode === "hd" ? isHDLeader(ln) : !isHDLeader(ln)); });
    var leaders = visibleLeaders.map(function (ln) {
      var picture = window.HD_ENCYCLOPEDIA.picture("civ", {title:"领袖"}, {n:ln});
      return '<button type="button" class="wm-leader" data-leader="' + ln + '">' +
        (picture ? window.HD_ENCYCLOPEDIA.image(picture, ln, "chip") : "") +
        "<b>" + ln + "</b><span>查看领袖能力</span></button>";
    }).join("");
    var uniq = (DATA.uniques[name] || []).map(function (u) {
      return '<button type="button" class="wm-chip" data-entry="' + u[0] + '"><span>' + u[1] + "</span>" + u[0] + "</button>";
    }).join("");
    return '<div class="wm-ptitle">' + name + (c.hd ? ' <span class="wm-tag">HD 新增</span>' : "") + "</div>" +
      (info && info.t ? '<p class="wm-ctext">' + window.HD_ENCYCLOPEDIA.effect(info) + "</p>" : '<p class="wm-pnote">该文明在资料库中没有独立条目。</p>') +
      (uniq ? '<div class="wm-sub">特色内容</div><div class="wm-chips">' + uniq + "</div>" : "") +
      '<div class="wm-sub">该文明的领袖（' + visibleLeaders.length + '）</div><div class="wm-leaders">' + (leaders || '<p class="wm-pnote">本版本没有收录该文明的领袖条目。</p>') + "</div>";
  }

  window.addEventListener("resize",()=>{if(root?.isConnected)applyZoom()});
  window.HDMap = { mount: mount, refresh: render };
})();


