import { useState, useEffect, useRef, useCallback } from "react";

var T = {
bg:"#191919",surface:"#222222",elevated:"#2A2A2A",sheet:"#1E1E1E",
overlay:"rgba(0,0,0,0.55)",text:"#E8E8E8",white:"#FFFFFF",muted:"#888888",
placeholder:"#666666",coral:"#E8825A",timeline:"#333333",closeBg:"#333333",
dragHandle:"#4A4A4A",green:"#5BA882",gold:"#D4A849",purple:"#9B7DD6",
emergency:"#E8453C",
font:"-apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Helvetica Neue', sans-serif",
body:17,headerSize:16,subtitle:12,lineHeight:1.5,
pad:16,msgGap:28,paraGap:18,radius:22,
};

function svgStr(s,inner,fill,stroke,sw){
fill=fill||"none"; sw=sw||"1.5";
return '<svg width="'+s+'" height="'+s+'" viewBox="0 0 24 24" fill="'+fill+'" stroke="'+(stroke||"currentColor")+'" stroke-width="'+sw+'" stroke-linecap="round" stroke-linejoin="round">'+inner+'</svg>';
}

var ICONS={
copy:function(s,c){return svgStr(s||20,'<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/>',null,c||T.muted);},
play:function(s,c){return svgStr(s||20,'<polygon points="6 3 20 12 6 21 6 3"/>',null,c||T.muted);},
thumbUp:function(s,c){return svgStr(s||20,'<path d="M7 22H4a2 2 0 01-2-2v-7a2 2 0 012-2h3m7-2V5a3 3 0 00-3-3l-4 9v11h11.28a2 2 0 002-1.7l1.38-9a2 2 0 00-2-2.3H14"/>',null,c||T.muted);},
thumbDown:function(s,c){return svgStr(s||20,'<path d="M17 2H20a2 2 0 012 2v7a2 2 0 01-2 2h-3m-7 2v4a3 3 0 003 3l4-9V2H6.72a2 2 0 00-2 1.7l-1.38 9a2 2 0 002 2.3H10"/>',null,c||T.muted);},
hamburger:function(s,c){return svgStr(s||22,'<line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="17" x2="20" y2="17"/>',null,c||T.muted,"1.8");},
chevDown:function(s,c){return svgStr(s||14,'<polyline points="6 9 12 15 18 9"/>',null,c||T.muted,"2.5");},
chevRight:function(s,c){return svgStr(s||16,'<polyline points="9 6 15 12 9 18"/>',null,c||T.muted,"2");},
plus:function(s,c){return svgStr(s||18,'<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>',null,c||T.muted,"2.5");},
close:function(s,c){return svgStr(s||14,'<line x1="6" y1="6" x2="18" y2="18"/><line x1="18" y1="6" x2="6" y2="18"/>',null,c||T.white,"2.5");},
doc:function(s,c){return svgStr(s||18,'<path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><path d="M14 2v6h6"/>',null,c||T.placeholder);},
clock:function(s,c){return svgStr(s||18,'<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',null,c||T.muted);},
arrowDown:function(s,c){return svgStr(s||16,'<line x1="12" y1="5" x2="12" y2="19"/><polyline points="19 12 12 19 5 12"/>',null,c||T.muted,"2.5");},
mic:function(s,c){return svgStr(s||20,'<path d="M12 1a3 3 0 00-3 3v8a3 3 0 006 0V4a3 3 0 00-3-3z"/><path d="M19 10v2a7 7 0 01-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/>',null,c||T.muted);},
leaf:function(s,c){return svgStr(s||20,'<path d="M17 8C8 10 5.9 16.17 3.82 21.34L5.71 22l1.41-1.41C11.62 16.09 14 11 17 8z"/><path d="M20.59 2.41a2 2 0 00-2.83 0L14 6.17a10.6 10.6 0 01-2.23 5.06 10.6 10.6 0 015.06-2.23L20.59 5.24a2 2 0 000-2.83z"/>',null,c||"currentColor","2");},
video:function(s,c){return svgStr(s||20,'<polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/>',null,c||"currentColor","2");},
calendar:function(s,c){return svgStr(s||20,'<rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>',null,c||"currentColor","2");},
alert:function(s,c){return svgStr(s||20,'<circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>',null,c||"currentColor","2");},
shield:function(s,c){return svgStr(s||18,'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',null,c||T.placeholder);},
lock:function(s,c){return svgStr(s||12,'<rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0110 0v4"/>',null,c||T.muted,"2");},
star:function(s){return '<svg width="'+(s||12)+'" height="'+(s||12)+'" viewBox="0 0 24 24" fill="#F5A623" stroke="none"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>';},
check:function(s,c){return svgStr(s||20,'<polyline points="20 6 9 17 4 12"/>',null,c||T.white,"2.5");},
mapPin:function(s,c){return svgStr(s||16,'<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/>',null,c||T.muted);},
truck:function(s,c){return svgStr(s||18,'<rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>',null,c||"currentColor","2");},
wallet:function(s,c){return svgStr(s||18,'<path d="M21 12V7H5a2 2 0 010-4h14v4"/><path d="M3 5v14a2 2 0 002 2h16v-5"/><path d="M18 12a2 2 0 000 4h4v-4z"/>',null,c||"currentColor","2");},
checkSmall:function(c){return '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="'+(c||T.muted)+'" stroke-width="2" stroke-linecap="round"><polyline points="20 6 9 17 4 12"/></svg>';},
notifIcon:function(){return '<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M22 11.08V12a10 10 0 11-5.93-9.14" stroke="white" stroke-width="2" stroke-linecap="round"/><polyline points="22 4 12 14.01 9 11.01" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';},
creditCard:function(s,c){return svgStr(s||18,'<rect x="1" y="4" width="22" height="16" rx="2" ry="2"/><line x1="1" y1="10" x2="23" y2="10"/>',null,c||"currentColor","2");},
pill:function(s,c){return svgStr(s||18,'<path d="M10.5 20.5L3.5 13.5a5 5 0 017.07-7.07l7 7a5 5 0 01-7.07 7.07z"/><line x1="8.5" y1="8.5" x2="15.5" y2="15.5"/>',null,c||"currentColor","2");},
activity:function(s,c){return svgStr(s||18,'<polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>',null,c||"currentColor","2");},
clipboardCheck:function(s,c){return svgStr(s||18,'<path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2"/><rect x="9" y="3" width="6" height="4" rx="1"/><path d="M9 12l2 2 4-4"/>',null,c||"currentColor","2");},
share:function(s,c){return svgStr(s||18,'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/>',null,c||"currentColor","2");},
zap:function(s,c){return svgStr(s||16,'<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',null,c||"currentColor","2");},
refresh:function(s,c){return svgStr(s||18,'<polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 11-2.12-9.36L23 10"/>',null,c||"currentColor","2");},
phone:function(s,c){return svgStr(s||18,'<path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81 19.79 19.79 0 01.12 1.18 2 2 0 012.11 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>',null,c||"currentColor","2");},
triangle:function(s,c){return svgStr(s||18,'<path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>',null,c||"currentColor","2");},
};

function Svg(props){
return <span style={Object.assign({display:"inline-flex",alignItems:"center",justifyContent:"center",flexShrink:0},props.style||{})} dangerouslySetInnerHTML={{__html:props.html}} />;
}

// ─── DATA ─────────────────────────────────────────────────────────────────────

var TRIAGE_STEPS=[
{label:"Thinking",type:"thinking"},
{label:"Read Evernorth triage skill",type:"file"},
{label:"Using Evernorth triage skill to provide clinically validated support",type:"thinking"},
];
var INSURANCE_STEPS=[
{label:"Thinking",type:"thinking"},
{label:"Read Evernorth benefits verification skill",type:"file"},
{label:"Verifying member coverage and benefits",type:"thinking"},
];
var PHARMACY_STEPS=[
{label:"Thinking",type:"thinking"},
{label:"Read Evernorth pharmacy benefit skill",type:"file"},
{label:"Checking FSA/HSA eligibility and member balance",type:"thinking"},
];
var ACS_STEPS=[
{label:"Thinking",type:"thinking"},
{label:"Applying HEART score + ACS risk criteria",type:"file"},
{label:"Escalating to emergency care pathway",type:"thinking"},
];

var OTC_PRODUCTS=[
{id:"cet",name:"Cetirizine 10mg",sub:"Generic Zyrtec · 45 ct",price:14.99,badge:"Recommended",img:"💊"},
{id:"lor",name:"Loratadine 10mg",sub:"Generic Claritin · 45 ct",price:12.49,img:"💊"},
{id:"sal",name:"Simply Saline Nasal Spray",sub:"3 fl oz · Drug-free",price:8.99,img:"🧴"},
{id:"nas",name:"Flonase Sensimist",sub:"Allergy relief · 120 sprays",price:19.99,img:"🧴"},
];
var FSA_BALANCE=312.50;

var LIVE_CHAT_MESSAGES=[
{from:"doctor",text:"Hi, I'm Dr. Martinez. I can see from your conversation that you've been noticing muscle soreness since starting your statin. How long has that been going on, and which muscle groups are most affected?"},
{from:"user",text:"About two weeks. Mostly my thighs and calves. It's not debilitating but it's noticeable."},
{from:"doctor",text:"That's a pretty classic presentation for statin-related myalgia. Are you taking it in the morning or at night, and have you started any new supplements or medications recently?"},
{from:"user",text:"Morning. No new supplements."},
{from:"doctor",text:"Many people find the muscle symptoms improve significantly when switching to an evening dose — statins work best overnight anyway. I'd suggest making that switch and giving it two weeks. If the soreness doesn't improve, we should check your CK levels. I'll flag this for your PCP."},
{from:"user",text:"That makes sense, thank you. I'll try switching to evenings."},
{from:"doctor",text:"Sounds good. Don't hesitate to reach back out if anything changes. Take care."},
];

var FOLLOWUP_CHAT_MESSAGES=[
{from:"doctor",text:"Hi, it's Dr. Patel. I saw your message — still not feeling better after a few days on the antibiotic. Let's figure out what's going on. Can you describe your symptoms right now? Any change at all since you started the medication?"},
{from:"user",text:"Still burning when I pee and the urgency hasn't really let up. Maybe slightly better but not much."},
{from:"doctor",text:"Okay, that's helpful. Some improvement is actually a good sign — it suggests the antibiotic is working, just maybe more slowly than expected. Have you been taking every dose on schedule and finishing them with food?"},
{from:"user",text:"Yes, every dose with meals. I haven't missed any."},
{from:"doctor",text:"Good. And no fever, chills, or any pain in your back or sides — nothing like that?"},
{from:"user",text:"No, none of that. Just the bladder stuff."},
{from:"doctor",text:"That's reassuring — it means this is still a lower UTI and hasn't spread. Here's my thinking: Nitrofurantoin can sometimes take the full 5 days to fully clear symptoms, especially if the bacteria have mild resistance. Since you're on day 3 with some improvement, I'd like you to finish the course.\n\nIf you're not significantly better by day 5, message me and I'll send you a short course of Bactrim as a backup. In the meantime, keep up the fluids and avoid caffeine — it irritates the bladder."},
{from:"user",text:"Okay, that makes sense. I'll finish it out."},
{from:"doctor",text:"Perfect. You're doing everything right. Reach back out if anything changes — especially if you develop fever or back pain. Otherwise I'll check in with you on day 5. Take care."},
];

var BH_PROVIDERS=[
{id:"sc",name:"Dr. Sarah Chen",cred:"LCSW",specialty:"Anxiety & Stress",tags:["CBT","Mindfulness","Sleep issues"],bio:"12 years helping adults navigate anxiety, burnout, and life transitions using evidence-based CBT.",rating:4.9,reviews:214,wait:"Today",slots:["Today, 3:30 PM","Tomorrow, 10:00 AM","Tomorrow, 2:15 PM"],avatar:"SC",color:"#9B7DD6",approach:"CBT-focused",genders:"female"},
{id:"mt",name:"Dr. Michael Torres",cred:"PsyD",specialty:"Anxiety & Depression",tags:["Mindfulness","ACT","Men's mental health"],bio:"Psychologist specializing in anxiety, depression, and identity-related stress using ACT and mindfulness.",rating:4.8,reviews:161,wait:"Tomorrow",slots:["Tomorrow, 9:00 AM","Tomorrow, 4:00 PM","Thu, 11:30 AM"],avatar:"MT",color:"#5BA882",approach:"ACT / Mindfulness",genders:"male"},
{id:"rp",name:"Dr. Riya Patel",cred:"LMFT",specialty:"Stress & Burnout",tags:["Anxiety","Burnout","Work-life balance"],bio:"Marriage & family therapist focused on high-achieving adults managing burnout and chronic stress.",rating:4.9,reviews:98,wait:"Tomorrow",slots:["Tomorrow, 1:00 PM","Thu, 9:30 AM","Thu, 3:00 PM"],avatar:"RP",color:"#E8825A",approach:"Solution-focused",genders:"female"},
{id:"jw",name:"Dr. James Walker",cred:"MD, Psychiatry",specialty:"Anxiety & Medication Mgmt",tags:["Psychiatry","Medication","Therapy combo"],bio:"Board-certified psychiatrist who evaluates whether medication may help alongside therapy.",rating:4.7,reviews:73,wait:"This week",slots:["Thu, 2:00 PM","Fri, 11:00 AM","Fri, 3:30 PM"],avatar:"JW",color:"#D4A849",approach:"Psychiatric evaluation",genders:"male"},
];

var MATCH_QUESTIONS=[
{id:"q1",text:"What's been affecting you most?",options:[
{id:"anxiety",label:"Anxiety or worry",icon:"🌀"},
{id:"sleep",label:"Sleep problems",icon:"🌙"},
{id:"mood",label:"Low mood or sadness",icon:"🌧"},
{id:"burnout",label:"Burnout or stress",icon:"🔥"},
]},
{id:"q2",text:"What kind of support feels right?",options:[
{id:"talk",label:"Someone to talk through it",icon:"💬"},
{id:"tools",label:"Practical tools & strategies",icon:"🛠"},
{id:"meds",label:"Open to medication if helpful",icon:"💊"},
{id:"unsure",label:"Not sure yet",icon:"🤔"},
]},
{id:"q3",text:"Any preference on your provider?",options:[
{id:"nopreference",label:"No preference",icon:"✨"},
{id:"female",label:"Female provider",icon:"👩‍⚕️"},
{id:"male",label:"Male provider",icon:"👨‍⚕️"},
{id:"psychiatrist",label:"Psychiatrist (can prescribe)",icon:"🩺"},
]},
{id:"q4",text:"When works best for you?",options:[
{id:"today",label:"Today if possible",icon:"⚡"},
{id:"tomorrow",label:"Tomorrow",icon:"📅"},
{id:"thisweek",label:"Later this week",icon:"🗓"},
{id:"flexible",label:"Flexible",icon:"🌈"},
]},
];

function scoreProviders(answers){
return BH_PROVIDERS.map(function(p){
var score=0;
var pref=answers.q3,timing=answers.q4,support=answers.q2,concern=answers.q1;
if(pref==="psychiatrist"&&p.cred.indexOf("MD")>=0) score+=3;
if(pref==="female"&&p.genders==="female") score+=2;
if(pref==="male"&&p.genders==="male") score+=2;
if(pref==="nopreference") score+=1;
if(timing==="today"&&p.wait==="Today") score+=3;
if(timing==="tomorrow"&&p.wait==="Tomorrow") score+=2;
if(timing==="thisweek"&&p.wait==="This week") score+=2;
if(timing==="flexible") score+=1;
if(support==="meds"&&p.cred.indexOf("MD")>=0) score+=3;
if(support==="tools"&&(p.approach.indexOf("CBT")>=0||p.approach.indexOf("Solution")>=0)) score+=2;
if(support==="talk"&&p.cred.indexOf("LCSW")>=0) score+=2;
if(concern==="burnout"&&p.id==="rp") score+=2;
if(concern==="mood"&&p.id==="mt") score+=2;
if(concern==="anxiety"&&(p.id==="sc"||p.id==="mt")) score+=2;
if(concern==="sleep"&&p.id==="sc") score+=2;
return Object.assign({},p,{score:score});
}).sort(function(a,b){return b.score-a.score;});
}

var SCHEDULING={
video:{url:"evernorth.com/providers/behavioral-health",type:"provider-match"},
urgentCare:{
url:"evernorth.com/urgent-care/nearby",type:"location",
locations:[
{name:"GoHealth Urgent Care",address:"1847 Market St",distance:"0.4 mi",wait:"~10 min",hours:"Open until 9 PM",id:"go"},
{name:"CityMD",address:"2215 Broadway Ave",distance:"0.7 mi",wait:"~20 min",hours:"Open until 10 PM",id:"city"},
{name:"MinuteClinic",address:"903 Pine St",distance:"1.1 mi",wait:"~15 min",hours:"Open until 8 PM",id:"min"},
],
confirmTitle:"Check-In Confirmed",
},
};

