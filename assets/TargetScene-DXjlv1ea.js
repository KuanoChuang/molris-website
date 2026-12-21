import{a as e,n as t,t as n}from"./jsx-runtime-Wy9s6hX0.js";import{At as r,S as i,Y as a,d as o,gt as s,h as c,it as l,l as u,n as d,p as f,t as p,u as m}from"./SafeCanvas-BmYjkc9b.js";import{i as h,t as g}from"./Sesview-nBYWfJ9l.js";import{t as _}from"./OrbitControls-BG1WaPbg.js";import{t as v}from"./targetAssets-Dm7dEEVF.js";import{h as y}from"./content-Dus0ZBI5.js";var b=e(t(),1),x=n(),S={O:`#ff3333`,N:`#3333ff`,S:`#ffcc33`,H:`#ffffff`,C:`#33ff33`};function C({atoms:e,visible:t,dimmed:n=!1}){let r=(0,b.useRef)(),i=(0,b.useMemo)(()=>new l,[]);return(0,b.useLayoutEffect)(()=>{r.current&&e&&e.length!==0&&(e.forEach((e,t)=>{i.position.set(...e.pos),i.scale.setScalar(e.radius*.9),i.updateMatrix(),r.current.setMatrixAt(t,i.matrix);let n=new c(S[e.type]??`#cccccc`);n.multiplyScalar(.4),r.current.setColorAt(t,n)}),r.current.instanceMatrix.needsUpdate=!0,r.current.instanceColor&&(r.current.instanceColor.needsUpdate=!0))},[e,t,i]),!t||!e||e.length===0?null:(0,x.jsxs)(`instancedMesh`,{ref:r,args:[void 0,void 0,e.length],children:[(0,x.jsx)(`sphereGeometry`,{args:[1,16,16]}),n?(0,x.jsx)(`meshBasicMaterial`,{transparent:!0,opacity:.15,depthWrite:!1}):(0,x.jsx)(`meshPhongMaterial`,{shininess:30,specular:`#444444`,transparent:!1,opacity:1,depthWrite:!0})]})}var w=1.4,T=4;function E({probePath:e,visible:t,probeProgressRef:n,onFinish:i}){let a=(0,b.useMemo)(()=>{if(!e||e.length<2)return null;let t=e.map(e=>new r(e[0],e[1],e[2]));return new f(t,!1,`centripetal`,.2)},[e]);return!t||!a?null:(0,x.jsx)(`group`,{children:(0,x.jsx)(D,{curve:a,radius:w,probeProgressRef:n,onFinish:i})})}function D({curve:e,radius:t,probeProgressRef:n,onFinish:r}){let i=(0,b.useRef)(),a=(0,b.useRef)(!1),[o,s]=(0,b.useState)(!1),c=(0,b.useRef)(0);return(0,b.useEffect)(()=>{a.current=!1,c.current=0,n?.current&&(n.current.progress=0)},[n]),d((t,o)=>{if(!i.current||!e)return;a.current||(c.current+=o);let l=c.current/T;l>=1&&(l=1,a.current||(a.current=!0,s(!0),r?.()));let u=e.getPointAt(l);i.current.position.copy(u),n?.current&&(n.current.progress=l,n.current.currentY=u.y)}),o?null:(0,x.jsxs)(`mesh`,{ref:i,children:[(0,x.jsx)(`sphereGeometry`,{args:[t,16,16]}),(0,x.jsx)(`meshBasicMaterial`,{color:`#ffffff`,wireframe:!0,transparent:!0,opacity:.8,depthTest:!1})]})}var O=4,k={vertexShader:`
    varying vec3 vPos;
    void main() {
      vPos = position;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,fragmentShader:`
    uniform float uProgress;
    uniform vec3 uBoundingBox;
    uniform vec3 uLaserColor;
    uniform vec3 uAfterglowColor;
    uniform vec3 uBaseColor;
    uniform float uBaseOpacity;
    uniform float uLaserOpacity;
    uniform float uAfterglowOpacity;

    varying vec3 vPos;

    void main() {
      float cycleX = uBoundingBox.x;
      float cycleY = uBoundingBox.y;
      float cycleZ = uBoundingBox.z;

      float scanX = (uProgress * cycleX) - (cycleX * 0.5);
      float scanY = (cycleY * 0.5) - (uProgress * cycleY);
      float scanZ = (uProgress * cycleZ) - (cycleZ * 0.5);

      float thickness = 0.3;
      float laserX = 1.0 - smoothstep(0.0, thickness, abs(vPos.x - scanX));
      float laserY = 1.0 - smoothstep(0.0, thickness, abs(vPos.y - scanY));
      float laserZ = 1.0 - smoothstep(0.0, thickness, abs(vPos.z - scanZ));
      float laserIntensity = max(max(laserX, laserY), laserZ);

      float isScannedX = step(vPos.x, scanX + 0.1);
      float isScannedY = step(scanY - 0.1, vPos.y); // Y 軸是由上往下掃
      float isScannedZ = step(vPos.z, scanZ + 0.1);

      float trailIntensity = max(max(isScannedX, isScannedY), isScannedZ);

      vec3 normPos = abs(vPos) / (uBoundingBox / 2.0);
      float maxDist = max(max(normPos.x, normPos.y), normPos.z);
      float edgeFade = 1.0 - smoothstep(0.7, 1.0, maxDist);

      vec3 mixedColor = mix(uBaseColor, uAfterglowColor, trailIntensity);
      vec3 finalColor = mix(mixedColor, uLaserColor, laserIntensity);

      float opacityAfterglow = trailIntensity * uAfterglowOpacity;
      float finalOpacity = (uBaseOpacity + opacityAfterglow + (laserIntensity * uLaserOpacity)) * edgeFade;

      gl_FragColor = vec4(finalColor, finalOpacity);
    }
  `};function A(e,t){let n=[],r=e.sizeX/2,a=e.sizeY/2,s=e.sizeZ/2,c=Math.floor(e.sizeX/t),l=Math.floor(e.sizeY/t),u=Math.floor(e.sizeZ/t),d=-(c*t)/2,f=-(l*t)/2,p=-(u*t)/2;for(let e=0;e<=l;e++)for(let i=0;i<=u;i++)n.push(-r,f+e*t,p+i*t,r,f+e*t,p+i*t);for(let e=0;e<=c;e++)for(let r=0;r<=u;r++)n.push(d+e*t,-a,p+r*t,d+e*t,a,p+r*t);for(let e=0;e<=c;e++)for(let r=0;r<=l;r++)n.push(d+e*t,f+r*t,-s,d+e*t,f+r*t,s);let m=new o;return m.setAttribute(`position`,new i(n,3)),m}function j({visible:e,bounds:t,onFinish:n}){let i=(0,b.useRef)(),a=(0,b.useRef)(),o=(0,b.useRef)(0),s=(0,b.useRef)(!1);(0,b.useEffect)(()=>{e&&(o.current=0,s.current=!1)},[e]);let l=(0,b.useMemo)(()=>t?A(t,2.5):null,[t]),u=(0,b.useMemo)(()=>t?A(t,.5):null,[t]),f=(0,b.useMemo)(()=>t?{uProgress:{value:0},uBoundingBox:{value:new r(t.sizeX,t.sizeY,t.sizeZ)},uLaserColor:{value:new c(`#00c3ff`)},uLaserOpacity:{value:.6},uAfterglowColor:{value:new c(`#004f8c`)},uAfterglowOpacity:{value:.15}}:{},[t]);return d((t,r)=>{e&&(s.current||(o.current+=r/O,o.current>=1&&(o.current=1,s.current=!0,n?.())),i.current&&(i.current.uniforms.uProgress.value=o.current),a.current&&(a.current.uniforms.uProgress.value=o.current))}),!e||!t?null:(0,x.jsxs)(`group`,{position:[t.cx,t.cy,t.cz],children:[(0,x.jsx)(`lineSegments`,{geometry:u,renderOrder:-1,children:(0,x.jsx)(`shaderMaterial`,{ref:i,transparent:!0,depthWrite:!1,blending:1,uniforms:{...f,uBaseColor:{value:new c(`#162233`)},uBaseOpacity:{value:.03}},vertexShader:k.vertexShader,fragmentShader:k.fragmentShader})}),(0,x.jsx)(`lineSegments`,{geometry:l,renderOrder:-1,children:(0,x.jsx)(`shaderMaterial`,{ref:a,transparent:!0,depthWrite:!1,blending:1,uniforms:{...f,uBaseColor:{value:new c(`#1d3b5e`)},uBaseOpacity:{value:.08}},vertexShader:k.vertexShader,fragmentShader:k.fragmentShader})})]})}var M=[`x`,`y`,`z`],N={x:0,y:1,z:2},P={x:`#4db8ff`,y:`#00F200`,z:`#F3E91F`},F=15,I=.6;function L(e,t,n,r){let i=0,a=t-1,o=0;for(;i<=a;){let t=Math.floor((i+a)/2);e[t*3+r]<=n?(o=t+1,i=t+1):a=t-1}return o}function R({algoData:e,phase:t,bounds:n,onFinish:r}){let[i,a]=(0,b.useState)(`x`),o=(0,b.useRef)(),s=(0,b.useRef)(),c=(0,b.useRef)(),l=(0,b.useRef)(),u=(0,b.useRef)({pos:-9999,phase:`scanning`,timer:0}),f=t===3,p=(0,b.useRef)(!1);(0,b.useEffect)(()=>{f&&(a(`x`),u.current={pos:-9999,phase:`scanning`,timer:0},p.current=!1)},[f]);let m=(0,b.useMemo)(()=>{if(!e||!e.voxels||!n)return null;let t=n.cx-n.sizeX/2,r=n.cx+n.sizeX/2,i=n.cy-n.sizeY/2,a=n.cy+n.sizeY/2,o=n.cz-n.sizeZ/2,s=n.cz+n.sizeZ/2,c=(e,n)=>{let c=[];for(let n of e){if(!n)continue;let e=Number(n[0]),l=Number(n[1]),u=Number(n[2]);e>=t&&e<=r&&l>=i&&l<=a&&u>=o&&u<=s&&c.push({x:e,y:l,z:u})}c.sort((e,t)=>e[n]-t[n]);let l=new Float32Array(c.length*3);return c.forEach((e,t)=>{l[t*3]=e.x,l[t*3+1]=e.y,l[t*3+2]=e.z}),{array:l,count:c.length}},l=e.voxels.active_voxels||[],u=e.voxels.solvent||[],d=e.voxels.protein||[];return Object.fromEntries(M.map(e=>[e,{solvent:c(u,e),protein:c(d,e),active:c(l,e)}]))},[e,n]);if((0,b.useEffect)(()=>{o.current?.setDrawRange(0,0),s.current?.setDrawRange(0,0),c.current?.setDrawRange(0,0)},[i]),d((e,t)=>{if(!f||!n||!m)return;let d=M.indexOf(i),h=N[i],g={x:n.cx-n.sizeX/2,y:n.cy-n.sizeY/2,z:n.cz-n.sizeZ/2},_={x:n.cx+n.sizeX/2,y:n.cy+n.sizeY/2,z:n.cz+n.sizeZ/2},v=g[i],y=_[i],b=u.current;if(b.pos===-9999&&(b.pos=v),b.phase===`scanning`){b.pos+=F*t,b.pos>y&&(b.phase=`pausing`,b.timer=0,b.pos=y);let e=l.current;e&&(i===`x`&&(e.position.set(b.pos,n.cy,n.cz),e.rotation.set(0,Math.PI/2,0)),i===`y`&&(e.position.set(n.cx,b.pos,n.cz),e.rotation.set(Math.PI/2,0,0)),i===`z`&&(e.position.set(n.cx,n.cy,b.pos),e.rotation.set(0,0,0)));let r=m[i];o.current?.setDrawRange(0,L(r.solvent.array,r.solvent.count,b.pos,h)),s.current?.setDrawRange(0,L(r.protein.array,r.protein.count,b.pos,h)),c.current?.setDrawRange(0,L(r.active.array,r.active.count,b.pos,h))}else if(b.phase===`pausing`&&(b.timer+=t,b.timer>I)){if(i===`z`){l.current&&(l.current.visible=!1),p.current||(p.current=!0,r?.());return}b.phase=`scanning`;let e=M[(d+1)%3];b.pos=g[e],a(e)}}),!f||!m)return null;let h=m[i],g={x:[n.sizeZ,n.sizeY],y:[n.sizeX,n.sizeZ],z:[n.sizeX,n.sizeY]}[i];return(0,x.jsxs)(`group`,{children:[(0,x.jsxs)(`points`,{children:[(0,x.jsx)(`bufferGeometry`,{ref:o,children:(0,x.jsx)(`bufferAttribute`,{attach:`attributes-position`,args:[h.solvent.array,3]})},`solvent-${i}`),(0,x.jsx)(`pointsMaterial`,{color:`#88ccff`,size:.4,transparent:!0,opacity:.25,depthWrite:!1})]}),(0,x.jsxs)(`points`,{children:[(0,x.jsx)(`bufferGeometry`,{ref:s,children:(0,x.jsx)(`bufferAttribute`,{attach:`attributes-position`,args:[h.protein.array,3]})},`protein-${i}`),(0,x.jsx)(`pointsMaterial`,{color:`#ff9933`,size:.6,transparent:!0,opacity:.75,toneMapped:!1,depthWrite:!1})]}),(0,x.jsxs)(`points`,{renderOrder:1,children:[(0,x.jsx)(`bufferGeometry`,{ref:c,children:(0,x.jsx)(`bufferAttribute`,{attach:`attributes-position`,args:[h.active.array,3]})},`active-${i}`),(0,x.jsx)(`pointsMaterial`,{color:P[i],size:.75,transparent:!0,opacity:.8,toneMapped:!1,depthWrite:!1})]}),(0,x.jsxs)(`mesh`,{ref:l,children:[(0,x.jsx)(`planeGeometry`,{args:g},i),(0,x.jsx)(`meshBasicMaterial`,{color:P[i],transparent:!0,opacity:.3,side:2,depthWrite:!1})]})]})}var z=e=>{let t=new Float32Array(e.length*3);return e.forEach((e,n)=>{t[n*3]=e[0]||0,t[n*3+1]=e[1]||0,t[n*3+2]=e[2]||0}),t},B=`
  uniform float worldSize;

  attribute float hitX; attribute float hitY; attribute float hitZ;
  attribute float isProbeX; attribute float isProbeY; attribute float isProbeZ;

  varying vec3 vWorldPosition;
  varying float vHitX; varying float vHitY; varying float vHitZ;
  varying float vIsProbeX; varying float vIsProbeY; varying float vIsProbeZ;

  void main() {
    vHitX = hitX; vHitY = hitY; vHitZ = hitZ;
    vIsProbeX = isProbeX; vIsProbeY = isProbeY; vIsProbeZ = isProbeZ;

    vec4 worldPosition = modelMatrix * vec4(position, 1.0);
    vWorldPosition = worldPosition.xyz;
    vec4 mvPosition = viewMatrix * worldPosition;

    float sizeAttenuation = 450.0 / max(-mvPosition.z, 0.1);
    gl_PointSize = worldSize * sizeAttenuation;
    gl_Position = projectionMatrix * mvPosition;
  }
`,V=`
  uniform vec3 currentProbePos;
  uniform int scanAxis;
  uniform float layerThickness;

  uniform vec3 colorIdle; uniform vec3 colorScanning;
  uniform vec3 colorL1_Cavity_X; uniform vec3 colorL1_Probe;
  uniform vec3 colorL2_Cavity_Y; uniform vec3 colorL2_Probe;
  uniform vec3 colorL3_Cavity_Z; uniform vec3 colorL3_Probe;

  varying vec3 vWorldPosition;
  varying float vHitX; varying float vHitY; varying float vHitZ;
  varying float vIsProbeX; varying float vIsProbeY; varying float vIsProbeZ;

  void main() {
    bool isPastX = vWorldPosition.x < (currentProbePos.x + 0.1);
    bool isPastY = vWorldPosition.y < (currentProbePos.y + 0.1);
    bool isPastZ = vWorldPosition.z < (currentProbePos.z + 0.1);
    bool inSliceX = abs(vWorldPosition.x - currentProbePos.x) < layerThickness;
    bool inSliceY = abs(vWorldPosition.y - currentProbePos.y) < layerThickness;
    bool inSliceZ = abs(vWorldPosition.z - currentProbePos.z) < layerThickness;

    if (isPastX) inSliceX = false;
    if (isPastY) inSliceY = false;
    if (isPastZ) inSliceZ = false;

    int unlockedLevel = 0;
    bool isScanningNow = false;

    if (scanAxis >= 3) {
      if (vHitX > 0.5) unlockedLevel = 1;
      if (vHitY > 0.5) unlockedLevel = 2;
      if (vHitZ > 0.5) unlockedLevel = 3;
      isScanningNow = false;
    }
    else if (scanAxis == 0) {
      if (vHitX > 0.5) {
        if (isPastX) unlockedLevel = 1;
        else if (inSliceX) isScanningNow = true;
      }
    }
    else if (scanAxis == 1) {
      if (vHitX > 0.5) unlockedLevel = 1;
      if (vHitY > 0.5) {
        if (isPastY) unlockedLevel = 2;
        else if (inSliceY) isScanningNow = true;
      }
    }
    else if (scanAxis == 2) {
      if (vHitX > 0.5) unlockedLevel = 1;
      if (vHitY > 0.5) unlockedLevel = 2;
      if (vHitZ > 0.5) {
        if (isPastZ) unlockedLevel = 3;
        else if (inSliceZ) isScanningNow = true;
      }
    }
    int destiny = 0;
    if (vHitX > 0.5) {
      if (vIsProbeX > 0.5) destiny = 1;
      else destiny = 11;
    }
    if (vHitY > 0.5 && destiny != 11) {
      if (vIsProbeY > 0.5) destiny = 2;
      else destiny = 12;
    }
    if (vHitZ > 0.5 && destiny != 11 && destiny != 12) {
      if (vIsProbeZ > 0.5) destiny = 3;
      else destiny = 13;
    }

    vec3 finalColor = colorIdle;
    float alpha = 0.05;

    if (isScanningNow) {
      finalColor = colorScanning;
      alpha = 1.0;
    } else if (unlockedLevel > 0) {
      if (unlockedLevel == 1) {
        if (vHitX > 0.5) {
          if (vIsProbeX > 0.5) { finalColor = colorL1_Probe; alpha = 0.6; }
          else { finalColor = colorL1_Cavity_X; alpha = 0.4; }
        }
      }
      else if (unlockedLevel == 2) {
        if (destiny == 11) { finalColor = colorL1_Cavity_X; alpha = 0.4; }
        else if (vHitY > 0.5) {
          if (vIsProbeY > 0.5) { finalColor = colorL2_Probe; alpha = 0.8; }
          else { finalColor = colorL2_Cavity_Y; alpha = 0.6; }
        } else {
          if (vIsProbeX > 0.5) { finalColor = colorL1_Probe; alpha = 0.6; }
        }
      }
      else if (unlockedLevel == 3) {
        if (destiny == 11) { finalColor = colorL1_Cavity_X; alpha = 0.4; }
        else if (destiny == 12) { finalColor = colorL2_Cavity_Y; alpha = 0.6; }
        else if (vHitZ > 0.5) {
          if (vIsProbeZ > 0.5) { finalColor = colorL3_Probe; alpha = 1.0; }
          else { finalColor = colorL3_Cavity_Z; alpha = 0.8; }
        } else {
          if (destiny == 2) { finalColor = colorL2_Probe; alpha = 0.8; }
          else if (destiny == 1) { finalColor = colorL1_Probe; alpha = 0.6; }
        }
      }
    }

    gl_FragColor = vec4(finalColor, alpha);

    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;function H({algoData:e,phase:t,onFinish:n}){let i=t===4,a=(0,b.useRef)(),[o,l]=(0,b.useState)(0),u=(0,b.useRef)({globalIdx:0,timer:0}),f=(0,b.useRef)(!1);(0,b.useEffect)(()=>{i&&(l(0),u.current={globalIdx:0,timer:0},f.current=!1)},[i]);let p=(0,b.useMemo)(()=>{if(!e||!e.voxels)return null;let t=e.voxels.solvent||[],n=e.voxels.protein||[],r=e.voxels.active_voxels||[],i=r.length,a=new Float32Array(i*3),o=[`hitX`,`hitY`,`hitZ`,`isProbeX`,`isProbeY`,`isProbeZ`].map(()=>new Float32Array(i)),s=[];for(let e=0;e<i;e++){let t=r[e],n=Number(t[0])||0,i=Number(t[1])||0,c=Number(t[2])||0;a[e*3]=n,a[e*3+1]=i,a[e*3+2]=c,o.forEach((n,r)=>n[e]=Number(t[3+r])||0),s.push({x:n,y:i,z:c})}let[c,l,u,d,f,p]=o;return{solventCount:t.length,solventArray:z(t),proteinCount:n.length,proteinArray:z(n),activeCount:i,activeArray:a,hitXArray:c,hitYArray:l,hitZArray:u,isProbeXArray:d,isProbeYArray:f,isProbeZArray:p,paths:[[...s].sort((e,t)=>e.x-t.x),[...s].sort((e,t)=>e.y-t.y),[...s].sort((e,t)=>e.z-t.z)]}},[e]);(0,b.useEffect)(()=>{l(0),u.current={globalIdx:0,timer:0}},[e]);let m=(0,b.useMemo)(()=>new s({toneMapped:!1,uniforms:{currentProbePos:{value:new r(0,-999,0)},scanAxis:{value:0},layerThickness:{value:.8},worldSize:{value:.8},colorIdle:{value:new c(`#3a5a78`)},colorScanning:{value:new c(`#ffffff`)},colorL1_Cavity_X:{value:new c(`#4db8ff`)},colorL2_Cavity_Y:{value:new c(`#00F200`)},colorL3_Cavity_Z:{value:new c(`#F3E91F`)},colorL1_Probe:{value:new c(`#DB5BBD`)},colorL2_Probe:{value:new c(`#E16DE1`)},colorL3_Probe:{value:new c(`#ff00ff`)}},vertexShader:B,fragmentShader:V,transparent:!0,depthWrite:!1}),[]);if(d((e,t)=>{if(!i||!p||p.activeCount===0)return;if(o>=3){f.current||(f.current=!0,n?.());return}let s=p.paths[o],c=s[Math.min(u.current.globalIdx,s.length-1)];if(c&&a.current&&(a.current.position.lerp(new r(c.x,c.y,c.z),.5),a.current.rotation.x+=t*2.5,a.current.rotation.y+=t*2.5),a.current&&(m.uniforms.scanAxis.value=o,m.uniforms.currentProbePos.value.copy(a.current.position)),u.current.timer+=t,u.current.timer>.01){let e=Math.max(1,Math.floor(s.length/120));if(u.current.globalIdx+=e,u.current.timer=0,u.current.globalIdx>=s.length){let e=new r().copy(a.current.position);o===0&&(e.x+=1e3),o===1&&(e.y+=1e3),o===2&&(e.z+=1e3),m.uniforms.currentProbePos.value.copy(e),u.current.globalIdx=0,l(e=>e+1)}}}),!i||!p)return null;let h=p.activeCount;return(0,x.jsxs)(`group`,{children:[p.solventCount>0&&(0,x.jsxs)(`points`,{children:[(0,x.jsx)(`bufferGeometry`,{children:(0,x.jsx)(`bufferAttribute`,{attach:`attributes-position`,args:[p.solventArray,3]})}),(0,x.jsx)(`pointsMaterial`,{color:`#88ccff`,size:.4,transparent:!0,opacity:.25,depthWrite:!1})]}),p.proteinCount>0&&(0,x.jsxs)(`points`,{children:[(0,x.jsx)(`bufferGeometry`,{children:(0,x.jsx)(`bufferAttribute`,{attach:`attributes-position`,args:[p.proteinArray,3]})}),(0,x.jsx)(`pointsMaterial`,{color:`#ff9933`,size:.6,transparent:!0,opacity:.75,toneMapped:!1,depthWrite:!1})]}),h>0&&(0,x.jsxs)(`points`,{renderOrder:1,children:[(0,x.jsxs)(`bufferGeometry`,{children:[(0,x.jsx)(`bufferAttribute`,{attach:`attributes-position`,args:[p.activeArray,3]}),(0,x.jsx)(`bufferAttribute`,{attach:`attributes-hitX`,args:[p.hitXArray,1]}),(0,x.jsx)(`bufferAttribute`,{attach:`attributes-hitY`,args:[p.hitYArray,1]}),(0,x.jsx)(`bufferAttribute`,{attach:`attributes-hitZ`,args:[p.hitZArray,1]}),(0,x.jsx)(`bufferAttribute`,{attach:`attributes-isProbeX`,args:[p.isProbeXArray,1]}),(0,x.jsx)(`bufferAttribute`,{attach:`attributes-isProbeY`,args:[p.isProbeYArray,1]}),(0,x.jsx)(`bufferAttribute`,{attach:`attributes-isProbeZ`,args:[p.isProbeZArray,1]})]}),(0,x.jsx)(`primitive`,{object:m,attach:`material`})]}),o<3&&h>0&&(0,x.jsxs)(`group`,{ref:a,children:[(0,x.jsxs)(`mesh`,{children:[(0,x.jsx)(`sphereGeometry`,{args:[1.4,16,16]}),(0,x.jsx)(`meshBasicMaterial`,{color:`#ffffff`,wireframe:!0,transparent:!0,opacity:.4,depthTest:!1})]}),(0,x.jsxs)(`mesh`,{children:[(0,x.jsx)(`sphereGeometry`,{args:[.3,8,8]}),(0,x.jsx)(`meshBasicMaterial`,{color:`#ff33cc`,depthTest:!1})]})]})]})}function U(e,t,n){let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)}var W=`
  uniform float worldSize;
  uniform float uSize;
  attribute float isProbeZ;
  varying float vIsProbeZ;
  void main() {
    vIsProbeZ = isProbeZ;
    vec4 worldPosition = modelMatrix * vec4(position, 1.0);
    vec4 mvPosition = viewMatrix * worldPosition;
    float sizeAttenuation = 450.0 / max(-mvPosition.z, 0.1);
    gl_PointSize = (isProbeZ > 0.5) ? (worldSize * uSize * sizeAttenuation) : 0.0;
    gl_Position = projectionMatrix * mvPosition;
  }
`,G=`
  uniform vec3 startColor;
  uniform vec3 targetColor;
  uniform float uColorProgress;
  varying float vIsProbeZ;
  void main() {
    if (vIsProbeZ < 0.5) discard;
    vec3 finalColor = mix(startColor, targetColor, uColorProgress);
    gl_FragColor = vec4(finalColor, 1.0);
  }
`;function K({algoData:e,meshData:t,onFinish:n}){let[r,i]=(0,b.useState)(0),[a,l]=(0,b.useState)(!1),u=(0,b.useRef)(),f=(0,b.useRef)(),p=(0,b.useRef)(),g=(0,b.useRef)(!1);(0,b.useEffect)(()=>{i(0),l(!1),g.current=!1;let e=setTimeout(()=>l(!0),800);return()=>clearTimeout(e)},[t]);let _=(0,b.useMemo)(()=>{if(!e||!e.voxels)return null;let t=e.voxels.active_voxels||[],n=t.length,r=new Float32Array(n*3),i=new Float32Array(n);for(let e=0;e<n;e++){let n=t[e];r[e*3]=Number(n[0])||0,r[e*3+1]=Number(n[1])||0,r[e*3+2]=Number(n[2])||0,i[e]=Number(n[8])||0}return{activeCount:n,activeArray:r,isProbeZArray:i}},[e]),v=(0,b.useMemo)(()=>{if(!t||!t.vertices||t.vertices.length===0)return null;let e=new o;e.setAttribute(`position`,new m(new Float32Array(t.vertices.flat()),3)),e.setIndex(new m(new Uint16Array(t.faces.flat()),1)),e=h(e,1e-4),e.computeVertexNormals();let n=e.getAttribute(`position`),r=new Float32Array(n.count*3);for(let e=0;e<n.count;e++){let t=n.getX(e),i=n.getY(e),a=n.getZ(e);r[e*3]=Math.round(t/1)*1*.95+t*.05,r[e*3+1]=Math.round(i/1)*1*.95+i*.05,r[e*3+2]=Math.round(a/1)*1*.95+a*.05}return e.setAttribute(`voxelPosition`,new m(r,3)),e},[t]),y=(0,b.useMemo)(()=>new s({uniforms:{uSize:{value:.8},worldSize:{value:.8},startColor:{value:new c(`#eabded`)},targetColor:{value:new c(`#ffcceb`)},uColorProgress:{value:0}},vertexShader:W,fragmentShader:G,transparent:!0,depthWrite:!1,depthTest:!1}),[]),S=(0,b.useMemo)(()=>({uMorphProgress:{value:0}}),[]),C=(0,b.useMemo)(()=>({voxel:new c(`#ffcceb`),smooth:new c(`#f7a6de`),voxelEmissive:new c(`#7a2963`),smoothEmissive:new c(`#591a45`),current:new c,currentEmissive:new c}),[]);return d((e,t)=>{if(!a||r>=1)return;let o=Math.min(r+t*.25,1);i(o),o>=1&&!g.current&&(g.current=!0,n?.());let s=o<.2,c=Math.min(o*5,1);if(u.current&&(u.current.uniforms.uSize.value=.8+c*1.5,u.current.uniforms.uColorProgress.value=c),f.current&&p.current){let e=Math.max(0,Math.min((o-.2)/.6,1));S.uMorphProgress.value=e,C.current.lerpColors(C.voxel,C.smooth,U(.2,.8,e)),f.current.color.copy(C.current),C.currentEmissive.lerpColors(C.voxelEmissive,C.smoothEmissive,U(.4,.9,e)),f.current.emissive.copy(C.currentEmissive),f.current.opacity=s?0:1-e*.15,f.current.roughness=.9-e**2*.6}}),(0,x.jsxs)(`group`,{children:[_&&_.activeCount>0&&r<.2&&(0,x.jsxs)(`points`,{renderOrder:999,children:[(0,x.jsxs)(`bufferGeometry`,{children:[(0,x.jsx)(`bufferAttribute`,{attach:`attributes-position`,args:[_.activeArray,3]}),(0,x.jsx)(`bufferAttribute`,{attach:`attributes-isProbeZ`,args:[_.isProbeZArray,1]})]}),(0,x.jsx)(`primitive`,{object:y,attach:`material`,ref:u})]}),v&&(0,x.jsx)(`mesh`,{geometry:v,ref:p,renderOrder:999,children:(0,x.jsx)(`meshPhysicalMaterial`,{ref:f,color:`#ffcceb`,emissive:`#7a2963`,transmission:0,opacity:0,transparent:!0,roughness:.9,thickness:2,depthWrite:!1,depthTest:!1,onBeforeCompile:e=>{e.uniforms.uMorphProgress=S.uMorphProgress,e.vertexShader=e.vertexShader.replace(`#include <common>`,`
      #include <common>
      uniform float uMorphProgress;
      attribute vec3 voxelPosition;
      `),e.vertexShader=e.vertexShader.replace(`#include <begin_vertex>`,`
      float morphEased = smoothstep(0.0, 1.0, uMorphProgress);
      vec3 transformed = mix(voxelPosition, position, morphEased);
      `),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`
      #include <common>
      uniform float uMorphProgress;
      `),e.fragmentShader=e.fragmentShader.replace(`#include <normal_fragment_begin>`,`
      #include <normal_fragment_begin>

      vec3 fdx = dFdx( vViewPosition );
      vec3 fdy = dFdy( vViewPosition );
      vec3 myFlatNormal = cross( fdx, fdy );

      if (length(myFlatNormal) > 1e-5) {
        myFlatNormal = normalize( myFlatNormal ) * (gl_FrontFacing ? 1.0 : -1.0);
        float normalEased = smoothstep(0.0, 0.6, uMorphProgress);
        normal = normalize( mix( myFlatNormal, normal, normalEased ) );
      }
      `)}})})]})}var q=e=>e===5?3e3:1500;function J(e,t=2){if(!e||e.length===0)return{sizeX:20,sizeY:20,sizeZ:20,cx:0,cy:0,cz:0};let n=9999,r=9999,i=9999,a=-9999,o=-9999,s=-9999;return e.forEach(e=>{let t=e.radius||1.5;n=Math.min(n,e.pos[0]-t),r=Math.min(r,e.pos[1]-t),i=Math.min(i,e.pos[2]-t),a=Math.max(a,e.pos[0]+t),o=Math.max(o,e.pos[1]+t),s=Math.max(s,e.pos[2]+t)}),{sizeX:a-n+t*2,sizeY:o-r+t*2,sizeZ:s-i+t*2,cx:(a+n)/2,cy:(o+r)/2,cz:(s+i)/2}}function Y(){let[e,t]=(0,b.useState)(null),[n,r]=(0,b.useState)(null);return(0,b.useEffect)(()=>{let e=!0;return v().then(n=>e&&t(n)).catch(t=>e&&r(t.toString())),()=>{e=!1}},[]),{data:e,bounds:(0,b.useMemo)(()=>e?.atoms?J(e.atoms):null,[e]),error:n}}function X({phase:e,className:t=``}){return e!==3&&e!==4?null:(0,x.jsx)(`div`,{className:`grid gap-x-5 gap-y-1.5 ${t}`,style:{gridTemplateColumns:e===4?`auto auto`:`auto`},children:y.filter(t=>t.col===1||e===4).map(e=>(0,x.jsxs)(`div`,{className:`flex items-center gap-2`,style:{gridRow:e.row,gridColumn:e.col},children:[(0,x.jsx)(`span`,{className:`w-3.5 h-3.5 rounded-sm shrink-0`,style:{background:e.color}}),e.label]},e.label))})}function Z({data:e,bounds:t,phase:n,phase1Opts:r={vdw:!0,ses:!0},onFinish:i,interactive:o=!0,frameloop:s=`always`}){let c=(0,b.useRef)({progress:0});return(0,x.jsxs)(p,{camera:{position:[0,0,75],fov:45},frameloop:s,children:[(0,x.jsx)(`color`,{attach:`background`,args:[`#030508`]}),o&&(0,x.jsx)(_,{makeDefault:!0}),(0,x.jsx)(`ambientLight`,{intensity:.6*Math.PI}),(0,x.jsx)(`directionalLight`,{position:[20,20,20],intensity:1.5*Math.PI}),(0,x.jsx)(`directionalLight`,{position:[-20,-10,-20],intensity:.8*Math.PI,color:`#00f0ff`}),(0,x.jsx)(`pointLight`,{position:[0,20,0],intensity:.8*Math.PI,decay:0,color:`#ffffff`}),(0,x.jsx)(b.Suspense,{fallback:null,children:(0,x.jsxs)(`group`,{position:[0,0,0],children:[t&&(n===2||n===3||n===4)&&(0,x.jsx)(`group`,{position:[t.cx,t.cy,t.cz],children:(0,x.jsx)(`boxHelper`,{args:[new a(new u(t.sizeX,t.sizeY,t.sizeZ))],"material-color":`#ffee00`,renderOrder:-1})}),(0,x.jsx)(C,{atoms:e.atoms,visible:n===1&&r.vdw||n===2||n===3,dimmed:n===2||n===3}),(0,x.jsx)(E,{probePath:e.probe_path,visible:n===1,probeProgressRef:c,onFinish:i}),(0,x.jsx)(g,{visible:n===1&&r.ses||n===5,probeProgressRef:c,phase:n}),(0,x.jsx)(j,{visible:n===2,bounds:t,onFinish:i}),(0,x.jsx)(R,{algoData:e.algo_data,phase:n,bounds:t,onFinish:i}),(0,x.jsx)(H,{algoData:e.algo_data,phase:n,onFinish:i}),n===5&&(0,x.jsx)(K,{algoData:e.algo_data,meshData:e.algo_data.pocket_mesh,onFinish:i})]})})]})}export{Y as i,Z as n,q as r,X as t};