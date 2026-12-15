export const VERT = `attribute vec2 a; void main(){ gl_Position = vec4(a, 0., 1.); }`;

/** Tihany Balatonfüred felől: ég, félsziget az apátsággal, tükröződő víz. Minden számolt, nincs kép. */
export const FRAG = `
precision highp float;
uniform vec2 uRes; uniform float uT, uH, uNight, uX0, uScale;
uniform vec3 uTop, uMid, uHor, uWater, uSunCol;
uniform vec2 uSun, uMoon;

float hash(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p+45.32); return fract(p.x*p.y); }
float noise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x), mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x), f.y); }
float fbm(vec2 p){ float s=0., a=.5; for(int i=0;i<5;i++){ s+=a*noise(p); p=p*2.03+17.1; a*=.5; } return s; }
float px;
float fill(float d){ return 1.-smoothstep(-px, px, d); }
float box(vec2 p, vec2 c, vec2 b){ vec2 d=abs(p-c)-b; return max(d.x,d.y); }
float tri(vec2 p, float cx, float y0, float w, float h){ // talpával lefelé álló háromszög
  p.x=abs(p.x-cx); p.y-=y0; return max(-p.y, (p.y/h + p.x/w - 1.)*min(w,h)*.7); }

vec3 sky(vec2 p){
  float y=clamp((p.y-uH)/(1.-uH),0.,1.);
  vec3 c=mix(uHor,uMid,smoothstep(0.,.42,y)); c=mix(c,uTop,smoothstep(.22,1.,y));
  // felhősávok, alulról kapják a fényt
  float b=fbm(vec2(p.x*1.5+uT*.004, y*8.+3.)); float w=fbm(vec2(p.x*4.-uT*.006, y*17.));
  float cl=smoothstep(.50,.80,b*.72+w*.34)*smoothstep(.04,.22,y)*smoothstep(1.,.55,y);
  vec3 cc=mix(mix(vec3(1.),uSunCol,.45), uMid*1.25, uNight);
  c=mix(c,cc,cl*mix(.62,.16,uNight));
  float d=distance(p,uSun);
  float vis=1.-uNight;
  c+=uSunCol*(.34*exp(-d*3.2)+.28*exp(-d*13.))*vis;
  float mag=smoothstep(.08,.55,(uSun.y-uH)/(1.-uH));
  c=mix(c,mix(mix(uSunCol,vec3(1.,.88,.42),.45),vec3(1.,.97,.80),mag),fill(d-.048)*vis);
  // csillagok és hold
  vec2 g=floor(p*190.); float s=hash(g);
  c+=vec3(.9,.95,1.)*step(.9965,s)*smoothstep(.35,.0,length(fract(p*190.)-.5))*uNight*smoothstep(.05,.4,y)*(.5+.5*hash(g+3.));
  float m=distance(p,uMoon);
  c+=vec3(.55,.68,.85)*(.20*exp(-m*5.)+.16*exp(-m*20.))*uNight;
  float disc=fill(m-.038);
  c=mix(c,mix(vec3(.93,.95,.92),vec3(.74,.78,.80),smoothstep(.45,.62,fbm(p*38.+4.))),disc*uNight);
  return c;
}

float hill(float q){ // a félsziget körvonala, q: távolság a keleti partjától
  float h=.112*smoothstep(0.,.13,q);
  h-=.034*exp(-pow((q-.40)/.10,2.));
  h+=.050*exp(-pow((q-.74)/.20,2.))+.030*exp(-pow((q-1.12)/.16,2.));
  return h*step(0.,q);
}

vec3 scene(vec2 p){
  vec3 c=sky(p);
  float y=p.y-uH;
  float lit=mix(1.,.16,uNight);
  // a somogyi part távoli csíkja
  float far=.010+.010*fbm(vec2(p.x*5.,2.))+.012*exp(-pow((p.x-.28)/.09,2.));
  c=mix(c,mix(mix(uMid,uTop,.5),vec3(.22,.40,.46),.42)*mix(1.,.55,uNight),fill(y-far)*.85);
  // félsziget
  float q=(p.x-uX0)/uScale;
  float trees=(fbm(vec2(p.x*70.,7.))-.5)*.016+(noise(vec2(p.x*240.,1.))-.5)*.006;
  float hh=(hill(q)+trees*smoothstep(0.,.06,q))*uScale;
  vec3 day=mix(vec3(.16,.38,.26),vec3(.40,.56,.30),fbm(vec2(p.x*26.,y*60.)));
  day=mix(day,uSunCol*.62,.20);
  vec3 land=mix(day,uHor,.16)*lit+uMid*.10*uNight;
  c=mix(c,land,fill(y-hh));
  // löszfal a keleti meredek oldalon
  float cliff=smoothstep(.02,.05,q)*smoothstep(.125,.08,q)*smoothstep(.45,.6,fbm(vec2(p.x*40.,y*16.)));
  c=mix(c,vec3(.80,.70,.50)*lit,cliff*fill(y-hh*.80)*.65);
  // part menti sötétebb fasor
  float shore=(.020+.016*fbm(vec2(p.x*34.,3.)))*uScale*smoothstep(-.01,.05,q);
  c=mix(c,vec3(.07,.24,.20)*lit+uHor*.05,fill(y-shore)*step(-.01,q));
  // apátság
  vec2 a=(vec2(p.x-uX0, y)/uScale-vec2(.205,.106))/.052;
  float keep=px; px/=.052*uScale;
  vec3 wall=mix(vec3(.99,.93,.76),uSunCol,.22)*mix(1.,.34,uNight), roof=vec3(.62,.24,.15)*lit+.02, cop=vec3(.22,.33,.31)*lit+.02;
  c=mix(c,wall*.90,fill(box(a,vec2(-.75,.30),vec2(.95,.36))));
  c=mix(c,roof,fill(max(box(a,vec2(-.75,.86),vec2(1.02,.22)),(a.y-1.08)+abs(a.x+.75)*0.-.0)));
  c=mix(c,wall*.95,fill(box(a,vec2(-2.15,.14),vec2(.55,.30))));
  c=mix(c,roof*.9,fill(box(a,vec2(-2.15,.53),vec2(.60,.12))));
  for(int i=0;i<2;i++){
    float cx=.36+float(i)*.62;
    c=mix(c,wall,fill(box(a,vec2(cx,.72),vec2(.20,.86))));
    c=mix(c,wall*.72,fill(box(a,vec2(cx+.15,.72),vec2(.05,.86))));
    c=mix(c,cop,fill(tri(a,cx,1.58,.28,.40)));
    c=mix(c,cop,fill(length((a-vec2(cx,1.98))/vec2(.8,1.))-.12));
    c=mix(c,cop,fill(tri(a,cx,2.04,.07,.55)));
    vec3 win=mix(vec3(.25,.22,.20),vec3(1.,.78,.38),uNight);
    c=mix(c,win,fill(box(a,vec2(cx-.03,1.22),vec2(.055,.15))));
    c=mix(c,win,fill(box(a,vec2(cx-.03,.62),vec2(.04,.10))));
  }
  c=mix(c,wall,fill(box(a,vec2(.67,.46),vec2(.13,.60))));
  for(int i=0;i<4;i++) c=mix(c,mix(vec3(.30,.26,.22),vec3(1.,.76,.36),uNight),fill(box(a,vec2(-1.46+float(i)*.42,.34),vec2(.06,.17))));
  px=keep;
  // vitorlás
  vec2 s=p-vec2(uX0-.20*uScale+sin(uT*.02)*.02,uH);
  vec3 sail=mix(vec3(1.),uSunCol,.25)*mix(1.,.45,uNight);
  c=mix(c,sail,fill(max(max(-s.x+.002,-(s.y-.008)),((s.y-.008)/.066+s.x/.026-1.)*.022)));
  c=mix(c,sail*.88,fill(max(max(s.x+.002,-(s.y-.008)),((s.y-.008)/.052-s.x/.017-1.)*.015)));
  c=mix(c,vec3(.10,.20,.24),fill(max(box(s,vec2(.002,.004),vec2(.021,.0035)),0.-s.y-.001)));
  return c;
}

void main(){
  vec2 p=gl_FragCoord.xy/uRes.y; px=1.1/uRes.y;
  vec3 c;
  if(p.y>=uH) c=scene(p);
  else {
    float v=(uH-p.y)/uH, z=1./(v+.045);
    float wx=(p.x-.5*uRes.x/uRes.y)*z;
    float n1=noise(vec2(wx*3.2+uT*.12,z*5.5+uT*.55)), n2=noise(vec2(wx*8.5-uT*.16,z*12.+uT*.9));
    float r=(n1-.5)*.65+(n2-.5)*.35;
    vec2 q=vec2(p.x+r*.055*(v+.08), uH+(uH-p.y)*(.92+r*.5)+abs(r)*.012);
    q.y=max(q.y,uH+.001);
    vec3 refl=scene(q);
    float fres=mix(.82,.20,smoothstep(0.,.75,v));
    vec3 body=uWater*mix(1.04,.80,v)+(r*.10)*mix(vec3(1.),uHor,.5)*(1.-uNight*.7);
    c=mix(body,refl,fres);
    // fényhíd a nap vagy a hold alatt
    vec2 l=mix(uSun,uMoon,step(.5,uNight)); float up=smoothstep(uH-.02,uH+.10,l.y);
    float sp=smoothstep(.60,.86,n2*.62+noise(vec2(wx*21.,z*30.-uT*1.5))*.5);
    float lane=exp(-pow((p.x-l.x)/(.035+.17*v),2.));
    c+=mix(uSunCol,vec3(.75,.85,.95),step(.5,uNight))*sp*lane*up*mix(.95,.55,uNight);
    c=mix(c,c*.82,smoothstep(.012,.0,v)); // vízvonal
  }
  c+=(hash(gl_FragCoord.xy+fract(uT))-.5)/255.*1.6;
  gl_FragColor=vec4(c,1.);
}`;