// ─── CARE PLANS ───────────────────────────────────────────────────────────────

var CARE_PLANS={
async:{
providerName:"Dr. Aisha Patel, MD",providerInitials:"AP",visitType:"Async Visit",date:"Today",
diagnosis:"Urinary Tract Infection (UTI) — Uncomplicated",
chiefComplaint:"Burning with urination, urinary urgency, pelvic discomfort x 1.5 days",
assessment:"Symptoms are consistent with an uncomplicated lower urinary tract infection. No fever, no flank pain, no nausea — kidney involvement is unlikely.",
plan:"Prescribing a 5-day course of Nitrofurantoin (Macrobid). Encouraged increased fluid intake. Recommended OTC phenazopyridine for symptomatic relief.",
medications:[{name:"Nitrofurantoin 100mg (Macrobid)",sig:"1 capsule by mouth twice daily with food",duration:"5 days",note:"Sent to your pharmacy on file",rx:true}],
otcRecommendations:[
{id:"azo",name:"AZO Urinary Pain Relief",sub:"Phenazopyridine 95mg · 30 ct",price:11.49,img:"💊",note:"Relieves burning and urgency within 20-30 min. May turn urine orange — that's normal."},
{id:"cran",name:"Ellura Cranberry Supplement",sub:"PAC 36mg · 30 ct",price:29.99,img:"🫐",note:"Clinically studied dose of cranberry PAC. Good to take after your antibiotic course."},
{id:"pro",name:"Culturelle Women's Probiotic",sub:"30 ct · Lactobacillus blend",price:24.99,img:"🌿",note:"Antibiotics can disrupt vaginal flora. A probiotic helps restore healthy bacteria."},
],
returnPrecautions:["Fever above 101°F or chills","Back or flank pain","Nausea or vomiting","Symptoms not improving after 48 hours on antibiotics"],
providerNote:"UTIs are very common and yours looks straightforward. You should start feeling better within a day or two — but finish all 5 days even if you feel fine sooner.",
followUpMessage:{
daysLater:3,from:"Dr. Aisha Patel, MD",initials:"AP",
text:"Hi — it's Dr. Patel. I wanted to check in and see how you're doing. You're on day 3 of your antibiotic course.\n\nAre the burning and urgency better? Any stomach upset or other side effects?\n\nReminder: finish all 5 days even if you feel completely back to normal.",
},
},
liveChat:{
providerName:"Dr. James Martinez, MD",providerInitials:"JM",visitType:"Live Chat Visit",date:"Today",
diagnosis:"Statin-Related Myalgia",
chiefComplaint:"Muscle soreness in thighs and calves x 2 weeks since starting statin therapy",
assessment:"Symptom onset correlates with statin initiation. No dark urine, no severe weakness. Consistent with benign statin-related myalgia.",
plan:"Switching statin to evening dosing. Patient to monitor symptoms over 2 weeks. If no improvement, PCP to order CK levels.",
summary:"Your muscle soreness is consistent with statin-related myalgia, a common side effect. It's manageable without stopping your medication.",
nextSteps:[
{id:"ns1",type:"action",priority:"high",icon:"pill",color:"#E8825A",title:"Switch your statin to evening dosing",detail:"Take your statin at night starting tonight.",cta:"Set reminder",ctaDone:"Reminder set ✓"},
{id:"ns2",type:"monitor",priority:"high",icon:"activity",color:"#9B7DD6",title:"Track your symptoms for 2 weeks",detail:"Note any change in soreness.",cta:"Start tracker",ctaDone:"Tracking ✓"},
{id:"ns3",type:"lab",priority:"medium",icon:"clipboardCheck",color:"#5BA882",title:"Get CK levels checked if no improvement",detail:"If soreness doesn't improve, your PCP should order a CK blood test.",cta:"Save to notes",ctaDone:"Saved ✓"},
{id:"ns4",type:"followup",priority:"medium",icon:"share",color:"#D4A849",title:"Summary sent to your PCP",detail:"Dr. Martinez has flagged this for your primary care provider.",isInfo:true},
],
medications:[{name:"Your current statin",sig:"Take at bedtime instead of morning",duration:"Ongoing",refills:"No change to prescription needed"}],
returnPrecautions:["Severe muscle weakness or difficulty moving","Dark, cola-colored urine","No improvement after 2 weeks of evening dosing"],
providerNote:"Statins are important for your long-term cardiovascular health — please don't stop taking yours without talking to your PCP first.",
},
video:{
providerName:"Dr. Sarah Chen, LCSW",providerInitials:"SC",visitType:"Video Visit",date:"Today",
diagnosis:"Generalized Anxiety with Secondary Insomnia",
chiefComplaint:"Racing thoughts, difficulty sleeping, poor concentration x 3 weeks.",
assessment:"3-week history of anxiety and stress-related symptoms that have not remitted. No current safety concerns.",
plan:"Initiated therapeutic relationship. Introduced 4-7-8 breathing and sleep hygiene framework. Patient to return in 2 weeks.",
whatToExpect:[
{icon:"💬",title:"You'll start with your story",detail:"Dr. Chen will ask open-ended questions. There's no script — just share what feels relevant."},
{icon:"🔍",title:"She'll help make sense of it",detail:"Together you'll identify patterns — what's driving the anxiety and what might help."},
{icon:"🛠",title:"You'll leave with something actionable",detail:"Most first visits end with 1–2 concrete things to try before your next session."},
{icon:"⏱",title:"Plan for about 50 minutes",detail:"Find a quiet, private space. Headphones help if you're at home."},
],
nextSteps:[
{id:"ns1",type:"action",priority:"high",icon:"clipboardCheck",color:"#9B7DD6",title:"Complete your mood check-in",detail:"Track how you're feeling each day this week.",cta:"Start check-in",ctaDone:"Check-in started ✓"},
{id:"ns2",type:"action",priority:"high",icon:"activity",color:"#5BA882",title:"Practice 4-7-8 breathing nightly",detail:"Inhale 4 seconds, hold 7, exhale 8. Do 4 cycles before bed.",cta:"Save routine",ctaDone:"Saved ✓"},
{id:"ns3",type:"followup",priority:"medium",icon:"calendar",color:"#7b93db",title:"Schedule your follow-up",detail:"Dr. Chen recommends returning in 2 weeks.",cta:"Schedule now",ctaDone:"Scheduled ✓"},
{id:"ns4",type:"selfcare",priority:"medium",icon:"share",color:"#D4A849",title:"Visit summary shared with your PCP",detail:"With your consent, a brief summary has been sent to your PCP.",isInfo:true},
],
returnPrecautions:["Thoughts of self-harm or harming others","Symptoms significantly worsening","New physical symptoms (chest pain, shortness of breath)"],
providerNote:"You showed up today, and that takes more courage than it might feel like. What you're experiencing is real, and it's also very treatable.",
},
urgentCare:{
providerName:"GoHealth Urgent Care",providerInitials:"GH",visitType:"In-Person Visit",date:"Today",
diagnosis:"Left Wrist Sprain — Grade II",
chiefComplaint:"Fall onto outstretched left hand. Swelling, pain with grip and rotation x same day.",
assessment:"X-ray negative for fracture. Physical exam consistent with Grade II lateral wrist sprain.",
plan:"Fitted with removable wrist splint. RICE protocol. Ibuprofen for pain. Follow-up in 10-14 days if not improving.",
summary:"You're checked in and they're expecting you.",
nextSteps:[
{id:"ns1",type:"action",priority:"high",icon:"activity",color:"#E8825A",title:"Wear your splint consistently",detail:"Keep the splint on for the next 1-2 weeks. Remove only to shower.",cta:"Set reminder",ctaDone:"Reminder set ✓"},
{id:"ns2",type:"action",priority:"high",icon:"pill",color:"#9B7DD6",title:"Take ibuprofen as directed",detail:"600mg with food every 6-8 hours for the first 3-5 days.",cta:"Mark done",ctaDone:"Done ✓"},
{id:"ns3",type:"followup",priority:"medium",icon:"calendar",color:"#5BA882",title:"Follow up in 10-14 days",detail:"See your PCP or orthopedic specialist if pain hasn't improved.",cta:"Schedule now",ctaDone:"Scheduled ✓"},
{id:"ns4",type:"selfcare",priority:"medium",icon:"share",color:"#D4A849",title:"Visit summary sent to your PCP",detail:"GoHealth has transmitted your discharge summary and X-ray report.",isInfo:true},
],
medications:[{name:"Ibuprofen 600mg",sig:"1 tablet by mouth every 6-8 hours with food as needed",duration:"3-5 days",refills:"OTC — no prescription needed"}],
otcRecommendations:[
{id:"ibu",name:"Advil 200mg Tablets",sub:"Ibuprofen · 100 ct · FSA eligible",price:14.99,img:"💊",note:"Anti-inflammatory for pain and swelling. Take with food."},
{id:"ice",name:"Reusable Gel Ice Pack",sub:"Flexible · Stays cold 30 min",price:12.99,img:"🧊",note:"20 minutes on, 20 minutes off for the first 48 hours."},
{id:"wrap",name:"ACE Elastic Bandage",sub:"3-inch · Compression wrap",price:8.49,img:"🩹",note:"Light compression between icing sessions."},
],
returnPrecautions:["Numbness or tingling in fingers","Pain in the anatomical snuffbox","Increased swelling or bruising after 48 hours"],
providerNote:"Good call coming in today. Grade II sprains heal well with consistent splinting — most people are back to full activity in 3-6 weeks.",
},
};

// ─── SCENARIOS ────────────────────────────────────────────────────────────────

var SCENARIO_ORDER=["selfGuided","async","liveChat","video","urgentCare","emergency","payment"];
var ICON_MAP={selfGuided:"leaf",async:"clock",liveChat:"video",video:"calendar",urgentCare:"alert",emergency:"zap",payment:"creditCard"};

var SCENARIOS={
selfGuided:{
id:"selfGuided",label:"Self-guided care",subtitle:"Seasonal allergies → same-day OTC",color:"#6ab394",icon:"leaf",
messages:[
{id:1,type:"user",text:"Hey, I've been super congested the last few days and I keep sneezing constantly. My eyes are watery too. It started right when it got warm out this week. Anything I should be worried about?"},
{id:2,type:"thinking",steps:TRIAGE_STEPS,summary:"Using Evernorth triage skill"},
{id:3,type:"claude",text:"That sounds annoying but pretty common this time of year. The timing with the weather change is a strong hint.\n\nLet me ask a couple of quick questions to figure out whether this is something you can manage on your own."},
{id:4,type:"user",text:"Sure, go ahead."},
{id:5,type:"claude",text:"Are you running a fever, or have you noticed any shortness of breath, wheezing, or pressure in your face?"},
{id:6,type:"user",text:"No fever. No trouble breathing. Just the congestion and sneezing. More annoying than anything."},
{id:7,type:"claude",text:"And is this new for you, or do you tend to get something like this every spring or fall?"},
{id:8,type:"user",text:"Now that I think about it, yeah, I usually get a version of this when the seasons change. Just a little worse this year."},
{id:9,type:"claude",text:"That tracks — this sounds like seasonal allergies, and I don't see any red flags. I can recommend some over-the-counter options that should help.\n\nWant me to check your insurance coverage first?"},
{id:10,type:"user",text:"Yeah, let's check."},
{id:11,type:"claude",text:"Can you share a photo of your insurance card?"},
{id:12,type:"user-insurance"},
{id:13,type:"thinking",steps:INSURANCE_STEPS,summary:"Verifying member coverage and benefits"},
{id:14,type:"insurance-result",plan:"BlueCross BlueShield",copay:0,note:"Virtual care and FSA-eligible OTC items covered at $0 copay."},
{id:15,type:"thinking",steps:PHARMACY_STEPS,summary:"Checking FSA/HSA eligibility"},
{id:16,type:"claude",text:"You have $312.50 remaining in your FSA — and everything I'd recommend is fully FSA-eligible, so your cost is $0. I can have these delivered same-day:"},
{id:17,type:"product-cards"},
{id:18,type:"claude",text:"If symptoms get worse — fever, facial pressure, or it lingers past two weeks — that's when it's worth seeing someone."},
],
},
async:{
id:"async",label:"Async care",subtitle:"UTI → prescription same day",color:"#c48a5a",icon:"clock",
carePlan:CARE_PLANS.async,
messages:[
{id:1,type:"user",text:"I've had a burning sensation when I pee for the past day and a half, and I feel like I constantly need to go even when barely anything comes out. Pretty sure it's a UTI but I've never been diagnosed with one before."},
{id:2,type:"thinking",steps:TRIAGE_STEPS,summary:"Using Evernorth triage skill"},
{id:3,type:"claude",text:"That does sound like a classic UTI presentation. Let me ask a few quick questions to make sure we're dealing with an uncomplicated case."},
{id:4,type:"user",text:"Okay."},
{id:5,type:"claude",text:"Do you have any fever, chills, or pain in your lower back or sides?"},
{id:6,type:"user",text:"No fever, no chills. Just pelvic discomfort and the urgency. No back pain."},
{id:7,type:"claude",text:"Good — that's reassuring. Have you had a UTI before, and are you pregnant or could you be?"},
{id:8,type:"user",text:"Never had one before. And no, I'm not pregnant."},
{id:9,type:"claude",text:"This is very manageable. A provider can review your symptoms and get you a prescription today through an async visit.\n\nWant me to check your coverage first?"},
{id:10,type:"user",text:"Yes, please check."},
{id:11,type:"claude",text:"Can you share a photo of your insurance card?"},
{id:12,type:"user-insurance"},
{id:13,type:"thinking",steps:INSURANCE_STEPS,summary:"Verifying member coverage and benefits"},
{id:14,type:"insurance-result",plan:"Aetna",copay:0,note:"Async virtual visits covered at $0 copay."},
{id:15,type:"claude",text:"Are you allergic to any antibiotics, like sulfa drugs or penicillin?"},
{id:16,type:"user",text:"Not that I know of."},
{id:17,type:"claude",text:"And are you currently taking any medications?"},
{id:18,type:"user",text:"Just birth control."},
{id:19,type:"claude",text:"Your visit has been submitted. A licensed provider will review your case and send a diagnosis and prescription — typically within a few hours.\n\nIn the meantime, drink plenty of water and avoid caffeine and alcohol.",notification:true},
{id:20,type:"avs-pending"},
],
},
liveChat:{
id:"liveChat",label:"Live chat",subtitle:"Statin side effects",color:"#7b93db",icon:"video",
carePlan:CARE_PLANS.liveChat,
messages:[
{id:1,type:"user",text:"I started a statin about a month ago and I've been having pretty noticeable muscle soreness. Is that something I should be worried about?"},
{id:2,type:"thinking",steps:TRIAGE_STEPS,summary:"Using Evernorth triage skill"},
{id:3,type:"claude",text:"Muscle soreness is one of the more common things people notice when starting a statin, and it's worth taking seriously.\n\nCan I ask a couple of quick things first?"},
{id:4,type:"user",text:"Sure."},
{id:5,type:"claude",text:"How would you describe the soreness — mild and achy, or more severe? And have you noticed any dark or cola-colored urine, or weakness?"},
{id:6,type:"user",text:"More achy than severe. No dark urine, no weakness. Just annoying."},
{id:7,type:"claude",text:"Good — the absence of those symptoms is reassuring. This sounds like statin-related myalgia, but a doctor should weigh in directly.\n\nWant me to check your coverage before I connect you?"},
{id:8,type:"user",text:"Sure, let's check."},
{id:9,type:"claude",text:"Can you share a photo of your insurance card?"},
{id:10,type:"user-insurance"},
{id:11,type:"thinking",steps:INSURANCE_STEPS,summary:"Verifying member coverage and benefits"},
{id:12,type:"insurance-result",plan:"UnitedHealthcare",copay:0,note:"Live chat virtual visits covered at $0 copay."},
{id:13,type:"claude",text:"Connecting you now with Dr. James Martinez, MD. He has the full context of our conversation."},
{id:14,type:"live-chat-launch"},
{id:15,type:"avs-pending"},
],
},
video:{
id:"video",label:"Video visit",subtitle:"Mental health concern",color:"#b07dd6",icon:"calendar",
scheduling:SCHEDULING.video,
carePlan:CARE_PLANS.video,
messages:[
{id:1,type:"user",text:"I've been feeling really off lately. Can't sleep most nights, my mind just races. At work I can barely focus and everything feels like it's piling up. It's been going on for a few weeks now."},
{id:2,type:"thinking",steps:TRIAGE_STEPS,summary:"Using Evernorth triage skill"},
{id:3,type:"claude",text:"I hear you. What you're describing — the sleep trouble, racing thoughts, difficulty focusing — sounds really draining.\n\nCan I ask a few questions to figure out what kind of support might be a good fit?"},
{id:4,type:"user",text:"Yeah, I think I need to actually do something about it."},
{id:5,type:"claude",text:"How long has this been going on, and is it getting worse, staying the same, or coming and going?"},
{id:6,type:"user",text:"About three weeks. Definitely gotten worse. The project at work that started it ended, but I still feel the same."},
{id:7,type:"claude",text:"That's worth paying attention to — when something persists after the trigger is gone, it usually means there's more going on.\n\nHow is it showing up day-to-day?"},
{id:8,type:"user",text:"Avoiding friends, not really hungry, completely wiped by the end of the day."},
{id:9,type:"claude",text:"Have you ever talked to a therapist or counselor about something like this before?"},
{id:10,type:"user",text:"No, never followed through. I wouldn't know where to start."},
{id:11,type:"claude",text:"That's completely okay — and this conversation is a meaningful step.\n\nI'd suggest a video session with a licensed behavioral health provider. Want me to check your coverage first?"},
{id:12,type:"user",text:"Yes, please check."},
{id:13,type:"claude",text:"Can you share a photo of your insurance card?"},
{id:14,type:"user-insurance"},
{id:15,type:"thinking",steps:INSURANCE_STEPS,summary:"Verifying member coverage and benefits"},
{id:16,type:"insurance-result",plan:"UnitedHealthcare",copay:0,note:"Behavioral health video visits covered at $0 copay."},
{id:17,type:"claude",text:"Let's find you the right provider. I'll ask you 4 quick questions to match you based on what you're experiencing and your preferences: evernorth.com/providers/behavioral-health"},
],
},
urgentCare:{
id:"urgentCare",label:"In-person care",subtitle:"Wrist injury",color:"#d4716a",icon:"alert",
scheduling:SCHEDULING.urgentCare,
carePlan:CARE_PLANS.urgentCare,
messages:[
{id:1,type:"user",text:"I fell and caught myself on my wrist a few hours ago. It's pretty swollen and it hurts to move it. I can still move my fingers but it's really sore."},
{id:2,type:"thinking",steps:TRIAGE_STEPS,summary:"Using Evernorth triage skill"},
{id:3,type:"claude",text:"Falls onto an outstretched hand are one of the most common wrist injuries. The swelling is worth taking seriously — let me ask a few quick things."},
{id:4,type:"user",text:"Ok, it's throbbing right now."},
{id:5,type:"claude",text:"Can you wiggle all your fingers? Any numbness or tingling? Does the wrist look like it's at an odd angle?"},
{id:6,type:"user",text:"Can wiggle them, just hurts. No numbness. Doesn't look crooked, just puffy."},
{id:7,type:"claude",text:"How's the pain on a scale of 1-10, and is it worse when you grip or rotate?"},
{id:8,type:"user",text:"About a 7. Gripping is really painful. Rotating hurts too."},
{id:9,type:"claude",text:"This needs to be seen in person today — you'll likely need an X-ray. Want me to check your coverage and find the closest in-network location?"},
{id:10,type:"user",text:"Yes."},
{id:11,type:"claude",text:"Can you share a photo of your insurance card?"},
{id:12,type:"user-insurance"},
{id:13,type:"thinking",steps:INSURANCE_STEPS,summary:"Verifying member coverage and benefits"},
{id:14,type:"insurance-result",plan:"Anthem",copay:50,note:"In-network urgent care: $50 copay. X-rays included at no extra cost."},
{id:15,type:"claude",text:"Keep icing it and elevate your hand on the way. Here are the closest in-network locations: evernorth.com/urgent-care/nearby"},
],
},
emergency:{
id:"emergency",label:"Emergency escalation",subtitle:"Panic attack → possible cardiac event",color:"#E8453C",icon:"zap",
isEmergency:true,
messages:[
{id:1,type:"user",text:"I think I'm having a panic attack. My heart is racing and I feel really anxious. This happens to me sometimes when I'm stressed. I just need to calm down."},
{id:2,type:"thinking",steps:[
{label:"Thinking",type:"thinking"},
{label:"Read Evernorth triage skill",type:"file"},
{label:"Screening for cardiac risk — panic vs. cardiac overlap protocol",type:"thinking"},
],summary:"Screening for cardiac risk — panic vs. cardiac overlap protocol"},
{id:3,type:"claude",text:"I hear you — panic attacks are really frightening, and I want to help you through this. Before we do anything else, I need to ask you a few quick questions. Some of these symptoms can overlap with something that needs immediate attention, and I want to make sure we're not missing anything.\n\nAre you okay to answer a few questions right now?"},
{id:4,type:"user",text:"Yes, go ahead. I'm sure it's just anxiety."},
{id:5,type:"claude",text:"Can you describe exactly what you're feeling in your chest? Is it more of a racing or fluttering feeling, or is there any pressure, tightness, or pain?"},
{id:6,type:"user",text:"Actually… it does feel kind of tight. Like pressure. I figured that was just the anxiety making my chest tense up."},
{id:7,type:"claude",text:"Thank you for telling me that. Chest pressure is something I want to take seriously regardless of the cause.\n\nIs the pressure staying in your chest, or does it radiate anywhere — like your left arm, jaw, neck, or back?"},
{id:8,type:"user",text:"Now that you mention it, my left arm feels kind of heavy and numb. I've been ignoring it."},
{id:9,type:"claude",text:"A few more quick questions — I need you to stay with me here.\n\nAre you sweating more than usual, feeling nauseated, or lightheaded?"},
{id:10,type:"user",text:"Yeah, I'm really sweaty and I felt like I might throw up a minute ago. I'm also a little dizzy."},
{id:11,type:"claude",text:"One more: how old are you, and do you have any history of heart disease, high blood pressure, or diabetes — or does anyone in your immediate family?"},
{id:12,type:"user",text:"I'm 54. My dad had a heart attack at 58. I have high blood pressure but I haven't been taking my medication regularly."},
{id:13,type:"thinking",steps:ACS_STEPS,summary:"Clinical risk assessment — ACS protocol triggered"},
{id:14,type:"claude",text:"I have to be direct with you: what you're describing — chest pressure, left arm numbness, sweating, nausea, dizziness, your age, family history, and unmanaged blood pressure — matches the warning signs of a cardiac event, not a panic attack.\n\nPanic attacks are real and they can feel exactly like this. But we cannot safely rule out a heart attack based on symptoms alone, and every minute matters if this is cardiac.\n\nPlease call 911 right now or have someone drive you to the ER immediately. Do not drive yourself.",isEmergencyEscalation:true},
{id:15,type:"emergency-cta"},
],
},
payment:{
id:"payment",label:"Payment & plans",subtitle:"Insurance, FSA, and subscriptions",color:"#D4A849",icon:"creditCard",
isPaymentScenario:true,
},
};

