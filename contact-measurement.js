(() => {
  'use strict';
  const CHOICE='gottman_measurement_v1', GA_CHOICE='gottman_analytics_v1', AD='gottman_ad_click_v1', PREFIX='gottman_contact_transfer_v1:';
  const KEYS=['gclid','gbraid','wbraid'];
  const validID=v=>typeof v==='string' && /^[A-Za-z0-9._~-]{6,512}$/.test(v);
  let choice='', gaChoice='';
  try { choice=localStorage.getItem(CHOICE)||''; gaChoice=localStorage.getItem(GA_CHOICE)||''; } catch (_) {}
  const lv=document.documentElement.lang.toLowerCase().startsWith('lv');
  const strings=lv?{title:'Mērījumu iestatījumi',body:'Pēc izvēles atļaujiet apkopot vietnes skatījumus un klikšķus uz saziņas pogām (Google Analytics) un/vai reklāmas klikšķus (Google Ads). Netiek nosūtīts konkrētās lapas saturs, ziņas teksts vai testa atbildes. Personalizēta reklāma netiek izmantota.',gaYes:'Analītika: atļaut',gaNo:'Analītika: noraidīt',adYes:'Reklāma: atļaut',adNo:'Reklāma: noraidīt',settings:'Mērījumu iestatījumi',privacy:'Privātums'}:{title:'Настройки измерения',body:'По вашему выбору можно считать просмотры сайта и клики по кнопкам связи (Google Analytics) и/или переходы из рекламы (Google Ads). Содержание конкретной страницы, текст сообщений и ответы тестов не передаются. Персонализированная реклама не используется.',gaYes:'Аналитика: разрешить',gaNo:'Аналитика: отказать',adYes:'Реклама: разрешить',adNo:'Реклама: отказать',settings:'Настройки измерения',privacy:'Конфиденциальность'};
  function gaFrame(event,done=()=>{}){
    const frame=document.createElement('iframe');frame.setAttribute('sandbox','allow-scripts');frame.setAttribute('referrerpolicy','no-referrer');frame.setAttribute('title','Analytics');frame.setAttribute('aria-hidden','true');frame.style.display='none';let closed=false;
    const end=()=>{if(closed)return;closed=true;window.removeEventListener('message',onMessage);frame.remove();done();};
    const onMessage=e=>{if(e.source===frame.contentWindow&&e.origin==='null'&&e.data==='gottman-ga-done')end();};
    window.addEventListener('message',onMessage);frame.onload=()=>frame.contentWindow.postMessage(event,'*');frame.src='/analytics-measurement/';document.body.append(frame);setTimeout(end,1200);return end;
  }
  let gaPageSent=false, stopGA;
  function trackPage(){if(gaChoice==='yes'&&!gaPageSent){gaPageSent=true;stopGA=gaFrame('page_view');}}
  function captureAd(){
    if(choice!=='yes')return;
    try {const p=new URLSearchParams(location.search);for(const key of KEYS){const id=p.get(key);if(validID(id)){localStorage.setItem(AD,JSON.stringify({key,id,expires:Date.now()+30*86400000}));break;}}}catch(_){}
  }
  function sweep(clearAll=false){try{for(const key of Object.keys(localStorage)){if(!key.startsWith(PREFIX))continue;try{const x=JSON.parse(localStorage.getItem(key));if(clearAll||!x||x.expires<Date.now())localStorage.removeItem(key);}catch(_){localStorage.removeItem(key);}}}catch(_){}}
  sweep();
  try { const ad=JSON.parse(localStorage.getItem(AD)||'null'); if(ad && (!Number.isFinite(ad.expires)||ad.expires<Date.now())) localStorage.removeItem(AD); } catch (_) {}
  captureAd();
  const panel=document.createElement('section'); panel.setAttribute('aria-label',strings.title);
  panel.style.cssText='position:fixed;left:12px;bottom:84px;z-index:100001;max-width:min(420px,calc(100vw - 24px));padding:14px;background:#fff;color:#222;border:1px solid #ccc;border-radius:12px;box-shadow:0 6px 24px #0002;font:14px/1.45 system-ui,sans-serif;box-sizing:border-box';
  function showPanel(show){panel.hidden=!show;panel.style.display=show?'block':'none';}
  showPanel(false);
  const title=document.createElement('strong');title.textContent=strings.title;
  const p=document.createElement('p');p.textContent=strings.body;p.style.cssText='margin:5px 0 10px';
  const row=document.createElement('div');row.style.cssText='display:flex;flex-wrap:wrap;gap:8px;align-items:center';
  function button(label,fn){const b=document.createElement('button');b.type='button';b.textContent=label;b.style.cssText='font:inherit;padding:8px 10px;background:white;color:#222;border:1px solid #555;border-radius:7px;cursor:pointer';b.addEventListener('click',fn);return b;}
  const decided=v=>v==='yes'||v==='no';
  function showState(){for(const [b,v] of stateButtons){b.setAttribute('aria-pressed',String(v()===true));b.style.background=v()?'#e1f3ef':'white';}}
  function maybeClose(){showState();showPanel(!(decided(choice)&&decided(gaChoice)));}
  function setChoice(value){choice=value;try{localStorage.setItem(CHOICE,value);if(value==='no')localStorage.removeItem(AD);}catch(_){}if(value==='yes')captureAd();if(value==='no'&&gaChoice==='no')sweep(true);maybeClose();}
  function setGAChoice(value){gaChoice=value;try{localStorage.setItem(GA_CHOICE,value);}catch(_){}if(value==='no'){stopGA?.();if(choice==='no')sweep(true);}else trackPage();maybeClose();}
  const policy=document.createElement('a');policy.href=lv?'/privacy.html#measurement-lv':'/privacy.html#measurement';policy.textContent=strings.privacy;policy.style.cssText='color:#165e62;text-decoration:underline';
  const stateButtons=[[button(strings.gaYes,()=>setGAChoice('yes')),()=>gaChoice==='yes'],[button(strings.gaNo,()=>setGAChoice('no')),()=>gaChoice==='no'],[button(strings.adYes,()=>setChoice('yes')),()=>choice==='yes'],[button(strings.adNo,()=>setChoice('no')),()=>choice==='no']];
  row.append(...stateButtons.map(x=>x[0]),policy);panel.append(title,p,row);document.body.append(panel);
  const settings=button(strings.settings,()=>{showState();showPanel(panel.hidden);if(!panel.hidden)panel.querySelector('button').focus();});settings.style.cssText+=';margin:8px;display:inline-block';
  (document.querySelector('footer')||document.body).append(settings);
  maybeClose();trackPage();
  window.addEventListener('storage',e=>{if(e.key===CHOICE){choice=e.newValue||'';maybeClose();}if(e.key===GA_CHOICE){gaChoice=e.newValue||'';if(gaChoice!=='yes')stopGA?.();else trackPage();maybeClose();}});
  document.addEventListener('click',e=>{
    if(!e.isTrusted||e.button!==0||e.defaultPrevented)return;
    const a=e.target.closest?.('a[href]');if(!a||a.closest('.feedback-btn,.test-actions,#testModal,.js-start-test-btn'))return;
    let target,attribution,token;
    try{
      const adsOk=localStorage.getItem(CHOICE)==='yes', gaOk=localStorage.getItem(GA_CHOICE)==='yes';if(!adsOk&&!gaOk)return;
      target=new URL(a.getAttribute('href'),location.href);
      if(target.protocol!=='https:'||target.hostname!=='wa.me'||target.pathname!=='/37126037277')return;
      attribution=adsOk?JSON.parse(localStorage.getItem(AD)||'null'):null;
      if(!attribution||!KEYS.includes(attribution.key)||!validID(attribution.id)||!Number.isFinite(attribution.expires)||attribution.expires<Date.now())attribution=null;
      if(!attribution&&!gaOk)return;
      token=crypto.randomUUID();
      localStorage.setItem(PREFIX+token,JSON.stringify({destination:target.href,expires:Date.now()+120000}));
    }catch(_){return;}
    const bridge=new URL('/contact-measurement/',location.origin);if(attribution)bridge.searchParams.set(attribution.key,attribution.id);bridge.hash=token;
    const oldHref=a.getAttribute('href'),oldRel=a.getAttribute('rel'),oldPolicy=a.getAttribute('referrerpolicy');
    a.setAttribute('href',bridge.href);a.setAttribute('rel',((oldRel||'')+' noopener noreferrer').trim());a.setAttribute('referrerpolicy','no-referrer');
    setTimeout(()=>{if(a.getAttribute('href')!==bridge.href)return;a.setAttribute('href',oldHref);if(oldRel===null)a.removeAttribute('rel');else a.setAttribute('rel',oldRel);if(oldPolicy===null)a.removeAttribute('referrerpolicy');else a.setAttribute('referrerpolicy',oldPolicy);},0);
  },true);
})();
