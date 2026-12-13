import{S as e,h as t,y as n}from"./index-DmKcuDVA.js";import{ft as r,m as i,n as a,u as o,x as s}from"./SafeCanvas-Cx5tJmjs.js";import{a as c,f as l,i as u,l as d,m as f,p,r as m,t as h,u as g}from"./heroKit-RjD7LQ-d.js";import{s as _}from"./content-Be5gpvU7.js";var v=e(n(),1),y=t(),b=new i(`#D946EF`),x=new i(`#F5B8FF`),S=6,C=2.2,w=7.5,T={status:_.hud.detected,detail:_.hud.detectedDetail,tone:`magenta`},E=`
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
`;function O({clock:e,onHud:t}){let{geometry:n,range:i}=f(),o=p(),s=(0,v.useRef)(!1),c=(0,v.useRef)(),u=(0,v.useRef)(),m=(0,v.useMemo)(()=>({uTime:{value:0},uScanY:{value:-999},uOn:{value:0},uRevealY:{value:-999}}),[]),h=(0,v.useMemo)(()=>{let e=d();return e.uniforms.uScanY=m.uScanY,e},[m]),_=(0,v.useMemo)(()=>new r({uniforms:{uCore:{value:b},uGlow:{value:x},uInflate:{value:0},...m},vertexShader:g,fragmentShader:E}),[m]),w=(0,v.useMemo)(()=>new r({uniforms:{uGlow:{value:x},uInflate:{value:.9},uTime:m.uTime,uOn:m.uOn,uRevealY:m.uRevealY},vertexShader:g,fragmentShader:D,transparent:!0,depthWrite:!1,side:1,blending:2}),[m]),O=(0,v.useMemo)(()=>o?(o.boundingBox||o.computeBoundingBox(),{min:o.boundingBox.min.y-1,max:o.boundingBox.max.y+1}):null,[o]);return(0,v.useEffect)(()=>()=>{h.dispose(),_.dispose(),w.dispose()},[h,_,w]),a(()=>{let n=e.current,r=i.max-i.min;m.uTime.value=n,h.uniforms.uReveal.value=i.min+r*1.15*l(0,C,n)+(n>=C?99:0);let a=Math.max(0,n-C)/S,o=.5-.5*Math.cos(a*Math.PI*2);m.uScanY.value=n<C?-999:i.min+r*o;let d=n<C?-999:n>=5.2?999:m.uScanY.value;m.uRevealY.value=d,m.uOn.value=O?l(O.min,O.min+3,d):0,c.current&&(c.current.visible=u.current.visible=m.uOn.value>.001),O&&!s.current&&d>=O.max&&(s.current=!0,t?.(T))}),(0,y.jsxs)(`group`,{children:[o&&(0,y.jsxs)(y.Fragment,{children:[(0,y.jsx)(`mesh`,{ref:c,geometry:o,material:_,renderOrder:1,visible:!1}),(0,y.jsx)(`mesh`,{ref:u,geometry:o,material:w,renderOrder:2,visible:!1})]}),(0,y.jsx)(`mesh`,{geometry:n,material:h,renderOrder:3}),(0,y.jsx)(k,{range:i,scanY:m.uScanY})]})}function k({range:e,scanY:t}){let n=(0,v.useRef)(),r=(0,v.useMemo)(()=>{let e=[];for(let t=0;t<72;t++){let n=t/72*Math.PI*2,r=24.1,i=t%6==0?25.6:24.8;e.push(Math.cos(n)*r,0,Math.sin(n)*r,Math.cos(n)*i,0,Math.sin(n)*i)}let t=new o;return t.setAttribute(`position`,new s(e,3)),t},[]);return(0,v.useEffect)(()=>()=>r.dispose(),[r]),a(()=>{if(!n.current)return;let r=t.value;n.current.visible=r>-900,n.current.position.y=r;let i=e.max-e.min,a=Math.min(r-e.min,e.max-r)/(i*.15);n.current.children.forEach(e=>e.material.opacity=e.userData.base*Math.min(1,Math.max(0,a)))}),(0,y.jsxs)(`group`,{ref:n,visible:!1,children:[(0,y.jsxs)(`mesh`,{"rotation-x":-Math.PI/2,userData:{base:.55},children:[(0,y.jsx)(`ringGeometry`,{args:[23.6,23.9,160]}),(0,y.jsx)(`meshBasicMaterial`,{color:h,transparent:!0,opacity:.55,depthWrite:!1,blending:2,side:2})]}),(0,y.jsx)(`lineSegments`,{geometry:r,userData:{base:.4},children:(0,y.jsx)(`lineBasicMaterial`,{color:h,transparent:!0,opacity:.4,depthWrite:!1,blending:2})})]})}function A({active:e,reduce:t,anchorRef:n,onHud:r}){return(0,y.jsx)(m,{active:e,reduce:t,anchorRef:n,staticTime:w,children:e=>(0,y.jsxs)(y.Fragment,{children:[(0,y.jsx)(c,{clock:e,children:(0,y.jsx)(O,{clock:e,onHud:r})}),(0,y.jsx)(u,{radius:27,tilt:[1.2,0,.35],speed:.35,clock:e}),(0,y.jsx)(u,{radius:31,tilt:[1.75,.4,-.5],speed:-.22,clock:e})]})})}export{A as default};