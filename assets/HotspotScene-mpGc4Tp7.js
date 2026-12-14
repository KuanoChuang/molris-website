import{S as e,h as t,y as n}from"./index-bPzf-_CZ.js";import{A as r,At as i,D as a,E as o,F as s,J as c,Nt as l,Ot as u,S as d,Y as f,a as p,c as m,ft as h,gt as g,h as _,i as v,jt as y,kt as b,n as ee,q as x,t as te,yt as S}from"./SafeCanvas-DdknebQv.js";import{n as C,t as ne}from"./OrbitControls-B1fKg-Ck.js";import{n as w}from"./Gltf-DVyEITLl.js";import{a as T,c as E,i as re,o as ie,r as ae,s as oe}from"./TargetOverview-Cv81Hwj9.js";import{n as D,t as se}from"./hotspotShared-C6A6IfAq.js";var O=w>=125?`uv1`:`uv2`,k=new m,A=new i,j=class extends o{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type=`LineSegmentsGeometry`,this.setIndex([0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5]),this.setAttribute(`position`,new d([-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],3)),this.setAttribute(`uv`,new d([-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],2))}applyMatrix4(e){let t=this.attributes.instanceStart,n=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),n.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let n=new a(t,6,1);return this.setAttribute(`instanceStart`,new r(n,3,0)),this.setAttribute(`instanceEnd`,new r(n,3,3)),this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e,t=3){let n;e instanceof Float32Array?n=e:Array.isArray(e)&&(n=new Float32Array(e));let i=new a(n,t*2,1);return this.setAttribute(`instanceColorStart`,new r(i,t,0)),this.setAttribute(`instanceColorEnd`,new r(i,t,t)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new l(e.geometry)),this}fromLineSegments(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new m);let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),k.setFromBufferAttribute(t),this.boundingBox.union(k))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new S),this.boundingBox===null&&this.computeBoundingBox();let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){let n=this.boundingSphere.center;this.boundingBox.getCenter(n);let r=0;for(let i=0,a=e.count;i<a;i++)A.fromBufferAttribute(e,i),r=Math.max(r,n.distanceToSquared(A)),A.fromBufferAttribute(t,i),r=Math.max(r,n.distanceToSquared(A));this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error(`THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.`,this)}}toJSON(){}applyMatrix(e){return console.warn(`THREE.LineSegmentsGeometry: applyMatrix() has been renamed to applyMatrix4().`),this.applyMatrix4(e)}},M=class extends j{constructor(){super(),this.isLineGeometry=!0,this.type=`LineGeometry`}setPositions(e){let t=e.length-3,n=new Float32Array(2*t);for(let r=0;r<t;r+=3)n[2*r]=e[r],n[2*r+1]=e[r+1],n[2*r+2]=e[r+2],n[2*r+3]=e[r+3],n[2*r+4]=e[r+4],n[2*r+5]=e[r+5];return super.setPositions(n),this}setColors(e,t=3){let n=e.length-t,r=new Float32Array(2*n);if(t===3)for(let i=0;i<n;i+=t)r[2*i]=e[i],r[2*i+1]=e[i+1],r[2*i+2]=e[i+2],r[2*i+3]=e[i+3],r[2*i+4]=e[i+4],r[2*i+5]=e[i+5];else for(let i=0;i<n;i+=t)r[2*i]=e[i],r[2*i+1]=e[i+1],r[2*i+2]=e[i+2],r[2*i+3]=e[i+3],r[2*i+4]=e[i+4],r[2*i+5]=e[i+5],r[2*i+6]=e[i+6],r[2*i+7]=e[i+7];return super.setColors(r,t),this}fromLine(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}},N=class extends g{constructor(e){super({type:`LineMaterial`,uniforms:u.clone(u.merge([p.common,p.fog,{worldUnits:{value:1},linewidth:{value:1},resolution:{value:new b(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}}])),vertexShader:`
				#include <common>
				#include <fog_pars_vertex>
				#include <logdepthbuf_pars_vertex>
				#include <clipping_planes_pars_vertex>

				uniform float linewidth;
				uniform vec2 resolution;

				attribute vec3 instanceStart;
				attribute vec3 instanceEnd;

				#ifdef USE_COLOR
					#ifdef USE_LINE_COLOR_ALPHA
						varying vec4 vLineColor;
						attribute vec4 instanceColorStart;
						attribute vec4 instanceColorEnd;
					#else
						varying vec3 vLineColor;
						attribute vec3 instanceColorStart;
						attribute vec3 instanceColorEnd;
					#endif
				#endif

				#ifdef WORLD_UNITS

					varying vec4 worldPos;
					varying vec3 worldStart;
					varying vec3 worldEnd;

					#ifdef USE_DASH

						varying vec2 vUv;

					#endif

				#else

					varying vec2 vUv;

				#endif

				#ifdef USE_DASH

					uniform float dashScale;
					attribute float instanceDistanceStart;
					attribute float instanceDistanceEnd;
					varying float vLineDistance;

				#endif

				void trimSegment( const in vec4 start, inout vec4 end ) {

					// trim end segment so it terminates between the camera plane and the near plane

					// conservative estimate of the near plane
					float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
					float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column
					float nearEstimate = - 0.5 * b / a;

					float alpha = ( nearEstimate - start.z ) / ( end.z - start.z );

					end.xyz = mix( start.xyz, end.xyz, alpha );

				}

				void main() {

					#ifdef USE_COLOR

						vLineColor = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

					#endif

					#ifdef USE_DASH

						vLineDistance = ( position.y < 0.5 ) ? dashScale * instanceDistanceStart : dashScale * instanceDistanceEnd;
						vUv = uv;

					#endif

					float aspect = resolution.x / resolution.y;

					// camera space
					vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
					vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

					#ifdef WORLD_UNITS

						worldStart = start.xyz;
						worldEnd = end.xyz;

					#else

						vUv = uv;

					#endif

					// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
					// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
					// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
					// perhaps there is a more elegant solution -- WestLangley

					bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

					if ( perspective ) {

						if ( start.z < 0.0 && end.z >= 0.0 ) {

							trimSegment( start, end );

						} else if ( end.z < 0.0 && start.z >= 0.0 ) {

							trimSegment( end, start );

						}

					}

					// clip space
					vec4 clipStart = projectionMatrix * start;
					vec4 clipEnd = projectionMatrix * end;

					// ndc space
					vec3 ndcStart = clipStart.xyz / clipStart.w;
					vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

					// direction
					vec2 dir = ndcEnd.xy - ndcStart.xy;

					// account for clip-space aspect ratio
					dir.x *= aspect;
					dir = normalize( dir );

					#ifdef WORLD_UNITS

						// get the offset direction as perpendicular to the view vector
						vec3 worldDir = normalize( end.xyz - start.xyz );
						vec3 offset;
						if ( position.y < 0.5 ) {

							offset = normalize( cross( start.xyz, worldDir ) );

						} else {

							offset = normalize( cross( end.xyz, worldDir ) );

						}

						// sign flip
						if ( position.x < 0.0 ) offset *= - 1.0;

						float forwardOffset = dot( worldDir, vec3( 0.0, 0.0, 1.0 ) );

						// don't extend the line if we're rendering dashes because we
						// won't be rendering the endcaps
						#ifndef USE_DASH

							// extend the line bounds to encompass  endcaps
							start.xyz += - worldDir * linewidth * 0.5;
							end.xyz += worldDir * linewidth * 0.5;

							// shift the position of the quad so it hugs the forward edge of the line
							offset.xy -= dir * forwardOffset;
							offset.z += 0.5;

						#endif

						// endcaps
						if ( position.y > 1.0 || position.y < 0.0 ) {

							offset.xy += dir * 2.0 * forwardOffset;

						}

						// adjust for linewidth
						offset *= linewidth * 0.5;

						// set the world position
						worldPos = ( position.y < 0.5 ) ? start : end;
						worldPos.xyz += offset;

						// project the worldpos
						vec4 clip = projectionMatrix * worldPos;

						// shift the depth of the projected points so the line
						// segments overlap neatly
						vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;
						clip.z = clipPose.z * clip.w;

					#else

						vec2 offset = vec2( dir.y, - dir.x );
						// undo aspect ratio adjustment
						dir.x /= aspect;
						offset.x /= aspect;

						// sign flip
						if ( position.x < 0.0 ) offset *= - 1.0;

						// endcaps
						if ( position.y < 0.0 ) {

							offset += - dir;

						} else if ( position.y > 1.0 ) {

							offset += dir;

						}

						// adjust for linewidth
						offset *= linewidth;

						// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
						offset /= resolution.y;

						// select end
						vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

						// back to clip space
						offset *= clip.w;

						clip.xy += offset;

					#endif

					gl_Position = clip;

					vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

					#include <logdepthbuf_vertex>
					#include <clipping_planes_vertex>
					#include <fog_vertex>

				}
			`,fragmentShader:`
				uniform vec3 diffuse;
				uniform float opacity;
				uniform float linewidth;

				#ifdef USE_DASH

					uniform float dashOffset;
					uniform float dashSize;
					uniform float gapSize;

				#endif

				varying float vLineDistance;

				#ifdef WORLD_UNITS

					varying vec4 worldPos;
					varying vec3 worldStart;
					varying vec3 worldEnd;

					#ifdef USE_DASH

						varying vec2 vUv;

					#endif

				#else

					varying vec2 vUv;

				#endif

				#include <common>
				#include <fog_pars_fragment>
				#include <logdepthbuf_pars_fragment>
				#include <clipping_planes_pars_fragment>

				#ifdef USE_COLOR
					#ifdef USE_LINE_COLOR_ALPHA
						varying vec4 vLineColor;
					#else
						varying vec3 vLineColor;
					#endif
				#endif

				vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

					float mua;
					float mub;

					vec3 p13 = p1 - p3;
					vec3 p43 = p4 - p3;

					vec3 p21 = p2 - p1;

					float d1343 = dot( p13, p43 );
					float d4321 = dot( p43, p21 );
					float d1321 = dot( p13, p21 );
					float d4343 = dot( p43, p43 );
					float d2121 = dot( p21, p21 );

					float denom = d2121 * d4343 - d4321 * d4321;

					float numer = d1343 * d4321 - d1321 * d4343;

					mua = numer / denom;
					mua = clamp( mua, 0.0, 1.0 );
					mub = ( d1343 + d4321 * ( mua ) ) / d4343;
					mub = clamp( mub, 0.0, 1.0 );

					return vec2( mua, mub );

				}

				void main() {

					#include <clipping_planes_fragment>

					#ifdef USE_DASH

						if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

						if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

					#endif

					float alpha = opacity;

					#ifdef WORLD_UNITS

						// Find the closest points on the view ray and the line segment
						vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
						vec3 lineDir = worldEnd - worldStart;
						vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

						vec3 p1 = worldStart + lineDir * params.x;
						vec3 p2 = rayEnd * params.y;
						vec3 delta = p1 - p2;
						float len = length( delta );
						float norm = len / linewidth;

						#ifndef USE_DASH

							#ifdef USE_ALPHA_TO_COVERAGE

								float dnorm = fwidth( norm );
								alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

							#else

								if ( norm > 0.5 ) {

									discard;

								}

							#endif

						#endif

					#else

						#ifdef USE_ALPHA_TO_COVERAGE

							// artifacts appear on some hardware if a derivative is taken within a conditional
							float a = vUv.x;
							float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
							float len2 = a * a + b * b;
							float dlen = fwidth( len2 );

							if ( abs( vUv.y ) > 1.0 ) {

								alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

							}

						#else

							if ( abs( vUv.y ) > 1.0 ) {

								float a = vUv.x;
								float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
								float len2 = a * a + b * b;

								if ( len2 > 1.0 ) discard;

							}

						#endif

					#endif

					vec4 diffuseColor = vec4( diffuse, alpha );
					#ifdef USE_COLOR
						#ifdef USE_LINE_COLOR_ALPHA
							diffuseColor *= vLineColor;
						#else
							diffuseColor.rgb *= vLineColor;
						#endif
					#endif

					#include <logdepthbuf_fragment>

					gl_FragColor = diffuseColor;

					#include <tonemapping_fragment>
					#include <${w>=154?`colorspace_fragment`:`encodings_fragment`}>
					#include <fog_fragment>
					#include <premultiplied_alpha_fragment>

				}
			`,clipping:!0}),this.isLineMaterial=!0,this.onBeforeCompile=function(){this.transparent?this.defines.USE_LINE_COLOR_ALPHA=`1`:delete this.defines.USE_LINE_COLOR_ALPHA},Object.defineProperties(this,{color:{enumerable:!0,get:function(){return this.uniforms.diffuse.value},set:function(e){this.uniforms.diffuse.value=e}},worldUnits:{enumerable:!0,get:function(){return`WORLD_UNITS`in this.defines},set:function(e){e===!0?this.defines.WORLD_UNITS=``:delete this.defines.WORLD_UNITS}},linewidth:{enumerable:!0,get:function(){return this.uniforms.linewidth.value},set:function(e){this.uniforms.linewidth.value=e}},dashed:{enumerable:!0,get:function(){return`USE_DASH`in this.defines},set(e){!!e!=`USE_DASH`in this.defines&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH=``:delete this.defines.USE_DASH}},dashScale:{enumerable:!0,get:function(){return this.uniforms.dashScale.value},set:function(e){this.uniforms.dashScale.value=e}},dashSize:{enumerable:!0,get:function(){return this.uniforms.dashSize.value},set:function(e){this.uniforms.dashSize.value=e}},dashOffset:{enumerable:!0,get:function(){return this.uniforms.dashOffset.value},set:function(e){this.uniforms.dashOffset.value=e}},gapSize:{enumerable:!0,get:function(){return this.uniforms.gapSize.value},set:function(e){this.uniforms.gapSize.value=e}},opacity:{enumerable:!0,get:function(){return this.uniforms.opacity.value},set:function(e){this.uniforms.opacity.value=e}},resolution:{enumerable:!0,get:function(){return this.uniforms.resolution.value},set:function(e){this.uniforms.resolution.value.copy(e)}},alphaToCoverage:{enumerable:!0,get:function(){return`USE_ALPHA_TO_COVERAGE`in this.defines},set:function(e){!!e!=`USE_ALPHA_TO_COVERAGE`in this.defines&&(this.needsUpdate=!0),e===!0?(this.defines.USE_ALPHA_TO_COVERAGE=``,this.extensions.derivatives=!0):(delete this.defines.USE_ALPHA_TO_COVERAGE,this.extensions.derivatives=!1)}}}),this.setValues(e)}},P=new y,F=new i,I=new i,L=new y,R=new y,z=new y,B=new i,V=new c,H=new s,U=new i,W=new m,G=new S,K=new y,q,J;function Y(e,t,n){return K.set(0,0,-t,1).applyMatrix4(e.projectionMatrix),K.multiplyScalar(1/K.w),K.x=J/n.width,K.y=J/n.height,K.applyMatrix4(e.projectionMatrixInverse),K.multiplyScalar(1/K.w),Math.abs(Math.max(K.x,K.y))}function ce(e,t){let n=e.matrixWorld,r=e.geometry,a=r.attributes.instanceStart,o=r.attributes.instanceEnd,s=Math.min(r.instanceCount,a.count);for(let r=0,c=s;r<c;r++){H.start.fromBufferAttribute(a,r),H.end.fromBufferAttribute(o,r),H.applyMatrix4(n);let s=new i,c=new i;q.distanceSqToSegment(H.start,H.end,c,s),c.distanceTo(s)<J*.5&&t.push({point:c,pointOnLine:s,distance:q.origin.distanceTo(c),object:e,face:null,faceIndex:r,uv:null,[O]:null})}}function le(e,t,n){let r=t.projectionMatrix,a=e.material.resolution,o=e.matrixWorld,s=e.geometry,c=s.attributes.instanceStart,l=s.attributes.instanceEnd,u=Math.min(s.instanceCount,c.count),d=-t.near;q.at(1,z),z.w=1,z.applyMatrix4(t.matrixWorldInverse),z.applyMatrix4(r),z.multiplyScalar(1/z.w),z.x*=a.x/2,z.y*=a.y/2,z.z=0,B.copy(z),V.multiplyMatrices(t.matrixWorldInverse,o);for(let t=0,s=u;t<s;t++){if(L.fromBufferAttribute(c,t),R.fromBufferAttribute(l,t),L.w=1,R.w=1,L.applyMatrix4(V),R.applyMatrix4(V),L.z>d&&R.z>d)continue;if(L.z>d){let e=L.z-R.z,t=(L.z-d)/e;L.lerp(R,t)}else if(R.z>d){let e=R.z-L.z,t=(R.z-d)/e;R.lerp(L,t)}L.applyMatrix4(r),R.applyMatrix4(r),L.multiplyScalar(1/L.w),R.multiplyScalar(1/R.w),L.x*=a.x/2,L.y*=a.y/2,R.x*=a.x/2,R.y*=a.y/2,H.start.copy(L),H.start.z=0,H.end.copy(R),H.end.z=0;let s=H.closestPointToPointParameter(B,!0);H.at(s,U);let u=x.lerp(L.z,R.z,s),f=u>=-1&&u<=1,p=B.distanceTo(U)<J*.5;if(f&&p){H.start.fromBufferAttribute(c,t),H.end.fromBufferAttribute(l,t),H.start.applyMatrix4(o),H.end.applyMatrix4(o);let r=new i,a=new i;q.distanceSqToSegment(H.start,H.end,a,r),n.push({point:a,pointOnLine:r,distance:q.origin.distanceTo(a),object:e,face:null,faceIndex:t,uv:null,[O]:null})}}}var X=class extends f{constructor(e=new j,t=new N({color:Math.random()*16777215})){super(e,t),this.isLineSegments2=!0,this.type=`LineSegments2`}computeLineDistances(){let e=this.geometry,t=e.attributes.instanceStart,n=e.attributes.instanceEnd,i=new Float32Array(2*t.count);for(let e=0,r=0,a=t.count;e<a;e++,r+=2)F.fromBufferAttribute(t,e),I.fromBufferAttribute(n,e),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+F.distanceTo(I);let o=new a(i,2,1);return e.setAttribute(`instanceDistanceStart`,new r(o,1,0)),e.setAttribute(`instanceDistanceEnd`,new r(o,1,1)),this}raycast(e,t){let n=this.material.worldUnits,r=e.camera;r===null&&!n&&console.error(`LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.`);let i=e.params.Line2===void 0?0:e.params.Line2.threshold||0;q=e.ray;let a=this.matrixWorld,o=this.geometry,s=this.material;J=s.linewidth+i,o.boundingSphere===null&&o.computeBoundingSphere(),G.copy(o.boundingSphere).applyMatrix4(a);let c;if(c=n?J*.5:Y(r,Math.max(r.near,G.distanceToPoint(q.origin)),s.resolution),G.radius+=c,q.intersectsSphere(G)===!1)return;o.boundingBox===null&&o.computeBoundingBox(),W.copy(o.boundingBox).applyMatrix4(a);let l;l=n?J*.5:Y(r,Math.max(r.near,W.distanceToPoint(q.origin)),s.resolution),W.expandByScalar(l),q.intersectsBox(W)!==!1&&(n?ce(this,t):le(this,r,t))}onBeforeRender(e){let t=this.material.uniforms;t&&t.resolution&&(e.getViewport(P),this.material.uniforms.resolution.value.set(P.z,P.w))}},ue=class extends X{constructor(e=new M,t=new N({color:Math.random()*16777215})){super(e,t),this.isLine2=!0,this.type=`Line2`}},Z=e(n()),Q=Z.forwardRef(function({points:e,color:t=16777215,vertexColors:n,linewidth:r,lineWidth:a,segments:o,dashed:s,...c},l){var u;let d=v(e=>e.size),f=Z.useMemo(()=>o?new X:new ue,[o]),[p]=Z.useState(()=>new N),m=(n==null||(u=n[0])==null?void 0:u.length)===4?4:3,h=Z.useMemo(()=>{let r=o?new j:new M,a=e.map(e=>{let t=Array.isArray(e);return e instanceof i||e instanceof y?[e.x,e.y,e.z]:e instanceof b?[e.x,e.y,0]:t&&e.length===3?[e[0],e[1],e[2]]:t&&e.length===2?[e[0],e[1],0]:e});if(r.setPositions(a.flat()),n){t=16777215;let e=n.map(e=>e instanceof _?e.toArray():e);r.setColors(e.flat(),m)}return r},[e,o,n,m]);return Z.useLayoutEffect(()=>{f.computeLineDistances()},[e,f]),Z.useLayoutEffect(()=>{s?p.defines.USE_DASH=``:delete p.defines.USE_DASH,p.needsUpdate=!0},[s,p]),Z.useEffect(()=>()=>{h.dispose(),p.dispose()},[h]),Z.createElement(`primitive`,C({object:f,ref:l},c),Z.createElement(`primitive`,{object:h,attach:`geometry`}),Z.createElement(`primitive`,C({object:p,attach:`material`,color:t,vertexColors:!!n,resolution:[d.width,d.height],linewidth:r??a??1,dashed:s,transparent:m===4},c)))}),$=t(),de=`#0E7490`,fe=`#22AEB8`,pe=new _(`#F472B6`),me=new _(`#1D4ED8`),he=new _(`#334155`),ge=`#F59E0B`,_e=new _(re),ve=new _(ae);function ye({sites:e,centre:t,maxScore:n,picked:r,onPick:i,visible:a,focused:o}){let s=(0,Z.useMemo)(()=>e.map(e=>({on:D(e.rank,!0),off:D(e.rank,!1)})),[e]);return(0,Z.useEffect)(()=>()=>s.forEach(e=>{e.on.dispose(),e.off.dispose()}),[s]),(0,$.jsx)(`group`,{visible:a,children:e.map((e,a)=>{let c=e.rank===r,l=1.5+2.1*(e.score/n),u=[e.center[0]-t[0],e.center[1]-t[1],e.center[2]-t[2]];return(0,$.jsxs)(`group`,{position:u,children:[(0,$.jsxs)(`mesh`,{onClick:t=>{t.stopPropagation(),i(e.rank)},onPointerOver:e=>{e.stopPropagation(),document.body.style.cursor=`pointer`},onPointerOut:()=>{document.body.style.cursor=``},renderOrder:3,children:[(0,$.jsx)(`sphereGeometry`,{args:[l,24,18]}),(0,$.jsx)(`meshStandardMaterial`,{color:c?fe:de,emissive:c?fe:`#000000`,emissiveIntensity:c?.45:0,roughness:.35,metalness:.1,transparent:!0,opacity:c?o?.14:.85:o?.16:.5,depthWrite:!o})]}),(0,$.jsx)(`sprite`,{position:[0,0,0],scale:[l*.95,l*.95,1],renderOrder:4,children:(0,$.jsx)(`spriteMaterial`,{map:c&&!o?s[a].on:s[a].off,transparent:!0,depthTest:!1,opacity:c||!o?1:.45})})]},e.rank)})})}function be({site:e,centre:t,visible:n}){let r=E[String(e.pocket)]?.network,i=e=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],a=r&&r.spine.length>1?r.spine.map(i):null,o=r?r.branches.filter(e=>e.length>1).map(e=>e.map(i)):[],s=r?.geometry?.narrowestAt;return(0,$.jsxs)(`group`,{visible:n,children:[o.map((e,t)=>(0,$.jsx)(Q,{points:e,color:`#CBD5E1`,lineWidth:1.6,transparent:!0,opacity:.5},t)),a&&(0,$.jsx)(Q,{points:a,color:`#FFFFFF`,lineWidth:4.5,transparent:!0,opacity:.95}),s&&(0,$.jsxs)(`mesh`,{position:i(s),renderOrder:4,children:[(0,$.jsx)(`torusGeometry`,{args:[.85,.09,8,24]}),(0,$.jsx)(`meshStandardMaterial`,{color:ge,emissive:ge,emissiveIntensity:.6,roughness:.4})]})]})}function xe({site:e,centre:t,visible:n}){let r=e=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]];return(0,$.jsx)(`group`,{visible:n,children:e.pharmacophore.map((e,t)=>(0,$.jsxs)(`mesh`,{position:r(e.xyz),renderOrder:3,children:[(0,$.jsx)(`sphereGeometry`,{args:[.3+.32*Math.min(1,e.support/40),14,10]}),(0,$.jsx)(`meshStandardMaterial`,{color:T(e.family),emissive:T(e.family),emissiveIntensity:.35,roughness:.3})]},t))})}function Se({site:e,centre:t,step:n,visible:r,mode:a}){let o=(0,Z.useRef)(),s=E[String(e.pocket)]?.points??[],l=oe.pockets?.[String(e.pocket)]?.freq,u=a===`persist`&&l?.length===s.length,d=s.length;return(0,Z.useEffect)(()=>{let e=o.current;if(!e||!d)return;let n=new c,r=new i,a=new h,f=new i,p=new _;for(let i=0;i<d;i++){let[o,c,d,m]=s[i];if(r.set(o-t[0],c-t[1],d-t[2]),u){let e=l[i],t=ie(e);p.copy(_e).lerp(ve,t),f.setScalar(.18+.72*t)}else m<0?(p.copy(me).lerp(pe,Math.min(1,-m)),f.setScalar(.35+.65*Math.min(1,-m))):(p.copy(me).lerp(he,Math.min(1,m)),f.setScalar(.35-.1*Math.min(1,m)));e.setColorAt(i,p),e.setMatrixAt(i,n.compose(r,a,f))}e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0)},[s,t,d,u,l]),d?(0,$.jsxs)(`instancedMesh`,{ref:o,args:[void 0,void 0,d],visible:r,renderOrder:1,frustumCulled:!1,children:[(0,$.jsx)(`sphereGeometry`,{args:[n*.5,8,6]}),(0,$.jsx)(`meshStandardMaterial`,{roughness:.45,metalness:0,transparent:!0,opacity:.8,toneMapped:!1})]}):null}function Ce({atoms:e,centre:t,visible:n}){let r=(0,Z.useRef)(),i=e.length;return(0,Z.useEffect)(()=>{let n=r.current;if(!n)return;let a=new c;for(let r=0;r<i;r++)a.makeTranslation(e[r][0]-t[0],e[r][1]-t[1],e[r][2]-t[2]),n.setMatrixAt(r,a);n.instanceMatrix.needsUpdate=!0},[e,t,i]),i?(0,$.jsxs)(`instancedMesh`,{ref:r,args:[void 0,void 0,i],visible:n,renderOrder:3,children:[(0,$.jsx)(`sphereGeometry`,{args:[.6,12,8]}),(0,$.jsx)(`meshStandardMaterial`,{color:`#E2E8F0`,roughness:.4,metalness:.2})]}):null}function we({controls:e,point:t,dist:n,radius:r}){let{camera:a}=v(),o=(0,Z.useRef)(new i),s=(0,Z.useRef)(new i);return(0,Z.useEffect)(()=>{r&&(a.near=Math.max(.1,r*.02),a.far=r*8,a.updateProjectionMatrix())},[a,r]),ee((r,i)=>{let c=e.current;if(!c)return;o.current.set(t[0],t[1],t[2]),c.target.lerp(o.current,1-Math.exp(-6*i)),s.current.copy(a.position).sub(c.target);let l=s.current.length()||1,u=x.damp(l,n,4,i);a.position.copy(c.target).addScaledVector(s.current.divideScalar(l),u)}),null}function Te({data:e,picked:t,layers:n,focus:r,active:i,reduce:a,onPick:o,gridMode:s}){let c=e.center,l=e.sites.find(e=>e.rank===t)??e.sites[0],u=Math.max(...e.sites.map(e=>e.score)),d=(0,Z.useRef)(),[f,p]=(0,Z.useState)(34),m=(0,Z.useCallback)(e=>{e&&p(t=>Math.abs(e-t)>.5?e:t)},[]),h=f/Math.tan(x.degToRad(17))*.98,g=r===`site`,_=g?[l.center[0]-c[0],l.center[1]-c[1],l.center[2]-c[2]]:[0,0,0];return(0,$.jsxs)(te,{camera:{position:[34,26,96],fov:34,near:1,far:600},dpr:[1,1.75],gl:{antialias:!0,alpha:!0},frameloop:a?`demand`:i?`always`:`never`,style:{background:`transparent`},children:[(0,$.jsx)(we,{controls:d,point:_,dist:g?58:h,radius:f}),(0,$.jsx)(`hemisphereLight`,{args:[`#dceaf5`,`#0A111A`,.55*Math.PI]}),(0,$.jsx)(`ambientLight`,{intensity:.35*Math.PI}),(0,$.jsx)(`directionalLight`,{position:[60,80,120],intensity:1*Math.PI}),(0,$.jsx)(`directionalLight`,{position:[-70,-30,-60],intensity:.35*Math.PI,color:`#7DD3FC`}),(0,$.jsxs)(`group`,{children:[(0,$.jsx)(se,{centre:c,visible:n.protein,onRadius:m}),(0,$.jsx)(ye,{sites:e.sites,centre:c,maxScore:u,picked:t,onPick:o,visible:n.hotspots,focused:g}),(0,$.jsx)(be,{site:l,centre:c,visible:n.network},`n${l.pocket}`),(0,$.jsx)(xe,{site:l,centre:c,visible:n.pharmacophore},`f${l.rank}`),(0,$.jsx)(Se,{site:l,centre:c,step:e.grid.step,visible:n.energy,mode:s},`e${l.pocket}`),(0,$.jsx)(Ce,{atoms:e.ligand,centre:c,visible:n.ligand})]}),(0,$.jsx)(ne,{ref:d,enablePan:!1,enableDamping:!0,dampingFactor:.08,autoRotate:i&&!a,autoRotateSpeed:.55,minDistance:8,maxDistance:f*4})]})}export{Te as default};