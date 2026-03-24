// Routine data: each day is an array of {start,end,title}
const schedule = {
  Sunday: [
    ['06:00','06:20','Freshen up, drink water, light stretching'],
    ['06:20','06:50','Breakfast'],
    ['06:50','07:00','Get ready'],
    ['07:00','08:00','Travel to university'],
    ['08:00','16:30','Classes'],
    ['16:30','17:30','Return home'],
    ['17:30','18:00','Rest + evening snacks'],
    ['18:00','20:00','Cyber Security practice'],
    ['20:00','21:00','Study / class revision'],
    ['21:00','22:00','PUBG'],
    ['22:00','22:30','Dinner'],
    ['22:30','23:15','Light cyber review / preparation for the next day'],
    ['23:15','23:59','Wind down / free time']
  ],
  Monday: [
    ['06:00','06:20','Freshen up'],
    ['06:20','06:50','Breakfast'],
    ['07:00','08:00','Travel to university'],
    ['08:00','14:00','Classes'],
    ['14:00','15:00','Return home'],
    ['15:00','15:30','Lunch'],
    ['15:30','16:00','Rest'],
    ['16:00','18:30','Cyber Security'],
    ['18:30','19:00','Evening snacks'],
    ['19:00','20:30','Study'],
    ['20:30','22:00','PUBG'],
    ['22:00','22:30','Dinner'],
    ['22:30','23:15','Light cyber work / note revision'],
    ['23:15','23:59','Wind down / free time']
  ],
  Tuesday: [
    ['06:00','06:20','Freshen up'],
    ['06:20','06:50','Breakfast'],
    ['07:00','08:00','Travel to university'],
    ['08:00','16:30','Classes'],
    ['16:30','17:30','Return home'],
    ['17:30','18:00','Rest + snacks'],
    ['18:00','20:00','Cyber Security practice'],
    ['20:00','21:00','Study / revision'],
    ['21:00','22:00','PUBG'],
    ['22:00','22:30','Dinner'],
    ['22:30','23:15','Light review / preparation for the next day'],
    ['23:15','23:59','Wind down / free time']
  ],
  Wednesday: [
    ['06:30','07:00','Freshen up'],
    ['07:00','07:30','Breakfast'],
    ['07:30','09:00','Cyber Security'],
    ['09:00','10:00','Travel to university'],
    ['10:00','12:00','Classes'],
    ['12:00','13:00','Return home'],
    ['13:00','13:30','Lunch'],
    ['13:30','14:00','Rest'],
    ['14:00','16:00','Study'],
    ['16:00','18:00','Cyber Security'],
    ['18:00','18:30','Evening snacks'],
    ['18:30','20:30','PUBG'],
    ['20:30','21:30','Light revision / notes'],
    ['22:00','22:30','Dinner'],
    ['22:30','23:15','Plan for the next day'],
    ['23:15','23:59','Wind down / free time']
  ],
  Thursday: [
    ['06:30','07:00','Freshen up'],
    ['07:00','07:30','Breakfast'],
    ['07:30','10:00','Cyber Security (Deep Work)'],
    ['10:00','10:30','Short break'],
    ['10:30','12:30','Study'],
    ['13:00','13:30','Lunch'],
    ['13:30','14:30','Rest'],
    ['14:30','17:00','Cyber Security practice / Lab / CTF'],
    ['17:00','17:30','Evening snacks'],
    ['17:30','19:00','Study / Assignments'],
    ['19:00','21:00','PUBG'],
    ['22:00','22:30','Dinner'],
    ['22:30','23:15','Light revision'],
    ['23:15','23:59','Wind down / free time']
  ],
  Friday: [
    ['06:30','07:30','Wake up + Breakfast'],
    ['07:30','10:00','Cyber Security'],
    ['10:00','11:30','Study'],
    ['11:30','12:00','Preparation for Jumu’ah'],
    ['12:00','14:00','Jumu’ah prayer'],
    ['14:00','14:30','Lunch'],
    ['14:30','15:30','Rest'],
    ['15:30','17:30','Cyber Security'],
    ['17:30','18:00','Evening snacks'],
    ['18:00','20:00','PUBG'],
    ['20:00','21:30','Study / revision'],
    ['22:00','22:30','Dinner'],
    ['22:30','23:59','Wind down / free time']
  ],
  Saturday: [
    ['06:30','07:30','Wake up + Breakfast'],
    ['07:30','10:00','Cyber Security'],
    ['10:00','10:30','Break'],
    ['10:30','12:30','Study'],
    ['13:00','13:30','Lunch'],
    ['13:30','14:30','Rest'],
    ['14:30','17:00','Cyber Security / Hands-on Practice / CTF'],
    ['17:00','17:30','Evening snacks'],
    ['17:30','19:00','Weekly revision / notes / planning for next week'],
    ['19:00','21:00','PUBG'],
    ['22:00','22:30','Dinner'],
    ['22:30','23:15','Free time / light relaxation'],
    ['23:15','23:59','Wind down / sleep']
  ]
};

