const toggle=document.querySelector('.menu-toggle');const nav=document.querySelector('.nav');toggle?.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.textContent=open?'×':'☰'});nav?.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{nav.classList.remove('open');toggle?.setAttribute('aria-expanded','false');if(toggle)toggle.textContent='☰'}));document.getElementById('year').textContent=new Date().getFullYear();

const themeSelect=document.getElementById('theme-select');
const savedTheme=localStorage.getItem('prabin-theme')||'system';
document.documentElement.dataset.theme=savedTheme;
if(themeSelect){themeSelect.value=savedTheme;themeSelect.addEventListener('change',()=>{document.documentElement.dataset.theme=themeSelect.value;localStorage.setItem('prabin-theme',themeSelect.value);});}

const nepaliMonths=['बैशाख','जेठ','असार','साउन','भदौ','असोज','कात्तिक','मंसिर','पुस','माघ','फागुन','चैत'];
const fmt=(d,opts)=>new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Kathmandu',...opts}).format(d);
function updateClock(){
 const now=new Date();
 document.getElementById('live-time').textContent=fmt(now,{hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:true});
 document.getElementById('live-date').textContent=fmt(now,{weekday:'long',day:'numeric',month:'long',year:'numeric'});
 try{if(window.NepaliDate){const nd=new window.NepaliDate(now);document.getElementById('live-bs-date').textContent=nd.format('dddd, DD MMMM YYYY');}}catch(e){document.getElementById('live-bs-date').textContent='नेपाली मिति उपलब्ध हुन सकेन';}
}
updateClock();setInterval(updateClock,1000);

const modal=document.getElementById('calendar-modal');
const openCalendar=()=>{modal.hidden=false;document.getElementById('close-calendar').focus();};
const closeCalendar=()=>{modal.hidden=true;document.getElementById('open-calendar').focus();};
document.getElementById('open-calendar').addEventListener('click',openCalendar);
document.getElementById('close-calendar').addEventListener('click',closeCalendar);
modal.addEventListener('click',e=>{if(e.target===modal)closeCalendar();});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!modal.hidden)closeCalendar();});
const weekdaysNP=['आइत','सोम','मंगल','बुध','बिही','शुक्र','शनि'];
let viewedDate=null,selectedDate=null;
function renderCalendar(){
 const title=document.getElementById('calendar-month-title'),days=document.getElementById('calendar-days');
 document.getElementById('calendar-weekdays').innerHTML=weekdaysNP.map(x=>'<span>'+x+'</span>').join('');
 if(!window.NepaliDate){title.textContent='क्यालेन्डर लोड हुँदैछ…';return;}
 const y=viewedDate.getYear(),m=viewedDate.getMonth(),today=new window.NepaliDate(new Date());
 title.textContent=nepaliMonths[m]+' '+y;
 const first=new window.NepaliDate(y,m,1),firstDay=first.getDay();
 const firstAD=first.toJsDate(),nextMonth=new window.NepaliDate(y,m+1,1).toJsDate();
 const count=Math.round((nextMonth-firstAD)/86400000);
 let out='';for(let i=0;i<firstDay;i++)out+='<span></span>';
 for(let d=1;d<=count;d++){
  const isToday=y===today.getYear()&&m===today.getMonth()&&d===today.getDate();
  const isSelected=selectedDate&&y===selectedDate.getYear()&&m===selectedDate.getMonth()&&d===selectedDate.getDate();
  out+='<button type="button" class="'+(isToday?'today ':'')+(isSelected?'selected':'')+'" data-day="'+d+'">'+d+'</button>';
 }
 days.innerHTML=out;
 days.querySelectorAll('button').forEach(btn=>btn.addEventListener('click',()=>{
  selectedDate=new window.NepaliDate(y,m,Number(btn.dataset.day));
  document.getElementById('calendar-ad-date').textContent='AD: '+selectedDate.toJsDate().toLocaleDateString('en-GB',{timeZone:'Asia/Kathmandu',day:'numeric',month:'short',year:'numeric'});
  renderCalendar();
 }));
 document.getElementById('calendar-ad-date').textContent=selectedDate?'AD: '+selectedDate.toJsDate().toLocaleDateString('en-GB',{timeZone:'Asia/Kathmandu',day:'numeric',month:'short',year:'numeric'}):'मिति छान्नुहोस्';
}
document.getElementById('prev-month').addEventListener('click',()=>{if(viewedDate){viewedDate.setMonth(viewedDate.getMonth()-1);renderCalendar();}});
document.getElementById('next-month').addEventListener('click',()=>{if(viewedDate){viewedDate.setMonth(viewedDate.getMonth()+1);renderCalendar();}});
document.getElementById('calendar-today').addEventListener('click',()=>{if(window.NepaliDate){viewedDate=new window.NepaliDate(new Date());selectedDate=viewedDate;renderCalendar();}});
function initCalendar(){if(window.NepaliDate){viewedDate=new window.NepaliDate(new Date());selectedDate=viewedDate;renderCalendar();}}
initCalendar();window.addEventListener('load',initCalendar);
