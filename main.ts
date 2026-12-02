import fs from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const e=v=>Array.isArray(v)&&v[0]?.[0]==='#';
const R=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function parse(s){const t=[];let m,i=0;R.lastIndex=0;
while(R.lastIndex<s.length&&(m=R.exec(s)))t.push(m);
const op=v=>t[i]?.[5]===v;
const bin=(n,o)=>()=>{let a=n();while(t[i]&&o.includes(t[i][5]))a=['b',t[i++][5],a,n()];return a};
const pr=()=>{const x=t[i++];if(x[1]||x[2])return['l',x[1]?+x[1]:x[2].slice(1,-1).replaceAll('""','"')];
if(x[3]){const p=x[3].replaceAll('$','').split(':').map(s=>[s.charCodeAt(0)-64,+s.slice(1)]),a=p[0],b=p[1]||a;return['g',Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1]),p[1]===undefined]}
if(x[4]){const w=x[4].toUpperCase(),a=[];if(!op('('))return['m',w];for(i++;!op(')');op(',')&&i++)a.push(cm());i++;return['f',w,a]}
const y=cm();i++;return y};
const un=()=>{let a=op('-')||op('+')?['n',t[i++][5],un()]:pr();for(;op('%');i++)a=['p',a];return a};
const cm=bin(bin(bin(bin(bin(un,'^'),'*/'),'+-'),'&'),'=<><=>=');
return cm()}
function wb(t){const at=new Map(),fs=[];
for(const l of t.split('\n')){if(!l)continue;const i=l.indexOf('\t'),s=l.slice(i+1),x={ref:l.slice(0,i),c:l.charCodeAt(0)-64,r:+l.slice(1,i)};x.f=s[0]==='=';x.a=x.f?parse(s.slice(1)):null;x.v=x.f?undefined:s[0]==="'"?s.slice(1):{TRUE:true,FALSE:false}[s]??(/^-?\d+(\.\d+)?$/.test(s)?+s:s);at.set(x.r*32+x.c,x);if(x.f)fs.push(x)}
const w=(n,o)=>{const k=n[0];if(k==='g'){for(let r=n[2];r<=n[4];r++)for(let c=n[1];c<=n[3];c++){const x=at.get(r*32+c);if(x&&x.f)o.add(x)}}else if(k==='b'){w(n[2],o);w(n[3],o)}else if(k==='n'||k==='p')w(n[k==='n'?2:1],o);else if(k==='f')for(const a of n[2])w(a,o)};
for(const f of fs){const o=new Set();w(f.a,o);f.d=[...o]}
const ci=new Set();
for(const f of fs){const sn=new Set([f]),st=[...f.d];while(st.length){const w2=st.pop();if(w2===f){ci.add(f);break}if(!sn.has(w2)){sn.add(w2);st.push(...w2.d)}}}
const fi=x=>isFinite(x)?x:['#NUM!'];
const cv=(c,r)=>{const x=at.get(r*32+c);if(!x)return null;if(!x.f||ci.has(x))return x.f?['#CIRC!']:x.v;if(x.v===undefined&&(x.v=ev(x.a))===null)x.v=0;return x.v};
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const tN=v=>{if(typeof v=='number')return v;if(v==null)return 0;if(e(v))return v;if(typeof v=='boolean')return+v;const m=NT.exec(v);return m?+m[1]/(m[2]==='%'?100:1):['#VALUE!']};
const tT=v=>typeof v=='string'?v:v===null?'':e(v)?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):''+Number(v.toPrecision(15));
const tB=v=>{if(typeof v=='boolean')return v;if(e(v))return v;if(v===null)return false;if(typeof v=='number')return v!==0;return{TRUE:true,FALSE:false}[v.toUpperCase()]??['#VALUE!']};
const nz=(a,b)=>a===null?(typeof b=='number'?0:typeof b=='string'?'':false):a;
const od=(a,b)=>{a=nz(a,b);b=nz(b,a);const x=typeof a,y=typeof b;if(x!==y)return x==='number'||y==='boolean'?-1:1;if(x==='string')a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0};
const rO=n=>n[0]==='g'?n:null;
const cO=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(cv(c,r));return o};
const nu=a=>{const o=[];for(const g of a){const q=rO(g);if(q!==null){for(const v of cO(q)){if(e(v))return v;if(typeof v=='number')o.push(v)}}else{const v=tN(ev(g));if(e(v))return v;o.push(v)}}return o};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||e(x)||typeof x!==typeof v)continue;const o=od(x,v);if(t===0){if(o===0)return k}else if(t===1?o<=0:o>=0)f=k;else break}return f};
const wn=a=>{const v=tN(ev(a));return e(v)?v:Math.trunc(v)};
const ar=(a,l,h)=>a.length<l||a.length>h;
const sd=(a,l)=>{if(ar(a,1,2))return['#VALUE!'];const t=tT(ev(a[0]));if(e(t))return t;const n=a.length===2?wn(a[1]):1;if(e(n))return n;if(n<0)return['#VALUE!'];return l?t.slice(0,n):n===0?'':t.slice(-n)};
const pt=(a,k)=>{if(ar(a,1,1))return['#VALUE!'];let n=tN(ev(a[0]));if(e(n))return n;n=Math.floor(n);if(n<61||n>2958465)return['#NUM!'];const d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};
const ag=(a,k)=>{const x=nu(a);if(e(x))return x;let s=0,m=x[0]||0,M=m;for(const y of x){s+=y;if(y<m)m=y;if(y>M)M=y}return k>1?(k===2?m:M):k===0?fi(s):x.length?fi(s/x.length):['#DIV/0!']};
const G={
SUM:a=>ag(a,0),AVERAGE:a=>ag(a,1),MIN:a=>ag(a,2),MAX:a=>ag(a,3),
COUNT:a=>{let n=0;for(const g of a){const q=rO(g);if(q!==null){for(const v of cO(q))if(typeof v=='number')n++}else{const v=ev(g);if(typeof v=='number'||typeof v=='boolean'||typeof v=='string'&&!e(tN(v)))n++}}return n},
IF:a=>{if(ar(a,2,3))return['#VALUE!'];const c=tB(ev(a[0]));if(e(c))return c;if(c)return ev(a[1]);return a[2]?ev(a[2]):false},
VLOOKUP:a=>{if(ar(a,3,4))return['#VALUE!'];const v=ev(a[0]);if(e(v))return v;if(v===null)return['#N/A'];const q=rO(a[1]);if(q===null)return['#VALUE!'];const col=wn(a[2]);if(e(col))return col;const ap=a.length<4||tB(ev(a[3]));if(e(ap))return ap;if(col<1||col>q[3]-q[1]+1)return col<1?['#VALUE!']:['#REF!'];const k=lk(v,cO(['g',q[1],q[2],q[1],q[4]]),ap?1:0);if(k<0)return['#N/A'];return cv(q[1]+col-1,q[2]+k)},
INDEX:a=>{if(ar(a,2,3))return['#VALUE!'];const q=rO(a[0]);if(q===null)return['#VALUE!'];let row=wn(a[1]);if(e(row))return row;let col=1;if(a.length===3){col=wn(a[2]);if(e(col))return col}else if(q[2]===q[4]&&q[3]>q[1]){col=row;row=1}if(row<1||col<1)return['#VALUE!'];if(row>q[4]-q[2]+1||col>q[3]-q[1]+1)return['#REF!'];return cv(q[1]+col-1,q[2]+row-1)},
MATCH:a=>{if(ar(a,2,3))return['#VALUE!'];const v=ev(a[0]);if(e(v))return v;if(v===null)return['#N/A'];const q=rO(a[1]);if(q===null)return['#VALUE!'];let t=1;if(a.length===3){t=wn(a[2]);if(e(t))return t;t=Math.sign(t)}if(q[2]!==q[4]&&q[1]!==q[3])return['#N/A'];const k=lk(v,cO(q),t);return k<0?['#N/A']:k+1},
CONCAT:a=>{let s='';for(const g of a){const q=rO(g);for(const v of q!==null?cO(q):[ev(g)]){const t=tT(v);if(e(t))return t;s+=t}}return s},
LEFT:a=>sd(a,true),RIGHT:a=>sd(a,false),
LEN:a=>{if(ar(a,1,1))return['#VALUE!'];const t=tT(ev(a[0]));return e(t)?t:t.length},
DATE:a=>{if(ar(a,3,3))return['#VALUE!'];const p=a.map(g=>wn(g));for(const x of p)if(e(x))return x;const[y,m,d]=p;if(y<1900||y>9999)return['#NUM!'];const s=Date.UTC(y,m-1,d)/864e5+25569;if(!(s>=61&&s<=2958465))return['#NUM!'];return s},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function ev(n){const[k,a,b,c]=n;
if(k==='l')return a;
if(k==='g')return n[5]?cv(a,b):['#VALUE!'];
if(k==='m')return{TRUE:true,FALSE:false}[a]??['#NAME?'];
if(k==='n'){const x=tN(ev(b));return a==='+'?ev(b):e(x)?x:-x||0}
if(k==='p'){const x=tN(ev(a));return e(x)?x:x/100}
if(k==='f'){const f=G[a];return f?f(b):['#NAME?']}
const x=ev(b),y=ev(c);
if(a==='&'){const s=tT(x);if(e(s))return s;const t=tT(y);return e(t)?t:s+t}
if(/[=<>]/.test(a)){if(e(x))return x;if(e(y))return y;const d=od(x,y);return{'=':d===0,'<>':d!==0,'<':d<0,'>':d>0,'<=':d<=0,'>=':d>=0}[a]}
const p=tN(x);if(e(p))return p;const q=tN(y);if(e(q))return q;
if(a==='/')return q===0?['#DIV/0!']:fi(p/q);
if(a==='^'){if(p===0)return q===0?['#NUM!']:q<0?['#DIV/0!']:0;return fi(p**q)}
return fi(a==='+'?p+q:a==='-'?p-q:p*q)}
const fm=v=>e(v)?v[0]:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):''+v;
return fs.map(x=>x.ref+'\t'+fm(cv(x.c,x.r))+'\n').join('')}
for(const id of fs.readdirSync(I)){const o=O+'/'+id;fs.mkdirSync(o,{recursive:true});fs.writeFileSync(o+'/values.txt',wb(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