const $ = id => document.getElementById(id);

function pad(n){return n.toString().padStart(2,'0')}

function formatHMS(ms){
  if(ms<0) ms=0;
  const s = Math.floor(ms/1000);
  const h = Math.floor(s/3600);
  const m = Math.floor((s%3600)/60);
  const sec = s%60;
  return `${pad(h)}:${pad(m)}:${pad(sec)}`;
}

function todayName(d=new Date()){return ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'][d.getDay()]}

function toDateToday(timeStr, base=new Date()){
  const [hh,mm] = timeStr.split(':').map(Number);
  const dt = new Date(base.getFullYear(), base.getMonth(), base.getDate(), hh, mm, 0,0);
  return dt;
}

function findCurrentAndNext(daySchedule, now){
  const items = daySchedule.map(([s,e,title])=>{
    let start = toDateToday(s, now);
    let end = toDateToday(e, now);
    if(end<=start){ // if end equals or before start treat as end-of-day or next-day
      end = new Date(start.getTime() + 60*60*1000); // fallback 1 hour
    }
    return {start,end,title};
  });

  let current = null;
  let next = null;
  for(const it of items){
    if(now >= it.start && now < it.end){ current = it; break }
  }
  for(const it of items){ if(it.start > now){ next = it; break } }

  return {current, next, items};
}

function render(){
  const now = new Date();
  $('now').textContent = now.toLocaleTimeString();
  const day = todayName(now);
  $('day-name').textContent = day;

  const daySchedule = schedule[day] || [];
  const {current,next,items} = findCurrentAndNext(daySchedule, now);

  if(current){
    $('current-title').textContent = current.title + ` (${current.start.toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'})} - ${current.end.toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'})})`;
    const left = current.end - now;
    $('current-timeleft').textContent = `Time left: ${formatHMS(left)}`;
    const total = current.end - current.start;
    const pct = Math.max(0, Math.min(100, Math.round((1 - left/total)*100)));
    $('progress').style.width = pct + '%';
    // subtle aria-live update for screen readers
    $('current-timeleft').setAttribute('aria-live','polite');
  } else {
    $('current-title').textContent = 'No active task';
    $('current-timeleft').textContent = '';
    $('progress').style.width = '0%';
  }

  if(next){
    $('next-title').textContent = next.title;
    const until = next.start - now;
    $('next-start').textContent = `Starts in ${formatHMS(until)} (${next.start.toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'})})`;
  } else {
    $('next-title').textContent = 'No upcoming task today';
    $('next-start').textContent = '';
  }

  // render list
  const list = $('schedule-list');
  list.innerHTML = '';
  for(const it of items){
    const li = document.createElement('li');
    if(current && it.title===current.title && it.start.getTime()===current.start.getTime()) li.classList.add('curr');
    else if(next && it.title===next.title && it.start.getTime()===next.start.getTime()) li.classList.add('next');
    const leftSpan = document.createElement('span');
    leftSpan.className = 'time-badge';
    leftSpan.textContent = `${it.start.toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'})} - ${it.end.toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'})}`;
    const titleSpan = document.createElement('span');
    titleSpan.textContent = it.title;
    li.appendChild(titleSpan);
    li.appendChild(leftSpan);
    list.appendChild(li);
  }
}

// initial render and loop
render();
setInterval(render, 1000);
