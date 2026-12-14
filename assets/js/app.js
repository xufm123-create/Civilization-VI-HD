/* 和而不同 · 本地资料库 */
(function () {
  "use strict";
  var D = window.HD_DATA;
  if (!D) { document.body.innerHTML = "<p style='padding:40px'>数据加载失败：data/data.js 未找到。</p>"; return; }

  /* ============================ 1. 图形系统 ============================ */
  var E = window.HD_ENCYCLOPEDIA;
  var esc = E.escape, decorate = E.decorate, hl = E.highlight;
  var CHAPTER_ART = { overview:"concepts", civ:"civilizations", wonder:"wonders", district:"districts", unit:"units", tech:"technologies", policy:"governments", faith:"religions", citystate:"citystates", res:"resources", extra:"greatpeople", log:"concepts" };
  function sectionIcon(id) {
    return '<img class="section-icon" src="assets/img/chapter-icons/' + CHAPTER_ART[id] + '.png" alt="" aria-hidden="true">';
  }

  /* ============================ 2. 元数据 ============================ */
  var VER = {
    "2.0": { tag: "万象更新", line: "专业化区域、伟人体系与重建的奇观，共同立起一套新的帝国秩序" },
    "2.1": { tag: "万象更新", line: "建筑谱系被重新梳理，辐射与百科让每座城市的产出清清楚楚" },
    "2.2": { tag: "年丰物阜", line: "两种资源用途撑起行业与公司，城邦的物产也汇入帝国的账册" }
  };
  var CAT = {
    overview: { icon: "book", cover: "assets/img/v21/image3.png", art: "assets/img/v22/image4.jpeg", blurb: "产出来源、区域分工与时代脉络。" },
    civ: { icon: "crown", cover: "assets/img/v21/image14.png", art: "assets/img/v22/image13.png", blurb: "文明特性、领袖能力与天命着力点。" },
    wonder: { icon: "wonder", cover: "assets/img/v21/image3.png", art: "assets/img/v22/image11.jpeg", blurb: "原版奇观的重新定价，与来自东方的自制奇观。" },
    district: { icon: "district", cover: "assets/img/v21/image2.png", art: "assets/img/v21/image2.png", blurb: "相邻加成、加产节点与城市里的每一座建筑。" },
    unit: { icon: "unit", cover: "assets/img/v20/image6.png", art: "assets/img/v20/image6.png", blurb: "战场与工地：单位、晋升与改良设施。" },
    tech: { icon: "tech", cover: "assets/img/v20/image6.png", art: "assets/img/v21/image10.png", blurb: "科技、市政与八个时代的着力点。" },
    policy: { icon: "policy", cover: "assets/img/v22/image13.png", art: "assets/img/v22/image13.png", blurb: "政体槽位、政策卡与总督的权柄。" },
    faith: { icon: "faith", cover: "assets/img/v22/image11.jpeg", art: "assets/img/v22/image11.jpeg", blurb: "万神殿信条与宗教信条。" },
    citystate: { icon: "city", cover: "assets/img/v22/image20.png", art: "assets/img/v22/image20.png", blurb: "八类城邦、使者收益与宗主之力。" },
    extra: { icon: "resource", cover: "assets/img/v22/image4.jpeg", art: "assets/img/v22/image4.jpeg", blurb: "行业、公司、伟人与巨作。" },
    res: { icon: "resource", cover: "assets/img/v22/image4.jpeg", art: "assets/img/v22/image4.jpeg", blurb: "战略、奢侈与加成资源，以及城邦专属物产。" },
    log: { icon: "log", cover: "assets/img/v21/image2.png", art: "assets/img/v22/image13.png", blurb: "该版本的优化、修复与平衡调整。" }
  };
  var GALLERY = {
    overview: [["assets/img/v21/image3.png", "2.1 · 文明百科的加产节点与相邻加成", "2.1"], ["assets/img/v22/image4.jpeg", "2.2 · 钻石的行业、公司效果与用途", "2.2"], ["assets/img/v22/image20.png", "2.2 · 罗伯特一世的战争事件", "2.2"]],
    district: [["assets/img/v21/image2.png", "2.1 · 城市辐射产出明细：每条辐射的来源与数量", "2.1"], ["assets/img/v21/image3.png", "2.1 · 改良设施百科：加产节点与相邻加成", "2.1"], ["assets/img/v21/image10.png", "2.1 · 矿山：解锁科技、加产节点与相邻加成", "2.1"]],
    unit: [["assets/img/v20/image6.png", "2.0 · 通用改良的分时代加产节点总表", "2.0"], ["assets/img/v21/image10.png", "2.1 · 矿山改良的加产节点与改良单位", "2.1"]],
    tech: [["assets/img/v20/image6.png", "2.0 · 改良随科技逐代加产：加产节点总表", "2.0"], ["assets/img/v21/image14.png", "2.1 · 着力点：古典时代的四个选择", "2.1"]],
    policy: [["assets/img/v22/image13.png", "2.2 · 马格努斯能力面板", "2.2"]],
    citystate: [["assets/img/v22/image10.png", "2.2 · 城邦专属资源界面", "2.2"]],
    extra: [["assets/img/v22/image4.jpeg", "2.2 · 资源百科：钻石的行业、公司、产品与用途", "2.2"], ["assets/img/v21/image2.png", "2.1 · 城市辐射产出：生产力 / 科技值 / 文化值 / 金币 / 信仰值", "2.1"], ["assets/img/v21/image10.png", "2.1 · 矿山改良：加产节点与相邻加成", "2.1"]],
    civ: [["assets/img/v21/image14.png", "2.1 · 古典时代的四个着力点", "2.1"]],
    wonder: [["assets/img/verified/workshop-temple-heaven.jpg", "2.2 · 天坛游戏模型", "2.2"], ["assets/img/verified/workshop-borobudur.jpg", "2.2 · 婆罗浮屠游戏模型", "2.2"]],
    res: [["assets/img/verified/workshop-c-resource-gallery.jpg", "2.2 · C 的资源扩展作者发布的资源图集", "2.2"]]
  };
  function galleryFor(id) {
    return (GALLERY[id] || []).filter(function (entry) { return !entry[2] || entry[2] === state.ver });
  }
  var THEME = {
    "2.0": ["assets/img/theme/2.0-2.1.jpg", "2.0 / 2.1 版本主题图 · 万象更新"],
    "2.1": ["assets/img/theme/2.0-2.1.jpg", "2.0 / 2.1 版本主题图 · 万象更新"],
    "2.2": ["assets/img/theme/2.2.jpg", "2.2 版本主题图 · 年丰物阜"]
  };

  /* ============================ 3. 工具 ============================ */
  var $ = function (s, r) { return (r || document).querySelector(s) };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)) };
  function searchText(text) {
    return (text + (text.indexOf("嬴政") >= 0 ? " 秦始皇" : "")).toLowerCase();
  }
  var state = { ver: "2.2" };
  function ver() { return D.versions[state.ver] }
  function cats() { return ver().cats }
  function catMeta(id) { return CAT[id] || CAT.overview }
  function catName(id) { for (var i = 0; i < D.cats.length; i++) if (D.cats[i].id === id) return D.cats[i].name; return id }
  function catDesc(id) { for (var i = 0; i < D.cats.length; i++) if (D.cats[i].id === id) return D.cats[i].desc; return "" }
  function cntCat(c) { var n = 0; for (var i = 0; i < c.groups.length; i++) { var g = c.groups[i]; n += g.items ? g.items.length : (g.table ? g.table.length - 1 : 0) } return n }
  function findCat(id) { var a = cats(); for (var i = 0; i < a.length; i++) if (a[i].id === id) return a[i]; return null }
  function badge(it) {
    var b = it.badge || ""; if (!b) return "";
    var cls = /新增/.test(b) ? "b-new" : /调整/.test(b) ? "b-adjust" : /自制/.test(b) ? "b-custom" : "b-ver";
    return '<span class="badge ' + cls + '">' + esc(b) + "</span>";
  }


  function entrySources(it, pic) {
    var links = [E.link(it.source, "资料出处"), E.link(pic && pic.source, "图片出处")].filter(Boolean);
    return links.length ? '<div class="entry-sources">' + links.join("") + "</div>" : "";
  }

  /* ============================ 4. 顶栏 ============================ */
  function renderTop(path) {
    var sw = $("#verSwitch"); sw.innerHTML = "";
    D.versionOrder.forEach(function (v) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "vpill" + (v === state.ver ? " on" : "");
      b.innerHTML = v + " <span style='opacity:.55;font-size:10px'>" + VER[v].tag + "</span>";
      b.setAttribute("aria-current", v === state.ver ? "true" : "false");
      b.onclick = function () { location.hash = "#/" + v + (path[1] ? "/" + path[1] : ""); };
      sw.appendChild(b);
    });
    document.body.setAttribute("data-ver", state.ver);
    var cm = $("#crumbs"); cm.innerHTML = "";
    var crumb = [["首页", "#/" + state.ver]];
    if (path[1]) crumb.push([catName(path[1]), "#/" + state.ver + "/" + path[1]]);
    crumb.forEach(function (c, i) {
      if (i) { var s = document.createElement("span"); s.className = "sep"; s.textContent = "/"; cm.appendChild(s) }
      var el = document.createElement(c[1] ? "a" : "span");
      el.textContent = c[0];
      if (c[1]) el.href = c[1]; else el.className = "cur";
      cm.appendChild(el);
    });
  }

  /* ============================ 5. 首页 ============================ */
  function cardHtml(catId, group, it, gi) {
    var pic = E.picture(catId, group, it, state.ver);
    var media = pic ? E.image(pic, it.n, "card") : "";
    var full = catId === "civ" || catId === "res";
    var cls = "card" + (full ? " full" : "") + (pic ? " has-art" : " text-only");

    return '<article class="' + cls + '" data-cat="' + catId + '" data-gi="' + gi +
      '" data-ii="' + group.items.indexOf(it) + '" data-n="' + esc(it.n || "") + '" tabindex="0" role="button">' +
      (media ? '<div class="card-media">' + media + "</div>" : "") +
      '<div class="card-main"><div class="card-top"><h4 class="card-n">' + esc(it.n || "·") + "</h4>" +
      (it.s ? '<span class="card-sub">' + esc(it.s) + "</span>" : "") + badge(it) + "</div>" +
      '<p class="card-t">' + E.effect(it) + "</p>" +
      (it.chg ? '<p class="card-chg">本版调整：' + decorate(it.chg) + "</p>" : "") +
      '<div class="card-foot">' + (it.old ? '<span class="more">对比改动</span>' : "") +
      (full ? '' : '<span class="more expand" data-expand="1">展开全文</span>') +
      '<span class="hint">详情</span>' +
      "</div></div></article>";
  }

  function renderHome() {
    var v = ver(), meta = VER[state.ver] || {};
    var civ = findCat("civ"), w = findCat("wonder");
    var nCiv = civ ? civ.groups[0].items.length : 0;
    var nLead = civ && civ.groups[1] ? civ.groups[1].items.length : 0;
    var resources = findCat("res");
    var nRes = resources ? resources.groups.filter(function (g) { return !g.title.includes("原文") })
      .reduce(function (n, g) { return n + g.items.length }, 0) : 0;

    var theme = THEME[state.ver] || THEME["2.0"];
    var h = '<section class="cover" style="--scene:url(' + new URL(theme[0],document.baseURI).href + ')">';
    h += '<div class="cover-inner"><div>';
    h += '<p class="eyebrow">Civilization VI · ' + state.ver + " · " + meta.tag + "</p>";
    h += '<h1 class="hero-title"><span class="hero-cn">和而不同</span><span class="hero-en">Harmony in Diversity</span></h1>';
    h += '<p class="cover-sub">' + esc(meta.line) + "</p>";
    h += '<div class="cover-stats">' +
      '<div class="cover-stat"><b>' + nCiv + '</b><span>文明</span></div>' +
      '<div class="cover-stat"><b>' + nLead + '</b><span>领袖</span></div>' +
      '<div class="cover-stat"><b>' + (w ? cntCat(w) : 0) + '</b><span>奇观</span></div>' +
      '<div class="cover-stat"><b>' + nRes + '</b><span>资源</span></div></div>';
    h += '<div class="cover-pills">';
    D.versionOrder.forEach(function (x) {
      h += '<button type="button" class="hpill' + (x === state.ver ? " on" : "") + '" data-ver="' + x + '"><b>v' + x + "</b><span>" + VER[x].tag + "</span></button>";
    });
    h += "</div></div>";
    h += '<figure class="theme-figure"><img src="' + theme[0] + '" alt="' + esc(theme[1]) +
      '" fetchpriority="high"><figcaption>' + esc(theme[1]) + "</figcaption></figure></div></section>";

    h += '<div class="home"><div class="sec-head"><div><h2>卷目</h2><p>按主题查阅文明、规则与版本变更</p></div></div><div class="chap-grid">';
    var chapters = ["civ", "wonder", "district", "unit", "tech", "policy", "faith", "citystate", "res", "extra", "overview"];
    if (findCat("log")) chapters.push("log");
    chapters.forEach(function (id, i) {
      var c = findCat(id); if (!c) return;
      var m = catMeta(id);
      var chips = c.groups.slice(0, 4).map(function (g) { return g.title || catName(id) });
      h += '<a class="chap" href="#/' + state.ver + "/" + id + '">' +
        '<div class="chap-art"><div class="art-bg" style="background-image:url(' + m.art + ')"></div><div class="art-emb">' + sectionIcon(id) + "</div></div>" +
        '<div class="chap-body"><h3>' + esc(catName(id)) + "</h3><p>" + esc(m.blurb) + "</p><div class=\"chap-chips\">" +
        '<span>' + cntCat(c) + " 条</span>" + chips.map(function (x) { return "<span>" + esc(x) + "</span>" }).join("") +
        "</div></div></a>";
    });
    h += "</div>";

    h += '<div class="sec-head" style="margin-top:56px"><div><h2>本版要览</h2><p>机制、界面与图示</p></div></div>';
    h += '<div class="home-two" style="display:grid;grid-template-columns:1.05fr .95fr;gap:16px">';
    h += '<div>';
    var ov = findCat("overview");
    if (ov) {
      ov.groups.filter(function (g) { return g.items && g.items.length }).slice(0, 2).forEach(function (g) {
        var gi = ov.groups.indexOf(g);
        h += '<h3 class="grp-title" style="margin:14px 0 10px;font-family:var(--serif);color:var(--gold-hi)">' + esc(g.title || "新基础概念") + "</h3>";
        h += '<div class="grid one">' + g.items.slice(0, 3).map(function (it) { return cardHtml("overview", g, it, gi) }).join("") + "</div>";
      });
    }
    h += "</div><div>";
    galleryFor("overview").forEach(function (g) {
      h += '<figure style="margin:0 0 12px;border:1px solid var(--line);border-radius:11px;overflow:hidden"><img src="' + g[0] + '" style="display:block;width:100%;height:auto;max-height:210px;object-fit:contain;background:#080d16" alt="' + esc(g[1]) + '">' +
        '<figcaption style="padding:7px 10px;font-size:11px;color:var(--muted);border-top:1px solid var(--line)">' + esc(g[1]) + "</figcaption></figure>";
    });
    h += "</div></div>";

    var changed = [];
    v.cats.forEach(function (c) {
      c.groups.forEach(function (g, gi) {
        (g.items || []).forEach(function (it) { if (it.badge && it.badge.indexOf(state.ver + " 调整") === 0) changed.push({ c: c.id, g: gi, it: it, gt: g.title }) });
      });
    });
    if (changed.length) {
      h += '<div class="sec-head" style="margin-top:52px"><div><h2>本版改动</h2><p>' + changed.length + ' 处调整，原文与改动前均可回溯</p></div><a class="lnk" href="#/' + state.ver + '/log">更新日志 →</a></div>';
      h += '<div class="chg-grid">';
      changed.slice(0, 8).forEach(function (x) {
        h += '<button type="button" class="chg" data-cat="' + x.c + '" data-gi="' + x.g + '" data-n="' + esc(x.it.n || "") + '">' +
          '<span class="chg-cat">' + esc(catName(x.c)) + "</span>" +
          '<span class="chg-n">' + esc(x.it.n || "条目") + "</span>" +
          '<span class="chg-b">' + esc(x.it.badge) + "</span>" +
          '<span class="chg-t">' + esc((x.it.chg || x.it.t || "").replace(/\[ICON_[A-Za-z_]+\]/g, "").replace(/\s+/g, " ").slice(0, 56)) + "…</span></button>";
      });
      h += "</div>";
    }
    h += "</div>";
    $("#app").innerHTML = h;

    $$(".chg").forEach(function (b) {
      b.onclick = function () {
        var cat = b.getAttribute("data-cat"), gi = parseInt(b.getAttribute("data-gi"), 10);
        var c = findCat(cat); if (!c) return;
        var g = c.groups[gi]; if (!g) return;
        var items = g.items || [], nm = b.getAttribute("data-n"), it = null;
        for (var i = 0; i < items.length; i++) if ((items[i].n || "") === nm) { it = items[i]; break }
        if (it) showEntry(cat, g, it);
      };
    });

    $$(".hpill").forEach(function (b) { b.onclick = function () { location.hash = "#/" + b.getAttribute("data-ver") } });
    bindCards();
  }

  /* ============================ 6. 分类页 ============================ */
  
  /* ===== 区域图谱 ===== */
  function dtChip(name, kind, ver) {
    var applicable = (ver || []).filter(function (v) { return v.v <= state.ver });
    var latest = applicable[applicable.length - 1];
    var dead = latest && /删除/.test(latest.note || "");
    var isNew = latest && latest.v === state.ver && /新增|恢复/.test(latest.note || "");
    var tip = applicable.map(function (v) { return v.v + " " + v.note }).join("；");
    var pic = E.picture("district", {title:"建筑"}, {n:name}, state.ver) || E.picture("district", {title:"区域"}, {n:name}, state.ver);
    return '<button type="button" class="dt-chip' + (dead ? " dead" : "") + (isNew ? " fresh" : "") + '" data-dt="' + esc(name) + '" title="' + esc(tip) + '">' +
      (pic ? E.image(pic, name, "chip") : "") +
      '<span>' + esc(kind || "") + "</span>" + esc(name) + (dead ? '<i class="dt-dx">已删除</i>' : isNew ? '<i class="dt-new">新增</i>' : "") + "</button>";
  }
  function renderDTrees(host) {
    var C = window.HD_CENTER;
    var D = window.HD_DTREES;
    if (!D && C) {
      host.innerHTML = centerTimeline(C, host);
      return;
    }
    if (!D) { host.innerHTML = '<div class="empty"><b>区域图谱数据缺失</b>data/district-trees.js 未加载。</div>'; return }
    function card(n, base, levels, unique, kind) {
      var districtPic = E.picture("district", {title:"区域"}, {n:n}, state.ver);
      var h = '<article class="dt-card"><header>' + (districtPic ? E.image(districtPic, n, "chip") : "") + '<h4>' + esc(n) + "</h4>" + (kind ? '<span class="dt-kind">' + esc(kind) + "</span>" : "") + "</header>";
      if (base && base.text) h += '<p class="dt-base">' + esc(base.text) + "</p>";
      levels.forEach(function (lv) {
        h += '<div class="dt-level"><span class="dt-lv">' + lv.level + " 级</span>" +
          lv.choices.filter(function (c) {
            var events = c.ver || [];
            var first = events.find(function (v) { return /新增|恢复/.test(v.note || ""); });
            var prior = events.filter(function (v) { return v.v <= state.ver; });
            return !(first && first.v > state.ver) && !(prior.length && /删除|改为商业中心/.test(prior[prior.length - 1].note || ""));
          }).map(function (c) { return dtChip(c.n, "", c.ver) }).join("") + "</div>";
      });
      if (unique && unique.length) {
        h += '<div class="dt-uniq"><span>特色</span>' + unique.map(function (u) {
          return dtChip(u.n, u.civ || "特色");
        }).join("") + "</div>";
      }
      return h + "</article>";
    }
    var vers = [];
    (D.districts || []).forEach(function (d) {
      (d.levels || []).forEach(function (lv) { (lv.choices || []).forEach(function (c) { if (c.ver && c.ver.length) vers.push({ n: c.n, who: d.n, ver: c.ver }) }) });
      (d.unique || []).forEach(function (u) { if (u.ver && u.ver.length) vers.push({ n: u.n, who: d.n, ver: u.ver }) });
    });
    (D.center && D.center.levels ? D.center.levels : []).forEach(function (lv) { (lv.choices || []).forEach(function (c) { if (c.ver && c.ver.length) vers.push({ n: c.n, who: "市中心", ver: c.ver }) }) });
    var byV = {};
    vers.forEach(function (x) { x.ver.forEach(function (v) { (byV[v.v] = byV[v.v] || []).push({ n: x.n, who: x.who, note: v.note }) }) });
    var vh = "";
    Object.keys(byV).filter(function (v) { return v === state.ver }).sort().forEach(function (v) {
      vh += '<div class="va-group"><h4>' + esc(v) + ' 调整</h4><div class="va-items">' + byV[v].map(function (x) {
        return '<button type="button" class="va-item" data-dt="' + esc(x.n) + '"><b>' + esc(x.n) + '</b><span>' + esc(x.who) + " · " + esc(x.note) + "</span></button>";
      }).join("") + "</div></div>";
    });
    var h = '<div class="dt-head"><h3>区域与建筑逻辑</h3><p>各区域按建筑等级展示，具体互斥条件以条目说明为准。点击名称查看资料。</p></div>' +
      (vh ? '<details class="va-wrap"><summary>各版本调整（' + vers.length + '）</summary>' + vh + "</details>" : "") + '<div class="dt-grid">';
    if (D.center) h += card(D.center.n || "市中心", D.center.base, D.center.levels || [], D.center.unique, "市中心");
    (D.districts || []).forEach(function (d) { h += card(d.n, d.base, d.levels || [], d.unique, d.kind) });
    h += "</div>";
    host.innerHTML = h;
    host.querySelectorAll("[data-dt]").forEach(function (b) {
      b.onclick = function () {
        var hit = findItemAnywhere(b.getAttribute("data-dt"));
        if (hit) showEntry(hit.cat, hit.group, hit.item);
      };
    });
  }

  function centerTimeline(C, host) {
    var h = '<div class="dt-head"><h3>市中心 · 建筑沿革</h3><p>' + esc(C.note || "") + "</p></div>";
    h += '<div class="ct-card"><header><h4>' + esc(C.n) + '</h4><span class="dt-kind">市中心</span></header>';
    if (C.base && C.base.text) h += '<p class="dt-base">' + esc(C.base.text) + "</p>";
    (C.levels || []).forEach(function (lv) {
      h += '<div class="ct-level"><span class="dt-lv">' + lv.level + ' 级</span><div class="ct-items">';
      lv.choices.forEach(function (c) {
        h += '<article class="ct-item" data-dt="' + esc(c.n) + '"><div class="ct-top"><b>' + esc(c.n) + "</b>" +
          (c.ver && c.ver.length ? c.ver.map(function (v) { return '<span class="badge ' + (/删除/.test(v.note) ? "b-ver" : /新增/.test(v.note) ? "b-new" : "b-adjust") + '">' + esc(v.v) + " " + esc(v.note) + "</span>" }).join("") : "") +
          "</div><p>" + decorate(c.text) + "</p></article>";
      });
      h += "</div></div>";
    });
    h += "</div>";
    host.innerHTML = h;
    host.querySelectorAll("[data-dt]").forEach(function (b) {
      b.onclick = function () { var hit = findItemAnywhere(b.getAttribute("data-dt")); if (hit) showEntry(hit.cat, hit.group, hit.item) };
    });
    return h;
  }

  /* ===== 单位与改良总表 ===== */
  var upFilter = "全部";
  var unitNameAliases = {"重战车":"重型战车","剑士":"剑客","喷气战斗机":"喷气式战斗机",
    "喷气轰炸机":"喷气式轰炸机","战列舰":"战舰",
    "雄鹰武士":"雄鹰战士","狂战士":"狂暴武士","U型潜艇":"U型潜水艇",
    "持盾兵":"持盾护卫","七省号":"七省级护卫舰","托阿":"托阿勇士",
    "双排桨船":"双层桨座战船","赫夫苏尔":"赫雷苏维季战士","长枪兵":"长矛兵",
    "战车射手":"世袭贵族战车射手","投石手":"投枪手","平原骑兵":"牛仔骑兵",
    "印比":"班图武士","马隆突袭者":"装甲突袭骑兵","萨巴特":"主力军团",
    "奥基赫奇特瓦":"奥克奇塔乌","铁甲骑兵":"甲胄骑兵","越南战象":"象兵"};
  function renderUPTables(host) {
    var D = window.HD_UPDATA;
    if (!D) { host.innerHTML = '<div class="empty"><b>单位与改良数据缺失</b>data/units-improvements.js 未加载。</div>'; return }
    var rows = [];
    (D.improvements || []).forEach(function (x) { rows.push(Object.assign({ _k: "improvement" }, x)) });
    (D.units || []).forEach(function (x) { rows.push(Object.assign({ _k: "unit" }, x)) });
    var refs = window.HD_UNIT_REFERENCE || {};
    var types = ["全部"].concat(rows.reduce(function (a, r) { if (a.indexOf(r.type) === -1) a.push(r.type); return a }, []));
    var h = '<div class="up-bar">' + types.map(function (t) {
      return '<button type="button" class="up-tab' + (t === upFilter ? " on" : "") + '" data-t="' + esc(t) + '">' + esc(t) + "</button>";
    }).join("") + '<span class="up-count">' + (upFilter === "能力晋升树" ? window.HD_PROMOTION_TREES[state.ver].length : rows.filter(r=>upFilter==="全部"||r.type===upFilter).length) + " 条</span></div>";
    if (upFilter === "能力晋升树") {
      var promotions = (window.HD_PROMOTION_TREES || {})[state.ver] || [];
      var classNames = {PROMOTION_CLASS_MELEE:"近战",PROMOTION_CLASS_RANGED:"远程",PROMOTION_CLASS_ANTI_CAVALRY:"抗骑兵",PROMOTION_CLASS_LIGHT_CAVALRY:"轻骑兵",PROMOTION_CLASS_HEAVY_CAVALRY:"重骑兵",PROMOTION_CLASS_RECON:"侦察",PROMOTION_CLASS_SIEGE:"攻城",PROMOTION_CLASS_NAVAL_MELEE:"海军近战",PROMOTION_CLASS_NAVAL_RANGED:"海军远程",PROMOTION_CLASS_NAVAL_RAIDER:"海军袭击者",PROMOTION_CLASS_NAVAL_CARRIER:"航空母舰",PROMOTION_CLASS_AIR_FIGHTER:"空中战斗",PROMOTION_CLASS_AIR_BOMBER:"空中轰炸",PROMOTION_CLASS_MONK:"武僧",PROMOTION_CLASS_NIHANG:"尼杭战士",PROMOTION_CLASS_GIANT_DEATH_ROBOT:"末日机甲"};
      h = '<div class="guide" id="promotionGuide"></div>';
    } else {
    h += '<div class="up-list">';
    rows.filter(function (r) { return upFilter === "全部" || r.type === upFilter }).forEach(function (r) {
      var meta = [r.civ, r.era, r.strength ? "战斗力 " + r.strength : "", r.move ? "移动 " + r.move : "", r.cost ? "造价 " + r.cost : "", r.req].filter(Boolean).join(" · ");
      var reference = r._k === "unit" && refs[unitNameAliases[r.n] || r.n];
      var pic = E.picture("unit", {title: r._k === "improvement" ? "改良" : "单位"}, {n:r.n}, state.ver);
      h += '<article class="up-row" data-name="' + esc(r.n) + '"><div class="up-n"><b>' + esc(r.n) + '</b><span class="up-type">' + esc(r.type || "") + "</span></div>" +
        (pic ? E.image(pic, r.n, "chip") : "") +
        '<div class="up-meta">' + esc(meta) + "</div>" +
        (reference ? '<div class="up-meta">原版百科：' + esc(reference.stats.join(" · ")) + (reference.upgrades.length ? " · 升级为 " + esc(reference.upgrades.join("、")) : "") + '</div>' : "") +
        '<p class="up-text">' + decorate(r.text || r.cond || "") + "</p>" +
        (r.ver && r.ver.length ? '<div class="up-ver">' + r.ver.map(function (v) { return '<span class="badge b-adjust">' + esc(v.v) + " " + esc(v.note) + "</span>" }).join("") + "</div>" : "") +
        "</article>";
    });
    h += "</div>";
    }
    host.innerHTML = h;
    if (promotions) HDGuide.promotions(host.querySelector("#promotionGuide"),promotions,classNames,decorate,esc);
    host.querySelectorAll(".up-tab").forEach(function (b) {
      b.onclick = function () { upFilter = b.getAttribute("data-t"); renderUPTables(host) };
    });
    host.querySelectorAll(".up-row").forEach(function (r) {
      r.onclick = function () {
        var hit = findItemAnywhere(r.getAttribute("data-name"));
        if (hit) showEntry(hit.cat, hit.group, hit.item);
        else {
          var row = rows.find(function (item) { return item.n === r.getAttribute("data-name"); });
          if (row) showEntry("unit", { title: row.type }, { n: row.n, s: row.type, t: row.text || row.cond || "", note: [row.req, row.civ].filter(Boolean).join(" · ") });
        }
      };
    });
  }