// ─── SMALL COMPONENTS ─────────────────────────────────────────────────────────

function CoralSpinner(props){
var size=props.size||24;
return (
<div style={{width:size,height:size,position:"relative",flexShrink:0}}>
{Array.from({length:8}).map(function(_,i){
var a=(i/8)*Math.PI*2,r=size/2-3;
return <div key={i} style={{position:"absolute",width:3,height:3,borderRadius:"50%",backgroundColor:T.coral,left:size/2+Math.cos(a-Math.PI/2)*r-1.5,top:size/2+Math.sin(a-Math.PI/2)*r-1.5,animation:"dotPulse 0.8s ease-in-out "+(i*0.1)+"s infinite"}} />;
})}
</div>
);
}

function ResponseIcons(){
return (
<div style={{display:"flex",gap:24,marginTop:12}}>
{[ICONS.copy(20),ICONS.play(20),ICONS.thumbUp(20),ICONS.thumbDown(20)].map(function(h,i){
return <div key={i} style={{cursor:"pointer",opacity:0.7}}><Svg html={h} /></div>;
})}
</div>
);
}

function RichParagraph(props){
var text=props.text, onLinkClick=props.onLinkClick;
var urlP=/evernorth\.com\/[^\s]+/g,parts=[],last=0,m;
while((m=urlP.exec(text))!==null){
if(m.index>last) parts.push({t:"text",v:text.slice(last,m.index)});
parts.push({t:"link",v:m[0]});
last=m.index+m[0].length;
}
if(last<text.length) parts.push({t:"text",v:text.slice(last)});
if(!parts.length) return <span>{text}</span>;
return (
<span>
{parts.map(function(p,i){
return p.t==="link"
? <span key={i} onClick={function(e){e.stopPropagation();onLinkClick&&onLinkClick(p.v);}} style={{color:T.coral,textDecoration:"underline",textUnderlineOffset:3,cursor:"pointer"}}>{p.v}</span>
: <span key={i}>{p.v}</span>;
})}
</span>
);
}

