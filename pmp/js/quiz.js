(function(){
  var DATA=window.PMP_QUIZ, CASES=window.PMP_CASES;
  var DOMN={1:'People',2:'Process',3:'Business Environment'};
  var DFJP={Easy:'基礎',Medium:'標準',Hard:'応用'};
  var APJP={P:'予測型',A:'アジャイル型',H:'ハイブリッド・共通'};
  var LET=['A','B','C','D','E'];
  var SKEY='pmp-quiz-session-v1';
  var sel={doms:[1,2,3],diff:'all',type:'all',count:10,mode:'practice'};
  var S=null;
  var $=function(id){return document.getElementById(id);};
  var byId={};
  DATA.forEach(function(q){byId[q.id]=q;});

  function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}
  function isMulti(q){return q.a.length>1;}
  function typeOk(q,type){return type==='all'||(type==='multi'&&isMulti(q))||(type==='case'&&q.s)||(type==='single'&&!isMulti(q)&&!q.s);}
  function pick(doms,diff,type){return DATA.filter(function(q){return doms.indexOf(q.d)>-1&&(diff==='all'||q.df===diff)&&typeOk(q,type);});}
  function letters(a){return a.map(function(i){return LET[i];}).join('・');}
  function isAnswered(k){return S.answers[k].length===byId[S.order[k]].a.length;}
  function isCorrect(k){var q=byId[S.order[k]],a=S.answers[k];return a.length===q.a.length&&q.a.every(function(i){return a.indexOf(i)>-1;});}
  function shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}

  function pill(label,cnt,on,fn){
    var b=document.createElement('button');b.type='button';b.className='pill'+(on?' on':'');b.setAttribute('aria-pressed',on);
    b.innerHTML='<span>'+label+'</span><span class="cnt">'+cnt+'</span>';b.onclick=fn;return b;
  }
  function buildSetup(){
    var avail=pick(sel.doms,sel.diff,sel.type).length;
    if(sel.count!=='all'&&sel.count>avail)sel.count='all';
    var box=$('domOpts'),all=sel.doms.length===3;box.innerHTML='';
    box.appendChild(pill('すべて',pick([1,2,3],sel.diff,sel.type).length,all,function(){sel.doms=all?[]:[1,2,3];buildSetup();}));
    [1,2,3].forEach(function(d){
      var i=sel.doms.indexOf(d);
      box.appendChild(pill('D'+d+' '+DOMN[d],pick([d],sel.diff,sel.type).length,i>-1,function(){if(i>-1)sel.doms.splice(i,1);else sel.doms.push(d);buildSetup();}));
    });
    box=$('diffOpts');box.innerHTML='';
    [['all','すべて'],['Easy','基礎'],['Medium','標準'],['Hard','応用']].forEach(function(p){
      box.appendChild(pill(p[1],pick(sel.doms,p[0],sel.type).length,sel.diff===p[0],function(){sel.diff=p[0];buildSetup();}));
    });
    box=$('typeOpts');box.innerHTML='';
    [['all','すべて'],['single','単一選択'],['multi','複数選択'],['case','ケース問題']].forEach(function(p){
      box.appendChild(pill(p[1],pick(sel.doms,sel.diff,p[0]).length,sel.type===p[0],function(){sel.type=p[0];buildSetup();}));
    });
    box=$('countSeg');box.innerHTML='';
    [5,10,20,60].filter(function(n){return n<avail;}).concat('all').forEach(function(n){
      var b=document.createElement('button');b.type='button';b.className=sel.count===n?'on':'';
      b.textContent=n==='all'?'すべて('+avail+')':n+'問';b.onclick=function(){sel.count=n;buildSetup();};box.appendChild(b);
    });
    var n=sel.count==='all'?avail:sel.count;
    $('startBtn').disabled=!avail;
    $('startMeta').innerHTML=avail?'出題可能 <b>'+avail+'</b> 問中 <b>'+n+'</b> 問を出題':'条件に合う問題がありません';
  }
  [].forEach.call($('modeSeg').children,function(b){
    b.onclick=function(){
      sel.mode=b.dataset.mode;
      [].forEach.call($('modeSeg').children,function(x){x.classList.toggle('on',x===b);});
      $('modeHint').textContent=sel.mode==='practice'?'練習モード：1問ごとに正誤と解説を確認できます。':'試験モード：全問の解答後に採点します。';
    };
  });

  // 同じケースの設問が離れると本文を読み直すことになるため、ケース単位でまとめて並べる
  function arrange(pool,n){
    var groups={},list=[];
    pool.forEach(function(q){var k=q.s||q.id;if(!groups[k]){groups[k]=[];list.push(k);}groups[k].push(q.id);});
    var out=[];
    shuffle(list).forEach(function(k){groups[k].forEach(function(id){if(out.length<n)out.push(id);});});
    return out;
  }
  function start(ids,mode){
    S={order:ids,idx:0,answers:ids.map(function(){return[];}),locked:ids.map(function(){return false;}),mode:mode};
    save();show('quiz');render();window.scrollTo(0,0);
  }
  function save(){try{localStorage.setItem(SKEY,JSON.stringify(S));}catch(e){}}
  function clear(){try{localStorage.removeItem(SKEY);}catch(e){}S=null;}
  function load(){
    try{
      var s=JSON.parse(localStorage.getItem(SKEY));
      return s&&s.order&&s.order.length&&s.answers.length===s.order.length&&s.idx<s.order.length&&s.order.every(function(id){return byId[id];})?s:null;
    }catch(e){return null;}
  }
  function show(name){
    ['setup','quiz','result'].forEach(function(s){$(s).classList.toggle('active',s===name);});
    $('toSetup').style.display=name==='setup'?'none':'';
    if(name==='setup')$('bar').style.width='0';
    $('resumeBox').style.display=name==='setup'&&S?'':'none';
  }
  function reasons(q,a){
    return q.c.map(function(t,i){
      return q.a.indexOf(i)>-1?'':'<div class="rrow"><span class="rk '+(a.indexOf(i)>-1?'wr':'rel')+'">'+LET[i]+(a.indexOf(i)>-1?' · 選択':'')+'</span><span class="rv">'+esc(q.wr[i])+'</span></div>';
    }).join('');
  }
  function caseHTML(q){
    var c=CASES[q.s];
    return '<div class="casebox"><div class="caseh">ケース：'+esc(c.t)+'</div><p>'+esc(c.x)+'</p></div>';
  }
  function render(){
    var i=S.idx,q=byId[S.order[i]],total=S.order.length,a=S.answers[i],locked=S.locked[i],need=q.a.length,last=i===total-1,practice=S.mode==='practice';
    $('qNum').textContent=i+1;$('qTotal').textContent='/ '+total;
    $('qProg').style.width=$('bar').style.width=(i/total*100)+'%';
    var done=S.order.filter(function(_,k){return practice?S.locked[k]:isAnswered(k);}).length;
    $('qScore').textContent=practice?'正解 '+S.order.filter(function(_,k){return S.locked[k]&&isCorrect(k);}).length+' / '+done:'解答済 '+done+' / '+total;
    $('qMeta').innerHTML='<span class="chip sky">D'+q.d+' '+DOMN[q.d]+' · T'+q.t+'</span><span class="chip">'+DFJP[q.df]+'</span><span class="chip">'+APJP[q.ap]+'</span>'+(need>1?'<span class="chip multi">'+need+'つ選択</span>':'')+'<span class="chip">'+q.id+'</span>';
    $('qCase').innerHTML=q.s?caseHTML(q):'';
    $('qStem').textContent=q.q;
    var box=$('qChoices');box.innerHTML='';
    q.c.forEach(function(t,ci){
      var b=document.createElement('button'),on=a.indexOf(ci)>-1;b.type='button';b.className='choice';b.setAttribute('aria-pressed',on);
      b.innerHTML='<span class="cl">'+LET[ci]+'</span><span>'+esc(t)+'</span>';
      if(practice&&locked){
        b.disabled=true;
        if(q.a.indexOf(ci)>-1)b.classList.add('correct');else if(on)b.classList.add('wrong');
      }else{
        if(on)b.classList.add('sel');
        b.onclick=function(){choose(ci);};
      }
      box.appendChild(b);
    });
    var rev=$('qReveal'),open=practice&&locked;
    rev.classList.toggle('show',open);
    rev.innerHTML=open?'<div class="verdict '+(isCorrect(i)?'ok':'no')+'">'+(isCorrect(i)?'◎ 正解':'✕ 不正解')+'<span class="tag">正解は '+letters(q.a)+'</span></div><div class="rrow"><span class="rk ex">解説</span><span class="rv">'+esc(q.ex)+'</span></div>'+reasons(q,a)+'<div class="rrow"><span class="rk rel">教科書</span><span class="rv"><a class="tlink" href="textbook.html#t'+q.d+'-'+q.t+'">D'+q.d+' タスク'+q.t+' を読む</a></span></div>':'';
    $('gradeBtn').style.display=practice&&!locked&&need>1?'':'none';
    $('gradeBtn').disabled=a.length!==need;
    $('examNote').textContent=practice&&!locked?(need>1?a.length+' / '+need+' 選択中':'選択肢を選ぶと解説が出ます'):(!practice&&last&&done<total?'未解答が '+(total-done)+' 問あります':'');
    $('prevBtn').disabled=i===0;
    $('nextBtn').style.display=last?'none':'';$('nextBtn').disabled=practice&&!locked;
    $('submitBtn').style.display=last?'':'none';$('submitBtn').disabled=practice&&!locked;
    $('submitBtn').textContent=practice?'結果を見る':'採点する';
  }
  function choose(ci){
    var q=byId[S.order[S.idx]],a=S.answers[S.idx],at=a.indexOf(ci);
    if(!isMulti(q)){S.answers[S.idx]=[ci];if(S.mode==='practice')S.locked[S.idx]=true;}
    else if(at>-1)a.splice(at,1);
    else if(a.length<q.a.length)a.push(ci);
    save();render();
    var b=$('qChoices').children[ci];if(b&&!b.disabled)b.focus();
  }
  function move(n){S.idx+=n;save();render();window.scrollTo(0,0);}
  function finish(){
    var total=S.order.length,ok=0,dom={};
    S.order.forEach(function(id,k){var d=byId[id].d,c=isCorrect(k);dom[d]=dom[d]||{c:0,t:0};dom[d].t++;if(c){ok++;dom[d].c++;}});
    var pct=Math.round(ok/total*100);
    show('result');window.scrollTo(0,0);$('bar').style.width='100%';
    $('ring').style.setProperty('--col',pct>=75?'var(--emerald)':pct>=50?'var(--amber)':'var(--rose)');
    $('ring').style.setProperty('--p',pct);$('ringPct').textContent=pct+'%';
    $('resFrac').textContent=ok+' / '+total;$('resMode').textContent=S.mode==='practice'?'練習モード':'試験モード';
    $('resHead').textContent=pct>=75?'よく理解できています':pct>=50?'あと一歩です':'基礎を固めましょう';
    $('resTip').textContent='本教材での正答率です。本試験の合否を予測するものではありません。誤答の理由と、同じタスクの教科書を確認しましょう。';
    $('domBreak').innerHTML=Object.keys(dom).sort().map(function(d){
      var o=dom[d],p=Math.round(o.c/o.t*100);
      return '<div class="dbrow"><div><div class="dbname"><span class="dn">D'+d+'</span><span>'+DOMN[d]+'</span></div><div class="dbtrack"><i style="width:'+p+'%"></i></div></div><div class="dbpct">'+o.c+'/'+o.t+'</div></div>';
    }).join('');
    $('reviewList').innerHTML=S.order.map(function(id,k){
      var q=byId[id],a=S.answers[k],c=isCorrect(k);
      return '<details><summary><span class="ix '+(c?'ok':'no')+'">'+(c?'✓':'✕')+'</span><span class="qx">'+esc(q.q)+'</span></summary><div class="body">'+(q.s?caseHTML(q):'')+'<p class="ans">あなたの解答：<span class="'+(c?'ok':'no')+'">'+(a.length?a.map(function(i){return LET[i]+'．'+esc(q.c[i]);}).join(' ／ '):'未解答')+'</span></p>'+(c?'':'<p class="ans">正解：<span class="ok">'+q.a.map(function(i){return LET[i]+'．'+esc(q.c[i]);}).join(' ／ ')+'</span></p>')+'<p class="exp">'+esc(q.ex)+'</p>'+reasons(q,a)+'</div></details>';
    }).join('');
    $('wrongBtn').style.display=ok===total?'none':'';
    // 採点済みの回を「再開」させないため、保存だけを消して画面用の状態は残す
    try{localStorage.removeItem(SKEY);}catch(e){}
  }
  $('gradeBtn').onclick=function(){S.locked[S.idx]=true;save();render();};
  $('nextBtn').onclick=function(){move(1);};
  $('prevBtn').onclick=function(){move(-1);};
  $('submitBtn').onclick=finish;
  $('startBtn').onclick=function(){var p=pick(sel.doms,sel.diff,sel.type);start(arrange(p,sel.count==='all'?p.length:sel.count),sel.mode);};
  $('retryBtn').onclick=function(){start(arrange(S.order.map(function(id){return byId[id];}),S.order.length),S.mode);};
  $('wrongBtn').onclick=function(){start(S.order.filter(function(_,k){return !isCorrect(k);}),S.mode);};
  $('backBtn').onclick=function(){clear();buildSetup();show('setup');window.scrollTo(0,0);};
  $('toSetup').onclick=function(){if($('result').classList.contains('active'))clear();buildSetup();show('setup');window.scrollTo(0,0);};
  $('resumeBtn').onclick=function(){show('quiz');render();};
  buildSetup();S=load();show('setup');
})();