function findItemAnywhere(name) {
    var all = cats();
    for (var ci = 0; ci < all.length; ci++) {
      for (var gi = 0; gi < all[ci].groups.length; gi++) {
        var g = all[ci].groups[gi], items = g.items || [];
        for (var ii = 0; ii < items.length; ii++) {
          var n = items[ii].n || "";
          if (n === name) return { cat: all[ci].id, group: g, item: items[ii] };
        }
      }
    }
    return null;
  }

  function mountCivMap() {
    if (!window.HDMap) return;
    var host = document.getElementById("civMap");
    if (!host) return;
    var c = findCat("civ");
    var hp = parseHash();
    HDMap.mount(host, {
      groups: c.groups,
      initial: { cont: hp[2] || null, civ: hp[3] ? decodeURIComponent(hp[3]) : null },
      api: {
        onState: function (s) {
          var h = "#/" + state.ver + "/civ" + (s.cont ? "/" + s.cont : "") + (s.civ ? "/" + encodeURIComponent(s.civ) : "");
          if (location.hash !== h && history.replaceState) history.replaceState(null, "", h);
        },
        civInfo: function (name) {
          var arr = (c.groups[0].items || []);
          for (var i = 0; i < arr.length; i++) if (arr[i].n === name) return arr[i];
          return null;
        },
        openLeader: function (name) {
          var arr = (c.groups[1].items || []);
          for (var i = 0; i < arr.length; i++) if (arr[i].n === name) return showEntry("civ", c.groups[1], arr[i]);
          var hit = findItemAnywhere(name);
          if (hit) showEntry(hit.cat, hit.group, hit.item);
        },
        openEntry: function (name) {
          var hit = findItemAnywhere(name);
          if (hit) showEntry(hit.cat, hit.group, hit.item);
        }
      }
    });
  }

