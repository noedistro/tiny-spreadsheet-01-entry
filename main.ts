import*as f from'fs'
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env
const[D,V,R,N,A,U,C]='DIV/0! VALUE! REF! NAME? N/A NUM! CIRC!'.split(' ').map(e=>({e:'#'+e}))
const Y=v=>(typeof v)[0],th=e=>{throw e},fin=x=>isFinite(x)?x:th(U),J=JSON.stringify,cd=s=>s.charCodeAt()-64
const tn=v=>{const t=Y(v),m=t=='s'?/^\s*([+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?)\s*(%?)\s*$/i.exec(v):0;return t=='n'?v:t=='b'?+v:v==null?0:m?+m[1]/(m[4]?100:1):th(V)}
const tt=v=>Y(v)=='s'?v:v==null?'':Y(v)=='b'?v?'TRUE':'FALSE':Number(v.toPrecision(15))+''
const tb=v=>{const t=Y(v),u=t=='s'?v.toUpperCase():'';return t=='b'?v:t=='n'?!!v:v==null?false:u=='TRUE'?true:u=='FALSE'?false:th(V)}
const rk=v=>'nsb'.indexOf(Y(v))
const od=(a,b)=>{a??=[0,'',false][rk(b)]??0;b??=[0,'',false][rk(a)]??0;const d=rk(a)-rk(b);return d?d>0?1:-1:(Y(a)=='s'&&(a=a.toLowerCase(),b=b.toLowerCase()),(a>b)-(a<b))}
const lk=(v,l,t)=>{let f=-1;for(const[i,x]of l.entries()){if(Y(x)!=Y(v))continue;const c=od(x,v);if(!t&&!c)return i;if(t*c>0)break;if(t)f=i}return f}
const ok=v=>{try{tn(v);return 1}catch{}}
const Rg=(r,s)=>({r,s})
const FN='SUM AVERAGE MIN MAX COUNT CONCAT IF VLOOKUP INDEX MATCH LEFT RIGHT LEN DATE YEAR MONTH DAY'.split(' '),AR=[,,,,,,23,34,23,23,12,12,11,33,11,11,11],TB=[,,,,,,,1,0,1]
const TR=/(\d+(?:\.\d+)?)|"((?:[^"]|"")*)"|\$?([A-Z])\$?([1-9]\d{0,2})(?![\w.(])(?::\$?([A-Z])\$?([1-9]\d{0,2})(?![\w.(]))?|([A-Za-z][\w.]*)|(\s+)|(<[>=]?|>=|.)/y
const so=(x,y)=>x-y
const ps=s=>{
const t=[];let i=0;while(i<s.length){TR.lastIndex=i;const m=TR.exec(s);i=TR.lastIndex;const x=m[1]?[0,m[1]*1+'']:m[2]!=null?[0,J(m[2].replaceAll('""','"'))]:m[3]?m[5]?[3,...[cd(m[3]),cd(m[5])].sort(so),...[+m[4],+m[6]].sort(so)]:[2,cd(m[3]),+m[4]]:m[7]?[4,m[7].toUpperCase()]:m[9];x&&t.push(x)}
const refs=[];let p=0
const pr=()=>{const x=t[p++];x||th(0);if(x[0]<5){if(x[0]==0)return x[1];if(x[0]<4){const r=x[0]==2?[x[1],x[1],x[2],x[2]]:x.slice(1);refs.push(r);return`Rg([${r}]${x[0]==2?',1':''})`}if(t[p]=='('){p++;const a=[];while(t[p]!=')')a.push(ex()),t[p]==','?p++:t[p]!=')'&&th(0);p++;const c=FN.indexOf(x[1]),w=AR[c];return c<0||w&&a.length<(w/10|0)||a.length>w%10?'th('+(c<0?'N':'V')+')':`F[${c}]([${a.map((g,j)=>g.slice(0,3)=='Rg('&&(c<6||TB[c]==j)?g:TB[c]==j?'0':`()=>${g}`).join(',')}])`}return x[1]=='TRUE'||x[1]=='FALSE'?x[1].toLowerCase():'th(N)'}x!='('&&th(0);const e=ex();t[p]!=')'&&th(0);p++;return e},un2=()=>{if('+-'.includes(t[p]))return t[p++]=='+'?`u(${un2()})`:`-tn(u(${un2()}))`;let n=pr();while(t[p]=='%')n=`tn(u(${n}))/100`,p++;return n},prec=o=>!o||o[0]<5?0:o=='&'?2:'+-'.includes(o)?3:'*/'.includes(o)?4:o=='^'?5:'=<>'.includes(o[0])?1:0,ex=(m=0)=>{let l=un2();while(prec(t[p])>m){const o=t[p++],r=ex(prec(o));l=o=='&'?`tt(u(${l}))+tt(u(${r}))`:'=<>'.includes(o[0])?`od(u(${l}),u(${r}))${{'=':'==0','<>':'!=0','<':'<0','>':'>0','<=':'<=0','>=':'>=0'}[o]}`:`OP('${o}',tn(u(${l})),tn(u(${r})))`}return l}
const e=ex();t[p]&&th(0);return[e,refs]
}
const fm=v=>v?.e||(Y(v)=='b'?v?'TRUE':'FALSE':Y(v)=='s'?J(v):v+'')
const evl=text=>{
const M=[],FL=[],mm=[]
for(const m of text.matchAll(/^([A-Z])([1-9]\d{0,2})\t(.*)/gm)){const c=cd(m[1]),r=+m[2];M[r*32+c]={c,r,s:m[3],k:r*32+c,n:m[1]+m[2]}}
M.forEach(cl=>{const s=cl.s;if(s[0]=='='){cl.f=1;try{[cl.j,cl.refs]=ps(s.slice(1))}catch{cl.refs=[]}FL.push(cl)}else cl.v=s[0]=="'"?s.slice(1):s=='TRUE'||s=='FALSE'?s[0]=='T':/^-?\d+(\.\d+)?$/.test(s)?+s:s})
for(const f of FL){const set=[];for(const n of f.refs)for(let y=n[2];y<=n[3];y++)for(let x=n[0];x<=n[1];x++)M[y*32+x]?.f&&set.push(y*32+x);f.e=set}
const reach=(a,b,s={})=>M[a].e.some(k=>k==b||!s[k]&&(s[k]=1,reach(k,b,s)))
for(const f of FL)reach(f.k,f.k)&&(f.cy=1)
const vl=(c,r)=>{const k=r*32+c,cl=M[k];return mm[k]??(mm[k]=!cl?null:cl.cy?C:!cl.f?cl.v:!cl.j?V:te(cl))},cv=(c,r)=>{const v=vl(c,r);return v?.e?th(v):v},u=v=>v?.r?v.s?cv(v.r[0],v.r[2]):th(V):v,tr=f=>{try{return u(f())}catch(e){return e}},te=cl=>{const x=tr(()=>eval(cl.j));return x?.e?x:Y(x)=='o'&&x?V:x??0}
const cs=r=>{const o=[];for(let y=r[2];y<=r[3];y++)for(let x=r[0];x<=r[1];)o.push(vl(x++,y));return o},wk=(args,f)=>{for(const a of args)a?.r?cs(a.r).forEach(v=>f(v,1)):f(tr(a),0)}
const E=(a,i)=>u(a[i]()),W=(a,i)=>Math.trunc(tn(E(a,i))),T=a=>tt(E(a,0)),lv=a=>E(a,0)??th(A),rr=a=>a?.r?a.r:th(V)
const OP=(o,x,y)=>o=='/'?y?fin(x/y):th(D):o=='^'?!x&&y<=0?th(y<0?D:U):fin(x**y):fin(o=='+'?x+y:o=='-'?x-y:x*y)
const agg=c=>a=>{const n=[];wk(a,(v,r)=>v?.e?th(v):r?Y(v)=='n'&&n.push(v):n.push(tn(v)));let s=0,m=n[0];for(const x of n)s+=x,m=c==2?x<m?x:m:x>m?x:m;return c>1?n.length?m:0:c&&!n.length?th(D):fin(c?s/n.length:s)}
const side=c=>a=>{const s=T(a),k=a.length>1?W(a,1):1;return k<0?th(V):c?s.slice(0,k):k?s.slice(-k):''}
const ymd=c=>a=>{const f=Math.floor(tn(E(a,0))),dt=new Date((f-25569)*864e5);return f<61||f>2958465?th(U):[dt.getUTCFullYear(),dt.getUTCMonth()+1,dt.getUTCDate()][c]}
const L2=a=>[lv(a),rr(a[1]),a.length>2?W(a,2):1]
const F=[agg(0),agg(1),agg(2),agg(3),a=>{let k=0;wk(a,(v,r)=>{r?Y(v)=='n'&&k++:!v?.e&&v!=null&&(Y(v)!='s'||ok(v))&&k++});return k},a=>{let o='';wk(a,v=>o+=v?.e?th(v):tt(v));return o},a=>tb(E(a,0))?a[1]():a.length>2?a[2]():false,a=>{const[v,r,col]=L2(a),i=lk(v,cs([r[0],r[0],r[2],r[3]]),a.length>3?tb(E(a,3))?1:0:1);return col<1?th(V):col>r[1]-r[0]+1?th(R):i<0?th(A):cv(r[0]+col-1,r[2]+i)},a=>{const r=rr(a[0]),h=r[3]-r[2]+1,w=r[1]-r[0]+1,k=W(a,1),rc=a.length==2?h==1&&w>1?[1,k]:[k,1]:[k,W(a,2)];return rc[0]<1|rc[1]<1?th(V):rc[0]>h|rc[1]>w?th(R):cv(r[0]+rc[1]-1,r[2]+rc[0]-1)},a=>{const[v,r,t]=L2(a),i=lk(v,cs(r),Math.sign(t));return r[3]>r[2]&&r[1]>r[0]||i<0?th(A):i+1},side(1),side(0),a=>T(a).length,a=>{const y=W(a,0),dt=new Date(0);dt.setUTCFullYear(y,W(a,1)-1,1);const s=dt/864e5+25569+W(a,2)-1;return y<1900||y>9999||!(s>=61&&s<=2958465)?th(U):s},ymd(0),ymd(1),ymd(2)]
return FL.map(f=>`${f.n}\t${fm(vl(f.c,f.r))}\n`).join('')
}
for(const id of f.readdirSync(I)){const o=O+'/'+id;f.mkdirSync(o,{recursive:true});f.writeFileSync(o+'/values.txt',evl(f.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
