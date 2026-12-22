/* دکمه بازی و سرگرمی + ربات همیار سایروس (بدون سرور و بدون کلید API) */
(function(){
var d=document;
function el(t,c,x){var e=d.createElement(t);if(c)e.className=c;if(x)e.textContent=x;return e}
var css=el('style');css.textContent=
'.cyGames{display:flex;align-items:center;justify-content:space-between;gap:8px;width:100%;min-height:68px;margin:14px 0 0;padding:8px 22px;border:2.5px solid #f2cf5b;border-radius:999px;background:linear-gradient(90deg,#12264f,#071531);color:#fff;text-decoration:none;font-weight:800;font-size:clamp(17px,5.2vw,22px);direction:rtl}'+
'.cyGames span{display:flex;align-items:center;gap:8px;direction:ltr}.cyGames svg{width:clamp(30px,9vw,38px);height:auto;display:block}'+
'.cyBotFab{position:fixed;bottom:calc(18px + env(safe-area-inset-bottom));left:16px;width:58px;height:58px;border-radius:50%;border:2px solid #f2cf5b;background:#0a2c5e;font-size:28px;z-index:9998;cursor:pointer}'+
'.cyBot{position:fixed;z-index:10000;bottom:0;left:50%;transform:translateX(-50%);width:100%;max-width:440px;height:min(580px,86%);display:none;flex-direction:column;background:#071a3a;color:#fff;border:2px solid #f2cf5b;border-bottom:0;border-radius:22px 22px 0 0;direction:rtl;font-family:Vazirmatn,Tahoma,sans-serif;text-align:right}'+
'.cyBot.on{display:flex}.cyBot header{display:flex;justify-content:space-between;align-items:center;padding:12px 16px;font-weight:800}'+
'.cyBot button,.cyBot input{font:inherit;font-size:15px}.cyLog{flex:1;overflow:auto;padding:8px 12px;display:flex;flex-direction:column;gap:8px}'+
'.cyMsg{max-width:88%;padding:9px 13px;border-radius:14px;background:#12315f;line-height:1.9;white-space:pre-line;font-size:15px;align-self:flex-start}.cyMsg.me{background:#e8b63a;color:#08152f;align-self:flex-end}.cyMsg a{color:#9fd2ff;display:block}'+
'.cyChips{display:flex;gap:6px;overflow-x:auto;padding:6px 12px;flex:none}.cyChips button{white-space:nowrap;border:1px solid #f2cf5b;border-radius:99px;background:none;color:#fff;padding:5px 12px}'+
'.cyBot form{display:flex;gap:8px;padding:8px 12px calc(10px + env(safe-area-inset-bottom));margin:0}.cyBot input{flex:1;min-width:0;border-radius:99px;border:1px solid #2fa8ff;background:#02132e;color:#fff;padding:9px 14px}.cyBot form button,.cyBot header button{border:0;border-radius:99px;background:#e8b63a;color:#08152f;padding:6px 16px;font-weight:700}';
d.head.appendChild(css);

/* --- دکمه بازی‌ها --- */
var S='<svg viewBox="0 0 40 40">';
var ICONS=S+'<path d="M13 4l7 7 7-7" stroke="#cfd8ea" stroke-width="2.5" fill="none"/><rect x="3" y="10" width="34" height="26" rx="4" fill="#3b3f5c"/><path fill="#fff" d="M7 14h5v18H7z"/><path fill="#ffd83d" d="M12 14h5v18h-5z"/><path fill="#2ec9e8" d="M17 14h6v18h-6z"/><path fill="#47c768" d="M23 14h5v18h-5z"/><path fill="#ef5b5b" d="M28 14h5v18h-5z"/></svg>'+
S+'<path d="M16 13L33 4" stroke="#cfd8ea" stroke-width="2.5"/><circle cx="34" cy="4" r="3" fill="#ff6b8a"/><rect x="3" y="12" width="34" height="25" rx="5" fill="#f28b2c"/><path d="M8 19h13M8 25h13M8 31h13" stroke="#4a2a12" stroke-width="3"/><circle cx="29" cy="22" r="5" fill="#ffe27a"/><circle cx="29" cy="31" r="3" fill="#7be08a"/></svg>'+
S+'<path d="M11 10h18c8 0 12 22 6 24-5 2-7-6-10-6H15c-3 0-5 8-10 6-6-2-2-24 6-24z" fill="#7a55e0"/><path d="M12 14v10M7 19h10" stroke="#fff" stroke-width="3.5"/><circle cx="28" cy="15" r="2.5" fill="#ffd83d"/><circle cx="33" cy="20" r="2.5" fill="#ef5b5b"/><circle cx="28" cy="25" r="2.5" fill="#47c768"/><circle cx="23" cy="20" r="2.5" fill="#2ec9e8"/></svg>'+
S+'<circle cx="20" cy="20" r="19" fill="#f7a21b" stroke="#ffd98a" stroke-width="2"/><text x="20" y="29" text-anchor="middle" font-size="26" font-weight="900" fill="#fff" font-family="Arial">₿</text></svg>';
var NAMES={fa:'بازی و سرگرمی',en:'Games & Fun',ar:'الألعاب والترفيه'};
var btn=d.getElementById('btnGames'),guide=d.getElementById('guide');
if(!btn&&guide){var w=el('div','wrap');btn=el('a');btn.href='games.html';w.appendChild(btn);guide.parentNode.insertBefore(w,guide)}
if(btn){
  btn.href='https://cafebazaar.ir/app/?id=cyrustourist.ir.app&ref=share';btn.target='_blank';btn.rel='noopener';
  btn.className='cyGames';btn.textContent='';
  var label=el('b'),ic=el('span');ic.innerHTML=ICONS;ic.setAttribute('aria-hidden','true');btn.append(label,ic);
  var sel=d.getElementById('languageSelect');
  var paint=function(){label.textContent=NAMES[sel&&sel.value]||(sel?NAMES.en:NAMES.fa)};
  paint();if(sel)sel.addEventListener('change',paint);setTimeout(paint,300);
}

/* --- ربات همیار --- */
var BAZAAR='https://cafebazaar.ir/app/?id=cyrustourist.ir.app&ref=share';
var HUMAN=[['واتساپ پشتیبانی','https://wa.me/989153448818'],['تلگرام پشتیبانی','https://t.me/Cyrustourist']];
var KB=[
 ['نصب','نصب دانلود بازار رایگان اپ برنامه','نصب سایروس توریست از بازار رایگان است.',[['نصب از بازار',BAZAAR],['دانلود مستقیم','downloads/android.html']]],
 ['دعوت دوستان','دعوت معرفی دوست هدیه جایزه','۱. در منوی همبرگری شناسه کاربری را با جی‌میل یا شماره همراه کامل کنید.\n۲. «معرفی به دوستان» را بزنید.\n۳. وقتی دوستتان هم شناسه‌اش را کامل کند، شما ۵۰۰ و دوستتان ۵۰۰ سکه CYR می‌گیرید. این برای هر دعوت است.'],
 ['شناسه کاربری','شناسه حساب جیمیل شماره همراه موبایل کاربری ورود عضو','منوی همبرگری ← شناسه کاربری. با جی‌میل یا شماره همراه، نام کاربری خود را بنویسید.'],
 ['سکه CYR','سکه cyr توکن کوین ارز سوزی سرمایه سود قیمت سکه تورم','CYR سکه سایروس توریست برای آموزش کاربر و استفاده در بازی‌هاست. تعداد کل ۱٬۰۰۰٬۰۰۰٬۰۰۰ توکن است و قابلیت توکن‌سوزی دارد.\nاین متن توصیه سرمایه‌گذاری نیست و سود یا قیمت تضمین نمی‌شود.'],
 ['ترید دمو','ترید دمو اسکلپ اسپات کیف ولت معامله','ولت و ترید اسکلپ اسپات برای تمرین و آموزش با سکه CYR است.',[['بخش بازی‌ها','games.html']]],
 ['بازی‌ها','بازی سرگرمی شطرنج منچ حکم ترافیک ماشین موتور اسم فامیل تیراندازی کمان آنلاین آفلاین','شطرنج، منچ، حکم، ترافیک ماشین و موتور، اسم فامیل، تیراندازی با کمان و بازی‌های فکری، آنلاین و آفلاین.',[['ورود به بازی‌ها','games.html']]],
 ['ثبت اقامتگاه','اقامتگاه ثبت نام هتل ویلا بومگردی حق عضویت هزینه تعرفه','در صفحه اصلی آیکون آدمک را بزنید و شرایط و قوانین را بخوانید. عضویت یک‌ساله است و قیمت روز را پشتیبانی اعلام می‌کند.',[['فرم ثبت‌نام','register.html']].concat(HUMAN)],
 ['پرداخت','پرداخت واریز کارت پول','واریز فقط به کارتی به نام «مرتضی تیرانداز». پیش از واریز، مبلغ را با پشتیبانی هماهنگ کنید.',HUMAN],
 ['امکانات','امکانات خدمات تماس تصویری صوتی گپ گروه زبان نقشه جاذبه','گردشگری، بازی و سرگرمی، تماس تصویری و صوتی، گپ گروهی، نقشه و جاذبه‌ها، به ۱۰ زبان.'],
 ['درباره ما','درباره مدیر مالک سازنده طراح تیرانداز شرکت','مدیرعامل، طراح، سرمایه‌گذار و مالک ۱۰۰٪ سهام سایروس توریست، مهندس مرتضی تیرانداز است.'],
 ['پشتیبانی','پشتیبانی تماس با اپراتور انسان مشکل خراب خطا شکایت','برای گفتگو با همکاران ما (۱۰ تا ۱۸):',HUMAN]
];
function norm(s){return s.toLowerCase().replace(/ي/g,'ی').replace(/ك/g,'ک').replace(/\u200c/g,' ')}
function find(q){q=norm(q);var best=null,top=0;KB.forEach(function(k){var n=0;norm(k[1]).split(' ').forEach(function(w){if(q.indexOf(w)>-1)n+=w.length});if(n>top){top=n;best=k}});return best}

var box=el('div','cyBot');box.setAttribute('role','dialog');box.setAttribute('aria-label','همیار سایروس');
var head=el('header'),x=el('button','','بستن'),log=el('div','cyLog'),chips=el('div','cyChips'),form=el('form'),inp=el('input'),send=el('button','','ارسال');
x.type='button';inp.placeholder='سؤال خود را بنویسید';log.setAttribute('aria-live','polite');
head.append(el('span','','🤖 همیار سایروس'),x);form.append(inp,send);box.append(head,log,chips,form);d.body.appendChild(box);
function say(t,me,links){var m=el('div','cyMsg'+(me?' me':''),t);(links||[]).forEach(function(l){var a=el('a','',l[0]);a.href=l[1];if(/^http/.test(l[1])){a.target='_blank';a.rel='noopener'}m.appendChild(a)});log.appendChild(m);log.scrollTop=log.scrollHeight}
function ask(q){say(q,true);var k=find(q);if(k)say(k[2],false,k[3]);else say('پاسخ این سؤال را نمی‌دانم. پشتیبانی کمکتان می‌کند:',false,HUMAN)}
KB.forEach(function(k){var c=el('button','',k[0]);c.type='button';c.onclick=function(){say(k[0],true);say(k[2],false,k[3])};chips.appendChild(c)});
form.onsubmit=function(e){e.preventDefault();var q=inp.value.trim();if(q){ask(q);inp.value=''}};
say('سلام! من ربات همیار سایروس توریست هستم. بپرسید یا یکی از موضوع‌ها را انتخاب کنید.');
function open(e){if(e){e.preventDefault();e.stopImmediatePropagation()}box.classList.add('on')}
x.onclick=function(){box.classList.remove('on')};
var fab=d.getElementById('cySupFab');
if(!fab){fab=el('button','cyBotFab','🤖');fab.type='button';d.body.appendChild(fab)}
fab.setAttribute('aria-label','ربات همیار پشتیبانی');
fab.addEventListener('click',open,true);
var cat=d.querySelector('[data-i18n="catSupport"]');
if(cat){cat.parentNode.style.cursor='pointer';cat.parentNode.addEventListener('click',open)}
})();
