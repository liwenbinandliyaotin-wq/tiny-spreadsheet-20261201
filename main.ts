import fs from'node:fs';
const V={e:'#VALUE!'},D={e:'#DIV/0!'},R={e:'#REF!'},N={e:'#NAME?'},A={e:'#N/A'},U={e:'#NUM!'},Q={e:'#CIRC!'},Y='TRUE',Z='FALSE',Fl=Math.floor,nu=v=>typeof v=='number',st=v=>typeof v=='string',bo=v=>typeof v=='boolean',er=v=>v&&v.e,NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?)\s*(%?)\s*$/i,TR=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function ps(s){const o=[];let a=0;for(;s.slice(a).trim();){TR.lastIndex=a;const q=TR.exec(s);a=TR.lastIndex;let k=1;while(q[k]==null)k++;o.push([k-1,q[k]]);}const t=o;let i=0;const S=[],G=[],OP=['=<>><=>=','&','+-','*/','^'],is=v=>t[i]?.[0]==4&&t[i][1]==v,ex=v=>{if(!is(v))throw 0;i++},el=l=>{let a=l<5?el(l+1):is('-')||is('+')?[6,t[i++][1],el(5)]:pr();while(l==5&&is('%')){i++;a=[7,a];}while(l<5&&t[i]?.[0]==4&&OP[l].includes(t[i][1])){a=[0,t[i++][1],a,el(l+1)];}return a;},pr=()=>{const x=t[i++];if(x[0]<2)return[1,x[0]?x[1].slice(1,-1).replaceAll('""','"'):+x[1]];if(x[0]==2){const p=x[1].replaceAll('$','').split(':'),A=p[0],B=p[1]||p[0],a=A.charCodeAt(0)-64,r=+A.slice(1),b=B.charCodeAt(0)-64,s=+B.slice(1),n=p[1]?[3,a<b?a:b,r<s?r:s,a>b?a:b,r>s?r:s]:[2,a,r];(p[1]?G:S).push(n);return n;}if(x[0]==3){const w=x[1].toUpperCase();if(is('(')){i++;const a=[];while(!is(')')){a.push(el(0));if(is(','))i++;else break;}ex(')');return[4,w,a];}return w==Y?[1,!0]:w==Z?[1,!1]:[5,w];}if(x[1]=='('){const e=el(0);ex(')');return e;}},q=el(0);return[q,S,G];}
function dfc(y,m,d){y-=m<3;const e=Fl(y/400),o=y-e*400;return e*146097+o*365+(o/4|0)-(o/100|0)+Fl((153*((m+9)%12)+2)/5)+d-1-719468;}
const EP=dfc(1899,12,30),cv=x=>x[0]=="'"?x.slice(1):x==Y||x==Z?x==Y:/^-?\d+(\.\d+)?$/.test(x)?+x:x;
function ev1(text){
const at={},L=[];
for(const ln of text.split('\n').slice(0,-1)){const[g,x]=ln.split('\t'),c=g.charCodeAt(0)-64,r=+g.slice(1),f=x[0]=='=',p=f?ps(x.slice(1)):[0,0,0],z={g,c,r,p,v:f?void 0:cv(x)};at[r*32+c]=z;if(f)L.push(z);}
for(const z of L){const o=[];for(const q of z.p[1]){const t=at[q[2]*32+q[1]];if(t&&t.p[0])o.push(t);}for(const q of z.p[2])for(const t of L)if(t.c>=q[1]&&t.c<=q[3]&&t.r>=q[2]&&t.r<=q[4])o.push(t);z.d=o;}
const circ=new Set();for(const z of L){const s=[z],t=[z];let c=0;while(t.length&&!c){const v=t.pop();for(const y of v.d)if(y==z)c=1;else if(!s.includes(y))s.push(y),t.push(y);}if(c)circ.add(z);}
const fi=x=>isFinite(x)?x:U;
const tn=v=>{if(nu(v))return v;if(v==null)return 0;if(er(v))return v;if(bo(v))return v?1:0;const m=NT.exec(v);return m?m[2]?+m[1]/100:+m[1]:V;};
const tx=v=>{if(st(v))return v;if(v==null)return'';if(er(v))return v;if(bo(v))return v?Y:Z;return''+(+v.toPrecision(15));};
const tb=v=>bo(v)?v:er(v)?v:v==null?!1:nu(v)?v!=0:(u=>u==Y?!0:u==Z?!1:V)(v.toUpperCase());
const rk=v=>nu(v)?0:st(v)?1:2;
const od=(a,b)=>{if(a==null)a=nu(b)?0:st(b)?'':!1;if(b==null)b=nu(a)?0:st(a)?'':!1;const x=rk(a),y=rk(b);if(x!=y)return x<y?-1:1;if(x==1){a=a.toLowerCase();b=b.toLowerCase();}return(a>b)-(a<b);};
const cv2=(c,r)=>{const z=at[r*32+c];if(!z)return null;if(!z.p[0])return z.v;if(circ.has(z))return Q;if(z.v==null)z.v=ev(z.p[0])??0;return z.v;};
const rt=n=>n[0]==3?n:n[0]==2?[3,n[1],n[2],n[1],n[2]]:null;
const cs=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(cv2(c,r));return o;};
const ns=a=>{const o=[];for(const n of a){const q=rt(n);for(const v of q?cs(q):[ev(n)]){const w=q?v:tn(v);if(er(w))return w;if(nu(w))o.push(w);}}return o;};
const lk=(v,ls,t)=>{let f=-1;const w=rk(v);for(let k=0;k<ls.length;k++){const x=ls[k];if(x==null||er(x)||rk(x)!=w)continue;const o=od(x,v);if(!t){if(!o)return k;}else if(t==1?o<=0:o>=0)f=k;else break;}return f;};
const wh=v=>er(v)?v:Math.trunc(v),wn=a=>wh(tn(ev(a))),ag=f=>a=>{const x=ns(a);return er(x)?x:f(x);},sm=x=>x.reduce((s,v)=>s+v,0);
function si(a,l){if(a.length-1>>1)return V;const t=tx(ev(a[0]));if(er(t))return t;const n=a[1]?wn(a[1]):1;if(er(n))return n;if(n<0)return V;return l?t.slice(0,n):n==0?'':t.slice(-n);}
function pt(a,k){if(a.length-1)return V;let n=tn(ev(a[0]));if(er(n))return n;n=Fl(n);if(n<61||n>2958465)return U;const d=new Date((n+EP)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k];}
const G={__proto__:null,
SUM:ag(x=>fi(sm(x))),
AVERAGE:ag(x=>x.length?fi(sm(x)/x.length):D),
MIN:ag(x=>x.length?Math.min(...x):0),
MAX:ag(x=>x.length?Math.max(...x):0),
COUNT:a=>{let n=0,t;for(const q of a){const p=rt(q);for(const v of p?cs(p):[ev(q)]){if(nu(v))n++;else if(!p&&(bo(v)||st(v)&&!er(t=tn(v))))n++;}}return n;},
IF:a=>{if(a.length-2>>1)return V;const c=tb(ev(a[0]));return er(c)?c:c?ev(a[1]):a[2]?ev(a[2]):!1;},
VLOOKUP:a=>{if(a.length-3>>1)return V;const v=ev(a[0]);if(er(v))return v;if(v==null)return A;const q=rt(a[1]);if(!q)return V;const c=wn(a[2]);if(er(c))return c;const p=a[3]?tb(ev(a[3])):!0;if(er(p))return p;if(c<1)return V;if(c>q[3]-q[1]+1)return R;const k=lk(v,cs([3,q[1],q[2],q[1],q[4]]),p?1:0);return k<0?A:cv2(q[1]+c-1,q[2]+k);},
INDEX:a=>{if(a.length-2>>1)return V;const q=rt(a[0]);if(!q)return V;let e=wn(a[1]);if(er(e))return e;let c=1;if(a[2]){c=wn(a[2]);if(er(c))return c;}else if(q[2]==q[4]&&q[3]>q[1]){c=e;e=1;}if(e<1||c<1)return V;if(e>q[4]-q[2]+1||c>q[3]-q[1]+1)return R;return cv2(q[1]+c-1,q[2]+e-1);},
MATCH:a=>{if(a.length-2>>1)return V;const v=ev(a[0]);if(er(v))return v;if(v==null)return A;const q=rt(a[1]);if(!q)return V;let t=1;if(a[2]){t=wn(a[2]);if(er(t))return t;t=Math.sign(t);}if(q[2]!=q[4]&&q[1]!=q[3])return A;const k=lk(v,cs(q),t);return k<0?A:k+1;},
CONCAT:a=>{let s='';for(const q of a){const p=rt(q);for(const v of p?cs(p):[ev(q)]){const t=tx(v);if(er(t))return t;s+=t;}}return s;},
LEFT:a=>si(a,1),RIGHT:a=>si(a,0),
LEN:a=>{if(a.length-1)return V;const t=tx(ev(a[0]));return er(t)?t:t.length;},
DATE:a=>{if(a.length-3)return V;const p=a.map(wn);if(p.some(er))return p.find(er);const[y,o,dd]=p;if(y<1900||y>9999)return U;const mo=y*12+o-1,yy=Fl(mo/12),s=dfc(yy,mo-yy*12+1,1)+dd-1-EP;if(s<61||s>2958465)return U;return s;},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function bi(o,a,b){if(o=='&'){const s=tx(a);if(er(s))return s;const t=tx(b);return er(t)?t:s+t;}if(o=='='||o[0]=='<'||o[0]=='>'){if(er(a))return a;if(er(b))return b;const q=od(a,b);return{'=':q==0,'<>':q!=0,'<':q<0,'>':q>0,'<=':q<=0,'>=':q>=0}[o];}const x=tn(a);if(er(x))return x;const y=tn(b);if(er(y))return y;if(o=='/')return y==0?D:fi(x/y);if(o=='^'){if(x==0&&y==0)return U;if(x==0&&y<0)return D;const p=x**y;return p==p?fi(p):U;}return fi(o=='+'?x+y:o=='-'?x-y:x*y);}
function ev(n){switch(n[0]){case 1:return n[1];case 2:return cv2(n[1],n[2]);case 3:return V;case 5:return N;case 6:{const v=ev(n[2]);if(n[1]=='+')return v;const x=tn(v);return er(x)?x:-x||0;}case 7:{const x=tn(ev(n[1]));return er(x)?x:x/100;}case 4:{const f=G[n[1]];return f?f(n[2]):N;}case 0:return bi(n[1],ev(n[2]),ev(n[3]));}}
const fv=v=>er(v)?v.e:bo(v)?v?Y:Z:st(v)?JSON.stringify(v):''+(v||0);
return L.map(z=>z.g+'\t'+fv(cv2(z.c,z.r))+'\n').join('');}
const e=process.env,I=e.MAKEFUN_INPUT_DIR??'/input',O=e.MAKEFUN_OUTPUT_DIR??'/output';
for(const id of fs.readdirSync(I)){const p=O+'/'+id;fs.mkdirSync(p,{recursive:!0});fs.writeFileSync(p+'/values.txt',ev1(fs.readFileSync(I+'/'+id+'/workbook.txt')+''));}
