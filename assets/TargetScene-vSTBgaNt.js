import{S as e,h as t,y as n}from"./index-B7V11IYD.js";import{G as r,Tt as i,V as a,_t as o,bt as s,c,ct as l,et as u,f as d,ft as f,i as p,l as m,m as h,n as g,nt as _,rt as v,t as y,tt as b,u as x,ut as S,wt as C,x as w}from"./SafeCanvas-BpctkeQO.js";import{i as T,t as E}from"./Sesview-CbfAH8p1.js";import{t as D}from"./targetAssets-DPUthLiZ.js";import{l as O}from"./content-DEBYQk0S.js";function k(){return k=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},k.apply(null,arguments)}var ee=Object.defineProperty,A=(e,t,n)=>t in e?ee(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n,j=(e,t,n)=>(A(e,typeof t==`symbol`?t:t+``,n),n),M=class{constructor(){j(this,`_listeners`)}addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let n=this._listeners[e];if(n!==void 0){let e=n.indexOf(t);e!==-1&&n.splice(e,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let n=t.slice(0);for(let t=0,r=n.length;t<r;t++)n[t].call(this,e);e.target=null}}},N=Object.defineProperty,te=(e,t,n)=>t in e?N(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n,P=(e,t,n)=>(te(e,typeof t==`symbol`?t:t+``,n),n),F=new S,ne=new v,re=Math.cos(Math.PI/180*70),ie=(e,t)=>(e%t+t)%t,I=class extends M{constructor(e,t){super(),P(this,`object`),P(this,`domElement`),P(this,`enabled`,!0),P(this,`target`,new i),P(this,`minDistance`,0),P(this,`maxDistance`,1/0),P(this,`minZoom`,0),P(this,`maxZoom`,1/0),P(this,`minPolarAngle`,0),P(this,`maxPolarAngle`,Math.PI),P(this,`minAzimuthAngle`,-1/0),P(this,`maxAzimuthAngle`,1/0),P(this,`enableDamping`,!1),P(this,`dampingFactor`,.05),P(this,`enableZoom`,!0),P(this,`zoomSpeed`,1),P(this,`enableRotate`,!0),P(this,`rotateSpeed`,1),P(this,`enablePan`,!0),P(this,`panSpeed`,1),P(this,`screenSpacePanning`,!0),P(this,`keyPanSpeed`,7),P(this,`zoomToCursor`,!1),P(this,`autoRotate`,!1),P(this,`autoRotateSpeed`,2),P(this,`reverseOrbit`,!1),P(this,`reverseHorizontalOrbit`,!1),P(this,`reverseVerticalOrbit`,!1),P(this,`keys`,{LEFT:`ArrowLeft`,UP:`ArrowUp`,RIGHT:`ArrowRight`,BOTTOM:`ArrowDown`}),P(this,`mouseButtons`,{LEFT:a.ROTATE,MIDDLE:a.DOLLY,RIGHT:a.PAN}),P(this,`touches`,{ONE:s.ROTATE,TWO:s.DOLLY_PAN}),P(this,`target0`),P(this,`position0`),P(this,`zoom0`),P(this,`_domElementKeyEvents`,null),P(this,`getPolarAngle`),P(this,`getAzimuthalAngle`),P(this,`setPolarAngle`),P(this,`setAzimuthalAngle`),P(this,`getDistance`),P(this,`getZoomScale`),P(this,`listenToKeyEvents`),P(this,`stopListenToKeyEvents`),P(this,`saveState`),P(this,`reset`),P(this,`update`),P(this,`connect`),P(this,`dispose`),P(this,`dollyIn`),P(this,`dollyOut`),P(this,`getScale`),P(this,`setScale`),this.object=e,this.domElement=t,this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this.getPolarAngle=()=>m.phi,this.getAzimuthalAngle=()=>m.theta,this.setPolarAngle=e=>{let t=ie(e,2*Math.PI),r=m.phi;r<0&&(r+=2*Math.PI),t<0&&(t+=2*Math.PI);let i=Math.abs(t-r);2*Math.PI-i<i&&(t<r?t+=2*Math.PI:r+=2*Math.PI),h.phi=t-r,n.update()},this.setAzimuthalAngle=e=>{let t=ie(e,2*Math.PI),r=m.theta;r<0&&(r+=2*Math.PI),t<0&&(t+=2*Math.PI);let i=Math.abs(t-r);2*Math.PI-i<i&&(t<r?t+=2*Math.PI:r+=2*Math.PI),h.theta=t-r,n.update()},this.getDistance=()=>n.object.position.distanceTo(n.target),this.listenToKeyEvents=e=>{e.addEventListener(`keydown`,Se),this._domElementKeyEvents=e},this.stopListenToKeyEvents=()=>{this._domElementKeyEvents.removeEventListener(`keydown`,Se),this._domElementKeyEvents=null},this.saveState=()=>{n.target0.copy(n.target),n.position0.copy(n.object.position),n.zoom0=n.object.zoom},this.reset=()=>{n.target.copy(n.target0),n.object.position.copy(n.position0),n.object.zoom=n.zoom0,n.object.updateProjectionMatrix(),n.dispatchEvent(r),n.update(),f=d.NONE},this.update=(()=>{let t=new i,a=new i(0,1,0),o=new l().setFromUnitVectors(e.up,a),s=o.clone().invert(),c=new i,u=new l,y=2*Math.PI;return function(){let l=n.object.position;o.setFromUnitVectors(e.up,a),s.copy(o).invert(),t.copy(l).sub(n.target),t.applyQuaternion(o),m.setFromVector3(t),n.autoRotate&&f===d.NONE&&L(te()),n.enableDamping?(m.theta+=h.theta*n.dampingFactor,m.phi+=h.phi*n.dampingFactor):(m.theta+=h.theta,m.phi+=h.phi);let x=n.minAzimuthAngle,S=n.maxAzimuthAngle;isFinite(x)&&isFinite(S)&&(x<-Math.PI?x+=y:x>Math.PI&&(x-=y),S<-Math.PI?S+=y:S>Math.PI&&(S-=y),x<=S?m.theta=Math.max(x,Math.min(S,m.theta)):m.theta=m.theta>(x+S)/2?Math.max(x,m.theta):Math.min(S,m.theta)),m.phi=Math.max(n.minPolarAngle,Math.min(n.maxPolarAngle,m.phi)),m.makeSafe(),n.enableDamping===!0?n.target.addScaledVector(v,n.dampingFactor):n.target.add(v),n.zoomToCursor&&j||n.object.isOrthographicCamera?m.radius=G(m.radius):m.radius=G(m.radius*g),t.setFromSpherical(m),t.applyQuaternion(s),l.copy(n.target).add(t),n.object.matrixAutoUpdate||n.object.updateMatrix(),n.object.lookAt(n.target),n.enableDamping===!0?(h.theta*=1-n.dampingFactor,h.phi*=1-n.dampingFactor,v.multiplyScalar(1-n.dampingFactor)):(h.set(0,0,0),v.set(0,0,0));let C=!1;if(n.zoomToCursor&&j){let r=null;if(n.object instanceof _&&n.object.isPerspectiveCamera){let e=t.length();r=G(e*g);let i=e-r;n.object.position.addScaledVector(ee,i),n.object.updateMatrixWorld()}else if(n.object.isOrthographicCamera){let e=new i(A.x,A.y,0);e.unproject(n.object),n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/g)),n.object.updateProjectionMatrix(),C=!0;let a=new i(A.x,A.y,0);a.unproject(n.object),n.object.position.sub(a).add(e),n.object.updateMatrixWorld(),r=t.length()}else console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled.`),n.zoomToCursor=!1;r!==null&&(n.screenSpacePanning?n.target.set(0,0,-1).transformDirection(n.object.matrix).multiplyScalar(r).add(n.object.position):(F.origin.copy(n.object.position),F.direction.set(0,0,-1).transformDirection(n.object.matrix),Math.abs(n.object.up.dot(F.direction))<re?e.lookAt(n.target):(ne.setFromNormalAndCoplanarPoint(n.object.up,n.target),F.intersectPlane(ne,n.target))))}else n.object instanceof b&&n.object.isOrthographicCamera&&(C=g!==1,C&&(n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/g)),n.object.updateProjectionMatrix()));return g=1,j=!1,C||c.distanceToSquared(n.object.position)>p||8*(1-u.dot(n.object.quaternion))>p?(n.dispatchEvent(r),c.copy(n.object.position),u.copy(n.object.quaternion),C=!1,!0):!1}})(),this.connect=e=>{n.domElement=e,n.domElement.style.touchAction=`none`,n.domElement.addEventListener(`contextmenu`,Te),n.domElement.addEventListener(`pointerdown`,ve),n.domElement.addEventListener(`pointercancel`,$),n.domElement.addEventListener(`wheel`,xe)},this.dispose=()=>{var e,t,r,i,a,o;n.domElement&&(n.domElement.style.touchAction=`auto`),(e=n.domElement)==null||e.removeEventListener(`contextmenu`,Te),(t=n.domElement)==null||t.removeEventListener(`pointerdown`,ve),(r=n.domElement)==null||r.removeEventListener(`pointercancel`,$),(i=n.domElement)==null||i.removeEventListener(`wheel`,xe),(a=n.domElement)==null||a.ownerDocument.removeEventListener(`pointermove`,Q),(o=n.domElement)==null||o.ownerDocument.removeEventListener(`pointerup`,$),n._domElementKeyEvents!==null&&n._domElementKeyEvents.removeEventListener(`keydown`,Se)};let n=this,r={type:`change`},c={type:`start`},u={type:`end`},d={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},f=d.NONE,p=1e-6,m=new o,h=new o,g=1,v=new i,y=new C,x=new C,S=new C,w=new C,T=new C,E=new C,D=new C,O=new C,k=new C,ee=new i,A=new C,j=!1,M=[],N={};function te(){return 2*Math.PI/60/60*n.autoRotateSpeed}function I(){return .95**n.zoomSpeed}function L(e){n.reverseOrbit||n.reverseHorizontalOrbit?h.theta+=e:h.theta-=e}function ae(e){n.reverseOrbit||n.reverseVerticalOrbit?h.phi+=e:h.phi-=e}let R=(()=>{let e=new i;return function(t,n){e.setFromMatrixColumn(n,0),e.multiplyScalar(-t),v.add(e)}})(),z=(()=>{let e=new i;return function(t,r){n.screenSpacePanning===!0?e.setFromMatrixColumn(r,1):(e.setFromMatrixColumn(r,0),e.crossVectors(n.object.up,e)),e.multiplyScalar(t),v.add(e)}})(),B=(()=>{let e=new i;return function(t,r){let i=n.domElement;if(i&&n.object instanceof _&&n.object.isPerspectiveCamera){let a=n.object.position;e.copy(a).sub(n.target);let o=e.length();o*=Math.tan(n.object.fov/2*Math.PI/180),R(2*t*o/i.clientHeight,n.object.matrix),z(2*r*o/i.clientHeight,n.object.matrix)}else i&&n.object instanceof b&&n.object.isOrthographicCamera?(R(t*(n.object.right-n.object.left)/n.object.zoom/i.clientWidth,n.object.matrix),z(r*(n.object.top-n.object.bottom)/n.object.zoom/i.clientHeight,n.object.matrix)):(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - pan disabled.`),n.enablePan=!1)}})();function V(e){n.object instanceof _&&n.object.isPerspectiveCamera||n.object instanceof b&&n.object.isOrthographicCamera?g=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),n.enableZoom=!1)}function H(e){V(g/e)}function U(e){V(g*e)}function W(e){if(!n.zoomToCursor||!n.domElement)return;j=!0;let t=n.domElement.getBoundingClientRect(),r=e.clientX-t.left,i=e.clientY-t.top,a=t.width,o=t.height;A.x=r/a*2-1,A.y=-(i/o)*2+1,ee.set(A.x,A.y,1).unproject(n.object).sub(n.object.position).normalize()}function G(e){return Math.max(n.minDistance,Math.min(n.maxDistance,e))}function K(e){y.set(e.clientX,e.clientY)}function q(e){W(e),D.set(e.clientX,e.clientY)}function oe(e){w.set(e.clientX,e.clientY)}function J(e){x.set(e.clientX,e.clientY),S.subVectors(x,y).multiplyScalar(n.rotateSpeed);let t=n.domElement;t&&(L(2*Math.PI*S.x/t.clientHeight),ae(2*Math.PI*S.y/t.clientHeight)),y.copy(x),n.update()}function se(e){O.set(e.clientX,e.clientY),k.subVectors(O,D),k.y>0?H(I()):k.y<0&&U(I()),D.copy(O),n.update()}function ce(e){T.set(e.clientX,e.clientY),E.subVectors(T,w).multiplyScalar(n.panSpeed),B(E.x,E.y),w.copy(T),n.update()}function le(e){W(e),e.deltaY<0?U(I()):e.deltaY>0&&H(I()),n.update()}function ue(e){let t=!1;switch(e.code){case n.keys.UP:B(0,n.keyPanSpeed),t=!0;break;case n.keys.BOTTOM:B(0,-n.keyPanSpeed),t=!0;break;case n.keys.LEFT:B(n.keyPanSpeed,0),t=!0;break;case n.keys.RIGHT:B(-n.keyPanSpeed,0),t=!0}t&&(e.preventDefault(),n.update())}function Y(){if(M.length==1)y.set(M[0].pageX,M[0].pageY);else{let e=.5*(M[0].pageX+M[1].pageX),t=.5*(M[0].pageY+M[1].pageY);y.set(e,t)}}function de(){if(M.length==1)w.set(M[0].pageX,M[0].pageY);else{let e=.5*(M[0].pageX+M[1].pageX),t=.5*(M[0].pageY+M[1].pageY);w.set(e,t)}}function X(){let e=M[0].pageX-M[1].pageX,t=M[0].pageY-M[1].pageY,n=Math.sqrt(e*e+t*t);D.set(0,n)}function fe(){n.enableZoom&&X(),n.enablePan&&de()}function pe(){n.enableZoom&&X(),n.enableRotate&&Y()}function me(e){if(M.length==1)x.set(e.pageX,e.pageY);else{let t=ke(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);x.set(n,r)}S.subVectors(x,y).multiplyScalar(n.rotateSpeed);let t=n.domElement;t&&(L(2*Math.PI*S.x/t.clientHeight),ae(2*Math.PI*S.y/t.clientHeight)),y.copy(x)}function Z(e){if(M.length==1)T.set(e.pageX,e.pageY);else{let t=ke(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);T.set(n,r)}E.subVectors(T,w).multiplyScalar(n.panSpeed),B(E.x,E.y),w.copy(T)}function he(e){let t=ke(e),r=e.pageX-t.x,i=e.pageY-t.y,a=Math.sqrt(r*r+i*i);O.set(0,a),k.set(0,(O.y/D.y)**+n.zoomSpeed),H(k.y),D.copy(O)}function ge(e){n.enableZoom&&he(e),n.enablePan&&Z(e)}function _e(e){n.enableZoom&&he(e),n.enableRotate&&me(e)}function ve(e){var t,r;n.enabled!==!1&&(M.length===0&&((t=n.domElement)==null||t.ownerDocument.addEventListener(`pointermove`,Q),(r=n.domElement)==null||r.ownerDocument.addEventListener(`pointerup`,$)),Ee(e),e.pointerType===`touch`?Ce(e):ye(e))}function Q(e){n.enabled!==!1&&(e.pointerType===`touch`?we(e):be(e))}function $(e){var t,r,i;De(e),M.length===0&&((t=n.domElement)==null||t.releasePointerCapture(e.pointerId),(r=n.domElement)==null||r.ownerDocument.removeEventListener(`pointermove`,Q),(i=n.domElement)==null||i.ownerDocument.removeEventListener(`pointerup`,$)),n.dispatchEvent(u),f=d.NONE}function ye(e){let t;switch(e.button){case 0:t=n.mouseButtons.LEFT;break;case 1:t=n.mouseButtons.MIDDLE;break;case 2:t=n.mouseButtons.RIGHT;break;default:t=-1}switch(t){case a.DOLLY:if(n.enableZoom===!1)return;q(e),f=d.DOLLY;break;case a.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(n.enablePan===!1)return;oe(e),f=d.PAN}else{if(n.enableRotate===!1)return;K(e),f=d.ROTATE}break;case a.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(n.enableRotate===!1)return;K(e),f=d.ROTATE}else{if(n.enablePan===!1)return;oe(e),f=d.PAN}break;default:f=d.NONE}f!==d.NONE&&n.dispatchEvent(c)}function be(e){if(n.enabled!==!1)switch(f){case d.ROTATE:if(n.enableRotate===!1)return;J(e);break;case d.DOLLY:if(n.enableZoom===!1)return;se(e);break;case d.PAN:if(n.enablePan===!1)return;ce(e)}}function xe(e){n.enabled===!1||n.enableZoom===!1||f!==d.NONE&&f!==d.ROTATE||(e.preventDefault(),n.dispatchEvent(c),le(e),n.dispatchEvent(u))}function Se(e){n.enabled!==!1&&n.enablePan!==!1&&ue(e)}function Ce(e){switch(Oe(e),M.length){case 1:switch(n.touches.ONE){case s.ROTATE:if(n.enableRotate===!1)return;Y(),f=d.TOUCH_ROTATE;break;case s.PAN:if(n.enablePan===!1)return;de(),f=d.TOUCH_PAN;break;default:f=d.NONE}break;case 2:switch(n.touches.TWO){case s.DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;fe(),f=d.TOUCH_DOLLY_PAN;break;case s.DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;pe(),f=d.TOUCH_DOLLY_ROTATE;break;default:f=d.NONE}break;default:f=d.NONE}f!==d.NONE&&n.dispatchEvent(c)}function we(e){switch(Oe(e),f){case d.TOUCH_ROTATE:if(n.enableRotate===!1)return;me(e),n.update();break;case d.TOUCH_PAN:if(n.enablePan===!1)return;Z(e),n.update();break;case d.TOUCH_DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;ge(e),n.update();break;case d.TOUCH_DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;_e(e),n.update();break;default:f=d.NONE}}function Te(e){n.enabled!==!1&&e.preventDefault()}function Ee(e){M.push(e)}function De(e){delete N[e.pointerId];for(let t=0;t<M.length;t++)if(M[t].pointerId==e.pointerId){M.splice(t,1);return}}function Oe(e){let t=N[e.pointerId];t===void 0&&(t=new C,N[e.pointerId]=t),t.set(e.pageX,e.pageY)}function ke(e){let t=e.pointerId===M[0].pointerId?M[1]:M[0];return N[t.pointerId]}this.dollyIn=(e=I())=>{U(e),n.update()},this.dollyOut=(e=I())=>{H(e),n.update()},this.getScale=()=>g,this.setScale=e=>{V(e),n.update()},this.getZoomScale=()=>I(),t!==void 0&&this.connect(t),this.update()}},L=e(n()),ae=L.forwardRef(({makeDefault:e,camera:t,regress:n,domElement:r,enableDamping:i=!0,keyEvents:a=!1,onChange:o,onStart:s,onEnd:c,...l},u)=>{let d=p(e=>e.invalidate),f=p(e=>e.camera),m=p(e=>e.gl),h=p(e=>e.events),_=p(e=>e.setEvents),v=p(e=>e.set),y=p(e=>e.get),b=p(e=>e.performance),x=t||f,S=r||h.connected||m.domElement,C=L.useMemo(()=>new I(x),[x]);return g(()=>{C.enabled&&C.update()},-1),L.useEffect(()=>(a&&C.connect(a===!0?S:a),C.connect(S),()=>void C.dispose()),[a,S,n,C,d]),L.useEffect(()=>{let e=e=>{d(),n&&b.regress(),o&&o(e)},t=e=>{s&&s(e)},r=e=>{c&&c(e)};return C.addEventListener(`change`,e),C.addEventListener(`start`,t),C.addEventListener(`end`,r),()=>{C.removeEventListener(`start`,t),C.removeEventListener(`end`,r),C.removeEventListener(`change`,e)}},[o,s,c,C,d,_]),L.useEffect(()=>{if(e){let e=y().controls;return v({controls:C}),()=>v({controls:e})}},[e,C]),L.createElement(`primitive`,k({ref:u,object:C,enableDamping:i},l))}),R=t(),z={O:`#ff3333`,N:`#3333ff`,S:`#ffcc33`,H:`#ffffff`,C:`#33ff33`};function B({atoms:e,visible:t,dimmed:n=!1}){let r=(0,L.useRef)(),i=(0,L.useMemo)(()=>new u,[]);return(0,L.useLayoutEffect)(()=>{r.current&&e&&e.length!==0&&(e.forEach((e,t)=>{i.position.set(...e.pos),i.scale.setScalar(e.radius*.9),i.updateMatrix(),r.current.setMatrixAt(t,i.matrix);let n=new h(z[e.type]??`#cccccc`);n.multiplyScalar(.4),r.current.setColorAt(t,n)}),r.current.instanceMatrix.needsUpdate=!0,r.current.instanceColor&&(r.current.instanceColor.needsUpdate=!0))},[e,t,i]),!t||!e||e.length===0?null:(0,R.jsxs)(`instancedMesh`,{ref:r,args:[void 0,void 0,e.length],children:[(0,R.jsx)(`sphereGeometry`,{args:[1,16,16]}),n?(0,R.jsx)(`meshBasicMaterial`,{transparent:!0,opacity:.15,depthWrite:!1}):(0,R.jsx)(`meshPhongMaterial`,{shininess:30,specular:`#444444`,transparent:!1,opacity:1,depthWrite:!0})]})}var V=1.4,H=4;function U({probePath:e,visible:t,probeProgressRef:n,onFinish:r}){let a=(0,L.useMemo)(()=>{if(!e||e.length<2)return null;let t=e.map(e=>new i(e[0],e[1],e[2]));return new d(t,!1,`centripetal`,.2)},[e]);return!t||!a?null:(0,R.jsx)(`group`,{children:(0,R.jsx)(W,{curve:a,radius:V,probeProgressRef:n,onFinish:r})})}function W({curve:e,radius:t,probeProgressRef:n,onFinish:r}){let i=(0,L.useRef)(),a=(0,L.useRef)(!1),[o,s]=(0,L.useState)(!1),c=(0,L.useRef)(0);return(0,L.useEffect)(()=>{a.current=!1,c.current=0,n?.current&&(n.current.progress=0)},[n]),g((t,o)=>{if(!i.current||!e)return;a.current||(c.current+=o);let l=c.current/H;l>=1&&(l=1,a.current||(a.current=!0,s(!0),r?.()));let u=e.getPointAt(l);i.current.position.copy(u),n?.current&&(n.current.progress=l,n.current.currentY=u.y)}),o?null:(0,R.jsxs)(`mesh`,{ref:i,children:[(0,R.jsx)(`sphereGeometry`,{args:[t,16,16]}),(0,R.jsx)(`meshBasicMaterial`,{color:`#ffffff`,wireframe:!0,transparent:!0,opacity:.8,depthTest:!1})]})}var G=4,K={vertexShader:`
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
  `};function q(e,t){let n=[],r=e.sizeX/2,i=e.sizeY/2,a=e.sizeZ/2,o=Math.floor(e.sizeX/t),s=Math.floor(e.sizeY/t),c=Math.floor(e.sizeZ/t),l=-(o*t)/2,u=-(s*t)/2,d=-(c*t)/2;for(let e=0;e<=s;e++)for(let i=0;i<=c;i++)n.push(-r,u+e*t,d+i*t,r,u+e*t,d+i*t);for(let e=0;e<=o;e++)for(let r=0;r<=c;r++)n.push(l+e*t,-i,d+r*t,l+e*t,i,d+r*t);for(let e=0;e<=o;e++)for(let r=0;r<=s;r++)n.push(l+e*t,u+r*t,-a,l+e*t,u+r*t,a);let f=new x;return f.setAttribute(`position`,new w(n,3)),f}function oe({visible:e,bounds:t,onFinish:n}){let r=(0,L.useRef)(),a=(0,L.useRef)(),o=(0,L.useRef)(0),s=(0,L.useRef)(!1);(0,L.useEffect)(()=>{e&&(o.current=0,s.current=!1)},[e]);let c=(0,L.useMemo)(()=>t?q(t,2.5):null,[t]),l=(0,L.useMemo)(()=>t?q(t,.5):null,[t]),u=(0,L.useMemo)(()=>t?{uProgress:{value:0},uBoundingBox:{value:new i(t.sizeX,t.sizeY,t.sizeZ)},uLaserColor:{value:new h(`#00c3ff`)},uLaserOpacity:{value:.6},uAfterglowColor:{value:new h(`#004f8c`)},uAfterglowOpacity:{value:.15}}:{},[t]);return g((t,i)=>{e&&(s.current||(o.current+=i/G,o.current>=1&&(o.current=1,s.current=!0,n?.())),r.current&&(r.current.uniforms.uProgress.value=o.current),a.current&&(a.current.uniforms.uProgress.value=o.current))}),!e||!t?null:(0,R.jsxs)(`group`,{position:[t.cx,t.cy,t.cz],children:[(0,R.jsx)(`lineSegments`,{geometry:l,renderOrder:-1,children:(0,R.jsx)(`shaderMaterial`,{ref:r,transparent:!0,depthWrite:!1,blending:1,uniforms:{...u,uBaseColor:{value:new h(`#162233`)},uBaseOpacity:{value:.03}},vertexShader:K.vertexShader,fragmentShader:K.fragmentShader})}),(0,R.jsx)(`lineSegments`,{geometry:c,renderOrder:-1,children:(0,R.jsx)(`shaderMaterial`,{ref:a,transparent:!0,depthWrite:!1,blending:1,uniforms:{...u,uBaseColor:{value:new h(`#1d3b5e`)},uBaseOpacity:{value:.08}},vertexShader:K.vertexShader,fragmentShader:K.fragmentShader})})]})}var J=[`x`,`y`,`z`],se={x:0,y:1,z:2},ce={x:`#4db8ff`,y:`#00F200`,z:`#F3E91F`},le=15,ue=.6;function Y(e,t,n,r){let i=0,a=t-1,o=0;for(;i<=a;){let t=Math.floor((i+a)/2);e[t*3+r]<=n?(o=t+1,i=t+1):a=t-1}return o}function de({algoData:e,phase:t,bounds:n,onFinish:r}){let[i,a]=(0,L.useState)(`x`),o=(0,L.useRef)(),s=(0,L.useRef)(),c=(0,L.useRef)(),l=(0,L.useRef)(),u=(0,L.useRef)({pos:-9999,phase:`scanning`,timer:0}),d=t===3,f=(0,L.useRef)(!1);(0,L.useEffect)(()=>{d&&(a(`x`),u.current={pos:-9999,phase:`scanning`,timer:0},f.current=!1)},[d]);let p=(0,L.useMemo)(()=>{if(!e||!e.voxels||!n)return null;let t=n.cx-n.sizeX/2,r=n.cx+n.sizeX/2,i=n.cy-n.sizeY/2,a=n.cy+n.sizeY/2,o=n.cz-n.sizeZ/2,s=n.cz+n.sizeZ/2,c=(e,n)=>{let c=[];for(let n of e){if(!n)continue;let e=Number(n[0]),l=Number(n[1]),u=Number(n[2]);e>=t&&e<=r&&l>=i&&l<=a&&u>=o&&u<=s&&c.push({x:e,y:l,z:u})}c.sort((e,t)=>e[n]-t[n]);let l=new Float32Array(c.length*3);return c.forEach((e,t)=>{l[t*3]=e.x,l[t*3+1]=e.y,l[t*3+2]=e.z}),{array:l,count:c.length}},l=e.voxels.active_voxels||[],u=e.voxels.solvent||[],d=e.voxels.protein||[];return Object.fromEntries(J.map(e=>[e,{solvent:c(u,e),protein:c(d,e),active:c(l,e)}]))},[e,n]);if((0,L.useEffect)(()=>{o.current?.setDrawRange(0,0),s.current?.setDrawRange(0,0),c.current?.setDrawRange(0,0)},[i]),g((e,t)=>{if(!d||!n||!p)return;let m=J.indexOf(i),h=se[i],g={x:n.cx-n.sizeX/2,y:n.cy-n.sizeY/2,z:n.cz-n.sizeZ/2},_={x:n.cx+n.sizeX/2,y:n.cy+n.sizeY/2,z:n.cz+n.sizeZ/2},v=g[i],y=_[i],b=u.current;if(b.pos===-9999&&(b.pos=v),b.phase===`scanning`){b.pos+=le*t,b.pos>y&&(b.phase=`pausing`,b.timer=0,b.pos=y);let e=l.current;e&&(i===`x`&&(e.position.set(b.pos,n.cy,n.cz),e.rotation.set(0,Math.PI/2,0)),i===`y`&&(e.position.set(n.cx,b.pos,n.cz),e.rotation.set(Math.PI/2,0,0)),i===`z`&&(e.position.set(n.cx,n.cy,b.pos),e.rotation.set(0,0,0)));let r=p[i];o.current?.setDrawRange(0,Y(r.solvent.array,r.solvent.count,b.pos,h)),s.current?.setDrawRange(0,Y(r.protein.array,r.protein.count,b.pos,h)),c.current?.setDrawRange(0,Y(r.active.array,r.active.count,b.pos,h))}else if(b.phase===`pausing`&&(b.timer+=t,b.timer>ue)){if(i===`z`){l.current&&(l.current.visible=!1),f.current||(f.current=!0,r?.());return}b.phase=`scanning`;let e=J[(m+1)%3];b.pos=g[e],a(e)}}),!d||!p)return null;let m=p[i],h={x:[n.sizeZ,n.sizeY],y:[n.sizeX,n.sizeZ],z:[n.sizeX,n.sizeY]}[i];return(0,R.jsxs)(`group`,{children:[(0,R.jsxs)(`points`,{children:[(0,R.jsx)(`bufferGeometry`,{ref:o,children:(0,R.jsx)(`bufferAttribute`,{attach:`attributes-position`,args:[m.solvent.array,3]})},`solvent-${i}`),(0,R.jsx)(`pointsMaterial`,{color:`#88ccff`,size:.4,transparent:!0,opacity:.25,depthWrite:!1})]}),(0,R.jsxs)(`points`,{children:[(0,R.jsx)(`bufferGeometry`,{ref:s,children:(0,R.jsx)(`bufferAttribute`,{attach:`attributes-position`,args:[m.protein.array,3]})},`protein-${i}`),(0,R.jsx)(`pointsMaterial`,{color:`#ff9933`,size:.6,transparent:!0,opacity:.75,toneMapped:!1,depthWrite:!1})]}),(0,R.jsxs)(`points`,{renderOrder:1,children:[(0,R.jsx)(`bufferGeometry`,{ref:c,children:(0,R.jsx)(`bufferAttribute`,{attach:`attributes-position`,args:[m.active.array,3]})},`active-${i}`),(0,R.jsx)(`pointsMaterial`,{color:ce[i],size:.75,transparent:!0,opacity:.8,toneMapped:!1,depthWrite:!1})]}),(0,R.jsxs)(`mesh`,{ref:l,children:[(0,R.jsx)(`planeGeometry`,{args:h},i),(0,R.jsx)(`meshBasicMaterial`,{color:ce[i],transparent:!0,opacity:.3,side:2,depthWrite:!1})]})]})}var X=e=>{let t=new Float32Array(e.length*3);return e.forEach((e,n)=>{t[n*3]=e[0]||0,t[n*3+1]=e[1]||0,t[n*3+2]=e[2]||0}),t},fe=`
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
`,pe=`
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
`;function me({algoData:e,phase:t,onFinish:n}){let r=t===4,a=(0,L.useRef)(),[o,s]=(0,L.useState)(0),c=(0,L.useRef)({globalIdx:0,timer:0}),l=(0,L.useRef)(!1);(0,L.useEffect)(()=>{r&&(s(0),c.current={globalIdx:0,timer:0},l.current=!1)},[r]);let u=(0,L.useMemo)(()=>{if(!e||!e.voxels)return null;let t=e.voxels.solvent||[],n=e.voxels.protein||[],r=e.voxels.active_voxels||[],i=r.length,a=new Float32Array(i*3),o=[`hitX`,`hitY`,`hitZ`,`isProbeX`,`isProbeY`,`isProbeZ`].map(()=>new Float32Array(i)),s=[];for(let e=0;e<i;e++){let t=r[e],n=Number(t[0])||0,i=Number(t[1])||0,c=Number(t[2])||0;a[e*3]=n,a[e*3+1]=i,a[e*3+2]=c,o.forEach((n,r)=>n[e]=Number(t[3+r])||0),s.push({x:n,y:i,z:c})}let[c,l,u,d,f,p]=o;return{solventCount:t.length,solventArray:X(t),proteinCount:n.length,proteinArray:X(n),activeCount:i,activeArray:a,hitXArray:c,hitYArray:l,hitZArray:u,isProbeXArray:d,isProbeYArray:f,isProbeZArray:p,paths:[[...s].sort((e,t)=>e.x-t.x),[...s].sort((e,t)=>e.y-t.y),[...s].sort((e,t)=>e.z-t.z)]}},[e]);(0,L.useEffect)(()=>{s(0),c.current={globalIdx:0,timer:0}},[e]);let d=(0,L.useMemo)(()=>new f({toneMapped:!1,uniforms:{currentProbePos:{value:new i(0,-999,0)},scanAxis:{value:0},layerThickness:{value:.8},worldSize:{value:.8},colorIdle:{value:new h(`#3a5a78`)},colorScanning:{value:new h(`#ffffff`)},colorL1_Cavity_X:{value:new h(`#4db8ff`)},colorL2_Cavity_Y:{value:new h(`#00F200`)},colorL3_Cavity_Z:{value:new h(`#F3E91F`)},colorL1_Probe:{value:new h(`#DB5BBD`)},colorL2_Probe:{value:new h(`#E16DE1`)},colorL3_Probe:{value:new h(`#ff00ff`)}},vertexShader:fe,fragmentShader:pe,transparent:!0,depthWrite:!1}),[]);if(g((e,t)=>{if(!r||!u||u.activeCount===0)return;if(o>=3){l.current||(l.current=!0,n?.());return}let f=u.paths[o],p=f[Math.min(c.current.globalIdx,f.length-1)];if(p&&a.current&&(a.current.position.lerp(new i(p.x,p.y,p.z),.5),a.current.rotation.x+=t*2.5,a.current.rotation.y+=t*2.5),a.current&&(d.uniforms.scanAxis.value=o,d.uniforms.currentProbePos.value.copy(a.current.position)),c.current.timer+=t,c.current.timer>.01){let e=Math.max(1,Math.floor(f.length/120));if(c.current.globalIdx+=e,c.current.timer=0,c.current.globalIdx>=f.length){let e=new i().copy(a.current.position);o===0&&(e.x+=1e3),o===1&&(e.y+=1e3),o===2&&(e.z+=1e3),d.uniforms.currentProbePos.value.copy(e),c.current.globalIdx=0,s(e=>e+1)}}}),!r||!u)return null;let p=u.activeCount;return(0,R.jsxs)(`group`,{children:[u.solventCount>0&&(0,R.jsxs)(`points`,{children:[(0,R.jsx)(`bufferGeometry`,{children:(0,R.jsx)(`bufferAttribute`,{attach:`attributes-position`,args:[u.solventArray,3]})}),(0,R.jsx)(`pointsMaterial`,{color:`#88ccff`,size:.4,transparent:!0,opacity:.25,depthWrite:!1})]}),u.proteinCount>0&&(0,R.jsxs)(`points`,{children:[(0,R.jsx)(`bufferGeometry`,{children:(0,R.jsx)(`bufferAttribute`,{attach:`attributes-position`,args:[u.proteinArray,3]})}),(0,R.jsx)(`pointsMaterial`,{color:`#ff9933`,size:.6,transparent:!0,opacity:.75,toneMapped:!1,depthWrite:!1})]}),p>0&&(0,R.jsxs)(`points`,{renderOrder:1,children:[(0,R.jsxs)(`bufferGeometry`,{children:[(0,R.jsx)(`bufferAttribute`,{attach:`attributes-position`,args:[u.activeArray,3]}),(0,R.jsx)(`bufferAttribute`,{attach:`attributes-hitX`,args:[u.hitXArray,1]}),(0,R.jsx)(`bufferAttribute`,{attach:`attributes-hitY`,args:[u.hitYArray,1]}),(0,R.jsx)(`bufferAttribute`,{attach:`attributes-hitZ`,args:[u.hitZArray,1]}),(0,R.jsx)(`bufferAttribute`,{attach:`attributes-isProbeX`,args:[u.isProbeXArray,1]}),(0,R.jsx)(`bufferAttribute`,{attach:`attributes-isProbeY`,args:[u.isProbeYArray,1]}),(0,R.jsx)(`bufferAttribute`,{attach:`attributes-isProbeZ`,args:[u.isProbeZArray,1]})]}),(0,R.jsx)(`primitive`,{object:d,attach:`material`})]}),o<3&&p>0&&(0,R.jsxs)(`group`,{ref:a,children:[(0,R.jsxs)(`mesh`,{children:[(0,R.jsx)(`sphereGeometry`,{args:[1.4,16,16]}),(0,R.jsx)(`meshBasicMaterial`,{color:`#ffffff`,wireframe:!0,transparent:!0,opacity:.4,depthTest:!1})]}),(0,R.jsxs)(`mesh`,{children:[(0,R.jsx)(`sphereGeometry`,{args:[.3,8,8]}),(0,R.jsx)(`meshBasicMaterial`,{color:`#ff33cc`,depthTest:!1})]})]})]})}function Z(e,t,n){let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)}var he=`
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
`,ge=`
  uniform vec3 startColor;
  uniform vec3 targetColor;
  uniform float uColorProgress;
  varying float vIsProbeZ;
  void main() {
    if (vIsProbeZ < 0.5) discard;
    vec3 finalColor = mix(startColor, targetColor, uColorProgress);
    gl_FragColor = vec4(finalColor, 1.0);
  }
`;function _e({algoData:e,meshData:t,onFinish:n}){let[r,i]=(0,L.useState)(0),[a,o]=(0,L.useState)(!1),s=(0,L.useRef)(),c=(0,L.useRef)(),l=(0,L.useRef)(),u=(0,L.useRef)(!1);(0,L.useEffect)(()=>{i(0),o(!1),u.current=!1;let e=setTimeout(()=>o(!0),800);return()=>clearTimeout(e)},[t]);let d=(0,L.useMemo)(()=>{if(!e||!e.voxels)return null;let t=e.voxels.active_voxels||[],n=t.length,r=new Float32Array(n*3),i=new Float32Array(n);for(let e=0;e<n;e++){let n=t[e];r[e*3]=Number(n[0])||0,r[e*3+1]=Number(n[1])||0,r[e*3+2]=Number(n[2])||0,i[e]=Number(n[8])||0}return{activeCount:n,activeArray:r,isProbeZArray:i}},[e]),p=(0,L.useMemo)(()=>{if(!t||!t.vertices||t.vertices.length===0)return null;let e=new x;e.setAttribute(`position`,new m(new Float32Array(t.vertices.flat()),3)),e.setIndex(new m(new Uint16Array(t.faces.flat()),1)),e=T(e,1e-4),e.computeVertexNormals();let n=e.getAttribute(`position`),r=new Float32Array(n.count*3);for(let e=0;e<n.count;e++){let t=n.getX(e),i=n.getY(e),a=n.getZ(e);r[e*3]=Math.round(t/1)*1*.95+t*.05,r[e*3+1]=Math.round(i/1)*1*.95+i*.05,r[e*3+2]=Math.round(a/1)*1*.95+a*.05}return e.setAttribute(`voxelPosition`,new m(r,3)),e},[t]),_=(0,L.useMemo)(()=>new f({uniforms:{uSize:{value:.8},worldSize:{value:.8},startColor:{value:new h(`#eabded`)},targetColor:{value:new h(`#ffcceb`)},uColorProgress:{value:0}},vertexShader:he,fragmentShader:ge,transparent:!0,depthWrite:!1,depthTest:!1}),[]),v=(0,L.useMemo)(()=>({uMorphProgress:{value:0}}),[]),y=(0,L.useMemo)(()=>({voxel:new h(`#ffcceb`),smooth:new h(`#f7a6de`),voxelEmissive:new h(`#7a2963`),smoothEmissive:new h(`#591a45`),current:new h,currentEmissive:new h}),[]);return g((e,t)=>{if(!a||r>=1)return;let o=Math.min(r+t*.25,1);i(o),o>=1&&!u.current&&(u.current=!0,n?.());let d=o<.2,f=Math.min(o*5,1);if(s.current&&(s.current.uniforms.uSize.value=.8+f*1.5,s.current.uniforms.uColorProgress.value=f),c.current&&l.current){let e=Math.max(0,Math.min((o-.2)/.6,1));v.uMorphProgress.value=e,y.current.lerpColors(y.voxel,y.smooth,Z(.2,.8,e)),c.current.color.copy(y.current),y.currentEmissive.lerpColors(y.voxelEmissive,y.smoothEmissive,Z(.4,.9,e)),c.current.emissive.copy(y.currentEmissive),c.current.opacity=d?0:1-e*.15,c.current.roughness=.9-e**2*.6}}),(0,R.jsxs)(`group`,{children:[d&&d.activeCount>0&&r<.2&&(0,R.jsxs)(`points`,{renderOrder:999,children:[(0,R.jsxs)(`bufferGeometry`,{children:[(0,R.jsx)(`bufferAttribute`,{attach:`attributes-position`,args:[d.activeArray,3]}),(0,R.jsx)(`bufferAttribute`,{attach:`attributes-isProbeZ`,args:[d.isProbeZArray,1]})]}),(0,R.jsx)(`primitive`,{object:_,attach:`material`,ref:s})]}),p&&(0,R.jsx)(`mesh`,{geometry:p,ref:l,renderOrder:999,children:(0,R.jsx)(`meshPhysicalMaterial`,{ref:c,color:`#ffcceb`,emissive:`#7a2963`,transmission:0,opacity:0,transparent:!0,roughness:.9,thickness:2,depthWrite:!1,depthTest:!1,onBeforeCompile:e=>{e.uniforms.uMorphProgress=v.uMorphProgress,e.vertexShader=e.vertexShader.replace(`#include <common>`,`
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
      `)}})})]})}var ve=e=>e===5?3e3:1500;function Q(e,t=2){if(!e||e.length===0)return{sizeX:20,sizeY:20,sizeZ:20,cx:0,cy:0,cz:0};let n=9999,r=9999,i=9999,a=-9999,o=-9999,s=-9999;return e.forEach(e=>{let t=e.radius||1.5;n=Math.min(n,e.pos[0]-t),r=Math.min(r,e.pos[1]-t),i=Math.min(i,e.pos[2]-t),a=Math.max(a,e.pos[0]+t),o=Math.max(o,e.pos[1]+t),s=Math.max(s,e.pos[2]+t)}),{sizeX:a-n+t*2,sizeY:o-r+t*2,sizeZ:s-i+t*2,cx:(a+n)/2,cy:(o+r)/2,cz:(s+i)/2}}function $(){let[e,t]=(0,L.useState)(null),[n,r]=(0,L.useState)(null);return(0,L.useEffect)(()=>{let e=!0;return D().then(n=>e&&t(n)).catch(t=>e&&r(t.toString())),()=>{e=!1}},[]),{data:e,bounds:(0,L.useMemo)(()=>e?.atoms?Q(e.atoms):null,[e]),error:n}}function ye({phase:e,className:t=``}){return e!==3&&e!==4?null:(0,R.jsx)(`div`,{className:`grid gap-x-5 gap-y-1.5 ${t}`,style:{gridTemplateColumns:e===4?`auto auto`:`auto`},children:O.filter(t=>t.col===1||e===4).map(e=>(0,R.jsxs)(`div`,{className:`flex items-center gap-2`,style:{gridRow:e.row,gridColumn:e.col},children:[(0,R.jsx)(`span`,{className:`w-3.5 h-3.5 rounded-sm shrink-0`,style:{background:e.color}}),e.label]},e.label))})}function be({data:e,bounds:t,phase:n,phase1Opts:i={vdw:!0,ses:!0},onFinish:a,interactive:o=!0,frameloop:s=`always`}){let l=(0,L.useRef)({progress:0});return(0,R.jsxs)(y,{camera:{position:[0,0,75],fov:45},frameloop:s,children:[(0,R.jsx)(`color`,{attach:`background`,args:[`#030508`]}),o&&(0,R.jsx)(ae,{makeDefault:!0}),(0,R.jsx)(`ambientLight`,{intensity:.6*Math.PI}),(0,R.jsx)(`directionalLight`,{position:[20,20,20],intensity:1.5*Math.PI}),(0,R.jsx)(`directionalLight`,{position:[-20,-10,-20],intensity:.8*Math.PI,color:`#00f0ff`}),(0,R.jsx)(`pointLight`,{position:[0,20,0],intensity:.8*Math.PI,decay:0,color:`#ffffff`}),(0,R.jsx)(L.Suspense,{fallback:null,children:(0,R.jsxs)(`group`,{position:[0,0,0],children:[t&&(n===2||n===3||n===4)&&(0,R.jsx)(`group`,{position:[t.cx,t.cy,t.cz],children:(0,R.jsx)(`boxHelper`,{args:[new r(new c(t.sizeX,t.sizeY,t.sizeZ))],"material-color":`#ffee00`,renderOrder:-1})}),(0,R.jsx)(B,{atoms:e.atoms,visible:n===1&&i.vdw||n===2||n===3,dimmed:n===2||n===3}),(0,R.jsx)(U,{probePath:e.probe_path,visible:n===1,probeProgressRef:l,onFinish:a}),(0,R.jsx)(E,{visible:n===1&&i.ses||n===5,probeProgressRef:l,phase:n}),(0,R.jsx)(oe,{visible:n===2,bounds:t,onFinish:a}),(0,R.jsx)(de,{algoData:e.algo_data,phase:n,bounds:t,onFinish:a}),(0,R.jsx)(me,{algoData:e.algo_data,phase:n,onFinish:a}),n===5&&(0,R.jsx)(_e,{algoData:e.algo_data,meshData:e.algo_data.pocket_mesh,onFinish:a})]})})]})}export{$ as i,be as n,ve as r,ye as t};