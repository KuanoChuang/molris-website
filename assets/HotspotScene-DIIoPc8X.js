import{S as e,h as t,y as n}from"./index-BphvlWhu.js";import{t as r}from"./kinase-ses-DnC0tkgP.js";import{A as i,At as a,D as o,E as s,F as c,J as l,Nt as u,Ot as d,Q as f,S as p,Y as m,a as h,c as g,d as _,f as ee,ft as te,gt as ne,h as v,i as y,jt as b,kt as x,n as re,q as S,t as ie,u as ae,yt as C}from"./SafeCanvas-GvsN3OeB.js";import{n as w,t as oe}from"./OrbitControls-DCNGnG1T.js";import{n as T,t as se}from"./Gltf-DvWNKXNh.js";import{i as E,r as D}from"./TargetOverview-Bo-_uPCw.js";var O=T>=125?`uv1`:`uv2`,k=new g,A=new a,j=class extends s{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type=`LineSegmentsGeometry`,this.setIndex([0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5]),this.setAttribute(`position`,new p([-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],3)),this.setAttribute(`uv`,new p([-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],2))}applyMatrix4(e){let t=this.attributes.instanceStart,n=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),n.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let n=new o(t,6,1);return this.setAttribute(`instanceStart`,new i(n,3,0)),this.setAttribute(`instanceEnd`,new i(n,3,3)),this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e,t=3){let n;e instanceof Float32Array?n=e:Array.isArray(e)&&(n=new Float32Array(e));let r=new o(n,t*2,1);return this.setAttribute(`instanceColorStart`,new i(r,t,0)),this.setAttribute(`instanceColorEnd`,new i(r,t,t)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new u(e.geometry)),this}fromLineSegments(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new g);let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),k.setFromBufferAttribute(t),this.boundingBox.union(k))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new C),this.boundingBox===null&&this.computeBoundingBox();let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){let n=this.boundingSphere.center;this.boundingBox.getCenter(n);let r=0;for(let i=0,a=e.count;i<a;i++)A.fromBufferAttribute(e,i),r=Math.max(r,n.distanceToSquared(A)),A.fromBufferAttribute(t,i),r=Math.max(r,n.distanceToSquared(A));this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error(`THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.`,this)}}toJSON(){}applyMatrix(e){return console.warn(`THREE.LineSegmentsGeometry: applyMatrix() has been renamed to applyMatrix4().`),this.applyMatrix4(e)}},M=class extends j{constructor(){super(),this.isLineGeometry=!0,this.type=`LineGeometry`}setPositions(e){let t=e.length-3,n=new Float32Array(2*t);for(let r=0;r<t;r+=3)n[2*r]=e[r],n[2*r+1]=e[r+1],n[2*r+2]=e[r+2],n[2*r+3]=e[r+3],n[2*r+4]=e[r+4],n[2*r+5]=e[r+5];return super.setPositions(n),this}setColors(e,t=3){let n=e.length-t,r=new Float32Array(2*n);if(t===3)for(let i=0;i<n;i+=t)r[2*i]=e[i],r[2*i+1]=e[i+1],r[2*i+2]=e[i+2],r[2*i+3]=e[i+3],r[2*i+4]=e[i+4],r[2*i+5]=e[i+5];else for(let i=0;i<n;i+=t)r[2*i]=e[i],r[2*i+1]=e[i+1],r[2*i+2]=e[i+2],r[2*i+3]=e[i+3],r[2*i+4]=e[i+4],r[2*i+5]=e[i+5],r[2*i+6]=e[i+6],r[2*i+7]=e[i+7];return super.setColors(r,t),this}fromLine(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}},N=class extends ne{constructor(e){super({type:`LineMaterial`,uniforms:d.clone(d.merge([h.common,h.fog,{worldUnits:{value:1},linewidth:{value:1},resolution:{value:new x(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}}])),vertexShader:`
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
					#include <${T>=154?`colorspace_fragment`:`encodings_fragment`}>
					#include <fog_fragment>
					#include <premultiplied_alpha_fragment>

				}
			`,clipping:!0}),this.isLineMaterial=!0,this.onBeforeCompile=function(){this.transparent?this.defines.USE_LINE_COLOR_ALPHA=`1`:delete this.defines.USE_LINE_COLOR_ALPHA},Object.defineProperties(this,{color:{enumerable:!0,get:function(){return this.uniforms.diffuse.value},set:function(e){this.uniforms.diffuse.value=e}},worldUnits:{enumerable:!0,get:function(){return`WORLD_UNITS`in this.defines},set:function(e){e===!0?this.defines.WORLD_UNITS=``:delete this.defines.WORLD_UNITS}},linewidth:{enumerable:!0,get:function(){return this.uniforms.linewidth.value},set:function(e){this.uniforms.linewidth.value=e}},dashed:{enumerable:!0,get:function(){return`USE_DASH`in this.defines},set(e){!!e!=`USE_DASH`in this.defines&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH=``:delete this.defines.USE_DASH}},dashScale:{enumerable:!0,get:function(){return this.uniforms.dashScale.value},set:function(e){this.uniforms.dashScale.value=e}},dashSize:{enumerable:!0,get:function(){return this.uniforms.dashSize.value},set:function(e){this.uniforms.dashSize.value=e}},dashOffset:{enumerable:!0,get:function(){return this.uniforms.dashOffset.value},set:function(e){this.uniforms.dashOffset.value=e}},gapSize:{enumerable:!0,get:function(){return this.uniforms.gapSize.value},set:function(e){this.uniforms.gapSize.value=e}},opacity:{enumerable:!0,get:function(){return this.uniforms.opacity.value},set:function(e){this.uniforms.opacity.value=e}},resolution:{enumerable:!0,get:function(){return this.uniforms.resolution.value},set:function(e){this.uniforms.resolution.value.copy(e)}},alphaToCoverage:{enumerable:!0,get:function(){return`USE_ALPHA_TO_COVERAGE`in this.defines},set:function(e){!!e!=`USE_ALPHA_TO_COVERAGE`in this.defines&&(this.needsUpdate=!0),e===!0?(this.defines.USE_ALPHA_TO_COVERAGE=``,this.extensions.derivatives=!0):(delete this.defines.USE_ALPHA_TO_COVERAGE,this.extensions.derivatives=!1)}}}),this.setValues(e)}},P=new b,F=new a,I=new a,L=new b,R=new b,z=new b,B=new a,V=new l,H=new c,U=new a,W=new g,G=new C,K=new b,q,J;function Y(e,t,n){return K.set(0,0,-t,1).applyMatrix4(e.projectionMatrix),K.multiplyScalar(1/K.w),K.x=J/n.width,K.y=J/n.height,K.applyMatrix4(e.projectionMatrixInverse),K.multiplyScalar(1/K.w),Math.abs(Math.max(K.x,K.y))}function ce(e,t){let n=e.matrixWorld,r=e.geometry,i=r.attributes.instanceStart,o=r.attributes.instanceEnd,s=Math.min(r.instanceCount,i.count);for(let r=0,c=s;r<c;r++){H.start.fromBufferAttribute(i,r),H.end.fromBufferAttribute(o,r),H.applyMatrix4(n);let s=new a,c=new a;q.distanceSqToSegment(H.start,H.end,c,s),c.distanceTo(s)<J*.5&&t.push({point:c,pointOnLine:s,distance:q.origin.distanceTo(c),object:e,face:null,faceIndex:r,uv:null,[O]:null})}}function le(e,t,n){let r=t.projectionMatrix,i=e.material.resolution,o=e.matrixWorld,s=e.geometry,c=s.attributes.instanceStart,l=s.attributes.instanceEnd,u=Math.min(s.instanceCount,c.count),d=-t.near;q.at(1,z),z.w=1,z.applyMatrix4(t.matrixWorldInverse),z.applyMatrix4(r),z.multiplyScalar(1/z.w),z.x*=i.x/2,z.y*=i.y/2,z.z=0,B.copy(z),V.multiplyMatrices(t.matrixWorldInverse,o);for(let t=0,s=u;t<s;t++){if(L.fromBufferAttribute(c,t),R.fromBufferAttribute(l,t),L.w=1,R.w=1,L.applyMatrix4(V),R.applyMatrix4(V),L.z>d&&R.z>d)continue;if(L.z>d){let e=L.z-R.z,t=(L.z-d)/e;L.lerp(R,t)}else if(R.z>d){let e=R.z-L.z,t=(R.z-d)/e;R.lerp(L,t)}L.applyMatrix4(r),R.applyMatrix4(r),L.multiplyScalar(1/L.w),R.multiplyScalar(1/R.w),L.x*=i.x/2,L.y*=i.y/2,R.x*=i.x/2,R.y*=i.y/2,H.start.copy(L),H.start.z=0,H.end.copy(R),H.end.z=0;let s=H.closestPointToPointParameter(B,!0);H.at(s,U);let u=S.lerp(L.z,R.z,s),f=u>=-1&&u<=1,p=B.distanceTo(U)<J*.5;if(f&&p){H.start.fromBufferAttribute(c,t),H.end.fromBufferAttribute(l,t),H.start.applyMatrix4(o),H.end.applyMatrix4(o);let r=new a,i=new a;q.distanceSqToSegment(H.start,H.end,i,r),n.push({point:i,pointOnLine:r,distance:q.origin.distanceTo(i),object:e,face:null,faceIndex:t,uv:null,[O]:null})}}}var X=class extends m{constructor(e=new j,t=new N({color:Math.random()*16777215})){super(e,t),this.isLineSegments2=!0,this.type=`LineSegments2`}computeLineDistances(){let e=this.geometry,t=e.attributes.instanceStart,n=e.attributes.instanceEnd,r=new Float32Array(2*t.count);for(let e=0,i=0,a=t.count;e<a;e++,i+=2)F.fromBufferAttribute(t,e),I.fromBufferAttribute(n,e),r[i]=i===0?0:r[i-1],r[i+1]=r[i]+F.distanceTo(I);let a=new o(r,2,1);return e.setAttribute(`instanceDistanceStart`,new i(a,1,0)),e.setAttribute(`instanceDistanceEnd`,new i(a,1,1)),this}raycast(e,t){let n=this.material.worldUnits,r=e.camera;r===null&&!n&&console.error(`LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.`);let i=e.params.Line2===void 0?0:e.params.Line2.threshold||0;q=e.ray;let a=this.matrixWorld,o=this.geometry,s=this.material;J=s.linewidth+i,o.boundingSphere===null&&o.computeBoundingSphere(),G.copy(o.boundingSphere).applyMatrix4(a);let c;if(c=n?J*.5:Y(r,Math.max(r.near,G.distanceToPoint(q.origin)),s.resolution),G.radius+=c,q.intersectsSphere(G)===!1)return;o.boundingBox===null&&o.computeBoundingBox(),W.copy(o.boundingBox).applyMatrix4(a);let l;l=n?J*.5:Y(r,Math.max(r.near,W.distanceToPoint(q.origin)),s.resolution),W.expandByScalar(l),q.intersectsBox(W)!==!1&&(n?ce(this,t):le(this,r,t))}onBeforeRender(e){let t=this.material.uniforms;t&&t.resolution&&(e.getViewport(P),this.material.uniforms.resolution.value.set(P.z,P.w))}},ue=class extends X{constructor(e=new M,t=new N({color:Math.random()*16777215})){super(e,t),this.isLine2=!0,this.type=`Line2`}},Z=e(n()),Q=Z.forwardRef(function({points:e,color:t=16777215,vertexColors:n,linewidth:r,lineWidth:i,segments:o,dashed:s,...c},l){var u;let d=y(e=>e.size),f=Z.useMemo(()=>o?new X:new ue,[o]),[p]=Z.useState(()=>new N),m=(n==null||(u=n[0])==null?void 0:u.length)===4?4:3,h=Z.useMemo(()=>{let r=o?new j:new M,i=e.map(e=>{let t=Array.isArray(e);return e instanceof a||e instanceof b?[e.x,e.y,e.z]:e instanceof x?[e.x,e.y,0]:t&&e.length===3?[e[0],e[1],e[2]]:t&&e.length===2?[e[0],e[1],0]:e});if(r.setPositions(i.flat()),n){t=16777215;let e=n.map(e=>e instanceof v?e.toArray():e);r.setColors(e.flat(),m)}return r},[e,o,n,m]);return Z.useLayoutEffect(()=>{f.computeLineDistances()},[e,f]),Z.useLayoutEffect(()=>{s?p.defines.USE_DASH=``:delete p.defines.USE_DASH,p.needsUpdate=!0},[s,p]),Z.useEffect(()=>()=>{h.dispose(),p.dispose()},[h]),Z.createElement(`primitive`,w({object:f,ref:l},c),Z.createElement(`primitive`,{object:h,attach:`geometry`}),Z.createElement(`primitive`,w({object:p,attach:`material`,color:t,vertexColors:!!n,resolution:[d.width,d.height],linewidth:r??i??1,dashed:s,transparent:m===4},c)))}),de={pockets:JSON.parse(`{"9":{"freq":[0.05,0.017,0.15,0.1,0.05,0.167,0.133,0.083,0.0,0.0,0.0,0.017,0.067,0.083,0.1,0.1,0.033,0.017,0.033,0.083,0.117,0.15,0.15,0.117,0.05,0.1,0.167,0.167,0.167,0.15,0.117,0.1,0.117,0.167,0.15,0.133,0.1,0.05,0.083,0.1,0.117,0.0,0.0,0.167,0.0,0.0,0.0,0.0,0.0,0.0,0.067,0.117,0.133,0.133,0.083,0.1,0.2,0.5,0.067,0.15,0.167,0.167,0.167,0.183,0.283,0.583,0.5,0.167,0.167,0.167,0.167,0.217,0.267,0.583,0.55,0.15,0.167,0.167,0.15,0.183,0.25,0.45,0.117,0.117,0.083,0.0,0.067,0.0,0.0,0.0,0.0,0.0,0.017,0.183,0.183,0.117,0.15,0.167,0.15,0.117,0.167,0.467,0.783,0.767,0.167,0.167,0.167,0.167,0.167,0.3,0.5,0.8,0.817,0.317,0.167,0.167,0.167,0.167,0.167,0.267,0.45,0.75,0.767,0.417,0.133,0.167,0.167,0.167,0.15,0.233,0.3,0.733,0.75,0.15,0.15,0.15,0.117,0.05,0.117,0.117,0.033,0.033,0.0,0.0,0.033,0.033,0.067,0.367,0.783,0.767,0.567,0.3,0.45,0.317,0.333,0.233,0.283,0.617,0.867,1.0,1.0,0.9,0.083,0.467,0.5,0.4,0.317,0.283,0.317,0.667,0.883,1.0,1.0,0.85,0.067,0.267,0.283,0.25,0.25,0.25,0.317,0.533,0.75,0.967,0.983,0.783,0.233,0.25,0.25,0.233,0.25,0.25,0.517,0.717,0.95,0.95,0.817,0.25,0.3,0.267,0.283,0.2,0.133,0.25,0.7,0.767,0.3,0.3,0.3,0.167,0.1,0.433,0.483,0.467,0.35,0.083,0.1,0.117,0.067,0.05,0.05,0.233,0.5,0.95,0.967,0.817,0.617,0.117,0.567,0.683,0.6,0.6,0.483,0.45,0.767,0.967,1.0,1.0,0.967,0.883,0.233,0.217,0.733,0.75,0.683,0.65,0.517,0.55,0.833,0.95,1.0,1.0,1.0,0.817,0.15,0.583,0.683,0.483,0.4,0.383,0.433,0.717,0.85,0.967,1.0,0.883,0.667,0.1,0.533,0.517,0.4,0.383,0.333,0.4,0.633,0.817,0.967,0.967,0.867,0.483,0.45,0.483,0.433,0.433,0.333,0.25,0.333,0.45,0.717,0.767,0.45,0.45,0.567,0.517,0.45,0.317,0.433,0.217,0.333,0.333,0.5,0.55,0.65,0.633,0.317,0.383,0.45,0.45,0.617,0.433,0.233,0.283,0.433,0.817,0.9,0.917,0.85,0.567,0.767,0.967,0.95,0.967,0.967,0.95,0.833,0.85,0.95,1.0,1.0,0.983,0.967,0.667,0.833,1.0,1.0,1.0,1.0,0.9,0.817,0.883,0.95,1.0,1.0,0.967,0.9,0.5,0.667,1.0,1.0,0.883,0.883,0.817,0.767,0.833,0.9,0.967,0.917,0.85,0.8,0.117,0.45,0.983,0.967,0.883,0.833,0.667,0.65,0.833,0.883,0.95,0.883,0.75,0.65,0.15,0.967,0.983,0.75,0.633,0.517,0.5,0.45,0.5,0.633,0.617,0.15,0.033,0.983,0.983,0.8,0.667,0.483,0.367,0.267,0.25,0.267,0.167,0.85,0.9,0.7,0.533,0.283,0.683,0.433,0.35,0.383,0.417,0.433,0.517,0.267,0.267,0.717,0.683,0.7,0.833,0.65,0.417,0.167,0.233,0.55,0.533,0.75,0.75,0.383,0.283,0.783,0.917,0.967,0.983,0.983,1.0,0.983,0.933,0.7,0.8,0.967,0.983,0.95,0.867,0.683,0.233,0.833,1.0,1.0,1.0,1.0,1.0,1.0,0.883,0.85,0.883,1.0,0.967,0.917,0.867,0.65,0.517,0.9,1.0,1.0,1.0,0.983,0.883,0.8,0.8,0.867,0.9,0.85,0.833,0.8,0.133,0.75,1.0,1.0,0.983,0.95,0.817,0.733,0.75,0.767,0.833,0.817,0.717,0.583,0.017,0.383,1.0,1.0,0.9,0.733,0.583,0.55,0.433,0.367,0.333,0.35,0.067,0.4,1.0,1.0,0.933,0.767,0.467,0.3,0.233,0.2,0.183,0.117,0.533,0.983,0.983,0.8,0.633,0.167,0.083,0.867,0.833,0.633,0.333,0.033,0.317,0.083,0.267,0.25,0.217,0.367,0.4,0.433,0.433,0.183,0.2,0.067,0.05,0.05,0.033,0.083,0.067,0.083,0.083,0.1,0.133,0.05,0.133,0.883,0.917,0.9,0.817,0.35,0.65,0.817,0.95,0.967,0.967,0.967,0.767,0.283,0.183,0.35,0.6,0.933,1.0,1.0,1.0,1.0,1.0,0.967,0.717,0.033,0.017,0.117,0.183,0.7,0.683,0.383,0.683,1.0,1.0,1.0,1.0,1.0,1.0,0.983,0.783,0.083,0.083,0.183,0.317,0.75,0.733,0.367,0.55,1.0,1.0,1.0,1.0,1.0,1.0,1.0,0.883,0.483,0.317,0.367,0.5,0.583,0.45,0.067,0.25,0.917,1.0,1.0,1.0,1.0,1.0,0.883,0.733,0.467,0.333,0.25,0.333,0.367,0.117,0.717,0.983,1.0,1.0,0.967,0.7,0.333,0.217,0.133,0.1,0.1,0.067,0.033,0.95,1.0,1.0,0.867,0.55,0.05,0.05,0.017,0.017,0.083,0.05,0.733,1.0,0.983,0.783,0.317,0.0,0.5,0.967,0.983,0.7,0.267,0.0,0.6,0.683,0.35,0.15,0.183,0.2,0.333,0.167,0.183,0.25,0.333,0.4,0.267,0.167,0.183,0.167,0.167,0.167,0.167,0.2,0.233,0.167,0.167,0.167,0.15,0.15,0.15,0.15,0.15,0.15,0.15,0.0,0.1,0.117,0.133,0.133,0.05,0.083,0.133,0.15,0.15,0.067,0.15,0.15,0.083,0.167,0.133,0.05,0.1,0.083,0.05,0.067,0.017,0.0,0.567,0.833,0.95,0.983,0.95,0.8,0.2,0.267,0.817,0.883,1.0,1.0,1.0,0.983,0.65,0.15,0.65,0.95,0.983,1.0,1.0,1.0,1.0,0.9,0.433,0.383,0.467,0.75,0.983,1.0,1.0,1.0,1.0,1.0,0.9,0.517,0.45,0.433,0.15,0.783,1.0,1.0,1.0,1.0,1.0,1.0,0.917,0.717,0.1,0.067,0.05,0.1,0.267,0.167,0.583,1.0,1.0,1.0,1.0,1.0,0.983,0.833,0.417,0.15,0.067,0.1,0.083,0.1,0.1,0.917,1.0,1.0,1.0,0.883,0.583,0.067,0.05,0.033,0.017,0.083,0.05,0.783,0.983,1.0,1.0,0.717,0.267,0.017,0.75,1.0,1.0,0.617,0.183,0.483,0.967,0.95,0.617,0.217,0.5,0.583,0.25,0.117,0.15,0.133,0.283,0.05,0.167,0.233,0.267,0.233,0.183,0.183,0.2,0.15,0.117,0.133,0.183,0.2,0.133,0.05,0.083,0.2,0.183,0.183,0.15,0.15,0.15,0.15,0.15,0.133,0.017,0.083,0.183,0.183,0.133,0.117,0.117,0.117,0.117,0.117,0.133,0.133,0.033,0.15,0.167,0.167,0.117,0.083,0.1,0.083,0.017,0.15,0.15,0.133,0.083,0.067,0.0,0.117,0.133,0.083,0.067,0.083,0.083,0.067,0.017,0.067,0.067,0.017,0.0,0.017,0.0,0.0,0.283,0.683,0.65,0.117,0.833,0.883,0.833,0.867,0.933,1.0,1.0,0.983,0.883,0.3,0.617,0.883,0.95,1.0,1.0,1.0,1.0,0.533,0.1,0.617,0.883,1.0,1.0,1.0,1.0,1.0,0.633,0.183,0.25,0.567,0.967,1.0,1.0,1.0,1.0,1.0,0.733,0.35,0.6,1.0,1.0,1.0,1.0,1.0,1.0,0.8,0.367,0.467,1.0,1.0,1.0,1.0,1.0,0.967,0.55,0.2,0.333,0.917,1.0,1.0,1.0,0.8,0.35,0.733,0.933,1.0,1.0,0.533,0.383,0.85,0.8,0.233,0.65,0.65,0.183,0.15,0.017,0.233,0.233,0.017,0.017,0.183,0.317,0.317,0.2,0.133,0.017,0.017,0.017,0.017,0.0,0.183,0.233,0.217,0.15,0.133,0.05,0.033,0.05,0.017,0.0,0.05,0.25,0.267,0.117,0.133,0.1,0.117,0.133,0.133,0.117,0.1,0.0,0.233,0.317,0.183,0.117,0.1,0.067,0.083,0.1,0.1,0.1,0.083,0.0,0.233,0.183,0.15,0.067,0.05,0.05,0.05,0.067,0.033,0.033,0.017,0.0,0.15,0.133,0.117,0.067,0.067,0.017,0.017,0.017,0.017,0.017,0.017,0.0,0.0,0.083,0.1,0.067,0.017,0.017,0.0,0.0,0.1,0.1,0.05,0.017,0.017,0.033,0.033,0.017,0.017,0.317,0.7,0.667,0.45,0.333,0.217,0.067,0.067,0.517,0.8,0.9,0.767,0.45,0.867,0.95,1.0,1.0,1.0,0.95,0.45,0.15,0.583,0.833,0.983,1.0,1.0,1.0,1.0,0.617,0.183,0.4,0.717,0.933,1.0,1.0,1.0,1.0,0.717,0.4,0.367,0.783,0.95,1.0,1.0,1.0,1.0,0.75,0.417,0.35,0.883,0.967,1.0,1.0,1.0,1.0,0.85,0.5,0.367,0.95,0.983,1.0,1.0,1.0,0.967,0.617,0.75,0.933,1.0,1.0,0.767,0.417,0.717,0.85,0.85,0.4,0.55,0.55,0.067,0.3,0.2,0.2,0.0,0.167,0.433,0.35,0.217,0.1,0.3,0.283,0.233,0.167,0.133,0.017,0.017,0.017,0.283,0.2,0.133,0.067,0.067,0.067,0.083,0.1,0.083,0.033,0.15,0.283,0.25,0.083,0.05,0.033,0.05,0.067,0.1,0.1,0.05,0.0,0.233,0.2,0.167,0.05,0.05,0.033,0.033,0.05,0.067,0.067,0.05,0.0,0.183,0.15,0.117,0.083,0.05,0.05,0.017,0.017,0.017,0.017,0.017,0.0,0.1,0.117,0.083,0.05,0.017,0.017,0.017,0.0,0.0,0.0,0.0,0.0,0.1,0.1,0.067,0.017,0.017,0.05,0.067,0.033,0.067,0.483,0.35,0.483,0.583,0.6,0.6,0.45,0.067,0.15,0.45,0.683,0.633,0.067,0.683,0.8,0.9,0.967,0.983,0.983,0.883,0.167,0.517,0.75,0.967,1.0,0.983,0.983,0.983,0.733,0.033,0.233,0.483,0.983,1.0,1.0,1.0,0.967,0.767,0.2,0.433,0.983,1.0,1.0,1.0,0.983,0.767,0.233,0.517,0.983,1.0,1.0,1.0,0.983,0.883,0.2,0.433,0.917,1.0,1.0,0.983,0.917,0.817,0.133,0.233,0.517,0.817,0.867,0.067,0.083,0.3,0.317,0.133,0.367,0.367,0.2,0.083,0.0,0.2,0.2,0.133,0.1,0.05,0.017,0.017,0.033,0.0,0.2,0.317,0.233,0.05,0.033,0.017,0.017,0.033,0.033,0.017,0.0,0.267,0.4,0.283,0.183,0.067,0.05,0.033,0.033,0.017,0.017,0.0,0.0,0.333,0.2,0.183,0.067,0.05,0.033,0.033,0.05,0.05,0.067,0.033,0.0,0.183,0.15,0.133,0.067,0.05,0.033,0.033,0.017,0.017,0.017,0.017,0.133,0.133,0.133,0.05,0.033,0.117,0.117,0.117,0.367,0.483,0.567,0.483,0.433,0.1,0.4,0.483,0.6,0.517,0.033,0.067,0.05,0.233,0.517,0.55,0.35,0.6,0.683,0.8,0.983,0.983,0.983,0.85,0.35,0.033,0.3,0.517,0.717,0.883,0.983,0.983,0.983,0.95,0.283,0.067,0.333,0.883,0.967,1.0,1.0,1.0,0.967,0.183,0.233,0.917,1.0,1.0,1.0,1.0,0.967,0.2,0.133,0.933,1.0,1.0,1.0,1.0,0.967,0.15,0.833,0.967,1.0,1.0,0.983,0.917,0.1,0.85,0.9,0.667,0.15,0.15,0.133,0.283,0.0,0.0,0.0,0.233,0.35,0.333,0.233,0.017,0.017,0.0,0.35,0.283,0.183,0.017,0.017,0.0,0.0,0.217,0.15,0.133,0.083,0.067,0.05,0.05,0.033,0.033,0.033,0.167,0.133,0.133,0.067,0.05,0.117,0.133,0.1,0.217,0.083,0.283,0.25,0.083,0.2,0.517,0.5,0.267,0.017,0.4,0.133,0.683,0.317,0.767,0.85,0.7,0.05,0.317,0.933,0.983,1.0,1.0,0.867,0.483,0.05,0.367,0.583,0.967,1.0,1.0,1.0,0.883,0.533,0.783,1.0,1.0,1.0,1.0,0.517,0.733,0.967,1.0,1.0,1.0,0.983,0.333,0.9,1.0,1.0,1.0,1.0,0.967,0.083,0.667,0.967,1.0,1.0,0.983,0.85,0.0,0.75,0.9,0.65,0.25,0.133,0.25,0.1,0.2,0.117,0.017,0.0,0.133,0.117,0.083,0.067,0.067,0.067,0.067,0.067,0.033,0.083,0.083,0.067,0.067,0.033,0.317,0.133,0.4,0.483,0.317,0.1,0.283,0.333,0.117,0.05,0.05,0.0,0.533,0.683,0.583,0.25,0.767,0.867,0.767,0.583,0.917,0.983,1.0,1.0,0.933,0.633,0.967,1.0,1.0,1.0,0.95,0.5,1.0,1.0,1.0,1.0,0.733,0.95,1.0,1.0,1.0,1.0,0.333,1.0,1.0,1.0,1.0,0.883,0.017,0.983,1.0,1.0,0.967,0.7,0.0,0.85,0.883,0.533,0.083,0.033,0.1,0.083,0.1,0.1,0.033,0.267,0.15,0.033,0.283,0.333,0.233,0.1,0.0,0.083,0.25,0.083,0.067,0.0,0.0,0.083,0.167,0.067,0.0,0.05,0.017,0.067,0.15,0.55,0.65,0.283,0.333,0.567,0.883,0.917,0.5,0.25,0.933,0.983,1.0,1.0,0.967,0.683,0.983,1.0,1.0,1.0,0.967,0.717,1.0,1.0,1.0,1.0,0.933,0.467,0.933,1.0,1.0,1.0,1.0,0.533,0.983,1.0,1.0,1.0,1.0,0.883,0.0,0.983,0.983,1.0,1.0,0.967,0.617,0.833,0.933,0.967,0.983,0.467,0.817,0.783,0.233,0.133,0.183,0.15,0.083,0.067,0.05,0.033,0.283,0.45,0.333,0.35,0.45,0.283,0.117,0.133,0.0,0.083,0.0,0.717,0.333,0.217,0.05,0.033,0.117,0.617,0.5,0.333,0.117,0.133,0.283,0.233,0.283,0.433,0.417,0.367,0.483,0.767,0.717,0.217,0.267,0.417,0.75,0.783,0.983,0.983,0.467,0.133,1.0,1.0,1.0,1.0,0.933,0.667,1.0,1.0,1.0,1.0,0.983,0.75,0.0,1.0,1.0,1.0,1.0,0.983,0.683,0.983,1.0,1.0,1.0,1.0,0.8,0.95,1.0,1.0,1.0,1.0,1.0,0.933,0.033,0.9,0.983,1.0,1.0,1.0,1.0,0.967,0.667,0.75,0.9,0.983,0.983,0.983,0.983,0.733,0.133,0.767,0.917,0.95,0.95,0.967,0.55,0.6,0.667,0.6,0.617,0.5,0.467,0.483,0.183,0.55,0.333,0.367,0.417,0.283,0.2,0.05,0.1,0.183,0.15,0.117,0.617,0.717,0.517,0.3,0.733,0.733,0.683,0.483,0.533,0.683,0.717,0.517,0.65,0.217,0.7,0.467,0.683,0.817,0.433,0.4,0.25,0.117,0.8,0.433,0.367,0.3,0.283,0.35,0.333,0.133,0.85,0.917,0.95,0.917,0.8,0.817,0.767,0.533,0.883,0.983,0.983,0.967,0.917,0.917,0.917,0.683,0.183,0.85,1.0,0.983,0.967,0.967,1.0,1.0,0.367,0.983,1.0,1.0,1.0,1.0,1.0,0.5,0.2,0.983,1.0,1.0,1.0,1.0,0.967,0.75,0.167,0.983,1.0,1.0,1.0,1.0,0.967,0.95,0.233,0.983,1.0,1.0,1.0,1.0,0.983,0.967,0.183,0.95,1.0,1.0,1.0,1.0,1.0,0.983,0.9,0.95,0.967,1.0,1.0,1.0,1.0,1.0,1.0,0.8,0.8,0.95,0.983,1.0,1.0,1.0,1.0,1.0,1.0,0.417,0.967,1.0,1.0,1.0,1.0,1.0,1.0,0.883,0.867,1.0,1.0,1.0,1.0,1.0,0.983,0.867,0.5,0.783,0.983,1.0,0.983,1.0,1.0,0.983,0.533,0.967,0.933,0.917,0.967,0.983,0.95,0.5,0.817,0.783,0.6,0.7,0.633,0.433,0.733,0.217,0.433,0.4,0.433,0.317,0.317,0.683,0.733,0.633,0.5,0.533,0.733,0.767,0.683,0.65,0.633,0.7,0.767,0.6,0.033,0.533,0.467,0.183,0.567,0.667,0.717,0.033,0.133,0.683,0.85,0.9,0.733,0.15,0.733,0.617,0.133,0.233,0.767,0.867,0.917,0.817,0.15,0.467,0.733,0.583,0.367,0.383,0.517,0.583,0.817,0.85,0.617,0.3,0.033,0.433,0.65,0.817,0.717,0.683,0.75,0.767,0.85,0.8,0.317,0.183,0.617,0.917,0.95,0.983,0.967,0.967,0.967,0.967,0.867,0.283,0.933,0.983,1.0,0.983,0.983,0.983,1.0,0.933,0.333,1.0,1.0,1.0,1.0,1.0,1.0,1.0,0.45,0.967,1.0,1.0,1.0,1.0,1.0,1.0,0.65,0.317,0.983,1.0,1.0,1.0,1.0,1.0,0.967,0.9,0.283,0.983,1.0,1.0,1.0,1.0,1.0,0.983,0.967,0.433,0.983,1.0,1.0,1.0,1.0,1.0,1.0,0.967,0.233,1.0,1.0,1.0,1.0,1.0,1.0,1.0,0.95,0.117,0.917,0.933,1.0,1.0,1.0,1.0,1.0,1.0,0.967,0.767,0.717,0.933,0.967,1.0,1.0,1.0,1.0,1.0,1.0,0.85,0.45,0.967,1.0,1.0,1.0,1.0,1.0,1.0,1.0,0.45,0.933,1.0,1.0,1.0,1.0,1.0,1.0,1.0,0.433,0.667,0.983,1.0,1.0,1.0,1.0,1.0,1.0,0.633,0.483,0.7,0.967,0.983,0.967,1.0,1.0,0.983,0.7,0.1,0.2,0.3,0.3,0.317,0.85,0.85,0.633,0.333,0.667,0.75,0.6,0.483,0.667,0.717,0.583,0.717,0.717,0.917,0.933,0.917,0.95,0.933,0.867,0.367,0.6,0.7,0.583,0.1,0.117,0.617,0.683,0.567,0.233,0.333,0.167,0.4,0.717,0.733,0.65,0.5,0.733,0.833,0.767,0.4,0.167,0.617,0.7,0.683,0.433,0.1,0.45,0.733,0.85,0.9,0.75,0.567,0.367,0.267,0.667,0.667,0.683,0.633,0.2,0.633,0.733,0.867,0.933,0.933,0.917,0.85,0.8,0.85,0.933,0.967,0.9,0.333,0.7,0.767,0.867,0.95,0.95,0.95,0.933,0.883,0.967,0.983,1.0,0.967,0.567,0.65,0.783,0.933,0.95,0.917,0.917,0.883,0.75,0.55,0.65,0.867,0.967,1.0,1.0,0.2,0.733,0.9,0.95,0.967,0.967,0.983,0.95,0.7,0.517,0.267,0.333,0.75,0.917,0.983,0.933,0.833,0.933,1.0,1.0,1.0,1.0,1.0,1.0,0.667,0.317,0.067,0.567,0.733,0.867,0.983,1.0,1.0,1.0,1.0,1.0,1.0,0.7,0.367,0.933,1.0,1.0,1.0,1.0,1.0,1.0,1.0,0.9,0.783,0.967,1.0,1.0,1.0,1.0,1.0,1.0,0.95,0.867,0.883,1.0,1.0,1.0,1.0,1.0,1.0,0.983,0.967,0.667,1.0,1.0,1.0,1.0,1.0,1.0,0.983,0.967,0.633,1.0,1.0,1.0,1.0,1.0,1.0,1.0,0.967,0.2,0.967,1.0,1.0,1.0,1.0,1.0,0.983,0.9,0.017,0.817,1.0,1.0,1.0,1.0,1.0,1.0,0.967,0.833,0.517,0.717,0.85,1.0,1.0,1.0,1.0,1.0,1.0,0.95,0.683,0.467,0.867,0.933,1.0,1.0,1.0,1.0,1.0,1.0,0.883,0.3,0.867,0.967,1.0,1.0,1.0,1.0,1.0,1.0,0.933,0.333,0.283,0.733,0.883,1.0,1.0,0.983,0.983,1.0,1.0,0.867,0.25,0.45,0.65,0.733,0.967,0.983,0.867,0.95,1.0,0.983,0.617,0.083,0.333,0.517,0.533,0.35,0.183,0.767,0.75,0.217,0.017,0.35,0.283,0.333,0.417,0.267,0.067,0.5,0.717,0.717,0.883,0.933,0.933,0.783,0.167,0.883,0.883,0.9,0.833,0.333,0.1,0.65,0.183,0.183,0.083,0.5,0.367,0.267,0.55,0.633,0.467,0.083,0.6,0.65,0.55,0.083,0.733,0.767,0.883,0.867,0.617,0.4,0.15,0.383,0.617,0.6,0.067,0.117,0.717,0.8,0.867,0.883,0.833,0.733,0.567,0.517,0.217,0.183,0.533,0.6,0.6,0.117,0.267,0.733,0.767,0.85,0.9,0.95,0.933,0.95,0.983,0.95,1.0,0.983,0.933,0.583,0.217,0.133,0.417,0.783,0.783,0.85,0.917,0.967,0.933,0.983,0.983,0.983,1.0,1.0,0.983,0.667,0.183,0.6,0.833,0.967,0.95,0.917,0.9,0.867,0.85,0.833,0.9,0.983,1.0,1.0,1.0,0.683,0.117,0.5,0.867,0.967,0.983,0.967,0.967,0.95,0.883,0.783,0.583,0.683,0.9,0.983,1.0,1.0,0.267,0.633,0.833,1.0,1.0,1.0,1.0,1.0,1.0,0.833,0.7,0.25,0.233,0.583,0.8,0.917,0.633,0.767,0.917,1.0,1.0,1.0,1.0,1.0,1.0,0.9,0.75,0.117,0.5,0.433,1.0,1.0,1.0,1.0,1.0,1.0,1.0,0.983,0.9,0.25,0.967,1.0,1.0,1.0,1.0,1.0,1.0,0.967,0.95,0.533,0.85,1.0,1.0,1.0,1.0,1.0,1.0,0.983,0.967,0.817,0.283,1.0,1.0,1.0,1.0,1.0,1.0,1.0,0.983,0.733,1.0,1.0,1.0,1.0,1.0,0.983,0.95,0.167,0.933,1.0,1.0,1.0,1.0,1.0,0.983,0.883,0.983,1.0,1.0,1.0,1.0,1.0,0.933,0.767,0.6,0.683,0.983,1.0,1.0,1.0,1.0,1.0,0.917,0.467,0.35,0.65,0.8,0.983,1.0,1.0,1.0,1.0,1.0,0.817,0.233,0.167,0.3,0.7,0.883,0.983,0.983,0.967,0.983,1.0,1.0,0.8,0.217,0.317,0.2,0.067,0.35,0.5,0.633,0.767,0.933,0.95,0.85,0.95,1.0,1.0,0.55,0.15,0.45,0.633,0.667,0.683,0.817,0.7,0.55,0.733,0.983,0.983,0.333,0.483,0.6,0.617,0.6,0.283,0.067,0.15,0.55,0.55,0.1,0.333,0.533,0.467,0.35,0.367,0.467,0.233,0.05,0.4,0.517,0.683,0.567,0.817,0.833,0.817,0.683,0.15,0.833,0.8,0.133,0.017,0.317,0.667,0.75,0.733,0.267,0.067,0.633,0.783,0.867,0.85,0.567,0.35,0.05,0.1,0.783,0.85,0.85,0.85,0.833,0.7,0.183,0.067,0.117,0.75,0.833,0.85,0.85,0.783,0.7,0.483,0.383,0.05,0.333,0.233,0.133,0.233,0.717,0.75,0.783,0.783,0.75,0.783,0.883,0.9,0.983,0.967,0.983,0.9,0.567,0.183,0.183,0.317,0.767,0.75,0.767,0.733,0.767,0.783,0.883,0.967,1.0,1.0,1.0,0.983,0.75,0.283,0.367,0.75,0.817,0.733,0.733,0.733,0.817,0.833,0.883,0.983,1.0,1.0,1.0,1.0,0.8,0.483,0.2,0.817,0.917,0.95,0.867,0.817,0.817,0.833,0.817,0.9,0.95,1.0,1.0,1.0,1.0,0.85,0.35,0.283,0.5,0.967,1.0,1.0,0.983,0.983,0.983,0.95,0.883,0.717,0.667,0.9,0.967,0.967,0.917,0.217,0.4,0.633,0.983,1.0,1.0,1.0,0.983,0.983,1.0,0.95,0.35,0.217,0.3,0.583,0.683,0.467,0.967,1.0,1.0,1.0,1.0,1.0,1.0,1.0,1.0,0.15,0.017,0.983,1.0,1.0,1.0,1.0,1.0,1.0,1.0,1.0,0.2,0.017,1.0,1.0,1.0,1.0,1.0,1.0,1.0,1.0,0.5,0.05,1.0,1.0,1.0,1.0,1.0,1.0,1.0,0.983,0.55,0.067,0.967,1.0,1.0,1.0,1.0,1.0,0.983,0.967,0.4,1.0,1.0,1.0,1.0,1.0,0.983,0.933,0.217,0.967,1.0,1.0,1.0,0.95,0.767,0.533,0.233,0.35,0.75,0.833,0.95,1.0,0.967,0.933,0.45,0.133,0.183,0.167,0.233,0.2,0.317,0.4,0.633,0.633,0.75,0.65,0.133,0.433,0.417,0.25,0.267,0.233,0.183,0.15,0.217,0.217,0.3,0.4,0.5,0.533,0.117,0.017,0.667,0.45,0.35,0.383,0.483,0.667,0.7,0.55,0.383,0.183,0.1,0.117,0.15,0.283,0.35,0.1,0.633,0.35,0.333,0.533,0.733,0.733,0.667,0.583,0.2,0.067,0.083,0.117,0.3,0.25,0.1,0.417,0.8,0.8,0.733,0.567,0.033,0.433,0.533,0.75,0.783,0.65,0.317,0.333,0.383,0.167,0.583,0.617,0.533,0.017,0.033,0.083,0.167,0.15,0.017,0.067,0.05,0.433,0.617,0.75,0.767,0.467,0.15,0.067,0.1,0.55,0.683,0.867,0.85,0.7,0.45,0.1,0.15,0.75,0.817,0.85,0.833,0.783,0.667,0.1,0.1,0.167,0.783,0.817,0.817,0.817,0.717,0.65,0.267,0.167,0.25,0.667,0.733,0.717,0.7,0.667,0.633,0.633,0.717,0.867,0.917,0.967,0.917,0.317,0.333,0.683,0.75,0.817,0.983,1.0,1.0,1.0,0.633,0.2,0.417,0.75,0.85,0.933,1.0,1.0,1.0,1.0,0.833,0.45,0.15,0.217,0.8,0.9,0.817,0.867,0.967,1.0,1.0,1.0,0.983,0.783,0.45,0.133,0.267,0.383,0.933,0.983,0.983,0.95,0.867,0.65,0.683,0.883,0.917,0.867,0.383,0.183,0.35,0.517,0.983,1.0,1.0,0.967,0.95,0.933,0.917,0.833,0.1,0.183,0.35,0.617,0.55,0.95,1.0,1.0,1.0,1.0,1.0,1.0,1.0,0.967,1.0,1.0,1.0,1.0,1.0,1.0,1.0,1.0,0.95,0.017,0.967,1.0,1.0,1.0,1.0,1.0,1.0,1.0,0.983,0.183,1.0,1.0,1.0,1.0,1.0,1.0,1.0,0.983,0.417,0.95,1.0,1.0,1.0,1.0,1.0,0.983,0.983,0.5,1.0,1.0,1.0,1.0,0.983,0.983,0.967,0.283,1.0,1.0,0.933,0.833,0.683,0.383,0.9,0.95,0.8,0.55,0.217,0.333,0.233,0.117,0.117,0.067,0.033,0.167,0.3,0.433,0.267,0.183,0.0,0.5,0.417,0.383,0.433,0.417,0.317,0.233,0.083,0.033,0.067,0.05,0.15,0.15,0.2,0.1,0.0,0.617,0.633,0.617,0.683,0.683,0.717,0.683,0.417,0.217,0.033,0.067,0.133,0.117,0.033,0.683,0.55,0.683,0.733,0.783,0.733,0.55,0.367,0.0,0.117,0.133,0.133,0.15,0.367,0.55,0.817,0.817,0.733,0.45,0.4,0.8,0.833,0.7,0.367,0.333,0.45,0.167,0.017,0.0,0.083,0.05,0.033,0.05,0.067,0.05,0.0,0.1,0.15,0.133,0.15,0.25,0.417,0.517,0.117,0.017,0.1,0.167,0.15,0.267,0.4,0.6,0.65,0.383,0.067,0.233,0.233,0.283,0.467,0.583,0.683,0.683,0.5,0.183,0.1,0.233,0.267,0.317,0.55,0.633,0.717,0.633,0.3,0.217,0.417,0.45,0.517,0.6,0.6,0.367,0.183,0.033,0.2,0.4,0.5,0.483,0.85,0.733,0.45,0.033,0.15,0.15,0.167,0.217,0.617,0.683,0.883,0.933,0.9,0.767,0.35,0.167,0.2,0.3,0.767,0.85,0.733,0.417,0.767,0.917,0.883,0.85,0.35,0.217,0.2,0.317,0.417,0.95,1.0,0.9,0.067,0.117,0.133,0.417,0.433,0.217,0.217,0.367,0.583,1.0,1.0,0.983,0.967,0.833,0.083,0.2,0.867,0.983,1.0,1.0,1.0,1.0,0.967,0.95,0.817,0.483,1.0,1.0,1.0,1.0,1.0,1.0,0.983,0.917,0.583,0.967,1.0,0.983,0.983,1.0,1.0,1.0,0.983,0.883,0.033,0.983,0.983,0.967,0.967,1.0,1.0,1.0,0.95,0.083,0.933,0.917,0.95,0.983,0.983,0.983,0.95,0.183,0.95,0.967,0.967,0.967,0.95,0.85,0.083,0.9,0.55,0.35,0.2,0.1,0.55,0.15,0.45,0.417,0.4,0.35,0.017,0.0,0.55,0.583,0.533,0.567,0.583,0.367,0.317,0.05,0.0,0.0,0.733,0.717,0.75,0.783,0.767,0.683,0.25,0.067,0.7,0.683,0.783,0.817,0.817,0.833,0.483,0.233,0.333,0.383,0.667,0.8,0.85,0.867,0.667,0.5,0.4,0.533,0.85,0.85,0.733,0.483,0.383,0.233,0.0,0.0,0.1,0.083,0.033,0.017,0.017,0.0,0.117,0.15,0.15,0.083,0.1,0.217,0.217,0.0,0.2,0.183,0.167,0.133,0.183,0.25,0.317,0.067,0.017,0.217,0.333,0.417,0.283,0.217,0.35,0.383,0.417,0.133,0.083,0.317,0.383,0.533,0.467,0.35,0.467,0.45,0.133,0.133,0.233,0.367,0.717,0.667,0.45,0.467,0.067,0.15,0.15,0.2,0.35,0.633,0.683,0.45,0.267,0.15,0.167,0.167,0.2,0.467,0.767,0.75,0.483,0.55,0.167,0.167,0.217,0.433,0.85,0.817,0.633,0.483,0.45,0.317,0.183,0.2,0.333,0.6,0.983,1.0,0.867,0.083,0.217,0.117,0.25,0.467,0.717,1.0,1.0,0.967,0.917,0.567,0.033,0.367,0.917,0.983,1.0,1.0,1.0,1.0,0.9,0.883,0.467,0.983,1.0,1.0,1.0,1.0,1.0,0.983,0.967,0.733,0.467,0.0,0.017,0.0,0.0,0.017,0.033,0.917,0.983,0.983,0.95,0.95,1.0,0.983,0.933,0.817,0.017,0.05,0.0,0.0,0.017,0.917,0.7,0.767,0.967,0.983,0.983,0.883,0.05,0.117,0.05,0.6,0.65,0.917,0.95,0.983,0.867,0.05,0.717,0.833,0.817,0.867,0.517,0.167,0.15,0.483,0.45,0.533,0.533,0.55,0.55,0.433,0.75,0.733,0.75,0.783,0.733,0.7,0.283,0.683,0.783,0.817,0.833,0.817,0.5,0.25,0.35,0.617,0.783,0.817,0.817,0.683,0.5,0.417,0.6,0.783,0.8,0.6,0.467,0.133,0.35,0.433,0.033,0.0,0.0,0.083,0.15,0.1,0.017,0.0,0.0,0.25,0.267,0.15,0.033,0.0,0.0,0.167,0.4,0.55,0.633,0.45,0.117,0.183,0.233,0.55,0.7,0.833,0.683,0.267,0.167,0.233,0.317,0.717,0.883,0.95,0.917,0.583,0.067,0.167,0.233,0.333,0.75,0.933,0.983,0.917,0.617,0.167,0.167,0.2,0.767,0.967,1.0,0.917,0.433,0.15,0.167,0.183,0.733,0.95,0.983,0.967,0.483,0.2,0.233,0.583,0.967,0.983,0.983,0.783,0.533,0.15,0.1,0.183,0.25,0.633,0.9,1.0,1.0,0.95,0.767,0.317,0.15,0.15,0.15,0.133,0.033,0.217,0.3,0.683,0.933,1.0,1.0,0.983,0.933,0.483,0.417,0.133,0.117,0.133,0.067,0.033,0.017,0.067,0.2,0.333,0.783,0.967,1.0,1.0,0.933,0.767,0.567,0.517,0.383,0.117,0.133,0.117,0.017,0.033,0.0,0.017,0.1,0.267,0.55,0.767,0.583,0.3,0.15,0.167,0.433,0.617,0.617,0.35,0.167,0.083,0.0,0.0,0.017,0.033,0.1,0.017,0.033,0.183,0.35,0.617,0.317,0.267,0.117,0.05,0.0,0.05,0.133,0.3,0.117,0.25,0.083,0.033,0.033,0.1,0.6,0.533,0.667,0.667,0.583,0.617,0.583,0.7,0.767,0.767,0.767,0.8,0.867,0.567,0.15,0.75,0.85,0.85,0.9,0.85,0.633,0.333,0.55,0.75,0.9,0.867,0.833,0.667,0.6,0.533,0.683,0.75,0.7,0.617,0.517,0.383,0.45,0.067,0.033,0.133,0.133,0.05,0.367,0.55,0.65,0.467,0.2,0.25,0.567,0.767,0.85,0.683,0.233,0.183,0.25,0.367,0.783,0.933,0.967,0.967,0.617,0.167,0.333,0.483,0.9,0.967,1.0,1.0,0.583,0.367,0.15,0.2,0.35,0.95,1.0,1.0,1.0,0.517,0.383,0.15,0.1,0.183,0.317,0.917,1.0,1.0,0.983,0.533,0.4,0.183,0.133,0.117,0.1,0.167,0.217,0.683,0.933,1.0,0.983,0.783,0.55,0.25,0.183,0.133,0.133,0.133,0.133,0.017,0.167,0.217,0.55,0.9,1.0,1.0,0.917,0.75,0.317,0.25,0.15,0.15,0.133,0.15,0.117,0.067,0.017,0.05,0.183,0.217,0.45,0.683,0.983,1.0,0.933,0.8,0.383,0.3,0.15,0.15,0.133,0.133,0.133,0.083,0.033,0.033,0.133,0.217,0.433,0.667,0.933,0.95,0.767,0.55,0.333,0.317,0.133,0.167,0.133,0.067,0.05,0.017,0.017,0.067,0.167,0.35,0.467,0.25,0.067,0.017,0.017,0.067,0.15,0.2,0.133,0.117,0.033,0.033,0.0,0.017,0.05,0.15,0.2,0.033,0.0,0.0,0.0,0.133,0.033,0.65,0.6,0.65,0.667,0.633,0.567,0.1,0.75,0.75,0.817,0.9,0.9,0.65,0.133,0.717,0.85,0.883,0.933,0.883,0.75,0.367,0.0,0.683,0.867,0.933,0.9,0.833,0.75,0.617,0.183,0.783,0.783,0.1,0.333,0.083,0.15,0.317,0.717,0.617,0.233,0.533,0.867,0.933,1.0,0.967,0.767,0.633,0.433,0.033,0.5,0.733,0.967,1.0,1.0,1.0,0.8,0.683,0.483,0.4,0.033,0.383,0.8,0.967,0.983,1.0,1.0,0.733,0.6,0.417,0.367,0.3,0.033,0.15,0.567,0.983,0.983,1.0,1.0,0.75,0.633,0.383,0.333,0.283,0.283,0.1,0.117,0.083,0.083,0.183,0.583,0.817,0.967,0.933,0.85,0.75,0.367,0.333,0.283,0.233,0.133,0.133,0.167,0.15,0.033,0.1,0.133,0.35,0.55,0.933,0.95,0.867,0.783,0.383,0.35,0.233,0.133,0.15,0.167,0.183,0.15,0.1,0.017,0.05,0.067,0.15,0.217,0.683,0.867,0.817,0.75,0.45,0.317,0.033,0.15,0.15,0.167,0.15,0.167,0.117,0.033,0.017,0.05,0.133,0.183,0.45,0.633,0.7,0.6,0.35,0.2,0.017,0.133,0.133,0.15,0.15,0.1,0.017,0.017,0.0,0.083,0.067,0.017,0.033,0.033,0.133,0.133,0.117,0.067,0.017,0.017,0.133,0.05,0.033,0.0,0.033,0.0,0.633,0.383,0.65,0.65,0.083,0.017,0.75,0.733,0.833,0.917,0.85,0.217,0.05,0.783,0.917,0.95,0.95,0.85,0.483,0.083,0.95,0.867,0.767,0.533,0.467,0.283,0.817,0.9,1.0,0.983,0.8,0.8,0.65,0.617,0.267,0.583,0.967,0.983,1.0,0.983,0.883,0.817,0.6,0.583,0.267,0.183,0.6,0.967,0.983,1.0,1.0,0.833,0.783,0.55,0.483,0.4,0.383,0.067,0.283,0.933,0.983,1.0,1.0,0.867,0.767,0.517,0.467,0.417,0.433,0.367,0.067,0.033,0.1,0.45,0.733,0.983,0.967,0.9,0.8,0.5,0.433,0.4,0.433,0.483,0.133,0.15,0.117,0.0,0.05,0.267,0.45,0.867,0.917,0.883,0.8,0.5,0.417,0.383,0.35,0.15,0.15,0.167,0.183,0.133,0.033,0.083,0.15,0.617,0.817,0.817,0.767,0.483,0.383,0.05,0.15,0.167,0.15,0.167,0.1,0.017,0.083,0.1,0.433,0.583,0.717,0.617,0.4,0.267,0.0,0.133,0.15,0.15,0.083,0.017,0.017,0.033,0.033,0.067,0.05,0.05,0.133,0.117,0.083,0.017,0.133,0.05,0.033,0.083,0.05,0.017,0.15,0.433,0.767,0.767,0.8,0.65,0.067,0.783,0.933,0.95,0.967,0.817,0.317,0.717,0.617,0.05,0.15,0.767,0.75,0.55,0.667,0.967,0.9,0.817,0.817,0.8,0.817,0.717,0.517,0.767,0.967,0.983,0.967,0.867,0.85,0.8,0.817,0.783,0.617,0.083,0.133,0.833,0.95,1.0,0.95,0.9,0.85,0.8,0.833,0.9,0.867,0.733,0.633,0.883,0.983,0.983,0.917,0.867,0.767,0.783,0.867,0.883,0.85,0.75,0.067,0.217,0.517,0.967,0.933,0.917,0.85,0.75,0.783,0.8,0.8,0.833,0.767,0.15,0.15,0.133,0.367,0.9,0.917,0.883,0.783,0.733,0.733,0.733,0.75,0.8,0.167,0.167,0.167,0.183,0.1,0.117,0.4,0.583,0.65,0.583,0.5,0.467,0.283,0.15,0.167,0.167,0.167,0.15,0.05,0.033,0.2,0.3,0.417,0.4,0.333,0.267,0.033,0.15,0.15,0.15,0.067,0.017,0.05,0.017,0.017,0.0,0.15,0.133,0.067,0.033,0.15,0.117,0.133,0.117,0.0,0.0,0.067,0.167,0.617,0.717,0.833,0.833,0.9,0.817,0.2,0.283,0.75,0.933,0.95,0.75,0.1,0.65,0.633,0.65,0.75,0.817,0.833,0.9,0.783,0.133,0.667,0.783,0.833,0.8,0.8,0.817,0.817,0.85,0.817,0.35,0.483,0.767,0.817,0.85,0.883,0.8,0.817,0.833,0.917,0.917,0.85,0.733,0.317,0.65,0.85,0.917,0.85,0.85,0.817,0.867,0.9,0.9,0.883,0.85,0.467,0.383,0.867,0.933,0.883,0.833,0.8,0.85,0.817,0.833,0.833,0.8,0.45,0.133,0.067,0.267,0.733,0.883,0.833,0.767,0.767,0.8,0.783,0.8,0.75,0.717,0.167,0.183,0.183,0.133,0.2,0.35,0.383,0.333,0.467,0.583,0.333,0.3,0.183,0.2,0.183,0.133,0.117,0.133,0.2,0.283,0.3,0.2,0.15,0.15,0.05,0.15,0.15,0.083,0.15,0.133,0.15,0.133,0.017,0.017,0.0,0.05,0.067,0.4,0.85,0.1,0.583,0.85,0.933,0.883,0.067,0.233,0.767,0.9,0.983,0.917,0.333,0.133,0.117,0.233,0.383,0.733,0.817,0.933,0.933,0.7,0.15,0.083,0.217,0.233,0.483,0.583,0.733,0.767,0.917,0.917,0.85,0.65,0.1,0.25,0.283,0.583,0.683,0.75,0.783,0.917,0.9,0.817,0.75,0.05,0.033,0.217,0.217,0.333,0.517,0.817,0.833,0.85,0.767,0.717,0.6,0.083,0.083,0.117,0.267,0.75,0.817,0.717,0.7,0.533,0.167,0.217,0.217,0.2,0.317,0.117,0.083,0.217,0.233,0.2,0.2,0.317,0.217,0.217,0.167,0.083,0.083,0.033,0.0,0.333,0.567,0.85,0.7,0.55,0.733,0.883,0.883,0.167,0.667,0.8,0.867,0.917,0.4,0.167,0.333,0.667,0.733,0.9,0.867,0.733,0.333,0.117,0.183,0.433,0.7,0.75,0.8,0.833,0.667,0.45,0.067,0.233,0.617,0.767,0.633,0.483,0.367,0.5,0.667,0.45,0.167,0.1,0.15,0.167,0.067,0.217,0.217,0.233,0.317,0.233,0.283,0.133,0.05,0.0,0.117,0.217,0.4,0.15,0.15,0.283,0.417,0.283,0.283,0.483,0.333,0.183,0.117,0.35,0.433,0.283,0.2,0.017,0.067,0.067,0.067]},"62":{"freq":[0.25,0.2,0.4,0.267,0.4,0.733,0.667,0.533,0.267,0.617,0.783,0.583,0.383,0.633,0.183,0.717,0.517,0.783,0.917,0.8,0.167,0.9,0.967,0.967,0.95,0.7,0.433,0.4,0.95,0.967,0.95,0.9,0.633,0.917,0.95,0.883,0.617,0.283,0.85,0.717,0.517,0.683,0.8,0.733,0.7,0.933,0.95,0.867,0.567,0.217,0.933,0.967,0.967,0.95,0.7,0.467,0.917,0.933,0.933,0.9,0.517,0.7,0.8,0.933,0.933,0.767,0.583,0.383,0.533,0.633,0.833,0.867,0.65,0.517,0.317,0.15,0.15,0.8,0.617,0.95,0.95,0.867,0.667,0.4,0.983,0.983,0.95,0.8,0.733,0.983,0.983,0.967,0.85,0.717,0.917,0.967,0.967,0.933,0.733,0.85,0.983,0.983,0.95,0.933,0.6,0.483,0.967,0.983,0.9,0.867,0.5,0.467,0.817,0.667,0.283,0.15,0.133,0.183,0.85,0.883,0.833,0.683,0.85,0.95,0.95,0.833,0.65,0.85,1.0,1.0,0.883,0.683,0.25,0.85,0.95,1.0,1.0,0.933,0.433,0.95,0.983,0.983,0.967,0.883,0.833,0.967,0.983,1.0,0.95,0.917,0.517,0.983,1.0,0.983,0.917,0.85,0.45,0.867,0.85,0.317,0.117,0.05,0.067,0.933,0.933,0.883,0.8,0.65,1.0,1.0,0.983,0.9,0.583,0.667,1.0,1.0,1.0,0.95,0.75,1.0,1.0,1.0,0.983,0.7,0.883,1.0,1.0,1.0,0.983,0.967,1.0,1.0,0.95,0.867,1.0,1.0,0.967,0.767,0.617,0.767,0.533,0.05,0.0,0.183,0.783,0.683,0.917,0.933,0.833,0.683,0.383,0.883,1.0,1.0,0.95,0.867,0.433,0.833,1.0,1.0,0.983,0.9,0.733,0.933,1.0,1.0,0.983,0.817,0.967,1.0,1.0,0.983,0.967,0.95,0.95,0.933,0.9,0.867,0.683,0.25,0.417,0.167,0.767,0.8,0.45,0.55,0.983,0.95,0.767,0.383,0.85,1.0,0.983,0.867,0.883,0.967,1.0,1.0,0.9,0.817,0.95,0.983,0.983,0.867,0.717,0.717,0.567,0.517,0.35,0.417,0.2,0.167,0.783,0.667,0.483,0.45,0.917,0.817,0.867,0.983,0.983,0.717,0.95,0.9,0.367,0.383,0.017,0.033,0.117,0.117,0.167,0.217,0.233]},"5":{"freq":[0.183,0.067,0.517,0.683,0.517,0.583,0.433,0.467,0.533,0.567,0.5,0.067,0.133,0.367,0.517,0.683,0.617,0.2,0.35,0.533,0.717,0.667,0.233,0.683,0.583,0.383,0.367,0.783,0.783,0.7,0.8,0.567,0.5,0.517,0.617,0.55,0.167,0.283,0.5,0.583,0.617,0.617,0.267,0.167,0.217,0.5,0.6,0.717,0.717,0.45,0.167,0.183,0.45,0.633,0.717,0.733,0.5,0.233,0.217,0.5,0.583,0.7,0.717,0.45,0.267,0.067,0.4,0.483,0.667,0.617,0.1,0.233,0.6,0.6,0.467,0.383,0.35,0.1,0.117,0.333,0.3,0.583,0.733,0.5,0.333,0.517,0.683,0.45,0.117,0.067,0.367,0.433,0.5,0.433,0.333,0.133,0.167,0.333,0.433,0.533,0.533,0.383,0.25,0.117,0.167,0.183,0.35,0.483,0.7,0.667,0.567,0.5,0.55,0.133,0.183,0.2,0.333,0.533,0.717,0.683,0.567,0.567,0.633,0.55,0.25,0.15,0.25,0.4,0.467,0.667,0.667,0.583,0.6,0.633,0.583,0.533,0.183,0.4,0.417,0.517,0.567,0.55,0.633,0.667,0.583,0.483,0.25,0.25,0.167,0.417,0.7,0.367,0.667,0.8,0.683,0.55,0.7,0.633,0.567,0.55,0.4,0.183,0.617,0.35,0.583,0.367,0.25,0.067,0.3,0.533,0.3,0.083,0.333,0.6,0.333,0.033,0.167,0.233,0.45,0.417,0.283,0.083,0.133,0.183,0.217,0.433,0.45,0.467,0.333,0.083,0.167,0.167,0.217,0.3,0.55,0.617,0.517,0.583,0.733,0.633,0.117,0.15,0.2,0.267,0.333,0.583,0.583,0.533,0.667,0.833,0.867,0.483,0.1,0.15,0.317,0.367,0.533,0.583,0.567,0.667,0.917,0.9,0.8,0.617,0.133,0.3,0.317,0.433,0.45,0.55,0.75,0.867,0.867,0.733,0.117,0.167,0.15,0.183,0.483,0.667,0.75,0.733,0.45,0.067,0.117,0.117,0.35,0.483,0.65,0.5,0.467,0.6,0.783,0.65,0.583,0.683,0.7,0.583,0.583,0.433,0.2,0.633,0.683,0.367,0.6,0.4,0.383,0.0,0.0,0.017,0.017,0.05,0.017,0.117,0.15,0.233,0.217,0.033,0.067,0.083,0.1,0.233,0.4,0.4,0.483,0.067,0.1,0.117,0.117,0.15,0.3,0.5,0.6,0.85,0.9,0.433,0.083,0.117,0.117,0.117,0.15,0.3,0.483,0.667,0.917,0.967,0.817,0.55,0.033,0.117,0.117,0.117,0.167,0.3,0.517,0.683,0.933,0.967,0.917,0.833,0.033,0.117,0.117,0.167,0.3,0.517,0.783,0.883,0.917,0.867,0.767,0.067,0.117,0.183,0.333,0.75,0.8,0.8,0.783,0.6,0.05,0.1,0.183,0.417,0.767,0.767,0.75,0.7,0.0,0.133,0.383,0.733,0.717,0.583,0.683,0.367,0.45,0.433,0.55,0.6,0.617,0.483,0.467,0.6,0.617,0.683,0.583,0.517,0.483,0.6,0.583,0.4,0.55,0.417,0.1,0.333,0.017,0.033,0.033,0.1,0.183,0.167,0.117,0.067,0.083,0.183,0.017,0.033,0.1,0.15,0.317,0.35,0.617,0.567,0.017,0.067,0.1,0.1,0.117,0.217,0.4,0.583,0.917,0.933,0.633,0.083,0.117,0.1,0.1,0.183,0.367,0.583,0.933,0.983,0.867,0.667,0.133,0.083,0.117,0.117,0.15,0.2,0.35,0.6,0.967,0.967,0.917,0.833,0.417,0.017,0.117,0.117,0.15,0.2,0.417,0.717,0.933,0.933,0.867,0.8,0.367,0.083,0.117,0.167,0.283,0.767,0.767,0.833,0.833,0.7,0.45,0.05,0.1,0.167,0.433,0.767,0.767,0.783,0.75,0.483,0.267,0.0,0.183,0.5,0.8,0.767,0.7,0.517,0.183,0.35,0.717,0.717,0.567,0.367,0.533,0.283,0.217,0.267,0.433,0.483,0.433,0.45,0.5,0.633,0.633,0.617,0.483,0.533,0.567,0.6,0.6,0.6,0.633,0.517,0.5,0.6,0.417,0.467,0.417,0.3,0.033,0.0,0.017,0.033,0.017,0.067,0.033,0.033,0.033,0.017,0.0,0.05,0.133,0.15,0.133,0.117,0.1,0.183,0.233,0.283,0.083,0.033,0.567,0.617,0.3,0.133,0.183,0.183,0.267,0.467,0.767,0.817,0.583,0.233,0.083,0.1,0.067,0.083,0.3,0.583,0.9,0.967,0.817,0.6,0.233,0.083,0.05,0.083,0.083,0.25,0.517,0.983,0.983,0.867,0.75,0.25,0.183,0.067,0.067,0.083,0.117,0.233,0.55,0.95,0.967,0.917,0.85,0.333,0.133,0.067,0.1,0.117,0.183,0.4,0.7,0.95,0.933,0.867,0.767,0.217,0.117,0.133,0.117,0.167,0.283,0.917,0.967,0.9,0.883,0.733,0.5,0.1,0.033,0.117,0.133,0.183,0.55,0.983,0.95,0.867,0.817,0.717,0.467,0.05,0.017,0.167,0.617,0.983,0.95,0.85,0.733,0.467,0.267,0.917,0.917,0.833,0.633,0.283,0.6,0.733,0.633,0.4,0.283,0.333,0.483,0.6,0.517,0.167,0.333,0.4,0.583,0.7,0.6,0.5,0.433,0.583,0.7,0.733,0.733,0.65,0.5,0.667,0.7,0.717,0.717,0.583,0.817,0.65,0.55,0.033,0.033,0.033,0.017,0.0,0.0,0.05,0.033,0.05,0.033,0.033,0.017,0.017,0.017,0.0,0.033,0.033,0.033,0.067,0.05,0.05,0.05,0.067,0.033,0.083,0.067,0.117,0.117,0.183,0.1,0.283,0.183,0.133,0.617,0.7,0.567,0.283,0.017,0.417,0.517,0.767,0.817,0.617,0.367,0.017,0.217,0.4,0.617,0.917,0.917,0.75,0.517,0.217,0.117,0.2,0.35,0.567,0.9,0.967,0.817,0.6,0.25,0.217,0.017,0.15,0.367,0.633,0.95,0.967,0.833,0.6,0.217,0.167,0.033,0.167,0.183,0.5,0.85,0.95,0.95,0.75,0.433,0.15,0.133,0.167,0.183,0.15,0.283,0.483,0.983,0.983,0.95,0.883,0.633,0.367,0.117,0.083,0.267,0.233,0.2,0.383,0.667,1.0,1.0,0.95,0.867,0.683,0.383,0.1,0.033,0.333,0.283,0.117,0.083,0.25,0.767,1.0,1.0,0.917,0.783,0.533,0.333,0.05,0.1,0.467,1.0,0.983,0.9,0.683,0.333,0.233,0.217,0.633,0.8,0.583,0.333,0.133,0.133,0.217,0.35,0.533,0.617,0.633,0.2,0.3,0.5,0.65,0.75,0.667,0.533,0.433,0.65,0.733,0.833,0.817,0.717,0.533,0.533,0.783,0.817,0.8,0.85,0.617,0.867,0.85,0.667,0.55,0.0,0.0,0.0,0.017,0.033,0.017,0.0,0.0,0.0,0.0,0.017,0.033,0.033,0.033,0.033,0.033,0.017,0.0,0.017,0.0,0.017,0.017,0.05,0.05,0.033,0.033,0.033,0.083,0.017,0.017,0.05,0.05,0.033,0.1,0.0,0.0,0.167,0.067,0.233,0.217,0.133,0.0,0.3,0.35,0.25,0.15,0.0,0.8,0.833,0.617,0.55,0.517,0.433,0.2,0.017,0.567,0.7,0.767,0.7,0.65,0.7,0.467,0.217,0.017,0.0,0.633,0.733,0.7,0.317,0.2,0.133,0.033,0.633,0.7,0.65,0.267,0.167,0.15,0.067,0.0,0.733,0.883,0.833,0.7,0.167,0.15,0.117,0.1,0.033,0.617,0.683,0.9,0.95,0.917,0.783,0.2,0.1,0.1,0.1,0.017,0.483,0.7,0.683,0.65,0.8,0.9,1.0,1.0,0.983,0.9,0.233,0.117,0.067,0.033,0.183,0.833,0.883,0.8,0.783,0.85,0.95,1.0,1.0,1.0,0.917,0.45,0.133,0.033,0.033,0.7,0.983,1.0,0.95,0.933,0.983,1.0,1.0,1.0,1.0,0.833,0.383,0.117,0.633,0.983,1.0,0.833,0.8,0.85,0.95,1.0,1.0,0.867,0.567,0.233,0.55,0.533,0.217,0.117,0.167,0.367,0.833,0.817,0.317,0.117,0.133,0.267,0.35,0.417,0.1,0.267,0.333,0.583,0.633,0.517,0.25,0.633,0.8,0.833,0.833,0.667,0.4,0.783,0.833,0.833,0.85,0.867,0.883,0.7,0.6,0.083,0.05,0.033,0.0,0.017,0.033,0.033,0.017,0.017,0.017,0.017,0.0,0.017,0.033,0.0,0.0,0.0,0.017,0.017,0.033,0.05,0.033,0.033,0.033,0.017,0.017,0.033,0.033,0.083,0.033,0.033,0.017,0.017,0.017,0.05,0.0,0.0,0.017,0.017,0.217,0.683,0.617,0.517,0.85,0.733,0.683,0.35,0.217,0.133,0.017,0.733,0.867,0.717,0.583,0.233,0.217,0.167,0.117,0.0,0.733,0.933,0.967,0.783,0.583,0.267,0.233,0.167,0.083,0.0,0.783,0.967,0.983,0.967,0.75,0.467,0.417,0.217,0.117,0.0,0.567,0.75,0.883,0.9,0.95,0.767,0.55,0.483,0.2,0.1,0.0,0.367,0.45,0.4,0.683,0.533,0.317,0.15,0.1,0.033,0.65,0.45,0.25,0.117,0.083,0.067,0.033,0.95,0.733,0.35,0.1,0.083,0.083,0.083,0.0,0.833,0.85,0.967,0.967,0.85,0.5,0.1,0.1,0.083,0.083,0.017,0.733,0.9,0.883,0.867,0.933,1.0,1.0,1.0,0.967,0.783,0.133,0.083,0.05,0.033,0.333,0.967,1.0,0.933,0.917,0.983,1.0,1.0,1.0,0.983,0.867,0.233,0.067,0.033,0.9,1.0,1.0,1.0,1.0,1.0,1.0,1.0,1.0,0.967,0.717,0.167,0.85,1.0,1.0,1.0,0.983,0.983,1.0,1.0,1.0,0.767,0.45,0.083,0.383,0.767,0.933,0.85,0.75,0.783,0.9,0.867,0.717,0.417,0.633,0.65,0.6,0.6,0.617,0.283,0.683,0.433,0.633,0.75,0.75,0.45,0.533,0.733,0.783,0.8,0.867,0.117,0.05,0.05,0.05,0.067,0.067,0.067,0.05,0.033,0.017,0.167,0.0,0.033,0.033,0.05,0.05,0.067,0.05,0.05,0.167,0.017,0.033,0.033,0.033,0.0,0.033,0.083,0.1,0.25,0.017,0.033,0.017,0.033,0.05,0.1,0.117,0.467,0.0,0.017,0.017,0.317,0.2,0.917,0.867,0.817,0.483,0.2,0.433,0.917,0.917,0.867,0.85,0.617,0.333,0.017,0.85,0.95,0.983,0.9,0.933,0.933,0.917,0.55,0.217,0.05,0.0,0.717,0.933,0.983,1.0,1.0,0.9,0.933,0.917,0.3,0.067,0.017,0.0,0.0,0.717,0.833,1.0,1.0,1.0,1.0,0.883,0.883,0.167,0.067,0.0,0.0,0.0,0.7,0.867,0.983,1.0,1.0,1.0,0.967,0.833,0.167,0.05,0.0,0.0,0.567,0.833,0.867,0.867,0.95,0.95,0.117,0.017,0.017,0.017,0.667,0.95,0.133,0.017,0.017,1.0,0.483,0.2,0.017,0.017,0.033,0.017,0.917,1.0,1.0,0.983,1.0,1.0,1.0,1.0,0.65,0.3,0.033,0.033,0.017,0.0,0.0,0.983,1.0,1.0,1.0,1.0,1.0,1.0,1.0,0.733,0.433,0.117,0.05,0.0,0.0,0.617,0.983,1.0,1.0,1.0,1.0,1.0,1.0,1.0,0.833,0.467,0.1,0.05,0.567,0.967,1.0,1.0,1.0,1.0,1.0,1.0,1.0,1.0,0.933,0.517,0.05,0.567,0.883,1.0,1.0,1.0,1.0,1.0,1.0,1.0,0.983,0.617,0.333,0.183,0.417,0.983,1.0,1.0,1.0,1.0,1.0,0.867,0.65,0.25,0.883,0.983,1.0,1.0,1.0,0.983,0.633,0.7,0.95,1.0,1.0,0.933,1.0,0.2,0.267,0.233,0.233,0.1,0.117,0.0,0.15,0.167,0.083,0.1,0.2,0.2,0.233,0.283,0.117,0.1,0.067,0.083,0.183,0.317,0.617,0.533,0.0,0.0,0.0,0.05,0.05,0.4,0.733,0.683,0.617,0.0,0.017,0.033,0.05,0.4,0.7,0.683,0.017,0.017,0.033,0.083,0.15,0.033,0.783,0.883,0.867,0.783,0.2,0.4,0.483,0.217,0.75,0.917,0.917,0.917,0.9,0.5,0.183,0.0,0.517,0.817,0.933,0.983,0.967,0.95,0.967,0.917,0.917,0.933,0.933,0.933,0.417,0.05,0.0,0.683,0.917,0.983,1.0,1.0,0.983,0.983,0.95,0.917,0.9,0.917,0.933,0.933,0.217,0.033,0.0,0.0,0.633,0.8,0.983,1.0,1.0,1.0,0.983,0.967,0.95,0.933,0.9,0.883,0.883,0.867,0.05,0.0,0.0,0.85,0.983,1.0,1.0,1.0,0.967,0.95,0.933,0.833,0.0,0.0,0.317,0.917,0.933,0.95,0.933,0.95,0.95,0.967,0.017,0.633,0.783,0.667,0.683,0.95,0.967,0.95,0.933,1.0,1.0,1.0,1.0,1.0,0.35,0.083,0.117,0.9,1.0,1.0,1.0,1.0,1.0,1.0,1.0,0.55,0.233,0.033,0.45,0.9,1.0,1.0,1.0,1.0,1.0,1.0,1.0,0.6,0.417,0.067,0.017,0.233,0.6,0.95,0.983,1.0,1.0,1.0,1.0,1.0,1.0,0.75,0.433,0.083,0.467,0.9,0.983,0.983,1.0,1.0,1.0,1.0,1.0,1.0,0.883,0.55,0.383,0.833,0.983,1.0,1.0,1.0,1.0,1.0,1.0,0.983,0.183,0.433,0.983,1.0,1.0,1.0,1.0,1.0,0.883,0.75,0.25,0.967,1.0,1.0,1.0,1.0,0.983,0.617,0.217,0.917,1.0,1.0,1.0,1.0,0.35,0.883,1.0,1.0,1.0,0.983,0.567,0.7,0.833,0.833,0.95,0.95,0.75,0.767,0.85,0.317,0.717,0.483,0.317,0.6,0.567,0.383,0.3,0.183,0.133,0.3,0.217,0.183,0.183,0.233,0.333,0.35,0.283,0.233,0.133,0.15,0.1,0.133,0.267,0.533,0.783,0.6,0.0,0.0,0.017,0.05,0.633,0.883,0.767,0.65,0.0,0.0,0.033,0.033,0.6,0.833,0.733,0.633,0.0,0.017,0.0,0.15,0.4,0.317,0.267,0.517,0.4,0.383,0.417,0.317,0.333,0.333,0.317,0.2,0.367,0.55,0.517,0.267,0.433,0.683,0.783,0.8,0.5,0.05,0.25,0.833,0.917,1.0,0.983,0.933,0.933,0.867,0.85,0.933,0.917,0.933,0.9,0.117,0.033,0.367,0.917,0.95,1.0,1.0,0.983,0.983,0.967,0.983,0.95,0.933,0.933,0.9,0.033,0.033,0.0,0.633,0.95,1.0,1.0,1.0,0.983,0.983,1.0,1.0,0.967,0.9,0.883,0.75,0.0,0.0,0.0,0.483,1.0,1.0,0.967,0.95,0.933,0.95,0.983,0.983,0.95,0.917,0.883,0.7,0.0,0.0,0.883,0.9,0.733,0.683,0.783,0.85,0.967,0.983,0.983,0.95,0.667,0.067,0.533,0.683,0.517,0.533,0.717,0.8,0.983,1.0,1.0,1.0,1.0,0.8,0.067,0.6,0.867,1.0,1.0,1.0,1.0,1.0,1.0,0.433,0.083,0.2,0.617,0.8,1.0,1.0,1.0,1.0,1.0,1.0,0.55,0.233,0.283,0.45,0.617,0.75,1.0,1.0,1.0,1.0,1.0,1.0,0.733,0.367,0.067,0.0,0.317,0.533,0.633,0.767,1.0,1.0,1.0,1.0,1.0,1.0,0.833,0.467,0.233,0.533,0.817,0.867,0.983,1.0,1.0,1.0,1.0,1.0,0.95,0.217,0.517,0.867,0.883,1.0,1.0,1.0,1.0,1.0,0.983,0.167,0.45,0.967,1.0,1.0,1.0,1.0,1.0,0.917,0.5,1.0,1.0,1.0,1.0,1.0,0.983,0.75,1.0,1.0,1.0,1.0,1.0,0.917,0.717,0.95,1.0,1.0,1.0,1.0,1.0,0.917,1.0,1.0,1.0,1.0,1.0,1.0,0.983,0.983,0.967,1.0,0.967,0.967,1.0,1.0,1.0,0.967,0.683,0.5,0.933,0.95,0.867,0.883,0.95,0.967,0.983,0.983,0.9,0.683,0.083,0.867,0.933,0.967,0.967,0.767,0.533,0.15,0.567,0.783,0.6,0.25,0.183,0.167,0.25,0.3,0.2,0.033,0.067,0.183,0.3,0.583,0.483,0.317,0.0,0.0,0.0,0.0,0.383,0.667,0.883,0.7,0.433,0.0,0.0,0.0,0.367,0.65,0.817,0.633,0.0,0.4,0.333,0.3,0.417,0.5,0.35,0.433,0.55,0.517,0.1,0.433,0.5,0.467,0.167,0.183,0.367,0.367,0.183,0.5,0.417,0.2,0.117,0.4,0.483,0.433,0.15,0.65,0.85,0.917,0.8,0.733,0.75,0.783,0.833,0.883,0.917,0.9,0.7,0.05,0.183,0.85,0.933,1.0,0.983,0.933,0.933,0.967,0.983,0.917,0.917,0.917,0.717,0.05,0.333,0.95,0.95,0.95,0.917,0.967,0.967,1.0,1.0,0.983,0.917,0.8,0.517,0.0,0.0,0.233,0.933,0.933,0.783,0.767,0.8,0.883,1.0,1.0,0.983,0.9,0.767,0.483,0.017,0.567,0.717,0.533,0.5,0.583,0.7,0.983,1.0,1.0,0.983,0.883,0.633,0.033,0.483,0.633,0.95,1.0,1.0,1.0,0.95,0.75,0.05,0.283,0.667,0.983,1.0,1.0,1.0,1.0,0.983,0.517,0.4,0.583,1.0,1.0,1.0,1.0,1.0,1.0,0.817,0.333,0.367,0.567,0.65,0.95,1.0,1.0,1.0,1.0,1.0,0.867,0.5,0.25,0.433,0.567,0.683,0.95,1.0,1.0,1.0,1.0,1.0,0.883,0.617,0.217,0.483,0.783,0.833,0.967,1.0,1.0,1.0,1.0,1.0,0.967,0.183,0.533,0.85,0.883,0.983,1.0,1.0,1.0,1.0,1.0,0.167,0.617,0.967,0.983,1.0,1.0,1.0,1.0,0.95,0.65,1.0,1.0,1.0,1.0,1.0,1.0,0.933,1.0,1.0,1.0,1.0,1.0,0.95,0.85,1.0,1.0,1.0,1.0,1.0,1.0,0.95,1.0,1.0,1.0,1.0,1.0,1.0,1.0,0.983,0.8,0.767,1.0,1.0,1.0,1.0,1.0,1.0,1.0,0.983,0.883,0.683,0.717,0.967,1.0,0.933,0.933,1.0,1.0,1.0,1.0,0.95,0.817,0.767,0.9,0.967,0.85,0.867,0.933,0.95,0.983,0.983,0.917,0.583,0.05,0.667,0.683,0.533,0.633,0.817,0.617,0.133,0.067,0.05,0.75,0.767,0.483,0.183,0.217,0.067,0.0,0.0,0.05,0.2,0.0,0.0,0.0,0.0,0.15,0.383,0.0,0.283,0.05,0.1,0.167,0.3,0.417,0.367,0.283,0.45,0.5,0.467,0.183,0.4,0.483,0.617,0.583,0.217,0.417,0.517,0.533,0.2,0.183,0.333,0.35,0.117,0.2,0.267,0.067,0.15,0.3,0.217,0.083,0.117,0.367,0.567,0.45,0.45,0.167,0.167,0.283,0.233,0.083,0.117,0.217,0.717,0.833,0.617,0.55,0.183,0.2,0.45,0.35,0.133,0.133,0.467,0.967,1.0,0.833,0.633,0.317,0.45,0.333,0.233,0.283,0.5,0.933,1.0,0.867,0.65,0.2,0.2,0.35,0.483,0.817,0.917,0.883,0.783,0.383,0.1,0.45,0.85,0.917,0.917,0.833,0.6,0.25,0.05,0.283,0.85,1.0,0.983,0.967,0.9,0.883,0.717,0.333,0.9,1.0,1.0,0.983,0.967,0.967,0.867,0.817,0.417,0.517,0.9,0.983,1.0,1.0,1.0,1.0,0.933,0.867,0.1,0.333,0.5,0.633,0.933,0.983,1.0,1.0,1.0,1.0,0.95,0.883,0.383,0.567,0.767,0.817,0.967,1.0,1.0,1.0,1.0,1.0,0.883,0.783,0.467,0.633,0.867,0.867,0.983,1.0,1.0,1.0,1.0,0.967,0.683,0.85,0.983,0.983,1.0,1.0,1.0,1.0,0.883,0.683,0.9,1.0,1.0,1.0,1.0,1.0,1.0,0.783,1.0,1.0,1.0,1.0,1.0,1.0,1.0,0.95,1.0,1.0,1.0,1.0,1.0,1.0,1.0,0.8,1.0,1.0,1.0,1.0,1.0,1.0,1.0,1.0,0.967,0.917,1.0,1.0,1.0,1.0,1.0,1.0,1.0,1.0,0.983,0.95,0.95,1.0,1.0,1.0,0.983,1.0,1.0,1.0,1.0,0.933,0.7,0.817,0.917,0.983,0.983,0.6,0.533,0.883,0.967,0.983,0.983,0.683,0.283,0.9,0.917,0.617,0.2,0.417,0.567,0.217,0.0,0.933,0.9,0.517,0.05,0.017,0.0,0.867,0.283,0.0,0.167,0.2,0.3,0.183,0.35,0.45,0.383,0.467,0.567,0.483,0.117,0.383,0.467,0.4,0.15,0.333,0.25,0.517,0.333,0.817,0.867,0.583,0.117,0.8,0.833,0.5,0.167,0.683,0.65,0.367,0.15,0.1,0.583,0.717,0.417,0.267,0.167,0.083,0.667,0.833,0.867,0.783,0.667,0.717,0.7,0.217,0.783,0.933,0.967,0.933,0.917,0.9,0.867,0.883,0.333,0.517,0.867,0.95,0.983,0.983,1.0,0.983,0.967,0.9,0.083,0.283,0.5,0.667,0.95,0.983,1.0,1.0,1.0,0.983,0.967,0.9,0.45,0.617,0.783,0.833,0.967,1.0,1.0,1.0,1.0,0.967,0.8,0.567,0.8,0.867,0.883,1.0,1.0,1.0,1.0,0.967,0.8,0.717,0.883,0.983,1.0,1.0,1.0,1.0,0.967,0.65,0.917,1.0,1.0,1.0,1.0,0.983,0.95,0.95,1.0,1.0,1.0,1.0,1.0,0.967,0.933,1.0,1.0,1.0,1.0,1.0,1.0,0.917,0.967,1.0,1.0,1.0,1.0,1.0,1.0,1.0,1.0,0.967,0.883,0.983,1.0,1.0,1.0,1.0,1.0,1.0,1.0,1.0,0.95,0.817,0.917,0.967,1.0,1.0,0.967,1.0,1.0,1.0,0.983,0.883,0.533,0.633,0.883,0.917,0.933,0.917,0.6,0.517,0.9,0.967,0.983,0.967,0.467,0.817,0.95,0.917,0.65,0.233,0.333,0.5,0.2,0.967,0.917,0.5,0.917,0.917,0.333,0.917,0.133,0.133,0.15,0.283,0.25,0.283,0.067,0.017,0.083,0.0,0.083,0.017,0.25,0.25,0.117,0.05,0.067,0.083,0.267,0.133,0.35,0.367,0.2,0.167,0.233,0.333,0.75,0.867,0.367,0.583,0.7,0.633,0.383,0.333,0.6,0.8,0.967,0.967,0.2,0.683,0.767,0.867,0.867,0.6,0.583,0.767,0.833,0.917,0.933,0.233,0.6,0.9,0.983,1.0,1.0,1.0,0.95,0.633,0.55,0.467,0.35,0.75,0.983,0.983,1.0,1.0,0.983,0.883,0.467,0.75,1.0,1.0,1.0,1.0,0.883,0.817,0.517,0.983,1.0,1.0,1.0,0.9,0.817,0.2,0.95,1.0,1.0,1.0,0.967,0.917,0.133,0.967,1.0,1.0,1.0,0.983,0.967,0.817,0.467,0.367,1.0,1.0,1.0,1.0,1.0,1.0,0.967,0.883,0.05,0.4,0.717,0.983,1.0,1.0,1.0,1.0,1.0,0.983,0.833,0.617,0.683,0.7,0.817,0.833,0.933,0.95,0.983,0.967,0.533,0.217,0.717,0.767,0.6,0.45,0.467,0.4,0.533,0.767,0.9,0.717,0.867,0.633,0.3,0.1,0.9,0.9,0.867,0.85,0.8,0.017,0.117,0.133,0.267,0.25,0.25,0.033,0.25,0.283,0.283,0.067,0.15,0.05,0.1,0.033,0.033,0.05,0.183,0.25,0.217,0.083,0.067,0.083,0.15,0.35,0.517,0.667,0.633,0.467,0.217,0.217,0.3,0.517,0.783,0.817,0.2,0.733,0.883,0.867,0.683,0.35,0.25,0.45,0.533,0.7,0.583,0.967,0.983,1.0,0.983,0.933,0.717,0.483,0.35,0.617,0.983,1.0,1.0,1.0,0.933,0.4,1.0,1.0,1.0,1.0,0.85,0.2,0.983,1.0,1.0,1.0,0.867,0.95,1.0,1.0,1.0,0.95,0.9,0.933,0.983,1.0,1.0,0.983,0.95,0.667,0.067,0.917,0.983,0.983,1.0,1.0,1.0,0.867,0.717,0.267,0.817,0.933,0.967,0.983,1.0,1.0,0.9,0.567,0.1,0.317,0.4,0.45,0.433,0.533,0.6,0.75,0.75,0.233,0.283,0.35,0.233,0.183,0.083,0.2,0.517,0.317,0.15,0.317,0.433,0.417,0.333,0.533,0.467,0.133,0.2,0.083,0.417,0.15,0.05,0.0,0.017,0.283,0.767,0.817,0.667,0.317,0.017,0.0,0.05,0.083,0.35,0.9,0.95,0.817,0.567,0.117,0.05,0.1,0.15,0.483,0.983,1.0,1.0,0.983,0.833,0.633,0.467,1.0,1.0,1.0,1.0,0.917,0.1,0.983,1.0,1.0,1.0,0.883,0.983,1.0,1.0,1.0,0.883,0.0,0.917,1.0,1.0,1.0,0.933,0.817,0.967,1.0,1.0,0.917,0.867,0.067,0.483,0.75,0.85,0.667,0.583,0.117,0.067,0.2,0.3,0.3,0.25,0.033,0.033,0.033,0.433,0.467,0.6,0.5,0.45,0.55,0.683,0.55,0.167,0.3,0.267,0.383,0.55,0.15,0.317,0.75,0.867,0.733,0.25,0.35,0.933,0.967,0.833,0.6,0.133,0.417,0.983,1.0,1.0,0.983,0.833,0.45,1.0,1.0,1.0,1.0,0.917,0.15,1.0,1.0,1.0,1.0,0.933,0.083,1.0,1.0,1.0,1.0,0.917,0.083,0.967,1.0,1.0,1.0,0.95,0.0,0.867,0.983,1.0,0.983,0.917,0.067,0.2,0.517,0.417,0.25,0.25,0.7,0.767,0.767,0.733,0.667,0.55,0.283,0.567,0.533,0.65,0.533,0.183,0.1,0.683,0.333,0.733,0.85,0.7,0.45,0.933,0.967,1.0,0.967,0.833,0.283,0.967,0.967,1.0,1.0,0.95,0.9,0.3,1.0,1.0,1.0,1.0,1.0,0.967,0.433,1.0,1.0,1.0,1.0,1.0,0.967,0.55,1.0,1.0,1.0,1.0,1.0,0.917,0.933,1.0,1.0,1.0,0.95,0.833,0.3,0.267,0.217,0.117,0.2,0.617,0.75,0.7,0.3,0.233,0.583,0.633,0.833,0.9,0.433,0.183,0.217,0.533,0.533,0.55,0.5,0.4,0.917,1.0,0.95,0.8,0.767,0.833,0.85,0.967,1.0,1.0,0.95,0.933,0.917,0.867,0.333,0.967,1.0,1.0,1.0,1.0,1.0,0.883,0.85,0.383,0.667,0.983,1.0,1.0,1.0,1.0,1.0,0.817,0.75,0.683,0.983,1.0,1.0,1.0,1.0,0.95,0.95,1.0,1.0,1.0,0.967,0.917,0.333,0.4,0.367,0.2,0.267,0.017,0.25,0.4,0.95,0.95,0.917,0.667,0.783,0.9,0.633,0.383,0.133,0.067,0.35,0.867,0.917,0.9,0.95,0.933,0.767,0.667,1.0,1.0,1.0,1.0,0.967,0.933,0.317,0.717,0.933,1.0,1.0,1.0,1.0,1.0,0.95,0.767,0.45,0.9,0.983,1.0,1.0,1.0,1.0,0.95,0.883,0.617,0.917,0.967,1.0,1.0,1.0,1.0,0.883,0.783,0.917,1.0,1.0,1.0,1.0,0.867,0.75,0.883,0.867,0.8,0.883,0.75,0.717,0.05,0.233,0.917,0.9,0.9,0.817,0.217,0.65,0.717,0.717,0.933,0.783,0.533,0.133,0.25,0.217,0.133,0.1,0.117,0.15,0.25,0.833,0.867,0.95,0.95,0.917,0.9,0.15,0.483,1.0,1.0,1.0,1.0,0.983,0.917,0.433,0.567,0.883,1.0,1.0,1.0,1.0,1.0,0.933,0.7,0.383,0.833,0.983,1.0,1.0,1.0,1.0,1.0,0.933,0.65,0.517,0.933,1.0,1.0,1.0,1.0,1.0,0.917,0.533,0.9,1.0,1.0,1.0,1.0,0.983,0.917,0.433,0.983,0.967,0.983,1.0,0.967,0.767,0.85,0.917,0.9,0.95,0.8,0.433,0.617,0.317,0.033,0.467,0.75,0.567,0.283,0.383,0.667,0.717,0.183,0.133,0.483,0.4,0.217,0.033,0.067,0.017,0.017,0.133,0.05,0.733,0.75,0.9,0.967,0.7,0.4,0.517,0.983,1.0,1.0,1.0,0.95,0.717,0.067,0.617,0.9,1.0,1.0,1.0,1.0,0.983,0.883,0.367,0.05,0.85,0.967,1.0,1.0,1.0,1.0,1.0,0.883,0.467,0.133,0.917,1.0,1.0,1.0,1.0,1.0,1.0,0.517,0.833,1.0,1.0,1.0,1.0,1.0,1.0,0.683,0.983,1.0,1.0,1.0,1.0,0.967,0.567,0.983,1.0,1.0,1.0,0.967,0.85,0.533,0.933,0.983,0.95,0.683,0.217,0.783,0.917,0.233,0.567,0.517,0.083,0.133,0.017,0.567,0.75,0.75,0.133,0.05,0.867,0.867,0.317,0.333,0.783,0.783,0.867,0.883,0.3,0.8,0.783,0.317,0.667,0.983,1.0,1.0,1.0,0.6,0.267,0.267,0.1,0.05,0.1,0.233,0.767,0.967,1.0,1.0,1.0,1.0,0.95,0.683,0.083,0.067,0.017,0.017,0.167,0.317,0.917,0.983,1.0,1.0,1.0,1.0,1.0,0.833,0.233,0.0,0.15,0.833,0.917,1.0,1.0,1.0,1.0,1.0,0.967,0.417,0.85,1.0,1.0,1.0,1.0,1.0,0.983,0.483,0.633,1.0,1.0,1.0,1.0,0.983,0.9,0.333,0.617,1.0,1.0,1.0,1.0,0.783,0.633,0.667,0.967,1.0,0.967,0.667,0.1,0.5,0.917,0.983,0.55,0.2,0.083,0.083,0.483,0.9,0.967,0.517,0.75,0.983,0.983,0.817,0.617,0.083,0.767,1.0,1.0,0.967,0.883,0.467,0.25,0.4,0.567,0.65,0.583,0.333,0.25,0.983,1.0,0.983,0.967,0.733,0.567,0.733,0.85,0.917,0.85,0.75,0.567,0.033,0.0,0.767,0.9,0.983,0.983,0.983,0.983,1.0,1.0,1.0,1.0,0.983,0.983,0.683,0.4,0.683,0.817,0.85,0.983,0.983,1.0,1.0,1.0,1.0,1.0,1.0,0.983,0.667,0.017,0.017,0.067,0.133,0.633,0.8,0.983,1.0,1.0,1.0,1.0,1.0,1.0,0.817,0.15,0.5,0.9,0.983,1.0,1.0,1.0,1.0,0.917,0.683,0.083,0.7,0.95,1.0,1.0,0.983,0.933,0.233,0.167,0.583,0.9,1.0,1.0,0.983,0.767,0.083,0.383,0.733,0.95,0.983,0.833,0.2,0.533,0.883,0.883,0.45,0.4,0.333,0.667,0.633,0.133,0.7,0.967,1.0,0.833,0.633,0.133,0.733,1.0,1.0,1.0,0.85,0.333,0.717,1.0,1.0,1.0,0.983,0.883,0.65,0.5,0.533,0.517,0.4,0.7,1.0,1.0,1.0,0.983,0.967,0.9,0.767,0.783,0.767,0.683,0.517,0.367,0.017,0.883,0.95,1.0,1.0,1.0,1.0,0.983,1.0,1.0,0.983,0.967,0.95,0.6,0.133,0.667,0.883,1.0,1.0,1.0,1.0,1.0,1.0,1.0,1.0,1.0,0.983,0.833,0.45,0.067,0.367,0.517,0.933,0.967,0.983,1.0,1.0,1.0,1.0,1.0,0.917,0.533,0.067,0.117,0.633,0.8,0.95,1.0,1.0,1.0,1.0,0.983,0.533,0.25,0.917,0.967,1.0,1.0,0.967,0.517,0.017,0.117,0.8,0.95,1.0,1.0,0.917,0.317,0.4,0.683,0.883,0.917,0.567,0.083,0.45,0.75,0.85,0.2,0.2,0.083,0.817,0.967,0.883,0.767,0.267,0.183,0.95,1.0,1.0,0.967,0.733,0.333,0.2,0.95,1.0,1.0,1.0,0.983,0.883,0.4,0.3,0.183,0.133,0.283,0.967,1.0,1.0,1.0,0.983,0.967,0.7,0.65,0.567,0.5,0.317,0.2,0.05,0.25,0.967,1.0,1.0,1.0,1.0,0.983,0.967,0.95,0.95,0.95,0.917,0.75,0.2,0.867,0.967,0.983,0.983,1.0,0.983,0.967,0.95,0.95,0.967,0.967,0.9,0.35,0.1,0.567,0.7,0.7,0.8,0.917,0.933,0.933,0.967,0.983,1.0,0.933,0.233,0.217,0.267,0.55,0.783,0.917,0.95,0.983,0.983,0.95,0.817,0.033,0.45,0.95,0.967,1.0,1.0,0.867,0.3,0.267,0.867,0.95,0.983,0.983,0.55,0.033,0.2,0.317,0.533,0.467,0.05,0.3,0.733,0.767,0.633,0.133,0.733,0.9,0.95,0.9,0.6,0.267,0.8,1.0,1.0,1.0,0.967,0.817,0.333,0.167,0.883,0.983,1.0,1.0,1.0,0.95,0.6,0.533,0.433,0.367,0.283,0.183,0.95,1.0,1.0,1.0,0.983,0.983,0.883,0.883,0.867,0.867,0.767,0.55,0.133,0.85,0.95,0.967,0.967,0.983,0.967,0.9,0.883,0.9,0.917,0.883,0.783,0.167,0.05,0.467,0.6,0.583,0.633,0.733,0.883,0.917,0.883,0.917,0.917,0.783,0.083,0.533,0.9,0.917,0.933,0.933,0.9,0.65,0.0,0.25,0.917,0.933,0.95,0.95,0.683,0.25,0.6,0.883,0.85,0.9,0.467,0.05,0.567,0.55,0.3,0.167,0.7,1.0,1.0,0.9,0.65,0.283,0.15,0.4,0.883,1.0,1.0,0.933,0.817,0.45,0.283,0.2,0.183,0.167,0.183,0.667,0.833,0.983,0.983,0.917,0.767,0.567,0.533,0.517,0.5,0.417,0.267,0.067,0.717,0.9,0.883,0.8,0.7,0.55,0.55,0.533,0.55,0.517,0.367,0.05,0.217,0.4,0.567,0.533,0.517,0.55,0.567,0.317,0.033,0.55,0.567,0.533,0.55,0.517,0.25,0.0,0.367,0.533,0.533,0.583,0.25,0.083,0.283,0.333,0.383,0.117,0.083,0.2,0.183,0.117,0.917,0.933,0.65,0.483,0.217,0.15,0.133,0.15,0.1,0.583,0.983,0.983,0.85,0.65,0.317,0.267,0.2,0.183,0.15,0.2,0.65,0.933,0.933,0.75,0.6,0.417,0.433,0.367,0.367,0.317,0.233,0.817,0.783,0.567,0.5,0.433,0.433,0.417,0.4,0.35,0.25,0.05,0.283,0.383,0.4,0.4,0.4,0.3,0.1,0.0,0.367,0.4,0.433,0.417,0.283,0.067,0.25,0.317,0.35,0.333,0.1,0.183,0.2,0.2,0.1,0.1,0.15,0.167,0.05,0.283,0.25,0.2,0.1,0.167,0.183,0.083,0.233,0.4,0.333,0.283,0.167,0.167,0.183,0.35,0.483,0.4,0.317,0.283,0.217,0.15,0.133,0.35,0.35,0.317,0.283,0.233,0.133,0.267,0.283,0.183,0.033,0.25,0.15,0.033]},"4":{"freq":[0.467,0.45,0.717,0.75,0.25,0.383,0.633,0.317,0.283,0.867,0.867,0.8,0.95,0.95,0.7,0.883,0.967,0.933,0.267,0.45,0.883,0.95,0.917,0.667,0.783,0.933,0.75,0.467,0.9,0.833,0.683,0.95,0.917,0.283,0.683,0.85,0.967,0.95,0.383,0.433,0.767,0.917,0.983,0.967,0.383,0.4,0.6,0.933,0.967,0.983,0.933,0.333,0.75,0.95,1.0,0.983,0.717,0.65,0.783,0.567,0.567,0.35,0.6,0.85,0.933,0.833,0.083,0.733,0.867,0.983,0.9,0.333,0.017,0.533,0.883,0.95,0.983,0.933,0.267,0.05,0.067,0.517,0.717,0.95,0.983,0.967,0.9,0.233,0.167,0.683,0.9,0.983,1.0,0.967,0.917,0.167,0.75,0.933,1.0,1.0,0.95,0.867,0.167,0.767,1.0,0.983,0.783,0.967,0.533,0.717,0.283,0.433,0.833,0.9,0.867,0.55,0.367,0.483,0.867,0.933,0.933,0.8,0.117,0.117,0.533,0.717,0.933,0.967,0.933,0.75,0.1,0.15,0.667,0.733,0.967,0.983,0.917,0.667,0.083,0.2,0.717,0.933,1.0,1.0,0.95,0.75,0.033,0.15,0.733,0.95,1.0,1.0,0.95,0.867,0.517,0.95,1.0,0.983,0.883,0.683,0.967,0.967,0.283,0.283,0.3,0.633,0.75,0.867,0.783,0.283,0.217,0.4,0.733,0.817,0.95,0.8,0.25,0.083,0.333,0.517,0.817,0.917,0.933,0.717,0.15,0.033,0.533,0.833,0.917,0.933,0.8,0.183,0.017,0.4,0.783,0.95,1.0,0.95,0.5,0.167,0.233,0.783,1.0,1.0,0.983,0.8,0.367,0.35,0.733,0.883,0.95,0.75,0.333,0.783,0.783,0.467,0.75,0.883,0.567,0.283,0.333,0.583,0.817,0.933,0.783,0.5,0.517,0.683,0.95,0.983,0.817,0.4,0.467,0.617,0.933,0.917,0.8,0.483,0.25,0.45,0.85,0.933,0.9,0.817,0.15,0.383,0.783,0.9,0.917,0.85,0.433,0.117,0.167,0.383,0.767,0.817,0.45,0.083,0.467,0.6,0.15,0.617,0.75,0.583,0.567,0.85,0.933,0.85,0.283,0.75,0.9,0.95,0.967,0.55,0.033,0.65,0.85,0.95,0.933,0.617,0.1,0.267,0.583,0.867,0.817,0.533,0.167,0.317,0.683,0.683,0.4,0.283,0.033,0.167,0.55,0.883,0.517,0.083,0.8,0.95,0.917,0.333,0.717,0.883,0.9,0.45,0.083,0.283,0.75,0.683,0.383,0.55,0.033,0.133,0.183,0.017,0.2,0.283,0.05,0.283]}}`)},$=t(),fe=`#0E7490`,pe=`#22AEB8`,me=new v(`#F472B6`),he=new v(`#1D4ED8`),ge=new v(`#334155`),_e=`#F59E0B`,ve=new v(`#0B1220`),ye=new v(`#FFFFFF`),be=2.5;function xe(e){e.updateMatrixWorld(!0);let t=null;if(e.traverse(e=>{!t&&e.isMesh&&(t=e)}),!t?.geometry)return null;let n=t.geometry.attributes.position,r=new Float32Array(n.count*3),i=new a;for(let e=0;e<n.count;e++)i.fromBufferAttribute(n,e).applyMatrix4(t.matrixWorld),r[e*3]=i.x,r[e*3+1]=i.y,r[e*3+2]=i.z;let o=new _;return o.setAttribute(`position`,new ae(r,3)),t.geometry.index&&o.setIndex(t.geometry.index.clone()),o.computeVertexNormals(),o}function Se({centre:e,visible:t,onRadius:n}){let{scene:i}=se(r),o=(0,Z.useMemo)(()=>xe(i.clone(!0)),[i]),s=(0,Z.useMemo)(()=>{let e=new f({color:`#7DD3FC`,roughness:.45,metalness:.05,transparent:!0,opacity:.13,side:0,depthWrite:!1});return e.onBeforeCompile=e=>{e.uniforms.uRim={value:new v(`#38BDF8`).multiplyScalar(1.5)},e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform vec3 uRim;`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
float rimF = pow(1.0 - abs(dot(normalize(vNormal), normalize(vViewPosition))), 2.5);
totalEmissiveRadiance += uRim * rimF;`)},e},[]);return(0,Z.useEffect)(()=>()=>s.dispose(),[s]),(0,Z.useEffect)(()=>{if(!o)return;o.computeBoundingSphere();let t=new a(...e);return n(o.boundingSphere.center.distanceTo(t)+o.boundingSphere.radius),()=>o.dispose()},[o,e,n]),o?(0,$.jsx)(`mesh`,{geometry:o,material:s,visible:t,position:[-e[0],-e[1],-e[2]],renderOrder:2}):null}function Ce(e,t){let n=document.createElement(`canvas`);n.width=n.height=128;let r=n.getContext(`2d`);r.fillStyle=t?`#06212A`:`#E2E8F0`,r.font=`bold 86px ui-sans-serif, system-ui, sans-serif`,r.textAlign=`center`,r.textBaseline=`middle`,r.fillText(String(e),64,70);let i=new ee(n);return i.anisotropy=4,i}function we({sites:e,centre:t,maxScore:n,picked:r,onPick:i,visible:a,focused:o}){let s=(0,Z.useMemo)(()=>e.map(e=>({on:Ce(e.rank,!0),off:Ce(e.rank,!1)})),[e]);return(0,Z.useEffect)(()=>()=>s.forEach(e=>{e.on.dispose(),e.off.dispose()}),[s]),(0,$.jsx)(`group`,{visible:a,children:e.map((e,a)=>{let c=e.rank===r,l=1.5+2.1*(e.score/n),u=[e.center[0]-t[0],e.center[1]-t[1],e.center[2]-t[2]];return(0,$.jsxs)(`group`,{position:u,children:[(0,$.jsxs)(`mesh`,{onClick:t=>{t.stopPropagation(),i(e.rank)},onPointerOver:e=>{e.stopPropagation(),document.body.style.cursor=`pointer`},onPointerOut:()=>{document.body.style.cursor=``},renderOrder:3,children:[(0,$.jsx)(`sphereGeometry`,{args:[l,24,18]}),(0,$.jsx)(`meshStandardMaterial`,{color:c?pe:fe,emissive:c?pe:`#000000`,emissiveIntensity:c?.45:0,roughness:.35,metalness:.1,transparent:!0,opacity:c?o?.14:.85:o?.16:.5,depthWrite:!o})]}),(0,$.jsx)(`sprite`,{position:[0,0,0],scale:[l*.95,l*.95,1],renderOrder:4,children:(0,$.jsx)(`spriteMaterial`,{map:c&&!o?s[a].on:s[a].off,transparent:!0,depthTest:!1,opacity:c||!o?1:.45})})]},e.rank)})})}function Te({site:e,centre:t,visible:n}){let r=E[String(e.pocket)]?.network,i=e=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],a=r&&r.spine.length>1?r.spine.map(i):null,o=r?r.branches.filter(e=>e.length>1).map(e=>e.map(i)):[],s=r?.geometry?.narrowestAt;return(0,$.jsxs)(`group`,{visible:n,children:[o.map((e,t)=>(0,$.jsx)(Q,{points:e,color:`#CBD5E1`,lineWidth:1.6,transparent:!0,opacity:.5},t)),a&&(0,$.jsx)(Q,{points:a,color:`#FFFFFF`,lineWidth:4.5,transparent:!0,opacity:.95}),s&&(0,$.jsxs)(`mesh`,{position:i(s),renderOrder:4,children:[(0,$.jsx)(`torusGeometry`,{args:[.85,.09,8,24]}),(0,$.jsx)(`meshStandardMaterial`,{color:_e,emissive:_e,emissiveIntensity:.6,roughness:.4})]})]})}function Ee({site:e,centre:t,visible:n}){let r=e=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]];return(0,$.jsx)(`group`,{visible:n,children:e.pharmacophore.map((e,t)=>(0,$.jsxs)(`mesh`,{position:r(e.xyz),renderOrder:3,children:[(0,$.jsx)(`sphereGeometry`,{args:[.3+.32*Math.min(1,e.support/40),14,10]}),(0,$.jsx)(`meshStandardMaterial`,{color:D(e.family),emissive:D(e.family),emissiveIntensity:.35,roughness:.3})]},t))})}function De({site:e,centre:t,step:n,visible:r,mode:i}){let o=(0,Z.useRef)(),s=E[String(e.pocket)]?.points??[],c=de.pockets?.[String(e.pocket)]?.freq,u=i===`persist`&&c?.length===s.length,d=s.length;return(0,Z.useEffect)(()=>{let e=o.current;if(!e||!d)return;let n=new l,r=new a,i=new te,f=new a,p=new v;for(let a=0;a<d;a++){let[o,l,d,m]=s[a];if(r.set(o-t[0],l-t[1],d-t[2]),u){let e=c[a],t=Math.max(0,Math.min(1,e))**+be;p.copy(ve).lerp(ye,t),f.setScalar(.18+.72*t)}else m<0?(p.copy(he).lerp(me,Math.min(1,-m)),f.setScalar(.35+.65*Math.min(1,-m))):(p.copy(he).lerp(ge,Math.min(1,m)),f.setScalar(.35-.1*Math.min(1,m)));e.setColorAt(a,p),e.setMatrixAt(a,n.compose(r,i,f))}e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0)},[s,t,d,u,c]),d?(0,$.jsxs)(`instancedMesh`,{ref:o,args:[void 0,void 0,d],visible:r,renderOrder:1,frustumCulled:!1,children:[(0,$.jsx)(`sphereGeometry`,{args:[n*.5,8,6]}),(0,$.jsx)(`meshStandardMaterial`,{roughness:.45,metalness:0,transparent:!0,opacity:.8,toneMapped:!1})]}):null}function Oe({atoms:e,centre:t,visible:n}){let r=(0,Z.useRef)(),i=e.length;return(0,Z.useEffect)(()=>{let n=r.current;if(!n)return;let a=new l;for(let r=0;r<i;r++)a.makeTranslation(e[r][0]-t[0],e[r][1]-t[1],e[r][2]-t[2]),n.setMatrixAt(r,a);n.instanceMatrix.needsUpdate=!0},[e,t,i]),i?(0,$.jsxs)(`instancedMesh`,{ref:r,args:[void 0,void 0,i],visible:n,renderOrder:3,children:[(0,$.jsx)(`sphereGeometry`,{args:[.6,12,8]}),(0,$.jsx)(`meshStandardMaterial`,{color:`#E2E8F0`,roughness:.4,metalness:.2})]}):null}function ke({controls:e,point:t,dist:n,radius:r}){let{camera:i}=y(),o=(0,Z.useRef)(new a),s=(0,Z.useRef)(new a);return(0,Z.useEffect)(()=>{r&&(i.near=Math.max(.1,r*.02),i.far=r*8,i.updateProjectionMatrix())},[i,r]),re((r,a)=>{let c=e.current;if(!c)return;o.current.set(t[0],t[1],t[2]),c.target.lerp(o.current,1-Math.exp(-6*a)),s.current.copy(i.position).sub(c.target);let l=s.current.length()||1,u=S.damp(l,n,4,a);i.position.copy(c.target).addScaledVector(s.current.divideScalar(l),u)}),null}function Ae({data:e,picked:t,layers:n,focus:r,active:i,reduce:a,onPick:o,gridMode:s}){let c=e.center,l=e.sites.find(e=>e.rank===t)??e.sites[0],u=Math.max(...e.sites.map(e=>e.score)),d=(0,Z.useRef)(),[f,p]=(0,Z.useState)(34),m=(0,Z.useCallback)(e=>{e&&p(t=>Math.abs(e-t)>.5?e:t)},[]),h=f/Math.tan(S.degToRad(17))*.98,g=r===`site`,_=g?[l.center[0]-c[0],l.center[1]-c[1],l.center[2]-c[2]]:[0,0,0];return(0,$.jsxs)(ie,{camera:{position:[34,26,96],fov:34,near:1,far:600},dpr:[1,1.75],gl:{antialias:!0,alpha:!0},frameloop:a?`demand`:i?`always`:`never`,style:{background:`transparent`},children:[(0,$.jsx)(ke,{controls:d,point:_,dist:g?58:h,radius:f}),(0,$.jsx)(`hemisphereLight`,{args:[`#dceaf5`,`#0A111A`,.55*Math.PI]}),(0,$.jsx)(`ambientLight`,{intensity:.35*Math.PI}),(0,$.jsx)(`directionalLight`,{position:[60,80,120],intensity:1*Math.PI}),(0,$.jsx)(`directionalLight`,{position:[-70,-30,-60],intensity:.35*Math.PI,color:`#7DD3FC`}),(0,$.jsxs)(`group`,{children:[(0,$.jsx)(Se,{centre:c,visible:n.protein,onRadius:m}),(0,$.jsx)(we,{sites:e.sites,centre:c,maxScore:u,picked:t,onPick:o,visible:n.hotspots,focused:g}),(0,$.jsx)(Te,{site:l,centre:c,visible:n.network},`n${l.pocket}`),(0,$.jsx)(Ee,{site:l,centre:c,visible:n.pharmacophore},`f${l.rank}`),(0,$.jsx)(De,{site:l,centre:c,step:e.grid.step,visible:n.energy,mode:s},`e${l.pocket}`),(0,$.jsx)(Oe,{atoms:e.ligand,centre:c,visible:n.ligand})]}),(0,$.jsx)(oe,{ref:d,enablePan:!1,enableDamping:!0,dampingFactor:.08,autoRotate:i&&!a,autoRotateSpeed:.55,minDistance:8,maxDistance:f*4})]})}export{Ae as default};