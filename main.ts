import fs from'node:fs'
const K=Math,F=x=>x*0===0?x:U,TN=/^\s*(-?\d+\.?\d*)\s*(%?)\s*$/
const[D,V,E,M,A,U,C]='#DIV/0! #VALUE! #REF! #NAME? #N/A #NUM! #CIRC!'.split(' ').map(c=>({e:c}))
const X=e=>{throw e},Y=v=>{if(v&&v.e)throw v;if(Array.isArray(v))throw V}
const rk=v=>+v===v?0:''+v===v?1:2,z=v=>+v===v?0:''+v===v?'':!1,B={TRUE:!0,FALSE:!1}
let m
const N=v=>{Y(v);if(+v===v)return v;if(v==null)return 0;if(v===!0||v===!1)return v?1:0;let q=TN.exec(v);if(!q)X(V);return+q[1]/(q[2]?100:1)}
const T=v=>{Y(v);if(typeof v=='string')return v;if(v==null)return'';if(v===!0||v===!1)return v?'TRUE':'FALSE';return''+(+v.toPrecision(15))}
const H=v=>{Y(v);if(v===!0||v===!1)return v;if(v==null)return!1;if(+v===v)return v!==0;let u=v.toUpperCase();if(u==='TRUE')return!0;if(u==='FALSE')return!1;X(V)}
const O=(a,b)=>{Y(a);Y(b);a??=z(b);b??=z(a);let x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x===1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0}
const g=(c,r)=>{let x=m.get(r*32+c);if(!x)return null;if(x.t){if(x.b)return C;x.b=1;try{let v=x.t();x.v=v==null?0:v}catch(e){x.v=e?.e?e:M}x.b=x.t=0}return x.v}
const CS=q=>{let o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(g(c,r));return o}
const LK=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){let x=l[k];if(x==null||x&&x.e||rk(x)!==rk(v))continue;let o=O(x,v);if(t===0){if(o===0)return k}else if(t===1?o<=0:o>=0)f=k}return f}
const NS=a=>{let o=[];for(let x of a){if(Array.isArray(x))for(let v of CS(x)){if(v&&v.e)throw v;if(+v===v)o.push(v)}else o.push(N(x))}return o}
const G={
SUM:(...a)=>F(NS(a).reduce((s,v)=>s+v,0)),
AVERAGE:(...a)=>{let x=NS(a);return x.length?F(x.reduce((s,v)=>s+v,0)/x.length):D},
MIN:(...a)=>{let x=NS(a);return x.length?K.min(...x):0},
MAX:(...a)=>{let x=NS(a);return x.length?K.max(...x):0},
COUNT:(...a)=>{let n=0;for(let x of a){if(Array.isArray(x)){for(let v of CS(x))if(+v===v)n++}else if(+x===x||x===!0||x===!1||typeof x=='string'&&TN.test(x))n++}return n},
CONCAT:(...a)=>{let s='';for(let x of a){if(Array.isArray(x))for(let v of CS(x))s+=T(v);else s+=T(x)}return s},
VLOOKUP:(...a)=>{let v=a[0];if(v&&v.e)throw v;if(v==null)X(A);let q=a[1],c=K.trunc(N(a[2])),p=a.length>3?H(a[3]):!0;if(c<1)X(V);if(c>q[2]-q[0]+1)X(E);let k=LK(v,CS([q[0],q[1],q[0],q[3]]),p?1:0);if(k<0)X(A);return g(q[0]+c-1,q[1]+k)},
INDEX:(...a)=>{let q=a[0],r=K.trunc(N(a[1])),c=1;if(a.length>2)c=K.trunc(N(a[2]));else if(q[1]===q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)X(V);if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)X(E);return g(q[0]+c-1,q[1]+r-1)},
MATCH:(...a)=>{let v=a[0];if(v&&v.e)throw v;if(v==null)X(A);let q=a[1],t=a.length>2?K.sign(K.trunc(N(a[2]))):1;if(q[1]!==q[3]&&q[0]!==q[2])X(A);let k=LK(v,CS(q),t);return k<0?A:k+1},
LEFT:(...a)=>SD(a,1),RIGHT:(...a)=>SD(a,0),LEN:(...a)=>T(a[0]).length,
DATE:(...a)=>{let y=K.trunc(N(a[0])),o=K.trunc(N(a[1])),d=K.trunc(N(a[2]));if(y<1900||y>9999)X(U);let s=Date.UTC(y,o-1,d)/864e5+25569;if(!(s>=61&&s<=2958465))X(U);return s},
YEAR:(...a)=>PT(a,0),MONTH:(...a)=>PT(a,1),DAY:(...a)=>PT(a,2)
}
const SD=(a,l)=>{let t=T(a[0]);let n=a.length>1?K.trunc(N(a[1])):1;if(n<0)X(V);return l?t.slice(0,n):n===0?'':t.slice(-n)}
const PT=(a,k)=>{let n=K.trunc(N(a[0]));if(!(n>=61&&n<=2958465))X(U);return+new Date((n-25569)*864e5).toJSON().slice(0,10).split('-')[k]}
const DV=(a,b)=>{a=N(a);b=N(b);return b?F(a/b):D}
const PW=(a,b)=>{a=N(a);b=N(b);return a?F(a**b):b?b<0?D:0:U}
const TOK=/\s*(?:([\d.]+)|("[^"]*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)|([A-Za-z]+)|(<>|<=|>=|[-+*/^&=<>%(),]))/y
const at=s=>[s.charCodeAt()-64,+s.slice(1)]
function prs(s){
let T=[],t,i=0;TOK.lastIndex=0
while(TOK.lastIndex<s.length&&(t=TOK.exec(s)))T.push(t)
const P={'&':0,'=':0,'<>':0,'<':0,'>':0,'<=':0,'>=':0,'+':1,'-':1,'*':2,'/':2,'^':3},J=v=>T[i]?.[5]===v
const L=()=>{
let q=T[i++]
if(q[1]||q[2])return q[1]||q[2]
if(q[3]){let s=q[3].replaceAll('$','').split(':'),a=at(s[0]);if(!s[1])return 'g('+a[0]+','+a[1]+')';let c=at(s[1]);return '['+a[0]+','+a[1]+','+c[0]+','+c[1]+']'}
if(q[4]){let w=q[4].toUpperCase();if(J('(')){i++;let a=[];for(;!J(')');i++){a.push(E(0));if(!J(','))break}i++;if(w==='IF')return a.length>1&&a.length<4?'H('+a[0]+')?'+a[1]+':'+(a[2]||'!1'):'V';return 'G.'+w+'('+a+')'}return w==='TRUE'?'!0':w==='FALSE'?'!1':'M'}
let r=E(0);i++;return r}
const E=p=>{
let a
if(J('-')){i++;a='(-N('+E(4)+')||0)'}
else if(J('+')){i++;a=E(4)}
else a=L()
for(;;){
if(J('%')){i++;a='N('+a+')/100';continue}
let o=T[i]?.[5],q=P[o]
if(q===undefined||q<p)break
i++
let b=E(q+1)
a=o==='&'?'T('+a+')+T('+b+')':o==='+'||o==='-'||o==='*'?'F(N('+a+')'+o+'N('+b+'))':o==='/'?'DV('+a+','+b+')':o==='^'?'PW('+a+','+b+')':'O('+a+','+b+')'+(o==='='?'==0':o==='<>'?'!=0':o+'0')}
return a}
return E(0)}
function wb(t){m=new Map();let Q=[];for(let l of t.trim().split('\n')){let[r,s]=l.split('\t'),[c,n]=at(r),x={c,r:n,f:r};if(s[0]==='='){try{let p=prs(s.slice(1));x.t=()=>eval(p)}catch{x.t=()=>M}Q.push(x)}else x.v=s[0]==="'"?s.slice(1):B[s]??(+s==s?+s:s);m.set(n*32+c,x)}return Q.map(x=>{let v=g(x.c,x.r);return x.f+'\t'+(v&&v.e?v.e:v===!0||v===!1?v?'TRUE':'FALSE':''+v===v?'"'+v+'"':''+v)+'\n'}).join('')}
const I=process.env.MAKEFUN_INPUT_DIR||'/input',Z=process.env.MAKEFUN_OUTPUT_DIR||'/output'
for(let id of fs.readdirSync(I)){let d=Z+'/'+id,p=d+'/values.txt';fs.mkdirSync(d,{recursive:!0});fs.chmodSync(d,493);fs.writeFileSync(p,wb(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')));fs.chmodSync(p,420)}
