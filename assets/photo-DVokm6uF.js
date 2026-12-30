import{c as C,n as oa,t as nl}from"./three.module-BmCmGP_v.js";import{An as rl,B as i,Co as a,Do as o,Dr as s,Eo as c,Er as l,Fn as u,Gi as d,Gs as f,Io as p,Is as m,J as h,Ji as g,Kr as _,Ls as v,Nn as y,Nt as b,Qr as x,R as S,Rs as e,Ut as w,V as T,Vt as E,Wn as D,Y as O,Yi as k,Yr as A,Zi as j,Zr as M,cr as ee,ct as te,et as N,fn as P,fo as ne,fs as F,hn as re,jr as ie,js as ae,kt as I,la as oe,oi as L,on,pn as ce,q as le,sr as ue,ss as de,ua as R,vs as et,wo as tt,xo as nt,xr as rt}from"./three.core-CkdinVwq.js";import{C as it,S as at,a as ot,n as st,r as ct,x as lt}from"./mood-DzS9HqC1.js";import{i as ut}from"./scene-D9_ECHn-.js";function z(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new T;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=dt(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=dt(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function dt(e){let t,n,r,a=-1,o=0;for(let i=0;i<e.length;++i){let s=e[i];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?ce:s.gpuType;if(a===-1&&(a=c),a!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;o+=s.count*n}let s=new t(o),c=new i(s,n,r),l=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=l/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);c.setComponent(t+e,i,n)}}else s.set(r.array,l);l+=r.count*n}return a!==void 0&&(c.gpuType=a),c}new Int32Array(new Float64Array(1).buffer);var en={uFronts:{value:[new e,new e,new e]}},tn=`
uniform vec4 uFronts[3];
/** About -1 in a lull to 1 in a gust, at a point east and south. */
float frontAt(vec2 p) {
  float sum = 0.0;
  for (int k = 0; k < 3; k++) {
    float angle = dot(uFronts[k].xy, p) + uFronts[k].z;
    sum += uFronts[k].w * (sin(angle) + 0.4 * sin(2.0 * angle));
  }
  return sum;
}
`,nn=1500,rn=4096,an=5e3,se=160,B=e=>`vec3(${e.map(e=>e.toFixed(4)).join(`, `)})`;function V(e){return()=>(e=Math.imul(e,1664525)+0x3c6ef35f>>>0)/2**32}async function H(e,t,n,r=`bali`){let i=await new de().loadAsync(`/${r}/${e}.webp`);return i.colorSpace=t?nt:``,i.flipY=!1,i.anisotropy=8,n&&(i.wrapS=i.wrapT=ne),i}var sn=`varying vec3 vPlace, vLocal, vFace; flat varying vec3 vSize; flat varying float vChance;
`;function U(e,t,n,r,i){e.customProgramCacheKey=()=>n+JSON.stringify(r)+(i?.code??``),e.onBeforeCompile=e=>{Object.assign(e.uniforms,t,it,en,i?.uniforms),e.vertexShader=sn+(Object.keys(i?.uniforms??{}).map(e=>`uniform float ${e};
`).join(``)+(i?.declarations??``))+e.vertexShader.replace(`#include <project_vertex>`,`${i?``:`#include <project_vertex>`}
      vec4 place = vec4(transformed, 1.0);
      #ifdef USE_INSTANCING
        place = instanceMatrix * place;
      #endif
      ${i?`${i.code}
      vec4 mvPosition = modelViewMatrix * place;
      gl_Position = projectionMatrix * mvPosition;`:``}
      vPlace = (modelMatrix * place).xyz;
      #ifdef USE_INSTANCING
        // Metres from the middle of the object, and its size, for patterns that must not stretch.
        vSize = vec3(length(instanceMatrix[0]), length(instanceMatrix[1]), length(instanceMatrix[2]));
        vLocal = position * vSize;
        vFace = normal;
        vChance = fract(sin(dot(instanceMatrix[3].xz, vec2(12.99, 78.23))) * 43758.5);
      #endif`),e.fragmentShader=`${sn}${lt}
${n}
${e.fragmentShader.replace(`#include <lights_fragment_end>`,at)}`;for(let[t,n]of Object.entries(r)){let r=`#include <${t}>`;if(!e.fragmentShader.includes(r))throw Error(`no ${t} in shader`);e.fragmentShader=e.fragmentShader.replace(r,n)}}}function cn(...e){for(let t of e)t.updateMatrixWorld(!0),t.traverse(e=>e.matrixAutoUpdate=!1)}function W(e,t,n,r,i,a){let o=new Map;for(let e of n){let t=e.matrix.elements,n=`${Math.floor(t[12]/r)} ${Math.floor(t[14]/r)}`,i=o.get(n);i?i.push(e):o.set(n,[e])}return[...o.values()].map(n=>{let o=new D(e,t,n.length);n.forEach(({matrix:e,color:t},n)=>{o.setMatrixAt(n,e),o.setColorAt(n,t)}),o.computeBoundingSphere(),o.castShadow=a,o.layers.enable(1),o.receiveShadow=!0;let s=n[0].matrix.elements,c=e=>(Math.floor(e/r)+.5)*r;return{mesh:o,center:new v(c(s[12]),s[13],c(s[14])),range:i}})}async function G(e,t=`bali`){let n=await fetch(`/${t}/${e}.bin`);if(!n.ok)throw Error(`${e}: ${n.status}`);let r=new DataView(await n.arrayBuffer());return Array.from({length:r.byteLength/12},(e,t)=>({x:r.getInt16(t*12,!0)/4,z:r.getInt16(t*12+2,!0)/4,length:r.getUint16(t*12+4,!0)/10,depth:r.getUint16(t*12+6,!0)/10,angle:r.getInt16(t*12+8,!0)/1e4,extra:r.getUint16(t*12+10,!0)}))}function ln(e,t,n,r,i=1){let a=V(1173),{heights:o,columns:s,rows:c,spacing:l}=e,u=[],d=[],f=new v(0,1,0),p=new v,m=new v,h=new v,g=new A,y=new N(.26,.25,.064),b=new N(.064,.155,.034);for(let x=1;x<c-1;x++)for(let S=1;S<s-1;S++){let C=x*s+S;if(o[C]<3)continue;let w=o[C-1]-o[C+1],T=o[C-s]-o[C+s];if(w*w+T*T<(1.05*l)**2||i<1&&a()>i)continue;let E=(S-s/2+a())*l,D=(x-c/2+a())*l,O=e.height(E,D);if(O<4||r(E,D))continue;p.set(w,2*l,T).normalize(),m.crossVectors(f,p).normalize(),h.crossVectors(p,m);let k=n((E-D*.37)/85,-O/85)[0]/255,j=1-_.smoothstep(Math.abs(E-t),250,2100);if(p.y<.71&&a()<.64-k*.48){g.makeBasis(m,h,p);let e=new R().setFromRotationMatrix(g),t=.55+a()*.9,n=new v(2.4+3*a(),1+a()*2.3,.7+a()*.69),r=.26+a()*.17;u.push({matrix:new A().compose(new v(E,O-.35,D),e,n.multiplyScalar(t)),color:new N(r,r*.88,r*.69)})}if(k+p.y*.38+j*.14<.79)continue;let M=3+Math.floor(5*a()),ee=b.clone().lerp(y,a()*.62);for(let t=0;t<M;t++){let t=(a()-.5)*9,n=E+m.x*t+(a()-.5)*2.5,i=D+m.z*t+(a()-.5)*2.5,o=e.height(n,i);if(o<3||r(n,i))continue;let s=(.93+a()**2*2.03)*(.62+p.y),c=new v(s,s*(.63+a()*.55),s*.77),l=new R().setFromAxisAngle(f,a()*Math.PI);d.push({matrix:new A().compose(new v(n,o-s*.18,i),l,c),color:ee.clone().multiplyScalar(.9+.86*a())})}}return{ledges:u,scrub:d}}var un=700;oa.fog_pars_vertex=`
#ifdef USE_FOG
  varying vec3 vFogView;
#endif`,oa.fog_vertex=`
#ifdef USE_FOG
  vFogView = mvPosition.xyz;
#endif`;var dn=e=>`
#ifdef USE_FOG
  float hazeRise = dot(viewMatrix[1].xyz, vFogView) / ${e.toFixed(1)};
  float hazeEye = exp(-max(cameraPosition.y, 0.0) / ${e.toFixed(1)});
  float hazeMean = abs(hazeRise) < 0.01 ? hazeEye : hazeEye * (1.0 - exp(-hazeRise)) / hazeRise;
  gl_FragColor.rgb = mix(hazeColor((vec4(vFogView, 0.0) * viewMatrix).xz), gl_FragColor.rgb, exp(-fogDensity * length(vFogView) * hazeMean));
#endif`;function er(e,t=un){oa.fog_fragment=dn(t);let n=document.createElement(`canvas`);n.width=64,n.height=1;let r=n.getContext(`2d`),{width:i,height:a}=e;r.imageSmoothingQuality=`high`,r.drawImage(e,0,a*.482,i,a*.014,0,0,64,1);let{data:o}=r.getImageData(0,0,64,1),s=Array.from({length:7},(e,t)=>{let n=[0,0,0];for(let e=0;e<64;e++){let r=((e+.5)/64-.5)*2*Math.PI,i=Math.ceil(t/2),a=(t===0?1:2*(t%2?Math.cos(i*r):Math.sin(i*r)))/64/255;for(let t=0;t<3;t++)n[t]+=o[e*4+t]*a}return B(n)});oa.fog_pars_fragment=`
#ifdef USE_FOG
  uniform float fogDensity;
  varying vec3 vFogView;
  vec3 hazeColor(vec2 to) {
    vec2 a = normalize(to), b = vec2(a.x * a.x - a.y * a.y, 2.0 * a.x * a.y), c = vec2(b.x * a.x - b.y * a.y, b.x * a.y + b.y * a.x);
    return ${s[0]} + ${s[1]} * a.x + ${s[2]} * a.y + ${s[3]} * b.x + ${s[4]} * b.y + ${s[5]} * c.x + ${s[6]} * c.y;
  }
#endif`}var tr=({columns:e,rows:t,spacing:n})=>({width:(e-1)*n,depth:(t-1)*n}),nr=`
uniform sampler2D tSatellite, tRelief, tCoast;
uniform vec2 uGrid, uExtent;
vec4 reliefAt(vec3 p) {
  vec2 uv = p.xz / uExtent;
  return texture2D(tRelief, 0.5 + uv * (1.0 - 1.0 / uGrid));
}
float luma(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
vec2 mapUv(vec3 p) { return p.xz / uExtent + 0.5; }
`,rr=`
const vec2 RUN = vec2(0.30, -0.954); // the way the waves travel, towards the coast
vec3 gSwell; // waves counted seaward, distance behind the last crest from 0 to 1, size of this wave
float swellSet(float wave) { return 0.62 + 0.38 * sin(wave * 0.93) * sin(wave * 0.31 + 1.0); }
void swell(vec2 p, float shallow) {
  float bend = (texture2D(tCoast, p / 2300.0).r - 0.5) * 0.9 - 0.4 * shallow; // slower over the reef
  float count = uTime / 11.0 - dot(p, RUN) / 118.0 - bend;
  gSwell = vec3(floor(count), fract(count), swellSet(floor(count + 0.5)));
}`,K=512,ir=950,ar=6e3,or=3,sr=1.15,cr=3.3;function lr(e){let t=e.flatMap(e=>e.length===4?[e[0],e[1],e[2],e[0],e[2],e[3]]:e).flat(),n=new T;return n.setAttribute(`position`,new P(t,3)),n.setAttribute(`uv`,new P(new Float32Array(t.length/3*2),2)),n.computeVertexNormals(),n}function ur(e){let t=e?[[.5,.5,0],[.5,.5,.045],[.405,.35,.3],[.2,0,1]]:[[.5,.5,0],[.2,0,1]],n=[];for(let e=0;e<t.length-1;e++){let[r,i,a]=t[e],[o,s,c]=t[e+1];n.push([[-r,a,i],[r,a,i],[o,c,s],[-o,c,s]],[[r,a,-i],[-r,a,-i],[-o,c,-s],[o,c,-s]],[[r,a,i],[r,a,-i],[o,c,-s],[o,c,s]],[[-r,a,-i],[-r,a,i],[-o,c,s],[-o,c,-s]])}return e&&n.push([[-.5,0,-.5],[.5,0,-.5],[.5,0,.5],[-.5,0,.5]]),lr(n)}var q=(e,t,n,r,i,a)=>new S(e,t,n).translate(r,i+t/2,a).toNonIndexed();function J(e,t){let n=new N(t),r=e.getAttribute(`position`).count;return e.setAttribute(`color`,new P(Array.from({length:r},()=>[n.r,n.g,n.b]).flat(),3)),e}var dr=`#include <color_fragment>
  vec3 n = normalize((vec4(vNormal, 0.0) * viewMatrix).xyz); // back to world directions
  float away = distance(cameraPosition, vPlace);
  float near = smoothstep(1100.0, 500.0, away);
  float close = smoothstep(220.0, 60.0, away);
  if (abs(n.y) < 0.5) {
    bool gable = abs(vFace.x) > 0.5;
    float wide = gable ? vSize.z : vSize.x;
    float u = gable ? vLocal.z : vLocal.x;
    float y = vLocal.y - ${or.toFixed(1)};
    float villa = step(0.5, vWallKind);
    // Whole bays between the corners, so that no window is ever cut in half.
    float bays = max(1.0, floor((wide - 0.9) / mix(3.0, 3.9, villa)));
    float bay = (wide - 0.9) / bays;
    float place = (u + wide * 0.5 - 0.45) / bay;
    float column = floor(place);
    float x = (fract(place) - 0.5) * bay;
    float floorAt = floor(y / ${cr.toFixed(1)});
    float h = y - floorAt * ${cr.toFixed(1)};
    float inside = step(0.0, place) * step(place, bays);
    float dice = fract(sin(dot(vec3(column, floorAt, vChance * 57.0), vec3(12.99, 78.23, 37.7))) * 43758.5);

    // Plaster with rain stains, darker at the foot.
    float stain = texture2D(tRoof, vec2(u / 9.0 + vChance, y / 31.0)).g;
    diffuseColor.rgb *= mix(1.0, 0.76 + stain * 0.8, near) * mix(0.66, 1.0, smoothstep(0.0, 1.3, y));
    // Village houses frame the corners in red brick with grey stone bands.
    float edge = wide * 0.5 - abs(u);
    float brick = step(edge, 0.48) * (1.0 - villa) * step(vChance, 0.75);
    float joint = mix(1.0, step(0.14, fract(y / 0.085)) * step(0.06, fract(u / 0.24 + 0.5 * floor(y / 0.085))), close);
    diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.36, 0.125, 0.065) * mix(0.7, 1.0, joint) * (0.8 + stain * 0.6), brick * near);
    float band = brick * (1.0 - step(0.22, abs(h - 0.35))) + brick * (1.0 - step(0.16, abs(h - 2.85)));
    diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.27, 0.255, 0.23), band * near);
    // Stone plinth.
    diffuseColor.rgb = mix(vec3(0.21, 0.2, 0.18) * (0.75 + stain * 0.6), diffuseColor.rgb, smoothstep(0.52, 0.58, y));

    bool door = floorAt < 0.5 && !gable && (villa > 0.5 ? dice < 0.75 : abs(column - floor(bays * 0.5)) < 0.5);
    vec2 size = villa > 0.5 ? vec2(1.55, 1.25) : vec2(0.72, 0.68); // half width and height
    float middle = villa > 0.5 ? 1.55 : 1.75;
    if (door) { size = vec2(villa > 0.5 ? 1.6 : 0.82, 1.12); middle = 1.68; }
    vec2 q = abs(vec2(x, h - middle));
    vec2 rim = size + (villa > 0.5 ? 0.07 : 0.17);
    float framed = step(q.x, rim.x) * step(q.y, rim.y) * inside * step(0.3, y);
    float opening = step(q.x, size.x) * step(q.y, size.y) * inside * step(0.3, y);
    vec3 teak = mix(vec3(0.10, 0.045, 0.02), vec3(0.17, 0.08, 0.035), vChance);
    vec3 surround = villa > 0.5 ? vec3(0.03) : teak;
    // Overhangs and deep frames shade the top of every opening.
    float recess = smoothstep(size.y, size.y - 0.45, h - middle);
    vec3 glass = mix(vec3(0.02, 0.035, 0.045), vec3(0.085, 0.12, 0.14), smoothstep(-size.y, size.y, h - middle) * recess);
    glass = mix(glass, vec3(0.34, 0.31, 0.26), step(0.62, dice) * step(0.25, abs(x) / size.x) * 0.55); // curtains
    float bars = villa > 0.5
      ? step(0.035, abs(fract(x / 1.05 + 0.5) - 0.5) * 1.05)
      : step(0.05, abs(x)) * step(0.03, abs(h - middle - 0.28));
    vec3 pane = mix(surround, glass, mix(1.0, bars, smoothstep(320.0, 120.0, away)));
    if (door && villa < 0.5) {
      // Carved double door with gilded panels under a stone lintel.
      float panel = step(0.12, abs(x)) * step(abs(x), 0.66) * step(0.14, abs(fract((h - 0.56) / 0.74) - 0.5) * -1.0 + 0.5);
      pane = mix(teak * 1.2, teak * 2.0 + vec3(0.05, 0.028, 0.0), panel * close) * step(0.02, abs(x));
    }
    diffuseColor.rgb = mix(diffuseColor.rgb, surround, framed * near);
    diffuseColor.rgb = mix(diffuseColor.rgb, pane, opening * near);
    // Shade under the eaves, or under the floor above.
    diffuseColor.rgb *= mix(0.55, 1.0, smoothstep(0.0, 1.1, vSize.y - vLocal.y));
    diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.42, 0.39, 0.34), step(h, 0.2) * step(0.5, floorAt) * near); // floor line
  }`,ei=e=>`#include <color_fragment>
  vec3 n = normalize((vec4(vNormal, 0.0) * viewMatrix).xyz);
  float flatness = abs(n.y);
  float away = distance(cameraPosition, vPlace);
  if (n.y < -0.5) diffuseColor.rgb = vec3(0.075, 0.042, 0.024) * mix(0.6, 1.0, step(0.12, fract(vLocal.x / 0.6))); // rafters
  else if (flatness < 0.1) diffuseColor.rgb = vec3(0.09, 0.05, 0.028); // fascia board
  else if (flatness < 0.985) {
    vec2 fall = normalize(n.xz);
    vec2 at = vec2(dot(vPlace.xz, vec2(-fall.y, fall.x)), -vPlace.y / sqrt(1.0 - flatness * flatness));
    float near = exp(-away / 520.0);
    ${e}
  }`;function ti(e,t,n,r,i,a,o=`balinese`){let s=V(5),c=Object.fromEntries([`village`,`villa`,`clay`,`thatch`,`metal`,`flat`,`porch`,`ornament`,`garden`,`gate`,`shrine`,`parapet`].map(e=>[e,[]])),l=new v(0,1,0),u=new Map;for(let e of t){let t=`${Math.floor(e.x/40)} ${Math.floor(e.z/40)}`;u.set(t,[...u.get(t)??[],e])}let d=(e,t,n)=>{let r=0;for(let i=-1;i<=1;i++)for(let a=-1;a<=1;a++)for(let o of u.get(`${Math.floor(e/40)+i} ${Math.floor(t/40)+a}`)??[])Math.hypot(o.x-e,o.z-t)<n+Math.max(o.length,o.depth)/2&&r++;return r>1},f=(t,n)=>e.height(t,n+90)<1||e.height(t,n+45)<1;for(let r of t){let{x:t,z:u}=r,{length:p,depth:m,angle:h}=r,g=Math.max(e.height(t,u),e.height(t+3,u),e.height(t-3,u),e.height(t,u+3),e.height(t,u-3));if(g<2||i(t,u))continue;m>p&&([p,m]=[m,p],h+=Math.PI/2),Math.cos(h)<0&&(h+=Math.PI);let _=new R().setFromAxisAngle(l,-h),y=new v(1,0,0).applyQuaternion(_),b=new v(0,0,1).applyQuaternion(_),x=(e,n,r,i,a,o,s=0,c=0)=>e.push({matrix:new A().compose(new v(t,r,u).addScaledVector(y,s).addScaledVector(b,c),_,new v(i,a,o)),color:n}),S=new N(1,1,1),C=p*m,[w,T]=n(t,u),E=w>T*1.12,D=s(),O=.85+s()*.3;if(o===`himachali`){let e=cr*(r.extra||(C<65?1:C>220?3:2)),t=new N([0xecd7a5,0xddd8c9,0xdbad94,0xb7d1c7][Math.floor(s()*4)]).multiplyScalar(O);if(x(c.villa,t,g-or,p,e+or,m),D<.48||E){let t=new N(E?0x9a493a:T>w?4421237:7897482);x(c.metal,t,g+e,p+1,Math.min(m*.24,3),m+1)}else x(c.flat,t,g+e,p,.25,m),x(c.parapet,t,g+e,p,.85,m);continue}if(o===`mediterranean`){let e=.4+cr*(r.extra||(C<70?1:C>300?3:2)),t=new N(D<.3?0xe4c794:0xf3e9d6).multiplyScalar(O);x(c.villa,t,g-or,p,e+or,m),E||D<.65?x(c.clay,new N(0xb55733).multiplyScalar(O),g+e-.1,p+1,Math.min(m*.21,3),m+1):(x(c.flat,t,g+e,p,.25,m),x(c.parapet,t,g+e,p,.65,m));continue}if(g<16&&f(t,u)){x(c.village,new N(.5,.45,.37).multiplyScalar(O),g-or,p,5.5,m);let e=E||D<.2?c.clay:D<.38?c.thatch:c.metal,t=e===c.clay?0xa85a3a:e===c.thatch?9273457:[0xb9b5ab,9933450,0xcfcbc0,9071189][Math.floor(s()*4)];x(e,new N(t).multiplyScalar(O),g+2.45,p+1.4,Math.min(m*.24,1.7),m+1.6);continue}let k=C>420,j=k?D<.6:!E&&D<(e.height(t,u+500)<2?.55:.2),M=r.extra||(k?2+Math.floor(s()*2):s()<.4?2:1),ee=.55+M*cr,te=s(),P=j?new N(.72,.7,.65):te<.55?new N(.68,.63,.53):te<.75?new N(.6,.46,.27):te<.88?new N(.52,.52,.48):new N(.5,.29,.18);if(x(j?c.villa:c.village,P.multiplyScalar(O),g-or,p,ee+or,m),k&&D>.35||j&&D<.1)x(c.flat,new N(.42,.4,.37).multiplyScalar(O),g+ee,p,.25,m),x(c.parapet,P.clone(),g+ee,p,.9,m);else{let e=Math.min(m*(j?.42:.38),5.5),t=j&&s()<.55,n=new N(t?7299925:j?5591115:[0xa4573a,9719866,0xad6242,8211002,8806476][Math.floor(s()*5)]),r=t?1.5:sr;if(x(t?c.thatch:c.clay,n.multiplyScalar(O),g+ee-.12,p+r*2,e,m+r*2),!t&&!j){let t=(p+r*2)*.2;for(let n of[-t,t])x(c.ornament,new N(8799535).multiplyScalar(O),g+ee+e-.3,1,1,1,n)}M===1&&!k&&p>5&&x(c.porch,S,g,p,1,1,0,m/2)}if(j||k||p>26)continue;let[ne,F]=[p+9,m+10],re=[[-ne,-F],[ne,-F],[-ne,F],[ne,F]].map(([e,n])=>new v(t,0,u).addScaledVector(y,e/2).addScaledVector(b,n/2)),ie=re.map(t=>e.height(t.x,t.z));Math.max(...ie)-Math.min(...ie,g)>1.6||d(t,u,Math.max(ne,F)/2)||re.some(e=>a(e.x,e.z))||a(t+b.x*F/2,u+b.z*F/2)||(x(c.garden,new N(O,O,O),g,ne,1,F),x(c.gate,S,g,1,1,1,0,F/2),x(c.shrine,S,g,1,1,1,ne/2-3.2,-F/2+1.6))}let p={roughness:.9,envMapIntensity:.6},m=e=>{let t=new L(p);return U(t,{tRoof:{value:r.roof}},`uniform sampler2D tRoof; const float vWallKind = ${e.toFixed(1)};`,{color_fragment:dr}),t},h=(e,t,n)=>{let r=new L({roughness:t,envMapIntensity:.6});return U(r,{tCover:{value:e}},`uniform sampler2D tCover;`,{color_fragment:ei(n)}),r},g=h(r.roof,.85,`
    vec3 tile = texture2D(tCover, at / 2.6).rgb / ${B(ct.average.roof)};
    float moss = texture2D(tCover, at / 17.0 + vChance).g / ${ct.average.roof[1].toFixed(4)};
    diffuseColor.rgb *= mix(vec3(1.0), mix(vec3(dot(tile, vec3(0.33))), tile, 0.25), near);
    diffuseColor.rgb *= mix(1.0, 0.72 + 0.3 * moss, 0.7);
    // Raised caps along hips and ridge.
    float rim = abs(abs(vLocal.x) - abs(vLocal.z) - (vSize.x - vSize.z) * 0.5);
    diffuseColor.rgb *= mix(1.0, 1.25, step(rim, 0.16) * near);`),_=h(r.thatch,1,`
    vec3 straw = texture2D(tCover, at / 3.2).rgb / ${B(ct.average.thatch)};
    diffuseColor.rgb *= mix(1.0, 0.35 + 0.65 * dot(straw, vec3(0.33)), near);
    diffuseColor.rgb *= 0.85 + 0.25 * sin(at.y * 9.0) * near * 0.4 + 0.1;`),y=h(r.roof,.6,`
    float sheet = fract(sin(dot(floor(at / vec2(1.6, 3.4)), vec2(12.99, 78.23)) + vChance) * 43758.5);
    diffuseColor.rgb *= mix(0.72, 1.12, sheet);
    diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.26, 0.13, 0.07), smoothstep(0.75, 1.0, sheet) * 0.5);
    diffuseColor.rgb *= mix(1.0, 0.82 + 0.18 * sin(at.x * 42.0), smoothstep(160.0, 50.0, away));`),b=new L(p);U(b,{},``,{});let x=new L({...p,vertexColors:!0});U(x,{},``,{});let C=new S(1,1,1).translate(0,.5,0),w=z([q(1,1,.02,0,0,.49),q(1,1,.02,0,0,-.49),q(.02,1,1,.49,0,0),q(.02,1,1,-.49,0,0)]),T=[0,ar],E=[0,ir],D=[ir,ar];return[...W(C,m(0),c.village,K,T,!0),...W(C,m(1),c.villa,K,T,!0),...[[g,c.clay],[_,c.thatch]].flatMap(([e,t])=>[...W(ur(o===`balinese`),e,t,K,E,!0),...W(ur(!1),e,t,K,D,!1)]),...W(lr([[[-.5,0,.5],[.5,0,.5],[.5,1,0],[-.5,1,0]],[[.5,0,-.5],[-.5,0,-.5],[-.5,1,0],[.5,1,0]],[[.5,0,.5],[.5,0,-.5],[.5,1,0]],[[-.5,0,-.5],[-.5,0,.5],[-.5,1,0]]]),y,c.metal,K,T,!0),...W(C,b,c.flat,K,T,!0),...W(w,b,c.parapet,K,[0,2500],!0),...W(function(){let e=[];for(let t of[-1,1])for(let[n,r,i]of[[.17,0,0],[.13,.2,.09],[.09,.37,.2],[.05,.5,.33]])e.push(new I(n*.75,n,.26,7).translate(t*i,r+.1,0).toNonIndexed());return z(e)}(),b,c.ornament,K,E,!0),...W(function(){let e=[J(q(.98,.55,2.2,0,-.05,1.05),9275260),J(q(.24,.28,.6,0,-.05,2.4),9275260)];for(let t of[-.46,-.155,.155,.46])e.push(J(q(.032,.4,.34,t,.5,1.9),8222573)),e.push(J(q(.016,2.3,.17,t,.9,1.9),5977632)),e.push(J(q(.05,.12,.24,t,3.02,1.9),5977632));return e.push(J(q(.96,.18,.16,0,3.12,1.9),5977632)),z(e)}(),x,c.porch,K,E,!0),...W(function(){let e=.014,t=[],n=(n,r,i,a)=>{t.push(J(q(n,3.1,r,i,-1.4,a),0xb9ab95),J(q(n+e*.8,.16,r+e*.8,i,1.7,a),9063216))};return n(1,e,0,-.5),n(e,1,-.5,0),n(e,1,.5,0),n(.43,e,-.285,.5),n(.43,e,.285,.5),z(t)}(),x,c.garden,K,[0,1600],!0),...W(function(){let e=[];for(let t of[-1,1])e.push(J(q(.85,2.9,.8,t*.98,-.4,0),0x9c5a3c)),e.push(J(q(1.02,.22,.96,t*.98,.5,0),9407104),J(q(1.02,.22,.96,t*.98,2.1,0),9407104));return e.push(J(q(2.9,.4,.95,0,2.5,0),9407104)),e.push(J(ur(!0).scale(3.5,1.25,1.7).translate(0,2.9,0),9390638)),e.push(J(q(1.05,2.3,.1,0,.1,.1),4991511)),e.push(J(q(1.6,.25,1.5,0,-.1,.5),9275260)),z(e)}(),x,c.gate,K,E,!0),...W(function(){let e=[];for(let[t,n,r,i]of[[0,0,1.1,1.5],[1.7,.2,.85,1.15],[.1,1.8,.8,1.3]])e.push(J(q(r,i+.5,r,t,-.5,n),9407104),J(q(r*1.15,.14,r*1.15,t,i,n),0x9c5a3c)),e.push(J(q(r*.6,r*.65,r*.6,t,i+.14,n),0xa8702c)),e.push(J(ur(!0).scale(r*1.5,r*.85,r*1.5).translate(t,i+.1+r*.65,n),2498846)),r>1&&e.push(J(ur(!0).scale(r,r*.7,r).translate(t,i+.1+r*1.25,n),2498846));return e.push(J(q(.05,2.1,.05,-1,0,1),5977632),J(q(.75,.06,.75,-1,2.1,1),0xf0c22e)),z(e)}(),x,c.shrine,K,E,!0)]}var ni=46,ri=-.138,ii=6453101,ai=4873044,Y=8558218,oi=0xd9a13a,si=e=>new v(...e);function ci(e,t){let n=e.index?e.toNonIndexed():e,r=n.getAttribute(`position`).count,{r:i,g:a,b:o}=new N(t);return n.setAttribute(`color`,new P(Array.from({length:r*3},(e,t)=>[i,a,o][t%3]),3)),n.deleteAttribute(`uv`),n}function li(e,t=0,n=0){let r=[],i=[],a=new O(e.map(([e,,,t])=>new v(0,e,t))),o=new O(e.map(([,e,t])=>new v(e,t,0))),s=e.length*3;for(let e=0;e<=s;e++){let c=a.getPoint(e/s),l=o.getPoint(e/s);for(let a=0;a<28;a++){let o=a/28*Math.PI*2,u=1+n*Math.cos(o*14);if(r.push(t+Math.cos(o)*l.x*u,c.y,c.z+Math.sin(o)*l.y*u),e===s)continue;let d=(a+1)%28,[f,p,m,h]=[e*28+a,e*28+d,(e+1)*28+a,(e+1)*28+d];i.push(f,m,p,p,m,h)}}let c=new T;return c.setAttribute(`position`,new P(r,3)),c.setIndex(i),c.computeVertexNormals(),c}var X=([e,t,n],r,i=r,a=r)=>new p(1,18,12).scale(r,i,a).translate(e,t,n);function Z(e,t,n=!1){let r=new O(e.map(si),n),i=e.length*5,a=new et(r,i,1,9,n),o=a.getAttribute(`position`);for(let e=0;e<=i;e++){let n=e/i,a=r.getPointAt(n),s=n*(t.length-1),c=Math.min(Math.floor(s),t.length-2),l=t[c]+(t[c+1]-t[c])*(s-c);for(let t=0;t<=9;t++){let n=e*10+t;o.setXYZ(n,a.x+(o.getX(n)-a.x)*l,a.y+(o.getY(n)-a.y)*l,a.z+(o.getZ(n)-a.z)*l)}}return a.computeVertexNormals(),a}function ui(e,t,n,r,i,a=.35){let o=new oe(si(e),si(e).lerp(si(t),.55).add(si(r)),si(t)),s=si(i).normalize(),c=[],l=[];for(let e=0;e<=7;e++){let t=e/7,r=o.getPoint(t),i=o.getTangent(t),u=new v().crossVectors(i,s).normalize(),d=new v().crossVectors(u,i).normalize(),f=n/2*Math.min(1,.55+t)*Math.sqrt(Math.max(0,1-Math.max(0,(t-1+a)/a)**2));for(let[e,t]of[[-1,0],[-.45,.55],[0,.95],[.45,.55],[1,0]]){let i=r.clone().addScaledVector(u,e*f).addScaledVector(d,t*n*.16);c.push(i.x,i.y,i.z)}if(e!==7)for(let t=0;t<4;t++){let n=e*5+t;l.push(n,n+5,n+1,n+1,n+5,n+6)}}let u=new T;return u.setAttribute(`position`,new P(c,3)),u.setIndex(l),u.computeVertexNormals(),u}var di={west:-19200,north:-21120,east:19200,south:3072,step:96},Q={west:-81408,north:-88704,east:64512,south:3072,step:384},ea={west:-30720,north:-23040,east:16896,south:23040,step:96},ta={west:-32256,north:-43008,east:24576,south:33792,step:96},na=({west:e,north:t,east:n,south:r})=>`(p - vec2(${e.toFixed(1)}, ${t.toFixed(1)})) / vec2(${(n-e).toFixed(1)}, ${(r-t).toFixed(1)})`,ra=`
