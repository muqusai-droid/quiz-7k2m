const K=[],H0=[];
(function(){let n=2,c=0;while(c<64){let p=1;for(let i=2;i*i<=n;i++)if(n%i===0){p=0;break}
if(p){if(c<8)H0[c]=Math.floor((Math.sqrt(n)%1)*4294967296)>>>0;K[c]=Math.floor((Math.cbrt(n)%1)*4294967296)>>>0;c++}n++}})();
const rr=(x,n)=>(x>>>n)|(x<<(32-n));
function sha256(s){
  const b=Array.from(new TextEncoder().encode(s));const l=b.length*8;
  b.push(0x80);while(b.length%64!==56)b.push(0);
  for(let i=7;i>=0;i--)b.push(i>3?0:(l>>>(i*8))&255);
  let h=H0.slice();
  for(let o=0;o<b.length;o+=64){
    const w=[];for(let i=0;i<16;i++)w[i]=((b[o+4*i]<<24)|(b[o+4*i+1]<<16)|(b[o+4*i+2]<<8)|b[o+4*i+3])>>>0;
    for(let i=16;i<64;i++){const a=w[i-15],c=w[i-2];
      w[i]=(w[i-16]+(rr(a,7)^rr(a,18)^(a>>>3))+w[i-7]+(rr(c,17)^rr(c,19)^(c>>>10)))>>>0}
    let [a,b2,c,d,e,f,g,hh]=h;
    for(let i=0;i<64;i++){
      const t1=(hh+(rr(e,6)^rr(e,11)^rr(e,25))+((e&f)^(~e&g))+K[i]+w[i])>>>0;
      const t2=((rr(a,2)^rr(a,13)^rr(a,22))+((a&b2)^(a&c)^(b2&c)))>>>0;
      hh=g;g=f;f=e;e=(d+t1)>>>0;d=c;c=b2;b2=a;a=(t1+t2)>>>0}
    h=[a,b2,c,d,e,f,g,hh].map((v,i)=>(h[i]+v)>>>0)}
  return h.map(v=>v.toString(16).padStart(8,"0")).join("");
}
function decrypt(b64,key){
  const bin=atob(b64),out=[];let ks=[],c=0;
  for(let i=0;i<bin.length;i++){
    if(!ks.length){const hx=sha256(key+(c++));for(let j=0;j<64;j+=2)ks.push(parseInt(hx.substr(j,2),16))}
    out.push(bin.charCodeAt(i)^ks.shift())}
  return new TextDecoder().decode(new Uint8Array(out));
}
if(typeof module!=="undefined")module.exports={sha256,decrypt};
