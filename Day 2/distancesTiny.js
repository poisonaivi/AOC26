// 1 line, 164 char tiny solution:
f=require('node:fs'),p=[...f.readFileSync("p","utf8")].map((c)=>"roygbv".search(c)),c=1;console.log(p.reduce((a,t,i)=>a+(t-(p[i-1]??1)+5)%6+1,0)+" "+(p.length*6-5))