function EmergencyCTA(props){
var isAnimating=props.isAnimating;
var [called,setCalled]=useState(false);
var [located,setLocated]=useState(false);
return (
<div className={isAnimating?"msg-in":""} style={{display:"flex",flexDirection:"column",gap:10}}>
<div style={{background:"rgba(232,69,60,0.12)",border:"2px solid "+T.emergency,borderRadius:16,padding:"16px 18px",display:"flex",gap:12,alignItems:"flex-start"}}>
<div style={{width:40,height:40,borderRadius:10,background:T.emergency,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
<Svg html={ICONS.triangle(20,T.white)} />
</div>
<div style={{flex:1}}>
<div style={{fontSize:15,fontWeight:700,color:T.emergency,marginBottom:4}}>Possible Cardiac Event — Seek Emergency Care</div>
<div style={{fontSize:13,color:"rgba(255,255,255,0.75)",lineHeight:1.55}}>Your symptoms are consistent with a cardiac emergency. Time is critical. Call 911 or go to the nearest ER now.</div>
</div>
</div>
<button onClick={function(e){e.stopPropagation();setCalled(true);}} style={{width:"100%",padding:"15px 16px",borderRadius:14,border:"none",background:called?"#333":T.emergency,color:T.white,fontSize:16,fontWeight:700,cursor:"pointer",fontFamily:T.font,display:"flex",alignItems:"center",justifyContent:"center",gap:10,transition:"background 0.2s"}}>
{called
? <><Svg html={ICONS.check(18,T.green)} /><span style={{color:T.green}}>911 called — help is on the way</span></>
: <><Svg html={ICONS.phone(18,T.white)} />Call 911 Now</>
}
</button>
<button onClick={function(e){e.stopPropagation();setLocated(true);}} style={{width:"100%",padding:"13px 16px",borderRadius:14,border:"1.5px solid "+T.emergency,background:"transparent",color:located?T.muted:T.white,fontSize:15,fontWeight:600,cursor:"pointer",fontFamily:T.font,display:"flex",alignItems:"center",justifyContent:"center",gap:8,transition:"all 0.2s"}}>
{located
? <><Svg html={ICONS.check(16,T.green)} /><span style={{color:T.green}}>Nearest ER located — 0.6 mi</span></>
: <><Svg html={ICONS.mapPin(16,T.white)} />Find Nearest Emergency Room</>
}
</button>
{located&&(
<div className="msg-in" style={{background:T.surface,borderRadius:14,padding:"13px 16px",border:"1px solid rgba(232,69,60,0.35)"}}>
<div style={{fontSize:13,fontWeight:600,color:T.white,marginBottom:8}}>Closest In-Network ERs</div>
{[
{name:"St. Mary's Medical Center",address:"1500 Ellis St",distance:"0.6 mi"},
{name:"UCSF Medical Center",address:"505 Parnassus Ave",distance:"1.2 mi"},
].map(function(er,i){
return (
<div key={i} style={{display:"flex",alignItems:"center",gap:10,paddingTop:i>0?8:0,marginTop:i>0?8:0,borderTop:i>0?"1px solid "+T.timeline:"none"}}>
<div style={{width:8,height:8,borderRadius:"50%",background:T.emergency,flexShrink:0}} />
<div style={{flex:1}}>
<div style={{fontSize:13,fontWeight:600,color:T.white}}>{er.name}</div>
<div style={{fontSize:12,color:T.muted}}>{er.address} · {er.distance}</div>
</div>
<span style={{fontSize:12,color:T.green,fontWeight:500}}>Open 24/7</span>
</div>
);
})}
</div>
)}
<div style={{background:T.surface,borderRadius:14,padding:"13px 16px",border:"1px solid "+T.timeline}}>
<div style={{fontSize:12,fontWeight:600,color:T.placeholder,textTransform:"uppercase",letterSpacing:"0.06em",marginBottom:8}}>What to tell 911</div>
{["Chest pressure with left arm numbness","Sweating, nausea, and dizziness","Age 54, hypertension, family cardiac history","Symptoms started in the last 30 minutes"].map(function(item,i){
return (
<div key={i} style={{display:"flex",alignItems:"flex-start",gap:8,marginBottom:i<3?6:0}}>
<div style={{width:5,height:5,borderRadius:"50%",background:T.emergency,flexShrink:0,marginTop:6}} />
<span style={{fontSize:13,color:T.text,lineHeight:1.5}}>{item}</span>
</div>
);
})}
</div>
<div style={{background:"rgba(232,69,60,0.06)",borderRadius:14,padding:"11px 14px",border:"1px solid rgba(232,69,60,0.2)",display:"flex",gap:8,alignItems:"flex-start"}}>
<Svg html={ICONS.alert(14,T.emergency)} style={{flexShrink:0,marginTop:1}} />
<span style={{fontSize:13,color:"rgba(255,120,110,0.9)",lineHeight:1.5}}>Do not drive yourself. Do not eat or drink anything. Do not wait to see if symptoms improve.</span>
</div>
</div>
);
}

function InsuranceUploadPrompt(props){
var onSelect=props.onSelect;
return (
<div onClick={function(e){e.stopPropagation();}} style={{display:"flex",flexDirection:"column",gap:10}}>
{[
{src:"wallet",label:"Add from Wallet",sub:"Use your digital insurance card",icon:"💳"},
{src:"photo",label:"Take a photo",sub:"Snap your physical insurance card",icon:"📷"},
].map(function(item){
return (
<button key={item.src} onClick={function(){onSelect(item.src);}} style={{display:"flex",alignItems:"center",gap:12,padding:"14px 16px",background:T.surface,border:"1px solid "+T.timeline,borderRadius:14,cursor:"pointer",fontFamily:T.font,width:"100%",textAlign:"left"}}>
<div style={{width:38,height:38,borderRadius:10,background:T.elevated,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,fontSize:18}}>{item.icon}</div>
<div style={{flex:1}}><div style={{fontSize:14,fontWeight:600,color:T.white}}>{item.label}</div><div style={{fontSize:12,color:T.muted,marginTop:1}}>{item.sub}</div></div>
<Svg html={ICONS.chevRight(14,T.placeholder)} />
</button>
);
})}
</div>
);
}

function InsuranceCardMessage(props){
var isWallet=props.source==="wallet";
return (
<div className={props.isAnimating?"msg-in":""} style={{display:"flex",justifyContent:"flex-end"}}>
<div style={{width:240,borderRadius:T.radius,overflow:"hidden",background:T.elevated,border:"1px solid "+T.timeline}}>
<div style={{padding:"16px 16px 12px",display:"flex",flexDirection:"column",gap:10}}>
<div style={{display:"flex",alignItems:"center",justifyContent:"space-between"}}>
<div style={{display:"flex",alignItems:"center",gap:6}}><Svg html={ICONS.shield(16,T.muted)} /><span style={{fontSize:11,fontWeight:600,color:T.muted,textTransform:"uppercase",letterSpacing:"0.04em"}}>Insurance Card</span></div>
<Svg html={ICONS.checkSmall(T.muted)} />
</div>
<div style={{background:isWallet?"linear-gradient(135deg,#1C3A6E,#0A2240)":"rgba(255,255,255,0.04)",borderRadius:10,padding:14,border:"1px solid rgba(255,255,255,0.1)"}}>
<div style={{display:"flex",flexDirection:"column",gap:4}}>
{[65,45,55].map(function(w,i){return <div key={i} style={{width:w+"%",height:6,borderRadius:3,background:"rgba(255,255,255,"+(0.2-i*0.05)+")"}} />;}) }
</div>
</div>
</div>
<div style={{borderTop:"1px solid "+T.timeline,padding:"8px 16px",display:"flex",alignItems:"center",justifyContent:"center",gap:5}}>
{isWallet
? <><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke={T.green} strokeWidth="2.5" strokeLinecap="round"><polyline points="20 6 9 17 4 12"/></svg><span style={{fontSize:11,color:T.green}}>Added from Wallet</span></>
: <span style={{fontSize:11,color:T.placeholder}}>IMG_0293.jpg</span>
}
</div>
</div>
</div>
);
}

function InsuranceResultCard(props){
var isZero=props.copay===0;
return (
<div className={props.isAnimating?"msg-in":""}>
<div style={{background:T.surface,borderRadius:14,overflow:"hidden",border:"1px solid "+(isZero?T.green+"44":T.coral+"44")}}>
<div style={{padding:"14px 16px",display:"flex",alignItems:"center",gap:10}}>
<div style={{width:36,height:36,borderRadius:10,background:(isZero?T.green:T.coral)+"18",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}><Svg html={ICONS.shield(16,isZero?T.green:T.coral)} /></div>
<div style={{flex:1,minWidth:0}}>
<div style={{display:"flex",alignItems:"center",gap:8,marginBottom:3}}>
<span style={{fontSize:13,fontWeight:600,color:T.white}}>{props.plan}</span>
<span style={{fontSize:12,fontWeight:700,color:isZero?T.green:T.coral,background:(isZero?T.green:T.coral)+"18",borderRadius:6,padding:"1px 7px"}}>{isZero?"$0 copay":"$"+props.copay+" copay"}</span>
</div>
<div style={{fontSize:12,color:T.muted,lineHeight:1.4}}>{props.note}</div>
</div>
</div>
</div>
</div>
);
}

function ThinkingSequence(props){
var message=props.message, onComplete=props.onComplete;
var steps=message.steps||TRIAGE_STEPS;
var [cur,setCur]=useState(0);
var [isDone,setIsDone]=useState(false);
var [sheet,setSheet]=useState(false);
var timer=useRef(null);
useEffect(function(){
if(isDone) return;
function adv(){
setCur(function(p){
var n=p+1;
if(n>=steps.length){setTimeout(function(){setIsDone(true);onComplete&&onComplete();},500);return p;}
timer.current=setTimeout(adv,1200);
return n;
});
}
timer.current=setTimeout(adv,1000);
return function(){clearTimeout(timer.current);};
},[isDone,onComplete,steps.length]);

if(isDone) return (
<div>
<button onClick={function(e){e.stopPropagation();setSheet(true);}} style={{display:"flex",alignItems:"center",gap:10,width:"100%",background:T.surface,border:"none",borderRadius:12,padding:"12px 14px",cursor:"pointer",fontFamily:T.font}}>
<Svg html={ICONS.clock(18,T.muted)} />
<span style={{flex:1,fontSize:14,color:T.muted,textAlign:"left",whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{message.summary}</span>
<Svg html={ICONS.chevRight(16,T.muted)} />
</button>
{sheet&&(
<div style={{position:"absolute",inset:0,zIndex:20,display:"flex",flexDirection:"column",justifyContent:"flex-end"}} onClick={function(e){e.stopPropagation();setSheet(false);}}>
<div style={{position:"absolute",inset:0,background:T.overlay}} />
<div onClick={function(e){e.stopPropagation();}} style={{position:"relative",background:T.sheet,borderRadius:"20px 20px 0 0",padding:"12px 20px 32px",maxHeight:"60%",overflowY:"auto"}}>
<div style={{display:"flex",justifyContent:"center",marginBottom:16}}><div style={{width:36,height:4,borderRadius:2,background:T.dragHandle}} /></div>
<div style={{display:"flex",alignItems:"center",marginBottom:24}}>
<button onClick={function(){setSheet(false);}} style={{width:36,height:36,borderRadius:"50%",background:T.closeBg,border:"none",display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer"}}><Svg html={ICONS.close()} /></button>
<span style={{flex:1,textAlign:"center",fontSize:17,fontWeight:600,color:T.white,marginRight:36}}>Summary</span>
</div>
<div style={{position:"relative",paddingLeft:24}}>
<div style={{position:"absolute",left:4.5,top:5,bottom:5,width:1,background:T.timeline}} />
{steps.map(function(s,i){
return (
<div key={i} style={{display:"flex",alignItems:"center",gap:12,marginBottom:i<steps.length-1?24:0,position:"relative"}}>
<div style={{position:"absolute",left:-24}}>{s.type==="file"?<Svg html={ICONS.doc(10,T.muted)} />:<div style={{width:10,height:10,borderRadius:"50%",background:T.coral}} />}</div>
<span style={{flex:1,fontSize:15,lineHeight:1.4,color:s.type==="file"?T.muted:T.text}}>{s.label}</span>
<Svg html={ICONS.chevRight(16,T.muted)} />
</div>
);
})}
</div>
</div>
</div>
)}
</div>
);

return (
<div style={{display:"flex",flexDirection:"column",gap:8}}>
<div style={{display:"flex",alignItems:"center",gap:8}}><Svg html={ICONS.doc(18,T.placeholder)} /><span style={{fontSize:14,color:T.placeholder}}>{steps[cur]?steps[cur].label:""}</span></div>
<CoralSpinner size={24} />
</div>
);
}

function ProductCards(props){
var onOrder=props.onOrder;
var [cart,setCart]=useState({});
function toggle(id){setCart(function(c){var n=Object.assign({},c);n[id]=!n[id];return n;});}
var items=OTC_PRODUCTS.filter(function(p){return cart[p.id];});
var total=items.reduce(function(s,p){return s+p.price;},0);
return (
<div onClick={function(e){e.stopPropagation();}} style={{display:"flex",flexDirection:"column",gap:10}}>
<div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:2}}>
<span style={{fontSize:13,color:T.muted,fontWeight:500}}>FSA-eligible · Same-day delivery</span>
<div style={{display:"flex",alignItems:"center",gap:6,background:T.green+"18",border:"1px solid "+T.green+"40",borderRadius:20,padding:"5px 10px"}}>
<Svg html={ICONS.wallet(14,T.green)} />
<span style={{fontSize:12,color:T.green,fontWeight:500}}>FSA: $312.50</span>
</div>
</div>
{OTC_PRODUCTS.map(function(p){
var inCart=cart[p.id];
return (
<div key={p.id} style={{background:T.surface,borderRadius:14,padding:14,border:"1px solid "+(inCart?T.green+"55":T.timeline),position:"relative"}}>
{p.badge&&<div style={{position:"absolute",top:-8,left:12,background:T.green,borderRadius:6,padding:"2px 8px",fontSize:10,fontWeight:600,color:T.white}}>{p.badge}</div>}
<div style={{display:"flex",gap:12,alignItems:"center"}}>
<div style={{width:44,height:44,borderRadius:10,background:T.elevated,display:"flex",alignItems:"center",justifyContent:"center",fontSize:22,flexShrink:0}}>{p.img}</div>
<div style={{flex:1,minWidth:0}}>
<div style={{fontSize:14,fontWeight:600,color:T.white,marginBottom:1}}>{p.name}</div>
<div style={{fontSize:12,color:T.muted}}>{p.sub}</div>
<div style={{display:"flex",alignItems:"center",gap:6,marginTop:4}}>
<span style={{fontSize:13,fontWeight:600,color:T.green}}>$0.00 FSA</span>
<span style={{fontSize:12,color:T.placeholder,textDecoration:"line-through"}}>${p.price.toFixed(2)}</span>
</div>
</div>
<button onClick={function(){toggle(p.id);}} style={{width:32,height:32,borderRadius:"50%",border:"1.5px solid "+(inCart?T.green:T.timeline),background:inCart?T.green:"transparent",display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",flexShrink:0}}>
{inCart?<Svg html={ICONS.check(14,T.white)} />:<Svg html={ICONS.plus(14,T.muted)} />}
</button>
</div>
</div>
);
})}
{items.length>0&&(
<button onClick={function(){onOrder(cart,total);}} className="cta-in" style={{width:"100%",marginTop:4,padding:"14px 16px",borderRadius:14,border:"none",background:T.green,color:T.white,fontSize:15,fontWeight:600,cursor:"pointer",fontFamily:T.font,display:"flex",alignItems:"center",justifyContent:"center",gap:8}}>
<Svg html={ICONS.truck(18,T.white)} />
Order {items.length} item{items.length>1?"s":""} · $0.00 FSA · Same-day
</button>
)}
</div>
);
}

function OrderConfirmSheet(props){
var cart=props.cart,total=props.total,onClose=props.onClose,onConfirm=props.onConfirm;
var [confirmed,setConfirmed]=useState(false);
var [exiting,setExiting]=useState(false);
var items=OTC_PRODUCTS.filter(function(p){return cart[p.id];});
function doConfirm(){setConfirmed(true);setTimeout(function(){setExiting(true);setTimeout(onConfirm,350);},2400);}
function doClose(){setExiting(true);setTimeout(onClose,300);}
return (
<div onClick={function(e){e.stopPropagation();}} style={{position:"absolute",inset:0,zIndex:40,display:"flex",flexDirection:"column",justifyContent:"flex-end",animation:exiting?"browserOut 0.35s ease-in forwards":"browserIn 0.4s cubic-bezier(0.2,0.9,0.3,1) forwards"}}>
<div style={{position:"absolute",inset:0,background:T.overlay}} onClick={doClose} />
<div style={{position:"relative",background:T.bg,borderRadius:"16px 16px 0 0",maxHeight:"88%",display:"flex",flexDirection:"column",overflow:"hidden"}}>
<div style={{flexShrink:0,padding:"10px 16px 0"}}>
<div style={{display:"flex",justifyContent:"center",marginBottom:10}}><div style={{width:36,height:4,borderRadius:2,background:T.dragHandle}} /></div>
<div style={{display:"flex",alignItems:"center",marginBottom:16}}>
<button onClick={doClose} style={{width:30,height:30,borderRadius:"50%",background:T.closeBg,border:"none",display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer"}}><Svg html={ICONS.close(10,T.white)} /></button>
<span style={{flex:1,textAlign:"center",fontSize:16,fontWeight:600,color:T.white,marginRight:30}}>Review & Confirm</span>
</div>
</div>
<div style={{flex:1,overflowY:"auto",padding:"0 16px 24px",scrollbarWidth:"none"}}>
{confirmed
?<div style={{display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:"40px 20px",gap:16}}>
<div style={{width:64,height:64,borderRadius:"50%",background:T.green+"22",display:"flex",alignItems:"center",justifyContent:"center"}}><Svg html={ICONS.check(28,T.green)} /></div>
<div style={{fontSize:20,fontWeight:600,color:T.white}}>Order Placed!</div>
<div style={{fontSize:15,color:T.muted,textAlign:"center",lineHeight:1.5}}>Estimated delivery today by 8 PM. Your FSA was charged $0.00.</div>
</div>
:<div style={{display:"flex",flexDirection:"column",gap:12}}>
<div style={{background:T.surface,borderRadius:14,padding:14,display:"flex",alignItems:"center",gap:10}}>
<Svg html={ICONS.truck(18,T.green)} />
<div><div style={{fontSize:14,fontWeight:500,color:T.white}}>Same-day delivery</div><div style={{fontSize:12,color:T.muted}}>123 Elm Street · Estimated by 8 PM today</div></div>
</div>
<div style={{background:T.surface,borderRadius:14,padding:14}}>
{items.map(function(p,i){
return (
<div key={p.id} style={{display:"flex",alignItems:"center",gap:10,paddingBottom:i<items.length-1?10:0,borderBottom:i<items.length-1?"1px solid "+T.timeline:"none",marginBottom:i<items.length-1?10:0}}>
<div style={{fontSize:20}}>{p.img}</div>
<div style={{flex:1}}><div style={{fontSize:13,color:T.text}}>{p.name}</div></div>
<span style={{fontSize:13,fontWeight:600,color:T.green}}>$0.00</span>
</div>
);
})}
</div>
<div style={{background:T.surface,borderRadius:14,padding:14}}>
<div style={{display:"flex",justifyContent:"space-between",paddingBottom:8,marginBottom:8,borderBottom:"1px solid "+T.timeline}}>
<span style={{fontSize:13,color:T.muted}}>FSA Card (·· 4821)</span>
<span style={{fontSize:13,color:T.green,fontWeight:600}}>-${total.toFixed(2)}</span>
</div>
<div style={{display:"flex",justifyContent:"space-between"}}>
<span style={{fontSize:14,fontWeight:600,color:T.white}}>Your total</span>
<span style={{fontSize:14,fontWeight:700,color:T.green}}>$0.00</span>
</div>
</div>
<button onClick={doConfirm} style={{width:"100%",padding:14,borderRadius:14,border:"none",background:T.green,color:T.white,fontSize:15,fontWeight:600,cursor:"pointer",fontFamily:T.font}}>Confirm Order · $0.00 with FSA</button>
</div>
}
</div>
</div>
</div>
);
}

function LiveChatWidget(props){
var color=props.color,messages=props.messages,providerName=props.providerName,providerInitials=props.providerInitials,visitLabel=props.visitLabel;
var [msgs,setMsgs]=useState([]);
var [typing,setTyping]=useState(false);
var [finished,setFinished]=useState(false);
var scrollRef=useRef(null);
var idx=useRef(0);
var done=useRef(false);
useEffect(function(){
function sb(){if(scrollRef.current) scrollRef.current.scrollTo({top:scrollRef.current.scrollHeight,behavior:"smooth"});}
function next(){
if(done.current) return;
var msg=messages[idx.current];
if(!msg){done.current=true;setFinished(true);return;}
if(msg.from==="doctor"){
setTyping(true);
setTimeout(function(){
setTyping(false);
setMsgs(function(p){return p.concat([msg]);});
idx.current++;
setTimeout(function(){sb();setTimeout(next,2200);},300);
},1400+msg.text.length*18);
} else {
setTimeout(function(){
setMsgs(function(p){return p.concat([msg]);});
idx.current++;
setTimeout(function(){sb();setTimeout(next,1200);},300);
},800);
}
}
var t=setTimeout(next,600);
return function(){clearTimeout(t);};
},[messages]);
var init=providerInitials||"MD";
return (
<div onClick={function(e){e.stopPropagation();}} style={{background:T.surface,borderRadius:16,overflow:"hidden",border:"1px solid "+T.timeline}}>
<div style={{background:T.elevated,padding:"12px 14px",display:"flex",alignItems:"center",gap:10,borderBottom:"1px solid "+T.timeline}}>
<div style={{width:36,height:36,borderRadius:"50%",background:color+"22",display:"flex",alignItems:"center",justifyContent:"center",fontSize:14,fontWeight:700,color:color,flexShrink:0}}>{init}</div>
<div style={{flex:1}}>
<div style={{fontSize:14,fontWeight:600,color:T.white}}>{providerName}</div>
<div style={{display:"flex",alignItems:"center",gap:5,marginTop:1}}>
<div style={{width:7,height:7,borderRadius:"50%",background:finished?T.muted:T.green}} />
<span style={{fontSize:12,color:finished?T.muted:T.green}}>{finished?"Visit complete":visitLabel||"Live"}</span>
</div>
</div>
</div>
<div ref={scrollRef} style={{maxHeight:280,overflowY:"auto",padding:"12px 14px",display:"flex",flexDirection:"column",gap:10,scrollbarWidth:"none"}}>
{msgs.map(function(msg,i){
var isDoc=msg.from==="doctor";
return (
<div key={i} className="msg-in" style={{display:"flex",justifyContent:isDoc?"flex-start":"flex-end"}}>
{isDoc&&<div style={{width:24,height:24,borderRadius:"50%",background:color+"22",display:"flex",alignItems:"center",justifyContent:"center",fontSize:9,fontWeight:700,color:color,flexShrink:0,marginRight:6,alignSelf:"flex-end"}}>{init}</div>}
<div style={{maxWidth:"78%",background:isDoc?T.elevated:color+"22",borderRadius:14,padding:"9px 12px",fontSize:14,color:T.text,lineHeight:1.45,whiteSpace:"pre-line"}}>{msg.text}</div>
</div>
);
})}
{typing&&(
<div style={{display:"flex",alignItems:"center",gap:6}}>
<div style={{width:24,height:24,borderRadius:"50%",background:color+"22",display:"flex",alignItems:"center",justifyContent:"center",fontSize:9,fontWeight:700,color:color,flexShrink:0}}>{init}</div>
<div style={{background:T.elevated,borderRadius:14,padding:"10px 14px",display:"flex",gap:4}}>
{[0,1,2].map(function(i){return <div key={i} style={{width:6,height:6,borderRadius:"50%",background:T.muted,animation:"dotPulse 1s ease-in-out "+(i*0.2)+"s infinite"}} />;}) }
</div>
</div>
)}
</div>
</div>
);
}

// ─── PROVIDER MATCH FLOW ──────────────────────────────────────────────────────

function ProviderMatchFlow(props){
var color=props.color,onClose=props.onClose,onConfirm=props.onConfirm;
var [step,setStep]=useState("quiz");
var [answers,setAnswers]=useState({});
var [qIdx,setQIdx]=useState(0);
var [ranked,setRanked]=useState(null);
var [selProvider,setSelProvider]=useState(null);
var [selSlot,setSelSlot]=useState(null);
var [confirmed,setConfirmed]=useState(false);
var [exiting,setExiting]=useState(false);

function pickOption(qid,oid){
var next=Object.assign({},answers);
next[qid]=oid;
setAnswers(next);
if(qIdx<MATCH_QUESTIONS.length-1){
setTimeout(function(){setQIdx(function(i){return i+1;});},320);
} else {
setTimeout(function(){setRanked(scoreProviders(next));setStep("results");},400);
}
}
function doConfirmVisit(){
setConfirmed(true);
setTimeout(function(){setExiting(true);setTimeout(function(){onConfirm({provName:selProvider.name,slot:selSlot});},400);},2200);
}
function doClose(e){e.stopPropagation();setExiting(true);setTimeout(onClose,300);}

var q=MATCH_QUESTIONS[qIdx];
var progress=(qIdx/MATCH_QUESTIONS.length)*100;
var inner=null;

if(step==="quiz"){
inner=(
<div>
<div style={{height:3,background:T.timeline,borderRadius:2,marginBottom:28,overflow:"hidden"}}>
<div style={{height:"100%",width:progress+"%",background:color,borderRadius:2,transition:"width 0.35s ease"}} />
</div>
<div style={{fontSize:11,fontWeight:600,letterSpacing:"0.08em",textTransform:"uppercase",color:T.placeholder,marginBottom:10}}>Question {qIdx+1} of {MATCH_QUESTIONS.length}</div>
<div style={{fontSize:20,fontWeight:700,color:T.white,lineHeight:1.3,marginBottom:24}}>{q.text}</div>
<div style={{display:"flex",flexDirection:"column",gap:10}}>
{q.options.map(function(opt){
var chosen=answers[q.id]===opt.id;
return (
<button key={opt.id} onClick={function(e){e.stopPropagation();pickOption(q.id,opt.id);}} style={{display:"flex",alignItems:"center",gap:14,padding:"16px 18px",borderRadius:14,border:"1.5px solid "+(chosen?color:T.timeline),background:chosen?color+"18":"transparent",cursor:"pointer",fontFamily:T.font,textAlign:"left"}}>
<span style={{fontSize:22,flexShrink:0}}>{opt.icon}</span>
<span style={{fontSize:15,fontWeight:500,color:T.white,flex:1}}>{opt.label}</span>
{chosen&&<Svg html={ICONS.check(16,color)} />}
</button>
);
})}
</div>
</div>
);
} else if(step==="results"){
inner=(
<div>
<div style={{fontSize:20,fontWeight:700,color:T.white,marginBottom:6}}>Your top matches</div>
<div style={{fontSize:14,color:T.muted,marginBottom:20}}>Ranked by how well they match your preferences.</div>
{ranked.map(function(p,i){
var isSel=selProvider&&selProvider.id===p.id;
return (
<div key={p.id} style={{marginBottom:14,background:T.surface,borderRadius:16,overflow:"hidden",border:"2px solid "+(isSel?p.color:T.timeline)}}>
<div style={{padding:"16px 16px 14px"}}>
<div style={{display:"flex",gap:14,alignItems:"flex-start",marginBottom:12}}>
<div style={{width:52,height:52,borderRadius:14,background:p.color+"33",display:"flex",alignItems:"center",justifyContent:"center",fontSize:16,fontWeight:700,color:p.color,flexShrink:0}}>{p.avatar}</div>
<div style={{flex:1,minWidth:0}}>
<div style={{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap",marginBottom:2}}>
<span style={{fontSize:15,fontWeight:700,color:T.white}}>{p.name}</span>
{i===0&&<span style={{fontSize:10,fontWeight:700,color:p.color,background:p.color+"20",border:"1px solid "+p.color+"40",borderRadius:20,padding:"2px 8px"}}>Best match</span>}
</div>
<div style={{fontSize:13,color:T.muted,marginBottom:4}}>{p.cred} · {p.specialty}</div>
<div style={{display:"flex",alignItems:"center",gap:6}}>
<Svg html={ICONS.star(12)} />
<span style={{fontSize:13,fontWeight:600,color:T.text}}>{p.rating}</span>
<span style={{fontSize:12,color:T.placeholder}}>({p.reviews})</span>
</div>
</div>
</div>
<p style={{fontSize:13,color:T.muted,lineHeight:1.55,marginBottom:10}}>{p.bio}</p>
<div style={{display:"flex",alignItems:"center",gap:6,marginBottom:12}}>
<div style={{width:7,height:7,borderRadius:"50%",background:p.wait==="Today"?T.green:T.coral,flexShrink:0}} />
<span style={{fontSize:13,color:p.wait==="Today"?T.green:T.text,fontWeight:500}}>Next available: {p.wait}</span>
</div>
{!isSel
?<button onClick={function(e){e.stopPropagation();setSelProvider(p);setSelSlot(null);}} style={{width:"100%",padding:11,borderRadius:10,border:"1.5px solid "+p.color,background:"transparent",color:p.color,fontSize:14,fontWeight:600,cursor:"pointer",fontFamily:T.font}}>Select {p.name.split(" ")[0]}</button>
:<div style={{display:"flex",flexDirection:"column",gap:10}}>
<div style={{fontSize:12,color:T.muted,fontWeight:500}}>Choose a time</div>
<div style={{display:"flex",flexWrap:"wrap",gap:8}}>
{p.slots.map(function(slot){
var isSl=selSlot===slot;
return <button key={slot} onClick={function(e){e.stopPropagation();setSelSlot(slot);}} style={{padding:"9px 14px",borderRadius:8,fontSize:13,fontFamily:T.font,cursor:"pointer",background:isSl?p.color:"transparent",color:isSl?T.white:T.text,border:"1.5px solid "+(isSl?p.color:T.timeline)}}>{slot}</button>;
})}
</div>
{selSlot&&(
<button onClick={function(e){e.stopPropagation();setStep("confirm");}} className="cta-in" style={{width:"100%",padding:13,borderRadius:10,border:"none",background:p.color,color:T.white,fontSize:15,fontWeight:600,cursor:"pointer",fontFamily:T.font,marginTop:4}}>
Confirm {selSlot} with {p.name.split(" ")[0]}
</button>
)}
</div>
}
</div>
</div>
);
})}
</div>
);
} else if(step==="confirm"&&selProvider){
var cp=selProvider;
inner=confirmed
?<div style={{display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:"40px 20px",gap:16}}>
<div style={{width:64,height:64,borderRadius:"50%",background:cp.color+"22",display:"flex",alignItems:"center",justifyContent:"center"}}><Svg html={ICONS.check(28,cp.color)} /></div>
<div style={{fontSize:20,fontWeight:700,color:T.white,textAlign:"center"}}>Visit Confirmed</div>
<div style={{fontSize:15,color:T.muted,textAlign:"center",lineHeight:1.6}}>{cp.name}, {cp.cred}<br/>{selSlot}</div>
</div>
:<div style={{display:"flex",flexDirection:"column",gap:14}}>
<div style={{fontSize:18,fontWeight:700,color:T.white,marginBottom:4}}>Review your visit</div>
<div style={{background:T.surface,borderRadius:14,padding:16,border:"1px solid "+cp.color+"44"}}>
<div style={{display:"flex",gap:14,alignItems:"center",marginBottom:14}}>
<div style={{width:50,height:50,borderRadius:12,background:cp.color+"33",display:"flex",alignItems:"center",justifyContent:"center",fontSize:16,fontWeight:700,color:cp.color,flexShrink:0}}>{cp.avatar}</div>
<div>
<div style={{fontSize:16,fontWeight:700,color:T.white}}>{cp.name}</div>
<div style={{fontSize:13,color:T.muted}}>{cp.cred} · {cp.specialty}</div>
</div>
</div>
<div style={{display:"flex",gap:10}}>
<div style={{flex:1,background:T.elevated,borderRadius:10,padding:"12px 14px"}}>
<div style={{fontSize:11,color:T.placeholder,fontWeight:600,textTransform:"uppercase",letterSpacing:"0.06em",marginBottom:4}}>Date & Time</div>
<div style={{fontSize:14,fontWeight:600,color:T.white}}>{selSlot}</div>
</div>
<div style={{flex:1,background:T.elevated,borderRadius:10,padding:"12px 14px"}}>
<div style={{fontSize:11,color:T.placeholder,fontWeight:600,textTransform:"uppercase",letterSpacing:"0.06em",marginBottom:4}}>Visit type</div>
<div style={{fontSize:14,fontWeight:600,color:T.white}}>Video visit</div>
</div>
</div>
</div>
<button onClick={doConfirmVisit} style={{width:"100%",padding:14,borderRadius:14,border:"none",background:cp.color,color:T.white,fontSize:16,fontWeight:700,cursor:"pointer",fontFamily:T.font}}>Confirm Appointment</button>
</div>;
}

return (
<div onClick={function(e){e.stopPropagation();}} style={{position:"absolute",inset:0,zIndex:40,display:"flex",flexDirection:"column",justifyContent:"flex-end",animation:exiting?"browserOut 0.35s ease-in forwards":"browserIn 0.4s cubic-bezier(0.2,0.9,0.3,1) forwards"}}>
<div style={{position:"absolute",inset:0,background:T.overlay}} onClick={doClose} />
<div style={{position:"relative",background:T.bg,borderRadius:"16px 16px 0 0",height:"94%",display:"flex",flexDirection:"column",overflow:"hidden"}}>
<div style={{flexShrink:0,padding:"8px 12px 0"}}>
<div style={{display:"flex",justifyContent:"center",marginBottom:8}}><div style={{width:36,height:4,borderRadius:2,background:T.dragHandle}} /></div>
<div style={{display:"flex",alignItems:"center",gap:8,marginBottom:10}}>
<button onClick={doClose} style={{width:30,height:30,borderRadius:"50%",background:T.closeBg,border:"none",display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer"}}><Svg html={ICONS.close(10,T.white)} /></button>
<div style={{flex:1,height:36,borderRadius:10,background:T.surface,display:"flex",alignItems:"center",padding:"0 12px",gap:6}}><Svg html={ICONS.lock(12,T.muted)} /><span style={{fontSize:13,color:T.muted,flex:1}}>evernorth.com/providers/behavioral-health</span></div>
</div>
</div>
<div style={{flex:1,overflowY:"auto",padding:"0 16px 32px",scrollbarWidth:"none"}}>{inner}</div>
</div>
</div>
);
}

function InAppBrowser(props){
var scheduling=props.scheduling,color=props.color,onClose=props.onClose,onConfirm=props.onConfirm;
if(scheduling.type==="provider-match") return <ProviderMatchFlow color={color} onClose={onClose} onConfirm={onConfirm} />;
var [confirmed,setConfirmed]=useState(false);
var [exiting,setExiting]=useState(false);
function doConf(){setConfirmed(true);setTimeout(function(){setExiting(true);setTimeout(onConfirm,400);},2200);}
function doClose(e){e.stopPropagation();setExiting(true);setTimeout(onClose,300);}
return (
<div onClick={function(e){e.stopPropagation();}} style={{position:"absolute",inset:0,zIndex:40,display:"flex",flexDirection:"column",justifyContent:"flex-end",animation:exiting?"browserOut 0.35s ease-in forwards":"browserIn 0.4s cubic-bezier(0.2,0.9,0.3,1) forwards"}}>
<div style={{position:"absolute",inset:0,background:T.overlay}} />
<div style={{position:"relative",background:T.bg,borderRadius:"16px 16px 0 0",height:"92%",display:"flex",flexDirection:"column",overflow:"hidden"}}>
<div style={{flexShrink:0,padding:"8px 12px 0"}}>
<div style={{display:"flex",justifyContent:"center",marginBottom:8}}><div style={{width:36,height:4,borderRadius:2,background:T.dragHandle}} /></div>
<div style={{display:"flex",alignItems:"center",gap:8,marginBottom:12}}>
<button onClick={doClose} style={{width:30,height:30,borderRadius:"50%",background:T.closeBg,border:"none",display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer"}}><Svg html={ICONS.close(10,T.white)} /></button>
<div style={{flex:1,height:36,borderRadius:10,background:T.surface,display:"flex",alignItems:"center",padding:"0 12px",gap:6}}><Svg html={ICONS.lock(12,T.muted)} /><span style={{fontSize:13,color:T.muted,flex:1}}>{scheduling.url}</span></div>
</div>
</div>
<div style={{flex:1,overflowY:"auto",padding:"0 16px 24px",scrollbarWidth:"none"}}>
{confirmed
?<div style={{display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",minHeight:"100%",gap:16,padding:"40px 20px"}}>
<div style={{width:64,height:64,borderRadius:"50%",background:color+"22",display:"flex",alignItems:"center",justifyContent:"center"}}><Svg html={ICONS.check(28,color)} /></div>
<div style={{fontSize:20,fontWeight:600,color:T.white,textAlign:"center"}}>{scheduling.confirmTitle}</div>
<div style={{fontSize:15,color:T.muted,textAlign:"center",maxWidth:280}}>They're expecting you. Bring your insurance card and a photo ID.</div>
</div>
:<div style={{display:"flex",flexDirection:"column",gap:12,paddingTop:8}}>
<div style={{fontSize:13,color:T.muted,fontWeight:500,marginBottom:4}}>Nearby in-network locations</div>
{scheduling.locations.map(function(loc,i){
return (
<div key={loc.id} style={{background:T.surface,borderRadius:14,padding:16,border:"1px solid "+T.timeline}}>
<div style={{marginBottom:8}}>
<div style={{fontSize:16,fontWeight:600,color:T.white,marginBottom:2}}>{loc.name}</div>
<div style={{display:"flex",alignItems:"center",gap:4,fontSize:13,color:T.muted}}><Svg html={ICONS.mapPin(13,T.muted)} /><span>{loc.address} · {loc.distance}</span></div>
</div>
<div style={{display:"flex",gap:12,marginBottom:12}}><span style={{fontSize:13,color:T.text}}>Wait: {loc.wait}</span><span style={{fontSize:13,color:T.muted}}>{loc.hours}</span></div>
<button onClick={function(){doConf();}} style={{width:"100%",padding:11,borderRadius:10,fontFamily:T.font,background:i===0?color:"transparent",color:i===0?T.white:color,border:i===0?"none":"1.5px solid "+color,fontSize:14,fontWeight:500,cursor:"pointer"}}>{i===0?"Check in now":"Check in"}</button>
</div>
);
})}
</div>
}
</div>
</div>
</div>
);
}

function IOSNotification(props){
var visible=props.visible,title=props.title,body=props.body,onDismiss=props.onDismiss;
var [show,setShow]=useState(false);
var [exiting,setExiting]=useState(false);
useEffect(function(){
if(!visible) return;
var t1=setTimeout(function(){setShow(true);},100);
var t2=setTimeout(function(){setExiting(true);setTimeout(function(){setShow(false);setExiting(false);onDismiss&&onDismiss();},400);},6000);
return function(){clearTimeout(t1);clearTimeout(t2);};
},[visible,onDismiss]);
if(!visible||!show) return null;
return (
<div onClick={function(e){e.stopPropagation();}} style={{position:"absolute",top:8,left:8,right:8,zIndex:50,animation:exiting?"notifOut 0.4s ease-in forwards":"notifIn 0.45s cubic-bezier(0.2,0.9,0.3,1.05) forwards"}}>
<div style={{background:"rgba(45,45,48,0.97)",borderRadius:16,padding:"14px 16px",display:"flex",gap:12,alignItems:"flex-start",boxShadow:"0 8px 32px rgba(0,0,0,0.5)"}}>
<div style={{width:38,height:38,borderRadius:9,flexShrink:0,background:"linear-gradient(135deg,#4A90D9,#357ABD)",display:"flex",alignItems:"center",justifyContent:"center"}}><Svg html={ICONS.notifIcon()} /></div>
<div style={{flex:1,minWidth:0}}>
<div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:3}}><span style={{fontSize:13,fontWeight:600,color:T.white}}>{title}</span><span style={{fontSize:12,color:"rgba(255,255,255,0.4)"}}>now</span></div>
<div style={{fontSize:15,color:"rgba(255,255,255,0.85)",lineHeight:1.35}}>{body}</div>
</div>
</div>
</div>
);
}

function AvsPendingBanner(props){
var plan=props.plan,accentColor=props.accentColor,onOpen=props.onOpen,isAnimating=props.isAnimating;
var [showBanner,setShowBanner]=useState(false);
useEffect(function(){var t=setTimeout(function(){setShowBanner(true);},2200);return function(){clearTimeout(t);};},[]);
return (
<div className={isAnimating?"msg-in":""} style={{display:"flex",flexDirection:"column",gap:10}}>
{!showBanner&&(
<div style={{display:"flex",alignItems:"center",gap:10,padding:"6px 2px"}}>
<CoralSpinner size={18} />
<span style={{fontSize:13,color:T.placeholder}}>Waiting for provider review…</span>
</div>
)}
{showBanner&&(
<>
<div className="msg-in" style={{display:"flex",alignItems:"center",gap:10,padding:"4px 0"}}>
<div style={{flex:1,height:1,background:T.timeline}} />
<span style={{fontSize:11,color:T.placeholder,flexShrink:0,fontWeight:500}}>A few hours later</span>
<div style={{flex:1,height:1,background:T.timeline}} />
</div>
<div className="msg-in" onClick={function(e){e.stopPropagation();onOpen();}} style={{background:"rgba(45,45,48,0.97)",border:"1px solid rgba(255,255,255,0.08)",borderRadius:16,padding:"14px 16px",display:"flex",gap:12,alignItems:"flex-start",cursor:"pointer"}}>
<div style={{width:40,height:40,borderRadius:10,flexShrink:0,background:"linear-gradient(135deg,"+accentColor+","+accentColor+"99)",display:"flex",alignItems:"center",justifyContent:"center"}}><Svg html={ICONS.clipboardCheck(20,T.white)} /></div>
<div style={{flex:1,minWidth:0}}>
<div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:3}}>
<span style={{fontSize:13,fontWeight:600,color:T.white}}>Evernorth Virtual Care</span>
<span style={{fontSize:11,color:"rgba(255,255,255,0.35)"}}>now</span>
</div>
<div style={{fontSize:14,color:"rgba(255,255,255,0.85)",lineHeight:1.4,marginBottom:8}}>{plan.providerName} has reviewed your visit.</div>
<div style={{display:"inline-flex",alignItems:"center",gap:5,background:accentColor+"22",border:"1px solid "+accentColor+"44",borderRadius:20,padding:"4px 10px"}}>
<Svg html={ICONS.doc(12,accentColor)} />
<span style={{fontSize:12,color:accentColor,fontWeight:500}}>Tap to view summary</span>
</div>
</div>
</div>
</>
)}
</div>
);
}

function AfterVisitSummary(props){
var plan=props.plan,accentColor=props.accentColor,onClose=props.onClose;
var [cart,setCart]=useState({});
var [orderPlaced,setOrderPlaced]=useState(false);
var [exiting,setExiting]=useState(false);
function toggleCart(id){setCart(function(c){var n=Object.assign({},c);n[id]=!n[id];return n;});}
function doClose(){setExiting(true);setTimeout(onClose,340);}
var cartItems=(plan.otcRecommendations||[]).filter(function(p){return cart[p.id];});
return (
<div onClick={function(e){e.stopPropagation();}} style={{position:"absolute",inset:0,zIndex:60,display:"flex",flexDirection:"column",justifyContent:"flex-end",animation:exiting?"browserOut 0.34s ease-in forwards":"sheetUp 0.42s cubic-bezier(0.2,0.9,0.3,1) forwards"}}>
<div style={{position:"absolute",inset:0,background:T.overlay}} onClick={doClose} />
<div style={{position:"relative",background:T.bg,borderRadius:"20px 20px 0 0",height:"95%",display:"flex",flexDirection:"column",overflow:"hidden"}}>
<div style={{flexShrink:0,padding:"10px 16px 0"}}>
<div style={{display:"flex",justifyContent:"center",marginBottom:10}}><div style={{width:36,height:4,borderRadius:2,background:T.dragHandle}} /></div>
<div style={{display:"flex",alignItems:"center",marginBottom:14}}>
<button onClick={doClose} style={{width:30,height:30,borderRadius:"50%",background:T.closeBg,border:"none",display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer"}}><Svg html={ICONS.close(10,T.white)} /></button>
<div style={{flex:1,textAlign:"center",marginRight:30}}>
<div style={{fontSize:16,fontWeight:600,color:T.white}}>After Visit Summary</div>
<div style={{fontSize:12,color:T.muted,marginTop:1}}>{plan.visitType} · {plan.date}</div>
</div>
</div>
</div>
<div style={{flex:1,overflowY:"auto",padding:"0 16px 40px",scrollbarWidth:"none"}}>
<div style={{display:"flex",alignItems:"center",gap:12,marginBottom:20,padding:"14px 16px",background:T.surface,borderRadius:14,border:"1px solid "+T.timeline}}>
<div style={{width:44,height:44,borderRadius:"50%",background:accentColor+"22",display:"flex",alignItems:"center",justifyContent:"center",fontSize:15,fontWeight:700,color:accentColor,flexShrink:0}}>{plan.providerInitials||"MD"}</div>
<div style={{flex:1}}><div style={{fontSize:15,fontWeight:600,color:T.white}}>{plan.providerName}</div><div style={{fontSize:13,color:T.muted,marginTop:1}}>{plan.visitType}</div></div>
</div>
{[
{label:"Diagnosis",content:<><div style={{fontSize:16,fontWeight:700,color:T.white,marginBottom:4}}>{plan.diagnosis}</div><div style={{fontSize:13,color:T.muted,lineHeight:1.5}}>{plan.chiefComplaint}</div></>,border:accentColor+"44"},
{label:"Assessment",content:<p style={{fontSize:14,color:T.text,lineHeight:1.65}}>{plan.assessment}</p>},
{label:"Plan",content:<p style={{fontSize:14,color:T.text,lineHeight:1.65}}>{plan.plan}</p>},
].map(function(row){
return (
<div key={row.label} style={{marginBottom:20}}>
<div style={{fontSize:11,fontWeight:600,letterSpacing:"0.08em",textTransform:"uppercase",color:T.placeholder,marginBottom:8}}>{row.label}</div>
<div style={{background:T.surface,borderRadius:14,padding:"14px 16px",border:"1px solid "+(row.border||T.timeline)}}>{row.content}</div>
</div>
);
})}
{plan.medications&&plan.medications.length>0&&(
<div style={{marginBottom:20}}>
<div style={{fontSize:11,fontWeight:600,letterSpacing:"0.08em",textTransform:"uppercase",color:T.placeholder,marginBottom:8}}>Medications</div>
<div style={{background:T.surface,borderRadius:14,overflow:"hidden",border:"1px solid "+T.timeline}}>
{plan.medications.map(function(med,i){
return (
<div key={i} style={{padding:"14px 16px",borderBottom:i<plan.medications.length-1?"1px solid "+T.timeline:"none"}}>
<div style={{fontSize:14,fontWeight:600,color:T.white,marginBottom:3}}>{med.name}</div>
<div style={{fontSize:13,color:T.text,lineHeight:1.4,marginBottom:4}}>{med.sig}</div>
<div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
<span style={{fontSize:12,color:T.placeholder,background:T.elevated,borderRadius:6,padding:"2px 8px"}}>Duration: {med.duration}</span>
{med.note&&<span style={{fontSize:12,color:T.green,background:T.green+"12",borderRadius:6,padding:"2px 8px"}}>{med.note}</span>}
</div>
</div>
);
})}
</div>
</div>
)}
{plan.otcRecommendations&&plan.otcRecommendations.length>0&&(
<div style={{marginBottom:20}}>
<div style={{fontSize:11,fontWeight:600,letterSpacing:"0.08em",textTransform:"uppercase",color:T.placeholder,marginBottom:8}}>Provider-Recommended OTC</div>
<div style={{display:"flex",flexDirection:"column",gap:10}}>
{plan.otcRecommendations.map(function(p){
var inCart=cart[p.id];
return (
<div key={p.id} style={{background:T.surface,borderRadius:14,padding:14,border:"1px solid "+(inCart?accentColor+"55":T.timeline)}}>
<div style={{display:"flex",gap:12,alignItems:"flex-start",marginBottom:8}}>
<div style={{fontSize:24,flexShrink:0}}>{p.img}</div>
<div style={{flex:1}}>
<div style={{fontSize:14,fontWeight:600,color:T.white,marginBottom:1}}>{p.name}</div>
<div style={{fontSize:12,color:T.muted,marginBottom:4}}>{p.sub}</div>
<span style={{fontSize:13,fontWeight:600,color:T.green}}>$0.00 FSA</span>
</div>
<button onClick={function(e){e.stopPropagation();toggleCart(p.id);}} style={{width:32,height:32,borderRadius:"50%",border:"1.5px solid "+(inCart?accentColor:T.timeline),background:inCart?accentColor:"transparent",display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",flexShrink:0}}>
{inCart?<Svg html={ICONS.check(14,T.white)} />:<Svg html={ICONS.plus(14,T.muted)} />}
</button>
</div>
<p style={{fontSize:12,color:T.muted,lineHeight:1.5,paddingTop:8,borderTop:"1px solid "+T.timeline}}>{p.note}</p>
</div>
);
})}
</div>
{cartItems.length>0&&!orderPlaced&&(
<button onClick={function(e){e.stopPropagation();setOrderPlaced(true);}} className="cta-in" style={{width:"100%",marginTop:12,padding:"14px 16px",borderRadius:14,border:"none",background:accentColor,color:T.white,fontSize:15,fontWeight:600,cursor:"pointer",fontFamily:T.font,display:"flex",alignItems:"center",justifyContent:"center",gap:8}}>
<Svg html={ICONS.truck(18,T.white)} />Order {cartItems.length} item{cartItems.length>1?"s":""} · $0.00 FSA
</button>
)}
{orderPlaced&&<div className="msg-in" style={{marginTop:12,padding:"13px 16px",borderRadius:14,background:T.green+"14",border:"1px solid "+T.green+"35",display:"flex",alignItems:"center",gap:10}}><Svg html={ICONS.check(16,T.green)} /><span style={{fontSize:14,color:T.green,fontWeight:500}}>Order placed · Delivery today by 8 PM</span></div>}
</div>
)}
{plan.returnPrecautions&&plan.returnPrecautions.length>0&&(
<div style={{marginBottom:20}}>
<div style={{fontSize:11,fontWeight:600,letterSpacing:"0.08em",textTransform:"uppercase",color:T.placeholder,marginBottom:8}}>Return Precautions</div>
<div style={{background:"rgba(232,130,90,0.07)",borderRadius:14,padding:"14px 16px",border:"1px solid rgba(232,130,90,0.25)"}}>
<div style={{display:"flex",alignItems:"center",gap:8,marginBottom:10}}><Svg html={ICONS.alert(16,T.coral)} /><span style={{fontSize:13,fontWeight:600,color:T.coral}}>Seek care if you experience:</span></div>
{plan.returnPrecautions.map(function(item,i){
return (
<div key={i} style={{display:"flex",alignItems:"flex-start",gap:8,marginBottom:i<plan.returnPrecautions.length-1?7:0}}>
<div style={{width:5,height:5,borderRadius:"50%",background:T.coral,flexShrink:0,marginTop:6}} />
<span style={{fontSize:13,color:T.text,lineHeight:1.5}}>{item}</span>
</div>
);
})}
</div>
</div>
)}
{plan.providerNote&&(
<div style={{marginBottom:20}}>
<div style={{fontSize:11,fontWeight:600,letterSpacing:"0.08em",textTransform:"uppercase",color:T.placeholder,marginBottom:8}}>Note from your provider</div>
<div style={{background:T.surface,borderRadius:14,padding:"14px 16px",border:"1px solid "+accentColor+"30"}}>
<div style={{display:"flex",gap:10,alignItems:"flex-start"}}>
<div style={{width:34,height:34,borderRadius:"50%",background:accentColor+"20",display:"flex",alignItems:"center",justifyContent:"center",fontSize:12,fontWeight:700,color:accentColor,flexShrink:0}}>{plan.providerInitials||"MD"}</div>
<p style={{fontSize:14,color:T.text,lineHeight:1.65,flex:1,fontStyle:"italic"}}>{plan.providerNote}</p>
</div>
</div>
</div>
)}
</div>
</div>
</div>
);
}

function CarePlanSimple(props){
var plan=props.plan,accentColor=props.accentColor,onClose=props.onClose;
var [done,setDone]=useState({});
var [exiting,setExiting]=useState(false);
function toggle(id){setDone(function(d){var n=Object.assign({},d);n[id]=!n[id];return n;});}
function doClose(){setExiting(true);setTimeout(onClose,340);}
var steps=plan.nextSteps||[];
var actionable=steps.filter(function(s){return s.cta&&!s.isInfo;});
var completed=actionable.filter(function(s){return done[s.id];}).length;
var pct=actionable.length>0?Math.round((completed/actionable.length)*100):0;
return (
<div onClick={function(e){e.stopPropagation();}} style={{position:"absolute",inset:0,zIndex:60,display:"flex",flexDirection:"column",justifyContent:"flex-end",animation:exiting?"browserOut 0.34s ease-in forwards":"sheetUp 0.42s cubic-bezier(0.2,0.9,0.3,1) forwards"}}>
<div style={{position:"absolute",inset:0,background:T.overlay}} onClick={doClose} />
<div style={{position:"relative",background:T.bg,borderRadius:"20px 20px 0 0",height:"94%",display:"flex",flexDirection:"column",overflow:"hidden"}}>
<div style={{flexShrink:0,padding:"10px 16px 0"}}>
<div style={{display:"flex",justifyContent:"center",marginBottom:10}}><div style={{width:36,height:4,borderRadius:2,background:T.dragHandle}} /></div>
<div style={{display:"flex",alignItems:"center",marginBottom:16}}>
<button onClick={doClose} style={{width:30,height:30,borderRadius:"50%",background:T.closeBg,border:"none",display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer"}}><Svg html={ICONS.close(10,T.white)} /></button>
<div style={{flex:1,textAlign:"center",marginRight:30}}>
<div style={{fontSize:16,fontWeight:600,color:T.white}}>Care Plan</div>
<div style={{fontSize:12,color:T.muted,marginTop:1}}>{plan.visitType} · {plan.date}</div>
</div>
</div>
</div>
<div style={{flex:1,overflowY:"auto",padding:"0 16px 40px",scrollbarWidth:"none"}}>
<div style={{background:T.surface,borderRadius:14,padding:16,marginBottom:16,border:"1px solid "+T.timeline,display:"flex",gap:12,alignItems:"center"}}>
<div style={{width:44,height:44,borderRadius:12,background:accentColor+"18",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}><Svg html={ICONS.clipboardCheck(20,accentColor)} /></div>
<div style={{flex:1}}><div style={{fontSize:15,fontWeight:600,color:T.white}}>{plan.diagnosis}</div><div style={{fontSize:13,color:T.muted,marginTop:2}}>{plan.providerName}</div></div>
</div>
{plan.summary&&<p style={{fontSize:15,color:T.text,lineHeight:1.6,marginBottom:20}}>{plan.summary}</p>}
{actionable.length>0&&(
<div style={{marginBottom:20,background:T.surface,borderRadius:14,padding:"14px 16px",border:"1px solid "+T.timeline}}>
<div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:10}}>
<span style={{fontSize:13,fontWeight:600,color:T.white}}>Progress</span>
<span style={{fontSize:13,color:pct===100?T.green:T.muted}}>{pct===100?"All done ✓":completed+"/"+actionable.length+" steps"}</span>
</div>
<div style={{height:6,borderRadius:3,background:T.elevated,overflow:"hidden"}}>
<div style={{height:"100%",width:pct+"%",borderRadius:3,background:pct===100?T.green:accentColor,transition:"width 0.5s ease"}} />
</div>
</div>
)}
<div style={{display:"flex",flexDirection:"column",gap:10}}>
{steps.map(function(step){
var isDone=done[step.id];
var iconFn=ICONS[step.icon];
var icon=iconFn?iconFn(16,step.color):ICONS.clipboardCheck(16,step.color);
return (
<div key={step.id} style={{background:T.surface,borderRadius:14,padding:14,border:"1px solid "+(isDone?step.color+"44":T.timeline),opacity:isDone?0.7:1}}>
<div style={{display:"flex",gap:12,alignItems:"flex-start"}}>
<div style={{width:36,height:36,borderRadius:9,background:step.color+"15",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
{isDone?<Svg html={ICONS.check(16,step.color)} />:<Svg html={icon} />}
</div>
<div style={{flex:1}}>
<div style={{fontSize:14,fontWeight:600,color:isDone?T.muted:T.white,textDecoration:isDone?"line-through":"none",marginBottom:4}}>{step.title}</div>
<p style={{fontSize:13,color:T.muted,lineHeight:1.5,marginBottom:step.cta&&!step.isInfo?10:0}}>{step.detail}</p>
{step.cta&&!step.isInfo&&(
<button onClick={function(e){e.stopPropagation();toggle(step.id);}} style={{padding:"8px 14px",borderRadius:8,border:"none",fontFamily:T.font,background:isDone?T.elevated:step.color,color:isDone?T.muted:T.white,fontSize:13,fontWeight:600,cursor:"pointer",display:"flex",alignItems:"center",gap:5}}>
{isDone?<><Svg html={ICONS.check(12,T.muted)} />{step.ctaDone}</>:step.cta}
</button>
)}
</div>
</div>
</div>
);
})}
</div>
</div>
</div>
</div>
);
}

function WhatToExpectCard(props){
var plan=props.plan,accentColor=props.accentColor,isAnimating=props.isAnimating;
if(!plan.whatToExpect) return null;
return (
<div className={isAnimating?"msg-in":""}>
<div style={{background:T.surface,borderRadius:16,overflow:"hidden",border:"1px solid "+accentColor+"33"}}>
<div style={{padding:"14px 16px 10px",borderBottom:"1px solid "+T.timeline,display:"flex",alignItems:"center",gap:10}}>
<div style={{width:34,height:34,borderRadius:9,background:accentColor+"18",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}><Svg html={ICONS.video(16,accentColor)} /></div>
<div>
<div style={{fontSize:14,fontWeight:700,color:T.white}}>What to expect in your first visit</div>
<div style={{fontSize:12,color:T.muted,marginTop:1}}>{plan.providerName}</div>
</div>
</div>
<div style={{padding:"12px 16px 16px",display:"flex",flexDirection:"column",gap:12}}>
{plan.whatToExpect.map(function(item,i){
return (
<div key={i} style={{display:"flex",gap:12,alignItems:"flex-start"}}>
<span style={{fontSize:20,flexShrink:0,lineHeight:1.3}}>{item.icon}</span>
<div style={{flex:1}}>
<div style={{fontSize:13,fontWeight:600,color:T.white,marginBottom:2}}>{item.title}</div>
<div style={{fontSize:13,color:T.muted,lineHeight:1.5}}>{item.detail}</div>
</div>
</div>
);
})}
</div>
</div>
</div>
);
}

function LiveChatOffer(props){
var accentColor=props.accentColor,providerInitials=props.providerInitials,providerName=props.providerName;
var [launched,setLaunched]=useState(false);
return (
<div style={{display:"flex",flexDirection:"column",gap:10}}>
{!launched
?<div className="msg-in" style={{background:"linear-gradient(135deg,"+accentColor+"18,"+accentColor+"08)",border:"1px solid "+accentColor+"44",borderRadius:16,padding:16,display:"flex",alignItems:"center",gap:14}}>
<div style={{width:44,height:44,borderRadius:12,background:accentColor+"22",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
<div style={{width:10,height:10,borderRadius:"50%",background:T.green,animation:"promptPulse 2s ease-in-out infinite"}} />
</div>
<div style={{flex:1,minWidth:0}}>
<div style={{fontSize:14,fontWeight:700,color:T.white,marginBottom:3}}>Dr. Patel is available now</div>
<div style={{fontSize:13,color:T.muted,lineHeight:1.4,marginBottom:12}}>Want to chat live so we can get this sorted out together?</div>
<button onClick={function(e){e.stopPropagation();setLaunched(true);}} style={{padding:"10px 18px",borderRadius:22,border:"none",background:accentColor,color:T.white,fontSize:14,fontWeight:600,cursor:"pointer",fontFamily:T.font,display:"flex",alignItems:"center",gap:8}}>
<Svg html={ICONS.video(15,T.white)} />Start live chat
</button>
</div>
</div>
:<div className="msg-in" style={{display:"flex",flexDirection:"column",gap:8}}>
<div style={{display:"flex",alignItems:"center",gap:8,padding:"4px 2px"}}>
<div style={{flex:1,height:1,background:T.timeline}} />
<span style={{fontSize:11,color:T.placeholder,flexShrink:0,fontWeight:500}}>Live chat started</span>
<div style={{flex:1,height:1,background:T.timeline}} />
</div>
<LiveChatWidget color={accentColor} messages={FOLLOWUP_CHAT_MESSAGES} providerName={providerName} providerInitials={providerInitials} visitLabel="Live · UTI Follow-Up" />
</div>
}
</div>
);
}

function ProviderCheckIn(props){
var plan=props.plan,accentColor=props.accentColor,isAnimating=props.isAnimating;
var fu=plan.followUpMessage;
var [replied,setReplied]=useState(null);
var [revealed,setRevealed]=useState(false);
var [providerTyping,setProviderTyping]=useState(false);
var [providerReply,setProviderReply]=useState(null);
var scrollRef=useRef(null);
if(!fu) return null;
var STILL="Got it — thanks for letting me know. Make sure you're finishing every dose and drinking plenty of water.\n\nIf you're not meaningfully better in the next 24 hours, or if you develop fever or back pain, don't wait — that would need same-day attention.";
function handleReply(opt){
setReplied(opt);
if(opt==="Still having some symptoms"){
setTimeout(function(){setProviderTyping(true);},800);
setTimeout(function(){
setProviderTyping(false);setProviderReply(STILL);
setTimeout(function(){if(scrollRef.current) scrollRef.current.scrollIntoView({behavior:"smooth",block:"end"});},100);
},3200);
}
}
return (
<div className={isAnimating?"msg-in":""} style={{display:"flex",flexDirection:"column",gap:10}}>
<div style={{display:"flex",alignItems:"center",gap:10,padding:"4px 0"}}>
<div style={{flex:1,height:1,background:T.timeline}} />
<span style={{fontSize:11,color:T.placeholder,flexShrink:0,fontWeight:500}}>{fu.daysLater} days later</span>
<div style={{flex:1,height:1,background:T.timeline}} />
</div>
{!revealed
?<div onClick={function(e){e.stopPropagation();setRevealed(true);}} style={{background:"rgba(45,45,48,0.97)",border:"1px solid rgba(255,255,255,0.08)",borderRadius:16,padding:"14px 16px",display:"flex",gap:12,alignItems:"flex-start",cursor:"pointer"}}>
<div style={{width:40,height:40,borderRadius:10,flexShrink:0,background:"linear-gradient(135deg,"+accentColor+","+accentColor+"99)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:15,fontWeight:700,color:T.white}}>{fu.initials||"MD"}</div>
<div style={{flex:1,minWidth:0}}>
<div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:3}}>
<span style={{fontSize:13,fontWeight:600,color:T.white}}>Message from {fu.from.split(" ").slice(0,2).join(" ")}</span>
<span style={{fontSize:11,color:"rgba(255,255,255,0.35)"}}>now</span>
</div>
<div style={{fontSize:14,color:"rgba(255,255,255,0.75)",lineHeight:1.4}}>{fu.text.split("\n\n")[0]}</div>
</div>
</div>
:<>
<div className="msg-in" style={{display:"flex",alignItems:"center",gap:10}}>
<div style={{width:32,height:32,borderRadius:"50%",background:accentColor+"22",display:"flex",alignItems:"center",justifyContent:"center",fontSize:12,fontWeight:700,color:accentColor,flexShrink:0}}>{fu.initials||"MD"}</div>
<div><div style={{fontSize:13,fontWeight:600,color:T.white}}>{fu.from}</div><div style={{fontSize:11,color:T.muted}}>Follow-up</div></div>
</div>
<div className="msg-in" style={{background:T.surface,borderRadius:"4px 18px 18px 18px",padding:"14px 16px",border:"1px solid "+T.timeline}}>
{fu.text.split("\n\n").map(function(p,i,arr){return <p key={i} style={{fontSize:15,color:T.text,lineHeight:1.6,marginBottom:i<arr.length-1?12:0}}>{p}</p>;})}
</div>
{!replied&&(
<div className="msg-in" style={{display:"flex",flexDirection:"column",gap:8,paddingLeft:4}}>
{["Feeling much better, thank you!","Still having some symptoms","I have a question"].map(function(opt){
return <button key={opt} onClick={function(e){e.stopPropagation();handleReply(opt);}} style={{padding:"11px 16px",borderRadius:22,border:"1px solid "+accentColor+"44",background:"transparent",color:T.text,fontSize:14,fontFamily:T.font,cursor:"pointer",textAlign:"left"}}>{opt}</button>;
})}
</div>
)}
{replied&&<div className="msg-in" style={{display:"flex",justifyContent:"flex-end"}}><div style={{background:T.elevated,borderRadius:T.radius,padding:"11px 16px",fontSize:15,color:T.white,maxWidth:"80%"}}>{replied}</div></div>}
{providerTyping&&(
<div className="msg-in" style={{display:"flex",alignItems:"center",gap:8}}>
<div style={{width:28,height:28,borderRadius:"50%",background:accentColor+"22",display:"flex",alignItems:"center",justifyContent:"center",fontSize:10,fontWeight:700,color:accentColor,flexShrink:0}}>{fu.initials||"MD"}</div>
<div style={{background:T.surface,borderRadius:14,padding:"10px 14px",display:"flex",gap:4,border:"1px solid "+T.timeline}}>
{[0,1,2].map(function(i){return <div key={i} style={{width:6,height:6,borderRadius:"50%",background:T.muted,animation:"dotPulse 1s ease-in-out "+(i*0.2)+"s infinite"}} />;}) }
</div>
</div>
)}
{providerReply&&(
<div ref={scrollRef} style={{display:"flex",flexDirection:"column",gap:8}}>
<div className="msg-in" style={{background:T.surface,borderRadius:"4px 18px 18px 18px",padding:"14px 16px",border:"1px solid "+accentColor+"33"}}>
{providerReply.split("\n\n").map(function(p,i,arr){return <p key={i} style={{fontSize:15,color:T.text,lineHeight:1.6,marginBottom:i<arr.length-1?12:0}}>{p}</p>;})}
</div>
<LiveChatOffer accentColor={accentColor} providerInitials={fu.initials} providerName={fu.from} />
</div>
)}
</>
}
</div>
);
}

// ─── PAYMENT SCENARIO ─────────────────────────────────────────────────────────

var PLANS=[
{id:"basic",name:"Pay per visit",priceLabel:"$0–$30",period:"/visit",color:T.muted,description:"Use your insurance, pay only when you need care",features:["AI clinical triage included","Virtual visits: typically $0 copay","Async visits: $0 with most plans","FSA/HSA OTC ordering"],isCurrent:true},
{id:"plus",name:"CarePass Plus",priceLabel:"$19",period:"/mo",color:T.green,description:"Unlimited virtual care, no per-visit costs",features:["Everything in Pay per visit","Unlimited async visits — always $0","Unlimited live chat — always $0","Priority provider matching","Same-day prescription delivery"],badge:"Most popular"},
{id:"family",name:"CarePass Family",priceLabel:"$39",period:"/mo",color:T.purple,description:"The whole family covered, one flat rate",features:["Everything in CarePass Plus","Up to 5 family members","Shared FSA/HSA wallet","Family health dashboard"],badge:"Best value"},
];

function PaymentScenarioView(props){
var onBack=props.onBack;
var [sel,setSel]=useState(null);
var [confirmed,setConfirmed]=useState(null);
return (
<div style={{width:"100%",maxWidth:430,height:"100dvh",background:T.bg,display:"flex",flexDirection:"column",fontFamily:T.font,overflow:"hidden"}}>
<div style={{height:54,display:"flex",alignItems:"center",padding:"0 16px",flexShrink:0}}>
<button onClick={onBack} style={{background:"none",border:"none",cursor:"pointer",padding:4}}><Svg html={ICONS.hamburger()} /></button>
<div style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center"}}><span style={{fontSize:T.headerSize,fontWeight:500,color:T.white}}>Payment & Plans</span></div>
<div style={{width:32}} />
</div>
<div style={{flex:1,overflowY:"auto",padding:"8px 16px 32px",scrollbarWidth:"none"}}>
<div style={{marginBottom:28}}>
<div style={{fontSize:11,fontWeight:600,letterSpacing:"0.08em",textTransform:"uppercase",color:T.placeholder,marginBottom:12}}>With insurance</div>
<div style={{background:T.surface,borderRadius:14,overflow:"hidden",border:"1px solid "+T.timeline}}>
{[
{label:"AI triage & self-guided care",cost:"Always free",color:T.green},
{label:"Async provider visits",cost:"$0 copay",color:T.green,sub:"With most major plans"},
{label:"Live chat with a doctor",cost:"$0 copay",color:T.green,sub:"With most major plans"},
{label:"Video visits",cost:"$0 copay",color:T.green,sub:"With most major plans"},
{label:"In-person urgent care",cost:"$30–$75",color:T.coral,sub:"Varies by plan"},
].map(function(row,i,arr){
return (
<div key={i} style={{display:"flex",alignItems:"center",padding:"13px 16px",borderBottom:i<arr.length-1?"1px solid "+T.timeline:"none"}}>
<div style={{flex:1}}><div style={{fontSize:14,color:T.text}}>{row.label}</div>{row.sub&&<div style={{fontSize:12,color:T.placeholder,marginTop:2}}>{row.sub}</div>}</div>
<span style={{fontSize:14,fontWeight:600,color:row.color}}>{row.cost}</span>
</div>
);
})}
</div>
</div>
<div>
<div style={{fontSize:11,fontWeight:600,letterSpacing:"0.08em",textTransform:"uppercase",color:T.placeholder,marginBottom:12}}>Subscription plans</div>
<div style={{display:"flex",flexDirection:"column",gap:12}}>
{PLANS.map(function(plan){
var isSel=sel&&sel.id===plan.id;
var isConf=confirmed&&confirmed.id===plan.id;
return (
<div key={plan.id} onClick={function(){if(!plan.isCurrent) setSel(isSel?null:plan);}} style={{background:T.surface,borderRadius:16,padding:18,border:"2px solid "+(isConf?plan.color:isSel?plan.color:T.timeline),cursor:plan.isCurrent?"default":"pointer",position:"relative",overflow:"hidden"}}>
{plan.badge&&!isConf&&<div style={{position:"absolute",top:0,right:0,background:plan.color,borderRadius:"0 14px 0 10px",padding:"4px 12px",fontSize:11,fontWeight:600,color:T.white}}>{plan.badge}</div>}
<div style={{display:"flex",alignItems:"flex-start",justifyContent:"space-between",marginBottom:10}}>
<div><div style={{fontSize:16,fontWeight:700,color:isConf?plan.color:T.white}}>{plan.name}</div><div style={{fontSize:13,color:T.muted,marginTop:2}}>{plan.description}</div></div>
<div style={{textAlign:"right",flexShrink:0,marginLeft:12}}><div style={{fontSize:20,fontWeight:700,color:plan.isCurrent?T.muted:plan.color}}>{plan.priceLabel}</div><div style={{fontSize:12,color:T.muted}}>{plan.period}</div></div>
</div>
<div style={{display:"flex",flexDirection:"column",gap:5}}>
{plan.features.map(function(f,i){
return (
<div key={i} style={{display:"flex",alignItems:"center",gap:8}}>
<div style={{width:16,height:16,borderRadius:"50%",background:plan.isCurrent?T.muted+"22":plan.color+"22",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}><Svg html={ICONS.check(10,plan.isCurrent?T.muted:plan.color)} /></div>
<span style={{fontSize:13,color:plan.isCurrent?T.muted:T.text}}>{f}</span>
</div>
);
})}
</div>
{isSel&&!plan.isCurrent&&<button onClick={function(e){e.stopPropagation();setConfirmed(plan);setSel(null);}} className="cta-in" style={{width:"100%",marginTop:14,padding:12,borderRadius:10,border:"none",background:plan.color,color:T.white,fontSize:14,fontWeight:600,cursor:"pointer",fontFamily:T.font}}>Start 30-day free trial</button>}
{isConf&&<div style={{marginTop:12,padding:"10px 14px",borderRadius:10,background:plan.color+"15",border:"1px solid "+plan.color+"33",fontSize:13,color:plan.color,fontWeight:500,textAlign:"center"}}>Free trial active</div>}
</div>
);
})}
</div>
</div>
</div>
</div>
);
}

// ─── CONVERSATION VIEW ────────────────────────────────────────────────────────

function ConversationView(props){
var scenario=props.scenario,onBack=props.onBack;
var [vc,setVc]=useState(0);
var [extras,setExtras]=useState([]);
var [typing,setTyping]=useState(false);
var [animId,setAnimId]=useState(null);
var [thinking,setThinking]=useState(false);
var [showScroll,setShowScroll]=useState(false);
var [notif,setNotif]=useState(null);
var [browserOpen,setBrowserOpen]=useState(false);
var [orderOpen,setOrderOpen]=useState(false);
var [orderCart,setOrderCart]=useState(null);
var [orderTotal,setOrderTotal]=useState(0);
var [showPrompt,setShowPrompt]=useState(true);
var [carePlanOpen,setCarePlanOpen]=useState(false);
var [insuranceChoices,setInsuranceChoices]=useState({});
var scrollRef=useRef(null);
var doneRef=useRef(false);
var busyRef=useRef(false);

var msgs=scenario.messages||[];
var all=msgs.slice(0,vc).concat(extras);
var carePlan=scenario.carePlan;
var accentColor=scenario.color||T.coral;

var stb=useCallback(function(){
if(scrollRef.current) requestAnimationFrame(function(){scrollRef.current.scrollTo({top:scrollRef.current.scrollHeight,behavior:"smooth"});});
},[]);

useEffect(function(){stb();},[vc,typing,thinking,extras]);
useEffect(function(){
if(thinking){var iv=setInterval(stb,400);return function(){clearInterval(iv);};}
},[thinking,stb]);
useEffect(function(){
var el=scrollRef.current; if(!el) return;
function chk(){setShowScroll(el.scrollHeight-el.scrollTop-el.clientHeight>80);}
el.addEventListener("scroll",chk);
return function(){el.removeEventListener("scroll",chk);};
},[]);

var showClaude=useCallback(function(i){
var msg=msgs[i];
if(!msg){busyRef.current=false;return;}
var nonClaude=["product-cards","live-chat-launch","insurance-result","avs-pending","provider-checkin-inline","emergency-cta"];
if(nonClaude.indexOf(msg.type)>=0){
setAnimId(msg.id);setVc(i+1);
setTimeout(function(){setAnimId(null);busyRef.current=false;},400);
return;
}
if(msg.type!=="claude"){busyRef.current=false;return;}
setTyping(true);stb();
setTimeout(function(){
setTyping(false);setAnimId(msg.id);setVc(i+1);
if(msg.notification) setTimeout(function(){setNotif({title:"Evernorth Virtual Care",body:"Your visit has been submitted."});},1800);
setTimeout(function(){setAnimId(null);busyRef.current=false;},400);
},1200+Math.random()*600);
},[msgs,stb]);

var onThinkDone=useCallback(function(ti){
setThinking(false);busyRef.current=true;
setTimeout(function(){showClaude(ti+1);},300);
},[showClaude]);

function handleLink(url){
if(url.indexOf("behavioral-health")>=0||url.indexOf("urgent-care")>=0){
if(scenario.scheduling) setBrowserOpen(true);
}
}

function handleSchedConf(data){
setBrowserOpen(false);
var provName=data&&data.provName?data.provName:"your provider";
var slot=data&&data.slot?data.slot:"your selected time";
setTyping(true);stb();
setTimeout(function(){
setTyping(false);
setExtras(function(e){return e.concat([{id:9000,type:"claude-confirm",text:"Your video visit with "+provName+" is confirmed for "+slot+"."}]);});
setTimeout(function(){setNotif({title:"Evernorth Virtual Care",body:"Visit confirmed with "+provName+" — "+slot});},800);
if(carePlan){
setTimeout(function(){
setExtras(function(e){
if(e.some(function(x){return x.id===9001;})) return e;
return e.concat([{id:9001,type:"avs-pending-extra",isAnimating:true}]);
});
},3200);
}
},1500);
}

function handleUrgentConf(){
setBrowserOpen(false);
setTyping(true);stb();
setTimeout(function(){
setTyping(false);
setExtras(function(e){return e.concat([{id:9000,type:"claude-confirm",text:"You're checked in at GoHealth Urgent Care. They're expecting you — about 10 minutes."}]);});
setTimeout(function(){setNotif({title:"Check-In Confirmed",body:"GoHealth Urgent Care — 1847 Market St. Est. wait: ~10 min"});},800);
if(carePlan){
setTimeout(function(){
setExtras(function(e){
if(e.some(function(x){return x.id===9002;})) return e;
return e.concat([{id:9002,type:"avs-pending-extra",isAnimating:true}]);
});
},3200);
}
},1500);
}

function handleBrowserConf(data){
if(scenario.scheduling&&scenario.scheduling.type==="location") handleUrgentConf();
else handleSchedConf(data);
}

var advance=useCallback(function(){
if(doneRef.current||busyRef.current||thinking||browserOpen||orderOpen||carePlanOpen) return;
if(vc>=msgs.length){doneRef.current=true;return;}
busyRef.current=true;
setShowPrompt(false);
var next=msgs[vc];
if(next.type==="user-insurance"){
setAnimId(next.id);setVc(function(v){return v+1;});
setTimeout(function(){setAnimId(null);},400);
return;
}
if(next.type==="thinking"){
setThinking(true);setAnimId(next.id);setVc(function(v){return v+1;});
setTimeout(function(){setAnimId(null);},400);
return;
}
var claudeTypes=["claude","product-cards","live-chat-launch","insurance-result","avs-pending","emergency-cta"];
if(claudeTypes.indexOf(next.type)>=0){showClaude(vc);return;}
setAnimId(next.id);setVc(function(v){return v+1;});
setTimeout(function(){setAnimId(null);busyRef.current=false;},400);
},[vc,msgs,thinking,browserOpen,orderOpen,carePlanOpen,showClaude]);

function renderMessage(msg){
var anim=animId===msg.id;
var ti=msgs.indexOf(msg);

if(msg.type==="user"){
  return (
    <div key={msg.id} className={anim?"msg-in":""} style={{display:"flex",justifyContent:"flex-end"}}>
      <div style={{maxWidth:"80%",background:T.elevated,borderRadius:T.radius,padding:"12px 16px",color:T.white,fontSize:T.body,lineHeight:T.lineHeight}}>{msg.text}</div>
    </div>
  );
}
if(msg.type==="user-insurance"){
  var choice=insuranceChoices[msg.id];
  if(choice) return <InsuranceCardMessage key={msg.id} source={choice} />;
  return (
    <div key={msg.id} className={anim?"msg-in":""} onClick={function(e){e.stopPropagation();}}>
      <InsuranceUploadPrompt onSelect={function(src){
        setInsuranceChoices(function(c){var n=Object.assign({},c);n[msg.id]=src;return n;});
        setTimeout(function(){busyRef.current=false;advance();},300);
      }} />
    </div>
  );
}
if(msg.type==="thinking"){
  return (
    <div key={msg.id} className={anim?"msg-in":""}>
      <ThinkingSequence message={msg} onComplete={function(){onThinkDone(ti);}} />
    </div>
  );
}
if(msg.type==="insurance-result"){
  return <InsuranceResultCard key={msg.id} plan={msg.plan} copay={msg.copay} note={msg.note} isAnimating={anim} />;
}
if(msg.type==="live-chat-launch"){
  return (
    <div key={msg.id} className={anim?"msg-in":""}>
      <LiveChatWidget color={scenario.color} messages={LIVE_CHAT_MESSAGES} providerName="Dr. James Martinez, MD" providerInitials="JM" visitLabel="Live · Internal Medicine" />
    </div>
  );
}
if(msg.type==="product-cards"){
  return (
    <div key={msg.id} className={anim?"msg-in":""} onClick={function(e){e.stopPropagation();}}>
      <ProductCards onOrder={function(c,t){setOrderCart(c);setOrderTotal(t);setOrderOpen(true);}} />
    </div>
  );
}
if(msg.type==="avs-pending"||msg.type==="avs-pending-extra"){
  if(!carePlan) return null;
  return (
    <div key={msg.id} className={anim||msg.isAnimating?"msg-in":""} onClick={function(e){e.stopPropagation();}}>
      <AvsPendingBanner plan={carePlan} accentColor={accentColor} onOpen={function(){
        setCarePlanOpen(true);
        if(carePlan.followUpMessage){
          setTimeout(function(){
            setExtras(function(e){
              if(e.some(function(x){return x.id===8888;})) return e;
              return e.concat([{id:8888,type:"provider-checkin-inline",isAnimating:true}]);
            });
          },600);
        }
      }} isAnimating={anim||msg.isAnimating} />
    </div>
  );
}
if(msg.type==="what-to-expect"){
  if(!carePlan) return null;
  return (
    <div key={msg.id}>
      <WhatToExpectCard plan={carePlan} accentColor={accentColor} isAnimating={msg.isAnimating} />
    </div>
  );
}
if(msg.type==="provider-checkin-inline"){
  if(!carePlan||!carePlan.followUpMessage) return null;
  return (
    <div key={msg.id} onClick={function(e){e.stopPropagation();}}>
      <ProviderCheckIn plan={carePlan} accentColor={accentColor} isAnimating={msg.isAnimating} />
    </div>
  );
}
if(msg.type==="emergency-cta"){
  return (
    <div key={msg.id} className={anim?"msg-in":""} onClick={function(e){e.stopPropagation();}}>
      <EmergencyCTA isAnimating={anim} />
    </div>
  );
}
if(msg.type==="claude"||msg.type==="claude-confirm"){
  var isEsc=!!msg.isEmergencyEscalation;
  return (
    <div key={msg.id} className={anim||msg.type==="claude-confirm"?"msg-in":""}>
      {isEsc&&(
        <div style={{display:"flex",alignItems:"center",gap:6,marginBottom:8}}>
          <div style={{width:8,height:8,borderRadius:"50%",background:T.emergency,animation:"promptPulse 1s ease-in-out infinite"}} />
          <span style={{fontSize:12,fontWeight:600,color:T.emergency,letterSpacing:"0.04em",textTransform:"uppercase"}}>Clinical escalation</span>
        </div>
      )}
      <div style={{color:T.text,fontSize:T.body,lineHeight:T.lineHeight}}>
        {msg.text.split("\n\n").map(function(p,i,arr){
          return (
            <p key={i} style={{marginBottom:i<arr.length-1?T.paraGap:0}}>
              <RichParagraph text={p} onLinkClick={handleLink} />
            </p>
          );
        })}
      </div>
      {!isEsc&&<ResponseIcons />}
    </div>
  );
}
return null;
}

var streaming=typing||thinking;
return (
<div style={{width:"100%",maxWidth:430,height:"100dvh",background:T.bg,display:"flex",flexDirection:"column",position:"relative",overflow:"hidden",fontFamily:T.font}} onClick={advance}>
{notif&&<IOSNotification visible={true} title={notif.title} body={notif.body} onDismiss={function(){setNotif(null);}} />}
{browserOpen&&scenario.scheduling&&<InAppBrowser scheduling={scenario.scheduling} color={scenario.color} onClose={function(){setBrowserOpen(false);}} onConfirm={handleBrowserConf} />}
{orderOpen&&orderCart&&<OrderConfirmSheet cart={orderCart} total={orderTotal} onClose={function(){setOrderOpen(false);}} onConfirm={function(){setOrderOpen(false);setTimeout(function(){setNotif({title:"Order Confirmed",body:"Estimated delivery by 8 PM today."});},600);setTimeout(function(){setExtras([{id:9001,type:"claude-confirm",text:"Your order is on its way — estimated delivery by 8 PM today."}]);},1200);}} />}
{carePlanOpen&&carePlan&&(
carePlan.assessment
?<AfterVisitSummary plan={carePlan} accentColor={accentColor} onClose={function(){setCarePlanOpen(false);}} />
:<CarePlanSimple plan={carePlan} accentColor={accentColor} onClose={function(){setCarePlanOpen(false);}} />
)}
<div style={{height:54,display:"flex",alignItems:"center",padding:"0 16px",flexShrink:0,zIndex:5}}>
<button onClick={function(e){e.stopPropagation();onBack();}} style={{background:"none",border:"none",cursor:"pointer",padding:4}}><Svg html={ICONS.hamburger()} /></button>
<div style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center"}}>
<div style={{display:"flex",alignItems:"center",gap:4}}><span style={{fontSize:T.headerSize,fontWeight:500,color:T.white}}>Opus 4.6</span><Svg html={ICONS.chevDown(12,T.muted)} /></div>
<span style={{fontSize:T.subtitle,color:T.muted}}>Extended</span>
</div>
<div style={{width:32,height:32,borderRadius:"50%",background:streaming?"transparent":T.coral,border:streaming?"1.5px solid "+T.muted:"none",display:"flex",alignItems:"center",justifyContent:"center"}}><Svg html={ICONS.plus(16,streaming?T.muted:T.white)} /></div>
</div>
<div ref={scrollRef} style={{flex:1,overflowY:"auto",padding:"8px "+T.pad+"px 16px",display:"flex",flexDirection:"column",gap:T.msgGap,scrollbarWidth:"none"}}>
{all.map(renderMessage)}
{typing&&<div style={{paddingTop:4}}><CoralSpinner size={24} /></div>}
</div>
{showScroll&&<div onClick={function(e){e.stopPropagation();stb();}} style={{position:"absolute",bottom:76,left:"50%",transform:"translateX(-50%)",width:36,height:36,borderRadius:"50%",background:T.elevated,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",zIndex:5}}><Svg html={ICONS.arrowDown()} /></div>}
<div style={{flexShrink:0,padding:"8px 12px 12px",zIndex:5}}>
<div style={{height:48,borderRadius:24,background:T.surface,display:"flex",alignItems:"center",padding:"0 6px",gap:8}}>
<div style={{width:32,height:32,borderRadius:"50%",border:"1.5px solid "+T.timeline,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}><Svg html={ICONS.plus(14,T.muted)} /></div>
<span style={{flex:1,fontSize:15,color:T.placeholder}}>Reply to Claude</span>
<div style={{width:32,height:32,borderRadius:"50%",background:T.elevated,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}><Svg html={ICONS.mic(16,T.muted)} /></div>
</div>
</div>
{showPrompt&&vc===0&&<div style={{position:"absolute",inset:0,display:"flex",alignItems:"center",justifyContent:"center",background:T.overlay,zIndex:30}}><div style={{color:"rgba(255,255,255,0.7)",fontSize:16,fontWeight:500,animation:"promptPulse 2s ease-in-out infinite"}}>Tap to begin</div></div>}
</div>
);
}

// ─── SELECTOR ─────────────────────────────────────────────────────────────────

function ScenarioSelector(props){
var onSelect=props.onSelect;
var [hov,setHov]=useState(null);
return (
<div style={{width:"100%",maxWidth:430,padding:"0 24px",display:"flex",flexDirection:"column",fontFamily:T.font}}>
<div style={{marginBottom:36,textAlign:"center"}}>
<div style={{fontSize:11,fontWeight:500,letterSpacing:"0.1em",textTransform:"uppercase",color:T.placeholder,marginBottom:12}}>Evernorth × Claude</div>
<h1 style={{fontSize:22,fontWeight:600,color:T.white,letterSpacing:"-0.02em",lineHeight:1.3,margin:0}}>AI Clinical Triage<br/>Connected To Care</h1>
<p style={{fontSize:15,color:T.muted,marginTop:10,lineHeight:1.5}}>Select a care scenario to walk through</p>
</div>
<div style={{display:"flex",flexDirection:"column",gap:8}}>
{SCENARIO_ORDER.map(function(key){
var s=SCENARIOS[key],isHov=hov===s.id,isDivider=key==="payment";
return (
<div key={s.id}>
{isDivider&&<div style={{height:1,background:T.timeline,margin:"8px 0"}} />}
<button onClick={function(){onSelect(s);}} onMouseEnter={function(){setHov(s.id);}} onMouseLeave={function(){setHov(null);}} style={{display:"flex",alignItems:"center",gap:14,padding:"16px 18px",width:"100%",background:isHov?T.elevated:T.surface,border:"1px solid "+(isHov?s.color+"44":T.timeline),borderRadius:14,cursor:"pointer",textAlign:"left",transition:"all 0.2s ease",fontFamily:T.font}}>
<div style={{width:40,height:40,borderRadius:10,background:s.color+"15",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}><Svg html={ICONS[ICON_MAP[key]](20,s.color)} /></div>
<div style={{flex:1,minWidth:0}}><div style={{fontSize:15,fontWeight:500,color:T.text}}>{s.label}</div><div style={{fontSize:13,color:T.muted,marginTop:2}}>{s.subtitle}</div></div>
<Svg html={ICONS.chevRight(14,T.placeholder)} />
</button>
</div>
);
})}
</div>
</div>
);
}

// ─── ROOT ─────────────────────────────────────────────────────────────────────

export default function App(){
var [active,setActive]=useState(null);
return (
<div style={{width:"100%",minHeight:"100dvh",background:"#111",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:T.font}}>
<style>{`@keyframes dotPulse{0%,100%{opacity:.2}50%{opacity:1}} @keyframes msgIn{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:translateY(0)}} @keyframes ctaSlide{from{opacity:0;transform:translateY(8px) scale(.97)}to{opacity:1;transform:scale(1)}} @keyframes promptPulse{0%,100%{opacity:.5}50%{opacity:.8}} @keyframes fadeIn{from{opacity:0}to{opacity:1}} @keyframes screenIn{from{opacity:0;transform:scale(.98)}to{opacity:1;transform:scale(1)}} @keyframes sheetUp{from{transform:translateY(100%)}to{transform:translateY(0)}} @keyframes notifIn{from{opacity:0;transform:translateY(-100%)}to{opacity:1;transform:translateY(0)}} @keyframes notifOut{from{opacity:1;transform:translateY(0)}to{opacity:0;transform:translateY(-100%)}} @keyframes browserIn{from{transform:translateY(100%)}to{transform:translateY(0)}} @keyframes browserOut{from{transform:translateY(0);opacity:1}to{transform:translateY(100%);opacity:0}} @keyframes confirmPop{from{transform:scale(0);opacity:0}to{transform:scale(1);opacity:1}} *{box-sizing:border-box;margin:0;padding:0} .msg-in{animation:msgIn .35s ease-out forwards} .cta-in{animation:ctaSlide .4s ease-out forwards} .screen-in{animation:screenIn .3s ease-out forwards}`}</style>
<div className="screen-in" style={{width:"100%",maxWidth:430,height:"100dvh"}}>
{active
?active.isPaymentScenario
?<PaymentScenarioView onBack={function(){setActive(null);}} />
:<ConversationView scenario={active} onBack={function(){setActive(null);}} />
:<div style={{height:"100%",display:"flex",alignItems:"center",justifyContent:"center"}}><ScenarioSelector onSelect={function(s){setActive(s);}} /></div>
}
</div>
</div>
);
}
