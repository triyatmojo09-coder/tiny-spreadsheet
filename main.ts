import fs from'node:fs';
const E={v:{e:'#VALUE!'},d:{e:'#DIV/0!'},f:{e:'#REF!'},m:{e:'#NAME?'},a:{e:'#N/A'},u:{e:'#NUM!'},c:{e:'#CIRC!'}},isE=v=>v&&v.e,K=(c,r)=>r*32+c,T='TRUE',U='FALSE',
TR=/\s*("(?:[^"]|"")*"|\d+(?:\.\d+)?|[\w$][\w$.]*|<>|<=|>=|.)/y;
function tok(s){const o=[];let a=0;TR.lastIndex=0;while(a<s.length){if(!s.slice(a).trim())break;TR.lastIndex=a;const m=TR.exec(s);if(!m)throw't';a=TR.lastIndex;const w=m[1];o.push(w[0]==='"'?[0,w.slice(1,-1).replaceAll('""','"')]:!isNaN(+w[0])?[0,+w]:w==='<>'||w==='<='||w==='>='||w.length===1&&'+-*/^&=<>%(),:'.includes(w)?[3,w]:/^\$?[A-Z]\$?[1-9]\d{0,2}$/.test(w)&&s[a]!=='('?[1,w.replaceAll('$','')]:[2,w.toUpperCase()])}return o}
const cof=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function par(s){const t=tok(s);let i=0;const io=v=>t[i]&&t[i][0]===3&&t[i][1]===v,bi=(n,o)=>()=>{let a=n();while(t[i]&&t[i][0]===3&&o.includes(t[i][1])){const p=t[i++][1];a=[0,p,a,n()]}return a},pri=()=>{const x=t[i++];if(!x)throw'e';if(x[0]===0)return[1,x[1]];if(x[0]===1){const a=cof(x[1]);if(io(':')){i++;const y=t[i++];if(!y||y[0]!==1)throw'g';const b=cof(y[1]);return[3,Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])]}return[2,a[0],a[1]]}if(x[0]===2){if(io('(')){i++;const a=[];while(!io(')')){a.push(cmp());if(!io(','))break;i++}if(!io(')'))throw'e';i++;return[5,x[1],a]}if(x[1]===T||x[1]===U)return[1,x[1]===T];return[4,x[1]]}if(x[1]==='('){const e=cmp();if(!io(')'))throw'e';i++;return e}throw'u'},una=()=>{if(io('-')||io('+')){const o=t[i++][1];return[6,o,una()]}return pri()},pct=()=>{let a=una();while(io('%')){i++;a=[7,a]}return a},pw=bi(pct,'^'),pr=bi(pw,'*/'),sm=bi(pr,'+-'),cn=bi(sm,'&'),cmp=bi(cn,'<=<>=');const tr=cmp();if(t[i])throw'r';return tr}
function nm(t,s,q){if(t[0]===2)s.push(t);else if(t[0]===3)q.push(t);else if(t[0]===0){nm(t[2],s,q);nm(t[3],s,q)}else if(t[0]===6)nm(t[2],s,q);else if(t[0]===7)nm(t[1],s,q);else if(t[0]===5)for(const a of t[2])nm(a,s,q)}
const con=c=>c[0]==="'"?c.slice(1):c===T?true:c===U?false:/^-?\d+(\.\d+)?$/.test(c)?+c:c;
const EP=Date.UTC(1899,11,30),d2s=(y,m,d)=>Math.round((new Date(0).setUTCFullYear(y,m-1,d)-EP)/864e5);
function evb(text){
const cells=[];
for(const line of text.split('\n')){if(!line)continue;const p=line.split('\t'),m=/^([A-Z])([1-9]\d{0,2})$/.exec(p[0]);cells.push([m[0],m[1].charCodeAt(0)-64,+m[2],p[1]])}
const at=new Map();
for(const cl of cells){const s=cl[3],f=s[0]==='=';cl.push(f,f?par(s.slice(1)):null,f?undefined:con(s));at.set(K(cl[1],cl[2]),cl)}
const fs=[...at.values()].filter(x=>x[4]),dp=new Map();
for(const f of fs){const s=[],q=[];nm(f[5],s,q);const o=new Set();for(const x of s){const g=at.get(K(x[1],x[2]));if(g&&g[4])o.add(g)}for(const r of q)for(const g of fs)if(g[1]>=r[1]&&g[1]<=r[3]&&g[2]>=r[2]&&g[2]<=r[4])o.add(g);dp.set(f,[...o])}
const ci=new Set();
for(const f of fs){const sn=new Set([f]),st=[...dp.get(f)];while(st.length){const w=st.pop();if(w===f){ci.add(f);break}if(!sn.has(w)){sn.add(w);st.push(...dp.get(w))}}}
const cv=(c,r)=>{const x=at.get(K(c,r));if(!x)return null;if(!x[4])return x[6];if(ci.has(x))return E.c;if(x[6]===undefined)try{x[6]=ev(x[5])??0}catch(e){x[6]=e}return x[6]};
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/,
tn=v=>{if(v===+v)return v;if(v===null)return 0;if(isE(v))throw v;if(typeof v=='boolean')return v?1:0;const m=NT.exec(v);if(!m)throw E.v;return m[2]==='%'?Number(m[1])/100:Number(m[1])},
tt=v=>{if(v===v+'')return v;if(v===null)return'';if(isE(v))throw v;if(typeof v=='boolean')return v?T:U;return v===0?'0':''+(+v.toPrecision(15))},
tb=v=>{if(typeof v=='boolean')return v;if(isE(v))throw v;if(v===null)return false;if(v===+v)return v!==0;const u=v.toUpperCase();if(u===T)return true;if(u===U)return false;throw E.v},
rk=v=>v===+v?0:v===v+''?1:2,
ord=(a,b)=>{if(a===null)a=b===+b?0:b===b+''?'':false;if(b===null)b=a===+a?0:a===a+''?'':false;const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x===1){const l=a.toLowerCase(),o=b.toLowerCase();return l<o?-1:l>o?1:0}return a<b?-1:a>b?1:0},
rc=n=>n[0]===3?n:n[0]===2?[3,n[1],n[2],n[1],n[2]]:null,
cs=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(cv(c,r));return o},
nb=a=>{const o=[];for(const x of a){const q=rc(x);if(q){for(const v of cs(q)){if(isE(v))return v;if(v===+v)o.push(v)}}else o.push(tn(ev(x)))}return o},
lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||isE(x)||rk(x)!==rk(v))continue;const o=ord(x,v);if(t===0){if(o===0)return k}else if(t===1?o<=0:o>=0)f=k;else break}return f},
fin=x=>isFinite(x)?x:E.u,
ct=(a,l,h)=>a.length<l||a.length>h,
rq=x=>{const q=rc(x);if(!q)throw E.v;return q},
gv=(a,i)=>Math.trunc(tn(ev(a[i]))),
ag=(a,k)=>{const x=nb(a);if(isE(x))return x;if(k===1){if(!x.length)return E.d;let s=0;for(const v of x)s+=v;return fin(s/x.length)}let s=k===0?0:x.length?x[0]:0;for(const v of x)s=k===0?s+v:k===2?v<s?v:s:v>s?v:s;return k===0?fin(s):s};
const F={SUM(a){return ag(a,0)},AVERAGE(a){return ag(a,1)},MIN(a){return ag(a,2)},MAX(a){return ag(a,3)},
COUNT(a){let n=0;for(const x of a){const q=rc(x);if(q){for(const v of cs(q))if(v===+v)n++;continue}try{const v=ev(x);if(v===+v||typeof v=='boolean')n++;else if(v===v+''){tn(v);n++}}catch(e){}}return n},
IF(a){if(ct(a,2,3))return E.v;const c=tb(ev(a[0]));if(c)return ev(a[1]);return a.length===3?ev(a[2]):false},
VLOOKUP(a){if(ct(a,3,4))return E.v;const v=ev(a[0]);if(isE(v))return v;if(v===null)return E.a;const q=rq(a[1]),c=gv(a,2),p=a.length===4?tb(ev(a[3])):true;if(c<1)return E.v;if(c>q[3]-q[1]+1)return E.f;const k=lk(v,cs([3,q[1],q[2],q[1],q[4]]),p?1:0);if(k<0)return E.a;return cv(q[1]+c-1,q[2]+k)},
INDEX(a){if(ct(a,2,3))return E.v;const q=rq(a[0]);let r=gv(a,1),c=1;if(a.length===3)c=gv(a,2);else if(q[2]===q[4]&&q[3]>q[1]){c=r;r=1}if(r<1||c<1)return E.v;if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return E.f;return cv(q[1]+c-1,q[2]+r-1)},
MATCH(a){if(ct(a,2,3))return E.v;const v=ev(a[0]);if(isE(v))return v;if(v===null)return E.a;const q=rq(a[1]);let t=1;if(a.length===3)t=Math.sign(gv(a,2));if(q[2]!==q[4]&&q[1]!==q[3])return E.a;const k=lk(v,cs(q),t);return k<0?E.a:k+1},
CONCAT(a){let s='';for(const x of a){const q=rc(x);for(const v of q?cs(q):[ev(x)])s+=tt(v)}return s},
LEFT(a){return sd(a,1)},RIGHT(a){return sd(a,0)},
LEN(a){if(ct(a,1,1))return E.v;return tt(ev(a[0])).length},
DATE(a){if(ct(a,3,3))return E.v;const y=gv(a,0),m=gv(a,1),d=gv(a,2);if(y<1900||y>9999)return E.u;const s=d2s(y,m,d);if(s<61||s>2958465)return E.u;return s},
YEAR(a){return pt(a,0)},MONTH(a){return pt(a,1)},DAY(a){return pt(a,2)}};
function sd(a,l){if(ct(a,1,2))return E.v;const t=tt(ev(a[0])),n=a.length===2?gv(a,1):1;if(n<0)return E.v;return l?t.slice(0,n):n===0?'':t.slice(-n)}
function pt(a,k){if(ct(a,1,1))return E.v;let n=Math.floor(tn(ev(a[0])));if(n<61||n>2958465)return E.u;const t=new Date(EP+n*864e5);return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()][k]}
function ev(n){switch(n[0]){case 1:return n[1];case 2:return cv(n[1],n[2]);case 3:return E.v;case 4:return E.m;case 6:{const v=ev(n[2]);if(n[1]==='+')return v;const x=tn(v);return x===0?0:-x}case 7:return tn(ev(n[1]))/100;case 5:{const f=F[n[1]];return f?f(n[2]):E.m}default:return bn(n[1],ev(n[2]),ev(n[3]))}}
function bn(op,a,b){if(op==='&')return tt(a)+tt(b);if(op[0]==='='||op[0]==='<'||op[0]==='>'){if(isE(a))return a;if(isE(b))return b;const o=ord(a,b);return{'=':o===0,'<>':o!==0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[op]}const x=tn(a),y=tn(b);if(op==='/')return y===0?E.d:fin(x/y);if(op==='^'){if(x===0&&y===0)return E.u;if(x===0&&y<0)return E.d;const p=x**y;return p!==p?E.u:fin(p)}return fin({'+':x+y,'-':x-y,'*':x*y}[op])}
const fm=v=>isE(v)?v.e:typeof v=='boolean'?(v?T:U):v===v+''?JSON.stringify(v):v===null?'0':''+(v||0);
return cells.filter(x=>x[3][0]==='=').map(x=>x[0]+'\t'+fm(cv(x[1],x[2]))+'\n').join('')}
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
for(const id of fs.readdirSync(I)){const t=fs.readFileSync(I+'/'+id+'/workbook.txt','utf8');fs.mkdirSync(O+'/'+id,{recursive:true});fs.writeFileSync(O+'/'+id+'/values.txt',evb(t))}
