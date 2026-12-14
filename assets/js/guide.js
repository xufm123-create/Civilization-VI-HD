(() => {
  let observer, selected = 'PROMOTION_CLASS_MELEE';
  window.HDGuide = {
    promotions(host, rows, labels, decorate, esc) {
      observer?.disconnect();
      const classes = Object.keys(labels).filter(key => rows.some(r => r.cls === key));
      const groups = [['陆军',0,7],['海军',7,11],['空军',11,13],['特殊',13,16]];
      host.innerHTML = '<nav aria-label="晋升类别">' + groups.map(([name,start,end]) =>
        '<div><strong>'+name+'</strong>'+classes.slice(start,end).map(key =>
          '<button data-class="'+key+'">'+labels[key]+'</button>').join('')+'</div>').join('')+
        '</nav><section class="promotion-tree"></section>';
      const pane = host.querySelector('section');
      function show(key) {
        selected = key;
        host.querySelectorAll('[data-class]').forEach(b => b.setAttribute('aria-pressed', b.dataset.class === key));
        const items = rows.filter(r => r.cls === key).sort((a,b)=>a.level-b.level || a.column-b.column);
        const tech = !items[0].level;
        const byId = new Map(items.map(p=>[p.id,p]));
        pane.innerHTML = '<h3>'+labels[key]+(tech?' · 科技解锁':' · 能力晋升')+'</h3><p>'+
          (tech?'各项能力随对应科技解锁。':'从上往下晋升，多条入线满足其一即可。选择技能查看前置和后续。')+
          '</p><div class="routes '+(tech?'tech':'')+'"><svg aria-hidden="true"></svg>'+
          items.map((p,i)=>'<button class="promotion-card" data-node="'+p.id+'" style="grid-row:'+(p.level||1+Math.floor(i/2))+';grid-column:'+(p.column||1+2*(i%2))+' / span 2">'+
            '<b>'+(tech?'':('Ⅰ Ⅱ Ⅲ Ⅳ'.split(' ')[p.level-1]+'　'))+esc(p.name.trim())+'</b><span>'+decorate(p.description)+'</span></button>').join('')+
          '</div><div class="route-info" aria-live="polite"></div>';
        const graph = pane.querySelector('.routes'), svg = graph.querySelector('svg');
        const nodes = new Map([...graph.querySelectorAll('button')].map(b=>[b.dataset.node,b]));
        let active;
        function draw() {
          const rect = graph.getBoundingClientRect();
          if (!rect.width || tech) return;
          let lines = '';
          for (const p of items) for (const id of p.prereq) {
            const q=byId.get(id), both=q.prereq.includes(p.id);
            if (both && p.column < q.column) continue;
            const a=nodes.get(id).getBoundingClientRect(), b=nodes.get(p.id).getBoundingClientRect();
            const side=q.level===p.level;
            const x=(side?a.right:a.left+a.width/2)-rect.left, y=(side?a.top+a.height/2:a.bottom)-rect.top;
            const u=(side?b.left:b.left+b.width/2)-rect.left, v=(side?b.top+b.height/2:b.top)-rect.top;
            const focus=active===id || active===p.id;
            const arrow=side?'l-7 -4v8z':'l-4 -7h8z';
            lines+='<g opacity="'+(!active||focus?1:.24)+'" color="'+(focus?'#fff1ac':'#cca766')+'"><path d="M'+x+' '+y+' L'+u+' '+v+'" stroke="currentColor" stroke-width="'+(focus?3:1.8)+'"/><path fill="currentColor" d="M'+u+' '+v+arrow+(both?'M'+x+' '+y+'l7 -4v8z':'')+'"/></g>';
          }
          svg.innerHTML=lines;
        }
        function pick(p) {
          active=p?.id;
          nodes.forEach((b,id)=>b.setAttribute('aria-pressed',id===active));
          const info=pane.querySelector('.route-info');
          if(!p){info.innerHTML='';draw();return}
          const links=(arr)=>arr.map(x=>'<button data-to="'+x.id+'">'+esc(x.name)+'</button>').join(' 或 ');
          const next=items.filter(x=>x.prereq.includes(p.id));
          info.innerHTML='<strong>'+esc(p.name)+'</strong>'+(tech?'':'<div>前置　'+(links(p.prereq.map(id=>byId.get(id)))||'无')+'</div><div>后续　'+(links(next)||'无')+'</div>')+
            '<a target="_blank" rel="noopener" href="'+esc(p.source)+'">查看来源 ↗</a>'+(p.hdSource && p.hdSource!==p.source?'<a target="_blank" rel="noopener" href="'+esc(p.hdSource)+'">HD 文本 ↗</a>':'');
          info.querySelectorAll('button').forEach(b=>b.onclick=()=>pick(byId.get(b.dataset.to)));
          draw();
        }
        nodes.forEach((b,id)=>b.onclick=()=>pick(active===id?null:byId.get(id)));
        observer?.disconnect();
        observer=new ResizeObserver(draw);
        observer.observe(graph);
        nodes.forEach(b=>observer.observe(b));
        draw();
      }
      host.querySelectorAll('[data-class]').forEach(b=>b.onclick=()=>show(b.dataset.class));
      show(selected);
    },
    policy(root,groups,initial) {
      const tabs=['政体','政策','总督'];
      const type=g=>g.title==='政体'?0:g.title.includes('总督')?2:1;
      const title=g=>g.title==='政体'?'各政体加成':g.title==='政体与政策'?'政策类型变更':g.title.replace(/^总督 · /,'').replace('政体与政策','政策').replace(/政策$/,'') || g.title;
      root.classList.add('policy-layout');
      const nav=root.querySelector('aside');
      nav.innerHTML='<div class="policy-tabs">'+tabs.map((x,i)=>'<button data-tab="'+i+'">'+x+'</button>').join('')+'</div><div class="policy-sub"></div>';
      root.querySelector('.grp-gallery')?.remove();
      const sections=[...root.querySelectorAll('.grp')];
      const last=[1,2,18];
      function choose(id) {
        const category=type(groups[id]);
        last[category]=id;
        nav.querySelectorAll('[data-tab]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.tab===category));
        nav.querySelector('.policy-sub').innerHTML=groups.map((g,i)=>type(g)!==category?'':'<button data-group="'+i+'" aria-pressed="'+(i===id)+'">'+title(g)+' <small>'+g.items.length+'</small></button>').join('');
        nav.querySelectorAll('[data-group]').forEach(b=>b.onclick=()=>choose(+b.dataset.group));
        sections.forEach((s,i)=>s.hidden=i!==id);
        sections[id].querySelector('h3').textContent=groups[id].title==='政体与政策'?'政策类型变更':groups[id].title.replace('新增 · 政体与政策','新增 · 政策');
        history.replaceState(null,'',location.hash.split('/').slice(0,3).join('/')+'/g'+id);
      }
      nav.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>choose(last[+b.dataset.tab]));
      choose(groups[initial]?initial:1);
    }
  };
})();