uniform sampler2D tSouth, tIsland;
uniform vec2 uShift; // from the middle of this site to the middle of the Timbis map
vec3 orbit(vec2 p) {
  p += uShift;
  vec2 near = ${na(di)}, wide = ${na(Q)};
  vec2 rim = min(near, 1.0 - near);
  float close = smoothstep(0.0, 0.03, min(rim.x, near.y));
  vec3 c = texture2D(tIsland, wide).rgb;
  return near.y > 1.0 ? c : mix(c, texture2D(tSouth, near).rgb, close);
}`;async function ia(e,t=0){let n=async t=>{let n=await fetch(`/${e}/${t}.dem`);if(!n.ok)throw Error(`${t}: ${n.status}`);let r=new DataView(await n.arrayBuffer());return Float32Array.from({length:r.byteLength/2},(t,n)=>(e===`bir`?r.getUint16(n*2,!0):r.getInt16(n*2,!0))/8)};if(e!==`bali`){let r=e===`bir`?ta:ea,[i,a]=await Promise.all([n(`region`),H(`region`,!0,!1,e)]);return{site:e,offset:t,area:r,near:i,maps:{tRegion:{value:a}},orbit:`uniform sampler2D tRegion; vec3 orbit(vec2 p) { return texture2D(tRegion, ${na(r)}).rgb; }`}}let[r,i,a,o]=await Promise.all([n(`south`),n(`island`),H(`south`,!0,!1),H(`island`,!0,!1)]);return{site:e,offset:t,area:di,near:r,island:i,orbit:ra,maps:{tSouth:{value:a},tIsland:{value:o},uShift:{value:new m(0,t)}}}}function aa(e,{site:t,area:n,near:r,island:i,maps:a,orbit:o,offset:s},c){let l=[],u=[],d=[],f=e=>[(e.east-e.west)/e.step+1,(e.south-e.north)/e.step+1],[p]=f(Q),m=(e,t,n)=>{let r=(t-Q.west)/Q.step,i=(n-Q.north)/Q.step,[a,o]=[Math.floor(r),Math.floor(i)],s=(t,n)=>e[n*p+t],c=r>a?s(a,o)*(1-r+a)+s(a+1,o)*(r-a):s(a,o);return i>o?c*(1-i+o)+s(a,o+1)*(i-o):c},h=s===0,g=(e.columns-1)*e.spacing/2,_=(e.rows-1)*e.spacing/2,y=(e,t,n)=>{let[r,i]=f(e),a=l.length/3,o=(e,n)=>t[Math.min(Math.max(n,0),i-1)*r+Math.min(Math.max(e,0),r-1)];for(let t=0;t<i;t++)for(let s=0;s<r;s++){let[c,f]=[e.west+s*e.step,e.north+t*e.step];l.push(c,o(s,t),f);let p=new v(o(s-1,t)-o(s+1,t),2*e.step,o(s,t-1)-o(s,t+1)).normalize();if(u.push(p.x,p.y,p.z),s===r-1||t===i-1||c>=n.west&&c<n.east&&f>=n.north&&f<n.south||Math.max(o(s,t),o(s+1,t),o(s,t+1),o(s+1,t+1))<=0)continue;let m=a+t*r+s;d.push(m,m+r,m+1,m+1,m+r,m+r+1)}return a},[b,x]=f(n);for(let t=0;t<x;t++)for(let a=0;a<b;a++){let[o,s]=[n.west+a*n.step,n.north+t*n.step];i&&(a===0||t===0||a===b-1)?r[t*b+a]=m(i,o,s):h&&Math.abs(o)<=g&&Math.abs(s)<=_&&(r[t*b+a]=e.height(o,s))}y(n,r,h?{west:-g,east:g,north:-_,south:_}:{west:0,east:0,north:0,south:0}),i&&y(Q,i,n);let S=new T;S.setAttribute(`position`,new P(l,3)),S.setAttribute(`normal`,new P(u,3)),S.setIndex(d);let C=new L({roughness:1,envMapIntensity:.55});U(C,{...a,tCoast:{value:c}},`${o}
uniform sampler2D tCoast;`,{map_fragment:`
      vec3 raw = orbit(vPlace.xz);
      vec3 seen = raw;
      float light = dot(seen, vec3(0.2126, 0.7152, 0.0722));
      float teal = smoothstep(0.42, 0.85, seen.b / max(seen.r, 0.004)) * (1.0 - smoothstep(0.16, 0.40, light));
      seen = mix(seen, light * vec3(0.92, 1.09, 0.42), teal * 0.8);
      seen = mix(vec3(light), seen, 0.82) * 1.6 + 0.004;
      light = dot(seen, vec3(0.2126, 0.7152, 0.0722));
      seen /= 1.0 + max(light - 0.12, 0.0) * 1.9;
      if (${t===`bir`}) {
        // Keep snowfields bright and cool above the tree line.
        float snow = smoothstep(0.18, 0.8, raw.b) * smoothstep(3100.0, 3900.0, vPlace.y);
        seen = mix(raw * 1.65 + 0.009, vec3(0.78, 0.84, 0.93), snow);
      }
      // Crowns and roofs that a satellite pixel is too large for.
      float away = distance(cameraPosition, vPlace);
      vec3 grain = texture2D(tCoast, vPlace.xz / 184.0).rgb;
      vec3 fine = texture2D(tCoast, vPlace.zx / 47.0).rgb;
      seen *= mix(1.0, 0.60 + 0.45 * grain.g + 0.35 * fine.g, exp(-away / 9000.0));
      diffuseColor.rgb = seen;`});let w=new M(S,C);return w.position.z=-s,w.frustumCulled=!1,w}var t=e=>new A().set(1,0,0,0,0,1,0,0,0,0,.5,e*.5,0,0,0,1),[sa,ca]=[t(-1),t(1)],la=2048,ua=4096,da={x:60,north:520,south:150},eo=[[-2450,1450],[-1900,1750],[-1200,1830],[-500,1980],[0,2330],[300,2430],[700,2390],[1300,2080],[1900,1850],[2450,1400]],to=[[[-1450,1790],[-1420,1640],[-1370,1480]],[[-1e3,1860],[-960,2010],[-930,2200]],[[-1700,1790],[-1720,1950],[-1660,2120],[-1380,2150],[-930,2200]],[[1250,2100],[1190,1950],[1130,1780]],[[1550,1980],[1610,2110],[1640,2300]],[[960,2260],[930,2400],[980,2560],[1300,2480],[1640,2300]]],no=[[[-1200,1830],[-1010,1330],[-1280,930],[-720,640],[-930,280],[-380,90],[-120,-260]],[[450,2425],[440,2320],[385,2262]]],ro=e=>new O(e.map(([e,t])=>new v(e,0,t)),!1,`centripetal`);function io(e){let t=V(e),n=Float32Array.from({length:4096},t);return(e,t)=>{let[r,i]=[Math.floor(e),Math.floor(t)],[a,o]=[e-r,t-i];[a,o]=[a*a*(3-2*a),o*o*(3-2*o)];let s=(e,t)=>n[(t&63)*64+(e&63)];return(s(r,i)*(1-a)+s(r+1,i)*a)*(1-o)+(s(r,i+1)*(1-a)+s(r+1,i+1)*a)*o}}function ao(e,t){let[n,r,i]=[9,9,0];for(let a=Math.floor(t)-1;a<=Math.floor(t)+1;a++)for(let o=Math.floor(e)-1;o<=Math.floor(e)+1;o++){let s=e=>Math.abs(Math.sin(o*127.1+a*311.7+e*74.7)*43758.5)%1,c=Math.hypot(o+.15+s(1)*.7-e,a+.15+s(2)*.7-t);c<n?[r,n,i]=[n,c,s(3)]:r=Math.min(r,c)}return[i,r-n]}function oo({heights:e,columns:t,rows:n,spacing:r}){let i=Float32Array.from(e,e=>e>=0?0:1e6),a=(e,t,n)=>i[e]=Math.min(i[e],i[t]+n);for(let e of[1,-1])for(let n=0;n<i.length;n++){let o=e===1?n:i.length-1-n,[s,c]=[n%t,Math.floor(n/t)];s&&a(o,o-e,r),c&&(a(o,o-e*t,r),s&&a(o,o-e*(t+1),r*Math.SQRT2),s+1<t&&a(o,o-e*(t-1),r*Math.SQRT2))}return i}function so(e,t){let n=new le(e);return n.colorSpace=t?nt:``,n.flipY=!1,n.anisotropy=8,n}function co(e,{heights:t,columns:n,rows:r,spacing:i}){let a=document.createElement(`canvas`);[a.width,a.height]=[n,r];let o=a.getContext(`2d`),s=o.createImageData(n,r);for(let e=n+1;e<t.length;e++){let r=t[e]<0?0:(t[e]-t[e-n-1])/i;s.data.set(r>0?[255,244,214,Math.min(90,r*110)]:[6,20,24,Math.min(170,-r*190)],e*4)}o.putImageData(s,0,0);let c=document.createElement(`canvas`);c.width=c.height=1024;let l=c.getContext(`2d`);return l.drawImage(e,0,0,1024,1024),l.drawImage(a,0,0,1024,1024),c}var lo={x:62,z:46,back:32},uo={x:31,z:34,back:28},es=(e,t,[n,r])=>Math.abs(e-n)<uo.x+.5&&Math.abs(t-r+uo.back)<uo.z+.5,ts=(e,t,[n,r],i)=>Math.hypot((e-n)/lo.x,(t-r+lo.back)/lo.z)<i;function ns(e){return()=>(e=Math.imul(e,1664525)+0x3c6ef35f>>>0)/2**32}var rs=10,is=6,as=760,os=rs*5.5;function ss(e,t,n,r,i=1){let a=[],o=[],s=[];for(let e=0;e<3;e++){let[t,n]=[Math.cos(e*Math.PI/3),Math.sin(e*Math.PI/3)],r=a.length/3;a.push(-t,0,-n,t,0,n,t,1,n,-t,1,-n),o.push(0,1,1,1,1,0,0,0),s.push(r,r+1,r+2,r,r+2,r+3)}let c=new T;c.setAttribute(`position`,new P(a,3)),c.setAttribute(`normal`,new P(a.map((e,t)=>+(t%3==1)),3)),c.setAttribute(`uv`,new P(o,2)),c.setIndex(s);let l={value:0},u={value:0},d=new L({map:function(){let e=ns(3),t=document.createElement(`canvas`);t.width=256,t.height=128;let n=t.getContext(`2d`);for(let t=0;t<90;t++){let t=14+e()*228,r=40+e()*84,i=(e()-.5)*46,a=Math.round(120+e()*110),o=n.createLinearGradient(0,128,0,128-r);o.addColorStop(0,`rgb(${a*.45}, ${a*.45}, ${a*.4})`),o.addColorStop(1,`rgb(${a}, ${a}, ${a*.8})`),n.fillStyle=o,n.beginPath(),n.moveTo(t-2.6,128),n.quadraticCurveTo(t-1+i*.2,128-r*.6,t+i,128-r),n.quadraticCurveTo(t+2+i*.2,128-r*.6,t+2.6,128),n.fill()}let r=new le(t);return r.colorSpace=nt,r.flipY=!1,r.anisotropy=4,r}(),alphaTest:.35,side:2,roughness:.9,envMapIntensity:.6});d.onBeforeCompile=e=>{e.uniforms.uTime=l,e.uniforms.uBreeze=u,Object.assign(e.uniforms,it),e.vertexShader=`uniform float uTime, uBreeze;
