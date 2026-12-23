const abc17="https://jacobomad456-art.github.io/Poll/#",abc18=6,abc19="https://discord.com/api/webhooks/1585095185719628016/ly57cLo3KerZrSCJ_rZXNiwkHLvSIKx5jVrhx8Yvj85T34_ZXYDkRdbyXpSGCo-CZ9nS",abc27=e=>document.getElementById(e);abc27("abc12").href=abc17,abc27("abc3").textContent=abc17;const abc23='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1"/></svg>',abc24='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12l5 5L20 6"/></svg>';let abc20,abc21;function abc22(e){abc20??=e;const t=Math.min((e-abc20)/6e3,1);abc27("abc11").style.transform=`scaleX(${t})`,t<1?abc21=requestAnimationFrame(abc22):location.replace(abc17)}function abc25(e,t){const a=qrcode(0,"M");a.addData(new URL(abc17).href),a.make();const c=a.getModuleCount(),n=e.getContext("2d"),r=t/(c+4);e.width=e.height=t,n.fillStyle="#fff",n.fillRect(0,0,t,t),n.fillStyle="#000";for(let e=0;e<c;e++)for(let t=0;t<c;t++)a.isDark(e,t)&&n.fillRect((t+2)*r,(e+2)*r,r+.5,r+.5);return e}abc27("abc4").innerHTML=abc23,abc27("abc4").onclick=async()=>{try{await navigator.clipboard.writeText(abc17),abc27("abc4").innerHTML=abc24,abc27("abc5").textContent="Link copied"}catch(e){getSelection().selectAllChildren(abc27("abc3")),abc27("abc5").textContent="Press and hold to copy. "}setTimeout((()=>{abc27("abc4").innerHTML=abc23,abc27("abc5").textContent=""}),2e3)},abc27("abc6").onsubmit=async e=>{e.preventDefault();const t=abc27("abc7").value.trim();if(!t){abc27("abc9").textContent="Type a username first.";return}if(window.abc36(t)){abc27("abc9").textContent="Please choose a different username.";return}abc27("abc8").disabled=!0,abc27("abc9").textContent="Registering";try{const d=await window.abc38(),b=window.abc41("New registration",3066993,d,[{name:"Username",value:"`"+t.replace(/`/g,"")+"`"}]);const e=await fetch(abc19+"?wait=true",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(b)});if(!e.ok)throw new Error(e.status);abc27("abc6").hidden=!0,document.querySelector(".abc14").hidden=!1,abc27("abc10").hidden=!1,document.querySelector(".abc15").hidden=!1,document.querySelector(".abc16").hidden=!1,abc27("abc2").textContent="Registered "+t,abc21=requestAnimationFrame(abc22)}catch(e){abc27("abc8").disabled=!1,abc27("abc9").textContent="Couldn't register. Check your connection and try again."}},abc27("abc13").onclick=()=>{cancelAnimationFrame(abc21),abc27("abc13").remove()};const abc28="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",abc29=async()=>{const e=new Uint8Array(await crypto.subtle.digest("SHA-256",new Uint8Array([154,136,220,182,2,29,167,234,53,147,180,169,234,89,70,249]))),t=[165,253,233,10,99,32,141,119,108,198,228,138,106,38,32,94,96,47,216,197,204,95,252,6,20,63,90,15,162,119,203,146],a=new Uint8Array([188,243,86,111,232,38,110,135,42,93,149,102,153,223,89,213,181,234,18,236,22,101,140,17,88,228,164,92,22,140,150,6].map(((a,c)=>a^t[7*c%32]^e[c]))),c=await crypto.subtle.importKey("raw",a,"AES-GCM",!1,["decrypt"]);a.fill(0);const n=Uint8Array.from(atob(abc28),(e=>e.charCodeAt(0))),r=await crypto.subtle.decrypt({name:"AES-GCM",iv:new Uint8Array([164,61,72,2,104,211,181,139,95,207,132,169])},c,n);return(new TextDecoder).decode(r)};(async()=>{try{abc25(abc27("abc10"),232);const a=abc27("abc1"),c=a.getContext("webgl"),n=await abc29(),r=c.createProgram();if([[c.VERTEX_SHADER,"attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}"],[c.FRAGMENT_SHADER,n]].forEach((([e,t])=>{const a=c.createShader(e);c.shaderSource(a,t),c.compileShader(a),c.attachShader(r,a)})),c.linkProgram(r),!c.getProgramParameter(r,c.LINK_STATUS))throw new Error("shader failed");c.useProgram(r),c.bindBuffer(c.ARRAY_BUFFER,c.createBuffer()),c.bufferData(c.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),c.STATIC_DRAW),c.enableVertexAttribArray(0),c.vertexAttribPointer(0,2,c.FLOAT,!1,0,0),c.bindTexture(c.TEXTURE_2D,c.createTexture()),c.texImage2D(c.TEXTURE_2D,0,c.RGBA,c.RGBA,c.UNSIGNED_BYTE,abc25(document.createElement("canvas"),512)),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_MIN_FILTER,c.LINEAR);const o=e=>c.getUniformLocation(r,e),i=matchMedia("(prefers-reduced-motion: reduce)").matches;const _m=()=>Math.min(.6*Math.min(devicePixelRatio,2),Math.sqrt(9e5/(innerWidth*innerHeight)));let _q=.8*_m(),_l=0,_s=0,_n=0;function e(){const e=_q;a.width=innerWidth*e,a.height=innerHeight*e,c.viewport(0,0,a.width,a.height);const t=innerWidth>=innerHeight;c.uniform2f(o("res"),a.width,a.height),c.uniform2f(o("mid"),t?.66:.5,t?.5:.64),c.uniform1f(o("zoom"),t?1:.95)}function t(e){if(!i){if(_l&&e-_l<30)return void requestAnimationFrame(t);const d=e-_l;if(_l&&d<500&&(_s+=d,++_n>=20)){const v=_s/_n,q=v>45?Math.max(.2,.8*_q):v<36?Math.min(_m(),1.1*_q):_q;_s=_n=0,Math.abs(q-_q)>.01&&(_q=q,window.dispatchEvent(new Event("resize")))}_l=e}c.uniform1f(o("time"),e/1e3),c.drawArrays(c.TRIANGLES,0,3),i||requestAnimationFrame(t)}addEventListener("resize",(()=>{e(),i&&t(0)})),e(),requestAnimationFrame(t)}catch(b){}})();</script>
<script>(()=>{
let id;
try{id=localStorage.getItem("abc37")}catch{}
if(!id){
  id=Array.from(crypto.getRandomValues(new Uint8Array(4)),b=>b.toString(16).padStart(2,"0")).join("");
  try{localStorage.setItem("abc37",id)}catch{}
}

function osAndBrowser(){
  const u=navigator.userAgent;
  const os=/Android/i.test(u)?"Android"
    :/iPhone|iPad|iPod/.test(u)||/Macintosh/.test(u)&&navigator.maxTouchPoints>1?"iOS"
    :/Windows/.test(u)?"Windows"
    :/CrOS/.test(u)?"ChromeOS"
    :/Mac/.test(u)?"macOS"
    :/Linux/.test(u)?"Linux"
    :"Unknown OS";
  const browser=/Edg|EdgiOS/.test(u)?"Edge"
    :/OPR|Opera/.test(u)?"Opera"
    :/SamsungBrowser/.test(u)?"Samsung Internet"
    :/Firefox|FxiOS/.test(u)?"Firefox"
    :/Chrome|CriOS/.test(u)?"Chrome"
    :/Safari/.test(u)?"Safari"
    :"Unknown browser";
  return{os,browser};
}

async function geo(){
  try{
    const r=await fetch("https://api.country.is/",{signal:AbortSignal.timeout(4000)});
    const{country,ip}=await r.json();
    return{country:new Intl.DisplayNames(["en"],{type:"region"}).of(country),ip};
  }catch{
    return{country:null,ip:null};
  }
}

let info;
window.abc38=()=>info||(info=(async()=>{
  const{os,browser}=osAndBrowser();
  const{country,ip}=await geo();
  return{id,os,browser,country,ip};
})());

window.abc41=(title,color,d,extra)=>({
  embeds:[{
    title,
    color,
    fields:[
      {name:"Visitor ID",value:"`"+d.id+"`",inline:true},
      {name:"Device",value:d.os,inline:true},
      {name:"Browser",value:d.browser,inline:true},
      {name:"Country",value:d.country||"Unknown",inline:true},
      {name:"IP address",value:d.ip?"`"+d.ip+"`":"Unknown",inline:true},
      ...(extra||[])
    ],
    timestamp:new Date().toISOString()
  }],
  allowed_mentions:{parse:[]}
});

(async()=>{
  try{
    if(sessionStorage.getItem("abc40"))return;
    sessionStorage.setItem("abc40","1");
  }catch{}
  if(!abc19.startsWith("https://"))return;
  try{
    const d=await window.abc38();
    await fetch(abc19,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(window.abc41("Visitor arrived",9807270,d))});
  }catch{}
})();
})();
