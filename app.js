(function(){
'use strict';
var SCH='https://theiic.sch.ng/wp-content/uploads/2024/10/';
var U=function(id){return 'https://images.unsplash.com/photo-'+id+'?auto=format&fit=crop&w=1200&q=70'};
var I={grad:U('1523050854058-8df90110c9f1'),room:U('1509062522246-3755977927d7'),learn:U('1503676260728-1c00da094a0b'),study:U('1522202176988-66273c2fd55f'),sci:U('1532094349884-543bc11b234d'),sport:U('1461896836934-ffe607ba8211'),group:U('1529156069898-49953e39b3ac'),stage:U('1514525253161-7a46d19cd819'),lib:U('1481627834876-b7833e8f5570'),books:U('1456513080510-7bf3a84b82f8'),bldg:U('1562774053-701939374585'),dorm:U('1555854877-bab0e564b8d5'),meal:U('1504674900247-0877df9cc836'),lab:SCH+'IIC-3.jpg',cbt:SCH+'CBT.jpg',bus:SCH+'iic-4.jpg',cls:SCH+'iic.png'};
var BAD="this.parentNode.classList.add('nofoto');this.remove()";
var ph=function(k,alt,c,eager){return '<figure class="ph '+(c||'')+'" data-cap="'+alt+'"><img src="'+I[k]+'" alt="'+alt+'"'+(eager?'':' loading="lazy"')+' onerror="'+BAD+'"></figure>'};
var a=function(p,t,c){return '<a class="'+(c===undefined?'link':c)+'" href="#'+p+'">'+t+'</a>'};
var btn=function(p,t,c){return '<a class="btn '+(c||'')+'" href="#'+p+'">'+t+'</a>'};
var demo='<span class="demo">Demonstration content</span>';
var ed=function(t){return '<span class="edit">[Editable: '+t+']</span>'};
var E=function(arr){return arr.map(function(x){return [x,ed('details to be supplied by the school')]})};
var rows=function(arr,c){return '<ul class="rows '+(c||'')+'">'+arr.map(function(r,i){return '<li><b>'+String(i+1).padStart(2,'0')+'</b><div><h3>'+r[0]+'</h3><p>'+r[1]+'</p></div></li>'}).join('')+'</ul>'};
var pg=function(eb,t,l,img){return '<section class="pg"><div class="wrap split"><div><span class="eyebrow">'+eb+'</span><h1>'+t+'</h1><p class="lead">'+l+'</p></div>'+ph(img,t+' illustrative photograph','r43',1)+'</div></section>'};
var cta=function(){return '<section class="cta dark"><div class="wrap"><span class="eyebrow">Admissions</span><h2>Begin your child’s journey at Imperial</h2><p class="lead" style="margin:14px auto 0">Explore the school, ask your questions and start an enquiry today.</p><div class="btns" style="justify-content:center">'+btn('/admissions','Apply for Admission','wh')+btn('/contact','Contact the School','lw')+'</div></div></section>'};
var cp=function(k,eb,t,d,p,lt){return '<div class="cp">'+ph(k,t+' illustrative photograph')+'<div><span class="eyebrow">'+eb+'</span><h3>'+t+'</h3><p>'+d+'</p><p style="margin-top:14px">'+a(p,lt)+'</p></div></div>'};

var C={
difficult:{n:'Difficult Campus',addr:'Ojoo–Oyo Road, Ibadan, Oyo State, Nigeria',email:'info@imperialcollege.ng',tel:true,q:'Ojoo-Oyo Road, Ibadan, Oyo State, Nigeria',img:'bldg',img2:'lab'},
alabata:{n:'Alabata Campus',addr:'Alabata, Iseyin Road, Oyo State, Nigeria',email:'alabata@imperialcollege.ng',q:'Alabata, Iseyin Road, Oyo State, Nigeria',img:'learn',img2:'study'}
};
var map=function(c){return 'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(c.q)};
var contactBlock=function(c){return '<p><b>Address</b><br>'+c.addr+'</p>'+(c.tel?'<p style="margin-top:10px"><b>Telephone</b><br><a href="tel:+2348059528452">+234 8059528452</a></p>':'<p style="margin-top:10px"><b>Telephone</b><br>Please use the main school line: <a href="tel:+2348059528452">+234 8059528452</a></p>')+'<p style="margin-top:10px"><b>Email</b><br><a href="mailto:'+c.email+'">'+c.email+'</a></p><p style="margin-top:14px"><a class="link" href="'+map(c)+'" target="_blank" rel="noopener">Open in Google Maps ↗</a></p>'};

var exams=[['WAEC','West African Senior School Certificate Examination','Showcase space for senior secondary candidates’ outstanding results.'],['BECE','Basic Education Certificate Examination','Showcase space for junior secondary candidates’ achievements.'],['JAMB','Joint Admissions and Matriculation Board (UTME)','Showcase space for outstanding UTME scores and admission success.']];
var hall=function(ex,n){var s='';for(var i=0;i<n;i++)s+='<article class="hc"><figure class="ph nofoto r11" data-cap="Student photograph"></figure><div>'+demo+'<h3 style="margin-top:8px">Student name</h3><small>'+ex+' · Year · Score to be supplied</small><p style="margin-top:8px;font-size:15px">Short description of the achievement. Actual school records to be supplied.</p></div></article>';return s};
var tabs=function(pre,n){return '<div class="tabs"><div class="tl" role="tablist">'+exams.map(function(e,i){return '<button role="tab" data-tab="'+pre+i+'" class="'+(i?'':'on')+'">'+e[0]+'</button>'}).join('')+'</div>'+exams.map(function(e,i){return '<div class="tp '+(i?'':'on')+'" id="'+pre+i+'"><p style="margin-bottom:18px"><b>'+e[0]+'</b> · '+e[1]+'. '+e[2]+' '+demo+'</p><div class="hall">'+hall(e[0],n)+'</div></div>'}).join('')+'</div>'};

var A=[
{s:'celebrating-academic-excellence',t:'Celebrating Academic Excellence at Imperial',c:'Academic',i:'grad',x:['This is a demonstration article. Academic excellence grows from consistent effort, committed teaching and a disciplined learning environment.','On the live website, this space would celebrate the achievements of students and the work of teachers, using the school’s own news and photographs.']},
{s:'a-look-into-student-life',t:'A Look Into Student Life',c:'Student Life',i:'group',x:['This is a demonstration article. Student life is where friendships, confidence and character are built beyond the classroom.','The school’s own stories and photographs would appear here once supplied.']},
{s:'developing-leadership-beyond-the-classroom',t:'Developing Leadership Beyond the Classroom',c:'Leadership',i:'learn',x:['This is a demonstration article. Leadership grows through responsibility, service and the example set by others.','This space is reserved for real stories about student leadership at Imperial.']},
{s:'highlights-from-our-school-activities',t:'Highlights From Our School Activities',c:'Events',i:'stage',x:['This is a demonstration article. School activities give students a chance to perform, compete and celebrate together.','Real event reports and photographs would replace this sample text.']},
{s:'teamwork-and-discipline-on-the-field',t:'Teamwork and Discipline on the Field',c:'Sports',i:'sport',x:['This is a demonstration article. Sport teaches teamwork, resilience and respect for rules.','The school’s own sports news would appear here once supplied.']}
];
var newsBlock=function(){var f=A[0];return '<div class="news"><a class="nf" href="#/news/'+f.s+'">'+ph(f.i,f.t,'r169')+'<span class="cat">'+f.c+'</span><h3>'+f.t+'</h3><p>'+f.x[0]+'</p></a><div class="nl">'+A.slice(1,4).map(function(n){return '<a href="#/news/'+n.s+'">'+ph(n.i,n.t)+'<div><span class="cat">'+n.c+'</span><h3 style="font-size:18px">'+n.t+'</h3></div></a>'}).join('')+'</div></div>'};

var f=function(n,l,t,o){o=o||{};var r=o.req?' required':'';var c;
if(t==='textarea')c='<textarea id="'+n+'" name="'+n+'" rows="4"'+r+'></textarea>';
else if(t==='select')c='<select id="'+n+'" name="'+n+'"'+r+'><option value="">Select…</option>'+o.opts.map(function(x){return '<option>'+x+'</option>'}).join('')+'</select>';
else c='<input id="'+n+'" name="'+n+'" type="'+t+'"'+r+'>';
return '<div class="'+(o.full?'full':'')+'"><label for="'+n+'">'+l+(o.req?' *':'')+'</label>'+c+'<span class="err" aria-live="polite"></span></div>'};
var okBox='<div class="ok" hidden tabindex="-1"><h3>Thank you. This is a demonstration.</h3><p style="margin:10px 0 18px">No application or enquiry has been transmitted. On the live website, this form would be connected to the school’s own process.</p><button class="btn line" type="button" data-reset>Start again</button></div>';

var R={};
var PAGES={};
var def=function(p,t,d,fn){PAGES[p]=[t,d,fn]};

def('/','Imperial International College | Knowledge, Character, Excellence','Imperial International College is a day and boarding secondary school in Oyo State, Nigeria, focused on academic excellence and character.',function(){return ''+
'<section class="hero"><figure class="ph bg" data-cap="School photograph"><img src="'+I.grad+'" alt="Secondary school students celebrating together" onerror="'+BAD+'"></figure><div class="wrap"><div class="rule"></div><h1>Building Excellence.<br>Shaping Futures.</h1><p>An environment where academic ambition, strong character and personal development come together.</p><div class="btns">'+btn('/admissions','Apply for Admission','wh')+btn('/about','Explore Our School','lw')+'</div></div></section>'+
'<div class="band">Knowledge <i>•</i> Character <i>•</i> Excellence</div>'+
'<section class="sec"><div class="wrap split"><div><span class="eyebrow">Welcome to Imperial</span><h2>A school built on knowledge, character and excellence.</h2><p class="lead">Imperial International College is a day and boarding secondary school in Oyo State, Nigeria. We are committed to disciplined learning and the all-round development of every student.</p>'+rows([['Knowledge','A serious commitment to learning, curiosity and academic ambition.'],['Character','Discipline, integrity and respect that shape how students live and lead.'],['Excellence','High standards in the classroom and in every area of school life.']])+'</div><div class="stack">'+ph('study','Students studying together','a')+ph('lab','Science laboratory (school photograph)','b')+'</div></div></section>'+
'<section class="sec dark"><div class="wrap cols"><div><span class="eyebrow">Why Imperial</span><h2>Education that develops the whole student.</h2><p class="lead">Six commitments guide the life of our school community.</p></div>'+rows([['Academic development','A learning culture that values knowledge, curiosity and steady effort.'],['Discipline and character','Respect, integrity and responsibility are treated as part of education.'],['Student welfare','A commitment to the wellbeing of every student.'],['Day and boarding education','Two ways to belong to the Imperial community.'],['Extracurricular development','Sports, culture and clubs that build confidence beyond the classroom.'],['A supportive learning environment','Teachers, parents and students working toward shared goals.']])+'</div></section>'+
'<section class="sec off"><div class="wrap"><span class="eyebrow">Academic Excellence</span><h2>Excellence, measured through achievement.</h2><p class="lead" style="margin-bottom:28px">A preview of how WAEC, BECE and JAMB achievements will be showcased. '+demo+'</p>'+tabs('h',1)+'<p style="margin-top:28px">'+a('/excellence','Visit the Academic Excellence page →')+'</p></div></section>'+
'<section class="duo">'+cp('room','Day School','Day School','A daily learning experience built around academic ambition and personal development.','/boarding','Explore day school →')+cp('dorm','Boarding School','Boarding School','A residential experience built around study, welfare and community.','/boarding','Explore boarding →')+'</section>'+
'<section class="sec"><div class="wrap"><span class="eyebrow">Student Life</span><h2>More than the classroom.</h2><p class="lead">Sport, culture, debate and leadership help students grow in confidence.</p><div class="mos"><div class="ph w2 h2">'+ph('sport','Athletics and sports','').outerHTML+'</div></div></div></section>';
});
