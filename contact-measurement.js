(() => {
  'use strict';
  const CHOICE='gottman_measurement_v1', GA_CHOICE='gottman_analytics_v1', AD='gottman_ad_click_v1', PREFIX='gottman_contact_transfer_v1:';
  const KEYS=['gclid','gbraid','wbraid'];
  const validID=v=>typeof v==='string' && /^[A-Za-z0-9._~-]{6,512}$/.test(v);
  let choice='', gaChoice='';
  try { choice=localStorage.getItem(CHOICE)||''; gaChoice=localStorage.getItem(GA_CHOICE)||''; } catch (_) {}
  const lv=document.documentElement.lang.toLowerCase().startsWith('lv');
  const strings=lv?{
    title:'Sīkdatnes un privātums',summary:'Ar jūsu piekrišanu izmantojam Google Analytics un Google Ads, lai mērītu vietnes un reklāmas efektivitāti.',body:'Izvēlieties, kādus mērījumus atļaut. Netiek nosūtīts konkrētās lapas saturs, ziņas teksts vai testa atbildes. Personalizēta reklāma netiek izmantota.',analytics:'Vietnes analītika (Google Analytics)',ads:'Reklāmas efektivitāte (Google Ads)',accept:'Pieņemt visu',reject:'Noraidīt visu',settings:'Iestatījumi',save:'Saglabāt izvēli',back:'Atpakaļ',privacy:'Privātums',footer:'Privātuma iestatījumi'
  }:{
    title:'Cookies и конфиденциальность',summary:'С вашего согласия используем Google Analytics и Google Ads для измерения эффективности сайта и рекламы.',body:'Выберите, какие измерения разрешить. Содержание конкретной страницы, текст сообщений и ответы тестов не передаются. Персонализированная реклама не используется.',analytics:'Аналитика сайта (Google Analytics)',ads:'Эффективность рекламы (Google Ads)',accept:'Принять всё',reject:'Отклонить всё',settings:'Настройки',save:'Сохранить выбор',back:'Назад',privacy:'Конфиденциальность',footer:'Настройки конфиденциальности'
  };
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
  const css=document.createElement('style');css.textContent=`
    #gm-consent{position:fixed;inset:auto 0 0;z-index:100001;background:#fff;color:#2d2429;border-top:1px solid #e8dce1;box-shadow:0 -4px 20px #0001;font:14px/1.45 system-ui,sans-serif;box-sizing:border-box;padding:12px max(16px,env(safe-area-inset-right)) max(12px,env(safe-area-inset-bottom)) max(16px,env(safe-area-inset-left));text-align:left;max-height:min(65vh,420px);overflow:auto}
    #gm-consent[hidden],#gm-consent [hidden]{display:none!important}
    #gm-consent .gm-inner{max-width:1180px;margin:auto;display:flex;align-items:center;justify-content:space-between;gap:12px 24px}
    #gm-consent .gm-copy{min-width:0;flex:1}#gm-consent strong{font-size:15px;display:block;margin:0 0 3px}#gm-consent p{margin:0;font:inherit;color:inherit}
    #gm-consent .gm-actions{display:flex;gap:8px;align-items:center;flex-wrap:wrap;justify-content:flex-end}
    #gm-consent button,.gm-consent-footer{font:inherit;font-weight:600;min-height:40px;padding:8px 13px;border:1px solid #96284a;border-radius:7px;cursor:pointer;background:#fff;color:#872343;white-space:nowrap;box-sizing:border-box;box-shadow:none;text-transform:none;letter-spacing:normal}
    #gm-consent .gm-primary{background:#97284b;color:#fff;border-color:#97284b}#gm-consent button:hover,.gm-consent-footer:hover{background:#f9edf1;color:#872343}#gm-consent .gm-primary:hover{background:#771d3b;color:#fff}
    #gm-consent button:focus-visible,#gm-consent a:focus-visible,#gm-consent input:focus-visible,.gm-consent-footer:focus-visible{outline:2px solid #97284b;outline-offset:3px}
    #gm-consent a{color:#872343;text-decoration:underline;font-size:13px}#gm-consent .gm-options{margin:10px 0;display:grid;gap:8px}#gm-consent .gm-options label{display:flex;align-items:center;gap:8px;cursor:pointer}#gm-consent input{appearance:auto;width:18px;height:18px;accent-color:#97284b;margin:0;flex:none}
    #gm-consent .gm-detail{max-width:720px;margin:auto}#gm-consent .gm-detail .gm-actions{justify-content:flex-start}
    .gm-consent-footer{font-size:12px;min-height:32px;margin:6px;display:inline-block}
    @media(max-width:760px){#gm-consent .gm-inner{display:block}#gm-consent .gm-actions{justify-content:flex-start;margin-top:10px}#gm-consent .gm-actions button{flex:1 1 auto;padding:8px 10px}#gm-consent{font-size:13px}#gm-consent strong{font-size:14px}}
    @media(max-width:380px){#gm-consent .gm-actions{gap:6px}#gm-consent .gm-actions button{font-size:12px;padding:7px 8px}}
  `;document.head.append(css);
  const panel=document.createElement('section');panel.id='gm-consent';panel.setAttribute('aria-label',strings.title);panel.hidden=true;
  const element=(tag,cls,label)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(label)e.textContent=label;return e;};
  const button=(label,fn,primary=false)=>{const b=element('button',primary?'gm-primary':'',label);b.type='button';b.addEventListener('click',fn);return b;};
  const policy=()=>{const a=element('a','',strings.privacy);a.href=lv?'/lv/privacy.html#measurement-lv':'/privacy.html#measurement';return a;};
  const decided=v=>v==='yes'||v==='no';
  const compact=element('div','gm-inner'),copy=element('div','gm-copy'),actions=element('div','gm-actions');
  const intro=element('p','',strings.summary+' ');intro.append(policy());copy.append(element('strong','',strings.title),intro);
  const detail=element('div','gm-detail');detail.hidden=true;
  const options=element('div','gm-options');
  function toggle(label){const wrapper=element('label');const input=element('input');input.type='checkbox';wrapper.append(input,element('span','',label));options.append(wrapper);return input;}
  const gaToggle=toggle(strings.analytics),adToggle=toggle(strings.ads);
  let returnFocus=null;
  function showPanel(show,expanded=false){panel.hidden=!show;compact.hidden=expanded;detail.hidden=!expanded;}
  function openSettings(from){returnFocus=from;gaToggle.checked=gaChoice==='yes';adToggle.checked=choice==='yes';showPanel(true,true);gaToggle.focus();}
  function applyChoices(ga,ad){gaChoice=ga;choice=ad;try{localStorage.setItem(GA_CHOICE,ga);localStorage.setItem(CHOICE,ad);if(ad==='no')localStorage.removeItem(AD);}catch(_){}if(ad==='yes')captureAd();if(ga==='no')stopGA?.();else trackPage();if(ad==='no'&&ga==='no')sweep(true);showPanel(false);if(returnFocus&&returnFocus===footerButton)footerButton.focus();returnFocus=null;}
  function refresh(){if(decided(choice)&&decided(gaChoice))showPanel(false);else showPanel(true);}
  const accept=button(strings.accept,()=>applyChoices('yes','yes'),true),reject=button(strings.reject,()=>applyChoices('no','no'),true),preferences=button(strings.settings,()=>openSettings(preferences));
  actions.append(accept,reject,preferences);compact.append(copy,actions);
  const explanation=element('p','',strings.body+' ');explanation.append(policy());
  const detailActions=element('div','gm-actions');detailActions.append(button(strings.save,()=>applyChoices(gaToggle.checked?'yes':'no',adToggle.checked?'yes':'no'),true),button(strings.back,()=>{refresh();if(returnFocus&&!panel.hidden)returnFocus.focus();else if(returnFocus===footerButton)footerButton.focus();returnFocus=null;}));
  detail.append(element('strong','',strings.title),explanation,options,detailActions);panel.append(compact,detail);document.body.append(panel);
  const footerButton=button(strings.footer,()=>openSettings(footerButton));footerButton.className='gm-consent-footer';
  const footers=document.querySelectorAll('footer');(footers[footers.length-1]||document.body).append(footerButton);
  refresh();trackPage();
  window.addEventListener('storage',e=>{if(e.key===CHOICE){choice=e.newValue||'';refresh();}if(e.key===GA_CHOICE){gaChoice=e.newValue||'';if(gaChoice!=='yes')stopGA?.();else trackPage();refresh();}});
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
