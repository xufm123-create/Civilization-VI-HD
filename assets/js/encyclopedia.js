(function () {
  "use strict";
  const fonts = window.HD_FONT_ICONS || {};
  const media = window.HD_MEDIA || {};
  const index = new Map();
  for (const pic of Object.values(media)) {
    const key = pic.type + ":" + pic.title;
    index.set(key, [...(index.get(key) || []), pic]);
  }
  const terms = {
    "食物": "food", "生产力": "prod", "金币": "gold", "信仰值": "faith",
    "文化值": "culture", "科技值": "science", "旅游业绩": "tourism", "宜居度": "amenity",
    "住房": "housing", "电力": "power", "时代得分": "era", "战斗力": "combat",
    "移动力": "movement", "远程攻击力": "ranged", "近战攻击力": "combat", "射程": "range",
    "伟人点数": "gp", "伟人点": "gp",
    "大科学家点数": "scientist", "大作家点数": "writer", "大工程师点数": "engineer",
    "大商人点数": "merchant", "大预言家点数": "prophet", "大将军点数": "general",
    "海军统帅点数": "admiral", "大艺术家点数": "artist", "大音乐家点数": "musician",
    "总督头衔": "governor", "蛮族哨站": "barbarian", "原始首都": "capital", "首都": "capital",
    "尤里卡": "eureka", "鼓舞": "inspiration", "著作槽位": "workWriting", "贸易路线容量": "trade",
    "公民": "citizen", "人口": "citizen", "使者": "envoy",
    "外交支持": "diplomaticFavor", "影响力点数": "influence"
  };
  const tags = {
    food:"food", production:"prod", gold:"gold", faith:"faith", culture:"culture", science:"science",
    tourism:"tourism", amenities:"amenity", housing:"housing", power:"power", loyalty:"loyalty",
    glory_normal_age:"era", glory_golden_age:"goldenAge", erascore:"era", strength:"combat",
    movement:"movement", rangedstrength:"ranged", rangedstrength_large:"ranged", range:"range",
    greatperson:"gp", greatscientist:"scientist", greatwriter:"writer", greatprophet:"prophet",
    greatengineer:"engineer", greatgeneral:"general", greatadmiral:"admiral", greatartist:"artist",
    greatmusician:"musician", greatmerchant:"merchant", governor:"governor", governortitle:"governor",
    citizen:"citizen", capital:"capital", envoy:"envoy", civicboosted:"inspiration", techboosted:"eureka",
    greatwork_writing:"workWriting", barbarian:"barbarian", traderoute:"trade",
    religion:"religion", stat_grievance:"stat_grievance", tradingpost:"tradingpost", vislimited:"vislimited",
    resource_coal:"resource_coal", resource_horses:"resource_horses", resource_iron:"resource_iron",
    diplomatic_favor:"diplomaticFavor", favor:"diplomaticFavor", influenceperturn:"influence",
    charges:"charges"
  };
  const sorted = Object.keys(terms).sort((a, b) => b.length - a.length);
  const termPattern = new RegExp(sorted.join("|"), "g");
  const escape = value => String(value ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;")
    .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const inline = key => fonts[key] ? '<img class="yi" src="' + escape(fonts[key].src) +
    '" alt="" aria-hidden="true">' : "";
  const link = (url, label) => /^https?:\/\//i.test(url || "") ?
    '<a href="' + escape(url) + '" target="_blank" rel="noopener">' + escape(label) + "</a>" : "";

  function decorate(value) {
    const text = String(value ?? "");
    // Game text already specifies exactly which words carry a FontIcon.
    const native = /\[ICON_/i.test(text);
    const tokens = /https?:\/\/[^\s，。；、）<>\[\]"]+|\[ICON_([A-Z0-9_]+)\]|\[NEWLINE\]|\[COLOR_[^\]]+\]|\[ENDCOLOR\]|\n/gi;
    const plain = chunk => {
      const escaped = escape(chunk);
      if (native) return escaped;
      return escaped.replace(termPattern, (word, at, all) => {
        const after = all.slice(at + word.length);
        if (word === "人口" && /^(增长|上限|限制|数量|密度)/.test(after)) return word;
        if (word === "住房" && /^(区|改良)/.test(after)) return word;
        if (word === "鼓舞" && /^(人心|士气)/.test(after)) return word;
        if (word === "金币" && /^袋/.test(after)) return word;
        return inline(terms[word]) + word;
      });
    };
    let out = "";
    let from = 0;
    for (const hit of text.matchAll(tokens)) {
      out += plain(text.slice(from, hit.index));
      if (hit[1]) out += inline(tags[hit[1].toLowerCase()]);
      else if (/^https?:/i.test(hit[0])) {
        const url = hit[0].replace(/[.,;]+$/, "");
        out += link(url, url) + escape(hit[0].slice(url.length));
      } else if (/^\n$|^\[NEWLINE\]$/i.test(hit[0])) out += "<br>";
      from = hit.index + hit[0].length;
    }
    return out + plain(text.slice(from));
  }

  function highlight(text, query) {
    const raw = String(text ?? "");
    const at = raw.toLowerCase().indexOf(query.toLowerCase());
    return at < 0 ? escape(raw) : escape(raw.slice(0, at)) + "<mark>" +
      escape(raw.slice(at, at + query.length)) + "</mark>" + escape(raw.slice(at + query.length));
  }

  const aliases = {
    wonders: {
      "大金字塔":"BUILDING_PYRAMIDS", "佩特拉卡兹尼神殿":"BUILDING_PETRA", "罗马斗兽场":"BUILDING_COLOSSEUM",
      "瓦西里升天教堂":"BUILDING_ST_BASILS_CATHEDRAL", "圣瓦西里主教座堂":"BUILDING_ST_BASILS_CATHEDRAL"
    },
    improvements: { "梯田":"IMPROVEMENT_TERRACE_FARM", "梯田农场":"IMPROVEMENT_TERRACE_FARM",
      "印加路网":"IMPROVEMENT_QHAPAQ_NAN", "坟墩":"IMPROVEMENT_KURGAN",
      "城堡庄园":"IMPROVEMENT_CHATEAU", "市立公园":"IMPROVEMENT_CITY_PARK" },
    units: { "浆帆船":"UNIT_GALLEY", "重战车":"UNIT_HEAVY_CHARIOT", "剑士":"UNIT_SWORDSMAN",
      "喷气战斗机":"UNIT_JET_FIGHTER", "喷气轰炸机":"UNIT_JET_BOMBER",
      "战列舰":"UNIT_BATTLESHIP",
      "雄鹰武士":"UNIT_AZTEC_EAGLE_WARRIOR", "狂战士":"UNIT_NORWEGIAN_BERSERKER",
      "U型潜艇":"UNIT_GERMAN_UBOAT", "持盾兵":"UNIT_MACEDONIAN_HYPASPIST",
      "七省号":"UNIT_DE_ZEVEN_PROVINCIEN", "托阿":"UNIT_MAORI_TOA",
      "双排桨船":"UNIT_PHOENICIA_BIREME", "赫夫苏尔":"UNIT_GEORGIAN_KHEVSURETI",
      "长枪兵":"UNIT_PIKEMAN", "战车射手":"UNIT_EGYPTIAN_CHARIOT_ARCHER",
      "投石手":"UNIT_MAYAN_HULCHE", "平原骑兵":"UNIT_COLOMBIAN_LLANERO",
      "印比":"UNIT_ZULU_IMPI", "马隆突袭者":"UNIT_MAPUCHE_MALON_RAIDER",
      "萨巴特":"UNIT_BABYLONIAN_SABUM_KIBITTUM", "奥基赫奇特瓦":"UNIT_CREE_OKIHTCITAW",
      "铁甲骑兵":"UNIT_BYZANTINE_TAGMA", "越南战象":"UNIT_VIETNAMESE_VOI_CHIEN" }
  };

  function picture(cat, group, item, version) {
    if (item.media) return item.media;
    if (version === "2.2" && cat === "district" && /建筑/.test(group?.title || "")) {
      const hdId = (window.HD_BUILDING_ICONS || {})[item.n];
      if (hdId && media[hdId]) return media[hdId];
    }
    if (version === "2.0" && cat === "res" && media["HD20_ART_" + item.mediaId]) {
      return media["HD20_ART_" + item.mediaId];
    }
    if (version === "2.2" && cat === "res" && media["HD_ART_" + item.mediaId]) {
      return media["HD_ART_" + item.mediaId];
    }
    if (item.mediaId) return media[item.mediaId];
    const title = group?.title || "";
    let type;
    if (cat === "civ") type = "civilizations";
    if (cat === "wonder") type = "wonders";
    if (cat === "district") type = /建筑/.test(title) ? "buildings" : "districts";
    if (cat === "unit") type = /改良/.test(title) ? "improvements" : "units";
    if (cat === "res") type = "resources";
    if (cat === "citystate") type = "citystates";
    if (cat === "extra" && /伟人/.test(title)) type = "greatpeople";
    if (cat === "policy" && /总督/.test(title)) type = "governors";
    if (version === "2.2" && type === "governors") {
      const governor = title.match(/^总督 · (.+)$/)?.[1] || item.n;
      const panel = index.get("governors:" + governor);
      if (panel?.length === 1) return panel[0];
    }
    if (version === "2.2" && type === "improvements" && media["HD_IMPROVEMENT_" + item.n]) {
      return media["HD_IMPROVEMENT_" + item.n];
    }
    if (version === "2.2" && type === "units" && media["HD_UNIT_" + item.n]) {
      return media["HD_UNIT_" + item.n];
    }
    if (version === "2.2" && type === "wonders" && media["HD_WONDER_" + item.n]) {
      return media["HD_WONDER_" + item.n];
    }
    if (version !== "2.0" && type === "wonders" && ["圣母院","巴黎圣母院"].includes(item.n)) {
      return media.HD_WONDER_巴黎圣母院;
    }
    const id = aliases[type]?.[item.n];
    if (id && media[id]) return media[id];
    let hits = index.get(type + ":" + item.n);
    if (hits && cat === "civ") {
      hits = hits.filter(p => (/领袖/.test(title) ? /^LEADER_/ : /^CIVILIZATION_/).test(p.id));
    }
    return hits?.length === 1 ? hits[0] : null;
  }

  function image(pic, name, mode) {
    return '<img class="entry-img entry-img-' + mode + '" src="' + escape(pic.src) +
      '" alt="' + escape(pic.title || name) + '" loading="lazy" decoding="async">';
  }

  function effect(item) {
    const text = item.t || "";
    if (!item.old || text === item.old) {
      return item.badge?.includes("新增") ? '<span class="ability-change">' + decorate(text) + "</span>" : decorate(text);
    }
    const pieces = s => s.replace(/\[NEWLINE\]/gi, "\n").match(/[^。；\n]+[。；]?|[。；\n]/g) || [];
    const normalized = s => s.replace(/\[ICON_[^\]]+\]|\[NEWLINE\]|[。；\s]/gi, "");
    const previous = new Set(pieces(item.old).map(normalized));
    return pieces(text).map(part => {
      const key = normalized(part);
      const rendered = decorate(part);
      return key && !previous.has(key) ? '<span class="ability-change">' + rendered + "</span>" : rendered;
    }).join("");
  }

  window.HD_ENCYCLOPEDIA = { escape, decorate, highlight, picture, image, effect, link };
})();
