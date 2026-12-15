import{bb as nn,cP as qn,ct as rn,b$ as an,cQ as on,cR as Fe,cS as qe,cT as Ve,bT as gt,cJ as Kn,cU as Jn,cV as Qn,cW as Vt,cX as xt,cg as Ye,cY as er,bu as Lt,bv as sn,bh as Re,cZ as Yt,c_ as qt,bE as ln,c$ as Qe,d0 as tr,bI as nr,bi as rr,r as U,bF as ir,bw as lt,d1 as ar,d2 as or,d3 as sr,b6 as lr,d4 as cr,j as Ie}from"./index-g1XE6pF_.js";import{v as wt}from"./OrbitControls-BJ-0ksEH.js";import{u as Je,b as Et,e as ur,a as vr,d as fr,f as Ct}from"./events-b389eeca.esm-D2TWlYas.js";import{H as dr,G as hr}from"./decode-Bu3ubpmv.js";const cn=wt>=125?"uv1":"uv2";var Ae=Uint8Array,Ze=Uint16Array,Rt=Uint32Array,un=new Ae([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),vn=new Ae([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),pr=new Ae([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),fn=function(a,r){for(var i=new Ze(31),u=0;u<31;++u)i[u]=r+=1<<a[u-1];for(var s=new Rt(i[30]),u=1;u<30;++u)for(var v=i[u];v<i[u+1];++v)s[v]=v-i[u]<<5|u;return[i,s]},dn=fn(un,2),hn=dn[0],mr=dn[1];hn[28]=258,mr[258]=28;var gr=fn(vn,0),Er=gr[0],Mt=new Ze(32768);for(var J=0;J<32768;++J){var Ge=(J&43690)>>>1|(J&21845)<<1;Ge=(Ge&52428)>>>2|(Ge&13107)<<2,Ge=(Ge&61680)>>>4|(Ge&3855)<<4,Mt[J]=((Ge&65280)>>>8|(Ge&255)<<8)>>>1}var st=(function(a,r,i){for(var u=a.length,s=0,v=new Ze(r);s<u;++s)++v[a[s]-1];var d=new Ze(r);for(s=0;s<r;++s)d[s]=d[s-1]+v[s-1]<<1;var S;if(i){S=new Ze(1<<r);var g=15-r;for(s=0;s<u;++s)if(a[s])for(var _=s<<4|a[s],x=r-a[s],C=d[a[s]-1]++<<x,L=C|(1<<x)-1;C<=L;++C)S[Mt[C]>>>g]=_}else for(S=new Ze(u),s=0;s<u;++s)a[s]&&(S[s]=Mt[d[a[s]-1]++]>>>15-a[s]);return S}),ut=new Ae(288);for(var J=0;J<144;++J)ut[J]=8;for(var J=144;J<256;++J)ut[J]=9;for(var J=256;J<280;++J)ut[J]=7;for(var J=280;J<288;++J)ut[J]=8;var pn=new Ae(32);for(var J=0;J<32;++J)pn[J]=5;var wr=st(ut,9,1),Sr=st(pn,5,1),yt=function(a){for(var r=a[0],i=1;i<a.length;++i)a[i]>r&&(r=a[i]);return r},Ce=function(a,r,i){var u=r/8|0;return(a[u]|a[u+1]<<8)>>(r&7)&i},bt=function(a,r){var i=r/8|0;return(a[i]|a[i+1]<<8|a[i+2]<<16)>>(r&7)},_r=function(a){return(a/8|0)+(a&7&&1)},yr=function(a,r,i){(i==null||i>a.length)&&(i=a.length);var u=new(a instanceof Ze?Ze:a instanceof Rt?Rt:Ae)(i-r);return u.set(a.subarray(r,i)),u},br=function(a,r,i){var u=a.length;if(!u||i&&!i.l&&u<5)return r||new Ae(0);var s=!r||i,v=!i||i.i;i||(i={}),r||(r=new Ae(u*3));var d=function(W){var De=r.length;if(W>De){var ze=new Ae(Math.max(De*2,W));ze.set(r),r=ze}},S=i.f||0,g=i.p||0,_=i.b||0,x=i.l,C=i.d,L=i.m,H=i.n,ae=u*8;do{if(!x){i.f=S=Ce(a,g,1);var le=Ce(a,g+1,3);if(g+=3,le)if(le==1)x=wr,C=Sr,L=9,H=5;else if(le==2){var B=Ce(a,g,31)+257,Z=Ce(a,g+10,15)+4,Se=B+Ce(a,g+5,31)+1;g+=14;for(var de=new Ae(Se),ge=new Ae(19),y=0;y<Z;++y)ge[pr[y]]=Ce(a,g+y*3,7);g+=Z*3;for(var D=yt(ge),F=(1<<D)-1,X=st(ge,D,1),y=0;y<Se;){var z=X[Ce(a,g,F)];g+=z&15;var G=z>>>4;if(G<16)de[y++]=G;else{var k=0,R=0;for(G==16?(R=3+Ce(a,g,3),g+=2,k=de[y-1]):G==17?(R=3+Ce(a,g,7),g+=3):G==18&&(R=11+Ce(a,g,127),g+=7);R--;)de[y++]=k}}var Q=de.subarray(0,B),O=de.subarray(B);L=yt(Q),H=yt(O),x=st(Q,L,1),C=st(O,H,1)}else throw"invalid block type";else{var G=_r(g)+4,ne=a[G-4]|a[G-3]<<8,ie=G+ne;if(ie>u){if(v)throw"unexpected EOF";break}s&&d(_+ne),r.set(a.subarray(G,ie),_),i.b=_+=ne,i.p=g=ie*8;continue}if(g>ae){if(v)throw"unexpected EOF";break}}s&&d(_+131072);for(var Ue=(1<<L)-1,We=(1<<H)-1,xe=g;;xe=g){var k=x[bt(a,g)&Ue],q=k>>>4;if(g+=k&15,g>ae){if(v)throw"unexpected EOF";break}if(!k)throw"invalid length/literal";if(q<256)r[_++]=q;else if(q==256){xe=g,x=null;break}else{var Pe=q-254;if(q>264){var y=q-257,ee=un[y];Pe=Ce(a,g,(1<<ee)-1)+hn[y],g+=ee}var ce=C[bt(a,g)&We],Me=ce>>>4;if(!ce)throw"invalid distance";g+=ce&15;var O=Er[Me];if(Me>3){var ee=vn[Me];O+=bt(a,g)&(1<<ee)-1,g+=ee}if(g>ae){if(v)throw"unexpected EOF";break}s&&d(_+131072);for(var et=_+Pe;_<et;_+=4)r[_]=r[_-O],r[_+1]=r[_+1-O],r[_+2]=r[_+2-O],r[_+3]=r[_+3-O];_=et}}i.l=x,i.p=xe,i.b=_,x&&(S=1,i.m=L,i.d=C,i.n=H)}while(!S);return _==r.length?r:yr(r,0,_)},Ir=new Ae(0),Ar=function(a){if((a[0]&15)!=8||a[0]>>>4>7||(a[0]<<8|a[1])%31)throw"invalid zlib data";if(a[1]&32)throw"invalid zlib data: preset dictionaries not supported"};function dt(a,r){return br((Ar(a),a.subarray(2,-4)),r)}var Ur=typeof TextDecoder<"u"&&new TextDecoder,xr=0;try{Ur.decode(Ir,{stream:!0}),xr=1}catch{}const Cr=a=>a&&a.isCubeTexture;class Rr extends nn{constructor(r,i){var u,s;const v=Cr(r),S=((s=v?(u=r.image[0])==null?void 0:u.width:r.image.width)!=null?s:1024)/4,g=Math.floor(Math.log2(S)),_=Math.pow(2,g),x=3*Math.max(_,112),C=4*_,L=[v?"#define ENVMAP_TYPE_CUBE":"",`#define CUBEUV_TEXEL_WIDTH ${1/x}`,`#define CUBEUV_TEXEL_HEIGHT ${1/C}`,`#define CUBEUV_MAX_MIP ${g}.0`],H=`
        varying vec3 vWorldPosition;
        void main() 
        {
            vec4 worldPosition = ( modelMatrix * vec4( position, 1.0 ) );
            vWorldPosition = worldPosition.xyz;
            
            gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
        }
        `,ae=L.join(`
`)+`
        #define ENVMAP_TYPE_CUBE_UV
        varying vec3 vWorldPosition;
        uniform float radius;
        uniform float height;
        uniform float angle;
        #ifdef ENVMAP_TYPE_CUBE
            uniform samplerCube map;
        #else
            uniform sampler2D map;
        #endif
        // From: https://www.shadertoy.com/view/4tsBD7
        float diskIntersectWithBackFaceCulling( vec3 ro, vec3 rd, vec3 c, vec3 n, float r ) 
        {
            float d = dot ( rd, n );
            
            if( d > 0.0 ) { return 1e6; }
            
            vec3  o = ro - c;
            float t = - dot( n, o ) / d;
            vec3  q = o + rd * t;
            
            return ( dot( q, q ) < r * r ) ? t : 1e6;
        }
        // From: https://www.iquilezles.org/www/articles/intersectors/intersectors.htm
        float sphereIntersect( vec3 ro, vec3 rd, vec3 ce, float ra ) 
        {
            vec3 oc = ro - ce;
            float b = dot( oc, rd );
            float c = dot( oc, oc ) - ra * ra;
            float h = b * b - c;
            
            if( h < 0.0 ) { return -1.0; }
            
            h = sqrt( h );
            
            return - b + h;
        }
        vec3 project() 
        {
            vec3 p = normalize( vWorldPosition );
            vec3 camPos = cameraPosition;
            camPos.y -= height;
            float intersection = sphereIntersect( camPos, p, vec3( 0.0 ), radius );
            if( intersection > 0.0 ) {
                
                vec3 h = vec3( 0.0, - height, 0.0 );
                float intersection2 = diskIntersectWithBackFaceCulling( camPos, p, h, vec3( 0.0, 1.0, 0.0 ), radius );
                p = ( camPos + min( intersection, intersection2 ) * p ) / radius;
            } else {
                p = vec3( 0.0, 1.0, 0.0 );
            }
            return p;
        }
        #include <common>
        #include <cube_uv_reflection_fragment>
        void main() 
        {
            vec3 projectedWorldPosition = project();
            
            #ifdef ENVMAP_TYPE_CUBE
                vec3 outcolor = textureCube( map, projectedWorldPosition ).rgb;
            #else
                vec3 direction = normalize( projectedWorldPosition );
                vec2 uv = equirectUv( direction );
                vec3 outcolor = texture2D( map, uv ).rgb;
            #endif
            gl_FragColor = vec4( outcolor, 1.0 );
            #include <tonemapping_fragment>
            #include <${wt>=154?"colorspace_fragment":"encodings_fragment"}>
        }
        `,le={map:{value:r},height:{value:i?.height||15},radius:{value:i?.radius||100}},G=new qn(1,16),ne=new rn({uniforms:le,fragmentShader:ae,vertexShader:H,side:an});super(G,ne)}set radius(r){this.material.uniforms.radius.value=r}get radius(){return this.material.uniforms.radius.value}set height(r){this.material.uniforms.height.value=r}get height(){return this.material.uniforms.height.value}}class Mr extends on{constructor(r){super(r),this.type=Fe}parse(r){const d=function(y,D){switch(y){case 1:throw new Error("THREE.RGBELoader: Read Error: "+(D||""));case 2:throw new Error("THREE.RGBELoader: Write Error: "+(D||""));case 3:throw new Error("THREE.RGBELoader: Bad File Format: "+(D||""));default:case 4:throw new Error("THREE.RGBELoader: Memory Error: "+(D||""))}},C=function(y,D,F){D=D||1024;let z=y.pos,k=-1,R=0,Q="",O=String.fromCharCode.apply(null,new Uint16Array(y.subarray(z,z+128)));for(;0>(k=O.indexOf(`
`))&&R<D&&z<y.byteLength;)Q+=O,R+=O.length,z+=128,O+=String.fromCharCode.apply(null,new Uint16Array(y.subarray(z,z+128)));return-1<k?(y.pos+=R+k+1,Q+O.slice(0,k)):!1},L=function(y){const D=/^#\?(\S+)/,F=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,X=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,z=/^\s*FORMAT=(\S+)\s*$/,k=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,R={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0};let Q,O;for((y.pos>=y.byteLength||!(Q=C(y)))&&d(1,"no header found"),(O=Q.match(D))||d(3,"bad initial token"),R.valid|=1,R.programtype=O[1],R.string+=Q+`
`;Q=C(y),Q!==!1;){if(R.string+=Q+`
`,Q.charAt(0)==="#"){R.comments+=Q+`
`;continue}if((O=Q.match(F))&&(R.gamma=parseFloat(O[1])),(O=Q.match(X))&&(R.exposure=parseFloat(O[1])),(O=Q.match(z))&&(R.valid|=2,R.format=O[1]),(O=Q.match(k))&&(R.valid|=4,R.height=parseInt(O[1],10),R.width=parseInt(O[2],10)),R.valid&2&&R.valid&4)break}return R.valid&2||d(3,"missing format specifier"),R.valid&4||d(3,"missing image size specifier"),R},H=function(y,D,F){const X=D;if(X<8||X>32767||y[0]!==2||y[1]!==2||y[2]&128)return new Uint8Array(y);X!==(y[2]<<8|y[3])&&d(3,"wrong scanline width");const z=new Uint8Array(4*D*F);z.length||d(4,"unable to allocate buffer space");let k=0,R=0;const Q=4*X,O=new Uint8Array(4),Ue=new Uint8Array(Q);let We=F;for(;We>0&&R<y.byteLength;){R+4>y.byteLength&&d(1),O[0]=y[R++],O[1]=y[R++],O[2]=y[R++],O[3]=y[R++],(O[0]!=2||O[1]!=2||(O[2]<<8|O[3])!=X)&&d(3,"bad rgbe scanline format");let xe=0,q;for(;xe<Q&&R<y.byteLength;){q=y[R++];const ee=q>128;if(ee&&(q-=128),(q===0||xe+q>Q)&&d(3,"bad scanline data"),ee){const ce=y[R++];for(let Me=0;Me<q;Me++)Ue[xe++]=ce}else Ue.set(y.subarray(R,R+q),xe),xe+=q,R+=q}const Pe=X;for(let ee=0;ee<Pe;ee++){let ce=0;z[k]=Ue[ee+ce],ce+=X,z[k+1]=Ue[ee+ce],ce+=X,z[k+2]=Ue[ee+ce],ce+=X,z[k+3]=Ue[ee+ce],k+=4}We--}return z},ae=function(y,D,F,X){const z=y[D+3],k=Math.pow(2,z-128)/255;F[X+0]=y[D+0]*k,F[X+1]=y[D+1]*k,F[X+2]=y[D+2]*k,F[X+3]=1},le=function(y,D,F,X){const z=y[D+3],k=Math.pow(2,z-128)/255;F[X+0]=Ve.toHalfFloat(Math.min(y[D+0]*k,65504)),F[X+1]=Ve.toHalfFloat(Math.min(y[D+1]*k,65504)),F[X+2]=Ve.toHalfFloat(Math.min(y[D+2]*k,65504)),F[X+3]=Ve.toHalfFloat(1)},G=new Uint8Array(r);G.pos=0;const ne=L(G),ie=ne.width,B=ne.height,Z=H(G.subarray(G.pos),ie,B);let Se,de,ge;switch(this.type){case qe:ge=Z.length/4;const y=new Float32Array(ge*4);for(let F=0;F<ge;F++)ae(Z,F*4,y,F*4);Se=y,de=qe;break;case Fe:ge=Z.length/4;const D=new Uint16Array(ge*4);for(let F=0;F<ge;F++)le(Z,F*4,D,F*4);Se=D,de=Fe;break;default:throw new Error("THREE.RGBELoader: Unsupported type: "+this.type)}return{width:ie,height:B,data:Se,header:ne.string,gamma:ne.gamma,exposure:ne.exposure,type:de}}setDataType(r){return this.type=r,this}load(r,i,u,s){function v(d,S){switch(d.type){case qe:case Fe:"colorSpace"in d?d.colorSpace="srgb-linear":d.encoding=3e3,d.minFilter=gt,d.magFilter=gt,d.generateMipmaps=!1,d.flipY=!0;break}i&&i(d,S)}return super.load(r,v,u,s)}}const ot=wt>=152;class Lr extends on{constructor(r){super(r),this.type=Fe}parse(r){const D=Math.pow(2.7182818,2.2);function F(e,t){for(var n=0,o=0;o<65536;++o)(o==0||e[o>>3]&1<<(o&7))&&(t[n++]=o);for(var l=n-1;n<65536;)t[n++]=0;return l}function X(e){for(var t=0;t<16384;t++)e[t]={},e[t].len=0,e[t].lit=0,e[t].p=null}const z={l:0,c:0,lc:0};function k(e,t,n,o,l){for(;n<e;)t=t<<8|$t(o,l),n+=8;n-=e,z.l=t>>n&(1<<e)-1,z.c=t,z.lc=n}const R=new Array(59);function Q(e){for(var t=0;t<=58;++t)R[t]=0;for(var t=0;t<65537;++t)R[e[t]]+=1;for(var n=0,t=58;t>0;--t){var o=n+R[t]>>1;R[t]=n,n=o}for(var t=0;t<65537;++t){var l=e[t];l>0&&(e[t]=l|R[l]++<<6)}}function O(e,t,n,o,l,c,h){for(var f=n,E=0,m=0;l<=c;l++){if(f.value-n.value>o)return!1;k(6,E,m,e,f);var w=z.l;if(E=z.c,m=z.lc,h[l]=w,w==63){if(f.value-n.value>o)throw"Something wrong with hufUnpackEncTable";k(8,E,m,e,f);var p=z.l+6;if(E=z.c,m=z.lc,l+p>c+1)throw"Something wrong with hufUnpackEncTable";for(;p--;)h[l++]=0;l--}else if(w>=59){var p=w-59+2;if(l+p>c+1)throw"Something wrong with hufUnpackEncTable";for(;p--;)h[l++]=0;l--}}Q(h)}function Ue(e){return e&63}function We(e){return e>>6}function xe(e,t,n,o){for(;t<=n;t++){var l=We(e[t]),c=Ue(e[t]);if(l>>c)throw"Invalid table entry";if(c>14){var h=o[l>>c-14];if(h.len)throw"Invalid table entry";if(h.lit++,h.p){var f=h.p;h.p=new Array(h.lit);for(var E=0;E<h.lit-1;++E)h.p[E]=f[E]}else h.p=new Array(1);h.p[h.lit-1]=t}else if(c)for(var m=0,E=1<<14-c;E>0;E--){var h=o[(l<<14-c)+m];if(h.len||h.p)throw"Invalid table entry";h.len=c,h.lit=t,m++}}return!0}const q={c:0,lc:0};function Pe(e,t,n,o){e=e<<8|$t(n,o),t+=8,q.c=e,q.lc=t}const ee={c:0,lc:0};function ce(e,t,n,o,l,c,h,f,E,m){if(e==t){o<8&&(Pe(n,o,l,h),n=q.c,o=q.lc),o-=8;var w=n>>o,w=new Uint8Array([w])[0];if(E.value+w>m)return!1;for(var p=f[E.value-1];w-- >0;)f[E.value++]=p}else if(E.value<m)f[E.value++]=e;else return!1;ee.c=n,ee.lc=o}function Me(e){return e&65535}function et(e){var t=Me(e);return t>32767?t-65536:t}const W={a:0,b:0};function De(e,t){var n=et(e),o=et(t),l=o,c=n+(l&1)+(l>>1),h=c,f=c-l;W.a=h,W.b=f}function ze(e,t){var n=Me(e),o=Me(t),l=n-(o>>1)&65535,c=o+l-32768&65535;W.a=c,W.b=l}function Sn(e,t,n,o,l,c,h){for(var f=h<16384,E=n>l?l:n,m=1,w;m<=E;)m<<=1;for(m>>=1,w=m,m>>=1;m>=1;){for(var p=0,re=p+c*(l-w),I=c*m,A=c*w,M=o*m,T=o*w,j,V,oe,me;p<=re;p+=A){for(var Y=p,Le=p+o*(n-w);Y<=Le;Y+=T){var K=Y+M,se=Y+I,ke=se+M;f?(De(e[Y+t],e[se+t]),j=W.a,oe=W.b,De(e[K+t],e[ke+t]),V=W.a,me=W.b,De(j,V),e[Y+t]=W.a,e[K+t]=W.b,De(oe,me),e[se+t]=W.a,e[ke+t]=W.b):(ze(e[Y+t],e[se+t]),j=W.a,oe=W.b,ze(e[K+t],e[ke+t]),V=W.a,me=W.b,ze(j,V),e[Y+t]=W.a,e[K+t]=W.b,ze(oe,me),e[se+t]=W.a,e[ke+t]=W.b)}if(n&m){var se=Y+I;f?De(e[Y+t],e[se+t]):ze(e[Y+t],e[se+t]),j=W.a,e[se+t]=W.b,e[Y+t]=j}}if(l&m)for(var Y=p,Le=p+o*(n-w);Y<=Le;Y+=T){var K=Y+M;f?De(e[Y+t],e[K+t]):ze(e[Y+t],e[K+t]),j=W.a,e[K+t]=W.b,e[Y+t]=j}w=m,m>>=1}return p}function _n(e,t,n,o,l,c,h,f,E,m){for(var w=0,p=0,re=f,I=Math.trunc(l.value+(c+7)/8);l.value<I;)for(Pe(w,p,n,l),w=q.c,p=q.lc;p>=14;){var A=w>>p-14&16383,M=t[A];if(M.len)p-=M.len,ce(M.lit,h,w,p,n,o,l,E,m,re),w=ee.c,p=ee.lc;else{if(!M.p)throw"hufDecode issues";var T;for(T=0;T<M.lit;T++){for(var j=Ue(e[M.p[T]]);p<j&&l.value<I;)Pe(w,p,n,l),w=q.c,p=q.lc;if(p>=j&&We(e[M.p[T]])==(w>>p-j&(1<<j)-1)){p-=j,ce(M.p[T],h,w,p,n,o,l,E,m,re),w=ee.c,p=ee.lc;break}}if(T==M.lit)throw"hufDecode issues"}}var V=8-c&7;for(w>>=V,p-=V;p>0;){var M=t[w<<14-p&16383];if(M.len)p-=M.len,ce(M.lit,h,w,p,n,o,l,E,m,re),w=ee.c,p=ee.lc;else throw"hufDecode issues"}return!0}function Pt(e,t,n,o,l,c){var h={value:0},f=n.value,E=Ee(t,n),m=Ee(t,n);n.value+=4;var w=Ee(t,n);if(n.value+=4,E<0||E>=65537||m<0||m>=65537)throw"Something wrong with HUF_ENCSIZE";var p=new Array(65537),re=new Array(16384);X(re);var I=o-(n.value-f);if(O(e,t,n,I,E,m,p),w>8*(o-(n.value-f)))throw"Something wrong with hufUncompress";xe(p,E,m,re),_n(p,re,e,t,n,w,m,c,l,h)}function yn(e,t,n){for(var o=0;o<n;++o)t[o]=e[t[o]]}function Ht(e){for(var t=1;t<e.length;t++){var n=e[t-1]+e[t]-128;e[t]=n}}function Gt(e,t){for(var n=0,o=Math.floor((e.length+1)/2),l=0,c=e.length-1;!(l>c||(t[l++]=e[n++],l>c));)t[l++]=e[o++]}function Zt(e){for(var t=e.byteLength,n=new Array,o=0,l=new DataView(e);t>0;){var c=l.getInt8(o++);if(c<0){var h=-c;t-=h+1;for(var f=0;f<h;f++)n.push(l.getUint8(o++))}else{var h=c;t-=2;for(var E=l.getUint8(o++),f=0;f<h+1;f++)n.push(E)}}return n}function bn(e,t,n,o,l,c){var K=new DataView(c.buffer),h=n[e.idx[0]].width,f=n[e.idx[0]].height,E=3,m=Math.floor(h/8),w=Math.ceil(h/8),p=Math.ceil(f/8),re=h-(w-1)*8,I=f-(p-1)*8,A={value:0},M=new Array(E),T=new Array(E),j=new Array(E),V=new Array(E),oe=new Array(E);for(let $=0;$<E;++$)oe[$]=t[e.idx[$]],M[$]=$<1?0:M[$-1]+w*p,T[$]=new Float32Array(64),j[$]=new Uint16Array(64),V[$]=new Uint16Array(w*64);for(let $=0;$<p;++$){var me=8;$==p-1&&(me=I);var Y=8;for(let te=0;te<w;++te){te==w-1&&(Y=re);for(let P=0;P<E;++P)j[P].fill(0),j[P][0]=l[M[P]++],In(A,o,j[P]),An(j[P],T[P]),Un(T[P]);xn(T);for(let P=0;P<E;++P)Cn(T[P],V[P],te*64)}let pe=0;for(let te=0;te<E;++te){const P=n[e.idx[te]].type;for(let be=8*$;be<8*$+me;++be){pe=oe[te][be];for(let je=0;je<m;++je){const we=je*64+(be&7)*8;K.setUint16(pe+0*P,V[te][we+0],!0),K.setUint16(pe+2*P,V[te][we+1],!0),K.setUint16(pe+4*P,V[te][we+2],!0),K.setUint16(pe+6*P,V[te][we+3],!0),K.setUint16(pe+8*P,V[te][we+4],!0),K.setUint16(pe+10*P,V[te][we+5],!0),K.setUint16(pe+12*P,V[te][we+6],!0),K.setUint16(pe+14*P,V[te][we+7],!0),pe+=16*P}}if(m!=w)for(let be=8*$;be<8*$+me;++be){const je=oe[te][be]+8*m*2*P,we=m*64+(be&7)*8;for(let He=0;He<Y;++He)K.setUint16(je+He*2*P,V[te][we+He],!0)}}}for(var Le=new Uint16Array(h),K=new DataView(c.buffer),se=0;se<E;++se){n[e.idx[se]].decoded=!0;var ke=n[e.idx[se]].type;if(n[se].type==2)for(var at=0;at<f;++at){const $=oe[se][at];for(var ye=0;ye<h;++ye)Le[ye]=K.getUint16($+ye*2*ke,!0);for(var ye=0;ye<h;++ye)K.setFloat32($+ye*2*ke,b(Le[ye]),!0)}}}function In(e,t,n){for(var o,l=1;l<64;)o=t[e.value],o==65280?l=64:o>>8==255?l+=o&255:(n[l]=o,l++),e.value++}function An(e,t){t[0]=b(e[0]),t[1]=b(e[1]),t[2]=b(e[5]),t[3]=b(e[6]),t[4]=b(e[14]),t[5]=b(e[15]),t[6]=b(e[27]),t[7]=b(e[28]),t[8]=b(e[2]),t[9]=b(e[4]),t[10]=b(e[7]),t[11]=b(e[13]),t[12]=b(e[16]),t[13]=b(e[26]),t[14]=b(e[29]),t[15]=b(e[42]),t[16]=b(e[3]),t[17]=b(e[8]),t[18]=b(e[12]),t[19]=b(e[17]),t[20]=b(e[25]),t[21]=b(e[30]),t[22]=b(e[41]),t[23]=b(e[43]),t[24]=b(e[9]),t[25]=b(e[11]),t[26]=b(e[18]),t[27]=b(e[24]),t[28]=b(e[31]),t[29]=b(e[40]),t[30]=b(e[44]),t[31]=b(e[53]),t[32]=b(e[10]),t[33]=b(e[19]),t[34]=b(e[23]),t[35]=b(e[32]),t[36]=b(e[39]),t[37]=b(e[45]),t[38]=b(e[52]),t[39]=b(e[54]),t[40]=b(e[20]),t[41]=b(e[22]),t[42]=b(e[33]),t[43]=b(e[38]),t[44]=b(e[46]),t[45]=b(e[51]),t[46]=b(e[55]),t[47]=b(e[60]),t[48]=b(e[21]),t[49]=b(e[34]),t[50]=b(e[37]),t[51]=b(e[47]),t[52]=b(e[50]),t[53]=b(e[56]),t[54]=b(e[59]),t[55]=b(e[61]),t[56]=b(e[35]),t[57]=b(e[36]),t[58]=b(e[48]),t[59]=b(e[49]),t[60]=b(e[57]),t[61]=b(e[58]),t[62]=b(e[62]),t[63]=b(e[63])}function Un(e){const t=.5*Math.cos(.7853975),n=.5*Math.cos(3.14159/16),o=.5*Math.cos(3.14159/8),l=.5*Math.cos(3*3.14159/16),c=.5*Math.cos(5*3.14159/16),h=.5*Math.cos(3*3.14159/8),f=.5*Math.cos(7*3.14159/16);for(var E=new Array(4),m=new Array(4),w=new Array(4),p=new Array(4),re=0;re<8;++re){var I=re*8;E[0]=o*e[I+2],E[1]=h*e[I+2],E[2]=o*e[I+6],E[3]=h*e[I+6],m[0]=n*e[I+1]+l*e[I+3]+c*e[I+5]+f*e[I+7],m[1]=l*e[I+1]-f*e[I+3]-n*e[I+5]-c*e[I+7],m[2]=c*e[I+1]-n*e[I+3]+f*e[I+5]+l*e[I+7],m[3]=f*e[I+1]-c*e[I+3]+l*e[I+5]-n*e[I+7],w[0]=t*(e[I+0]+e[I+4]),w[3]=t*(e[I+0]-e[I+4]),w[1]=E[0]+E[3],w[2]=E[1]-E[2],p[0]=w[0]+w[1],p[1]=w[3]+w[2],p[2]=w[3]-w[2],p[3]=w[0]-w[1],e[I+0]=p[0]+m[0],e[I+1]=p[1]+m[1],e[I+2]=p[2]+m[2],e[I+3]=p[3]+m[3],e[I+4]=p[3]-m[3],e[I+5]=p[2]-m[2],e[I+6]=p[1]-m[1],e[I+7]=p[0]-m[0]}for(var A=0;A<8;++A)E[0]=o*e[16+A],E[1]=h*e[16+A],E[2]=o*e[48+A],E[3]=h*e[48+A],m[0]=n*e[8+A]+l*e[24+A]+c*e[40+A]+f*e[56+A],m[1]=l*e[8+A]-f*e[24+A]-n*e[40+A]-c*e[56+A],m[2]=c*e[8+A]-n*e[24+A]+f*e[40+A]+l*e[56+A],m[3]=f*e[8+A]-c*e[24+A]+l*e[40+A]-n*e[56+A],w[0]=t*(e[A]+e[32+A]),w[3]=t*(e[A]-e[32+A]),w[1]=E[0]+E[3],w[2]=E[1]-E[2],p[0]=w[0]+w[1],p[1]=w[3]+w[2],p[2]=w[3]-w[2],p[3]=w[0]-w[1],e[0+A]=p[0]+m[0],e[8+A]=p[1]+m[1],e[16+A]=p[2]+m[2],e[24+A]=p[3]+m[3],e[32+A]=p[3]-m[3],e[40+A]=p[2]-m[2],e[48+A]=p[1]-m[1],e[56+A]=p[0]-m[0]}function xn(e){for(var t=0;t<64;++t){var n=e[0][t],o=e[1][t],l=e[2][t];e[0][t]=n+1.5747*l,e[1][t]=n-.1873*o-.4682*l,e[2][t]=n+1.8556*o}}function Cn(e,t,n){for(var o=0;o<64;++o)t[n+o]=Ve.toHalfFloat(Rn(e[o]))}function Rn(e){return e<=1?Math.sign(e)*Math.pow(Math.abs(e),2.2):Math.sign(e)*Math.pow(D,Math.abs(e)-1)}function Wt(e){return new DataView(e.array.buffer,e.offset.value,e.size)}function Mn(e){var t=e.viewer.buffer.slice(e.offset.value,e.offset.value+e.size),n=new Uint8Array(Zt(t)),o=new Uint8Array(n.length);return Ht(n),Gt(n,o),new DataView(o.buffer)}function _t(e){var t=e.array.slice(e.offset.value,e.offset.value+e.size),n=dt(t),o=new Uint8Array(n.length);return Ht(n),Gt(n,o),new DataView(o.buffer)}function Ln(e){for(var t=e.viewer,n={value:e.offset.value},o=new Uint16Array(e.width*e.scanlineBlockSize*(e.channels*e.type)),l=new Uint8Array(8192),c=0,h=new Array(e.channels),f=0;f<e.channels;f++)h[f]={},h[f].start=c,h[f].end=h[f].start,h[f].nx=e.width,h[f].ny=e.lines,h[f].size=e.type,c+=h[f].nx*h[f].ny*h[f].size;var E=nt(t,n),m=nt(t,n);if(m>=8192)throw"Something is wrong with PIZ_COMPRESSION BITMAP_SIZE";if(E<=m)for(var f=0;f<m-E+1;f++)l[f+E]=Xe(t,n);var w=new Uint16Array(65536),p=F(l,w),re=Ee(t,n);Pt(e.array,t,n,re,o,c);for(var f=0;f<e.channels;++f)for(var I=h[f],A=0;A<h[f].size;++A)Sn(o,I.start+A,I.nx,I.size,I.ny,I.nx*I.size,p);yn(w,o,c);for(var M=0,T=new Uint8Array(o.buffer.byteLength),j=0;j<e.lines;j++)for(var V=0;V<e.channels;V++){var I=h[V],oe=I.nx*I.size,me=new Uint8Array(o.buffer,I.end*2,oe*2);T.set(me,M),M+=oe*2,I.end+=oe}return new DataView(T.buffer)}function Tn(e){var t=e.array.slice(e.offset.value,e.offset.value+e.size),n=dt(t);const o=e.lines*e.channels*e.width,l=e.type==1?new Uint16Array(o):new Uint32Array(o);let c=0,h=0;const f=new Array(4);for(let E=0;E<e.lines;E++)for(let m=0;m<e.channels;m++){let w=0;switch(e.type){case 1:f[0]=c,f[1]=f[0]+e.width,c=f[1]+e.width;for(let p=0;p<e.width;++p){const re=n[f[0]++]<<8|n[f[1]++];w+=re,l[h]=w,h++}break;case 2:f[0]=c,f[1]=f[0]+e.width,f[2]=f[1]+e.width,c=f[2]+e.width;for(let p=0;p<e.width;++p){const re=n[f[0]++]<<24|n[f[1]++]<<16|n[f[2]++]<<8;w+=re,l[h]=w,h++}break}}return new DataView(l.buffer)}function jt(e){var t=e.viewer,n={value:e.offset.value},o=new Uint8Array(e.width*e.lines*(e.channels*e.type*2)),l={version:_e(t,n),unknownUncompressedSize:_e(t,n),unknownCompressedSize:_e(t,n),acCompressedSize:_e(t,n),dcCompressedSize:_e(t,n),rleCompressedSize:_e(t,n),rleUncompressedSize:_e(t,n),rleRawSize:_e(t,n),totalAcUncompressedCount:_e(t,n),totalDcUncompressedCount:_e(t,n),acCompression:_e(t,n)};if(l.version<2)throw"EXRLoader.parse: "+it.compression+" version "+l.version+" is unsupported";for(var c=new Array,h=nt(t,n)-2;h>0;){var f=vt(t.buffer,n),E=Xe(t,n),m=E>>2&3,w=(E>>4)-1,p=new Int8Array([w])[0],re=Xe(t,n);c.push({name:f,index:p,type:re,compression:m}),h-=f.length+3}for(var I=it.channels,A=new Array(e.channels),M=0;M<e.channels;++M){var T=A[M]={},j=I[M];T.name=j.name,T.compression=0,T.decoded=!1,T.type=j.pixelType,T.pLinear=j.pLinear,T.width=e.width,T.height=e.lines}for(var V={idx:new Array(3)},oe=0;oe<e.channels;++oe)for(var T=A[oe],M=0;M<c.length;++M){var me=c[M];T.name==me.name&&(T.compression=me.compression,me.index>=0&&(V.idx[me.index]=oe),T.offset=oe)}if(l.acCompressedSize>0)switch(l.acCompression){case 0:var K=new Uint16Array(l.totalAcUncompressedCount);Pt(e.array,t,n,l.acCompressedSize,K,l.totalAcUncompressedCount);break;case 1:var Y=e.array.slice(n.value,n.value+l.totalAcUncompressedCount),Le=dt(Y),K=new Uint16Array(Le.buffer);n.value+=l.totalAcUncompressedCount;break}if(l.dcCompressedSize>0){var se={array:e.array,offset:n,size:l.dcCompressedSize},ke=new Uint16Array(_t(se).buffer);n.value+=l.dcCompressedSize}if(l.rleRawSize>0){var Y=e.array.slice(n.value,n.value+l.rleCompressedSize),Le=dt(Y),at=Zt(Le.buffer);n.value+=l.rleCompressedSize}for(var ye=0,$=new Array(A.length),M=0;M<$.length;++M)$[M]=new Array;for(var pe=0;pe<e.lines;++pe)for(var te=0;te<A.length;++te)$[te].push(ye),ye+=A[te].width*e.type*2;bn(V,$,A,K,ke,o);for(var M=0;M<A.length;++M){var T=A[M];if(!T.decoded)switch(T.compression){case 2:for(var P=0,be=0,pe=0;pe<e.lines;++pe){for(var je=$[M][P],we=0;we<T.width;++we){for(var He=0;He<2*T.type;++He)o[je++]=at[be+He*T.width*T.height];be++}P++}break;default:throw"EXRLoader.parse: unsupported channel compression"}}return new DataView(o.buffer)}function vt(e,t){for(var n=new Uint8Array(e),o=0;n[t.value+o]!=0;)o+=1;var l=new TextDecoder().decode(n.slice(t.value,t.value+o));return t.value=t.value+o+1,l}function Bn(e,t,n){var o=new TextDecoder().decode(new Uint8Array(e).slice(t.value,t.value+n));return t.value=t.value+n,o}function On(e,t){var n=tt(e,t),o=Ee(e,t);return[n,o]}function Nn(e,t){var n=Ee(e,t),o=Ee(e,t);return[n,o]}function tt(e,t){var n=e.getInt32(t.value,!0);return t.value=t.value+4,n}function Ee(e,t){var n=e.getUint32(t.value,!0);return t.value=t.value+4,n}function $t(e,t){var n=e[t.value];return t.value=t.value+1,n}function Xe(e,t){var n=e.getUint8(t.value);return t.value=t.value+1,n}const _e=function(e,t){let n;return"getBigInt64"in DataView.prototype?n=Number(e.getBigInt64(t.value,!0)):n=e.getUint32(t.value+4,!0)+Number(e.getUint32(t.value,!0)<<32),t.value+=8,n};function he(e,t){var n=e.getFloat32(t.value,!0);return t.value+=4,n}function Dn(e,t){return Ve.toHalfFloat(he(e,t))}function b(e){var t=(e&31744)>>10,n=e&1023;return(e>>15?-1:1)*(t?t===31?n?NaN:1/0:Math.pow(2,t-15)*(1+n/1024):6103515625e-14*(n/1024))}function nt(e,t){var n=e.getUint16(t.value,!0);return t.value+=2,n}function zn(e,t){return b(nt(e,t))}function kn(e,t,n,o){for(var l=n.value,c=[];n.value<l+o-1;){var h=vt(t,n),f=tt(e,n),E=Xe(e,n);n.value+=3;var m=tt(e,n),w=tt(e,n);c.push({name:h,pixelType:f,pLinear:E,xSampling:m,ySampling:w})}return n.value+=1,c}function Fn(e,t){var n=he(e,t),o=he(e,t),l=he(e,t),c=he(e,t),h=he(e,t),f=he(e,t),E=he(e,t),m=he(e,t);return{redX:n,redY:o,greenX:l,greenY:c,blueX:h,blueY:f,whiteX:E,whiteY:m}}function Pn(e,t){var n=["NO_COMPRESSION","RLE_COMPRESSION","ZIPS_COMPRESSION","ZIP_COMPRESSION","PIZ_COMPRESSION","PXR24_COMPRESSION","B44_COMPRESSION","B44A_COMPRESSION","DWAA_COMPRESSION","DWAB_COMPRESSION"],o=Xe(e,t);return n[o]}function Hn(e,t){var n=Ee(e,t),o=Ee(e,t),l=Ee(e,t),c=Ee(e,t);return{xMin:n,yMin:o,xMax:l,yMax:c}}function Gn(e,t){var n=["INCREASING_Y"],o=Xe(e,t);return n[o]}function Zn(e,t){var n=he(e,t),o=he(e,t);return[n,o]}function Wn(e,t){var n=he(e,t),o=he(e,t),l=he(e,t);return[n,o,l]}function jn(e,t,n,o,l){if(o==="string"||o==="stringvector"||o==="iccProfile")return Bn(t,n,l);if(o==="chlist")return kn(e,t,n,l);if(o==="chromaticities")return Fn(e,n);if(o==="compression")return Pn(e,n);if(o==="box2i")return Hn(e,n);if(o==="lineOrder")return Gn(e,n);if(o==="float")return he(e,n);if(o==="v2f")return Zn(e,n);if(o==="v3f")return Wn(e,n);if(o==="int")return tt(e,n);if(o==="rational")return On(e,n);if(o==="timecode")return Nn(e,n);if(o==="preview")return n.value+=l,"skipped";n.value+=l}function $n(e,t,n){const o={};if(e.getUint32(0,!0)!=20000630)throw"THREE.EXRLoader: provided file doesn't appear to be in OpenEXR format.";o.version=e.getUint8(4);const l=e.getUint8(5);o.spec={singleTile:!!(l&2),longName:!!(l&4),deepFormat:!!(l&8),multiPart:!!(l&16)},n.value=8;for(var c=!0;c;){var h=vt(t,n);if(h==0)c=!1;else{var f=vt(t,n),E=Ee(e,n),m=jn(e,t,n,f,E);m===void 0?console.warn(`EXRLoader.parse: skipped unknown header attribute type '${f}'.`):o[h]=m}}if((l&-5)!=0)throw console.error("EXRHeader:",o),"THREE.EXRLoader: provided file is currently unsupported.";return o}function Xn(e,t,n,o,l){const c={size:0,viewer:t,array:n,offset:o,width:e.dataWindow.xMax-e.dataWindow.xMin+1,height:e.dataWindow.yMax-e.dataWindow.yMin+1,channels:e.channels.length,bytesPerLine:null,lines:null,inputSize:null,type:e.channels[0].pixelType,uncompress:null,getter:null,format:null,[ot?"colorSpace":"encoding"]:null};switch(e.compression){case"NO_COMPRESSION":c.lines=1,c.uncompress=Wt;break;case"RLE_COMPRESSION":c.lines=1,c.uncompress=Mn;break;case"ZIPS_COMPRESSION":c.lines=1,c.uncompress=_t;break;case"ZIP_COMPRESSION":c.lines=16,c.uncompress=_t;break;case"PIZ_COMPRESSION":c.lines=32,c.uncompress=Ln;break;case"PXR24_COMPRESSION":c.lines=16,c.uncompress=Tn;break;case"DWAA_COMPRESSION":c.lines=32,c.uncompress=jt;break;case"DWAB_COMPRESSION":c.lines=256,c.uncompress=jt;break;default:throw"EXRLoader.parse: "+e.compression+" is unsupported"}if(c.scanlineBlockSize=c.lines,c.type==1)switch(l){case qe:c.getter=zn,c.inputSize=2;break;case Fe:c.getter=nt,c.inputSize=2;break}else if(c.type==2)switch(l){case qe:c.getter=he,c.inputSize=4;break;case Fe:c.getter=Dn,c.inputSize=4}else throw"EXRLoader.parse: unsupported pixelType "+c.type+" for "+e.compression+".";c.blockCount=(e.dataWindow.yMax+1)/c.scanlineBlockSize;for(var h=0;h<c.blockCount;h++)_e(t,o);c.outputChannels=c.channels==3?4:c.channels;const f=c.width*c.height*c.outputChannels;switch(l){case qe:c.byteArray=new Float32Array(f),c.channels<c.outputChannels&&c.byteArray.fill(1,0,f);break;case Fe:c.byteArray=new Uint16Array(f),c.channels<c.outputChannels&&c.byteArray.fill(15360,0,f);break;default:console.error("THREE.EXRLoader: unsupported type: ",l);break}return c.bytesPerLine=c.width*c.inputSize*c.channels,c.outputChannels==4?c.format=Kn:c.format=Jn,ot?c.colorSpace="srgb-linear":c.encoding=3e3,c}const ft=new DataView(r),Vn=new Uint8Array(r),rt={value:0},it=$n(ft,r,rt),N=Xn(it,ft,Vn,rt,this.type),Xt={value:0},Yn={R:0,G:1,B:2,A:3,Y:0};for(let e=0;e<N.height/N.scanlineBlockSize;e++){const t=Ee(ft,rt);N.size=Ee(ft,rt),N.lines=t+N.scanlineBlockSize>N.height?N.height-t:N.scanlineBlockSize;const o=N.size<N.lines*N.bytesPerLine?N.uncompress(N):Wt(N);rt.value+=N.size;for(let l=0;l<N.scanlineBlockSize;l++){const c=l+e*N.scanlineBlockSize;if(c>=N.height)break;for(let h=0;h<N.channels;h++){const f=Yn[it.channels[h].name];for(let E=0;E<N.width;E++){Xt.value=(l*(N.channels*N.width)+h*N.width+E)*N.inputSize;const m=(N.height-1-c)*(N.width*N.outputChannels)+E*N.outputChannels+f;N.byteArray[m]=N.getter(o,Xt)}}}}return{header:it,width:N.width,height:N.height,data:N.byteArray,format:N.format,[ot?"colorSpace":"encoding"]:N[ot?"colorSpace":"encoding"],type:this.type}}setDataType(r){return this.type=r,this}load(r,i,u,s){function v(d,S){ot?d.colorSpace=S.colorSpace:d.encoding=S.encoding,d.minFilter=gt,d.magFilter=gt,d.generateMipmaps=!1,d.flipY=!1,i&&i(d,S)}return super.load(r,v,u,s)}}const Kt=new Lt,ht=new Re;class Tt extends Qn{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";const r=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],i=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],u=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(u),this.setAttribute("position",new Vt(r,3)),this.setAttribute("uv",new Vt(i,2))}applyMatrix4(r){const i=this.attributes.instanceStart,u=this.attributes.instanceEnd;return i!==void 0&&(i.applyMatrix4(r),u.applyMatrix4(r),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(r){let i;r instanceof Float32Array?i=r:Array.isArray(r)&&(i=new Float32Array(r));const u=new xt(i,6,1);return this.setAttribute("instanceStart",new Ye(u,3,0)),this.setAttribute("instanceEnd",new Ye(u,3,3)),this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(r,i=3){let u;r instanceof Float32Array?u=r:Array.isArray(r)&&(u=new Float32Array(r));const s=new xt(u,i*2,1);return this.setAttribute("instanceColorStart",new Ye(s,i,0)),this.setAttribute("instanceColorEnd",new Ye(s,i,i)),this}fromWireframeGeometry(r){return this.setPositions(r.attributes.position.array),this}fromEdgesGeometry(r){return this.setPositions(r.attributes.position.array),this}fromMesh(r){return this.fromWireframeGeometry(new er(r.geometry)),this}fromLineSegments(r){const i=r.geometry;return this.setPositions(i.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Lt);const r=this.attributes.instanceStart,i=this.attributes.instanceEnd;r!==void 0&&i!==void 0&&(this.boundingBox.setFromBufferAttribute(r),Kt.setFromBufferAttribute(i),this.boundingBox.union(Kt))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new sn),this.boundingBox===null&&this.computeBoundingBox();const r=this.attributes.instanceStart,i=this.attributes.instanceEnd;if(r!==void 0&&i!==void 0){const u=this.boundingSphere.center;this.boundingBox.getCenter(u);let s=0;for(let v=0,d=r.count;v<d;v++)ht.fromBufferAttribute(r,v),s=Math.max(s,u.distanceToSquared(ht)),ht.fromBufferAttribute(i,v),s=Math.max(s,u.distanceToSquared(ht));this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}applyMatrix(r){return console.warn("THREE.LineSegmentsGeometry: applyMatrix() has been renamed to applyMatrix4()."),this.applyMatrix4(r)}}class mn extends Tt{constructor(){super(),this.isLineGeometry=!0,this.type="LineGeometry"}setPositions(r){const i=r.length-3,u=new Float32Array(2*i);for(let s=0;s<i;s+=3)u[2*s]=r[s],u[2*s+1]=r[s+1],u[2*s+2]=r[s+2],u[2*s+3]=r[s+3],u[2*s+4]=r[s+4],u[2*s+5]=r[s+5];return super.setPositions(u),this}setColors(r,i=3){const u=r.length-i,s=new Float32Array(2*u);if(i===3)for(let v=0;v<u;v+=i)s[2*v]=r[v],s[2*v+1]=r[v+1],s[2*v+2]=r[v+2],s[2*v+3]=r[v+3],s[2*v+4]=r[v+4],s[2*v+5]=r[v+5];else for(let v=0;v<u;v+=i)s[2*v]=r[v],s[2*v+1]=r[v+1],s[2*v+2]=r[v+2],s[2*v+3]=r[v+3],s[2*v+4]=r[v+4],s[2*v+5]=r[v+5],s[2*v+6]=r[v+6],s[2*v+7]=r[v+7];return super.setColors(s,i),this}fromLine(r){const i=r.geometry;return this.setPositions(i.attributes.position.array),this}}class Bt extends rn{constructor(r){super({type:"LineMaterial",uniforms:Yt.clone(Yt.merge([qt.common,qt.fog,{worldUnits:{value:1},linewidth:{value:1},resolution:{value:new ln(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}}])),vertexShader:`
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
					#include <${wt>=154?"colorspace_fragment":"encodings_fragment"}>
					#include <fog_fragment>
					#include <premultiplied_alpha_fragment>

				}
			`,clipping:!0}),this.isLineMaterial=!0,this.onBeforeCompile=function(){this.transparent?this.defines.USE_LINE_COLOR_ALPHA="1":delete this.defines.USE_LINE_COLOR_ALPHA},Object.defineProperties(this,{color:{enumerable:!0,get:function(){return this.uniforms.diffuse.value},set:function(i){this.uniforms.diffuse.value=i}},worldUnits:{enumerable:!0,get:function(){return"WORLD_UNITS"in this.defines},set:function(i){i===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}},linewidth:{enumerable:!0,get:function(){return this.uniforms.linewidth.value},set:function(i){this.uniforms.linewidth.value=i}},dashed:{enumerable:!0,get:function(){return"USE_DASH"in this.defines},set(i){!!i!="USE_DASH"in this.defines&&(this.needsUpdate=!0),i===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}},dashScale:{enumerable:!0,get:function(){return this.uniforms.dashScale.value},set:function(i){this.uniforms.dashScale.value=i}},dashSize:{enumerable:!0,get:function(){return this.uniforms.dashSize.value},set:function(i){this.uniforms.dashSize.value=i}},dashOffset:{enumerable:!0,get:function(){return this.uniforms.dashOffset.value},set:function(i){this.uniforms.dashOffset.value=i}},gapSize:{enumerable:!0,get:function(){return this.uniforms.gapSize.value},set:function(i){this.uniforms.gapSize.value=i}},opacity:{enumerable:!0,get:function(){return this.uniforms.opacity.value},set:function(i){this.uniforms.opacity.value=i}},resolution:{enumerable:!0,get:function(){return this.uniforms.resolution.value},set:function(i){this.uniforms.resolution.value.copy(i)}},alphaToCoverage:{enumerable:!0,get:function(){return"USE_ALPHA_TO_COVERAGE"in this.defines},set:function(i){!!i!="USE_ALPHA_TO_COVERAGE"in this.defines&&(this.needsUpdate=!0),i===!0?(this.defines.USE_ALPHA_TO_COVERAGE="",this.extensions.derivatives=!0):(delete this.defines.USE_ALPHA_TO_COVERAGE,this.extensions.derivatives=!1)}}}),this.setValues(r)}}const It=new Qe,Jt=new Re,Qt=new Re,ue=new Qe,ve=new Qe,Te=new Qe,At=new Re,Ut=new nr,fe=new tr,en=new Re,pt=new Lt,mt=new sn,Be=new Qe;let Ne,$e;function tn(a,r,i){return Be.set(0,0,-r,1).applyMatrix4(a.projectionMatrix),Be.multiplyScalar(1/Be.w),Be.x=$e/i.width,Be.y=$e/i.height,Be.applyMatrix4(a.projectionMatrixInverse),Be.multiplyScalar(1/Be.w),Math.abs(Math.max(Be.x,Be.y))}function Tr(a,r){const i=a.matrixWorld,u=a.geometry,s=u.attributes.instanceStart,v=u.attributes.instanceEnd,d=Math.min(u.instanceCount,s.count);for(let S=0,g=d;S<g;S++){fe.start.fromBufferAttribute(s,S),fe.end.fromBufferAttribute(v,S),fe.applyMatrix4(i);const _=new Re,x=new Re;Ne.distanceSqToSegment(fe.start,fe.end,x,_),x.distanceTo(_)<$e*.5&&r.push({point:x,pointOnLine:_,distance:Ne.origin.distanceTo(x),object:a,face:null,faceIndex:S,uv:null,[cn]:null})}}function Br(a,r,i){const u=r.projectionMatrix,v=a.material.resolution,d=a.matrixWorld,S=a.geometry,g=S.attributes.instanceStart,_=S.attributes.instanceEnd,x=Math.min(S.instanceCount,g.count),C=-r.near;Ne.at(1,Te),Te.w=1,Te.applyMatrix4(r.matrixWorldInverse),Te.applyMatrix4(u),Te.multiplyScalar(1/Te.w),Te.x*=v.x/2,Te.y*=v.y/2,Te.z=0,At.copy(Te),Ut.multiplyMatrices(r.matrixWorldInverse,d);for(let L=0,H=x;L<H;L++){if(ue.fromBufferAttribute(g,L),ve.fromBufferAttribute(_,L),ue.w=1,ve.w=1,ue.applyMatrix4(Ut),ve.applyMatrix4(Ut),ue.z>C&&ve.z>C)continue;if(ue.z>C){const B=ue.z-ve.z,Z=(ue.z-C)/B;ue.lerp(ve,Z)}else if(ve.z>C){const B=ve.z-ue.z,Z=(ve.z-C)/B;ve.lerp(ue,Z)}ue.applyMatrix4(u),ve.applyMatrix4(u),ue.multiplyScalar(1/ue.w),ve.multiplyScalar(1/ve.w),ue.x*=v.x/2,ue.y*=v.y/2,ve.x*=v.x/2,ve.y*=v.y/2,fe.start.copy(ue),fe.start.z=0,fe.end.copy(ve),fe.end.z=0;const le=fe.closestPointToPointParameter(At,!0);fe.at(le,en);const G=rr.lerp(ue.z,ve.z,le),ne=G>=-1&&G<=1,ie=At.distanceTo(en)<$e*.5;if(ne&&ie){fe.start.fromBufferAttribute(g,L),fe.end.fromBufferAttribute(_,L),fe.start.applyMatrix4(d),fe.end.applyMatrix4(d);const B=new Re,Z=new Re;Ne.distanceSqToSegment(fe.start,fe.end,Z,B),i.push({point:Z,pointOnLine:B,distance:Ne.origin.distanceTo(Z),object:a,face:null,faceIndex:L,uv:null,[cn]:null})}}}class gn extends nn{constructor(r=new Tt,i=new Bt({color:Math.random()*16777215})){super(r,i),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){const r=this.geometry,i=r.attributes.instanceStart,u=r.attributes.instanceEnd,s=new Float32Array(2*i.count);for(let d=0,S=0,g=i.count;d<g;d++,S+=2)Jt.fromBufferAttribute(i,d),Qt.fromBufferAttribute(u,d),s[S]=S===0?0:s[S-1],s[S+1]=s[S]+Jt.distanceTo(Qt);const v=new xt(s,2,1);return r.setAttribute("instanceDistanceStart",new Ye(v,1,0)),r.setAttribute("instanceDistanceEnd",new Ye(v,1,1)),this}raycast(r,i){const u=this.material.worldUnits,s=r.camera;s===null&&!u&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');const v=r.params.Line2!==void 0&&r.params.Line2.threshold||0;Ne=r.ray;const d=this.matrixWorld,S=this.geometry,g=this.material;$e=g.linewidth+v,S.boundingSphere===null&&S.computeBoundingSphere(),mt.copy(S.boundingSphere).applyMatrix4(d);let _;if(u)_=$e*.5;else{const C=Math.max(s.near,mt.distanceToPoint(Ne.origin));_=tn(s,C,g.resolution)}if(mt.radius+=_,Ne.intersectsSphere(mt)===!1)return;S.boundingBox===null&&S.computeBoundingBox(),pt.copy(S.boundingBox).applyMatrix4(d);let x;if(u)x=$e*.5;else{const C=Math.max(s.near,pt.distanceToPoint(Ne.origin));x=tn(s,C,g.resolution)}pt.expandByScalar(x),Ne.intersectsBox(pt)!==!1&&(u?Tr(this,i):Br(this,s,i))}onBeforeRender(r){const i=this.material.uniforms;i&&i.resolution&&(r.getViewport(It),this.material.uniforms.resolution.value.set(It.z,It.w))}}class Or extends gn{constructor(r=new mn,i=new Bt({color:Math.random()*16777215})){super(r,i),this.isLine2=!0,this.type="Line2"}}const $r=U.forwardRef(function({points:r,color:i=16777215,vertexColors:u,linewidth:s,lineWidth:v,segments:d,dashed:S,...g},_){var x,C;const L=Je(ne=>ne.size),H=U.useMemo(()=>d?new gn:new Or,[d]),[ae]=U.useState(()=>new Bt),le=(u==null||(x=u[0])==null?void 0:x.length)===4?4:3,G=U.useMemo(()=>{const ne=d?new Tt:new mn,ie=r.map(B=>{const Z=Array.isArray(B);return B instanceof Re||B instanceof Qe?[B.x,B.y,B.z]:B instanceof ln?[B.x,B.y,0]:Z&&B.length===3?[B[0],B[1],B[2]]:Z&&B.length===2?[B[0],B[1],0]:B});if(ne.setPositions(ie.flat()),u){i=16777215;const B=u.map(Z=>Z instanceof ir?Z.toArray():Z);ne.setColors(B.flat(),le)}return ne},[r,d,u,le]);return U.useLayoutEffect(()=>{H.computeLineDistances()},[r,H]),U.useLayoutEffect(()=>{S?ae.defines.USE_DASH="":delete ae.defines.USE_DASH,ae.needsUpdate=!0},[S,ae]),U.useEffect(()=>()=>{G.dispose(),ae.dispose()},[G]),U.createElement("primitive",lt({object:H,ref:_},g),U.createElement("primitive",{object:G,attach:"geometry"}),U.createElement("primitive",lt({object:ae,attach:"material",color:i,vertexColors:!!u,resolution:[L.width,L.height],linewidth:(C=s??v)!==null&&C!==void 0?C:1,dashed:S,transparent:le===4},g)))}),ct={apartment:"lebombo_1k.hdr",city:"potsdamer_platz_1k.hdr",dawn:"kiara_1_dawn_1k.hdr",forest:"forest_slope_1k.hdr",lobby:"st_fagans_interior_1k.hdr",night:"dikhololo_night_1k.hdr",park:"rooitou_park_1k.hdr",studio:"studio_small_03_1k.hdr",sunset:"venice_sunset_1k.hdr",warehouse:"empty_warehouse_01_1k.hdr"},En="https://raw.githack.com/pmndrs/drei-assets/456060a26bbeb8fdf79326f224b6d99b8bcce736/hdri/",Ke=a=>Array.isArray(a),Ot=["/px.png","/nx.png","/py.png","/ny.png","/pz.png","/nz.png"];function St({files:a=Ot,path:r="",preset:i=void 0,colorSpace:u=void 0,extensions:s}={}){i&&(Nt(i),a=ct[i],r=En);const v=Ke(a),{extension:d,isCubemap:S}=Dt(a),g=zt(d);if(!g)throw new Error("useEnvironment: Unrecognized file extension: "+a);const _=Je(H=>H.gl);U.useLayoutEffect(()=>{if(d!=="webp"&&d!=="jpg"&&d!=="jpeg")return;function H(){Et.clear(g,v?[a]:a)}_.domElement.addEventListener("webglcontextlost",H,{once:!0})},[a,_.domElement]);const x=Et(g,v?[a]:a,H=>{(d==="webp"||d==="jpg"||d==="jpeg")&&H.setRenderer(_),H.setPath==null||H.setPath(r),s&&s(H)});let C=v?x[0]:x;if(d==="jpg"||d==="jpeg"||d==="webp"){var L;C=(L=C.renderTarget)==null?void 0:L.texture}return C.mapping=S?ar:or,C.colorSpace=u??(S?"srgb":"srgb-linear"),C}const Nr={files:Ot,path:"",preset:void 0,extensions:void 0};St.preload=a=>{const r={...Nr,...a};let{files:i,path:u=""}=r;const{preset:s,extensions:v}=r;s&&(Nt(s),i=ct[s],u=En);const{extension:d}=Dt(i);if(d==="webp"||d==="jpg"||d==="jpeg")throw new Error("useEnvironment: Preloading gainmaps is not supported");const S=zt(d);if(!S)throw new Error("useEnvironment: Unrecognized file extension: "+i);Et.preload(S,Ke(i)?[i]:i,g=>{g.setPath==null||g.setPath(u),v&&v(g)})};const Dr={files:Ot,preset:void 0};St.clear=a=>{const r={...Dr,...a};let{files:i}=r;const{preset:u}=r;u&&(Nt(u),i=ct[u]);const{extension:s}=Dt(i),v=zt(s);if(!v)throw new Error("useEnvironment: Unrecognized file extension: "+i);Et.clear(v,Ke(i)?[i]:i)};function Nt(a){if(!(a in ct))throw new Error("Preset must be one of: "+Object.keys(ct).join(", "))}function Dt(a){var r;const i=Ke(a)&&a.length===6,u=Ke(a)&&a.length===3&&a.some(d=>d.endsWith("json")),s=Ke(a)?a[0]:a;return{extension:i?"cube":u?"webp":s.startsWith("data:application/exr")?"exr":s.startsWith("data:application/hdr")?"hdr":s.startsWith("data:image/jpeg")?"jpg":(r=s.split(".").pop())==null||(r=r.split("?"))==null||(r=r.shift())==null?void 0:r.toLowerCase(),isCubemap:i,isGainmap:u}}function zt(a){return a==="cube"?sr:a==="hdr"?Mr:a==="exr"?Lr:a==="jpg"||a==="jpeg"?dr:a==="webp"?hr:null}const zr=a=>a.current&&a.current.isScene,kr=a=>zr(a)?a.current:a;function kt(a,r,i,u,s={}){var v,d,S,g;s={backgroundBlurriness:0,backgroundIntensity:1,backgroundRotation:[0,0,0],environmentIntensity:1,environmentRotation:[0,0,0],...s};const _=kr(r||i),x=_.background,C=_.environment,L={backgroundBlurriness:_.backgroundBlurriness,backgroundIntensity:_.backgroundIntensity,backgroundRotation:(v=(d=_.backgroundRotation)==null||d.clone==null?void 0:d.clone())!==null&&v!==void 0?v:[0,0,0],environmentIntensity:_.environmentIntensity,environmentRotation:(S=(g=_.environmentRotation)==null||g.clone==null?void 0:g.clone())!==null&&S!==void 0?S:[0,0,0]};return a!=="only"&&(_.environment=u),a&&(_.background=u),Ct(_,s),()=>{a!=="only"&&(_.environment=C),a&&(_.background=x),Ct(_,L)}}function Ft({scene:a,background:r=!1,map:i,...u}){const s=Je(v=>v.scene);return U.useLayoutEffect(()=>{if(i)return kt(r,a,s,i,u)}),null}function wn({background:a=!1,scene:r,blur:i,backgroundBlurriness:u,backgroundIntensity:s,backgroundRotation:v,environmentIntensity:d,environmentRotation:S,...g}){const _=St(g),x=Je(C=>C.scene);return U.useLayoutEffect(()=>kt(a,r,x,_,{backgroundBlurriness:i??u,backgroundIntensity:s,backgroundRotation:v,environmentIntensity:d,environmentRotation:S})),U.useEffect(()=>()=>{_.dispose()},[_]),null}function Fr({children:a,near:r=.1,far:i=1e3,resolution:u=256,frames:s=1,map:v,background:d=!1,blur:S,backgroundBlurriness:g,backgroundIntensity:_,backgroundRotation:x,environmentIntensity:C,environmentRotation:L,scene:H,files:ae,path:le,preset:G=void 0,extensions:ne}){const ie=Je(y=>y.gl),B=Je(y=>y.scene),Z=U.useRef(null),[Se]=U.useState(()=>new lr),de=U.useMemo(()=>{const y=new cr(u);return y.texture.type=Fe,y},[u]);U.useEffect(()=>()=>{de.dispose()},[de]),U.useLayoutEffect(()=>{if(s===1){const y=ie.autoClear;ie.autoClear=!0,Z.current.update(ie,Se),ie.autoClear=y}return kt(d,H,B,de.texture,{backgroundBlurriness:S??g,backgroundIntensity:_,backgroundRotation:x,environmentIntensity:C,environmentRotation:L})},[a,Se,de.texture,H,B,d,s,ie]);let ge=1;return vr(()=>{if(s===1/0||ge<s){const y=ie.autoClear;ie.autoClear=!0,Z.current.update(ie,Se),ie.autoClear=y,ge++}}),U.createElement(U.Fragment,null,fr(U.createElement(U.Fragment,null,a,U.createElement("cubeCamera",{ref:Z,args:[r,i,de]}),ae||G?U.createElement(wn,{background:!0,files:ae,preset:G,path:le,extensions:ne}):v?U.createElement(Ft,{background:!0,map:v,extensions:ne}):null),Se))}function Pr(a){var r,i,u,s;const v=St(a),d=a.map||v;U.useMemo(()=>ur({GroundProjectedEnvImpl:Rr}),[]),U.useEffect(()=>()=>{v.dispose()},[v]);const S=U.useMemo(()=>[d],[d]),g=(r=a.ground)==null?void 0:r.height,_=(i=a.ground)==null?void 0:i.radius,x=(u=(s=a.ground)==null?void 0:s.scale)!==null&&u!==void 0?u:1e3;return U.createElement(U.Fragment,null,U.createElement(Ft,lt({},a,{map:d})),U.createElement("groundProjectedEnvImpl",{args:S,scale:x,height:g,radius:_}))}function Hr(a){return a.ground?U.createElement(Pr,a):a.map?U.createElement(Ft,a):a.children?U.createElement(Fr,a):U.createElement(wn,a)}const Oe=U.forwardRef(({light:a,args:r,map:i,toneMapped:u=!1,color:s="white",form:v="rect",intensity:d=1,scale:S=1,target:g=[0,0,0],children:_,...x},C)=>{const L=U.useRef(null);return U.useImperativeHandle(C,()=>L.current,[]),U.useLayoutEffect(()=>{!_&&!x.material&&(Ct(L.current.material,{color:s}),L.current.material.color.multiplyScalar(d))},[s,d,_,x.material]),U.useLayoutEffect(()=>{x.rotation||L.current.quaternion.identity(),g&&!x.rotation&&(typeof g=="boolean"?L.current.lookAt(0,0,0):L.current.lookAt(Array.isArray(g)?new Re(...g):g))},[g,x.rotation]),S=Array.isArray(S)&&S.length===2?[S[0],S[1],1]:S,U.createElement("mesh",lt({ref:L,scale:S},x),v==="circle"?U.createElement("ringGeometry",{args:r||[0,.5,64]}):v==="ring"?U.createElement("ringGeometry",{args:r||[.25,.5,64]}):v==="rect"||v==="plane"?U.createElement("planeGeometry",{args:r||[1,1]}):v==="box"?U.createElement("boxGeometry",{args:r||[1,1,1]}):U.createElement(v,{args:r}),_||U.createElement("meshBasicMaterial",{toneMapped:u,map:i,side:an}),a&&U.createElement("pointLight",lt({castShadow:!0},a)))});function Xr({intensity:a=1}){return Ie.jsxs(Hr,{resolution:256,frames:1,children:[Ie.jsx("color",{attach:"background",args:["#aeb6bd"]}),Ie.jsx(Oe,{form:"rect",intensity:2.4*a,position:[0,6,0],rotation:[Math.PI/2,0,0],scale:[8,3,1]}),Ie.jsx(Oe,{form:"rect",intensity:1.2*a,position:[0,5,-4],rotation:[Math.PI/2.4,0,0],scale:[8,1.2,1]}),Ie.jsx(Oe,{form:"rect",intensity:3*a,position:[-5,2,2],rotation:[0,Math.PI/2,0],scale:[6,.8,1]}),Ie.jsx(Oe,{form:"rect",intensity:1.6*a,position:[5,2.5,1],rotation:[0,-Math.PI/2,0],scale:[6,1.6,1]}),Ie.jsx(Oe,{form:"rect",intensity:1*a,position:[0,1.5,6],rotation:[0,Math.PI,0],scale:[10,2,1],color:"#e8f6ff"}),Ie.jsx(Oe,{form:"rect",intensity:.35*a,position:[0,-2,0],rotation:[-Math.PI/2,0,0],scale:[10,10,1],color:"#f2f4f6"}),Ie.jsx(Oe,{form:"rect",intensity:1,position:[0,.2,-6],scale:[14,1.4,1],color:"#3b4148"}),Ie.jsx(Oe,{form:"rect",intensity:1,position:[-6,.4,0],rotation:[0,Math.PI/2,0],scale:[14,1.2,1],color:"#4a5158"}),Ie.jsx(Oe,{form:"rect",intensity:4*a,position:[-2.5,2,4],rotation:[0,Math.PI*.85,0],scale:[.4,5,1]}),Ie.jsx(Oe,{form:"rect",intensity:2.5*a,position:[3,2,4],rotation:[0,-Math.PI*.8,0],scale:[.3,5,1]})]})}export{$r as L,Xr as S};
