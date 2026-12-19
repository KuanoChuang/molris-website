import{At as e,d as t,gt as n,h as r}from"./SafeCanvas-BqJa1BFg.js";import{i}from"./Sesview-Bd2eW-dz.js";function a(n,r,i){let a=n.attributes.position,o=n.index?n.index.array:Array.from({length:a.count},(e,t)=>t),s=[],c=new e;for(let e=0;e<o.length;e+=3)for(let t=0;t<3;t++)if(c.fromBufferAttribute(a,o[e+t]),c.distanceTo(r)<=i){s.push(o[e],o[e+1],o[e+2]);break}let l=new t;return l.setAttribute(`position`,a),l.setIndex(s),l.computeVertexNormals(),l}function o(e,t=0){let n=e.clone();n.deleteAttribute(`normal`);let r=i(n,.001);return s(r),t&&c(r,t),r.computeVertexNormals(),r}function s(e){let t=e.attributes.position.array,n=e.index.array,r=0;for(let e=0;e<n.length;e+=3){let i=n[e]*3,a=n[e+1]*3,o=n[e+2]*3;r+=t[i]*(t[a+1]*t[o+2]-t[a+2]*t[o+1])-t[i+1]*(t[a]*t[o+2]-t[a+2]*t[o])+t[i+2]*(t[a]*t[o+1]-t[a+1]*t[o])}if(r<0){for(let e=0;e<n.length;e+=3){let t=n[e+1];n[e+1]=n[e+2],n[e+2]=t}e.index.needsUpdate=!0}}function c(e,t,n=.5,r=-.53){let i=e.attributes.position,a=e.index.array,o=i.count,s=new Uint32Array(o);for(let e=0;e<a.length;e+=3)s[a[e]]+=2,s[a[e+1]]+=2,s[a[e+2]]+=2;let c=new Uint32Array(o+1);for(let e=0;e<o;e++)c[e+1]=c[e]+s[e];let l=new Uint32Array(c[o]),u=c.slice(0,o);for(let e=0;e<a.length;e+=3){let t=a[e],n=a[e+1],r=a[e+2];l[u[t]++]=n,l[u[t]++]=r,l[u[n]++]=t,l[u[n]++]=r,l[u[r]++]=t,l[u[r]++]=n}let d=i.array,f=new Float32Array(d.length),p=e=>{for(let t=0;t<o;t++){let n=0,r=0,i=0,a=c[t],o=c[t+1];for(let e=a;e<o;e++){let t=l[e]*3;n+=d[t],r+=d[t+1],i+=d[t+2]}let s=o-a||1,u=t*3;f[u]=d[u]+e*(n/s-d[u]),f[u+1]=d[u+1]+e*(r/s-d[u+1]),f[u+2]=d[u+2]+e*(i/s-d[u+2])}d.set(f)};for(let e=0;e<t;e++)p(n),p(r);i.needsUpdate=!0}var l={body:`#1C7FA0`,edge:`#67E8F9`,sheen:`#C9F6FF`},u={body:`#8E2AA8`,edge:`#F0ABFC`,sheen:`#FDF4FF`},d={body:`#A3801B`,edge:`#FDE047`,sheen:`#FEFCE8`};function f({centre:t=new e,radius:i=1e6,strength:a=1,body:o=l.body,edge:s=l.edge,sheen:c=l.sheen}={}){return new n({transparent:!0,depthWrite:!1,side:2,uniforms:{uBody:{value:new r(o)},uEdge:{value:new r(s)},uSheen:{value:new r(c)},uLight:{value:new e(40,60,90).normalize()},uCentre:{value:t},uRadius:{value:i},uStrength:{value:a}},vertexShader:`
      varying vec3 vN;
      varying vec3 vV;
      varying vec3 vObj;
      void main() {
        vObj = position;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vN = normalMatrix * normal;
        vV = -mv.xyz;
        gl_Position = projectionMatrix * mv;
      }
    `,fragmentShader:`
      uniform vec3 uBody;
      uniform vec3 uEdge;
      uniform vec3 uSheen;
      uniform vec3 uLight;
      uniform vec3 uCentre;
      uniform float uRadius;
      uniform float uStrength;
      varying vec3 vN;
      varying vec3 vV;
      varying vec3 vObj;
      void main() {
        vec3 n = normalize(vN);
        vec3 v = normalize(vV);
        if (!gl_FrontFacing) n = -n;
        float ndv = clamp(dot(n, v), 0.0, 1.0);
        float fres = pow(1.0 - ndv, 2.6);
        float diff = 0.55 + 0.45 * max(dot(n, uLight), 0.0);
        float spec = pow(max(dot(n, normalize(uLight + v)), 0.0), 48.0);
        vec3 col = uBody * diff + uEdge * fres * 0.6 + uSheen * spec * 0.6;
        float a = 0.17 + fres * 0.28 + spec * 0.3;
        if (!gl_FrontFacing) a *= 0.5;
        float d = length(vObj - uCentre);
        a *= 1.0 - smoothstep(uRadius * 0.65, uRadius, d);
        gl_FragColor = vec4(col, a * uStrength);
      }
    `})}export{o as a,a as i,u as n,f as r,d as t};