(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[931],{2185:function(e,a,s){Promise.resolve().then(s.bind(s,1971))},1971:function(e,a,s){"use strict";s.r(a),s.d(a,{default:function(){return Page}});
var t=s(7437),i=s(2265),n=s(3810);
var ArrowDown=(0,s(9205).Z)("ArrowDown",[["path",{d:"M12 5v14",key:"s699le"}],["path",{d:"m19 12-7 7-7-7",key:"1idqje"}]]);
var ChevronsDown=(0,s(9205).Z)("ChevronsDown",[["path",{d:"m7 6 5 5 5-5",key:"1lc07p"}],["path",{d:"m7 13 5 5 5-5",key:"1d48rs"}]]);

/* Optional: paste a form endpoint here (e.g. a Google Apps Script web-app URL or Formspree URL)
   and every reply will be POSTed to it as JSON: {attendance, name, phone, submittedAt}. */
var RSVP_ENDPOINT="https://script.google.com/macros/s/AKfycbzIAU-T4wvBhmNP8Cs_h70cXnPCpM6a1w5uKZPfOQk9dizFMY1boMBRnne64kIp9DctVA/exec";

function sendReply(data){
  if(!RSVP_ENDPOINT)return;
  try{fetch(RSVP_ENDPOINT,{method:"POST",mode:"no-cors",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify(data)}).catch(function(){})}catch(err){}
}

function Divider(){
  return (0,t.jsxs)("div",{className:"rr-divider","aria-hidden":"true",children:[
    (0,t.jsx)("span",{className:"rr-line"}),
    (0,t.jsxs)("svg",{viewBox:"0 0 40 40",className:"rr-palm",children:[
      (0,t.jsx)("path",{d:"M20 38 C20 30 21 22 20 16",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round"}),
      (0,t.jsx)("path",{d:"M20 16 C15 10 8 10 3 14 C9 12 15 13 20 16 Z",fill:"currentColor"}),
      (0,t.jsx)("path",{d:"M20 16 C25 10 32 10 37 14 C31 12 25 13 20 16 Z",fill:"currentColor"}),
      (0,t.jsx)("path",{d:"M20 16 C17 9 12 5 7 4 C12 7 16 11 20 16 Z",fill:"currentColor"}),
      (0,t.jsx)("path",{d:"M20 16 C23 9 28 5 33 4 C28 7 24 11 20 16 Z",fill:"currentColor"}),
      (0,t.jsx)("path",{d:"M20 16 C20 10 20 6 20 2 C21 6 21 11 20 16 Z",fill:"currentColor"})]}),
    (0,t.jsx)("span",{className:"rr-line"})]});
}

function RsvpPanel(props){
  var choice=props.choice,status=props.status,setStatus=props.setStatus,setChoice=props.setChoice;
  var _n=(0,i.useState)(""),name=_n[0],setName=_n[1];
  var _p=(0,i.useState)(""),phone=_p[0],setPhone=_p[1];
  var _e=(0,i.useState)(""),err=_e[0],setErr=_e[1];
  if(!choice)return null;
  var dec=choice==="declined";
  if(dec&&status==="declined-sent"){
    return (0,t.jsx)(n.E.div,{className:"rsvp-panel is-message",initial:{opacity:0,y:12},animate:{opacity:1,y:0},transition:{duration:.5},children:
      (0,t.jsxs)("div",{children:[
        (0,t.jsx)("p",{className:"rsvp-message",children:"We’ll miss you at the wedding!"}),
        (0,t.jsx)("p",{className:"rsvp-sub",children:"Thank you for letting us know — you’ll be in our hearts in Goa."}),
        (0,t.jsx)("button",{type:"button",className:"rsvp-link",onClick:function(){setChoice("attending");setStatus("form")},children:"Changed your mind? Tap here"})]})},"declined");
  }
  if(!dec&&status==="sent"){
    return (0,t.jsx)(n.E.div,{className:"rsvp-panel is-message",initial:{opacity:0,y:12},animate:{opacity:1,y:0},transition:{duration:.5},children:
      (0,t.jsxs)("div",{children:[
        (0,t.jsx)("p",{className:"rsvp-message",children:"Thank you, we’ve saved you a place!"}),
        (0,t.jsx)("p",{className:"rsvp-sub",children:"We can’t wait to celebrate with you in Goa, "+name.trim().split(/[\s,&+]+/)[0]+"."})]})},"sent");
  }
  function submit(ev){
    ev.preventDefault();
    var digits=phone.replace(/\D/g,"");
    if(!name.trim()){setErr("Please add your name");return}
    if(!dec&&digits.length<7){setErr("Please add a contact number");return}
    setErr("");
    sendReply({attendance:dec?"declined":"attending",name:name.trim(),phone:phone.trim(),submittedAt:new Date().toISOString()});
    setStatus(dec?"declined-sent":"sent");
  }
  return (0,t.jsx)(n.E.form,{className:"rsvp-panel",onSubmit:submit,noValidate:!0,initial:{opacity:0,y:12},animate:{opacity:1,y:0},transition:{duration:.5},children:[
    (0,t.jsx)("p",{className:"rsvp-intro",children:"Wonderful! Just a couple of details…"},"intro"),
    (0,t.jsxs)("label",{className:"rsvp-field",children:[(0,t.jsx)("span",{children:dec?"Your name":"Your name (and others accompanying you)"}),
      (0,t.jsx)("input",{id:"rsvp-name",type:"text",autoComplete:"name",value:name,onChange:function(e){setName(e.target.value)},placeholder:dec?"Full name":"e.g. Priya Shah, Arjun Shah"})]},"name"),
    (0,t.jsxs)("label",{className:"rsvp-field",children:[(0,t.jsx)("span",{children:dec?"Contact number (optional)":"Contact number"}),
      (0,t.jsx)("input",{id:"rsvp-phone",type:"tel",inputMode:"tel",autoComplete:"tel",value:phone,onChange:function(e){setPhone(e.target.value)},placeholder:"+91 98765 43210"})]},"phone"),
    err?(0,t.jsx)("p",{className:"rsvp-error",role:"alert",children:err},"err"):null,
    (0,t.jsx)("button",{type:"submit",className:"rsvp-send",children:"Submit"},"send")]},"form");
}

function Page(){
  var _o=(0,i.useState)(!1),open=_o[0],setOpen=_o[1];
  var _d=(0,i.useState)(!1),showDock=_d[0],setShowDock=_d[1];
  var _c=(0,i.useState)(null),choice=_c[0],setChoice=_c[1];
  var _s=(0,i.useState)("form"),status=_s[0],setStatus=_s[1];
  var _g=(0,i.useState)(null),geo=_g[0],setGeo=_g[1];
  var _st=(0,i.useState)(!1),settled=_st[0],setSettled=_st[1];
  var base="/ramya-reuben-wedding";
  function measure(){
    var scene=document.querySelector(".invitation-scene"),env=document.querySelector(".env2"),card=document.querySelector(".env2-card"),flap=document.querySelector(".env2-flap");
    if(!scene||!env||!card||!flap)return null;
    var VH=scene.clientHeight,E=env.offsetHeight,C=card.offsetHeight,F=flap.offsetHeight,mob=!1;
    var envTop=(VH-E)/2,sIn=Math.min(.9,.86*env.offsetWidth/card.offsetWidth);
    var S=mob?Math.max(VH*.48,F+14)-envTop:((F+E<=VH-28)?(VH-(F+E))/2+F-envTop:F+14-envTop),T1=envTop+S;
    var P=mob?Math.min(C*sIn*.56,T1-VH*.07):Math.min(C*sIn*.46,T1-Math.max(24,VH*.04));
    var full=window.matchMedia("(max-width:600px) and (orientation:portrait)").matches,sF=full?Math.max(scene.clientWidth/card.offsetWidth,VH/C):1,D=VH-envTop+F+60,y0=Math.min(E*.16,F*.55),AF=(VH-C*sF)/2;
    var T=3.8,N=48,tO=.9,tR=.55,tD=1.45,times=[],sY=[],cY=[],cS=[];
    var io=function(x){x=Math.min(1,Math.max(0,x));return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2};
    var iq=function(x){x=Math.min(1,Math.max(0,x));return x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2};
    for(var k=0;k<=N;k++){
      var tt=T*k/N,open1=S*io(tt/tO),s=tt<tD?open1:S+(D-S)*io((tt-tD)/(T-tD)),w=iq((tt-tR)/(T-tR));
      var a=(1-w)*(envTop+y0+open1)+w*AF;
      times.push(k/N);sY.push(s);cY.push(a-envTop-s);cS.push(sIn+(sF-sIn)*w);
    }
    return {T:T,times:times,sY:sY,cY:cY,cS:cS,sIn:sIn,y0:y0};
  }
  function doOpen(){var g=measure();g&&setGeo(g);setOpen(!0)}
  (0,i.useEffect)(function(){
    var r=function(){if(!settled)return;var g=measure();g&&setGeo(g)};
    window.addEventListener("resize",r);return function(){window.removeEventListener("resize",r)};
  },[settled]);
  (0,i.useEffect)(function(){
    var h=function(){
      var a=document.getElementById("rsvp-anchor"),inView=!1;
      if(a){var r=a.getBoundingClientRect();inView=r.top<window.innerHeight&&r.bottom>0}
      setShowDock(window.scrollY>window.innerHeight+280&&!inView);
    };
    h();window.addEventListener("scroll",h,{passive:!0});
    return function(){window.removeEventListener("scroll",h)};
  },[]);
  function choose(c,scroll){
    setChoice(c);
    if(c==="attending"&&status!=="sent")setStatus("form");
    if(c==="declined"&&status!=="declined-sent")setStatus("form");
    if(scroll)setTimeout(function(){var el=document.getElementById("rsvp-anchor");el&&el.scrollIntoView({behavior:"smooth",block:"center"})},60);
  }
  var replied=status==="sent"||status==="declined-sent";
  return (0,t.jsxs)("main",{className:"invitation-site",children:[
    (0,t.jsxs)("section",{className:"invitation-scene ".concat(open?"is-open":""),"aria-label":"Wedding invitation",children:[
      (0,t.jsx)(n.E.div,{className:"env2-stage",initial:!1,animate:open&&geo?{y:geo.sY}:{y:0},transition:settled?{duration:0}:{duration:geo?geo.T:1,times:geo?geo.times:void 0,ease:"linear"},children:
        (0,t.jsxs)("div",{className:"env2",children:[
          (0,t.jsx)("div",{className:"env2-back"}),
          (0,t.jsxs)(n.E.div,{className:"env2-flap",style:{transformOrigin:"50% 0%",transformPerspective:1600},initial:!1,animate:{rotateX:open?-180:0},transition:{duration:settled?0:1,ease:[.4,0,.2,1]},children:[
            (0,t.jsx)(n.E.div,{className:"env2-flap-out",initial:!1,animate:{opacity:open?0:1},transition:{duration:.01,delay:open&&!settled?.5:0}}),
            (0,t.jsx)(n.E.div,{className:"env2-flap-in",initial:!1,animate:{opacity:open?1:0},transition:{duration:.01,delay:open&&!settled?.5:0}})]}),
          (0,t.jsx)("div",{className:"env2-clip",children:
            (0,t.jsx)(n.E.div,{className:"env2-card",initial:!1,
              animate:open&&geo?{opacity:1,y:geo.cY,scale:geo.cS}:{opacity:0,y:geo?geo.y0:0,scale:geo?geo.sIn:.9},
              transition:settled?{duration:0}:{opacity:{duration:.3,delay:.4},y:{duration:geo?geo.T:1,times:geo?geo.times:void 0,ease:"linear"},scale:{duration:geo?geo.T:1,times:geo?geo.times:void 0,ease:"linear"}},
              onAnimationComplete:function(){open&&setSettled(!0)},
              children:(0,t.jsx)("img",{className:"save-date-image",src:"".concat(base,"/save-the-date-card-v2.jpg"),alt:"Save the Date for the wedding celebration of Ramya and Reuben, December 2 and 3, 2027, Goa, India"})})}),
          (0,t.jsx)("div",{className:"env2-pocket-wrap",children:(0,t.jsx)("div",{className:"env2-pocket",children:
            (0,t.jsxs)("svg",{className:"env2-folds",viewBox:"0 0 100 100",preserveAspectRatio:"none","aria-hidden":"true",children:[
              (0,t.jsx)("path",{d:"M0 100 L48 3 M100 100 L52 3",vectorEffect:"non-scaling-stroke"})]})})}),
          (0,t.jsx)(n.E.div,{className:"envelope-address env2-address","aria-hidden":"true",initial:!1,animate:{opacity:open?0:1},transition:{duration:.3},children:(0,t.jsxs)("span",{className:"address-name",children:["Ramya ",(0,t.jsx)("i",{children:"&"})," Reuben"]})}),
          (0,t.jsx)("button",{className:"env2-trigger",onClick:doOpen,"aria-label":"Open the letter for Ramya and Reuben",disabled:open})]})}),
      (0,t.jsxs)("button",{className:"open-prompt".concat(open?" is-scroll":"").concat(open&&!settled?" is-waiting":""),"aria-label":open?"Scroll down":"Tap to open",onClick:function(){if(open){var el=document.querySelector(".invitation-details");el&&el.scrollIntoView({behavior:"smooth",block:"start"})}else doOpen()},children:[(0,t.jsx)("span",{children:open?"Scroll down":"Tap to open"}),open?(0,t.jsx)(ChevronsDown,{size:22,className:"scroll-chevron"}):(0,t.jsx)(ArrowDown,{size:15})]})]}),
    open&&(0,t.jsxs)("section",{className:"invitation-details","aria-label":"Invitation details",children:[
      (0,t.jsx)("img",{className:"rr-monogram",src:"".concat(base,"/rr-monogram.png"),alt:"","aria-hidden":"true"}),
      (0,t.jsx)("h2",{className:"details-heading",children:"Come celebrate with us!"}),
      (0,t.jsx)(Divider,{}),
      (0,t.jsx)("p",{className:"details-copy",children:"Where the river meets the sea, we've found just the spot to tie the knot — and having you there would mean so much to us!"}),
      (0,t.jsx)("p",{className:"details-copy",children:"Join us as we indulge in beautiful wedding traditions and rituals, play dress-up like our lives depend on it, devour all the delicious food, and party like it's 2010!"}),
      (0,t.jsxs)("div",{className:"rr-date",children:[(0,t.jsx)("span",{children:"2nd & 3rd December 2027"})]}),
      (0,t.jsx)("p",{className:"rr-place",children:"Goa, India"}),
      (0,t.jsx)("p",{className:"details-followup",children:"Formal invitation to follow with the wedding itinerary, details of your stay, and travel tips for Goa."}),
      (0,t.jsxs)("div",{className:"rr-reply",id:"rsvp-anchor",children:[
        (0,t.jsx)("p",{className:"rr-reply-title",children:"Please RSVP"}),
        (0,t.jsxs)("div",{className:"details-responses",children:[
          (0,t.jsx)("button",{type:"button","data-rsvp":"attend",className:choice==="attending"?"is-active":"",onClick:function(){choose("attending",!1)},children:"Will attend"}),
          (0,t.jsx)("button",{type:"button","data-rsvp":"decline",className:choice==="declined"?"is-active":"",onClick:function(){choose("declined",!1)},children:"Will not attend"})]}),
        (0,t.jsx)(RsvpPanel,{choice:choice,status:status,setStatus:setStatus,setChoice:setChoice})]}),
      (0,t.jsx)("p",{className:"rr-signoff",children:"With love, Ramya & Reuben"})]}),
    open&&showDock&&!replied&&(0,t.jsxs)("div",{className:"rsvp-dock",children:[
      (0,t.jsx)("button",{type:"button",onClick:function(){choose("attending",!0)},children:"Will attend"}),
      (0,t.jsx)("button",{type:"button",onClick:function(){choose("declined",!0)},children:"Will not attend"})]})]});
}
}},function(e){e.O(0,[623,971,117,744],function(){return e(e.s=2185)}),_N_E=e.O()}]);
