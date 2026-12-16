import{a as e,n as t,t as n}from"./jsx-runtime-Wy9s6hX0.js";import{A as r,At as i,D as a,E as o,F as s,J as c,Nt as l,Ot as u,S as d,Y as f,a as p,c as m,d as h,f as ee,gt as te,h as g,i as ne,jt as _,kt as v,n as y,q as b,t as re,yt as x}from"./SafeCanvas-BTAom1mi.js";import{n as ie}from"./Sesview-9HPp1RC6.js";import{n as S,t as ae}from"./OrbitControls-DfFf-vPW.js";import{n as C,t as oe}from"./Gltf-BWcv3T94.js";import{a as se,i as ce,n as w}from"./Docking-C9Arm9i-.js";import{a as le,n as ue,r as de}from"./meshKit-V_RvFRED.js";var T=C>=125?`uv1`:`uv2`,E=new m,D=new i,O=class extends o{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type=`LineSegmentsGeometry`,this.setIndex([0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5]),this.setAttribute(`position`,new d([-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],3)),this.setAttribute(`uv`,new d([-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],2))}applyMatrix4(e){let t=this.attributes.instanceStart,n=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),n.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let n=new a(t,6,1);return this.setAttribute(`instanceStart`,new r(n,3,0)),this.setAttribute(`instanceEnd`,new r(n,3,3)),this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e,t=3){let n;e instanceof Float32Array?n=e:Array.isArray(e)&&(n=new Float32Array(e));let i=new a(n,t*2,1);return this.setAttribute(`instanceColorStart`,new r(i,t,0)),this.setAttribute(`instanceColorEnd`,new r(i,t,t)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new l(e.geometry)),this}fromLineSegments(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new m);let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),E.setFromBufferAttribute(t),this.boundingBox.union(E))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new x),this.boundingBox===null&&this.computeBoundingBox();let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){let n=this.boundingSphere.center;this.boundingBox.getCenter(n);let r=0;for(let i=0,a=e.count;i<a;i++)D.fromBufferAttribute(e,i),r=Math.max(r,n.distanceToSquared(D)),D.fromBufferAttribute(t,i),r=Math.max(r,n.distanceToSquared(D));this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error(`THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.`,this)}}toJSON(){}applyMatrix(e){return console.warn(`THREE.LineSegmentsGeometry: applyMatrix() has been renamed to applyMatrix4().`),this.applyMatrix4(e)}},k=class extends O{constructor(){super(),this.isLineGeometry=!0,this.type=`LineGeometry`}setPositions(e){let t=e.length-3,n=new Float32Array(2*t);for(let r=0;r<t;r+=3)n[2*r]=e[r],n[2*r+1]=e[r+1],n[2*r+2]=e[r+2],n[2*r+3]=e[r+3],n[2*r+4]=e[r+4],n[2*r+5]=e[r+5];return super.setPositions(n),this}setColors(e,t=3){let n=e.length-t,r=new Float32Array(2*n);if(t===3)for(let i=0;i<n;i+=t)r[2*i]=e[i],r[2*i+1]=e[i+1],r[2*i+2]=e[i+2],r[2*i+3]=e[i+3],r[2*i+4]=e[i+4],r[2*i+5]=e[i+5];else for(let i=0;i<n;i+=t)r[2*i]=e[i],r[2*i+1]=e[i+1],r[2*i+2]=e[i+2],r[2*i+3]=e[i+3],r[2*i+4]=e[i+4],r[2*i+5]=e[i+5],r[2*i+6]=e[i+6],r[2*i+7]=e[i+7];return super.setColors(r,t),this}fromLine(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}},A=class extends te{constructor(e){super({type:`LineMaterial`,uniforms:u.clone(u.merge([p.common,p.fog,{worldUnits:{value:1},linewidth:{value:1},resolution:{value:new v(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}}])),vertexShader:`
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
					#include <${C>=154?`colorspace_fragment`:`encodings_fragment`}>
					#include <fog_fragment>
					#include <premultiplied_alpha_fragment>

				}
			`,clipping:!0}),this.isLineMaterial=!0,this.onBeforeCompile=function(){this.transparent?this.defines.USE_LINE_COLOR_ALPHA=`1`:delete this.defines.USE_LINE_COLOR_ALPHA},Object.defineProperties(this,{color:{enumerable:!0,get:function(){return this.uniforms.diffuse.value},set:function(e){this.uniforms.diffuse.value=e}},worldUnits:{enumerable:!0,get:function(){return`WORLD_UNITS`in this.defines},set:function(e){e===!0?this.defines.WORLD_UNITS=``:delete this.defines.WORLD_UNITS}},linewidth:{enumerable:!0,get:function(){return this.uniforms.linewidth.value},set:function(e){this.uniforms.linewidth.value=e}},dashed:{enumerable:!0,get:function(){return`USE_DASH`in this.defines},set(e){!!e!=`USE_DASH`in this.defines&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH=``:delete this.defines.USE_DASH}},dashScale:{enumerable:!0,get:function(){return this.uniforms.dashScale.value},set:function(e){this.uniforms.dashScale.value=e}},dashSize:{enumerable:!0,get:function(){return this.uniforms.dashSize.value},set:function(e){this.uniforms.dashSize.value=e}},dashOffset:{enumerable:!0,get:function(){return this.uniforms.dashOffset.value},set:function(e){this.uniforms.dashOffset.value=e}},gapSize:{enumerable:!0,get:function(){return this.uniforms.gapSize.value},set:function(e){this.uniforms.gapSize.value=e}},opacity:{enumerable:!0,get:function(){return this.uniforms.opacity.value},set:function(e){this.uniforms.opacity.value=e}},resolution:{enumerable:!0,get:function(){return this.uniforms.resolution.value},set:function(e){this.uniforms.resolution.value.copy(e)}},alphaToCoverage:{enumerable:!0,get:function(){return`USE_ALPHA_TO_COVERAGE`in this.defines},set:function(e){!!e!=`USE_ALPHA_TO_COVERAGE`in this.defines&&(this.needsUpdate=!0),e===!0?(this.defines.USE_ALPHA_TO_COVERAGE=``,this.extensions.derivatives=!0):(delete this.defines.USE_ALPHA_TO_COVERAGE,this.extensions.derivatives=!1)}}}),this.setValues(e)}},j=new _,M=new i,N=new i,P=new _,F=new _,I=new _,L=new i,R=new c,z=new s,B=new i,V=new m,H=new x,U=new _,W,G;function K(e,t,n){return U.set(0,0,-t,1).applyMatrix4(e.projectionMatrix),U.multiplyScalar(1/U.w),U.x=G/n.width,U.y=G/n.height,U.applyMatrix4(e.projectionMatrixInverse),U.multiplyScalar(1/U.w),Math.abs(Math.max(U.x,U.y))}function fe(e,t){let n=e.matrixWorld,r=e.geometry,a=r.attributes.instanceStart,o=r.attributes.instanceEnd,s=Math.min(r.instanceCount,a.count);for(let r=0,c=s;r<c;r++){z.start.fromBufferAttribute(a,r),z.end.fromBufferAttribute(o,r),z.applyMatrix4(n);let s=new i,c=new i;W.distanceSqToSegment(z.start,z.end,c,s),c.distanceTo(s)<G*.5&&t.push({point:c,pointOnLine:s,distance:W.origin.distanceTo(c),object:e,face:null,faceIndex:r,uv:null,[T]:null})}}function pe(e,t,n){let r=t.projectionMatrix,a=e.material.resolution,o=e.matrixWorld,s=e.geometry,c=s.attributes.instanceStart,l=s.attributes.instanceEnd,u=Math.min(s.instanceCount,c.count),d=-t.near;W.at(1,I),I.w=1,I.applyMatrix4(t.matrixWorldInverse),I.applyMatrix4(r),I.multiplyScalar(1/I.w),I.x*=a.x/2,I.y*=a.y/2,I.z=0,L.copy(I),R.multiplyMatrices(t.matrixWorldInverse,o);for(let t=0,s=u;t<s;t++){if(P.fromBufferAttribute(c,t),F.fromBufferAttribute(l,t),P.w=1,F.w=1,P.applyMatrix4(R),F.applyMatrix4(R),P.z>d&&F.z>d)continue;if(P.z>d){let e=P.z-F.z,t=(P.z-d)/e;P.lerp(F,t)}else if(F.z>d){let e=F.z-P.z,t=(F.z-d)/e;F.lerp(P,t)}P.applyMatrix4(r),F.applyMatrix4(r),P.multiplyScalar(1/P.w),F.multiplyScalar(1/F.w),P.x*=a.x/2,P.y*=a.y/2,F.x*=a.x/2,F.y*=a.y/2,z.start.copy(P),z.start.z=0,z.end.copy(F),z.end.z=0;let s=z.closestPointToPointParameter(L,!0);z.at(s,B);let u=b.lerp(P.z,F.z,s),f=u>=-1&&u<=1,p=L.distanceTo(B)<G*.5;if(f&&p){z.start.fromBufferAttribute(c,t),z.end.fromBufferAttribute(l,t),z.start.applyMatrix4(o),z.end.applyMatrix4(o);let r=new i,a=new i;W.distanceSqToSegment(z.start,z.end,a,r),n.push({point:a,pointOnLine:r,distance:W.origin.distanceTo(a),object:e,face:null,faceIndex:t,uv:null,[T]:null})}}}var q=class extends f{constructor(e=new O,t=new A({color:Math.random()*16777215})){super(e,t),this.isLineSegments2=!0,this.type=`LineSegments2`}computeLineDistances(){let e=this.geometry,t=e.attributes.instanceStart,n=e.attributes.instanceEnd,i=new Float32Array(2*t.count);for(let e=0,r=0,a=t.count;e<a;e++,r+=2)M.fromBufferAttribute(t,e),N.fromBufferAttribute(n,e),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+M.distanceTo(N);let o=new a(i,2,1);return e.setAttribute(`instanceDistanceStart`,new r(o,1,0)),e.setAttribute(`instanceDistanceEnd`,new r(o,1,1)),this}raycast(e,t){let n=this.material.worldUnits,r=e.camera;r===null&&!n&&console.error(`LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.`);let i=e.params.Line2===void 0?0:e.params.Line2.threshold||0;W=e.ray;let a=this.matrixWorld,o=this.geometry,s=this.material;G=s.linewidth+i,o.boundingSphere===null&&o.computeBoundingSphere(),H.copy(o.boundingSphere).applyMatrix4(a);let c;if(c=n?G*.5:K(r,Math.max(r.near,H.distanceToPoint(W.origin)),s.resolution),H.radius+=c,W.intersectsSphere(H)===!1)return;o.boundingBox===null&&o.computeBoundingBox(),V.copy(o.boundingBox).applyMatrix4(a);let l;l=n?G*.5:K(r,Math.max(r.near,V.distanceToPoint(W.origin)),s.resolution),V.expandByScalar(l),W.intersectsBox(V)!==!1&&(n?fe(this,t):pe(this,r,t))}onBeforeRender(e){let t=this.material.uniforms;t&&t.resolution&&(e.getViewport(j),this.material.uniforms.resolution.value.set(j.z,j.w))}},me=class extends q{constructor(e=new k,t=new A({color:Math.random()*16777215})){super(e,t),this.isLine2=!0,this.type=`Line2`}},J=e(t()),he=J.forwardRef(function({points:e,color:t=16777215,vertexColors:n,linewidth:r,lineWidth:a,segments:o,dashed:s,...c},l){var u;let d=ne(e=>e.size),f=J.useMemo(()=>o?new q:new me,[o]),[p]=J.useState(()=>new A),m=(n==null||(u=n[0])==null?void 0:u.length)===4?4:3,h=J.useMemo(()=>{let r=o?new O:new k,a=e.map(e=>{let t=Array.isArray(e);return e instanceof i||e instanceof _?[e.x,e.y,e.z]:e instanceof v?[e.x,e.y,0]:t&&e.length===3?[e[0],e[1],e[2]]:t&&e.length===2?[e[0],e[1],0]:e});if(r.setPositions(a.flat()),n){t=16777215;let e=n.map(e=>e instanceof g?e.toArray():e);r.setColors(e.flat(),m)}return r},[e,o,n,m]);return J.useLayoutEffect(()=>{f.computeLineDistances()},[e,f]),J.useLayoutEffect(()=>{s?p.defines.USE_DASH=``:delete p.defines.USE_DASH,p.needsUpdate=!0},[s,p]),J.useEffect(()=>()=>{h.dispose(),p.dispose()},[h]),J.createElement(`primitive`,S({object:f,ref:l},c),J.createElement(`primitive`,{object:h,attach:`geometry`}),J.createElement(`primitive`,S({object:p,attach:`material`,color:t,vertexColors:!!n,resolution:[d.width,d.height],linewidth:r??a??1,dashed:s,transparent:m===4},c)))}),Y={source:`1AKE A 鏈、補氫後移除水與配體（與 dockingAnalysis.json 同一個受體）`,surface:`ses`,voxel:.2,smoothed:`taubin`,vertices:376339,faces:752698,radius:32.08,pocket:{method:`網格掃描法（pocket_grid_scan）`,voxel:.2,smallProbe:1.4,largeProbe:7,smoothed:`taubin × 20`,label:1,ligandCoverage:.982,volumeA3:2056.8,vertices:68353,radius:15.91}},ge=new URL(`receptor-ses-BrFO-Kaf.glb`,import.meta.url).href,_e=new URL(`receptor-pocket-BQPhnExY.glb`,import.meta.url).href,X=n(),Z=ce.filters,ve=Object.fromEntries(Object.entries({...Z.elementColor,C:`#9AA4AE`}).map(([e,t])=>[e,`#${new g(t).lerp(new g(`#1E2A38`),.2).getHexString()}`])),ye=1.6,be=2.8,Q=b.degToRad(17);function xe(e){for(let t=0;t<24;t++){let t=!1;for(let n=0;n<e.length;n++)for(let r=n+1;r<e.length;r++){let i=e[n].at,a=e[r].at,o=[a[0]-i[0],a[1]-i[1],a[2]-i[2]],s=Math.hypot(...o)||1e-6;if(s>=be)continue;let c=(be-s)/2/s;for(let e=0;e<3;e++)i[e]-=o[e]*c,a[e]+=o[e]*c;t=!0}if(!t)break}return e}function Se(e){let t=document.createElement(`canvas`);t.width=256,t.height=128;let n=t.getContext(`2d`);n.fillStyle=`#0A111A`,n.strokeStyle=`#334155`,n.lineWidth=6,n.beginPath(),n.roundRect(6,24,244,80,26),n.fill(),n.stroke(),n.fillStyle=`#E2E8F0`,n.font=`bold 52px ui-sans-serif, system-ui, sans-serif`,n.textAlign=`center`,n.textBaseline=`middle`,n.fillText(e,128,64);let r=new ee(t);return r.anisotropy=4,r}var Ce=e=>t=>[t[0]-e[0],t[1]-e[1],t[2]-e[2]];function we(e){let t=w.figure.links,n=new Set(t.filter(e=>e.kind!==`vdw`).map(e=>e.residue));return t.filter(t=>(t.kind!==`vdw`||!n.has(t.residue))&&(!e?.has||e.has(t.kind)))}function Te({atoms:e,bonds:t,shift:n,palette:r,radius:i,lineWidth:a,hRadius:o}){let s=(0,J.useRef)(),l=(0,J.useMemo)(()=>e.map(e=>new g(r[e.e]??`#94A3B8`)),[e,r]),u=(0,J.useMemo)(()=>{let i=[],a=[],o=new g,s=(e,t)=>{i.push(e),o.set(r[t]??`#94A3B8`),a.push([o.r,o.g,o.b])};for(let[r,i]of t)s(n(e[r].xyz),e[r].e),s(n(e[i].xyz),e[i].e);return{points:i,vertexColours:a}},[e,t,r,n]);return(0,X.jsxs)(`group`,{children:[(0,X.jsxs)(`instancedMesh`,{ref:s,args:[void 0,void 0,e.length],onUpdate:t=>{let r=new c;e.forEach((e,a)=>{let s=e.e===`H`?o/i:1;r.makeScale(s,s,s),r.setPosition(...n(e.xyz)),t.setMatrixAt(a,r),t.setColorAt(a,l[a])}),t.instanceMatrix.needsUpdate=!0,t.instanceColor&&(t.instanceColor.needsUpdate=!0)},children:[(0,X.jsx)(`sphereGeometry`,{args:[i,14,10]}),(0,X.jsx)(`meshStandardMaterial`,{roughness:.42,metalness:.1,toneMapped:!1})]}),(0,X.jsx)(he,{points:u.points,segments:!0,vertexColors:u.vertexColours,lineWidth:a,toneMapped:!1})]})}function $({centre:e,keyLight:t,url:n,colours:r,strength:i=1,renderOrder:a=2}){let o=oe(n),s=(0,J.useMemo)(()=>le(ie(o)??new h),[o]),c=(0,J.useMemo)(()=>de({...r,strength:i}),[r,i]);return y(()=>{let e=t.current?.position;e&&c.uniforms.uLight.value.copy(e).normalize()}),(0,X.jsx)(`mesh`,{geometry:s,material:c,position:[-e[0],-e[1],-e[2]],renderOrder:a})}function Ee({centre:e,active:t,showLinks:n,showLabels:r}){let{pocket:i}=w.figure,a=Ce(e),o=(0,J.useMemo)(()=>we(t),[t]),s=(0,J.useMemo)(()=>xe((i?i.residues.map(e=>({residue:e.residue,at:a(i.atoms[e.atom].xyz)})):[]).map(e=>{let t=Math.hypot(e.at[0],e.at[1],e.at[2])||1;return{residue:e.residue,at:e.at.map(e=>e+e/t*ye),map:Se(se(e.residue))}})),[i,e]);return(0,X.jsxs)(`group`,{children:[n&&o.map((e,t)=>(0,X.jsx)(he,{points:[a(e.at3d),a(e.from3d)],color:Z.kindColor[e.kind]??`#94A3B8`,lineWidth:2,dashed:!0,dashSize:.35,gapSize:.22,transparent:!0,opacity:.9},t)),r&&s.map(e=>(0,X.jsx)(`sprite`,{position:e.at,scale:[2.5,1.25,1],renderOrder:4,children:(0,X.jsx)(`spriteMaterial`,{map:e.map,transparent:!0,depthTest:!1})},e.residue))]})}function De({controls:e,keyLight:t,fillLight:n,dist:r,aiming:a}){let o=(0,J.useMemo)(()=>({right:new i,up:new i,fwd:new i}),[]);return y(({camera:i},s)=>{if(a.current){let e=i.position.length();Math.abs(e-r)<.25?a.current=!1:i.position.multiplyScalar(b.damp(e,r,3.5,s)/e)}i.matrixWorld.extractBasis(o.right,o.up,o.fwd);let c=i.position.length()||1;t.current?.position.copy(i.position).addScaledVector(o.right,-.45*c).addScaledVector(o.up,.5*c),n.current?.position.copy(i.position).addScaledVector(o.right,.65*c).addScaledVector(o.up,-.3*c),e.current?.update()}),null}function Oe({active:e,showProtein:t=!1,showPocket:n=!1,showResidues:r=!0,showLinks:i=!0}){let a=w.figure.centre,o=(0,J.useMemo)(()=>Ce(a),[a]),s=(0,J.useRef)(),c=(0,J.useRef)(),l=(0,J.useRef)(),u=(0,J.useRef)(!1),d=(0,J.useMemo)(()=>{let e=e=>Math.hypot(e[0]-a[0],e[1]-a[1],e[2]-a[2]),o=w.figure.pocket,s=Math.max(...w.figure.atoms.map(t=>e(t.xyz)),...i?w.figure.links.map(t=>e(t.from3d)):[],...r&&o?o.residues.map(t=>(e(o.atoms[t.atom].xyz)+ye)*.92):[],...n?[Y.pocket?.radius??0]:[],...t?[(Y.radius??0)+1]:[])+.5;return Math.max(20,s/Math.tan(Q))},[a,r,i,n,t])/(typeof window<`u`&&window.location.pathname.includes(`__shot`)&&Number(new URLSearchParams(window.location.search).get(`zoom`))||1),f=(0,J.useRef)(null);return f.current===null&&(f.current=d),(0,J.useEffect)(()=>{u.current=!0},[d]),(0,X.jsxs)(re,{camera:{position:[f.current*.3,f.current*.25,f.current],fov:34,near:.5,far:(Y.radius??40)*2/Math.tan(Q)*4},dpr:[1,1.75],gl:{antialias:!0,alpha:!0},style:{background:`transparent`},children:[(0,X.jsx)(De,{controls:s,keyLight:c,fillLight:l,dist:d,aiming:u}),(0,X.jsx)(`ambientLight`,{intensity:.35}),(0,X.jsx)(`hemisphereLight`,{args:[`#dceaf5`,`#1E2A38`,.5*Math.PI]}),(0,X.jsx)(`directionalLight`,{ref:c,intensity:1}),(0,X.jsx)(`directionalLight`,{ref:l,intensity:.35,color:`#9DB8D6`}),n&&(0,X.jsx)(J.Suspense,{fallback:null,children:(0,X.jsx)($,{centre:a,keyLight:c,url:_e,colours:ue,strength:.85,renderOrder:2})}),t&&(0,X.jsx)(J.Suspense,{fallback:null,children:(0,X.jsx)($,{centre:a,keyLight:c,url:ge,renderOrder:3})}),r&&w.figure.pocket&&(0,X.jsx)(Te,{atoms:w.figure.pocket.atoms,bonds:w.figure.pocket.bonds,shift:o,palette:ve,radius:.16,hRadius:.08,lineWidth:2.8}),(0,X.jsx)(Te,{atoms:w.figure.atoms,bonds:w.figure.bonds,shift:o,palette:Z.elementColor,radius:.32,hRadius:.155,lineWidth:4.5}),(0,X.jsx)(Ee,{centre:a,active:e,showLinks:i,showLabels:r}),(0,X.jsx)(ae,{ref:s,enablePan:!1,autoRotate:!0,autoRotateSpeed:.5,onStart:()=>{u.current=!1},minDistance:d*.3,maxDistance:(Y.radius??40)*1.8/Math.tan(Q)})]})}export{Oe as default};