function renderCat(path) {
    var catId = path[1], c = findCat(catId);
    if (!c) { location.hash = "#/" + state.ver; return }
    var m = catMeta(catId);
    var idx = 0; cats().forEach(function (x, i) { if (x.id === catId) idx = i });
    var h = '<section class="cat-hero"><div class="cat-hero-bg" style="background-image:url(' + m.cover + ')"></div><div class="cat-hero-veil"></div>' +
      '<div class="cat-hero-in"><div class="cat-hero-emb">' + sectionIcon(catId) + "</div>" +
      '<div class="cat-hero-txt"><p class="cat-kicker">' + esc(state.ver) + " · 第 " + (idx + 1) + " 章</p>" +
      '<h1 class="cat-h1">' + esc(catName(catId)) + "</h1><p class=\"cat-sub\">" + esc(catDesc(catId) || m.blurb) + "</p>" +
      '<div class="cat-tags"><span>' + ((catId === "unit" && window.HD_UPDATA) ? (window.HD_UPDATA.improvements.length + window.HD_UPDATA.units.length) : (catId === "district" && window.HD_DTREES) ? (function () { var n = 0; window.HD_DTREES.districts.forEach(function (d) { (d.levels || []).forEach(function (l) { n += (l.choices || []).length }) }); return n })() : cntCat(c)) + " 条</span><span>" + c.groups.length + " 个分支</span>" +
      (catId==="policy"?[]:c.groups.slice(0, 5)).map(function (g) { return "<span>" + esc(g.title || "综合") + "</span>" }).join("") + "</div></div></div></section>";

    var isCiv = catId === "civ";
    var isTree = catId === "district" && (window.HD_DTREES || window.HD_CENTER);
    var isUp = catId === "unit" && window.HD_UPDATA;
    if (isTree) {
      h += '<div class="view-tabs" id="viewTabs"><button type="button" class="view-tab on" data-tab="tree">区域图谱</button><button type="button" class="view-tab" data-tab="list">条目列表</button></div>' +
        '<div class="view-pane" id="viewTree"><div id="dtHost"></div></div>';
    }
    if (isUp) {
      h += '<div class="view-tabs" id="viewTabs2"><button type="button" class="view-tab on" data-tab="up">改良与单位</button><button type="button" class="view-tab" data-tab="promotions">能力晋升树</button><button type="button" class="view-tab" data-tab="list">条目列表</button></div>' +
        '<div class="view-pane" id="viewUp"><div id="upHost"></div></div>';
    }
    if (isCiv) {
      h += '<div class="civ-tabs" id="civTabs"><button type="button" class="civ-tab on" data-tab="map">世界地图</button>' +
        '<button type="button" class="civ-tab" data-tab="list">条目列表</button></div>' +
        '<div class="civ-mapwrap" id="civMapWrap"><div id="civMap"></div></div>';
    }
    h += '<div class="cat-wrap' + (isCiv || isTree || isUp ? " civ-hidden" : "") + '" id="civListView"><aside class="branch"><p class="branch-t">分支导航</p><ul class="branch-list">';
    c.groups.forEach(function (g, i) {
      var n = g.items ? g.items.length : (g.table ? g.table.length - 1 : 0);
      h += '<li class="branch-item" data-gi="' + i + '"><span class="bn">' + esc(g.title || catName(catId)) + '</span><span class="bc">' + n + "</span></li>";
    });
    h += '</ul></aside><div class="stack">';

    if (catId === "civ" || catId === "res") {
      h += '<div class="catalog-tools"><label for="catalogFilter">' + (catId === "civ" ? "查找文明或领袖" : "查找资源") +
        '</label><input type="search" id="catalogFilter" placeholder="' + (catId === "civ" ? "名称或能力关键词" : "名称、改良或用途") +
        '"><span id="catalogCount" aria-live="polite"></span>' +
        (state.ver !== "2.0" ? '<span class="catalog-legend">绿色文字为本版新增或调整</span>' : "") + "</div>";
    }
    var gal = galleryFor(catId);
    if (gal.length) {
      h += '<div class="grp-gallery' + (gal.length === 1 ? " single" : gal.length === 2 ? " duo" : "") + '">' + gal.map(function (g) {
        return '<figure><img class="fit" src="' + g[0] + '" alt="' + esc(g[1]) + '" loading="lazy"><figcaption>' + esc(g[1]) + "</figcaption></figure>";
      }).join("") + "</div>";
    }

    c.groups.forEach(function (g, gi) {
      var items = g.items || [];
      h += '<section class="grp" id="g' + gi + '" data-gi="' + gi + '">';
      h += '<div class="grp-head"><h3>' + esc(g.title || catName(catId)) + "</h3>" +
        (g.note ? '<p class="grp-note">' + decorate(g.note) + "</p>" : "") +
        '<span class="grp-count">' + (items.length || (g.table ? g.table.length - 1 : 0)) + "</span></div>";
      if (g.table) h += tableHtml(g.table);
      if (items.length) {
        h += '<div class="grid' + (items.length === 1 ? " one" : "") + '">' + items.map(function (it) { return cardHtml(catId, g, it, gi) }).join("") + "</div>";
      }
      h += "</section>";
    });
    h += "</div></div>";
    var order = cats().map(function (x) { return x.id });
    var at = order.indexOf(catId);
    var prev = order[at - 1], next = order[at + 1];
    h += '<nav class="chapnav">' +
      (prev ? '<a class="cn-item" href="#/' + state.ver + "/" + prev + '"><span>上一章</span><b>' + esc(catName(prev)) + "</b></a>" : "<span></span>") +
      (next ? '<a class="cn-item next" href="#/' + state.ver + "/" + next + '"><span>下一章</span><b>' + esc(catName(next)) + "</b></a>" : "<span></span>") +
      "</nav>";
    $("#app").innerHTML = h;

    bindCards();
    if (isCiv) {
      mountCivMap();
      var listView = document.getElementById("civListView");
      $$("#civTabs .civ-tab").forEach(function (b) {
        b.onclick = function () {
          var map = b.getAttribute("data-tab") === "map";
          $$("#civTabs .civ-tab").forEach(function (x) { x.classList.toggle("on", x === b) });
          document.getElementById("civMapWrap").style.display = map ? "" : "none";
          listView.classList.toggle("civ-hidden", map);
          if (map && window.HDMap) HDMap.refresh();
        };
      });
    }
    if (isTree) {
      renderDTrees(document.getElementById("dtHost"));
      $$("#viewTabs .view-tab").forEach(function (b) {
        b.onclick = function () {
          var tree = b.getAttribute("data-tab") === "tree";
          $$("#viewTabs .view-tab").forEach(function (x) { x.classList.toggle("on", x === b) });
          document.getElementById("viewTree").style.display = tree ? "" : "none";
          document.getElementById("civListView").classList.toggle("civ-hidden", tree);
        };
      });
    }
    if (isUp) {
      upFilter="全部"; renderUPTables(document.getElementById("upHost"));
      $$("#viewTabs2 .view-tab").forEach(function (b) {
        b.onclick = function () {
          var up = b.dataset.tab !== "list"; if(up){upFilter=b.dataset.tab==="promotions"?"能力晋升树":"全部";renderUPTables($("#upHost"));}
          $$("#viewTabs2 .view-tab").forEach(function (x) { x.classList.toggle("on", x === b) });
          document.getElementById("viewUp").style.display = up ? "" : "none";
          document.getElementById("civListView").classList.toggle("civ-hidden", up);
        };
      });
    }
    if (catId === "policy") { HDGuide.policy($("#civListView"), c.groups, Number((path[2]||"").replace(/^g/,"")) || (path[2] ? 0 : 1)); return; }
    var filter = $("#catalogFilter");
    if (filter) filter.oninput = function () {
      var q = filter.value.trim().toLowerCase();
      var count = 0;
      $$(".stack .grp").forEach(function (section) {
        var cards = $$(".card", section);
        var hasMatch = false;
        cards.forEach(function (card) {
          card.hidden = !!q && !searchText(card.textContent).includes(q);
          if (!card.hidden) { hasMatch = true; count++; }
        });
        section.hidden = !!q && !hasMatch;
        var branch = $('.branch-item[data-gi="' + section.getAttribute("data-gi") + '"]');
        if (branch) branch.hidden = section.hidden;
      });
      $("#catalogCount").textContent = q ? count + " 条结果" : "";
    };
    $$(".branch-item").forEach(function (li) {
      li.onclick = function () {
        var gi = parseInt(li.getAttribute("data-gi"), 10);
        var el = document.getElementById("g" + gi);
        if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.pageYOffset - 80, behavior: "smooth" });
        setBranch(gi);
      };
    });
    if (path[2] && path[2].length) {
      var target = parseInt(String(path[2]).replace(/^g/, ""), 10);
      setTimeout(function () {
        var el = document.getElementById("g" + target);
        if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.pageYOffset - 80 });
        setBranch(target);
      }, 90);
    } else setBranch(0);
    initScrollSpy();
  }

  function setBranch(gi) {
    $$(".branch-item").forEach(function (l) { l.classList.toggle("on", parseInt(l.getAttribute("data-gi"), 10) === gi) });
  }

  function tableHtml(rows) {
    if (!rows || !rows.length) return "";
    var maxc = 0; rows.forEach(function (r) { if (r.length > maxc) maxc = r.length });
    var h = '<div style="border:1px solid var(--line);border-radius:12px;overflow:auto;max-height:560px"><table class="dw-table" style="font-size:12.8px">';
    h += "<thead><tr>";
    for (var i = 0; i < maxc; i++) h += "<th>" + decorate(rows[0][i] || "") + "</th>";
    h += "</tr></thead><tbody>";
    for (var r = 1; r < rows.length; r++) { h += "<tr>"; for (var c2 = 0; c2 < maxc; c2++) h += "<td>" + decorate(rows[r][c2] || "") + "</td>"; h += "</tr>" }
    return h + "</tbody></table></div>";
  }

  /* ============================ 7. 抽屉 ============================ */
  function bindCards() {
    $$(".card").forEach(function (card) {
      card.onclick = function (ev) {
        if (ev.target.closest("a")) return;
        var ex = ev.target.closest("[data-expand]");
        if (ex) {
          ev.stopPropagation();
          var open = card.classList.toggle("open");
          ex.textContent = open ? "收起" : "展开全文";
          return;
        }
        openEntryFromCard(card);
      };
      card.onkeydown = function (ev) { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); openEntryFromCard(card) } };
    });
  }
  function openEntryFromCard(card) {
    var path = parseHash();
    var catId = card.getAttribute("data-cat") || path[1] || "overview";
    var c = findCat(catId); if (!c) return;
    var gi = parseInt(card.getAttribute("data-gi"), 10) || 0;
    var g = c.groups[gi]; if (!g) return;
    var it = (g.items || [])[Number(card.getAttribute("data-ii"))];
    if (it) showEntry(catId, g, it);
  }
  function showEntry(catId, group, it) {
    var pic = E.picture(catId, group, it, state.ver);
    var screenshot = pic && (/\/workshop-/.test(pic.src) || /^assets\/img\/v22\//.test(pic.src));
    var small = pic && !screenshot;
    var h = '<div class="dw-head' + (small ? "" : " text-only") + '">' + (small ? E.image(pic, it.n, "detail") : "") +
      '<div><p class="dw-kicker">' + esc(catName(catId)) + " · " + esc(group && group.title ? group.title : "") + "</p>" +
      '<h2 class="dw-title" id="drawerTitle">' + esc(it.n || "条目") + "</h2>" +
      '<div class="dw-meta">' + (it.s ? '<span class="card-sub">' + esc(it.s) + "</span>" : "") + badge(it) + "</div></div></div>";
    if (screenshot) h += '<figure class="entry-shot"><a href="' + esc(pic.src) + '" target="_blank" rel="noopener" aria-label="查看原图">' +
      E.image(pic, it.n, "shot") + '</a><figcaption>' + esc(pic.title) + " · 原图</figcaption></figure>";
    h += '<div class="dw-text rich">' + E.effect(it) + "</div>";
    var unitRef = catId === "unit" && window.HD_UNIT_REFERENCE && window.HD_UNIT_REFERENCE[unitNameAliases[it.n] || it.n];
    if (unitRef) {
      h += '<div class="dw-block"><h5>风云变幻百科基础资料</h5><div class="rich">' +
        esc(unitRef.stats.join(" · ")) + (unitRef.upgrades.length ? "<br>升级为：" + esc(unitRef.upgrades.join("、")) : "") +
        (unitRef.requirements ? "<br>" + esc(unitRef.requirements) : "") +
        '</div><p class="grp-note">此处为原版百科数值，HD 版本的改动以本版说明为准。</p><a href="' + esc(unitRef.source) + '" target="_blank" rel="noopener">百科出处</a></div>';
    }
    if (it.chg) h += '<div class="dw-block"><h5>本版调整</h5><div class="chg-line">' + decorate(it.chg) + "</div></div>";
    if (it.old && it.old !== it.t) h += '<div class="dw-block"><h5>改动前</h5><div class="old">' + decorate(it.old) + "</div></div>";
    if (it.note) h += '<div class="dw-block"><h5>附注</h5><div class="old">' + decorate(it.note) + "</div></div>";
    if (it.sub && it.sub.length) h += '<div class="dw-block"><h5>关联</h5><ul class="dw-list">' + it.sub.map(function (s) { return "<li><b>" + esc(s.n) + "</b>　" + decorate(s.t) + "</li>" }).join("") + "</ul></div>";
    if (it.table && it.table.length) h += '<div class="dw-block"><h5>数据表</h5>' + tableHtml(it.table) + "</div>";
    h += entrySources(it, pic);
    $("#drawerBody").innerHTML = h;
    $("#drawer").hidden = false;
    document.body.style.overflow = "hidden";
  }
  function closeDrawer() { $("#drawer").hidden = true; document.body.style.overflow = "" }
  function bindDrawer() {
    $$("[data-close]").forEach(function (el) { el.onclick = closeDrawer });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") { closeDrawer(); closeSearch() } });
  }

  /* ============================ 8. 搜索 ============================ */
  var INDEX = {};
  function buildIndex(v) {
    if (INDEX[v]) return INDEX[v];
    var out = [];
    D.versions[v].cats.forEach(function (c) {
      c.groups.forEach(function (g, gi) {
        (g.items || []).forEach(function (it, ii) { out.push({ cat: c.id, gi: gi, ii: ii, n: it.n || "", t: it.t || "", s: it.s || "", g: g.title || "" }) });
      });
    });
    INDEX[v] = out; return out;
  }
  function openSearch() {
    $("#searchp").hidden = false;
    $("#searchInput").value = "";
    $("#searchInput").focus();
    searchRun("");
  }
  function closeSearch() { $("#searchp").hidden = true }
  function searchRun(q) {
    var list = buildIndex(state.ver);
    var hits = q ? list.filter(function (x) { return searchText(x.n + x.t + x.s + x.g).indexOf(q.toLowerCase()) > -1 }) : list.slice(0, 24);
    $("#searchMeta").textContent = q ? ("命中 " + hits.length + " 条 · 版本 " + state.ver) : ("共 " + list.length + " 条 · 输入关键词检索（版本 " + state.ver + "）");
    var h = "";
    hits.slice(0, 60).forEach(function (x) {
      h += '<div class="sp-hit" data-cat="' + x.cat + '" data-gi="' + x.gi + '" data-ii="' + x.ii + '">' +
        sectionIcon(x.cat) +
        '<div><div class="h-n">' + (q ? hl(x.n, q) : esc(x.n)) + '</div><div class="h-c">' + esc(catName(x.cat)) + " · " + esc(x.g) + "</div>" +
        '<div class="h-t">' + esc((x.t || "").replace(/\[ICON_[^\]]+\]|\[NEWLINE\]/gi, "").slice(0, 64)) + "</div></div></div>";
    });
    $("#searchList").innerHTML = h || '<div class="empty" style="margin:14px"><b>没有匹配条目</b>试试「学院」「金阁寺」「着力点」。</div>';
    $$(".sp-hit").forEach(function (el) {
      el.onclick = function () {
        var cat = el.getAttribute("data-cat");
        var gi = parseInt(el.getAttribute("data-gi"), 10);
        var ii = parseInt(el.getAttribute("data-ii"), 10);
        closeSearch();
        var c = findCat(cat); if (!c) return;
        var g = c.groups[gi]; if (!g) return;
        var it = (g.items || [])[ii]; if (!it) return;
        showEntry(cat, g, it);
      };
    });
  }

  /* ============================ 9. 路由 ============================ */
  function parseHash() {
    var h = (location.hash || "").replace(/^#\/?/, "");
    var parts = h.split("/").map(function (x) { try { return decodeURIComponent(x) } catch (_) { return x } });
    if (parts[0] && D.versions[parts[0]]) { state.ver = parts[0] } else { parts[0] = state.ver }
    return parts;
  }
  function route() {
    var path = parseHash();
    renderTop(path);
    closeDrawer();
    closeSearch();
    window.scrollTo(0, 0);
    if (!path[1]) renderHome(); else renderCat(path);
  }

  /* ============================ 10. 滚动 ============================ */
  var spyOn = false;
  function initScrollSpy() {
    if (spyOn) return; spyOn = true;
    window.addEventListener("scroll", function () {
      var h = document.documentElement;
      var max = h.scrollHeight - h.clientHeight;
      $("#progress").style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + "%";
      $("#totop").classList.toggle("on", h.scrollTop > 700);
      if (!location.hash || location.hash.split("/").length < 3) return;
      var groups = $$("#app .grp:not([hidden])");
      if (!groups.length) return;
      var cur = 0;
      for (var i = 0; i < groups.length; i++) if (groups[i].getBoundingClientRect().top <= 150) cur = i;
      setBranch(Number(groups[cur].getAttribute("data-gi")));
    }, { passive: true });
  }

  /* ============================ 11. 启动 ============================ */
  function loadVersionCatalogs() {
    var civs = window.HD_CIV_PATCH || {};
    var resources = window.HD_RESOURCES || {};
    D.versionOrder.forEach(function (v) {
      var list = D.versions[v].cats;
      var civ = list.find(function (c) { return c.id === "civ" });
      if (civ && civs[v]) civ.groups = civs[v];
      var wonder = list.find(function (c) { return c.id === "wonder" });
      if (wonder && window.HD_VANILLA_WONDERS) {
        var official = new Set(window.HD_VANILLA_WONDERS);
        var aliases = {"佩特拉卡兹尼神殿":"佩特拉古城", "瓦西里升天教堂":"圣瓦西里主教座堂", "大金字塔":"金字塔"};
        var national = new Set(["圣殿","大本营","国立学院","大铁厂","民族史诗","国家主题公园","金融中心","国际机场"]);
        var grouped = {"原版世界奇观 · HD 调整":[], "模组世界奇观 · HD 适配或调整":[], "国家奇观":[]};
        wonder.groups.slice(0,2).forEach(function (g) { (g.items || []).forEach(function (it) {
          var title = national.has(it.n) ? "国家奇观" : official.has(aliases[it.n] || it.n) ? "原版世界奇观 · HD 调整" : "模组世界奇观 · HD 适配或调整";
          grouped[title].push(Object.assign({}, it, {badge: it.badge === "自制" ? "" : it.badge}));
        }); });
        wonder.groups = Object.keys(grouped).map(function (title) { return {title:title,items:grouped[title]}; }).concat(wonder.groups.slice(2).map(function (g) {
          return Object.assign({}, g, {title:g.title.replace("新增 · 奇观","奇观调整"),items:(g.items || []).map(function (it) {return Object.assign({},it,{badge:(g.title.slice(0,3)+" 调整")});})});
        }));
      }
      if (!resources[v]) return;
      var extra = list.find(function (c) { return c.id === "extra" });
      var at = list.findIndex(function (c) { return c.id === "extra" });
      list.splice(at < 0 ? list.length : at, 0, { id: "res", name: "资源", groups: resources[v] });
      if (extra) extra.groups = extra.groups.filter(function (g) { return g.title !== "资源" });
    });
    var at = D.cats.findIndex(function (c) { return c.id === "extra" });
    if (at >= 0) D.cats[at].name = "行业 · 伟人 · 其他";
    D.cats.splice(at < 0 ? D.cats.length : at, 0, { id: "res", name: "资源", desc: "查询加成、奢侈、战略资源及各版本改动" });
  }

  function boot() {
    loadVersionCatalogs();
    var h = (location.hash || "").replace(/^#\/?/, "");
    var p = h.split("/");
    if (p[0] && D.versions[p[0]]) state.ver = p[0];
    $("#searchBtn").onclick = openSearch;
    $("#searchInput").addEventListener("input", function (e) { searchRun(e.target.value.trim()) });
    $$("[data-sclose]").forEach(function (el) { el.onclick = closeSearch });
    bindDrawer();
    $("#totop").onclick = function () { window.scrollTo({ top: 0, behavior: "smooth" }) };
    initScrollSpy();
    window.addEventListener("hashchange", route);
    document.addEventListener("keydown", function (e) {
      if (e.key === "/" && $("#searchp").hidden && document.activeElement.tagName !== "INPUT" && document.activeElement.tagName !== "TEXTAREA") { e.preventDefault(); openSearch() }
    });
    route();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();

