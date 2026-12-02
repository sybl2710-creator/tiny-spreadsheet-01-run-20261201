import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const{floor:fl,min,max,sign,pow}=Math,E=v=>v?.e,at=s=>[s.charCodeAt()-64,+s.slice(1)],
I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output',
K=e=>({e}),V1=K('#VALUE!'),F1=K('#REF!'),A1=K('#N/A'),U1=K('#NUM!'),D1=K('#DIV/0!'),C1=K('#CIRC!'),M1=K('#NAME?'),
TOK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function parse(s){const t=[];let m,i=0;TOK.lastIndex=0;while(m=TOK.exec(s))t.push(m);
const o=v=>t[i]?.[5]==v,b=(n,x)=>()=>{let a=n();while(t[i]&&x.includes(t[i][5]))a=['b',t[i++][5],a,n()];return a;},
p=()=>{const x=t[i++];if(!x)throw 0;if(x[1])return['l',+x[1]];if(x[2])return['l',x[2].slice(1,-1).replaceAll('""','"')];
if(x[3]){const[u,v=u]=x[3].replaceAll('$','').split(':').map(at);return u+''==v+''?['ref',u[0],u[1]]:['rng',min(u[0],v[0]),min(u[1],v[1]),max(u[0],v[0]),max(u[1],v[1])];}
if(x[4]){const w=x[4].toUpperCase(),a=[];if(!o('('))return['l',w==='TRUE'?true:w==='FALSE'?false:M1];for(i++;!o(')');o(',')&&i++)a.push(c());i++;return['f',w,a];}
if(x[5]==='('){const e=c();if(!o(')'))throw 0;i++;return e;}throw 0;},
u=()=>(o('-')|o('+')?['neg',t[i++][5],u()]:p()),k=()=>{let a=u();while(o('%')){i++;a=['pct',a];}return a;},
c=b(b(b(b(b(k,'^'),'*/'),'+-'),'&'),'=<> < > <= >='),r=c();if(t[i])throw 0;return r;}
function run(text){
const C=new Map(),Fms=[];for(const l of text.split('\n')){if(!l)continue;const[ref,con]=l.split('\t'),
[c,r]=at(ref),f=con[0]=='=',x={ref,c,r,f,a:f?parse(con.slice(1)):null,
v:f?null:(con[0]=="'"?con.slice(1):con==='TRUE'?true:con==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(con)?+con:con)};
C.set(r*32+c,x);f&&Fms.push(x)}
const R=new Set(),
g=(c,r)=>{const k=r*32+c,x=C.get(k);if(!x)return null;if(!x.f)return x.v;
if(x.b)return(R.add(k),C1);if(x.v!=null)return x.v;
x.b=1;let v;try{v=ev(x.a)}catch(e){v=e}x.b=0;return x.v=R.has(k)?C1:v??0;},
T=v=>{if(E(v))throw v;return v},Fn=x=>isFinite(x)?x:U1,
N=v=>typeof v=='number',S=v=>typeof v=='string',Z=v=>typeof v=='boolean',
NT=/^\s*([+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?)\s*(%?)\s*$/;
const TN=v=>{if(N(v))return v;if(v==null)return 0;if(E(v))return v;if(Z(v))return v?1:0;
const m=NT.exec(v);return!m?V1:m[4]?+m[1]/100:+m[1];},
TT=v=>S(v)?v:v===null?'':E(v)?v:Z(v)?v?'TRUE':'FALSE':''+ +v.toPrecision(15),
TB=v=>Z(v)?v:E(v)?v:v===null?false:N(v)?v!==0:(v=v.toUpperCase())==='TRUE'||(v==='FALSE'?false:V1),
Rk=v=>N(v)?0:S(v)?1:2,
Or=(a,b)=>{const F=v=>N(v)?0:S(v)?'':false;a=a??F(b),b=b??F(a);const ra=Rk(a),rb=Rk(b);if(ra!==rb)return ra<rb?-1:1;
if(ra===1){return(a=a.toLowerCase())<(b=b.toLowerCase())?-1:a>b?1:0;}return a<b?-1:a>b?1:0;},
Rc=n=>n[0]==='rng'?n.slice(1):n[0]==='ref'?[n[1],n[2],n[1],n[2]]:null,
Al=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(g(c,r));return o;},
Num=args=>args.flatMap(a=>{const q=Rc(a);return q?Al(q).filter(v=>N(T(v))):[T(TN(ev(a)))]}),
Ag=(a,h=0)=>{const xs=Num(a);if(h>1)return Fn(xs.reduce((s,x)=>s+x,0));
return xs.length?h?max(...xs):min(...xs):0;},
L=(v,list,t)=>{let f=-1;for(let k=0;k<list.length;k++){const x=list[k];if(x==null||E(x)||Rk(x)!==Rk(v))continue;
const o=Or(x,v);if(!t){if(!o)return k}else if(t===1?o<=0:o>=0)f=k;else break;}return f;},
V=(f,lo=0,hi=99)=>a=>a.length<lo||a.length>hi?V1:f(a),
W=(a,i)=>fl(T(TN(ev(a[i])))),Q=(a,i)=>Rc(a[i])||V1,X=l=>V(a=>Side(a,l),1,2),P=k=>V(a=>Part(a,k),1,1),
B={'+':(x,y)=>x+y,'-':(x,y)=>x-y,'*':(x,y)=>x*y,'/':(x,y)=>y?x/y:D1,
'^':(x,y)=>x?pow(x,y):y<0?D1:y?0:U1},
FN={
SUM:V(a=>Ag(a,2)),AVERAGE:V(a=>{const xs=Num(a);if(!xs.length)return D1;return Fn(T(Ag(a,2))/xs.length);}),
MIN:V(a=>Ag(a)),MAX:V(a=>Ag(a,1)),
COUNT:V(a=>{let n=0;for(const arg of a){const q=Rc(arg);if(q!==null){for(const v of Al(q))if(N(v))n++;continue;}
const v=ev(arg);if(N(v))n++;else if(v!=null&&!E(TN(v)))n++;}return n;}),
IF:V(a=>{const c=T(TB(ev(a[0])));return c?ev(a[1]):(a[2]?ev(a[2]):false);},2,3),
VLOOKUP:V(a=>{const v=T(ev(a[0]));if(v==null)return A1;
const q=T(Q(a,1)),col=W(a,2),
approx=a[3]?T(TB(ev(a[3]))):true;if(col<1||col>q[2]-q[0]+1)return col<1?V1:F1;
const k=L(v,Al([q[0],q[1],q[0],q[3]]),approx?1:0);return k<0?A1:g(q[0]+col-1,q[1]+k);},3,4),
INDEX:V(a=>{const q=T(Q(a,0));
let r=W(a,1),c=1;if(a[2]){c=W(a,2);}else if(q[1]===q[3]&&q[2]>q[0]){c=r;r=1;}
if(r<1||c<1||r>q[3]-q[1]+1||c>q[2]-q[0]+1)return r<1||c<1?V1:F1;return g(q[0]+c-1,q[1]+r-1);},2,3),
MATCH:V(a=>{const v=T(ev(a[0]));if(v==null)return A1;
const q=T(Q(a,1));let t=1;if(a[2])t=sign(W(a,2));
if(q[1]!==q[3]&&q[0]!==q[2])return A1;const k=L(v,Al(q),t);return k<0?A1:k+1;},2,3),
CONCAT:V(a=>{let s='';for(const arg of a){const q=Rc(arg);for(const v of q!==null?Al(q):[ev(arg)])s+=T(TT(v));}return s;}),
LEFT:X(1),RIGHT:X(0),
LEN:V(a=>{const t=T(TT(ev(a[0])));return t.length;},1,1),
DATE:V(a=>{let y=W(a,0),m=W(a,1),d=W(a,2);
if(y<1900||y>9999)return U1;const t=new Date(0);t.setUTCFullYear(0,y*12+m-1,1);
const s=t/864e5+25569+d-1;return s>=61&&s<=2958465?s:U1;},3,3),
YEAR:P(0),MONTH:P(1),DAY:P(2)};
function Side(a,left){const t=T(TT(ev(a[0]))),
n=a[1]?W(a,1):1;if(n<0)return V1;return left?t.slice(0,n):t.slice(-n||t.length);}
function Part(a,k){let n=fl(T(TN(ev(a[0]))));
if(n<61||n>2958465)return U1;const t=new Date((n-25569)*864e5);return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()][k];}
function ev(n){if(!n)return null;if(n[0]==='l')return n[1];if(n[0]==='ref')return g(n[1],n[2]);
if(n[0]==='rng')return Al(n.slice(1)),V1;if(n[0]==='name')return M1;
if(n[0]==='neg'){const v=ev(n[2]);if(n[1]==='+')return v;const x=T(TN(v));return x===0?0:-x;}
if(n[0]==='pct'){const x=T(TN(ev(n[1])));return x/100;}
if(n[0]==='f')try{return(FN[n[1]]??(()=>M1))(n[2])}catch(e){return e}
if(n[0]==='b'){const op=n[1],a=ev(n[2]);
if(op==='&'){const s=T(TT(a)),t=T(TT(ev(n[3])));return s+t;}
if('=,<>,<,>,<=,>='.includes(op)){if(E(a))return a;const b=ev(n[3]);if(E(b))return b;const o=Or(a,b);
return op==='='?o===0:op==='<>'?o!==0:op==='<'?o<0:op==='>'?o>0:op==='<='?o<=0:o>=0;}
const f=B[op];if(f){const x=T(TN(a)),y=T(TN(ev(n[3]))),
r=f(x,y);return E(r)?r:Fn(r);}}
throw 0;}
const fmt=v=>E(v)?v.e:Z(v)?v?'TRUE':'FALSE':S(v)?JSON.stringify(v):''+v;
return Fms.map(fn=>fn.ref+'\t'+fmt(g(fn.c,fn.r))+'\n').join``;
}
for(const id of readdirSync(I)){mkdirSync(O+'/'+id,{recursive:!0});
writeFileSync(O+'/'+id+'/values.txt',run(readFileSync(I+'/'+id+'/workbook.txt','utf8')));
}
