// La carta: uno shader WebGL2 disegna fori, ombre, spessore e grana dei fogli.
export const VS = `#version 300 es
void main(){vec2 p=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);gl_Position=vec4(p,0.,1.);}`;
export const FS = `#version 300 es
precision highp float;precision highp int;precision highp sampler2D;precision highp sampler2DArray;
uniform vec2 uR;uniform float uD;uniform int uN;
uniform vec4 uS[3];   // alto, basso, simmetria, immagine pronta
uniform vec4 uW[3];uniform float uT[3];uniform vec4 uI[3];uniform vec2 uL[3];uniform vec3 uC[18];
uniform sampler2D uA,uB;uniform sampler2DArray uF;out vec4 esce;
const float G=.016;const vec4 M=vec4(.24,.18,.18,.26);const vec2 L=vec2(-.62,-.78);
float hh(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y);}
float grana(vec2 p){float a=vn(p*.62)+vn(p*1.7+7.)*.7,f=vn(p*vec2(.035,.8))+vn(p*vec2(.9,.05)+3.);return (a-.85)*.085+(f-1.)*.045;}
float box(vec2 p,vec2 b){vec2 q=abs(p)-b;return length(max(q,0.))+min(max(q.x,q.y),0.);}
// distanza dal foro piu' vicino: negativa = si vede sotto
float foro(int k,vec2 px,out vec2 l,out ivec2 c,out int reg,out bool im){
  im=false;reg=0;vec2 u=(px-uW[k].xy)/uT[k];c=ivec2(floor(u));l=fract(u)-.5;
  if(px.x<uW[k].x||px.y<uW[k].y||px.x>=uW[k].x+uW[k].z||px.y>=uW[k].y+uW[k].w||c.x>31||c.y>31)return .5;
  vec4 t=texelFetch(uA,ivec2(c.x,c.y+k*32),0),b=texelFetch(uB,ivec2(c.x,c.y+k*32),0);
  vec2 m=l;if(uS[k].z>.5){if((c.x&1)==1)m.x=-m.x;if((c.y&1)==1)m.y=-m.y;}
  float ce=length(m+.10)-.345,qu=box(m-.10,vec2(.305));
  vec4 d=vec4(max(ce,qu),max(qu,-ce),max(ce,-qu),max(-min(ce,qu),box(m,vec2(.462))));
  d+=G+(1.-t)*M;
  float h=d.x;if(d.y<h){h=d.y;reg=1;}if(d.z<h){h=d.z;reg=2;}if(d.w<h){h=d.w;reg=3;}
  if(b.z>.003){float s=box(l,vec2(.5))+(1.-b.z)*.53-max(.02,2.6/(uD*uT[k]));if(s<0.)im=true;h=min(h,s);}
  return h;}
vec3 foglio(int k,vec2 px){
  vec2 ferma=px-vec2(0.,px.x>=uW[k].x&&px.x<uW[k].x+uW[k].z?uW[k].y:uS[k].x);
  float gr=grana(ferma);vec3 col=uC[k*6]*(1.+gr)+gr*.12;
  vec2 l,l2;ivec2 c,c2;int r,r2;bool im,i2;float h=foro(k,px,l,c,r,im),T=uT[k];
  float aa=.8/(uD*T)+.0008,dentro=1.-smoothstep(-aa,aa,h);
  vec2 n=vec2(dFdx(h),-dFdy(h));float ln=length(n);n=ln>0.?n/ln:vec2(0.);
  if(dentro>0.){
    vec3 so;float pr;vec4 b=texelFetch(uB,ivec2(c.x,c.y+k*32),0);
    if(im&&(uS[k].w>.5||b.w>1.02)){
      vec2 uv=((px-uW[k].xy)/T-uI[k].xy)/uI[k].zw;float w=b.w*1.02;
      so=l.y+.5<w?texture(uF,vec3(uv,uL[k].y)).rgb:texture(uF,vec3(uv,uL[k].x)).rgb;
      if(b.w>.001&&b.w<.999){float e=l.y+.5-w;if(e>0.)so*=1.-.45*exp(-e*16.);}
      if(b.w>1.02){vec3 pi=(b.w<3.?mix(uC[k*6+1],uC[k*6+2],clamp(b.w-2.,0.,1.)):mix(uC[k*6+2],uC[k*6+3],b.w-3.))*(1.+grana(ferma*1.13+17.));so=uS[k].w>.5?mix(so,pi,clamp(b.w-1.,0.,1.)):pi;}
      pr=max(.075,8./T);
    }else{
      float a=b.x*6.28318530718;vec2 di=vec2(cos(a),sin(a));float s=(b.y-.5)*1.1,m=dot(l,di)-s;
      float g2=grana(ferma*1.13+41.*float(r+1));
      vec3 cm=uC[k*6+1+r]*(1.+g2),cf=uC[k*6+5]*(1.+g2)+g2*.1;
      float om=dot(l+L*.05,di)-s;cf*=1.-.5*(1.-smoothstep(-.02,.03,om));
      float t=smoothstep(-aa,aa,m);so=mix(cm,cf,t);so+=(1.-t)*.10*smoothstep(-aa*3.,0.,m)*max(0.,-dot(di,L)*.0+.4);
      pr=mix(.042,.085,t);
    }
    float o1=foro(k,px+L*pr*T,l2,c2,r2,i2),o2=foro(k,px+L*pr*T*.45,l2,c2,r2,i2);
    float ombra=max(smoothstep(-.035,.03,o1)*.52,smoothstep(-.02,.02,o2)*.40);
    so*=1.-ombra;
    // lo spessore della carta prende luce sul bordo in basso a destra
    so+=smoothstep(-2.2*aa,-aa*.6,h)*max(0.,-dot(n,L))*.16;
    col=mix(col,so,dentro);
  }else{
    if(h<.03)col*=1.-.10*(1.-smoothstep(0.,.02,h))*max(0.,dot(n,L));
    // le due forme restano sempre segnate nella carta, come una piega
    if(h<.5&&!im&&T>44.&&uS[k].z>-.5&&texelFetch(uB,ivec2(c.x,c.y+k*32),0).z<.01){vec2 m=l,e=L*.007;if(uS[k].z>.5){if((c.x&1)==1){m.x=-m.x;e.x=-e.x;}if((c.y&1)==1){m.y=-m.y;e.y=-e.y;}}
      float w=.0045+aa,a=min(abs(length(m+.10)-.345),abs(box(m-.10,vec2(.305)))),b=min(abs(length(m-e+.10)-.345),abs(box(m-e-.10,vec2(.305))));
      col*=1.-.30*(1.-smoothstep(w*.4,w,a));col+=.085*(1.-smoothstep(w*.4,w,b))*step(w*.7,a);}
  }
  return col;}
void main(){
  vec2 px=vec2(gl_FragCoord.x,uR.y*uD-gl_FragCoord.y)/uD;int k=0;
  for(int i=0;i<uN;i++)if(px.y>=uS[i].x)k=i;
  vec3 col=foglio(k,px);
  if(k+1<uN){float d=uS[k+1].x-px.y;col*=1.-.34*exp(-d/11.)-.10*exp(-d/46.);}
  float su=px.y-uS[k].x;if(k>0||uS[k].x>0.)col+=.10*(1.-smoothstep(0.,1.6,su));
  esce=vec4(col,1.);}`;
