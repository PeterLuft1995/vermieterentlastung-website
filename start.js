/* Klingelschild und Preisklingeln */
(function(){"use strict";
var $=function(q,e){return(e||document).querySelector(q)},K=[["Wasser",1240,1],["Müll",620,0],["Grundsteuer",980,0],["Versicherung",1150,0]],
W=[["Weber","Erdgeschoss links",58,1,50],["Yıldız","Erdgeschoss rechts",58,1,40],["Lorenz","1. Stock links",72.5,2,60],["Nowak","1. Stock rechts",72.5,1,55],["Haas","2. Stock links",88,2,65],["Familie Brandt","2. Stock rechts",89,2,75]],
e=function(v){return v.toLocaleString("de-DE",{minimumFractionDigits:2,maximumFractionDigits:2})+" €"},T=$(".tafel"),Z=$(".zettel");
function zeig(i){var w=W[i],s=0,h=K.map(function(k){var v=Math.round(k[1]*(k[2]?w[3]/9:w[2]/438)*100)/100;s+=v;return"<div><dt>"+k[0]+"<small>"+(k[2]?"nach Personen":"nach Fläche")+"</small></dt><dd>"+e(v)+"</dd></div>"}).join(""),vz=w[4]*12,d=Math.round((s-vz)*100)/100,x=document.createElement("div");
 x.innerHTML="<h2>"+w[0]+"</h2><p>"+w[1]+", "+String(w[2]).replace(".",",")+" m², "+w[3]+(w[3]>1?" Personen":" Person")+"</p><dl>"+h+'<div class="su"><dt>Anteil</dt><dd>'+e(s)+"</dd></div><div><dt>Vorausgezahlt</dt><dd>"+e(vz)+'</dd></div></dl><div class="er'+(d<0?" gut":"")+'"><span>'+(d<0?"Guthaben":"Nachzahlung")+"</span><b>"+e(Math.abs(d))+"</b></div>";
 Z.replaceChildren(x);T.querySelectorAll("button").forEach(function(b,j){b.setAttribute("aria-pressed",j===i)})}
if(T){var hand=0,n=2,B=T.querySelectorAll("button");B.forEach(function(b,i){b.onclick=function(){hand=1;zeig(i)}});
 if(!matchMedia("(prefers-reduced-motion:reduce)").matches)setInterval(function(){if(!hand&&!document.hidden&&scrollY<500){n=(n+1)%6;zeig(n)}},4200)}
var P=$(".klingeln"),R=$("#pc-we");if(P&&R){var mal=function(){var m=+R.value,z=Math.min(m,24),c=P.querySelectorAll("i").length,b=P.querySelector("b");if(b)b.remove();while(c>z){P.lastElementChild.remove();c--}while(c<z){P.append(document.createElement("i"));c++}if(m>24){b=document.createElement("b");b.textContent="und "+(m-24)+" mehr";P.append(b)}};new MutationObserver(mal).observe($("#pc-wev"),{childList:true,characterData:true,subtree:true});mal()}
var U=location.href.split("#")[0],S=$("#teilen");if(S)S.onclick=function(){if(navigator.share)navigator.share({title:document.title,url:U}).catch(function(){});else if(navigator.clipboard)navigator.clipboard.writeText(U).then(function(){S.textContent="Link kopiert"})};
})();
