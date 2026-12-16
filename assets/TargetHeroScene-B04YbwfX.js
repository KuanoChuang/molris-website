import{a as e,n as t,t as n}from"./jsx-runtime-Wy9s6hX0.js";import{S as r,d as i,gt as a,h as o,n as s}from"./SafeCanvas-DfJUNQU7.js";import{a as c,d as l,h as u,i as d,l as f,m as p,p as m,r as h,t as g}from"./heroKit-DUpGlMQM.js";import{l as _}from"./content-5_aLLMGg.js";var v=e(t(),1),y=n(),b=new o(`#D946EF`),x=new o(`#F5B8FF`),S=6,C=2.2,w=7.5,T={status:_.hud.detected,detail:_.hud.detectedDetail,tone:`magenta`},E=`
  uniform vec3 uCore;
  uniform vec3 uGlow;
  uniform float uTime;
  uniform float uScanY;
  uniform float uOn;
  uniform float uRevealY;
  varying vec3 vN;
  varying vec3 vV;
  varying vec3 vP;
  void main() {
    if (vP.y > uRevealY) discard; // 掃描環還沒掃到的部分不顯示
    vec3 n = normalize(vN);
    float fres = pow(1.0 - abs(dot(n, normalize(vV))), 1.6);
    float diff = 0.35 + 0.65 * max(dot(n * (gl_FrontFacing ? 1.0 : -1.0), normalize(vec3(0.4, 0.7, 0.6))), 0.0);
    float pulse = 0.5 + 0.5 * sin(uTime * 2.2);
    float scan = exp(-pow((vP.y - uScanY) / 1.1, 2.0));
    vec3 col = mix(uCore * diff, uGlow, fres * 0.85) * (0.8 + 0.3 * pulse) + vec3(1.0) * scan * 0.35;
    gl_FragColor = vec4(col * uOn, 1.0);
  }
`,D=`
  uniform vec3 uGlow;
  uniform float uTime;
  uniform float uOn;
  uniform float uRevealY;
  varying vec3 vN;
  varying vec3 vV;
  varying vec3 vP;
  void main() {
    if (vP.y > uRevealY) discard;
    float facing = abs(dot(normalize(vN), normalize(vV)));
    float pulse = 0.5 + 0.5 * sin(uTime * 2.2);
    float a = pow(facing, 2.0) * (0.35 + 0.25 * pulse) * uOn;
    gl_FragColor = vec4(uGlow * a, a);
  }
`;function O({clock:e,onHud:t}){let{geometry:n,range:r}=u(),i=p(),o=(0,v.useRef)(!1),c=(0,v.useRef)(),d=(0,v.useRef)(),h=(0,v.useMemo)(()=>({uTime:{value:0},uScanY:{value:-999},uOn:{value:0},uRevealY:{value:-999}}),[]),g=(0,v.useMemo)(()=>{let e=f();return e.uniforms.uScanY=h.uScanY,e},[h]),_=(0,v.useMemo)(()=>new a({uniforms:{uCore:{value:b},uGlow:{value:x},uInflate:{value:0},...h},vertexShader:l,fragmentShader:E}),[h]),w=(0,v.useMemo)(()=>new a({uniforms:{uGlow:{value:x},uInflate:{value:.9},uTime:h.uTime,uOn:h.uOn,uRevealY:h.uRevealY},vertexShader:l,fragmentShader:D,transparent:!0,depthWrite:!1,side:1,blending:2}),[h]),O=(0,v.useMemo)(()=>i?(i.boundingBox||i.computeBoundingBox(),{min:i.boundingBox.min.y-1,max:i.boundingBox.max.y+1}):null,[i]);return(0,v.useEffect)(()=>()=>{g.dispose(),_.dispose(),w.dispose()},[g,_,w]),s(()=>{let n=e.current,i=r.max-r.min;h.uTime.value=n,g.uniforms.uReveal.value=r.min+i*1.15*m(0,C,n)+(n>=C?99:0);let a=Math.max(0,n-C)/S,s=.5-.5*Math.cos(a*Math.PI*2);h.uScanY.value=n<C?-999:r.min+i*s;let l=n<C?-999:n>=5.2?999:h.uScanY.value;h.uRevealY.value=l,h.uOn.value=O?m(O.min,O.min+3,l):0,c.current&&(c.current.visible=d.current.visible=h.uOn.value>.001),O&&!o.current&&l>=O.max&&(o.current=!0,t?.(T))}),(0,y.jsxs)(`group`,{children:[i&&(0,y.jsxs)(y.Fragment,{children:[(0,y.jsx)(`mesh`,{ref:c,geometry:i,material:_,renderOrder:1,visible:!1}),(0,y.jsx)(`mesh`,{ref:d,geometry:i,material:w,renderOrder:2,visible:!1})]}),(0,y.jsx)(`mesh`,{geometry:n,material:g,renderOrder:3}),(0,y.jsx)(k,{range:r,scanY:h.uScanY})]})}function k({range:e,scanY:t}){let n=(0,v.useRef)(),a=(0,v.useMemo)(()=>{let e=[];for(let t=0;t<72;t++){let n=t/72*Math.PI*2,r=24.1,i=t%6==0?25.6:24.8;e.push(Math.cos(n)*r,0,Math.sin(n)*r,Math.cos(n)*i,0,Math.sin(n)*i)}let t=new i;return t.setAttribute(`position`,new r(e,3)),t},[]);return(0,v.useEffect)(()=>()=>a.dispose(),[a]),s(()=>{if(!n.current)return;let r=t.value;n.current.visible=r>-900,n.current.position.y=r;let i=e.max-e.min,a=Math.min(r-e.min,e.max-r)/(i*.15);n.current.children.forEach(e=>e.material.opacity=e.userData.base*Math.min(1,Math.max(0,a)))}),(0,y.jsxs)(`group`,{ref:n,visible:!1,children:[(0,y.jsxs)(`mesh`,{"rotation-x":-Math.PI/2,userData:{base:.55},children:[(0,y.jsx)(`ringGeometry`,{args:[23.6,23.9,160]}),(0,y.jsx)(`meshBasicMaterial`,{color:g,transparent:!0,opacity:.55,depthWrite:!1,blending:2,side:2})]}),(0,y.jsx)(`lineSegments`,{geometry:a,userData:{base:.4},children:(0,y.jsx)(`lineBasicMaterial`,{color:g,transparent:!0,opacity:.4,depthWrite:!1,blending:2})})]})}function A({active:e,reduce:t,anchorRef:n,onHud:r}){return(0,y.jsx)(h,{active:e,reduce:t,anchorRef:n,staticTime:w,children:e=>(0,y.jsxs)(y.Fragment,{children:[(0,y.jsx)(c,{clock:e,children:(0,y.jsx)(O,{clock:e,onHud:r})}),(0,y.jsx)(d,{radius:27,tilt:[1.2,0,.35],speed:.35,clock:e}),(0,y.jsx)(d,{radius:31,tilt:[1.75,.4,-.5],speed:-.22,clock:e})]})})}export{A as default};