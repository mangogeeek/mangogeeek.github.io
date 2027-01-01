(function(){
  var root=document.documentElement,b=document.getElementById('theme'),mq=matchMedia('(prefers-color-scheme: dark)');
  function dark(){return root.dataset.theme?root.dataset.theme==='dark':mq.matches}
  function label(){b.textContent=dark()?'Light':'Dark';b.setAttribute('aria-label','Switch to the '+(dark()?'light':'dark')+' look')}
  b.onclick=function(){root.dataset.theme=dark()?'light':'dark';try{localStorage.setItem('theme',root.dataset.theme)}catch(e){}label()};label();
  var q=document.getElementById('q');if(!q)return;
  var out=document.getElementById('results'),browse=document.getElementById('browse'),data=null,
      src=document.querySelector('script[src*="site.js"]').getAttribute('src').replace('assets/js/site.js','search.json');
  document.getElementById('search').onsubmit=function(e){e.preventDefault()};
  function load(){return data?Promise.resolve(data):fetch(src).then(function(r){return r.json()}).then(function(d){return data=d})}
  function run(){
    var words=q.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
    out.hidden=!words.length;browse.hidden=!!words.length;if(!words.length)return;
    load().then(function(all){
      var hits=all.map(function(p){var t=p.title.toLowerCase(),g=p.tags.toLowerCase(),x=p.text.toLowerCase(),s=0;
        for(var i=0;i<words.length;i++){var w=words[i],n=(t.includes(w)?5:0)+(g.includes(w)?3:0)+(x.includes(w)?1:0);if(!n)return null;s+=n}
        var at=Math.max(0,x.indexOf(words[0])-60);return{p:p,s:s,cut:(at?'… ':'')+p.text.slice(at,at+170).trim()+' …'}}).filter(Boolean).sort(function(a,b){return b.s-a.s});
      out.innerHTML='';var h=document.createElement('h2');h.textContent=hits.length?hits.length+(hits.length===1?' guide':' guides')+' found':'No guides match “'+q.value.trim()+'”. Try a shorter word.';out.appendChild(h);
      hits.forEach(function(r){var d=document.createElement('article'),t=document.createElement('h3'),a=document.createElement('a'),p=document.createElement('p');a.href=r.p.url;a.textContent=r.p.title;t.appendChild(a);p.textContent=r.cut;d.append(t,p);out.appendChild(d)});
    }).catch(function(){out.textContent='Search isn’t available right now. Reload the page to try again.'});
  }
  q.oninput=run;if(q.value)run();
})();