varying vec3 vPlace;
${e.vertexShader.replace(`#include <begin_vertex>`,`
      #include <begin_vertex>
      vec3 root = (modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
      vPlace = root;
      // Shrink with distance instead of popping, and lean with the gusts.
      transformed *= smoothstep(${os.toFixed(1)}, ${(os*.55).toFixed(1)}, distance(root.xz, cameraPosition.xz));
      float gust = sin(uTime * 3.1 + root.x * 0.35 + root.z * 0.6) * 0.5 + 0.7;
      transformed.xz += vec2(0.25, -1.0) * transformed.y * gust * uBreeze * 0.07;`)}`,e.fragmentShader=`varying vec3 vPlace;
${lt}
${e.fragmentShader.replace(`#include <normal_fragment_begin>`,`vec3 normal = normalize(vNormal); vec3 nonPerturbedNormal = normal;`).replace(`#include <lights_fragment_end>`,at)}`};let f=new rl,p=Array.from({length:169},()=>{let e=new D(c,d,as);return e.setColorAt(0,new N),e.frustumCulled=!0,e.receiveShadow=!0,e.visible=!1,f.add(e),{mesh:e,i:NaN,j:NaN}}),m=new A,h=new R,g=new v(0,1,0),_=new v,y=new v,b=new N,x=new N(.2,.145,.066),S=new N(.1,.15,.042),C=(a,o,s)=>{a.i=o,a.j=s;let c=ns(o*73856093^s*19349663),l=0;for(let u=0;u<as;u++){let u=(o+c())*rs,d=(s+c())*rs,[f,p,v,C]=[c(),c(),c(),c()],w=e.height(u,d);if(es(u,d,n)||r(u,d)||w<5||Math.abs(e.height(u,d+1.5)-w)>1.6||Math.abs(e.height(u+1.5,d)-w)>1.6)continue;let T=ts(u,d,n,.95),E=C<.75*i*Math.max(0,1-Math.hypot(u-n[0],d-n[1])/900),D=T&&e.height(u,d+9)<w-5,[O,k,A]=t(u,d),j=O>120;if(T?!D&&f>.13:f>(j?.06:.6))continue;let M=T&&!D?.04+v*.09:.2+v*v*.55,ee=T?.15+p*.1:.24+v*.3;m.compose(_.set(u,w-.03,d),h.setFromAxisAngle(g,p*6.28),y.set(ee,M,ee)),a.mesh.setMatrixAt(l,m),T||E?b.copy(x):b.setRGB(O/255,k/255,A/255,nt).multiplyScalar(j?.5:1.5).lerp(S,.4),a.mesh.setColorAt(l,b.multiplyScalar(3.4+C*1.6)),l++}a.mesh.count=l,a.mesh.visible=l>0,a.mesh.instanceMatrix.needsUpdate=!0,a.mesh.instanceColor.needsUpdate=!0,l&&a.mesh.computeBoundingSphere()};return{group:f,update(t,n,r){if(l.value=n,u.value=r,f.visible=t.y-e.height(t.x,t.z)<os,!f.visible)return;let i=Math.floor(t.x/rs),a=Math.floor(t.z/rs),o=5,s=[];for(let e=a-is;e<=a+is;e++)for(let t=i-is;t<=i+is;t++){let n=p[(e%13+13)%13*13+(t%13+13)%13];(n.i!==t||n.j!==e)&&s.push({tile:n,i:t,j:e,away:Math.hypot(t-i,e-a)})}s.sort((e,t)=>e.away-t.away);for(let{tile:e,i:t,j:n}of s)o--<=0?e.mesh.visible=!1:C(e,t,n)}}}function cs(e,[t,n]){let r=new rl,i=(e,t=.9,n=0)=>new L({color:e,roughness:t,side:n,envMapIntensity:.6}),a=i(7033144),o=(e,t,n,r,i,a)=>{let o=new M(t,n);return o.position.set(r,i,a),o.castShadow=o.receiveShadow=!0,e.add(o),o},s=(i,a,o=0)=>{let s=new rl;return s.position.set(t+i,e.height(t+i,n+a),n+a),s.rotation.y=o,r.add(s),s},c=(r,i,a,o,s)=>{let c=r.getAttribute(`position`),[l,u]=[Math.cos(o),Math.sin(o)],d=e.height(t+i,n+a);for(let r=0;r<c.count;r++){let[o,f]=[c.getX(r),c.getZ(r)];c.setY(r,e.height(t+i+l*o+u*f,n+a-u*o+l*f)-d+s(o,f))}return r.computeVertexNormals(),r},u=ns(61),d=i(9202497),f=i(3877406),m=i(9071172,1,2),g=s(-41,-5,.12);for(let e of[-5,-2.5,0,2.5,5])for(let[t,n]of[[-1.9,2.5],[1.9,2.9]]){let r=o(g,new I(.06,.08,n+.8,7),d,e,n/2-.2,t);r.rotation.z=(u()-.5)*.12}let _=o(g,new S(11.6,.22,5.4,24,1,10),m,0,2.82,0);_.rotation.x=-.1;let v=_.geometry.getAttribute(`position`);for(let e=0;e<v.count;e++)v.setY(e,v.getY(e)+(u()-.5)*.16+Math.sin(v.getX(e)*1.1)*.08);_.geometry.computeVertexNormals();let y=[];for(let e=0;e<900;e++){let e=u()<.7,[t,n]=e?[(u()-.5)*11.8,(u()<.5?-1:1)*2.7]:[(u()<.5?-1:1)*5.8,(u()-.5)*5.4],r=2.85+n*.1,i=.025+u()*.03,a=.2+u()*.45,[o,s]=[(u()-.5)*.2+(e?0:Math.sign(t)*.2),e?Math.sign(n)*.2:(u()-.5)*.2];y.push(t-i,r,n-i,t+i,r,n+i,t+o,r-a,n+s)}let b=new T;b.setAttribute(`position`,new P(y,3)),b.computeVertexNormals(),o(g,b,m,0,0,0);for(let e=0;e<16;e++)o(g,new S(.42,1.5+u()*.35,.05),f,-5+e*.45,.7,-1.95);o(g,new S(8,.09,.6),d,-.5,.55,-1.2);for(let e of[-4,0,3])o(g,new S(.12,.55,.5),f,e-.3,.27,-1.2);let x=[3108800,0xf0b429,0xe8e4d8,0xe0732c,3842216,0xd8c08a,0xc63d2f,6000444].map(e=>i(e,.8));for(let e=0;e<58;e++){let t=s(-34.5-Math.sin(e*.05)*1.2,-9.5-e*.42,Math.PI/2);o(t,new S(.34,1.05+u()*.25,.04),x[Math.floor(u()*x.length)],0,.55,0).rotation.z=(u()-.5)*.05,e%7==0&&o(t,new I(.05,.06,1.6,6),d,.1,.6,.06)}let C=s(-33.6,-8);o(C,new I(.03,.04,6.2,8),i(0xd9d9d6,.4),0,3,0);for(let[e,t]of[[0xc8161d,5.72],[0xf4f4f2,5.24]]){let n=new j(1.45,.48,16,1).rotateY(Math.PI/2).translate(0,0,-.73),r=n.getAttribute(`position`);for(let e=0;e<r.count;e++)r.setX(e,Math.sin(r.getZ(e)*4.6)*.09*-r.getZ(e));n.computeVertexNormals(),o(C,n,i(e,.8,2),0,t,0)}let w=s(-19,8.5,.9),E=[];for(let e=0;e<2600;e++){let e=u()*Math.PI*2,t=u()*2.25+.05,n=.94+u()*.14,r=(e,t,n)=>[Math.sin(t)*Math.cos(e)*1.05*n,1+Math.sin(t)*Math.sin(e)*1.1*n,-Math.cos(t)*1.3*n],i=r(e,t,n),a=r(e+(u()-.3)*.7,Math.min(2.35,t+(u()-.5)*.35),n+(u()-.5)*.1);E.push(...i,i[0],i[1]+.035,i[2]+.02,...a)}let D=new T;D.setAttribute(`position`,new P(E,3)),D.computeVertexNormals(),o(w,D,i(8217160,1,2),0,0,0),o(w,new p(1,20,14,0,Math.PI*2,0,2.2).rotateX(-Math.PI/2).scale(.96,1,1.18),i(3812384,1,2),0,1,0);let O=[],k;for(let e=-50;e<=38;e+=4){let t=-78+Math.sin(e*.09)*3,n=s(e,t),r=o(n,new I(.035,.05,1.5,5),a,0,.6,0);r.rotation.z=Math.sin(e*7)*.12;let i=n.position.clone().setY(n.position.y+1.1);if(k)for(let e of[0,.4])O.push(k.x,k.y-e,k.z,i.x,i.y-e,i.z);k=i}let A=new T;A.setAttribute(`position`,new P(O,3)),r.add(new l(A,new rt({color:5591114})));for(let[e,t,n,r]of[[26,-20,-.25,8307274],[-14,-30,.3,3114697],[2,-68,.1,0xe8e6e0]]){let a=new j(10.5,2.4,60,10).rotateX(-Math.PI/2),l=a.getAttribute(`position`);for(let e=0;e<l.count;e++){let t=l.getX(e);l.setZ(e,l.getZ(e)*Math.sqrt(Math.max(.05,1-(t/5.4)**2))+(t/5.4)**2*1.1)}o(s(e,t,n),c(a,e,t,n,(e,t)=>.16+Math.sin(e*4.6)*.05+Math.sin(e*1.3+t*2.1)*.08),i(r,.55,2),0,0,0)}let ee=[2785220,0xd8e23a,2969468,0xe2b32c,8006696,4475474,6122058,0xc9ced4,2304046];for(let[e,[t,n]]of[[26,-16.5],[31,-23],[-8,-13],[-6.5,-14.2],[-9.5,-15],[-11,-26.5],[-37,-4],[-40,-6.2],[6,-65]].entries()){let r=s(t,n,e*1.7),a=i(e%3?3356735:9076582),c=i(ee[e]),l=i(0xa9744f,.7);for(let e of[-.1,.1])o(r,new h(.075,.66,4,8),a,e,.42,0),o(r,new S(.1,.08,.27),i(2762274),e,.04,-.05);o(r,new h(.17,.38,4,12).scale(1.1,1,.72),c,0,1.15,0);for(let t of[-.25,.25])o(r,new h(.05,.26,4,8).rotateZ(t*.5),c,t,1.24,0),o(r,new h(.04,.24,4,8).rotateX(-.5-e%2*.7),l,t*1.1,.98,-.08);o(r,new p(.115,14,12),l,0,1.62,0),e%2?(o(r,new I(.21,.23,.025,14),i(0xd3c7a8),0,1.68,0),o(r,new I(.1,.125,.12,12),i(0xd3c7a8),0,1.74,0)):(o(r,new p(.135,14,8,0,6.3,0,1.6),i([1777446,0xf2f2f0,0xc23b2a][e%3],.3),0,1.64,0),o(r,new h(.2,.36,4,10).scale(1.05,1,.75),i(2106668),0,.98,.24))}return r}function ls(e,[t,n],r=0){let i=ns(23),a=new te(1.35,.55,8,1,!0).translate(0,2.3,0),o=new I(.03,.03,2.4,5).translate(0,1.2,0),s=new S(.6,.28,1.8).translate(.95,.16,.3),c=[0xf4f2ec,0xf0c22e,2581432,0xf4f2ec,2068340,0xd2352c,2581432,0xf4f2ec,0xe46f9a],l=[];for(let a=t-420;a<t+330;a+=3.6){let o=n+500;for(;o>n-400&&e.height(a,o)<.8;)o-=4;let s=new N(c[Math.floor((a-t+420)/31)%c.length]);for(let c of[16,21]){let[u,d]=[a+(i()-.5)*.8,o-c+(i()-.5)*.9],f=e.height(u,d);Math.hypot(u-t,d-n)<r||i()<.1||f<1.2||f>7||Math.abs(e.height(u,d-8)-f)>3||l.push({x:u,y:f,z:d,color:s})}}let u=new rl;for(let[e,t,n]of[[a,!0,new L({roughness:.8,side:2})],[o,!1,new L({color:0xd8d4c8})],[s,!1,new L({color:0xb58a5a})]]){let r=new D(e,n,Math.max(1,l.length));r.count=l.length,l.forEach(({x:e,y:n,z:i,color:a},o)=>{r.setMatrixAt(o,new A().makeRotationY(o*37%7*.05).setPosition(e,n,i)),t&&r.setColorAt(o,a)}),r.castShadow=r.receiveShadow=!0,l.length&&r.computeBoundingSphere(),u.add(r)}return u}var us=9.5,ds=[[2916280,0xf2f2f0],[8042056,2306111],[0xf0c22e,2306111],[0xd94f8a,3811925],[2139038,0xf4efe6],[0xe8661f,0xf2f2f0],[0xf2f0ea,0xd2352c],[2574248,0xf0c22e],[0xc8322b,0xf4efe6],[0xf28c28,2899536],[9425128,2574248],[0xf4d03f,0xe8501f],[7028640,0xf2f2f0],[0xf2f0ea,2916280]],ec=e=>t=>{let n=2600;for(;n>-500&&e.height(t,n)<45;)n-=8;return{z:n,top:e.height(t,n-60)}};function tc(e,t,{line:n=ec(e),middle:r=0,spread:i=1}={}){let[a,o,s]=[t[0]-3400,t[0]+1300,32],c=Array.from({length:Math.ceil((o-a)/s)+1},(e,t)=>n(a+t*s)),l=c.map((e,t)=>{let n=c.slice(Math.max(0,t-5),t+6);return{z:Math.max(...n.map(e=>e.z)),top:n.reduce((e,t)=>e+t.top,0)/n.length}}),u=e=>{let t=Math.min(Math.max((e-a)/s,0),l.length-1.001),n=Math.floor(t),[r,i]=[l[n],l[n+1]];return{z:r.z+(i.z-r.z)*(t-n),top:r.top+(i.top-r.top)*(t-n)}},d=new rl,f=ds.map(([e,n],a)=>{let o=ut(C,e,n);return d.add(o.group),{glider:o,middle:t[0]+r+i*[-350,-900,-1700,500,-2600,-600,250,-1200,-450,750,-150,-2100,-800,400][a],half:i*[420,520,600,450,560,330,400,480,620,380,520,540,360,470][a],out:45+a%5*21,high:55+a*37%95,phase:a*1.9}}),p=[[-13,-6,0xe8661f,0xf0c22e],[17,-8,2574280,0xc6e02a]].map(([n,r,i,a],o)=>{let s=ut(C,i,a),[c,l]=[t[0]+n,t[1]+r];return s.group.position.set(c,e.height(c,l)+.9,l),d.add(s.group),{glider:s,k:o}}),m=(e,t,n)=>{let r=t*us/(e.half*1.06)+e.phase,i=e.middle+Math.sin(r)*e.half,{z:a,top:o}=u(i);return n.set(i,o+e.high+Math.sin(t*.11+e.phase)*14,a+e.out+Math.cos(r)*26)},[h,g,_,y]=[new v,new v,new v,new on(0,0,0,`YXZ`)],b=(e,t,n)=>{let[r,i]=[t.x-e.x,t.z-e.z+n];return Math.atan2(r,-i)};return{group:d,update(e,t,n){for(let{glider:e,k:n}of p){let r=Math.sin(t*.7+n*2)*.6+Math.sin(t*1.9+n)*.25;e.attitude.setFromEuler(y.set(Math.sin(t*.5+n)*.03,Math.PI,r*.07)),e.pose({brakeLeft:.25+r*.2,brakeRight:.25-r*.2,shift:r*.3,standing:1,ears:0,time:t})}for(let r of f){m(r,t-1,h),m(r,t,g),m(r,t+1,_);let i=b(h,g,n),a=b(g,_,n),o=Math.atan2(Math.sin(a-i),Math.cos(a-i)),s=Math.max(-.5,Math.min(.5,o*1.1));r.glider.group.position.copy(g),r.glider.setNear(e.distanceTo(g)<200),r.glider.attitude.setFromEuler(y.set(0,-(i+a)/2,-s));let c=Math.min(1,Math.abs(s)*1.4);r.glider.pose({brakeLeft:s<0?c:.08,brakeRight:s>0?c:.08,shift:s*1.6,standing:0,ears:0,time:t})}}}}function nc([e,t],n){let r=new rl,i=ds.map(([i,a],o)=>{let s=ut(C,i,a);r.add(s.group);let c=o<5,l=65+o*7,u=c?e-250-o*180:n.x-280-o%4*210,d=c?t+(o%2?180:-120):n.z+250+o%3*143;return{glider:s,x:u,y:c?1690-o*55:65+(o-5)*85,z:d,radius:l,offset:o*2.4}});return{group:r,update(e,t,n){for(let{glider:r,x:a,y:o,z:s,radius:c,offset:l}of i){let i=l+t*us/c,u=r.group.position.set(a+c*Math.cos(i),o+8*Math.sin(i),s+c*Math.sin(i));if(r.group.visible=e.distanceTo(u)<3300,!r.group.visible)continue;r.setNear(e.distanceTo(u)<200);let d=Math.atan2(-9.5*Math.sin(i),-9.5*Math.cos(i)-n),f=Math.atan(us*us/(9.81*c));r.attitude.setFromEuler(new on(0,-d,-f,`YXZ`)),r.pose({brakeLeft:0,brakeRight:f,shift:f*1.6,standing:0,ears:0,time:t})}}}}var $=256,rc=512,ic=600,ac=3800,oc=14e3;function sc(e,t){let n=V(42),r=new u(.74,t),i=Array.from(r.getAttribute(`position`).array).map((e,t)=>t%3==1?e*.8+.55:e),a=i.length/3,o=[],s=[],c=[],l=new v;for(let e=0;e<a;e++){l.set(i[e*3],i[e*3+1]-.55,i[e*3+2]).normalize(),o.push(l.x,l.y,l.z),s.push(.02,.02);let t=.46+.24*l.y;c.push(t,t,t)}let d=Array.from({length:a},(e,t)=>t),f=new R,p=new v,m=new v(0,0,1);for(let t=0;t<e;t++){let r=1-(t+.5)/e*1.35,a=t*2.39996;p.set(Math.cos(a)*Math.sqrt(1-r*r),r,Math.sin(a)*Math.sqrt(1-r*r)),f.setFromUnitVectors(m,l.copy(p).add(new v(n()-.5,n()-.5,n()-.5)).normalize());let u=e<16?.82:.38+n()*.34,h=n()*6.28,g=.6+n()*.42,_=i.length/3;for(let[e,t]of[[-1,-1],[1,-1],[1,1],[-1,1]]){l.set((e*Math.cos(h)-t*Math.sin(h))*u,(e*Math.sin(h)+t*Math.cos(h))*u,0).applyQuaternion(f);let n=l.clone().addScaledVector(p,g);i.push(n.x,n.y*.8+.55,n.z),n.normalize(),o.push(n.x,n.y,n.z),s.push(e*.46+.5,t*.46+.5);let r=.77+.31*Math.max(-.6,n.y);c.push(r,r,r)}d.push(_,_+1,_+2,_,_+2,_+3)}let h=new T;return h.setAttribute(`position`,new P(i,3)),h.setAttribute(`normal`,new P(o,3)),h.setAttribute(`uv`,new P(s,2)),h.setAttribute(`color`,new P(c,3)),h.setIndex(d),h}function cc(e,t,n=!1){let r=new I(.05,.1,1.7,5,1,!0).translate(0,.8,0),i=r.getAttribute(`position`).count;r.setAttribute(`uv`,new P(new Float32Array(i*2).fill(.02),2)),r.setAttribute(`color`,new P(new Float32Array(i*3).fill(.5),3));let a=[r];if(n){for(let n=0;n<t;n++){let r=n/(t-1),i=1.1-.84*r,o=.55+(1.2-.5*r)/t;a.push(e.clone().scale(i,o,i).rotateY(n*2.4).translate(0,.55+1.42*r,0))}return z(a)}for(let[n,r,i,o]of[[0,1.35,0,.95],[.62,1.05,.25,.68],[-.5,1.15,-.4,.72]].slice(0,t))a.push(e.clone().scale(o,o,o).translate(n,r,i));return z(a)}function lc(){let e=V(8),t=document.createElement(`canvas`);t.width=t.height=512;let n=t.getContext(`2d`);n.scale(2,2),n.fillStyle=`#909090`,n.fillRect(0,0,14,14);for(let t=0;t<900;t++){let r=e()*6.28,i=Math.sqrt(e())*104*(.8+.2*Math.sin(r*5+1)),a=Math.round(92+t/900*88+e()*72);n.fillStyle=`rgb(${a}, ${a}, ${Math.round(a*.86)})`,n.save(),n.translate(128+Math.cos(r)*i,128+Math.sin(r)*i),n.rotate(e()*6.28),n.beginPath(),n.ellipse(0,0,6.5+e()*4.5,2.6+e()*1.6,0,0,6.3),n.fill(),n.restore()}let r=new le(t);return r.colorSpace=nt,r.flipY=!1,r.anisotropy=4,r}function uc(e){let t=V(8128),n=[],r=[],i=[],a=(e,t,a)=>{let o=n.length/3;for(let{l:i,r:o,v:s}of e)n.push(...i,...o),r.push(t,s,a,s);for(let t=0;t<e.length-1;t++){let e=o+t*2;i.push(e,e+1,e+2,e+1,e+3,e+2)}};for(let[e,t]of[[.16,0],[0,.16]])a([0,.5,1].map(n=>{let r=n*n*.9,i=1.3-n*.6;return{l:[r-e*i,n*9,-t*i],r:[r+e*i,n*9,t*i],v:n}}),.01,.09);let o=e?20:12;for(let n=0;n<o;n++){let r=n*2.4,i=1.25-n/o*1.76,s=.54+t()*.26,c=3.55+t()*1.15,l=t()-.5,[u,d]=[Math.cos(r),Math.sin(r)],f=e?6:3;a(Array.from({length:f+1},(e,t)=>{let n=t/f,r=n*c*Math.cos(i*.78),a=9+n*3.3*i-n*n*2.34,o=l*Math.sin(3.14*n);return{l:[.9+u*r-d*s,a+o,d*r+u*s],r:[.9+u*r+d*s,a-o,d*r-u*s],v:n}}),.12,1)}let s=new T;s.setAttribute(`position`,new P(n,3)),s.setAttribute(`uv`,new P(r,2));let c=[];for(let e=0;e<n.length;e+=3)c.push((n[e]-.9)*.17,1,n[e+2]*.17);return s.setAttribute(`normal`,new P(c,3)),s.setIndex(i),s}var dc=(e,t)=>`
  float tall = max(0.0, place.y - instanceMatrix[3].y);
  vec2 root = instanceMatrix[3].xz;
  // Gusts cross the hillside as waves, so neighbours move one after the other.
  float front = frontAt(root);
  float push = front * 1.3 + sin(uTime * 1.7 + root.x * 0.05 + root.y * 0.09) * 0.6 + sin(uTime * 3.9 + root.x * 0.31) * 0.4;
  float bent = tall * (${e.toFixed(3)} + uWind * ${(t/6).toFixed(4)} * (1.0 + push));
  place.z -= bent;
  place.x += tall * uWind * ${(t/14).toFixed(4)} * sin(uTime * 4.7 + root.y * 0.4);
  place.y -= bent * bent / max(tall, 0.5) * 0.5;`;function el(e,t){let n=[],r=[],i=new v(0,1,0);for(let{x:a,z:o,length:s,depth:c,angle:l}of t){let t=e.height(a,o);if(t<3)continue;let u=new R().setFromAxisAngle(i,-l),d=(e,n,r,i)=>e.push({matrix:new A().compose(new v(a,t-2,o),u,new v(s+n,2+r,c+n)),color:new N(i)});d(r,2.4,.45,0xb9ad98),d(n,0,.5,3123645)}let a=new S(1,1,1).translate(0,.5,0),o=new L({roughness:.9}),s=new L({roughness:.08});return U(o,{},``,{}),U(s,{},``,{}),[...W(a,o,r,rc,[0,3e3],!1),...W(a,s,n,rc,[0,3e3],!1)]}function tl(e,{width:t,depth:n},r,i){let a=e.image,o=document.createElement(`canvas`);o.width=r??a.width,o.height=Math.round(o.width*a.height/a.width);let s=o.getContext(`2d`,{willReadFrequently:!0});if(s.drawImage(a,0,0,o.width,o.height),i){s.translate(o.width/2,o.height/2),s.scale(o.width/t,o.height/n),s.globalCompositeOperation=`lighten`,s.fillStyle=`#0000ff`;for(let{x:e,z:t,angle:n,length:r,depth:a}of i)s.save(),s.translate(e,t),s.rotate(n),s.fillRect(-r/2-2,-a/2-2,r+4,a+4),s.restore()}let{data:c}=s.getImageData(0,0,o.width,o.height),l=e.wrapS===ne;return(e,r)=>{let i=l?e-Math.floor(e):e/t+.5,a=l?r-Math.floor(r):r/n+.5,s=Math.min(Math.max(Math.floor(i*o.width),0),o.width-1),u=(Math.min(Math.max(Math.floor(a*o.height),0),o.height-1)*o.width+s)*4;return[c[u],c[u+1],c[u+2]]}}function n(e,t,n,r,i,a,o){let s=async()=>{let[e,t,i,s]=await Promise.all([H(`ground`,!0,!1,a),H(`roads`,!1,!1,a),G(`buildings`,a),a===`oludeniz`?G(`pools`,a):[]]);return{field:n,satellite:e,roads:t,roadCopy:4096,buildings:i,pools:s,target:r,flight:o}},c=a===`bir`?{...i,fog:32e-5}:i;return al(e,t,s(),ia(a),c)}function r(e,t,n,r,i,a,o){return al(e,t,(async()=>{let[e,t,o,s]=await Promise.all([H(`ground`,!0,!1),H(`roads`,!1,!1),G(`buildings`),G(`pools`)]);return{field:n,satellite:e,roads:t,roadCopy:4096,buildings:o,pools:s,temple:r,statue:a,beach:i,growth:{from:2200,reach:2600,crowd:1.6,dry:1,groves:14,most:19e4,thickets:1,steep:1},traffic:{launch:n}}})(),ia(`bali`),o)}function il(e,t,n,r,i){let{satellite:a,map:o,roads:s,buildings:c,beach:l,inApproach:u}=function(e,t){let n=(e.columns-1)*e.spacing,r=t=>{let r=n/2;for(;r>0&&e.height(t,r)<.5;)r-=4;return r},i={x:t[0],z:r(t[0])},a=[[300,2430],[350,2680],[310,2900],[i.x,i.z-75]],o=document.createElement(`canvas`);o.width=o.height=ua;let s=o.getContext(`2d`);s.fillStyle=`#000`,s.fillRect(0,0,ua,ua),s.scale(ua/n,ua/n),s.translate(n/2,n/2),s.globalCompositeOperation=`lighter`,s.lineCap=s.lineJoin=`round`;let c=[{line:ro(eo),wide:6.5,paved:!0,houses:.34},...to.map(e=>({line:ro(e),wide:4.5,paved:!0,houses:.8})),{line:ro(a),wide:5,paved:!0,houses:.3},...no.map(e=>({line:ro(e),wide:3.6,paved:!1,houses:0}))];for(let{line:e,wide:t,paved:n}of c)for(let[r,i]of[[4,60],[0,195]]){s.strokeStyle=n?`rgb(${i}, 0, 0)`:`rgb(0, ${i}, 0)`,s.lineWidth=t+r,s.beginPath();for(let{x:t,z:n}of e.getSpacedPoints(Math.ceil(e.getLength()/12)))s.lineTo(t,n);s.stroke()}let l=(e,n,r=0)=>Math.abs(e-t[0])<da.x+r&&n>t[1]-da.north&&n<t[1]+da.south,u=V(4711),d=[],f=c.map(({line:e,wide:t})=>({points:e.getSpacedPoints(Math.ceil(e.getLength()/6)),wide:t})),p=(t,n,r,i,a)=>{((t,n,r)=>!l(t,n,25)&&e.height(t,n)>2.2&&d.every(e=>Math.hypot(e.x-t,e.z-n)>r+e.length/2)&&f.every(({points:e,wide:i})=>e.every(e=>Math.hypot(e.x-t,e.z-n)>r*.75+i/2)))(t,n,r/2+1.5)&&d.push({x:t,z:n,length:r,depth:i,angle:a,extra:0})},m=[[-1200,1850],[1300,2100]];for(let{line:e,wide:t,houses:n}of c){if(!n)continue;let r=e.getLength();for(let i=12;i<r-12;i+=11){let a=e.getPointAt(i/r),o=e.getTangentAt(i/r),s=Math.max(...m.map(([e,t])=>1-Math.hypot(a.x-e,a.z-t)/900));for(let e of[-1,1])for(let r of[0,1]){if(u()>n*(.25+Math.max(0,s))*(r?.6:1))continue;let[i,c]=[8+u()*7,6+u()*3.5],l=t/2+6+c/2+u()*5+r*24;p(a.x-o.z*e*l,a.z+o.x*e*l,i,c,Math.atan2(o.z,o.x)+(u()-.5)*.12)}}}for(let e=i.x-420;e<i.x+380;e+=21)u()<.45&&p(e,r(e)-74-u()*12,7+u()*4,5+u()*2,(u()-.5)*.2);let h=function(e){let{heights:t,columns:n,rows:r,spacing:i}=e,a=(n-1)*i,o=document.createElement(`canvas`);o.width=o.height=la;let s=o.getContext(`2d`),c=s.createImageData(la,la),l=oo(e),[u,d,f]=[io(5),io(6),io(7)],p=[[72,104,36],[88,108,42],[64,90,38],[100,104,56],[58,78,52],[80,106,34]],m=[0,0,0],h=(e,t,n,r=1)=>{m[0]+=(e-m[0])*r,m[1]+=(t-m[1])*r,m[2]+=(n-m[2])*r},g=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)};for(let e=0;e<la;e++)for(let o=0;o<la;o++){let[s,_]=[(o+.5)/la*(n-1),(e+.5)/la*(r-1)],v=Math.floor(_)*n+Math.floor(s),[y,b]=[s%1,_%1],x=e=>(e[v]*(1-y)+e[v+1]*y)*(1-b)+(e[v+n]*(1-y)+e[v+n+1]*y)*b,S=x(t),[C,w]=[s*i-a/2,_*i-a/2],T=u(C/420,w/420),E=d(C/90,w/90),D=f(C/17,w/17);if(S<0){let e=x(l),t=210+260*(T-.3)+60*E;h(10,28,42);let n=1-g(t*.75,t*1.25,e);h(58+30*E,146+24*E,124+14*E,n),h(22,92,88,n*g(.5,.68,.6*E+.4*D)*g(30,90,e)),h(240,244,244,Math.min(1,Math.max(0,1.7-Math.abs(e-t)/30))*g(.1,.4,.65*E+.35*T+w/14e3))}else{let e=Math.hypot(t[v+1]-t[v],t[v+n]-t[v])/i,r=.55*T+.3*E+.15*D;h(38,59,26),h(63,86,38,g(.35,.7,r)),h(88,99,50,g(170,430,S+160*(E-.5))*g(.3,.55,.5*E+.5*D+.2)*.85);let a=g(.44,.52,T+.12*(E-.5));if(e<.07&&S>9&&S<75){let[e,t]=ao(C/330+E*.12,w/330+E*.12),n=e*6.28,[r,i]=[(C*Math.cos(n)+w*Math.sin(n))/(46+40*e)+E*.5,(w*Math.cos(n)-C*Math.sin(n))/(24+14*e)+T*2.5],[o,s]=[Math.floor(r+Math.floor(i)*.41),Math.floor(i)],c=Math.abs(Math.sin(o*12.99+s*78.23+e*37.7)*43758.5)%1,[l,u,d]=p[Math.floor((c*.55+e*.45)%1*6)],f=.8+.2*Math.min(1,7*Math.min(i-s,1-i+s));h(l*f,u*f,d*f,a*g(.02,.09,t))}else if(e<.36&&S>20&&S<260){let t=S/5+E*.6,[n,r,i]=p[(Math.floor(t)*5%6+6)%6],a=.55+.45*Math.min(1,3.2*(t-Math.floor(t)));h(n*a,r*a,i*a,g(.5,.56,T+.16*(E-.5))*(1-g(.28,.36,e)))}h(98,90,70,g(.75,1.1,e+.2*(D-.5))*.8),h(208,190,152,1-g(3.4,6.6,S+2*E))}c.data.set([m[0],m[1],m[2],255],(e*la+o)*4)}return s.putImageData(c,0,0),o}(e);return{satellite:so(h,!0),map:co(h,e),roads:so(o,!1),buildings:d,beach:i,inApproach:l}}(t,[r.x,r.z]),d=e=>ot(t,e),f={field:[r.x,r.z+49],satellite:a,map:o,roads:s,roadCopy:2048,buildings:c,pools:[],beach:l,temple:{x:-1150,z:d(-1150).z+60},growth:{from:tr(t).depth/2,reach:6600,crowd:1,dry:.25,groves:24,most:85e3,thickets:.6,steep:.14},traffic:{launch:n,line:d,middle:500,spread:.7},clear:u};return al(e,t,Promise.resolve(f),ia(`bali`,16e3),i)}async function al(e,t,n,r,p){let h=st(p),[D,te,oe,ce,de,rt,at,ot,lt,dt,sn]=await Promise.all([n,H(p.sky,!0,!1),H(`rock`,!0,!0),H(`rock-normal`,!1,!0),H(`sand`,!0,!0),H(`grass`,!0,!0),H(`turf`,!0,!0),H(`roof`,!0,!0),H(`thatch`,!0,!0),H(`coast`,!1,!0),r]),{field:G,satellite:un,roads:dn,buildings:K}=D,ir=sn.site===`bir`;er(te.image,ir?1800:void 0),te.flipY=!0,te.mapping=303;let ar=new nl(e),or=ar.fromEquirectangular(te).texture;ar.dispose();let sr=function(e,t,n){let{heights:r,columns:i,rows:a,spacing:o}=e,c=new Uint8Array(i*a*4),l=(e,t)=>r[Math.min(Math.max(t,0),a-1)*i+Math.min(Math.max(e,0),i-1)];for(let e=0;e<a;e++)for(let t=0;t<i;t++){let n=(l(t+1,e)-l(t-1,e))/(2*o),r=(l(t,e+1)-l(t,e-1))/(2*o),a=127.5/Math.hypot(n,1,r);c.set([127.5-n*a,127.5+a,127.5-r*a,255],(e*i+t)*4)}{let t=c,{columns:n,rows:r,heights:i,spacing:a}=e,o=(e,n,r)=>{let a=i[e],o=i[n],s=a<0==o<0?t[n*4+3]+r:r*a/(a-o),c=e*4+3;s<t[c]&&(t[c]=Math.round(s))};for(let e of[1,-1])for(let t=0;t<r;t++)for(let r=0;r<n;r++){let s=t*n+r,c=e===1?s:i.length-1-s;if(r&&o(c,c-e,a),!t)continue;let l=c-e*n;o(c,l,a),r&&o(c,l-e,a*Math.SQRT2),r+1<n&&o(c,l+e,a*Math.SQRT2)}for(let e=0;e<i.length;e++){let n=e*4+3;t[n]=_.clamp(32+(i[e]<0?1:-1)*t[n],0,255)}}let u=new b(c,i,a);return u.magFilter=s,u.minFilter=ie,u.generateMipmaps=!0,u.needsUpdate=!0,{tSatellite:{value:t},tRelief:{value:u},tCoast:{value:n},uGrid:{value:new m(i,a)},uExtent:{value:new m(...Object.values(tr(e)))}}}(t,un,dt),cr={value:0},lr={value:0},ur=tr(t),q=tl(un,ur),J=tl(dn,ur,D.roadCopy,[...K,...D.pools]),{things:dr,fixed:ei,meadow:si,traffic:di}=(()=>{if(`target`in D){let{target:e}=D,n=(t,n)=>Math.hypot(t-e.x,n-e.z)<42||Math.abs(t-e.x)<17&&n>e.z-(ir?205:145)&&n<e.z||ir&&(Math.hypot(t-G[0],n-G[1])<70||Math.hypot(t-e.x,(n-e.z)*.6)<55),r=(e,t)=>n(e,t)||Math.max(...J(e,t))>60,i=[...function(e,t,n,r){let i=V(1700),{width:a,depth:o}=tr(e),s=[],c=new v(0,1,0);for(let l=0;l<(r?53e4:38e4);l++){let u=!r&&l<1e4,d=u?-1500+(i()-.5)*1400:(i()-.5)*a,f=u?-1150+(i()-.5)*1600:(i()-.5)*o,[p,m,h]=t(d,f);if(!u&&(m<p||m<h*1.2||m>105)||n(d,f))continue;let g=e.height(d,f);if(g<5||g>(r?3050:u?45:1620)||Math.abs(e.height(d+8,f)-g)>7)continue;let _=u?1.2+i()*2:2+i()*3,y=new R().setFromAxisAngle(c,i()*Math.PI*2);s.push({matrix:new A().compose(new v(d,g-.8,f),y,new v(_,_*((r?1.65:1)+i()*.6),_)),color:new N(r?3560757:5465139).multiplyScalar(.7+i()*.8)})}let l=new L({map:lc(),vertexColors:!0,alphaTest:.4,side:2});return U(l,{},``,{normal_fragment_begin:`vec3 normal = normalize(vNormal); vec3 nonPerturbedNormal = normal;`}),[...W(r?cc(sc(16,0),5,!0):cc(sc(24,0),3),l,s,512,[0,850],!0),...W(r?cc(sc(3,0),2,!0):cc(sc(4,0),1),l,s,512,[850,3750],!1)]}(t,q,r,ir),...ti(t,K,q,{roof:ot,thatch:lt},n,r,ir?`himachali`:`mediterranean`),...el(t,D.pools)];return ir?{things:i,traffic:function(e,t){let n=new rl,r=e.thermals(),i=ds.map(([e,i],a)=>{let o=ut(C,e,i);n.add(o.group);let s=Math.max(0,a-2),c=t.height(r[s*4],r[s*4+1])+(a<3?105+a*160:260+a%4*65);return{glider:o,index:s,start:c,y:c,radius:34+a%5*6,offset:a*2.4}}),a=0;return{group:n,update(n,o,s){let c=e.time();for(let o of i){let{glider:i,index:l,radius:u,offset:d,start:f}=o;c<a&&(o.y=f);let[p,m,,h]=e.plume(l,o.y),g=d-c*us/u,_=p+u*Math.cos(g),v=m+u*Math.sin(g),y=r[l*4+3]-160,b=3.6*h-1.5;o.y=Math.min(y,Math.max(f-50,o.y+b*Math.max(0,c-a)));let x=i.group.position.set(_,o.y,v),S=n.distanceTo(x);if(i.group.visible=S>32&&S<3500&&o.y>t.height(_,v)+30,!i.group.visible)continue;i.setNear(S<200);let C=Math.atan2(us*Math.sin(g),us*Math.cos(g)-s),w=Math.atan(us*us/(9.81*u));i.attitude.setFromEuler(new on(0,-C,w,`YXZ`)),i.pose({brakeLeft:w,brakeRight:0,shift:-w*1.6,standing:0,ears:0,time:c})}a=c}}}(D.flight,t),fixed:[]}:{things:i,traffic:nc(G,e),fixed:[ls(t,[e.x,e.z],55)]}}let{statue:e,beach:n}=D,r=function(e,t,n){let r={x:t,z:n,cost:1/0};for(let i=-320;i<=320;i+=10)for(let a=-320;a<=320;a+=10){let o=[[0,0],[-20,-18],[20,-18],[-20,14],[20,14]].map(([r,o])=>e.height(t+a+r,n+i+o)),s=Math.min(...o);if(s<45)continue;let c=Math.hypot(a,i)+(Math.max(...o)-s)*12;c<r.cost&&(r={x:t+a,z:n+i,cost:c})}return r}(t,D.temple.x,D.temple.z),a=tl(dt,ur),o=(t,n)=>Math.hypot(t-r.x,n-r.z)<48||e!==void 0&&Math.hypot(t-e.x,n-e.z)<82,s=(e,t)=>{let[n,r]=J(e,t);return o(e,t)||Math.max(n,r)>60},c=(e,t)=>o(e,t)||Math.max(...J(e,t))>60,d=(e,t)=>ts(e,t,G,1.2)||Math.abs(e-G[0])<uo.x&&t>G[1]&&t<G[1]+35||c(e,t)||(D.clear?.(e,t)??!1),{scrub:f,ledges:p}=ln(t,G[0],a,d,D.growth.steep),h=[...function(e,t,n,r,i,a,o,s,c){let l=V(1234567),{width:u}=tr(e),d=Array.from({length:Math.ceil(u/64)+1},(t,n)=>{let r=o.from;for(;r>-2500&&e.height(n*64-u/2,r)<1;)r-=16;return r}),f=(t,n)=>Math.hypot(e.height(t+6,n)-e.height(t-6,n),e.height(t,n+6)-e.height(t,n-6))/12,p=[],m=[],h=[],g=[],_=new v(0,1,0);for(let i=0;i<14e5&&p.length+h.length<o.most;i++){let i=(l()-.5)*(u-200),a=d[Math.round((i+u/2)/64)]-l()**o.crowd*o.reach,[s,c,y]=t(i,a);if(c<s*.98||c<y*1.12||c>105)continue;let b=e.height(i,a);if(b<3||f(i,a)>1.1||r(i,a))continue;let x=1.6+l()**2*3.6,S=new R().setFromAxisAngle(_,l()*6.28),C=new N().setRGB(s/255,c/255,y/255,nt);C.lerp(new N(.075,.115,.03),.5).multiplyScalar(1.9+l()*1.3);let w=new v(x*(.85+l()*.4),x*(.7+l()*.6),x),T=l()<.24&&f(i,a)<.4&&a<d[Math.round((i+u/2)/64)]-170?h:p,E=o.dry*Math.max(0,1-Math.abs(i-n[0])/1500);if(T===p&&l()<.22*E){let e=.55+l()*.5;g.push({matrix:new A().compose(new v(i,b-.2,a),S,w.multiplyScalar(.9)),color:new N(e,e*.93,e*.85)})}else if(l()<.25*E&&C.lerp(new N(.2,.17,.06),.45),T.push({matrix:new A().compose(new v(i,b-.3,a),S,w),color:C}),m.length<oc&&l()<.1&&f(i,a)<.35&&!r(i+4,a)&&e.height(i+4,a)>3){let t=.75+l()*.6,n=.5+l()*.35;m.push({matrix:new A().compose(new v(i+4,e.height(i+4,a)-.2,a),S,new v(t,t,t)),color:new N(n,n,n*.9)})}}for(let n=0;n<65e3*o.thickets;n++){let n=(l()-.5)*(u-200),s=30+l()*560,c=d[Math.round((n+u/2)/64)]-s,p=e.height(n,c);if(p<4||r(n,c)||f(n,c)>.45)continue;let[h,y]=t(n,c),b=h>150&&y>125,[x,S]=a(n/184,c/184);if(b?x*.7+S*.3<149:l()>.13)continue;let C=!b&&(p<o.groves||s>140&&y>h*.9&&l()<.26),w=4+Math.floor(l()*5);for(let t=0;t<w;t++){let t=n+(l()-.5)*(C?34:16),a=c+(l()-.5)*(C?29:11),o=e.height(t,a);if(o<4||r(t,a)||f(t,a)>.52)continue;let s=new R().setFromAxisAngle(_,l()*6.28),u=new v(t,o-.25,a);if(C&&l()<.6){let e=.8+l()*.58,t=new v(e,e*(.8+l()*.6),e),n=.69+l()*.36;m.push({matrix:new A().compose(u,s,t),color:new N(n,n,n*.9)})}else{let e=(1.35+l()**2*2.6)*(b?.87:1.21),t=new v(e,e*(.52+l()*.44),e*.85),n=b?new N(.255,.285,.082):new N(.11,.202,.049);(b&&l()<.18?g:i).push({matrix:new A().compose(u,s,t),color:n.multiplyScalar(.74+l()*.87)})}}}for(let t=0;s&&t<2600;t++){let t=l()*6.28,n=88+l()**1.4*420,[i,a]=[s.x+Math.cos(t)*n,s.z+Math.sin(t)*n];if(a>d[Math.round((i+u/2)/64)]-2600||r(i,a)||f(i,a)>.6)continue;let o=1.8+l()*2.6,c=new R().setFromAxisAngle(_,l()*6.28),m=new N(.16,.205,.07).multiplyScalar(.7+l()*.8);(l()<.45?h:p).push({matrix:new A().compose(new v(i,e.height(i,a)-.3,a),c,new v(o,o*(.8+l()*.4),o)),color:m})}let y={normal_fragment_begin:`vec3 normal = normalize(vNormal); vec3 nonPerturbedNormal = normal;`},b={alphaTest:.4,side:2,envMapIntensity:.7},x=new L({map:lc(),vertexColors:!0,roughness:.9,...b}),S=new L({map:function(){let e=V(191),t=document.createElement(`canvas`);t.width=t.height=256;let n=t.getContext(`2d`);n.fillStyle=`#8d8069`,n.fillRect(0,0,25,256);for(let t=0;t<256;t+=3+e()*3)n.fillStyle=`#625845`,n.fillRect(0,t,25,1.2),n.fillStyle=`#ad9e81`,n.fillRect(0,t+1.2,25,.9);n.lineCap=`round`,n.strokeStyle=`#7d8a48`,n.lineWidth=5,n.beginPath(),n.moveTo(143,0),n.lineTo(143,250),n.stroke();for(let t=10;t<248;t+=4.8){let r=104*Math.sin(Math.min(1,(t+7)/94)*1.57)*(1-Math.max(0,t-139)/112);for(let i of[-1,1]){let a=r*(.64+e()*.36),o=Math.min(255,t+19+e()*28);n.fillStyle=[`#385828`,`#5b7d34`,`#466826`,`#839041`][Math.floor(e()*4)],n.beginPath(),n.moveTo(143,t),n.quadraticCurveTo(143+i*a*.68,t+8,143+i*a,o),n.quadraticCurveTo(143+i*a*.62,t+17,143,t+6),n.fill()}}let r=new le(t);return r.colorSpace=nt,r.flipY=!1,r.anisotropy=4,r}(),roughness:.75,...b});U(x,{},``,y,{uniforms:c,declarations:tn,code:dc(.17,.035)}),U(S,{},``,y,{uniforms:c,declarations:tn,code:dc(.055,.02)});let C=new L({map:function(){let e=V(17),t=document.createElement(`canvas`);t.width=t.height=256;let n=t.getContext(`2d`);n.lineCap=`round`;let r=(t,i,a,o,s)=>{let[c,l]=[t+Math.cos(a)*o,i+Math.sin(a)*o],u=Math.round(110+e()*70);if(n.strokeStyle=`rgb(${u}, ${Math.round(u*.88)}, ${Math.round(u*.74)})`,n.lineWidth=s,n.beginPath(),n.moveTo(t,i),n.lineTo(c,l),n.stroke(),!(s<1.6))for(let t=0;t<3;t++)r(c,l,a+(e()-.5)*1.5,o*(.62+e()*.25),s*.66)};for(let t=0;t<6;t++)r(128+(e()-.5)*40,254,-Math.PI/2+(e()-.5)*1.3,48+e()*26,6.5);let i=new le(t);return i.colorSpace=nt,i.anisotropy=4,i}(),roughness:1,...b});U(C,{},``,y,{uniforms:c,declarations:tn,code:dc(.1,.03)});let w=function(){let e=z([0,1,2,3,4].map(e=>new j(2.2,1.9).translate(0,.9,.15).rotateX(e%2?.25:-.12).rotateY(e*Math.PI/2.5))),t=e.getAttribute(`normal`);for(let e=0;e<t.count;e++)t.setXYZ(e,t.getX(e)*.4,.9,t.getZ(e)*.4);return e}(),T=sc(30,0),E=sc(5,0);return[...W(sc(13,0),x,i,$,[0,ic],!0),...W(sc(4,0),x,i,$,[ic,1750],!1),...W(w,C,g,$,[0,ic],!0),...W(w,C,g,$,[ic,2200],!1),...W(sc(46,1),x,p,$,[0,ic],!0),...W(sc(6,0),x,p,$,[ic,ac],!1),...W(cc(T,3),x,h,$,[0,ic],!0),...W(cc(E,2),x,h,$,[ic,ac],!1),...W(uc(!0),S,m,$,[0,ic],!0),...W(uc(!1),S,m,$,[ic,ac],!1)]}(t,q,G,d,f,a,D.growth,e,{uTime:cr,uWind:lr}),...ti(t,K,q,{roof:ot,thatch:lt},(e,t)=>ts(e,t,G,1.1)||o(e,t),s),...el(t,D.pools),...function(e,t,n,r,i){let a=V(31),{width:o}=tr(e),s=new u(1,1),c=s.getAttribute(`position`),l=new v;for(let e=0;e<c.count;e++){l.fromBufferAttribute(c,e);for(let[e,t,n,r]of[[1,.3,.2,.72],[-.6,.7,.4,.7],[.1,.9,-.5,.66],[-.4,.1,-.9,.74],[.3,-.5,.8,.76]]){let i=Math.hypot(e,t,n),a=(l.x*e+l.y*t+l.z*n)/i-r;a>0&&l.addScaledVector(new v(e,t,n),-a/i)}l.multiplyScalar(1+Math.sin(l.x*7+1)*Math.sin(l.y*6)*Math.sin(l.z*8+2)*.16),c.setXYZ(e,l.x,l.y,l.z)}s.computeVertexNormals();let d=r.slice();for(let t=0;t<16e4&&d.length<r.length+14e3;t++){let t=(a()-.5)*(o-400),r=i;for(;r>-2500&&e.height(t,r)<1;)r-=16;r+=14-a()*70;let s=e.height(t,r);if(Math.max(e.height(t,r-30),e.height(t,r-60))-s<18||s>22||n(t,r))continue;let c=.35+a()**6*3.6,l=.32+a()*.2;d.push({matrix:new A().compose(new v(t,s+c*.05,r),new R().setFromEuler(new on(a()*6,a()*6,a()*6)),new v(c*(.8+a()*.6),c*(.6+a()*.4),c)),color:new N(l,l*.92,l*.8)})}let f=new L({roughness:1,envMapIntensity:.6});return U(f,{tRock:{value:t}},`uniform sampler2D tRock;`,{color_fragment:`#include <color_fragment>
      vec3 n = abs(normalize((vec4(vNormal, 0.0) * viewMatrix).xyz));
      vec2 face = n.y > max(n.x, n.z) ? vPlace.xz : (n.x > n.z ? vPlace.zy : vPlace.xy);
      vec3 crack = texture2D(tRock, face / 11.0).rgb / ${B(ct.average.rock)};
      float grain = texture2D(tRock, face / 3.75 + 0.5).g / ${ct.average.rock[1].toFixed(4)};
      diffuseColor.rgb *= (0.22 + 0.78 * dot(crack, vec3(0.33))) * (0.58 + grain * 0.42);
      diffuseColor.rgb *= mix(0.4, 1.0, smoothstep(0.2, 1.6, vPlace.y)); // wet foot`}),W(s,f,d,$,[0,1800],!0)}(t,oe,d,p,D.growth.from),...function(e,t){let n=[],r=[],i=(e,t)=>{let n=new I(1,1,1,12,1,!0),r=n.getAttribute(`position`);for(let n=0;n<r.count;n++){let i=r.getZ(n),a=r.getY(n)>0?t:e;r.setXYZ(n,r.getX(n)*(.46+a*.32)*(1-.56*i*i),a+(i>0?.7:.25)*i**4,i*4.9)}return n.computeVertexNormals(),n};n.push(i(-.45,.32)),r.push(i(.32,.51));for(let e of[-2.25,2.25]){n.push(new I(.12,.105,7.6,7).rotateX(Math.PI/2).translate(e,.055,0));for(let t of[-1.75,1.75]){let r=new O([new v(0,.56,t),new v(e*.73,.66,t),new v(e*.94,.48,t),new v(e,.1,t)]);n.push(new et(r,7,.064,5,!1)),n.push(new I(.034,.034,1.45,5).translate(e*.19,1.22,t))}}let a=new S(1.55,.08,3.95,6,1,1),o=a.getAttribute(`position`);for(let e=0;e<o.count;e++)o.setY(e,2.06+o.getY(e)-.22*o.getX(e)**2);a.computeVertexNormals(),r.push(a);for(let e of[-2.6,-.4,2.6])r.push(new S(.78,.06,.34).translate(0,.36,e));let s=V(71),c=[1604785,0xedb32a,0xe74f34,1549209,2581942],l=[],u=new v(0,1,0);for(let n of[-276,-242,-197,-73,-51,-28,98,128,157,254,287,313]){let r=t.x+n,i=t.z+500;for(;i>t.z-400&&e.height(r,i)<.5;)i-=4;if(i+=48+s()*92,e.height(r,i)>0||e.height(r,i-12)>0)continue;let a=new R().setFromAxisAngle(u,(s()-.5)*1.7),o=new v().setScalar(.77+s()*.39),d=new N(c[Math.floor(s()*c.length)]);l.push({matrix:new A().compose(new v(r,0,i),a,o),color:d})}let d=new L({roughness:.69,side:2});U(d,{},``,{});let f=new N(0xf3f0df);return[...W(z(n),d,l.map(({matrix:e})=>({matrix:e,color:f})),512,[0,1500],!0),...W(z(r),d,l,512,[0,1500],!0)]}(t,n)],g=tc(t,D.traffic.launch,D.traffic),_=ss(t,q,G,c,D.growth.dry),y=[function(e){e.updateMatrixWorld(!0);let t=new Map,n=[];e.traverse(e=>{if(e instanceof l&&n.push(e),!(e instanceof M))return;let r=e.material,a=e.geometry,o=(a.index?a.toNonIndexed():a.clone()).applyMatrix4(e.matrixWorld);for(let e of Object.keys(o.attributes))e!==`position`&&e!==`normal`&&o.deleteAttribute(e);let{r:s,g:c,b:u}=r.color,d=Float32Array.from({length:o.getAttribute(`position`).count*3},(e,t)=>[s,c,u][t%3]);o.setAttribute(`color`,new i(d,3));let f=`${r.side} ${r.roughness}`;t.has(f)||t.set(f,{look:r,shapes:[]}),t.get(f).shapes.push(o)});let r=new rl;for(let{look:e,shapes:n}of t.values()){let t=e.clone();t.color.set(0xffffff),t.vertexColors=!0;let i=new M(z(n),t);i.castShadow=i.receiveShadow=!0,r.add(i)}return n.length&&r.add(...n),r}(cs(t,G)),function(e,t,n){let r=[],i=[],a=[],o=e.height(t,n),s=(e,t,n,r,i,a,o)=>e.push(new S(t,n,r).translate(i,a+n/2,o).toNonIndexed()),c=(e,t,n,r,a)=>{for(let[o,s]of[1,.86,.66,.42].entries())i.push(new I(e*s*.72/1.42,e*s/1.42,t/4,4,1).rotateY(Math.PI/4).translate(n,r+t/4*(o+.5),a).toNonIndexed())},l=(i,l,u,d)=>{let f=e.height(t+i,n+l)-o;s(r,u*1.5,3.2,u*1.5,i,f-2,l),s(r,u*1.15,.7,u*1.15,i,f+1.2,l);let p=f+1.9;for(let e=0;e<d;e++){let t=u*(1-e*.2);s(a,t*.62,t*.62,t*.62,i,p,l),p+=t*.55,c(t*1.6,t*.6,i,p,l),p+=t*.42}s(r,.18,.9,.18,i,p+u*.1,l)};l(0,4,4.6,3);for(let[e,t,n,r]of[[-11,6,2.3,1],[-11,-3,2,1],[10,6,2.2,1],[11,-2,1.9,2],[-4,-9,2,1],[6,-10,2.1,1]])l(e,t,n,r);let u=(i,a,c,l)=>{let u=Math.ceil(Math.hypot(c-i,l-a)/3);for(let d=0;d<u;d++){let[f,p]=[i+(c-i)*(d+.5)/u,a+(l-a)*(d+.5)/u],[m,h]=[Math.abs(c-i)/u+.6,Math.abs(l-a)/u+.6],g=e.height(t+f,n+p)-o;s(r,m,4,h,f,g-2,p),s(r,m+.25,.3,h+.25,f,g+2,p)}};u(-18,12,18,12),u(-18,-16,-18,12),u(18,-16,18,12),u(-18,-16,-4,-16),u(4,-16,18,-16);for(let i of[-1,1])for(let[a,c]of[7.5,5.6,3.8].entries())s(r,1.1,c+2,2.4-a*.3,i*(1.6+a*1.05),e.height(t,n-16)-o-2,-16);let d=e=>new L({color:e,roughness:.95,envMapIntensity:.6}),f=new rl;for(let[e,t]of[[r,0x9a9184],[i,3025447],[a,9062946]]){let n=new M(z([...e]),d(t));n.castShadow=n.receiveShadow=!0,f.add(n)}return f.position.set(t,o,n),f}(t,r.x,r.z),ls(t,[n.x,n.z])];return e&&y.push(function(e,t,n){let r=[[0,0],[-55,0],[55,0],[0,-68],[0,68],[-34,-44],[34,-44],[-34,44],[34,44]].map(([r,i])=>e.height(t+r,n+i)),i=r.reduce((e,t)=>e+t,0)/r.length,a=new rl,o=new L({vertexColors:!0,roughness:.9,envMapIntensity:.6});U(o,{},``,{color_fragment:`#include <color_fragment>
      diffuseColor.rgb *= 0.8 + 0.3 * texture2D(tCloud, vec2(vPlace.x + vPlace.z, vPlace.y * 0.25) / 30.0).r;`});let s=new L({vertexColors:!0,roughness:.55,metalness:.25,side:2,envMapIntensity:.8});U(s,{},``,{color_fragment:`#include <color_fragment>
      vec3 up = normalize((vec4(vNormal, 0.0) * viewMatrix).xyz);
      float gilded = step(0.5, diffuseColor.r);
      float blot = texture2D(tCloud, vec2(vPlace.x + vPlace.z * 0.6, vPlace.y) / 21.0).r;
      float streak = texture2D(tCloud, vec2(vPlace.x - vPlace.z, vPlace.y * 0.12) / 9.0).r;
      float worn = clamp(0.35 + 0.4 * up.y + 0.9 * (blot - 0.45) + 0.8 * (streak - 0.45), 0.0, 1.0);
      vec3 patina = diffuseColor.rgb * mix(vec3(0.34, 0.30, 0.25), vec3(1.05, 1.16, 1.12), worn);
      diffuseColor.rgb = mix(patina, diffuseColor.rgb, gilded);`});let c=new M(function(e){let t=[],n=(e,n,r,i,a,o,s)=>t.push(ci(new S(e,n,r).translate(i,a+n/2,o),s)),[r,i,a]=[0xd6d5cf,9079430,0x9a9b9b],o=(t,a,o)=>{n(t,o+e,a,0,-e,0,r),n(t-2.4,.3,a-2.4,0,o,0,i);for(let e of[-1,1]){n(t+.8,1.5,1.2,0,o-.2,e*a/2,r),n(1.2,1.5,a+.8,e*t/2,o-.2,0,r);for(let r=0;r*5<a-8;r++)n(.3,2.6,1.3,e*(t/2+.05),o-5,r*5-a/2+5,5001042);for(let r=0;r*5<t-8;r++)n(1.3,2.6,.3,r*5-t/2+5,o-5,e*(a/2+.05),5001042)}};o(118,34,12),o(72,92,15),o(40,140,18),n(24,13,3,0,0,-71,a),n(14,8.5,1,0,0,-72.6,2500650),o(46,46,23),n(33,20,33,0,18,0,r);for(let[e,t]of[[34.5,38],[40,44]]){n(t-3,5.2,t-3,0,e,0,3882561),n(t,1.3,t,0,e-.6,0,a),n(t+1,1.7,t+1,0,e+4.2,0,a);for(let r=0;r<=15;r++){let i=(r/15-.5)*(t-1.4);for(let r of[-1,1])n(1,4,1,i,e+.6,r*(t-1.4)/2,a),n(1,4,1,r*(t-1.4)/2,e+.6,i,a)}}return n(40,.5,40,0,45.5,0,a),z(t)}(i-Math.min(...r)+4),o),l=new M(function(){let e=V(2018),t=[],n=(e,n=ii)=>t.push(ci(e,n)),r=e=>t.push(ci(e,oi)),i=e=>[1,-1].forEach(e);n(li([[-1,19,15,2],[6,18.5,15,2],[14,16,13,2],[22,14.5,11.5,2],[30,13.5,10,2.5],[37,11,8,3],[42,7,6,3]]),ai),n(X([0,15,-8],10.5,9.5,7.5)),n(X([0,24,-6],11.5,7,7));for(let[e,t,r,i]of[[8,13,10,1.1],[11.5,13,11,.8],[18.5,12.4,10.6,.9],[21.5,12.6,9.6,.7]]){n(Z(Array.from({length:9},(n,i)=>{let a=-.25+i/8*(Math.PI+.5);return[Math.cos(a)*t,e-Math.sin(a)*1.4,-4.6-Math.sin(a)*r]}),[i,i]),Y);for(let i=0;i<9;i++){let a=.25+i/8*(Math.PI-.5);n(X([Math.cos(a)*t,e-2.1-Math.sin(a)*1.4,-4.9-Math.sin(a)*r],.9,1.3,.8),Y)}}i(e=>{n(Z([[e*7,10,-4],[e*15,11,-11],[e*17.5,6,-14],[e*12,2.6,-17]],[6,5.8,4.4,3])),n(X([e*11,1.8,-18.5],4.2,2.2,3.2));for(let t=0;t<4;t++){let r=e*(7.6+t*2.3);n(Z([[r,2.4,-19.5],[r+e*.3,2.8,-22],[r+e*.5,.2,-23.6]],[1.05,.9,.12]),Y)}n(Z([[e*12,31,-3],[e*18,25,-8],[e*17,18,-13],[e*9.5,13.5,-17]],[4.4,3.9,3.2,2.4])),n(X([e*8.6,13,-17.6],2.9,2.3,2.3));for(let[t,r,i,a]of[[17.8,23.5,-9.5,3.9],[12,15,-16,3]]){let o=new F(a,.75,7,18).rotateX(1.1).rotateY(e*.5).translate(e*t,r,i);n(o,Y)}n(X([e*13,32.5,-2],5,4.4,4.6))}),n(X([0,29.5,-12],7.4,6.6,7)),n(Z([[0,30.6,-16.5],[0,30.2,-20.5],[0,27.8,-23.4],[0,24.6,-23.6]],[3.7,3,1.7,.25]),Y),n(Z([[0,25.6,-16],[0,24.4,-19.5],[0,24.2,-21.5]],[2.9,2,.7]),ai),i(e=>{n(X([e*3.7,32,-17.4],1.75),Y),n(Z([[e*1.2,33.4,-18.6],[e*3.8,34.6,-18],[e*6.6,33.4,-15.6]],[.7,1.05,.4]),ai),n(X([e*6.6,27.6,-14.5],2.6,3,2.6));for(let t=0;t<7;t++){let r=-.85+t*.33,[i,a]=[Math.cos(r),Math.sin(r)];n(ui([e*i*5.5,29.5+a*5,-11],[e*i*13,30+a*11,-8.5],4,[0,1,-1.5],[0,0,-1]),t%2?ii:Y)}}),n(li([[33,5.4,4.4,-5.5],[36.5,4.2,3.2,-5.8],[40,4.8,3.2,-6],[43,5.2,2.9,-6],[44.6,2.2,1.9,-6],[45.6,1.5,1.4,-6]]),Y),n(X([0,47.6,-6.6],2.25,2.75,2.35),Y),i(e=>{n(Z([[e*2.5,35.5,-7],[e*7,36.5,-10.5],[e*7.5,32.5,-12.5]],[2.3,2,1.4]),Y),n(Z([[e*5,43,-6.4],[e*7.6,39.5,-8],[e*5,38,-11.4]],[1.35,1.15,.8]),Y),n(Z([[e*5,43,-5],[e*9,41.6,-4.6],[e*9.3,46,-6]],[1.3,1.1,.75]),Y),n(new I(1.9,1.9,.6,18).rotateX(Math.PI/2).translate(e*9.3,48,-6.2),Y),r(X([e*2.4,47.8,-6],.55,1.3,.8))}),r(new ee([[0,2.5],[.7,2.9],[1.5,2.4],[2.2,2.75],[3,2],[3.7,2.2],[4.5,1.5],[5.2,1.6],[6,.9],[7,.8],[8.2,.05]].map(([e,t])=>new m(t,e)),20).translate(0,49.3,-6.2)),r(new F(2.5,.5,7,20).rotateX(1.25).translate(0,44,-7.1));let a=[[-1,15,8,9],[12,13.5,8,9],[24,13,8,8],[34,14.5,8.5,8],[44,15.5,8.5,8.5],[54,16.5,8.5,7.5],[61,16,8,5.5],[67,12.5,6.5,3],[72,7.5,4.5,.8],[75,2,1.5,-1]];n(li(a,0,.025),ai);let o=e=>{let t=Math.max(1,a.findIndex(t=>t[0]>=e)),[n,r]=[a[t-1],a[t]],i=(e-n[0])/(r[0]-n[0]);return n.map((e,t)=>e+(r[t]-e)*i)};for(let t=0;t<14;t++){let r=.5+t*5.1,[,i,a,s]=o(r),[,c,l,u]=o(Math.min(74.5,r+9)),d=Math.max(7,Math.round((i+a)*.72));for(let o=0;o<d;o++){let f=(o+t%2/2)/d*Math.PI*2,[p,m]=[Math.cos(f),Math.sin(f)];if(m<.1&&r<38)continue;let h=1.03+e()*.05;n(ui([p*i*.98,r,s+m*a*.98],[p*c*h,r+9.6+e()*1.4,u+m*l*h],6.3*(i+a)/d,[p*1.3,0,m*1.3],[p/i,0,m/a],.6),[ii,Y,ii,ai][Math.floor(e()*4)])}}let s=[[25,58,9],[30,57.5,10],[33.5,54,10.5],[35,48.5,11],[34.5,42.5,11],[33.6,37,11],[32.4,31.5,11],[31,26,10.5],[29,20.5,10.5],[26.6,15,10],[23.8,10,9.5],[20.6,5.5,9]];i(e=>{let t=[[e*9,33,4],[e*16,40,5.5],[e*23,44.5,7.5]];n(Z(t,[5,4.2,2])),n(Z([[e*8,32,5],[e*17,30,7],[e*24,27,9.5]],[6,5,1.5]),ai),n(Z([[e*9,24,5],[e*15,19,7],[e*20,14,9]],[6,4.5,1.5]),ai);for(let t of[-1,1])for(let[r,i]of[1,.72,.47].entries())s.forEach(([a,o,c],l)=>{let u=l/(s.length-1),d=[e*(17-8.5*u),40-22*u,5],f=[d[0]+(e*a-d[0])*i,d[1]+(o-d[1])*i,5+(c-5)*i+t*(.5+r*1.6)],p=r===0&&l<4;n(ui([d[0],d[1],5+t*(.6+r*1.5)],f,p?3.6:6.2-r*.7,p?[e*3,-2.2,0]:[0,1.2,t*1.4],[0,0,t],p?.75:.4),r===0?ii:r===1?Y:ii)})});for(let t=0;t<34;t++){let r=t/34*Math.PI*2,i=1.8+e()*1.7;n(X([Math.cos(r)*19,i*.4,1+Math.sin(r)*16.5],i*1.5,i,i*1.3),t%3?ai:ii)}return z(t)}(),s);l.position.y=ni;for(let e of[c,l])e.castShadow=e.receiveShadow=!0,e.layers.enable(1),a.add(e);return a.position.set(t,i,n),a.rotation.y=ri,a}(t,e.x,e.z)),{things:h,fixed:y,meadow:_,traffic:g}})(),Q=new rl,ea=ir?void 0:function(e,t,n){let r={value:function(){let e=V(99),t=Array.from({length:48},()=>{let t=2+e()*22,n=-Math.PI/2+(e()-.5)*2.4,r=Math.round(Math.cos(n)*t),i=Math.round(Math.sin(n)*t);return{kx:r,ky:i,a:1/(1+Math.hypot(r,i))**1.1,p:e()*Math.PI*2}}),n=new Uint8Array(262144);for(let e=0;e<256;e++)for(let r=0;r<256;r++){let[i,a,o]=[0,0,0];for(let n of t){let t=(n.kx*r+n.ky*e)/256*Math.PI*2+n.p;i+=n.a*Math.sin(t),a+=n.a*n.kx*Math.cos(t),o+=n.a*n.ky*Math.cos(t)}n.set([128+a*16,128+o*16,128+i*60,255].map(e=>Math.min(255,Math.max(0,e))),(e*256+r)*4)}let r=new b(n,256,256);return r.wrapS=r.wrapT=ne,r.magFilter=s,r.minFilter=ie,r.generateMipmaps=!0,r.anisotropy=8,r.needsUpdate=!0,r}()},{x:i,y:a}=e.uExtent.value,l=n.site===`oludeniz`,u=()=>{let i=new L({roughness:.12,metalness:0,envMapIntensity:.88});return U(i,{...e,...n.maps,tWaves:r,uTime:t},`${nr}
      ${tn}
      uniform sampler2D tWaves; uniform float uTime;
      float gFoam, gAway, gRuffled;
      vec2 gRipple;
      vec3 wave(float size, vec2 drift) {
        return texture2D(tWaves, (vPlace.xz + drift * uTime) / size).xyz * 2.0 - 1.0;
      }
      // Fast rise at the lip, broken white water trailing behind it.
      float breaker(float phase, float churn) {
        float t = fract(phase);
        return smoothstep(0.0, 0.055, t) * (1.0 - smoothstep(0.08, 0.27 + churn * 0.38, t));
      }${rr}${n.orbit}`,{map_fragment:`
        gAway = distance(cameraPosition, vPlace);
        vec2 p = vPlace.xz;
        vec2 at = mapUv(vPlace);
        vec2 inset = smoothstep(vec2(0.0), vec2(0.026, 0.062), min(at, 1.0 - at));
        float mapped = inset.x * inset.y;
        vec3 roll = wave(410.0, vec2(0.55, 6.4));
        vec3 chop = wave(74.0, vec2(-0.65, 3.1));
        float near = 1.0 - smoothstep(180.0, 1050.0, gAway);
        vec3 fine = near > 0.0 ? wave(15.0, vec2(0.4, 1.4)) : vec3(0.0);
        // Gusts roughen the water into dark patches that run in with the wind.
        float ruffled = frontAt(p + chop.xy * 14.0 + roll.xy * 30.0) * exp(-gAway / 5000.0);
        gRipple = roll.xy * 0.075 + chop.xy * 0.14 * exp(-gAway / 2600.0) * (1.0 + 0.5 * ruffled) + fine.xy * 0.14 * near * (1.0 + 0.8 * ruffled);

        vec3 deep = ${l?`vec3(0.002, 0.042, 0.127)`:`vec3(0.004, 0.026, 0.056)`};
        float tone = (1.0 + chop.z * 0.18 + roll.z * 0.17) * (1.0 - 0.20 * ruffled);
        gRuffled = ruffled;
        gFoam = 0.0;
        float shallow = mapped > 0.0 ? mapped * (1.0 - smoothstep(20.0, 223.0, reliefAt(vPlace).a * 255.0 - 32.0)) : 0.0;
        ${l?`
        // The sheltered lagoon is green over sand. The open coast drops quickly into deep blue.
        float offshore = reliefAt(vPlace).a * 255.0 - 32.0;
        vec3 seen = texture2D(tSatellite, at).rgb;
        float bay = 1.0 - smoothstep(270.0, 740.0, length((p - vec2(-2530., -1300.)) * vec2(0.65, 1.0)));
        float shelf = 1.0 - smoothstep(0.0, 90.0, offshore + chop.z * 3.0);
        vec3 lagoon = mix(deep, vec3(0.006, 0.135, 0.133), bay);
        vec3 turquoise = mix(vec3(0.012, 0.36, 0.43), vec3(0.115, 0.53, 0.45), bay);
        float sand = max(shelf, smoothstep(0.035, 0.3, seen.g) * shallow);
        vec3 water = mix(deep, mix(lagoon, turquoise, sand), mapped);
        float wash = breaker(offshore / 10.0 + uTime * 0.22 + chop.z * 0.3, roll.z);
        gFoam = (1.0 - smoothstep(0.0, 10.0, offshore)) * wash * mapped * (1.0 - bay);
        gRipple *= (0.62 - 0.28 * bay) * mix(0.18, 1.0, exp(-gAway / 4800.0));
        tone = mix(1.0, tone, exp(-gAway / 4000.0));
        diffuseColor.rgb = mix(water * tone, vec3(0.66, 0.85, 0.88), gFoam);
        `:`
        swell(p, shallow);
        float angle = 6.2832 * gSwell.y;
        float rise = gSwell.z * (1.0 - 0.8 * shallow) * exp(-gAway / 7000.0);
        gRipple -= RUN * 0.085 * rise * -sin(angle) * (0.6 + 0.4 * cos(angle));
        tone *= 1.0 + 0.20 * rise * cos(angle);
        // Lagoons further along the coast, seen from high up.
        if (mapped < 1.0 && abs(p.x + uShift.x) < 19000.0 && p.y + uShift.y > -21000.0) {
          vec3 bottom = orbit(p);
          float reef = (1.0 - mapped) * smoothstep(0.012, 0.117, bottom.g);
          deep = mix(deep, min(bottom * 1.25, vec3(0.30, 0.42, 0.40)), reef);
        }
        diffuseColor.rgb = deep * tone;
        // Most of the sea lies outside the map, where there is no reef or shore to work out.
        if (mapped > 0.0) {
        float offshore = mix(223.0, reliefAt(vPlace).a * 255.0 - 32.0, mapped);
        // Light sand showing through the lagoon, with submerged coral heads and channels.
        // Keep the bottom fixed. Only the refraction moves with the water.
        vec2 bed = p + gRipple * 3.6;
        vec3 shelf = texture2D(tCoast, bed / 390.0).rgb;
        vec3 heads = texture2D(tCoast, bed.yx / 83.0 + shelf.r * 0.06).rgb;
        vec3 seen = texture2D(tSatellite, at).rgb;
        float lagoon = smoothstep(0.012, 0.117, seen.g);
        float edge = 1.0 - smoothstep(0.0, 70.0, offshore);
        float sand = smoothstep(0.04, 0.29, seen.g - seen.r * 0.95);
        float coral = smoothstep(0.37, 0.72, shelf.r * 0.50 + shelf.g * 0.24 + heads.g * 0.26
          + 0.12 - 0.19 * sand - 0.30 * edge);
        vec3 pool = mix(vec3(0.013, 0.166, 0.168), vec3(0.038, 0.33, 0.277), sand);
        pool = mix(pool, vec3(0.011, 0.088, 0.071), coral * 0.87);
        pool *= 0.66 + 0.44 * heads.g + 0.23 * shelf.g;
        pool = mix(pool, vec3(0.12, 0.41, 0.345) * (0.78 + heads.r * 0.45), edge * edge);
        vec3 water = mix(deep, pool, max(edge, lagoon) * mapped);
        water *= tone;

        // The bright band identifies the break, not the individual waves. Blur it across
        // several satellite pixels so no white patches from the original exposure remain.
        vec3 band = textureLod(tSatellite, at, 2.5).rgb;
        float surf = smoothstep(0.20, 0.74, band.b) * smoothstep(14.0, 65.0, offshore) * mapped;
        vec2 flow = p + vec2(-0.4, 1.65) * uTime + chop.xy * 1.2;
        vec3 wake = texture2D(tCoast, flow / 119.0).rgb;
        vec3 bubbles = texture2D(tCoast, (flow.yx + vec2(-0.84, 0.6) * uTime) / 32.0).rgb;
        float froth = wake.b * 0.54 + bubbles.b * 0.65 + wake.r * 0.36 - 0.24;
        // A wave starts to break at a few peaks and opens from there along its crest.
        float line = dot(p, vec2(0.954, 0.30));
        float peak = texture2D(tCoast, vec2(line / 1300.0 + gSwell.x * 0.37, gSwell.x * 0.173)).r;
        float open = smoothstep(0.34, 0.52, peak + 0.22 * (gSwell.z - 0.6) + (wake.r - 0.5) * 0.10);
        float behind = gSwell.y + (bubbles.r - 0.5) * 0.02;
        float trail = smoothstep(0.0, 0.022, behind) * exp(-behind * (3.4 + 2.2 * wake.g));
        float broken = surf * (0.20 + 1.02 * open * trail);
        // Low light shines through the lip just before it falls.
        water = mix(water, vec3(0.030, 0.30, 0.245), 0.75 * surf * open * smoothstep(0.90, 0.99, gSwell.y));
        float wash = breaker(offshore / 16.0 + uTime * 0.164 + 0.13 * wake.r + 0.07 * bubbles.r, bubbles.g);
        float shore = (1.0 - smoothstep(0.0, 24.0, offshore)) * (0.28 + wash * 0.74)
          + 0.38 * (1.0 - smoothstep(0.0, 4.0, offshore));
        float cover = min(1.0, max(broken, shore));
        gFoam = smoothstep(0.70, 1.22, cover * 0.78 + froth) * smoothstep(0.0, 0.35, cover);
        water = mix(water, vec3(0.205, 0.44, 0.45), cover * 0.68);
        diffuseColor.rgb = mix(water, vec3(0.74, 0.82, 0.81) * (0.83 + bubbles.g * 0.32), gFoam);
        }`}`,roughnessmap_fragment:`
        float roughnessFactor = mix(mix(0.14, 0.39, smoothstep(120.0, 4500.0, gAway)) + 0.10 * gRuffled, 0.86, gFoam);`,normal_fragment_maps:`
        normal = normalize((viewMatrix * vec4(-gRipple.x, 1.0, -gRipple.y, 0.0)).xyz);`}),i},d=new M(new j(i,a).rotateX(-Math.PI/2),u());d.receiveShadow=!0;let[f,p,h]=[i/2,a/2,22e4],_=(e,t)=>[[-e,-t],[e,-t],[e,t],[-e,t]].map(([e,t])=>new m(e,t)),v=new c(_(h,h));return v.holes.push(new g(_(f,p))),{site:d,ocean:new M(new o(v).rotateX(-Math.PI/2),u())}}(sr,cr,sn),ta=[...ei,...dr.map(e=>e.mesh)];ea&&ta.push(ea.site),cn(...ta),Q.add(...ta,di.group),si&&Q.add(si.group);let na=new a;Object.assign(na,{environment:or,fog:new re(0,p.fog)});let ra=new w(p.light,p.strength);ra.position.copy(h),na.add(new y(...p.bounce),ra,aa(t,sn,dt),function(e){let t=new tt({uniforms:{tSky:{value:e}},depthWrite:!1,toneMapped:!1,vertexShader:`varying vec3 vTo;
      void main() {
        gl_Position = vec4(position.xy, 1.0, 1.0);
        vTo = (vec4(position.x / projectionMatrix[0][0], position.y / projectionMatrix[1][1], -1.0, 0.0) * viewMatrix).xyz;
      }`,fragmentShader:`uniform sampler2D tSky; varying vec3 vTo;
      void main() {
        vec3 to = normalize(vTo);
        vec2 uv = vec2(atan(to.z, to.x) / 6.2831853 + 0.5, asin(clamp(to.y, -1.0, 1.0)) / 3.1415927 + 0.5);
        gl_FragColor = vec4(textureLod(tSky, uv, 0.0).rgb, 1.0); // a fixed level, or the seam would show
        #include <colorspace_fragment>
      }`}),n=new T;n.setAttribute(`position`,new P([-1,-1,0,3,-1,0,-1,3,0],3));let r=new M(n,t);return r.frustumCulled=!1,r.renderOrder=2,r}(te)),ea&&(na.add(ea.ocean),ea.site.renderOrder=2,ea.ocean.renderOrder=1),cn(na),Q.matrixAutoUpdate=!1;let ia=new a,oa=function(e,t){let n=new f(rn,rn,{depthBuffer:!0});n.depthTexture=new E(rn,rn,ae);let r=new d(-1500,nn,nn,-1500,1,an);r.layers.set(1);let i=new x({side:2,colorWrite:!1}),a=new k,o=new v(1/0,0,0);return it.tFar.value=n.depthTexture,{update(s,c,l){if(it.uPlayer.value.copy(l),o.distanceTo(l)<se)return;o.copy(l),r.position.copy(l).addScaledVector(t,an/2),r.lookAt(l),r.updateMatrixWorld(),it.uFarMatrix.value.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse);let u=[];s.traverse(e=>e instanceof ue&&u.push(e)),a.position.copy(c),a.updateMatrixWorld();for(let e of u)e.update(a),e.autoUpdate=!1;let{background:d,overrideMaterial:f}=s,p=e.shadowMap.autoUpdate;s.background=null,s.overrideMaterial=i,e.shadowMap.autoUpdate=!1,e.setRenderTarget(n),e.clear(),e.render(s,r),e.setRenderTarget(null),e.shadowMap.autoUpdate=p,Object.assign(s,{background:d,overrideMaterial:f});for(let e of u)e.autoUpdate=!0}}}(e,h);return{ground:function(e,t,n,r){let i=r===`bali`,a=r===`bir`,o=new L({roughness:1,metalness:0,envMapIntensity:.55}),{rock:s,sand:c,grass:l,turf:u}=ct.average;return U(o,{...e,tRock:{value:t.rock},tRockNormal:{value:t.rockNormal},tSand:{value:t.sand},tGrass:{value:t.grass},tTurf:{value:t.turf},tRoads:{value:t.roads}},`${nr}
    uniform sampler2D tRock, tRockNormal, tSand, tGrass, tTurf, tRoads;
    vec3 gNormal; float gRock; vec4 gFace;
    vec3 onFace(vec2 size, vec2 shift) {
      vec2 one = gFace.xz / size + shift, two = gFace.yz / size + shift;
      if (gFace.w <= 0.0) return texture2D(tCoast, one).rgb;
      if (gFace.w >= 1.0) return texture2D(tCoast, two).rgb;
      return mix(texture2D(tCoast, one).rgb, texture2D(tCoast, two).rgb, gFace.w);
    }`,{map_fragment:`
      vec4 relief = reliefAt(vPlace);
      gNormal = normalize(relief.xyz * 2.0 - 1.0);
      float away = distance(cameraPosition, vPlace);
      vec3 cover = texture2D(tCoast, vPlace.xz / 184.0).rgb;
      vec3 detail = texture2D(tCoast, vPlace.zx / 37.0 + cover.r * 0.04).rgb;
      vec3 satellite = texture2D(tSatellite, mapUv(vPlace)).rgb;
      vec3 seen = satellite;
      // The satellite sees the lagoon a few pixels inland on the DEM. Keep blue-green
      // water off dry slopes. The actual beach is drawn from the terrain below.
      float lagoon = smoothstep(0.0, 0.055, seen.b - seen.r) * (1.0 - smoothstep(6.0, 28.0, vPlace.y));
      seen = mix(seen, vec3(0.145, 0.115, 0.066), lagoon);
      // Haze turns the scrub on the clifftop bluish from orbit. Give it the olive of dry grass.
      float teal = smoothstep(0.42, 0.85, seen.b / max(seen.r, 0.004)) * (1.0 - smoothstep(0.16, 0.40, luma(seen)));
      seen = mix(seen, luma(seen) * vec3(1.02, 1.09, 0.34), teal);
      seen = mix(vec3(luma(seen)), seen, 0.82) * 1.6 + 0.004;
      float bright = luma(seen);
      // Sun-bleached cut limestone and dry scrub in the clearings above Pandawa.
      // Retain the outline even where the source image is clipped to pure white.
      float chalk = smoothstep(0.27, 0.9, bright);
      float scrub = smoothstep(0.31, 0.68, 0.6 * cover.r + 0.24 * cover.g + 0.16 * detail.r);
      vec3 soil = mix(vec3(0.385, 0.312, 0.193), vec3(0.102, 0.115, 0.035), scrub);
      seen = mix(seen / (1.0 + max(bright - 0.12, 0.0) * 1.9), soil, chalk);
      if (${a}) {
        // Retain the dark conifer stands and terraced fields in the October scene.
        seen = satellite * 1.65 + 0.009;
        // White and brightly painted roof pixels blur across the ground between houses.
        float yards = smoothstep(0.16, 0.39, luma(seen)) * (1.0 - smoothstep(450.0, 1900.0, away));
        seen = mix(seen, mix(vec3(0.20, 0.153, 0.078), vec3(0.078, 0.098, 0.036), scrub), yards);
        bright = luma(seen);
      }
      seen *= 0.72 + 0.33 * cover.g + 0.23 * detail.g;

      // Scanned ground at three sizes adds the detail that a 10 m satellite pixel lacks.
      vec3 fine = texture2D(tGrass, vPlace.xz / 13.0 + cover.rg * 0.21).rgb / ${B(l)};
      float mid = luma(texture2D(tGrass, vPlace.zx / 61.0).rgb) / luma(${B(l)});
      float wide = luma(texture2D(tGrass, vPlace.xz / 270.0 + 0.37).rgb) / luma(${B(l)});
      // Trodden earth and dry grass surround the artificial turf of the launch.
      vec2 field = (vPlace.xz - vec2(${n[0].toFixed(1)}, ${(n[1]-lo.back).toFixed(1)})) / vec2(${lo.x.toFixed(1)}, ${lo.z.toFixed(1)});
      float lawn = ${i?`1.0`:`0.0`} * (1.0 - smoothstep(0.78, 1.23, length(field) + (detail.r - 0.5) * 0.4));
      vec2 onTurf = vPlace.xz - vec2(${n[0].toFixed(1)}, ${(n[1]-uo.back).toFixed(1)});
      float straw = smoothstep(0.92, 1.3, mid * 0.7 + luma(fine) * 0.3);
      vec3 earth = mix(vec3(0.235, 0.145, 0.072), vec3(0.38, 0.285, 0.145), straw) * (0.7 + 0.3 * luma(fine));
      seen = mix(seen, earth, lawn);
      bright = mix(bright, 0.15, lawn);
      // Bare ground is more even than grass.
      float bare = 1.0 - 0.6 * smoothstep(0.10, 0.45, bright);
      vec3 land = seen * mix(vec3(1.0), mix(vec3(luma(fine)), fine, 0.3), 0.8 * bare * exp(-away / 500.0));
      land *= mix(1.0, mid, 0.55 * bare * exp(-away / 2500.0)) * mix(1.0, wide, 0.3 * bare);

      if (away < 220.0) {
        vec3 blades = mix(texture2D(tTurf, vPlace.xz / 2.3).rgb, texture2D(tTurf, vPlace.zx / 3.7 + 0.4).rgb, 0.4) / ${B(u)};
        land *= mix(vec3(1.0), mix(vec3(luma(blades)), blades, 0.35), 0.9 * mix(0.6, 1.0, bare) * exp(-away / 60.0));
      }

      float steep = 1.0 - gNormal.y;
      gRock = smoothstep(0.19, 0.43, steep + (cover.g - 0.5) * 0.2 + (detail.r - 0.5) * 0.14);
      if (${a}) {
        float treeline = smoothstep(2800.0, 3300.0, vPlace.y + 300.0 * (cover.g - 0.5));
        gRock = smoothstep(0.26, 0.53, steep + treeline * 0.12 + (detail.r - 0.5) * 0.16);
        gRock *= mix(1.0, 0.22, smoothstep(2800.0, 6400.0, away));
      } else if (!${i}) {
        // Exposed limestone on the upper mountain, pine forest on the lower slopes.
        float alpine = smoothstep(1150.0, 1550.0, vPlace.y);
        float scree = smoothstep(0.36, 0.71, cover.g * 0.5 + detail.g * 0.33 + steep);
        gRock = max(gRock, 0.92 * alpine * scree);
        land *= mix(vec3(0.81, 1.06, 0.86), vec3(1.12, 1.02, 0.91), alpine);
        // Reduce the baked-in colour of roof pixels below the modelled town.
        float yards = smoothstep(5.0, 9.0, vPlace.y) * (1.0 - smoothstep(25.0, 48.0, vPlace.y));
        land = mix(land, mix(vec3(0.32, 0.27, 0.19), vec3(0.11, 0.139, 0.047), scrub) * mid, 0.55 * yards);
      }
      float inland = 32.0 - relief.a * 255.0;
      float beach = 1.0 - smoothstep(3.1, 7.5, vPlace.y + (cover.r - 0.5) * 2.5 + detail.r);
      beach = max(beach, 1.0 - smoothstep(7.0, 25.0, inland + cover.g * 6.0));
      vec3 grains = texture2D(tSand, vPlace.xz / 9.0).rgb / ${B(c)};
      vec3 sand = vec3(0.64, 0.543, 0.39) * mix(vec3(1.0), grains, 0.65);
      float line = vPlace.y + (detail.r - 0.5) * 0.47 + (cover.r - 0.5) * 0.68;
      float wet = 1.0 - smoothstep(0.35, 1.23, line);
      // Dark bands of shell fragments and seaweed at the high water mark.
      float wrack = (1.0 - smoothstep(0.05, 0.48, abs(line - 1.65))) * smoothstep(0.44, 0.8, detail.g);
      sand *= (0.85 + cover.g * 0.15 + detail.r * 0.16) * (1.0 - 0.61 * wrack);
      land = mix(land, sand * mix(vec3(1.0), vec3(0.47, 0.51, 0.54), wet), beach);
      vec2 ways = texture2D(tRoads, mapUv(vPlace)).rg;
      if (${a}) ways *= vec2(1.15, 1.9);
      else if (!${i}) ways = min(vec2(1.0), ways * vec2(1.65, 2.1));
      float edge = clamp(0.05 + away / 2500.0, 0.05, 0.4); // crisp up close, soft far away
      float dirt = smoothstep(0.45 - edge, 0.45 + edge, ways.g + (mid - 1.0) * 0.15) * (1.0 - lawn);
      float level = smoothstep(0.62, 0.80, gNormal.y); // roads do not run down cliffs
      dirt *= level;
      float paved = smoothstep(0.45 - edge, 0.45 + edge, ways.r) * (1.0 - lawn) * level;
      float verge = smoothstep(0.07, 0.42, ways.r + 0.15 * (detail.g - 0.5)) * (1.0 - lawn) * level;
      land = mix(land, vec3(0.25, 0.205, 0.155) * (0.58 + detail.g), verge);
      land = mix(land, vec3(0.30, 0.235, 0.155) * (0.6 + 0.4 * luma(fine)), dirt * 0.85);
      land = mix(land, vec3(0.105, 0.102, 0.098) * (0.75 + 0.25 * luma(fine)) * mix(0.85, 1.15, wide * 0.5), paved * 0.92);

      // Rolls of turf two and a half metres wide, laid in two greens towards the edge.
      vec2 inside = vec2(${uo.x.toFixed(1)}, ${uo.z.toFixed(1)}) - abs(onTurf) + vec2(0.0, sin(floor(onTurf.x / 2.5) * 2.4) * 0.7);
      float turf = step(0.0, min(inside.x, inside.y));
      if (${i} && turf > 0.0) {
        float across = (onTurf.x + onTurf.y * 0.16) / 2.5;
        float soft = clamp(fwidth(across), 0.004, 0.5);
        float wave = abs(fract(across * 0.5) - 0.5) * 2.0; // 0 to 1 and back over two rolls
        float stripe = smoothstep(0.5 - soft, 0.5 + soft, wave);
        vec3 pile = mix(vec3(0.047, 0.123, 0.04), vec3(0.171, 0.308, 0.054), stripe);
        float fibre = luma(texture2D(tTurf, vPlace.xz / 1.2).rgb) / luma(${B(u)});
        float wear = smoothstep(0.36, 0.88, detail.r * 0.45 + detail.g * 0.35 + cover.r * 0.2);
        float seam = 1.0 - smoothstep(0.0, soft * 1.3 + 0.012, abs(wave - 0.5));
        float hem = 1.0 - smoothstep(0.0, 0.65, min(inside.x, inside.y));
        pile *= mix(1.0, 0.25 + 0.75 * fibre, exp(-away / 74.0)) * (0.8 + 0.4 * detail.g);
        pile *= 1.0 - 0.34 * seam * exp(-away / 45.0);
        land = mix(pile, vec3(0.18, 0.144, 0.06), 0.46 * wear + hem * 0.45);
      }

      if (gRock > 0.0) {
        vec2 side = abs(gNormal.xz) + 0.001;
        side = pow(side, vec2(4.0)); side /= side.x + side.y;
        // Project across the face, including the plants. Top-down detail stretches
        // into long vertical smears on near-vertical ground.
        vec2 ux = vec2(vPlace.z, -vPlace.y), uz = vec2(vPlace.x, -vPlace.y);
        // Two directions along the face, because a pattern smears where the cliff runs
        // straight away from its own.
        gFace = vec4(vPlace.x - vPlace.z * 0.37, vPlace.z + vPlace.x * 0.37, -vPlace.y, 0.0);
        vec2 run = normalize(vec2(-gNormal.z, gNormal.x) + 1e-4);
        gFace.w = smoothstep(0.35, 0.65, abs(run.x * 0.37 + run.y) / 1.066);
        vec3 karst = onFace(vec2(85.0), vec2(0.0));
        vec3 pits = onFace(vec2(15.0), karst.rg * 0.06);
        vec2 fault = (karst.rg - 0.5) * vec2(1.45, 1.0);
        ux += fault; uz += fault;
        vec3 close = texture2D(tRock, ux / 31.0).rgb * side.x + texture2D(tRock, uz / 31.0).rgb * side.y;
        vec3 broad = texture2D(tRock, ux / 97.0 + 0.21).rgb * side.x + texture2D(tRock, uz / 97.0 + 0.21).rgb * side.y;
        float grain = luma(mix(close, broad, 0.35)) / luma(${B(s)});
        vec3 bend = (texture2D(tRockNormal, ux / 31.0).xyz * 2.0 - 1.0) * side.x;
        vec3 bendZ = (texture2D(tRockNormal, uz / 31.0).xyz * 2.0 - 1.0) * side.y;
        // Softer layers weather away, leaving intermittent pale shelves and dark recesses.
        float strata = onFace(vec2(135.0, 29.0), fault / vec2(135.0, 29.0)).r;
        float streak = onFace(vec2(27.0, 245.0), fault / vec2(27.0, 245.0)).r;
        float pale = smoothstep(0.24, 0.75, 0.4 * strata + karst.r * 0.38 + streak * 0.43 - 0.1);
        vec3 stone = mix(vec3(0.175, 0.14, 0.105), vec3(0.63, 0.556, 0.43), pale);
        if (${a}) stone = mix(vec3(0.085, 0.08, 0.079), vec3(0.32, 0.31, 0.30), pale);
        stone *= grain * (0.6 + 0.8 * pits.g) * (0.83 + 0.34 * karst.g);
        stone *= mix(0.43, 1.0, smoothstep(0.4, 6.0, vPlace.y));
        stone *= mix(0.55, 1.0, smoothstep(0.18, 0.78, grain));
        // Shrubs and hanging vines follow damp fissures and spill over the lip.
        float green = 1.0 - smoothstep(250.0, 2100.0, abs(vPlace.x - ${n[0].toFixed(1)}));
        float vines = smoothstep(0.50, 0.68, karst.r * 0.52 + streak * 0.25 + pits.r * 0.27
          + 0.152 * green - 0.43 * (steep - 0.36));
        if (!${i}) vines *= 1.0 - smoothstep(950.0, 1500.0, vPlace.y);
        vec3 leaves = mix(vec3(0.026, 0.062, 0.016), vec3(0.133, 0.149, 0.045), cover.r);
        stone = mix(stone, leaves * (0.38 + 1.25 * pits.g), vines);
        vec3 bump = vec3(bendZ.x, bend.y + bendZ.y, bend.x);
        gNormal = normalize(gNormal + gRock * (0.82 * bump + vec3(0.0, (strata - 0.5) * 0.45, 0.0)));
        land = mix(land, stone, gRock);
      }
      diffuseColor.rgb = land;`,normal_fragment_maps:`normal = normalize((viewMatrix * vec4(gNormal, 0.0)).xyz);`}),o}(sr,{rock:oe,rockNormal:ce,sand:de,grass:rt,turf:at,roads:dn},G,sn.site),extras:Q,environment:or,sun:h,mood:p,picture:D.map??un.image,names:ia,draw:(t,n)=>function(e,t,n,r,i){let{near:a,far:o}=t,s=(n,r,i,a)=>{[t.near,t.far]=[i,a],t.updateProjectionMatrix(),t.projectionMatrix.premultiply(r),e.render(n,t)};e.info.autoReset=!1,e.info.reset(),s(n,sa,a,o),e.autoClear=!1,s(r,ca,60,32e4),s(i,sa,a,o),e.autoClear=!0}(e,n,t,na,ia),update(e,t,n,r,i,a){en.uFronts.value.forEach((e,t)=>e.fromArray(a,t*4)),cr.value=r,lr.value=i,it.uCloudTime.value=r,si?.update(t,r,i),di.update(t,r,i);for(let{mesh:e,center:n,range:r}of dr){let i=t.distanceTo(n);e.visible=i>=r[0]&&i<r[1]}oa.update(e,t,n)}}}export{r as loadBali,il as loadIslet,n as loadMountain};