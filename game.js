/* Quayside Rush v1.0.0 */
(()=>{var It=Math.PI*2,wt=(r,t,e)=>r<t?t:r>e?e:r,ne=(r,t,e)=>r+(t-r)*e;var Ue=(r,t,e,i)=>{let n=r-e,s=t-i;return n*n+s*s},Ge=(r,t,e,i)=>Math.sqrt(Ue(r,t,e,i));function sn(r){return r=(r+Math.PI)%It,r<0&&(r+=It),r-Math.PI}var bi=(r,t)=>1-Math.exp(-r*t);function Hi(r){let t=r>>>0,e=()=>{t=t+1831565813>>>0;let i=t;return i=Math.imul(i^i>>>15,i|1),i^=i+Math.imul(i^i>>>7,i|61),((i^i>>>14)>>>0)/4294967296};return e.range=(i,n)=>i+(n-i)*e(),e.int=(i,n)=>Math.floor(i+(n-i+1)*e()),e.pick=i=>i[Math.floor(e()*i.length)],e.chance=i=>e()<i,e}var Ut=Hi((Date.now()^2654435769)>>>0);function gs(r){if(r[0]!=="#"){let e=r.match(/\d+/g);return[+e[0],+e[1],+e[2]]}let t=parseInt(r.slice(1),16);return[t>>16&255,t>>8&255,t&255]}function B(r,t,e){let i=gs(r),n=gs(t),s=Math.round(ne(i[0],n[0],e)),o=Math.round(ne(i[1],n[1],e)),a=Math.round(ne(i[2],n[2],e));return`rgb(${s},${o},${a})`}function Q(r,t){let e=gs(r);return`rgba(${e[0]},${e[1]},${e[2]},${t})`}function Li(r){return"$"+Math.max(0,Math.round(r)).toString().replace(/\B(?=(\d{3})+(?!\d))/g,",")}function Jh(r){let t=Math.max(0,Math.ceil(r)),e=Math.floor(t/60),i=t%60;return`${e}:${i<10?"0":""}${i}`}var y={ink:"#0f1220",slate:"#2a3048",mist:"#e8ecf6",amber:"#ffb547",teal:"#3ad1c3",coral:"#ff4d6a"},Qt={water:B(y.ink,y.teal,.18),waterLight:B(y.ink,y.teal,.32),quay:B(y.slate,y.mist,.28),quayEdge:B(y.slate,y.mist,.45),asphalt:B(y.ink,y.slate,.78),asphaltDark:B(y.ink,y.slate,.55),sidewalk:B(y.slate,y.mist,.22),curb:B(y.slate,y.mist,.38),lot:B(y.ink,y.slate,.92),grass:B(y.ink,y.teal,.3),grassLight:B(y.ink,y.teal,.4),tree:B(y.ink,y.teal,.42),treeLight:B(y.ink,y.teal,.58),marking:"rgba(232,236,246,0.42)",markingAmber:"rgba(255,181,71,0.55)",shadow:"rgba(15,18,32,0.5)",wallLit:B(y.slate,y.mist,.18),wallDark:B(y.ink,y.slate,.7),window:"rgba(255,181,71,0.75)",windowCool:"rgba(58,209,195,0.55)",container:[B(y.coral,y.ink,.45),B(y.teal,y.ink,.45),B(y.amber,y.ink,.5),B(y.slate,y.mist,.3)]},mo={downtown:[B(y.slate,y.mist,.2),B(y.slate,y.mist,.3),B(y.slate,y.teal,.25),B(y.slate,y.ink,.25)],oldtown:[B(y.coral,y.slate,.62),B(y.amber,y.slate,.68),B(y.coral,y.ink,.6),B(y.slate,y.mist,.12)],hillside:[B(y.amber,y.slate,.55),B(y.coral,y.slate,.55),B(y.teal,y.slate,.6),B(y.mist,y.slate,.55)],docks:[B(y.slate,y.mist,.35),B(y.teal,y.slate,.7),B(y.slate,y.ink,.1)],mixed:[B(y.slate,y.mist,.25),B(y.amber,y.slate,.72),B(y.teal,y.slate,.72),B(y.slate,y.ink,.2)]},go=[B(y.mist,y.slate,.25),B(y.slate,y.mist,.15),B(y.teal,y.ink,.45),B(y.coral,y.ink,.5),B(y.amber,y.ink,.55),B(y.mist,y.teal,.25),B(y.slate,y.ink,.3)],ys=[B(y.amber,y.mist,.55),B(y.amber,y.mist,.25),B(y.amber,y.coral,.25),B(y.amber,y.ink,.45),B(y.coral,y.ink,.62)],fr=[B(y.teal,y.slate,.35),B(y.coral,y.slate,.35),B(y.amber,y.slate,.4),B(y.mist,y.slate,.4),B(y.slate,y.ink,.1)];var Zt=40,Di=2,jl=8,Ni=9,fe=80,Kl=20,pr=20,xe=70,Dn=78,Se=xe*Zt,mi=Dn*Zt,vs=68*Zt,ke=70*Zt,Zl=r=>(Di+r*jl)*Zt,xs=r=>Zl(r)+fe/2,jh=[{t:"v",c:4,r:1},{t:"h",c:4,r:4},{t:"v",c:6,r:7}],Jl=(r,t,e)=>jh.some(i=>i.t===r&&i.c===t&&i.r===e);function Vf(r,t){return t<=1?"hillside":t>=6&&r>=4?"docks":r<=2?"oldtown":r>=3&&r<=6&&t>=2&&t<=5?"downtown":"midtown"}var yo=class{constructor(){this.rng=Hi(334462),this.buildings=[],this.boxes=[],this.circles=[],this.trees=[],this.ground=[],this.lamps=[],this.blocks=[],this.parkingSpots=[],this.spots=[],this.cranes=[],this.nodes=[],this.segments=[],this.garage=null,this.landmarks=[],this.build()}build(){this.buildRoadGraph(),this.buildBlocks(),this.buildBoundaries(),this.buildLamps(),this.buildSpots(),this.buildCollisionGrid(),this.buildNavGrid()}buildRoadGraph(){for(let e=0;e<Ni;e++)for(let i=0;i<Ni;i++)this.nodes.push({id:e*Ni+i,c:i,r:e,x:xs(i),y:xs(e),links:[]});let t=(e,i)=>this.nodes[i*Ni+e];for(let e=0;e<Ni;e++)for(let i=0;i<Ni;i++)i<Ni-1&&!Jl("h",i,e)&&this.link(t(i,e),t(i+1,e)),e<Ni-1&&!Jl("v",i,e)&&this.link(t(i,e),t(i,e+1));this.node=t}link(t,e){let i={id:this.segments.length,a:t.id,b:e.id};this.segments.push(i),t.links.push(e.id),e.links.push(t.id)}hasSegment(t,e,i){return!Jl(t,e,i)}buildBlocks(){let t=new Set,e=(s,o)=>({x:Zl(s)+fe,y:Zl(o)+fe,w:jl*Zt-fe,h:jl*Zt-fe}),i=[];for(let s of jh)if(s.t==="v"){let o=e(s.c-1,s.r),a=e(s.c,s.r);t.add(`${s.c-1},${s.r}`).add(`${s.c},${s.r}`),i.push({i:s.c-1,j:s.r,x:o.x,y:o.y,w:a.x+a.w-o.x,h:o.h,merged:!0})}else{let o=e(s.c,s.r-1),a=e(s.c,s.r);t.add(`${s.c},${s.r-1}`).add(`${s.c},${s.r}`),i.push({i:s.c,j:s.r-1,x:o.x,y:o.y,w:o.w,h:a.y+a.h-o.y,merged:!0})}for(let s=0;s<Ni-1;s++)for(let o=0;o<Ni-1;o++)t.has(`${o},${s}`)||i.push({i:o,j:s,...e(o,s),merged:!1});for(let s of i){let o=Vf(s.i,s.j),a={...s,district:o,type:"buildings"};this.blocks.push(a)}let n=(s,o)=>this.blocks.find(a=>a.i===s&&a.j===o);n(3,1).type="park",n(4,3).type="plaza",n(5,7).type="yard",n(2,6).type="garage";for(let s of this.blocks){if(s.type!=="buildings")continue;let o=Hi(s.i*131+s.j*977+7);s.district==="hillside"?s.type=o()<.18?"park":"houses":s.district==="docks"?s.type=o()<.3?"lot":"docks":s.district==="downtown"?s.type=o()<.2?"lot":"towers":s.district==="oldtown"?s.type=o()<.16?"lot":"rows":s.type=o()<.25?"lot":o()<.5?"towers":"rows"}for(let s of this.blocks)this.fillBlock(s)}addBuilding(t,e,i,n,s,o,a="building",c){let l=this.rng,h=mo[o]||mo.mixed,u={x:t,y:e,w:i,h:n,height:s,roof:c||l.pick(h),district:o,kind:a,detail:Math.floor(l()*1e3)};return this.buildings.push(u),this.boxes.push({x:t,y:e,w:i,h:n,kind:a}),u}addTree(t,e,i,n=!0){this.trees.push({x:t,y:e,r:i,shade:this.rng()}),n&&this.circles.push({x:t,y:e,r:Math.max(6,i*.42),kind:"tree"})}fillBlock(t){let e=Hi(t.i*7919+t.j*104729+3),i=t.x+pr,n=t.y+pr,s=t.w-pr*2,o=t.h-pr*2;switch(this.ground.push({kind:"sidewalk",x:t.x,y:t.y,w:t.w,h:t.h}),t.type){case"park":{this.ground.push({kind:"grass",x:i,y:n,w:s,h:o});let a=i+s/2,c=n+o/2;if(this.ground.push({kind:"path",x:i,y:c-10,w:s,h:20}),this.ground.push({kind:"path",x:a-10,y:n,w:20,h:o}),t.merged){let d=i+s*.25-75,f=n+o*.3-90/2;this.ground.push({kind:"pond",x:d,y:f,w:150,h:90}),this.boxes.push({x:d+8,y:f+8,w:134,h:74,kind:"pond"}),this.landmarks.push({name:"park",x:a,y:c})}this.ground.push({kind:"fountain",x:a,y:c,r:26}),this.circles.push({x:a,y:c,r:24,kind:"fountain"});let l=Math.round(s*o/5200);for(let h=0;h<l;h++){let u=e.range(i+16,i+s-16),d=e.range(n+16,n+o-16);Math.abs(u-a)<34||Math.abs(d-c)<34||this.boxes.some(f=>f.kind==="pond"&&u>f.x-30&&u<f.x+f.w+30&&d>f.y-30&&d<f.y+f.h+30)||this.trees.some(f=>(f.x-u)**2+(f.y-d)**2<900)||this.addTree(u,d,e.range(15,22))}break}case"plaza":{this.ground.push({kind:"plaza",x:i,y:n,w:s,h:o});let a=i+s/2,c=n+o/2;this.ground.push({kind:"fountain",x:a,y:c,r:40}),this.circles.push({x:a,y:c,r:38,kind:"fountain"}),this.addBuilding(i+30,n+10,s-60,80,120,"downtown","hall"),this.addBuilding(i+40,n+o-100,s-80,90,260,"downtown","tower");for(let[l,h]of[[-80,0],[80,0]])this.addTree(a+l,c+h,16);this.landmarks.push({name:"plaza",x:a,y:c});break}case"yard":{this.ground.push({kind:"concrete",x:i,y:n,w:s,h:o}),this.fillContainers(i+10,n+10,s-20,o-20,e,!0),this.landmarks.push({name:"yard",x:i+s/2,y:n+o/2});break}case"garage":{this.ground.push({kind:"lot",x:i,y:n,w:s,h:o});let a=this.addBuilding(i+20,n+10,s-40,92,60,"oldtown","garage");a.roof=mo.oldtown[1],this.addBuilding(i,n+120,46,o-120,70,"oldtown"),this.addBuilding(i+s-46,n+120,46,o-120,70,"oldtown"),this.ground.push({kind:"garagePad",x:i+56,y:n+108,w:s-112,h:o-108}),this.garage={x:i+s/2,y:n+o-50,carX:i+s/2,carY:n+150,carAngle:Math.PI/2,doorX:i+s/2,doorY:n+104},this.landmarks.push({name:"garage",x:this.garage.x,y:this.garage.y});break}case"houses":{this.ground.push({kind:"grass",x:i,y:n,w:s,h:o});let a=2,c=2,l=s/a,h=o/c;for(let u=0;u<a;u++)for(let d=0;d<c;d++){let f=i+u*l,p=n+d*h,v=e.range(48,62),m=e.range(46,60),g=f+(l-v)/2+e.range(-6,6),_=p+(h-m)/2+e.range(-6,6);this.addBuilding(g,_,v,m,e.range(26,40),"hillside","house"),e()<.35?this.ground.push({kind:"pool",x:f+8,y:p+8,w:26,h:18}):this.addTree(f+e.range(10,22),p+e.range(10,22),e.range(12,16)),e()<.6&&this.addTree(f+l-e.range(10,20),p+h-e.range(10,20),e.range(11,15))}break}case"lot":{this.ground.push({kind:"lot",x:i,y:n,w:s,h:o});let a=30,c=Math.floor((s-20)/a),l=i+(s-c*a)/2;for(let h=0;h<c;h++){let u=l+h*a+a/2;this.ground.push({kind:"stall",x:l+h*a,y:n+6,w:a,h:52}),this.ground.push({kind:"stall",x:l+h*a,y:n+o-58,w:a,h:52}),this.parkingSpots.push({x:u,y:n+32,angle:Math.PI/2}),this.parkingSpots.push({x:u,y:n+o-32,angle:-Math.PI/2})}this.addBuilding(i+s/2-16,n+o/2-12,32,24,26,t.district,"booth");break}case"docks":{this.ground.push({kind:"concrete",x:i,y:n,w:s,h:o}),e()<.5?(this.addBuilding(i+10,n+10,s-20,o*.48,e.range(58,72),"docks","warehouse"),this.fillContainers(i+10,n+o*.55+6,s-20,o*.45-16,e,!1)):this.fillContainers(i+10,n+10,s-20,o-20,e,!1);break}case"towers":{this.ground.push({kind:"plaza",x:i,y:n,w:s,h:o});let a=e();if(a<.4)this.addBuilding(i+18,n+18,s-18*2,o-18*2,e.range(200,320),t.district,"tower");else if(a<.75){let c=e.range(.42,.58);this.addBuilding(i+8,n+8,s*c-20,o-16,e.range(150,280),t.district,"tower"),this.addBuilding(i+s*c+12,n+8,s*(1-c)-20,o-16,e.range(120,240),t.district,"tower")}else{let c=(s-36)/2,l=(o-36)/2;for(let h=0;h<2;h++)for(let u=0;u<2;u++){if(e()<.2){this.addTree(i+12+h*(c+12)+c/2,n+12+u*(l+12)+l/2,18);continue}this.addBuilding(i+12+h*(c+12),n+12+u*(l+12),c,l,e.range(110,230),t.district,"tower")}}break}case"rows":default:{this.ground.push({kind:"lot",x:i,y:n,w:s,h:o});let a=30,c=e()<.5,l=t.district==="oldtown"?[44,96]:[70,150],h=c?[{x:i,y:n,w:(s-a)/2,h:o},{x:i+(s+a)/2,y:n,w:(s-a)/2,h:o}]:[{x:i,y:n,w:s,h:(o-a)/2},{x:i,y:n+(o+a)/2,w:s,h:(o-a)/2}];for(let u of h){let d=e.int(1,3),f=c?u.h:u.w,p=4,v=0;for(let m=0;m<d;m++){let g=m===d-1?f-v:Math.round(f/d+e.range(-14,14)),_=c?u.x:u.x+v,M=c?u.y+v:u.y,b=c?u.w:g-(m===d-1?0:p),w=c?g-(m===d-1?0:p):u.h;this.addBuilding(_,M,b,w,e.range(l[0],l[1]),t.district,"row"),v+=g}}break}}}fillContainers(t,e,i,n,s,o){let l=Math.floor(i/86),h=Math.floor(n/32),u=t+(i-l*86+22)/2;for(let d=0;d<l;d++)for(let f=0;f<h;f++){if(f%3===2||s()<.22)continue;let p=s()<.4?2:1,v=u+d*86,m=e+f*32,g=this.addBuilding(v,m,64,24,22*p,"docks","container",null);g.container=s.int(0,3)}o&&this.cranes.push({x:t+i/2,y:e+n/2,w:i*.9,span:n+40,phase:s()*6})}buildBoundaries(){this.boxes.push({x:-200,y:-200,w:Se+400,h:200+Di*Zt,kind:"edge"}),this.boxes.push({x:-200,y:-200,w:200+Di*Zt,h:mi+400,kind:"edge"}),this.boxes.push({x:Se-Di*Zt,y:-200,w:200+Di*Zt,h:mi+400,kind:"edge"});let t=Hi(99),e=Di*Zt;for(let n=10;n<Se;n+=34)this.trees.push({x:n+t.range(-6,6),y:e-22+t.range(-6,6),r:t.range(18,24),shade:t()}),this.trees.push({x:n+t.range(-6,6),y:e-60+t.range(-6,6),r:t.range(18,24),shade:t()});for(let n=e-40;n<ke+20;n+=34)for(let s of[e-22,e-60,Se-e+22,Se-e+60])this.trees.push({x:s+t.range(-6,6),y:n+t.range(-6,6),r:t.range(18,24),shade:t()});this.piers=[{x:xs(2)-50,y:ke,w:100,h:150},{x:xs(6)-70,y:ke,w:140,h:210}];let i=[Di*Zt,...this.piers.flatMap(n=>[n.x,n.x+n.w]),Se-Di*Zt];for(let n=0;n<i.length;n+=2)this.boxes.push({x:i[n],y:ke,w:i[n+1]-i[n],h:mi-ke+200,kind:"water"});for(let n of this.piers){this.boxes.push({x:n.x,y:n.y+n.h,w:n.w,h:mi-n.y-n.h+200,kind:"water"});for(let s=n.y+30;s<n.y+n.h-10;s+=50)this.ground.push({kind:"bollard",x:n.x+6,y:s}),this.ground.push({kind:"bollard",x:n.x+n.w-6,y:s})}for(let n=Di*Zt+30;n<Se-Di*Zt;n+=70)this.piers.some(s=>n>s.x-10&&n<s.x+s.w+10)||this.ground.push({kind:"bollard",x:n,y:ke-6});this.landmarks.push({name:"pier",x:this.piers[1].x+this.piers[1].w/2,y:this.piers[1].y+120})}buildLamps(){for(let t of this.segments){let e=this.nodes[t.a],i=this.nodes[t.b],n=e.r===i.r,s=n?i.x-e.x:i.y-e.y;for(let o=100;o<s-60;o+=160)n?(this.lamps.push({x:e.x+o,y:e.y-fe/2-8}),this.lamps.push({x:e.x+o+80,y:e.y+fe/2+8})):(this.lamps.push({x:e.x-fe/2-8,y:e.y+o+80}),this.lamps.push({x:e.x+fe/2+8,y:e.y+o}))}for(let t=Di*Zt+60;t<Se-Di*Zt;t+=180)this.lamps.push({x:t,y:ke-20})}buildSpots(){for(let t of this.segments){let e=this.nodes[t.a],i=this.nodes[t.b],n=Math.sign(i.x-e.x),s=Math.sign(i.y-e.y),o=Math.abs(i.x-e.x)+Math.abs(i.y-e.y);for(let a of[.35,.65])for(let c of[1,-1]){let l=n*c,h=s*c,u=-h,d=l,f=c===1?a:1-a,p=e.x+(i.x-e.x)*f+u*30,v=e.y+(i.y-e.y)*f+d*30,m=this.districtAt(p+u*60,v+d*60);this.spots.push({x:p,y:v,angle:Math.atan2(h,l),district:m,seg:t.id})}}}districtAt(t,e){if(e>vs-40)return"docks";for(let i of this.blocks)if(t>=i.x-40&&t<=i.x+i.w+40&&e>=i.y-40&&e<=i.y+i.h+40)return i.district;return"midtown"}buildCollisionGrid(){this.cell=160,this.gcols=Math.ceil((Se+400)/this.cell),this.grows=Math.ceil((mi+400)/this.cell),this.grid=Array.from({length:this.gcols*this.grows},()=>({boxes:[],circles:[]}));let t=(e,i,n,s,o)=>{let a=wt(Math.floor((e+200)/this.cell),0,this.gcols-1),c=wt(Math.floor((n+200)/this.cell),0,this.gcols-1),l=wt(Math.floor((i+200)/this.cell),0,this.grows-1),h=wt(Math.floor((s+200)/this.cell),0,this.grows-1);for(let u=l;u<=h;u++)for(let d=a;d<=c;d++)o(this.grid[u*this.gcols+d])};for(let e of this.boxes)t(e.x,e.y,e.x+e.w,e.y+e.h,i=>i.boxes.push(e));for(let e of this.circles)t(e.x-e.r,e.y-e.r,e.x+e.r,e.y+e.r,i=>i.circles.push(e));this._stamp=0;for(let e of this.boxes)e._s=0;for(let e of this.circles)e._s=0}query(t,e,i,n,s){let o=++this._stamp,a=wt(Math.floor((t-i+200)/this.cell),0,this.gcols-1),c=wt(Math.floor((t+i+200)/this.cell),0,this.gcols-1),l=wt(Math.floor((e-i+200)/this.cell),0,this.grows-1),h=wt(Math.floor((e+i+200)/this.cell),0,this.grows-1);for(let u=l;u<=h;u++)for(let d=a;d<=c;d++){let f=this.grid[u*this.gcols+d];for(let p of f.boxes)p._s!==o&&(p._s=o,n(p));if(s)for(let p of f.circles)p._s!==o&&(p._s=o,s(p))}}resolveCircle(t,e){let i=null;for(let n=0;n<3;n++){let s=!1;if(this.query(t.x,t.y,e,o=>{let a=wt(t.x,o.x,o.x+o.w),c=wt(t.y,o.y,o.y+o.h),l=t.x-a,h=t.y-c,u=l*l+h*h;if(u>=e*e)return;let d,f,p;if(u>1e-6){let v=Math.sqrt(u);d=l/v,f=h/v,p=e-v}else{let v=t.x-o.x,m=o.x+o.w-t.x,g=t.y-o.y,_=o.y+o.h-t.y,M=Math.min(v,m,g,_);M===v?(d=-1,f=0,p=v+e):M===m?(d=1,f=0,p=m+e):M===g?(d=0,f=-1,p=g+e):(d=0,f=1,p=_+e)}t.x+=d*p,t.y+=f*p,s=!0,(!i||p>i.depth)&&(i={nx:d,ny:f,depth:p,kind:o.kind})},o=>{let a=t.x-o.x,c=t.y-o.y,l=e+o.r,h=a*a+c*c;if(h>=l*l||h<1e-6)return;let u=Math.sqrt(h),d=a/u,f=c/u,p=l-u;t.x+=d*p,t.y+=f*p,s=!0,(!i||p>i.depth)&&(i={nx:d,ny:f,depth:p,kind:o.kind})}),!s)break}return i}isFree(t,e,i=0){let n=!0;return this.query(t,e,i+1,s=>{t>s.x-i&&t<s.x+s.w+i&&e>s.y-i&&e<s.y+s.h+i&&(n=!1)},s=>{(t-s.x)**2+(e-s.y)**2<(s.r+i)**2&&(n=!1)}),n}lineOfSight(t,e,i,n){let s=Math.hypot(i-t,n-e),o=Math.ceil(s/24);for(let a=1;a<o;a++){let c=a/o,l=t+(i-t)*c,h=e+(n-e)*c,u=!1;if(this.query(l,h,1,d=>{d.kind==="water"||d.kind==="pond"||d.kind==="container"||l>d.x&&l<d.x+d.w&&h>d.y&&h<d.y+d.h&&(u=!0)}),u)return!1}return!0}buildNavGrid(){this.ncols=xe,this.nrows=Dn;let t=xe*Dn;this.walk=new Uint8Array(t),this.roadCell=new Uint8Array(t);for(let e=0;e<Dn;e++)for(let i=0;i<xe;i++){let n=i*Zt+Zt/2,s=e*Zt+Zt/2;this.walk[e*xe+i]=this.isFree(n,s,10)?1:0}for(let e of this.segments){let i=this.nodes[e.a],n=this.nodes[e.b],s=Math.min(i.x,n.x)-fe/2,o=Math.max(i.x,n.x)+fe/2,a=Math.min(i.y,n.y)-fe/2,c=Math.max(i.y,n.y)+fe/2;for(let l=a+Zt/2;l<c;l+=Zt)for(let h=s+Zt/2;h<o;h+=Zt){let u=Math.floor(h/Zt),d=Math.floor(l/Zt);this.roadCell[d*xe+u]=1}}this._queue=new Int32Array(t)}cellOf(t,e){let i=wt(Math.floor(t/Zt),0,xe-1);return wt(Math.floor(e/Zt),0,Dn-1)*xe+i}nearestWalkCell(t,e){let i=wt(Math.floor(t/Zt),0,xe-1),n=wt(Math.floor(e/Zt),0,Dn-1);for(let s=0;s<6;s++)for(let o=-s;o<=s;o++)for(let a=-s;a<=s;a++){if(Math.max(Math.abs(o),Math.abs(a))!==s)continue;let c=n+o,l=i+a;if(!(c<0||l<0||c>=Dn||l>=xe)&&this.walk[c*xe+l])return c*xe+l}return n*xe+i}flowField(t,e,i){let n=xe*Dn,s=i||new Float32Array(n);s.fill(1e9);let o=this.nearestWalkCell(t,e),a=[[o]];s[o]=0;let c=0,l=[1,-1,xe,-xe];for(;c<a.length;){let h=a[c];if(!h||h.length===0){c++;continue}let u=h.pop();if(s[u]<c)continue;let d=u%xe;for(let f of l){let p=u+f;if(p<0||p>=n||f===1&&d===xe-1||f===-1&&d===0||!this.walk[p])continue;let v=this.roadCell[p]?2:5,m=c+v;m<s[p]&&(s[p]=m,(a[m]||(a[m]=[])).push(p))}}return s}tracePath(t,e,i,n=400){let s=[],o=this.nearestWalkCell(e,i),a=[1,-1,xe,-xe,xe+1,xe-1,-xe+1,-xe-1];for(let c=0;c<n&&(s.push({x:o%xe*Zt+Zt/2,y:Math.floor(o/xe)*Zt+Zt/2}),t[o]!==0);c++){let l=o,h=t[o],u=o%xe;for(let d of a){let f=o+d;if(f<0||f>=t.length)continue;let p=f%xe;if(!(Math.abs(p-u)>1)){if(Math.abs(d)!==1&&Math.abs(d)!==xe){let v=o+(p-u),m=o+(d-(p-u));if(!this.walk[v]||!this.walk[m])continue}t[f]<h&&(h=t[f],l=f)}}if(l===o)break;o=l}return s}nearestNode(t,e){let i=null,n=1/0;for(let s of this.nodes){if(s.links.length===0)continue;let o=(s.x-t)**2+(s.y-e)**2;o<n&&(n=o,i=s)}return i}onRoad(t,e){return this.roadCell[this.cellOf(t,e)]===1}};var _s={coupe:{len:46,wid:22,maxSpeed:500,accel:520,brake:980,reverse:190,grip:13,steer:3.3,mass:1,health:100},sedan:{len:48,wid:23,maxSpeed:430,accel:420,brake:900,reverse:170,grip:12,steer:3,mass:1.1,health:110},hatch:{len:40,wid:21,maxSpeed:400,accel:450,brake:900,reverse:170,grip:12.5,steer:3.4,mass:.9,health:90},van:{len:56,wid:26,maxSpeed:360,accel:330,brake:800,reverse:150,grip:11,steer:2.5,mass:1.6,health:150},truck:{len:72,wid:28,maxSpeed:310,accel:250,brake:700,reverse:130,grip:10,steer:2,mass:2.6,health:230},bike:{len:28,wid:11,maxSpeed:540,accel:640,brake:1050,reverse:110,grip:14.5,steer:3.9,mass:.55,health:60},police:{len:50,wid:23,maxSpeed:470,accel:500,brake:980,reverse:190,grip:13,steer:3.1,mass:1.25,health:140}},Zh=1,Wi=class{constructor(t,e,i,n,s){let o=_s[t];this.id=Zh++,this.type=t,this.spec=o,this.len=o.len,this.wid=o.wid,this.r=o.wid/2,this.mass=o.mass,this.x=e,this.y=i,this.px=e,this.py=i,this.angle=n,this.pangle=n,this.vx=0,this.vy=0,this.angVel=0,this.color=s,this.health=o.health,this.maxHealth=o.health,this.wrecked=!1,this.wreckTime=0,this.driver="ai",this.ai=null,this.throttle=0,this.steer=0,this.handbrake=!1,this.braking=!1,this.slip=0,this.speed=0,this.fwdSpeed=0,this.lastImpact=0,this.hitCooldown=0,this.siren=t==="police",this.sirenPhase=Math.random()*10,this.mods={power:1,grip:1,armor:1},this.smoke=0,this.sprite=null}get isPolice(){return this.type==="police"}get healthFrac(){return wt(this.health/this.maxHealth,0,1)}circles(t){let e=this.len/2-this.r,i=Math.cos(this.angle),n=Math.sin(this.angle);return t[0]=this.x+i*e,t[1]=this.y+n*e,t[2]=this.x-i*e,t[3]=this.y-n*e,t}savePrev(){this.px=this.x,this.py=this.y,this.pangle=this.angle}step(t){let e=this.spec,i=Math.cos(this.angle),n=Math.sin(this.angle),s=this.vx*i+this.vy*n,o=-this.vx*n+this.vy*i,a=e.maxSpeed*this.mods.power,c=e.accel*this.mods.power,l=this.wrecked?0:.65+.35*Math.min(1,this.healthFrac*2.5),h=this.wrecked?0:this.throttle;if(this.braking=!1,h>0)if(s<-8)s=Math.min(0,s+e.brake*h*t),this.braking=!0;else{let M=1-wt(s/(a*l),0,1)**2;s+=c*h*M*t}else if(h<0)if(s>8)s=Math.max(0,s+e.brake*h*t),this.braking=!0;else{let M=1-wt(-s/e.reverse,0,1)**2;s+=c*.6*h*M*t}else{let M=140*t;s=Math.abs(s)<=M?0:s-Math.sign(s)*M}if(s-=s*.15*t,this.handbrake&&!this.wrecked){let M=380*t;s=Math.abs(s)<=M?0:s-Math.sign(s)*M,this.braking=!0}let u=(this.handbrake?2.2:e.grip*this.mods.grip)*(this.wrecked?.6:1);o*=Math.exp(-u*t);let d=Math.abs(s),f=wt(d/110,0,1)*(1-.32*wt(d/a,0,1)),p=s>=0?1:-1,v=e.steer*(this.handbrake?1.25:1)*(.9+.1*this.mods.grip),m=(this.wrecked?0:this.steer)*v*f*p;this.angVel+=(m-this.angVel)*bi(10,t),this.angle=sn(this.angle+this.angVel*t);let g=Math.cos(this.angle),_=Math.sin(this.angle);this.vx=g*s-_*o,this.vy=_*s+g*o,this.x+=this.vx*t,this.y+=this.vy*t,this.fwdSpeed=s,this.slip=Math.abs(o),this.speed=Math.hypot(this.vx,this.vy),this.hitCooldown>0&&(this.hitCooldown-=t),this.sirenPhase+=t}damage(t){return this.wrecked?!1:(this.health-=t/this.mods.armor,this.health<=0?(this.health=0,this.wrecked=!0,this.wreckTime=0,this.throttle=0,this.steer=0,!0):!1)}},bn=class{constructor(t,e,i,n){this.id=Zh++,this.x=t,this.y=e,this.px=t,this.py=e,this.angle=0,this.pangle=0,this.vx=0,this.vy=0,this.r=7,this.color=i,this.skin=n,this.walkPhase=Math.random()*It,this.speed=0,this.state="walk",this.timer=0,this.ai=null,this.isPlayer=!1}savePrev(){this.px=this.x,this.py=this.y,this.pangle=this.angle}move(t,e,i,n=12){let s=bi(n,i);if(this.vx+=(t-this.vx)*s,this.vy+=(e-this.vy)*s,this.x+=this.vx*i,this.y+=this.vy*i,this.speed=Math.hypot(this.vx,this.vy),this.speed>8){let o=Math.atan2(this.vy,this.vx);this.angle=sn(this.angle+sn(o-this.angle)*bi(14,i))}this.walkPhase+=this.speed*i*.11}},Nn=new Float32Array(4),Ql=new Float32Array(4),is={x:0,y:0};function Kh(r,t){let e=0,i=0,n=0;r.circles(Nn);for(let s=0;s<2;s++){is.x=Nn[s*2],is.y=Nn[s*2+1];let o=is.x,a=is.y,c=t.resolveCircle(is,r.r);if(!c)continue;let l=is.x-o,h=is.y-a;r.x+=l,r.y+=h,s===0&&(Nn[2]+=l,Nn[3]+=h);let u=r.vx*c.nx+r.vy*c.ny;if(u<0){r.vx-=(1+.3)*u*c.nx,r.vy-=(1+.3)*u*c.ny;let f=-c.ny,p=c.nx,v=r.vx*f+r.vy*p;r.vx-=v*.12*f,r.vy-=v*.12*p;let m=s===0?1:-1,g=Math.cos(r.angle),_=Math.sin(r.angle),M=g*c.ny-_*c.nx;r.angVel+=M*m*Math.min(-u,400)*.004,-u>e&&(e=-u,i=c.nx,n=c.ny)}}return r._hitNx=i,r._hitNy=n,e}function Qh(r,t){let e=(r.len+t.len)/2,i=r.x-t.x,n=r.y-t.y;if(i*i+n*n>e*e)return 0;r.circles(Nn),t.circles(Ql);let s=0,o=0,a=0,c=0;for(let v=0;v<2;v++)for(let m=0;m<2;m++){let g=Nn[v*2]-Ql[m*2],_=Nn[v*2+1]-Ql[m*2+1],M=r.r+t.r,b=g*g+_*_;if(b>=M*M)continue;let w=Math.sqrt(b)||.001,S=M-w;S>c&&(c=S,o=g/w,a=_/w)}if(c<=0)return 0;let l=r.wrecked?r.mass*1.5:r.mass,h=t.wrecked?t.mass*1.5:t.mass,u=1/(l+h);r.x+=o*c*h*u,r.y+=a*c*h*u,t.x-=o*c*l*u,t.y-=a*c*l*u;let d=r.vx-t.vx,f=r.vy-t.vy,p=d*o+f*a;if(p<0){let m=-1.35*p/(1/l+1/h);r.vx+=m/l*o,r.vy+=m/l*a,t.vx-=m/h*o,t.vy-=m/h*a;let g=wt(-p,0,400)*.003;r.angVel+=(Math.random()-.5)*g,t.angVel+=(Math.random()-.5)*g,s=-p}return s}function tu(r,t){let e=r.x-t.x,i=r.y-t.y,n=t.len/2+r.r;if(e*e+i*i>n*n)return-1;let s=Math.cos(t.angle),o=Math.sin(t.angle),a=e*s+i*o,c=-e*o+i*s,l=t.len/2,h=t.wid/2,u=wt(a,-l,l),d=wt(c,-h,h),f=a-u,p=c-d,v=f*f+p*p;if(v>=r.r*r.r)return-1;let m,g,_;if(v>1e-6){let w=Math.sqrt(v);m=f/w,g=p/w,_=r.r-w}else{let w=l-Math.abs(a),S=h-Math.abs(c);w<S?(m=Math.sign(a)||1,g=0,_=w+r.r):(m=0,g=Math.sign(c)||1,_=S+r.r)}let M=m*s-g*o,b=m*o+g*s;return r.x+=M*_,r.y+=b*_,t.speed}var tc={title:"Quayside Rush",tagline:"Drive the jobs. Lose the heat. Own the harbor.",loading:"Warming up the engine",tip0:"Tip: tap the handbrake mid-corner to drift and earn style cash.",tip1:"Tip: break line of sight with the police to cool your heat.",tip2:"Tip: passengers tip more when you avoid crashes.",tip3:"Tip: near misses with traffic pay out instantly.",play:"Play",continue:"Continue",workshop:"Workshop",settings:"Settings",howToPlay:"How to play",resume:"Resume",mainMenu:"Main menu",back:"Back",paused:"Paused",music:"Music",sfx:"Sound effects",on:"On",off:"Off",touchControls:"Touch controls",auto:"Auto",resetProgress:"Reset progress",resetConfirmTitle:"Reset all progress?",resetConfirmBody:"Cash, rank and upgrades will be wiped. This cannot be undone.",quitConfirmTitle:"Leave this job?",quitConfirmBody:"The current job will be abandoned. Your cash and upgrades are kept.",confirm:"Confirm",cancel:"Cancel",reset:"Reset",leave:"Leave",controls:"Controls",keyboard:"Keyboard",touch:"Touch",ctlDrive:"Drive / walk",ctlHandbrake:"Handbrake drift",ctlEnter:"Enter / exit car",ctlHorn:"Horn",ctlPause:"Pause",ctlStick:"Steer with the stick",ctlPedals:"Gas, brake and drift pedals",ctlCarBtn:"Car button: enter / exit",gotIt:"Got it",howTo1Title:"Take the job",howTo1:"Juno texts you work: parcels, passengers and hot cargo. Follow the teal GPS line to each marker.",howTo2Title:"Beat the clock",howTo2:"Deliver before the timer runs out. Leftover seconds become bonus cash.",howTo3Title:"Mind the heat",howTo3:"Ramming cops, knocking over pedestrians and grabbing occupied cars raises your heat. Stay out of sight to cool off; stop next to a cruiser for too long and you are busted.",howTo4Title:"Drive with style",howTo4:"Drifts and near misses pay instantly. Spend cash in the Workshop on tuning.",rank:"Rank",jobs:"Jobs",heat:"Heat",evading:"Evading",busting:"Pulling you over",carHealth:"Car",enterCar:"Enter car",exitCar:"Exit car",stealCar:"Take car",pressKey:"Press",jobParcel:"Parcel Run",jobFare:"Passenger",jobHot:"Hot Cargo",jobChain:"Express Route",objPickParcel:"Pick up the parcel",objDropParcel:"Deliver the parcel",objPickFare:"Pick up the passenger",objDropFare:"Drop off the passenger",objStopForFare:"Stop next to the passenger",objBoarding:"Passenger boarding",objPickHot:"Collect the cargo",objDropHot:"Bring the cargo to the drop",objLoseHeat:"Lose the heat to open the drop",objChain:"Deliver to stop {n} of {total}",objGetCar:"Get in a car",juno1:"Juno: Easy one to start. Grab the parcel, run it across town.",juno2:"Juno: Client needs a ride. Smooth driving, big tips.",juno3:"Juno: This cargo is hot. Cops will be on you. Shake them before the drop.",juno4:"Juno: Three stops, one clock. Every stop adds time.",junoParcel:"Juno: Parcel waiting. Do not keep the client waiting.",junoFare:"Juno: Fare waiting at the curb. Be nice.",junoHot:"Juno: Something warm needs moving. You know the drill.",junoChain:"Juno: Multi-drop. Keep it tight.",comfort:"Comfort",timeLeft:"Time",nearMiss:"Near miss",drift:"Drift",airtime:"Air",wanted:"Wanted",heatLost:"Heat lost",heatUp:"Heat rising",pickedUp:"Picked up",stopReached:"Stop reached",carWrecked:"Car wrecked. Find another ride!",passengerHurt:"Your passenger did not enjoy that",hurryUp:"Hurry up!",jobComplete:"Job complete",pay:"Job pay",timeBonus:"Time bonus",styleBonus:"Style bonus",tip:"Passenger tip",total:"Total",rankUp:"Rank up!",nextJob:"Next job",busted:"Busted",bustedBody:"The police took you in. Your bail is {cost}.",timeUp:"Out of time",timeUpBody:"The client walked. No pay for this one.",fareLeft:"Passenger bailed",fareLeftBody:"Too many bumps. They got out and walked.",watchAdLawyer:"Call a lawyer: pay no bail",watchAdTime:"Extra 30 seconds",watchAdRetry:"Second chance: keep driving",adUnavailable:"No ad available right now. Try again later.",adLoading:"Loading ad\u2026",retry:"New job",payBail:"Pay {cost} bail",bestRun:"Best payout",workshopSub:"Juno\u2019s crew tunes whatever you drive.",upEngine:"Engine tune",upEngineDesc:"Faster acceleration and top speed.",upGrip:"Street tires",upGripDesc:"Sharper turns, less sliding.",upArmor:"Roll cage",upArmorDesc:"Your car takes less damage.",upCool:"Cool head",upCoolDesc:"Heat fades faster when out of sight.",level:"Level",maxed:"Maxed",buy:"Upgrade",cash:"Cash",rank0:"Rookie",rank1:"Runner",rank2:"Wheelman",rank3:"Fixer\u2019s pick",rank4:"Night ace",rank5:"Harbor legend",backup:"Backup called in",roadblock:"Roadblock ahead",safehouse:"Lying low at Juno's. Heat cleared",radio:"Radio",recoverCar:"Recover car",objNeedCar:"Passengers need a car, not a bike",junoRoam:"Juno: Take a breather. Roll into a marker when you want work.",roamObjective:"Drive into a job marker",bustedRoam:"Busted. Bail paid: {cost}",freeRoam:"Free roam",freeRoamTitle:"Free roam",minimap:"Minimap",mapRotate:"Rotate",mapNorth:"North up",ctlRadio:"Radio station",ctlRecover:"Recover stuck car"},Hf={title:"Quayside Rush",tagline:"\u0412\u044B\u043F\u043E\u043B\u043D\u044F\u0439 \u0437\u0430\u043A\u0430\u0437\u044B. \u0423\u0445\u043E\u0434\u0438 \u043E\u0442 \u043F\u043E\u0433\u043E\u043D\u0438. \u041F\u043E\u043A\u043E\u0440\u0438 \u0433\u0430\u0432\u0430\u043D\u044C.",loading:"\u041F\u0440\u043E\u0433\u0440\u0435\u0432\u0430\u0435\u043C \u043C\u043E\u0442\u043E\u0440",tip0:"\u0421\u043E\u0432\u0435\u0442: \u0440\u0443\u0447\u043D\u0438\u043A \u0432 \u043F\u043E\u0432\u043E\u0440\u043E\u0442\u0435 \u0437\u0430\u043F\u0443\u0441\u043A\u0430\u0435\u0442 \u0434\u0440\u0438\u0444\u0442 \u0438 \u043F\u0440\u0438\u043D\u043E\u0441\u0438\u0442 \u0431\u043E\u043D\u0443\u0441.",tip1:"\u0421\u043E\u0432\u0435\u0442: \u0441\u043A\u0440\u043E\u0439\u0441\u044F \u0438\u0437 \u043F\u043E\u043B\u044F \u0437\u0440\u0435\u043D\u0438\u044F \u043F\u043E\u043B\u0438\u0446\u0438\u0438, \u0447\u0442\u043E\u0431\u044B \u0441\u0431\u0440\u043E\u0441\u0438\u0442\u044C \u0440\u043E\u0437\u044B\u0441\u043A.",tip2:"\u0421\u043E\u0432\u0435\u0442: \u043F\u0430\u0441\u0441\u0430\u0436\u0438\u0440\u044B \u043E\u0441\u0442\u0430\u0432\u043B\u044F\u044E\u0442 \u0431\u043E\u043B\u044C\u0448\u0435 \u0447\u0430\u0435\u0432\u044B\u0445, \u0435\u0441\u043B\u0438 \u0442\u044B \u043D\u0435 \u0432\u0440\u0435\u0437\u0430\u0435\u0448\u044C\u0441\u044F.",tip3:"\u0421\u043E\u0432\u0435\u0442: \u043E\u043F\u0430\u0441\u043D\u044B\u0435 \u043E\u0431\u0433\u043E\u043D\u044B \u043E\u043F\u043B\u0430\u0447\u0438\u0432\u0430\u044E\u0442\u0441\u044F \u0441\u0440\u0430\u0437\u0443.",play:"\u0418\u0433\u0440\u0430\u0442\u044C",continue:"\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C",workshop:"\u041C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u0430\u044F",settings:"\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438",howToPlay:"\u041A\u0430\u043A \u0438\u0433\u0440\u0430\u0442\u044C",resume:"\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C",mainMenu:"\u0413\u043B\u0430\u0432\u043D\u043E\u0435 \u043C\u0435\u043D\u044E",back:"\u041D\u0430\u0437\u0430\u0434",paused:"\u041F\u0430\u0443\u0437\u0430",music:"\u041C\u0443\u0437\u044B\u043A\u0430",sfx:"\u0417\u0432\u0443\u043A\u0438",on:"\u0412\u043A\u043B",off:"\u0412\u044B\u043A\u043B",touchControls:"\u0421\u0435\u043D\u0441\u043E\u0440\u043D\u043E\u0435 \u0443\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435",auto:"\u0410\u0432\u0442\u043E",resetProgress:"\u0421\u0431\u0440\u043E\u0441\u0438\u0442\u044C \u043F\u0440\u043E\u0433\u0440\u0435\u0441\u0441",resetConfirmTitle:"\u0421\u0431\u0440\u043E\u0441\u0438\u0442\u044C \u0432\u0435\u0441\u044C \u043F\u0440\u043E\u0433\u0440\u0435\u0441\u0441?",resetConfirmBody:"\u0414\u0435\u043D\u044C\u0433\u0438, \u0440\u0430\u043D\u0433 \u0438 \u0443\u043B\u0443\u0447\u0448\u0435\u043D\u0438\u044F \u0431\u0443\u0434\u0443\u0442 \u0443\u0434\u0430\u043B\u0435\u043D\u044B. \u041E\u0442\u043C\u0435\u043D\u0438\u0442\u044C \u043D\u0435\u043B\u044C\u0437\u044F.",quitConfirmTitle:"\u0411\u0440\u043E\u0441\u0438\u0442\u044C \u0437\u0430\u043A\u0430\u0437?",quitConfirmBody:"\u0422\u0435\u043A\u0443\u0449\u0438\u0439 \u0437\u0430\u043A\u0430\u0437 \u0431\u0443\u0434\u0435\u0442 \u043E\u0442\u043C\u0435\u043D\u0451\u043D. \u0414\u0435\u043D\u044C\u0433\u0438 \u0438 \u0443\u043B\u0443\u0447\u0448\u0435\u043D\u0438\u044F \u0441\u043E\u0445\u0440\u0430\u043D\u044F\u0442\u0441\u044F.",confirm:"\u041F\u043E\u0434\u0442\u0432\u0435\u0440\u0434\u0438\u0442\u044C",cancel:"\u041E\u0442\u043C\u0435\u043D\u0430",reset:"\u0421\u0431\u0440\u043E\u0441\u0438\u0442\u044C",leave:"\u0412\u044B\u0439\u0442\u0438",controls:"\u0423\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435",keyboard:"\u041A\u043B\u0430\u0432\u0438\u0430\u0442\u0443\u0440\u0430",touch:"\u0421\u0435\u043D\u0441\u043E\u0440",ctlDrive:"\u0415\u0445\u0430\u0442\u044C / \u0438\u0434\u0442\u0438",ctlHandbrake:"\u0420\u0443\u0447\u043D\u0438\u043A, \u0434\u0440\u0438\u0444\u0442",ctlEnter:"\u0421\u0435\u0441\u0442\u044C / \u0432\u044B\u0439\u0442\u0438",ctlHorn:"\u0413\u0443\u0434\u043E\u043A",ctlPause:"\u041F\u0430\u0443\u0437\u0430",ctlStick:"\u0420\u0443\u043B\u044C: \u0434\u0436\u043E\u0439\u0441\u0442\u0438\u043A",ctlPedals:"\u0413\u0430\u0437, \u0442\u043E\u0440\u043C\u043E\u0437 \u0438 \u0434\u0440\u0438\u0444\u0442",ctlCarBtn:"\u041A\u043D\u043E\u043F\u043A\u0430 \u043C\u0430\u0448\u0438\u043D\u044B: \u0441\u0435\u0441\u0442\u044C / \u0432\u044B\u0439\u0442\u0438",gotIt:"\u041F\u043E\u043D\u044F\u0442\u043D\u043E",howTo1Title:"\u0411\u0435\u0440\u0438 \u0437\u0430\u043A\u0430\u0437",howTo1:"\u0414\u0436\u0443\u043D\u043E \u043F\u0440\u0438\u0441\u044B\u043B\u0430\u0435\u0442 \u0440\u0430\u0431\u043E\u0442\u0443: \u043F\u043E\u0441\u044B\u043B\u043A\u0438, \u043F\u0430\u0441\u0441\u0430\u0436\u0438\u0440\u044B \u0438 \u0433\u043E\u0440\u044F\u0447\u0438\u0439 \u0433\u0440\u0443\u0437. \u0421\u043B\u0435\u0434\u0443\u0439 \u0431\u0438\u0440\u044E\u0437\u043E\u0432\u043E\u0439 \u043B\u0438\u043D\u0438\u0438 GPS.",howTo2Title:"\u0423\u0441\u043F\u0435\u0439 \u0432\u043E\u0432\u0440\u0435\u043C\u044F",howTo2:"\u0414\u043E\u0441\u0442\u0430\u0432\u044C \u0434\u043E \u043A\u043E\u043D\u0446\u0430 \u0442\u0430\u0439\u043C\u0435\u0440\u0430. \u041E\u0441\u0442\u0430\u0432\u0448\u0438\u0435\u0441\u044F \u0441\u0435\u043A\u0443\u043D\u0434\u044B \u043F\u0440\u0435\u0432\u0440\u0430\u0449\u0430\u044E\u0442\u0441\u044F \u0432 \u0431\u043E\u043D\u0443\u0441.",howTo3Title:"\u0421\u043B\u0435\u0434\u0438 \u0437\u0430 \u0440\u043E\u0437\u044B\u0441\u043A\u043E\u043C",howTo3:"\u0422\u0430\u0440\u0430\u043D\u044B \u043F\u043E\u043B\u0438\u0446\u0438\u0438, \u0441\u0431\u0438\u0442\u044B\u0435 \u043F\u0435\u0448\u0435\u0445\u043E\u0434\u044B \u0438 \u0443\u0433\u043E\u043D \u0437\u0430\u043D\u044F\u0442\u044B\u0445 \u043C\u0430\u0448\u0438\u043D \u043F\u043E\u0432\u044B\u0448\u0430\u044E\u0442 \u0440\u043E\u0437\u044B\u0441\u043A. \u0421\u043A\u0440\u043E\u0439\u0441\u044F \u0438\u0437 \u0432\u0438\u0434\u0443, \u0447\u0442\u043E\u0431\u044B \u0435\u0433\u043E \u0441\u0431\u0440\u043E\u0441\u0438\u0442\u044C. \u0421\u0442\u043E\u0438\u0448\u044C \u0440\u044F\u0434\u043E\u043C \u0441 \u043F\u0430\u0442\u0440\u0443\u043B\u0451\u043C \u0441\u043B\u0438\u0448\u043A\u043E\u043C \u0434\u043E\u043B\u0433\u043E \u2014 \u0430\u0440\u0435\u0441\u0442.",howTo4Title:"\u0415\u0437\u0434\u0438 \u043A\u0440\u0430\u0441\u0438\u0432\u043E",howTo4:"\u0414\u0440\u0438\u0444\u0442 \u0438 \u043E\u043F\u0430\u0441\u043D\u044B\u0435 \u043E\u0431\u0433\u043E\u043D\u044B \u0441\u0440\u0430\u0437\u0443 \u043F\u0440\u0438\u043D\u043E\u0441\u044F\u0442 \u0434\u0435\u043D\u044C\u0433\u0438. \u0422\u0440\u0430\u0442\u044C \u0438\u0445 \u0432 \u041C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u043E\u0439.",rank:"\u0420\u0430\u043D\u0433",jobs:"\u0417\u0430\u043A\u0430\u0437\u044B",heat:"\u0420\u043E\u0437\u044B\u0441\u043A",evading:"\u0423\u0445\u043E\u0434\u0438\u043C",busting:"\u0422\u0435\u0431\u044F \u043F\u0440\u0438\u0436\u0438\u043C\u0430\u044E\u0442",carHealth:"\u041C\u0430\u0448\u0438\u043D\u0430",enterCar:"\u0421\u0435\u0441\u0442\u044C",exitCar:"\u0412\u044B\u0439\u0442\u0438",stealCar:"\u0417\u0430\u0431\u0440\u0430\u0442\u044C \u043C\u0430\u0448\u0438\u043D\u0443",pressKey:"\u041D\u0430\u0436\u043C\u0438",jobParcel:"\u041F\u043E\u0441\u044B\u043B\u043A\u0430",jobFare:"\u041F\u0430\u0441\u0441\u0430\u0436\u0438\u0440",jobHot:"\u0413\u043E\u0440\u044F\u0447\u0438\u0439 \u0433\u0440\u0443\u0437",jobChain:"\u042D\u043A\u0441\u043F\u0440\u0435\u0441\u0441-\u043C\u0430\u0440\u0448\u0440\u0443\u0442",objPickParcel:"\u0417\u0430\u0431\u0435\u0440\u0438 \u043F\u043E\u0441\u044B\u043B\u043A\u0443",objDropParcel:"\u0414\u043E\u0441\u0442\u0430\u0432\u044C \u043F\u043E\u0441\u044B\u043B\u043A\u0443",objPickFare:"\u0417\u0430\u0431\u0435\u0440\u0438 \u043F\u0430\u0441\u0441\u0430\u0436\u0438\u0440\u0430",objDropFare:"\u0414\u043E\u0432\u0435\u0437\u0438 \u043F\u0430\u0441\u0441\u0430\u0436\u0438\u0440\u0430",objStopForFare:"\u041E\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0441\u044C \u0443 \u043F\u0430\u0441\u0441\u0430\u0436\u0438\u0440\u0430",objBoarding:"\u041F\u0430\u0441\u0441\u0430\u0436\u0438\u0440 \u0441\u0430\u0434\u0438\u0442\u0441\u044F",objPickHot:"\u0417\u0430\u0431\u0435\u0440\u0438 \u0433\u0440\u0443\u0437",objDropHot:"\u0414\u043E\u0441\u0442\u0430\u0432\u044C \u0433\u0440\u0443\u0437",objLoseHeat:"\u0421\u0431\u0440\u043E\u0441\u044C \u0440\u043E\u0437\u044B\u0441\u043A, \u0447\u0442\u043E\u0431\u044B \u043E\u0442\u043A\u0440\u044B\u0442\u044C \u0442\u043E\u0447\u043A\u0443",objChain:"\u0422\u043E\u0447\u043A\u0430 {n} \u0438\u0437 {total}",objGetCar:"\u041D\u0430\u0439\u0434\u0438 \u043C\u0430\u0448\u0438\u043D\u0443",juno1:"\u0414\u0436\u0443\u043D\u043E: \u041D\u0430\u0447\u043D\u0451\u043C \u0441 \u043F\u0440\u043E\u0441\u0442\u043E\u0433\u043E. \u0417\u0430\u0431\u0435\u0440\u0438 \u043F\u043E\u0441\u044B\u043B\u043A\u0443 \u0438 \u043E\u0442\u0432\u0435\u0437\u0438 \u0447\u0435\u0440\u0435\u0437 \u0433\u043E\u0440\u043E\u0434.",juno2:"\u0414\u0436\u0443\u043D\u043E: \u041A\u043B\u0438\u0435\u043D\u0442\u0443 \u043D\u0443\u0436\u043D\u0430 \u043F\u043E\u0435\u0437\u0434\u043A\u0430. \u0410\u043A\u043A\u0443\u0440\u0430\u0442\u043D\u043E \u2014 \u0438 \u0447\u0430\u0435\u0432\u044B\u0435 \u0442\u0432\u043E\u0438.",juno3:"\u0414\u0436\u0443\u043D\u043E: \u0413\u0440\u0443\u0437 \u0433\u043E\u0440\u044F\u0447\u0438\u0439. \u041F\u043E\u043B\u0438\u0446\u0438\u044F \u0441\u044F\u0434\u0435\u0442 \u043D\u0430 \u0445\u0432\u043E\u0441\u0442. \u041E\u0442\u043E\u0440\u0432\u0438\u0441\u044C \u0434\u043E \u0441\u0434\u0430\u0447\u0438.",juno4:"\u0414\u0436\u0443\u043D\u043E: \u0422\u0440\u0438 \u0442\u043E\u0447\u043A\u0438, \u043E\u0434\u0438\u043D \u0442\u0430\u0439\u043C\u0435\u0440. \u041A\u0430\u0436\u0434\u0430\u044F \u0442\u043E\u0447\u043A\u0430 \u0434\u043E\u0431\u0430\u0432\u043B\u044F\u0435\u0442 \u0432\u0440\u0435\u043C\u044F.",junoParcel:"\u0414\u0436\u0443\u043D\u043E: \u041F\u043E\u0441\u044B\u043B\u043A\u0430 \u0436\u0434\u0451\u0442. \u041A\u043B\u0438\u0435\u043D\u0442 \u043D\u0435 \u043B\u044E\u0431\u0438\u0442 \u0436\u0434\u0430\u0442\u044C.",junoFare:"\u0414\u0436\u0443\u043D\u043E: \u041F\u0430\u0441\u0441\u0430\u0436\u0438\u0440 \u0443 \u0442\u0440\u043E\u0442\u0443\u0430\u0440\u0430. \u0411\u0443\u0434\u044C \u0432\u0435\u0436\u043B\u0438\u0432.",junoHot:"\u0414\u0436\u0443\u043D\u043E: \u0415\u0441\u0442\u044C \u0433\u043E\u0440\u044F\u0447\u0438\u0439 \u0433\u0440\u0443\u0437. \u0422\u044B \u0437\u043D\u0430\u0435\u0448\u044C, \u0447\u0442\u043E \u0434\u0435\u043B\u0430\u0442\u044C.",junoChain:"\u0414\u0436\u0443\u043D\u043E: \u041D\u0435\u0441\u043A\u043E\u043B\u044C\u043A\u043E \u0442\u043E\u0447\u0435\u043A. \u041D\u0435 \u0442\u0435\u0440\u044F\u0439 \u0442\u0435\u043C\u043F.",comfort:"\u041A\u043E\u043C\u0444\u043E\u0440\u0442",timeLeft:"\u0412\u0440\u0435\u043C\u044F",nearMiss:"\u041D\u0430 \u0432\u043E\u043B\u043E\u0441\u043A\u0435",drift:"\u0414\u0440\u0438\u0444\u0442",airtime:"\u041F\u0440\u044B\u0436\u043E\u043A",wanted:"\u0420\u043E\u0437\u044B\u0441\u043A",heatLost:"\u0420\u043E\u0437\u044B\u0441\u043A \u0441\u0431\u0440\u043E\u0448\u0435\u043D",heatUp:"\u0420\u043E\u0437\u044B\u0441\u043A \u0440\u0430\u0441\u0442\u0451\u0442",pickedUp:"\u0417\u0430\u0431\u0440\u0430\u043D\u043E",stopReached:"\u0422\u043E\u0447\u043A\u0430 \u043F\u0440\u043E\u0439\u0434\u0435\u043D\u0430",carWrecked:"\u041C\u0430\u0448\u0438\u043D\u0430 \u0440\u0430\u0437\u0431\u0438\u0442\u0430. \u041D\u0430\u0439\u0434\u0438 \u0434\u0440\u0443\u0433\u0443\u044E!",passengerHurt:"\u041F\u0430\u0441\u0441\u0430\u0436\u0438\u0440\u0443 \u044D\u0442\u043E \u043D\u0435 \u043F\u043E\u043D\u0440\u0430\u0432\u0438\u043B\u043E\u0441\u044C",hurryUp:"\u041F\u043E\u0442\u043E\u0440\u043E\u043F\u0438\u0441\u044C!",jobComplete:"\u0417\u0430\u043A\u0430\u0437 \u0432\u044B\u043F\u043E\u043B\u043D\u0435\u043D",pay:"\u041E\u043F\u043B\u0430\u0442\u0430",timeBonus:"\u0411\u043E\u043D\u0443\u0441 \u0437\u0430 \u0432\u0440\u0435\u043C\u044F",styleBonus:"\u0411\u043E\u043D\u0443\u0441 \u0437\u0430 \u0441\u0442\u0438\u043B\u044C",tip:"\u0427\u0430\u0435\u0432\u044B\u0435",total:"\u0418\u0442\u043E\u0433\u043E",rankUp:"\u041D\u043E\u0432\u044B\u0439 \u0440\u0430\u043D\u0433!",nextJob:"\u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0439 \u0437\u0430\u043A\u0430\u0437",busted:"\u0410\u0440\u0435\u0441\u0442",bustedBody:"\u041F\u043E\u043B\u0438\u0446\u0438\u044F \u0442\u0435\u0431\u044F \u0437\u0430\u0434\u0435\u0440\u0436\u0430\u043B\u0430. \u0417\u0430\u043B\u043E\u0433: {cost}.",timeUp:"\u0412\u0440\u0435\u043C\u044F \u0432\u044B\u0448\u043B\u043E",timeUpBody:"\u041A\u043B\u0438\u0435\u043D\u0442 \u0443\u0448\u0451\u043B. \u0417\u0430 \u044D\u0442\u043E\u0442 \u0437\u0430\u043A\u0430\u0437 \u043D\u0435 \u0437\u0430\u043F\u043B\u0430\u0442\u044F\u0442.",fareLeft:"\u041F\u0430\u0441\u0441\u0430\u0436\u0438\u0440 \u0443\u0448\u0451\u043B",fareLeftBody:"\u0421\u043B\u0438\u0448\u043A\u043E\u043C \u043C\u043D\u043E\u0433\u043E \u0443\u0434\u0430\u0440\u043E\u0432. \u041F\u0430\u0441\u0441\u0430\u0436\u0438\u0440 \u0432\u044B\u0448\u0435\u043B.",watchAdLawyer:"\u041F\u043E\u0437\u0432\u043E\u043D\u0438\u0442\u044C \u0430\u0434\u0432\u043E\u043A\u0430\u0442\u0443: \u0431\u0435\u0437 \u0437\u0430\u043B\u043E\u0433\u0430",watchAdTime:"\u0415\u0449\u0451 30 \u0441\u0435\u043A\u0443\u043D\u0434",watchAdRetry:"\u0412\u0442\u043E\u0440\u043E\u0439 \u0448\u0430\u043D\u0441: \u043F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C",adUnavailable:"\u0420\u0435\u043A\u043B\u0430\u043C\u0430 \u0441\u0435\u0439\u0447\u0430\u0441 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0430. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439 \u043F\u043E\u0437\u0436\u0435.",adLoading:"\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \u0440\u0435\u043A\u043B\u0430\u043C\u044B\u2026",retry:"\u041D\u043E\u0432\u044B\u0439 \u0437\u0430\u043A\u0430\u0437",payBail:"\u0417\u0430\u043B\u043E\u0433 {cost}",bestRun:"\u041B\u0443\u0447\u0448\u0430\u044F \u043E\u043F\u043B\u0430\u0442\u0430",workshopSub:"\u041A\u043E\u043C\u0430\u043D\u0434\u0430 \u0414\u0436\u0443\u043D\u043E \u043D\u0430\u0441\u0442\u0440\u043E\u0438\u0442 \u043B\u044E\u0431\u0443\u044E \u0442\u0432\u043E\u044E \u043C\u0430\u0448\u0438\u043D\u0443.",upEngine:"\u0422\u044E\u043D\u0438\u043D\u0433 \u043C\u043E\u0442\u043E\u0440\u0430",upEngineDesc:"\u0411\u044B\u0441\u0442\u0440\u0435\u0435 \u0440\u0430\u0437\u0433\u043E\u043D \u0438 \u0432\u044B\u0448\u0435 \u0441\u043A\u043E\u0440\u043E\u0441\u0442\u044C.",upGrip:"\u0423\u043B\u0438\u0447\u043D\u044B\u0435 \u0448\u0438\u043D\u044B",upGripDesc:"\u0422\u043E\u0447\u043D\u0435\u0435 \u043F\u043E\u0432\u043E\u0440\u043E\u0442\u044B, \u043C\u0435\u043D\u044C\u0448\u0435 \u0437\u0430\u043D\u043E\u0441\u043E\u0432.",upArmor:"\u041A\u0430\u0440\u043A\u0430\u0441",upArmorDesc:"\u041C\u0430\u0448\u0438\u043D\u0430 \u043F\u043E\u043B\u0443\u0447\u0430\u0435\u0442 \u043C\u0435\u043D\u044C\u0448\u0435 \u0443\u0440\u043E\u043D\u0430.",upCool:"\u0425\u043E\u043B\u043E\u0434\u043D\u0430\u044F \u0433\u043E\u043B\u043E\u0432\u0430",upCoolDesc:"\u0420\u043E\u0437\u044B\u0441\u043A \u0441\u043F\u0430\u0434\u0430\u0435\u0442 \u0431\u044B\u0441\u0442\u0440\u0435\u0435 \u0432\u043D\u0435 \u043F\u043E\u043B\u044F \u0437\u0440\u0435\u043D\u0438\u044F.",level:"\u0423\u0440\u043E\u0432\u0435\u043D\u044C",maxed:"\u041C\u0430\u043A\u0441\u0438\u043C\u0443\u043C",buy:"\u0423\u043B\u0443\u0447\u0448\u0438\u0442\u044C",cash:"\u0414\u0435\u043D\u044C\u0433\u0438",rank0:"\u041D\u043E\u0432\u0438\u0447\u043E\u043A",rank1:"\u041A\u0443\u0440\u044C\u0435\u0440",rank2:"\u0412\u043E\u0434\u0438\u043B\u0430",rank3:"\u041B\u044E\u0431\u0438\u043C\u0447\u0438\u043A \u0414\u0436\u0443\u043D\u043E",rank4:"\u041D\u043E\u0447\u043D\u043E\u0439 \u0430\u0441",rank5:"\u041B\u0435\u0433\u0435\u043D\u0434\u0430 \u0433\u0430\u0432\u0430\u043D\u0438",backup:"\u0412\u044B\u0437\u0432\u0430\u043D\u043E \u043F\u043E\u0434\u043A\u0440\u0435\u043F\u043B\u0435\u043D\u0438\u0435",roadblock:"\u0412\u043F\u0435\u0440\u0435\u0434\u0438 \u0431\u043B\u043E\u043A\u043F\u043E\u0441\u0442",safehouse:"\u041E\u0442\u0441\u0438\u0434\u0435\u043B\u0441\u044F \u0443 \u0414\u0436\u0443\u043D\u043E. \u0420\u043E\u0437\u044B\u0441\u043A \u0441\u043D\u044F\u0442",radio:"\u0420\u0430\u0434\u0438\u043E",recoverCar:"\u0412\u0435\u0440\u043D\u0443\u0442\u044C \u043D\u0430 \u0434\u043E\u0440\u043E\u0433\u0443",objNeedCar:"\u041F\u0430\u0441\u0441\u0430\u0436\u0438\u0440\u0443 \u043D\u0443\u0436\u043D\u0430 \u043C\u0430\u0448\u0438\u043D\u0430, \u043D\u0435 \u043C\u043E\u0442\u043E\u0446\u0438\u043A\u043B",junoRoam:"\u0414\u0436\u0443\u043D\u043E: \u041F\u0435\u0440\u0435\u0434\u043E\u0445\u043D\u0438. \u0417\u0430\u0435\u0437\u0436\u0430\u0439 \u0432 \u043C\u0435\u0442\u043A\u0443, \u043A\u043E\u0433\u0434\u0430 \u0437\u0430\u0445\u043E\u0447\u0435\u0448\u044C \u0440\u0430\u0431\u043E\u0442\u044B.",roamObjective:"\u0417\u0430\u0435\u0437\u0436\u0430\u0439 \u0432 \u043C\u0435\u0442\u043A\u0443 \u0437\u0430\u043A\u0430\u0437\u0430",bustedRoam:"\u0410\u0440\u0435\u0441\u0442. \u0417\u0430\u043B\u043E\u0433: {cost}",freeRoam:"\u0421\u0432\u043E\u0431\u043E\u0434\u043D\u0430\u044F \u0435\u0437\u0434\u0430",freeRoamTitle:"\u0421\u0432\u043E\u0431\u043E\u0434\u043D\u0430\u044F \u0435\u0437\u0434\u0430",minimap:"\u041C\u0438\u043D\u0438\u043A\u0430\u0440\u0442\u0430",mapRotate:"\u041F\u043E\u0432\u043E\u0440\u043E\u0442",mapNorth:"\u0421\u0435\u0432\u0435\u0440 \u0432\u0432\u0435\u0440\u0445",ctlRadio:"\u0420\u0430\u0434\u0438\u043E\u0441\u0442\u0430\u043D\u0446\u0438\u044F",ctlRecover:"\u0412\u0435\u0440\u043D\u0443\u0442\u044C \u043C\u0430\u0448\u0438\u043D\u0443"},eu={en:tc,ru:Hf},iu=tc,nu="en";function su(r){let t=String(r||"en").toLowerCase().slice(0,2),e=["ru","be","kk","uk","uz"].includes(t)?"ru":eu[t]?t:"en";return iu=eu[e],nu=e,typeof document!="undefined"&&(document.documentElement.lang=e),e}var ru=()=>nu;function J(r,t){var i,n;let e=(n=(i=iu[r])!=null?i:tc[r])!=null?n:r;if(t)for(let s in t)e=e.replace(`{${s}}`,t[s]);return e}var ou=["sedan","sedan","sedan","hatch","hatch","coupe","van","truck","bike","bike"],Wf=["sedan","sedan","hatch","hatch","coupe","van","bike"],qf=[B(y.mist,y.slate,.2),B(y.amber,y.ink,.35),B(y.teal,y.ink,.4)],ec=7.5,au=2,xo=(ec+au)*2,Xf=[{units:0,gap:0},{units:1,gap:4},{units:2,gap:3.2},{units:3,gap:2.6},{units:4,gap:2},{units:5,gap:1.5}],vo=class{constructor(t){this.g=t,this.world=t.world,this.cars=[],this.peds=[],this.civTarget=16,this.pedTarget=26,this.spawnTimer=0,this.policeTimer=0,this.flowTimer=0,this.flow=new Float32Array(this.world.ncols*this.world.nrows),this.flowValid=!1,this.patrolTimer=6,this.blockTimer=12,this.backupUntil=0,this.signals=[];for(let e of this.world.nodes)e.links.length<3||(e.signal={offset:(e.c*3+e.r*5)%4*(xo/4)},this.signals.push(e));this.rings=this.world.blocks.map(e=>{let i=e.x+12,n=e.y+12,s=e.w-24,o=e.h-24;return{x:i,y:n,w:s,h:o,per:2*(s+o)}})}reset(){this.cars.length=0,this.peds.length=0;for(let t of this.world.parkingSpots)t.car=null;this.flowValid=!1}viewRect(t){let e=this.g.camera.view;return{x0:e.x0-t,y0:e.y0-t,x1:e.x1+t,y1:e.y1+t}}inView(t,e,i=60){let n=this.g.camera.view;return t>n.x0-i&&t<n.x1+i&&e>n.y0-i&&e<n.y1+i}focus(){return this.g.focusPoint()}ringPoint(t,e){return e=(e%t.per+t.per)%t.per,e<t.w?{x:t.x+e,y:t.y}:(e-=t.w,e<t.h?{x:t.x+t.w,y:t.y+e}:(e-=t.h,e<t.w?{x:t.x+t.w-e,y:t.y+t.h}:(e-=t.w,{x:t.x,y:t.y+t.h-e})))}ringNearest(t,e,i){let n=wt(e,t.x,t.x+t.w),s=wt(i,t.y,t.y+t.h),o=Math.abs(n-t.x),a=Math.abs(t.x+t.w-n),c=Math.abs(s-t.y),l=Math.abs(t.y+t.h-s),h=Math.min(o,a,c,l);return h===c?n-t.x:h===a?t.w+(s-t.y):h===l?t.w+t.h+(t.x+t.w-n):2*t.w+t.h+(t.y+t.h-s)}laneAt(t,e,i){let n=this.world.nodes[t],s=this.world.nodes[e],o=Math.abs(s.x-n.x)+Math.abs(s.y-n.y),a=(s.x-n.x)/o,c=(s.y-n.y)/o;return{x:n.x+a*i-c*Kl,y:n.y+c*i+a*Kl,dx:a,dy:c,len:o}}chooseNext(t,e){let i=this.world.nodes[e],n=i.links.filter(u=>u!==t);if(n.length===0)return t;let s=this.world.nodes[t],o=Math.sign(i.x-s.x),a=Math.sign(i.y-s.y),c=n.map(u=>{let d=this.world.nodes[u];return Math.sign(d.x-i.x)===o&&Math.sign(d.y-i.y)===a?2.2:1}),l=c.reduce((u,d)=>u+d,0),h=Ut()*l;for(let u=0;u<n.length;u++)if(h-=c[u],h<=0)return n[u];return n[0]}spawnCivilian(t=!1){let e=this.focus(),i=this.world.segments;for(let n=0;n<12;n++){let s=i[Math.floor(Ut()*i.length)],o=Ut()<.5,a=o?s.a:s.b,c=o?s.b:s.a,l=this.laneAt(a,c,0),h=Ut.range(60,l.len-60),u=this.laneAt(a,c,h),d=Ue(u.x,u.y,e.x,e.y);if(d<600*600||d>1350*1350||!t&&this.inView(u.x,u.y,120)||this.cars.some(m=>Ue(m.x,m.y,u.x,u.y)<90*90))continue;let f=Ut.pick(ou),p=new Wi(f,u.x,u.y,Math.atan2(u.dy,u.dx),this.paintFor(f)),v=f==="truck"?Ut.range(140,170):f==="bike"?Ut.range(200,250):Ut.range(165,230);return p.vx=u.dx*v*.6,p.vy=u.dy*v*.6,p.ai={kind:"civ",from:a,to:c,next:this.chooseNext(a,c),cruise:v,wait:0,stuck:0,spook:0,honk:0,ignore:0,reverse:0},p.driver="ai",this.cars.push(p),p}return null}paintFor(t){return t==="truck"?Ut.pick(qf):Ut.pick(go)}lightState(t,e,i=this.g.simTime||0){if(!t.signal)return"go";let n=((i+t.signal.offset)%xo+xo)%xo,s=ec+au;return(e?n>=s:n<s)?(e?n-s:n)<ec?"go":"amber":"stop"}policeWitness(t,e,i=520){for(let n of this.cars)if(!(!n.isPolice||n.wrecked||n.ai&&n.ai.leaving)&&Ue(n.x,n.y,t,e)<i*i&&this.world.lineOfSight(n.x,n.y,t,e))return!0;return!1}requestBackup(){let t=this.g.simTime||0;this.backupUntil>t||(this.backupUntil=t+20,this.policeTimer=0,this.g.ui.toast(J("backup"),"danger",1.6))}spawnPolice(){let t=this.focus(),e=this.world.segments,i=null;for(let c=0;c<24;c++){let l=e[Math.floor(Ut()*e.length)],h=Ut()<.5,u=h?l.a:l.b,d=h?l.b:l.a,f=this.laneAt(u,d,this.laneAt(u,d,0).len*.5),p=Ue(f.x,f.y,t.x,t.y);if(!(p<650*650||p>1150*1150)&&!this.inView(f.x,f.y,80)&&!this.cars.some(v=>Ue(v.x,v.y,f.x,f.y)<100*100)){i={p:f,from:u,to:d};break}}if(!i)return null;let{p:n,from:s,to:o}=i,a=new Wi("police",n.x,n.y,Math.atan2(n.dy,n.dx),y.mist);return a.ai={kind:"police",from:s,to:o,next:this.chooseNext(s,o),cruise:200,wait:0,stuck:0,reverse:0,revSteer:0,leaving:!1,lost:0},a.driver="ai",this.cars.push(a),a}spawnPeds(){let t=this.focus(),e=this.peds.length,i=0;for(;e<this.pedTarget&&i++<20;){let n=Math.floor(Ut()*this.rings.length),s=this.rings[n],o=this.world.blocks[n],a=Ut()*s.per,c=this.ringPoint(s,a),l=Ue(c.x,c.y,t.x,t.y);l>1e3*1e3||l<300*300||this.inView(c.x,c.y,30)&&this.g.time>1||o.type!=="yard"&&(this.addPed(c.x,c.y,n,a),e++)}}addPed(t,e,i,n){let s=new bn(t,e,Ut.pick(fr),Ut.pick(ys));return s.ai={ring:i,s:n,dir:Ut()<.5?1:-1,speed:Ut.range(34,50),returning:!1},this.peds.push(s),s}prime(){for(let n=0;n<this.civTarget;n++)this.spawnCivilian(!0);let t=this.focus(),e=this.world.segments,i=0;for(let n=0;n<200&&i<5;n++){let s=e[Math.floor(Ut()*e.length)],o=Ut()<.5,a=o?s.a:s.b,c=o?s.b:s.a,l=this.laneAt(a,c,0).len,h=this.laneAt(a,c,Ut.range(60,l-60)),u=Math.sqrt(Ue(h.x,h.y,t.x,t.y));if(u<260||u>650||this.cars.some(p=>Ue(p.x,p.y,h.x,h.y)<100*100))continue;let d=Ut.pick(ou),f=new Wi(d,h.x,h.y,Math.atan2(h.dy,h.dx),this.paintFor(d));f.ai={kind:"civ",from:a,to:c,next:this.chooseNext(a,c),cruise:d==="truck"?150:Ut.range(165,230),wait:0,stuck:0,spook:0,honk:0,ignore:0,reverse:0},this.cars.push(f),i++}this.pedTarget=26;for(let n=0;n<40;n++)this.spawnPeds()}updateParked(){let t=this.focus();for(let e of this.world.parkingSpots){let i=Ue(e.x,e.y,t.x,t.y);if(!e.car&&i<950*950&&!this.inView(e.x,e.y,40)){if(e.roll===void 0&&(e.roll=Ut()),e.roll<.5){let n=Ut.pick(Wf),s=new Wi(n,e.x,e.y,e.angle+(Ut()<.5?0:Math.PI),this.paintFor(n));s.driver=null,s.parkedSpot=e,e.car=s,this.cars.push(s)}}else e.car&&i>1500*1500&&(e.roll=void 0)}}update(t){let e=this.g,i=this.focus(),n=e.heat.stars;if(this.spawnTimer-=t,this.spawnTimer<=0){this.spawnTimer=.35,this.cars.filter(h=>h.ai&&h.ai.kind==="civ").length<this.civTarget&&this.spawnCivilian(),this.spawnPeds(),this.updateParked();for(let h=this.cars.length-1;h>=0;h--){let u=this.cars[h];if(u===e.player.car||u.keep)continue;let d=Ue(u.x,u.y,i.x,i.y),f=u.isPolice?1700:1500;d>f*f&&!this.inView(u.x,u.y,100)&&(u.parkedSpot&&(u.parkedSpot.car=null),this.cars.splice(h,1))}for(let h=this.peds.length-1;h>=0;h--){let u=this.peds[h];u.keep||Ue(u.x,u.y,i.x,i.y)>1300*1300&&!this.inView(u.x,u.y,60)&&this.peds.splice(h,1)}}let s=Xf[Math.min(5,n)],o=n>0&&this.backupUntil>(e.simTime||0)?1:0,a=s.units+o,c=this.cars.filter(l=>l.isPolice&&!l.wrecked&&!l.ai.leaving&&!l.ai.patrol&&!l.ai.block);if(this.policeTimer-=t,n>0&&c.length<a&&this.policeTimer<=0&&(this.spawnPolice()?this.policeTimer=s.gap:this.policeTimer=.5),n===0)for(let l of c)l.ai.leaving=!0;else{for(let l of this.cars)l.isPolice&&l.ai&&l.ai.patrol&&this.toPursuit(l);c.length>a+1&&(c[c.length-1].ai.leaving=!0)}if(n===0&&e.state==="playing"&&(this.patrolTimer-=t,this.cars.filter(h=>h.isPolice&&h.ai&&h.ai.patrol&&!h.wrecked).length<1&&this.patrolTimer<=0)){let h=this.spawnPolice();this.patrolTimer=h?8:.6,h&&Object.assign(h.ai,{patrol:!0,kind:"police",cruise:185,spook:0,honk:0,ignore:0})}if(n>=4&&e.state==="playing"?(this.blockTimer-=t,this.blockTimer<=0&&(this.blockTimer=this.placeRoadblock()?24:3)):this.blockTimer=Math.min(this.blockTimer,8),this.flowTimer-=t,n>0&&this.flowTimer<=0){this.flowTimer=.5;let l=e.heat.known||i;this.world.flowField(l.x,l.y,this.flow),this.flowValid=!0}for(let l of this.cars){if(l===e.player.car||!l.ai||l.driver!=="ai"){l.driver===null&&l!==e.player.car&&(l.throttle=0,l.steer=0,l.handbrake=l.speed<20);continue}if(l.wrecked){l.throttle=0,l.steer=0;continue}l.ai.kind==="police"?this.drivePolice(l,t):this.driveCivilian(l,t)}for(let l of this.peds)this.updatePed(l,t)}blockingAhead(t,e){let i=Math.cos(t.angle),n=Math.sin(t.angle),s=1/0,o=null,a=(l,h,u,d)=>{let f=l-t.x,p=h-t.y,v=f*i+p*n;if(v<=0||v>e)return;let m=-f*n+p*i;Math.abs(m)>t.wid/2+u+4||v<s&&(s=v,o=d)};for(let l of this.cars)l!==t&&(Math.abs(l.x-t.x)>e+40||Math.abs(l.y-t.y)>e+40||a(l.x,l.y,l.wid/2,l));for(let l of this.peds)l.state!=="board"&&(Math.abs(l.x-t.x)>e||Math.abs(l.y-t.y)>e||a(l.x,l.y,l.r+4,l));let c=this.g.player;return c.car||a(c.ped.x,c.ped.y,c.ped.r+6,c.ped),{dist:s,who:o}}followLane(t,e){let i=t.ai,n=this.laneAt(i.from,i.to,0),s=this.world.nodes[i.from],o=(t.x-s.x)*n.dx+(t.y-s.y)*n.dy,a=46+t.speed*.26,c;if(o+a<n.len-28)c=this.laneAt(i.from,i.to,o+a);else{let f=o+a-(n.len-28);c=this.laneAt(i.to,i.next,28+f*.9)}o>n.len-18&&(i.from=i.to,i.to=i.next,i.next=this.chooseNext(i.from,i.to));let l=this.world.nodes[i.next],h=this.world.nodes[i.to],u=((l.x-h.x)*n.dx+(l.y-h.y)*n.dy)/(Math.abs(l.x-h.x)+Math.abs(l.y-h.y)||1),d=n.len-o;return{target:c,remain:d,turning:u<.5,lane:n}}steerToward(t,e,i,n,s){let o=Math.atan2(i-t.y,e-t.x),a=sn(o-t.angle);t.steer=wt(a*2.4,-1,1);let c=t.fwdSpeed;c<n-10?t.throttle=wt((n-c)/80,.25,1):c>n+25?t.throttle=-wt((c-n)/160,.2,1):t.throttle=0}driveCivilian(t,e){let i=t.ai;if(i.reverse>0){i.reverse-=e,t.throttle=-.7,t.steer=i.revSteer||0,t.handbrake=!1;return}let{target:n,remain:s,turning:o,lane:a}=this.followLane(t,e),c=i.cruise*(i.spook>0?1.5:1);i.spook>0&&(i.spook-=e),o&&s<140&&(c=Math.min(c,105)),i.atLight=!1;let l=this.world.nodes[i.to];if(l.signal&&i.spook<=0){let u=this.lightState(l,a.dx!==0),d=s-(fe/2+14),f=d>t.speed*t.speed/(2*t.spec.brake*.55)-4;d>-6&&(u==="stop"||u==="amber"&&f)&&(c=Math.min(c,Math.max(0,d*1.7)),i.atLight=d<60)}i.ignore>0&&(i.ignore-=e);let h=this.blockingAhead(t,34+t.speed*.5);if(i.queued=!1,h.who&&i.ignore<=0){let u=h.who.ai,d=!!(u&&(u.atLight||u.queued));i.queued=d&&t.speed<25;let f=h.dist-t.len/2-14,p=h.who.fwdSpeed!==void 0?Math.max(0,h.who.fwdSpeed):0;c=Math.min(c,f<=0?0:Math.max(0,Math.min(p,f*2.2))),t.speed<15&&(i.wait+=e,(h.who===this.g.player.car||h.who===this.g.player.ped)&&(i.honk-=e,i.honk<=0&&i.wait>1.4&&(i.honk=Ut.range(2.5,4.5),this.g.audio.horn(t.x,t.y,.5))),i.wait>3&&!(h.who instanceof bn)&&!d&&(i.ignore=1.6,i.wait=0))}else i.wait=Math.max(0,i.wait-e);t.handbrake=!1,this.steerToward(t,n.x,n.y,c,e),t.throttle>.2&&t.speed<8&&!i.atLight&&!i.queued?(i.stuck+=e,i.stuck>2.2&&(i.stuck=0,i.reverse=.9,i.revSteer=-t.steer)):i.stuck=Math.max(0,i.stuck-e)}toPursuit(t){t.ai.patrol=!1,t.ai.searching=!1,t.siren=!0}placeRoadblock(){let t=this.g,e=t.player,i=e.pos(),n=e.vel(),s=Math.hypot(n.x,n.y),o=s>40?n.x/s:Math.cos(e.heading()),a=s>40?n.y/s:Math.sin(e.heading()),c={x:i.x+o*620,y:i.y+a*620},l=this.world.nearestNode(c.x,c.y);if(!l||Ue(l.x,l.y,i.x,i.y)<420*420)return!1;let h=null,u=-1/0;for(let M of l.links){let b=this.world.nodes[M],w=Math.sign(b.x-l.x),S=Math.sign(b.y-l.y),x=w*(i.x-l.x)+S*(i.y-l.y);x>u&&(u=x,h={dx:w,dy:S})}if(!h)return!1;let d=fe/2+34,f=l.x+h.dx*d,p=l.y+h.dy*d;if(this.inView(f,p,40))return!1;let v=-h.dy,m=h.dx,g=Math.atan2(m,v),_=[];for(let M of[-1,1]){let b=f+v*M*21,w=p+m*M*21;if(this.cars.some(x=>Ue(x.x,x.y,b,w)<40*40))continue;let S=new Wi("police",b,w,g+M*.35+Math.PI/2-Math.PI/2,y.mist);S.ai={kind:"police",block:!0,life:45,from:l.id,to:l.links[0],next:l.links[0],cruise:200,wait:0,stuck:0,reverse:0,revSteer:0,leaving:!1,lost:0},S.driver="ai",S.siren=!0,this.cars.push(S),_.push(S)}return _.length&&t.ui.toast(J("roadblock"),"danger",1.8),_.length>0}drivePolice(t,e){let i=t.ai,n=this.g,s=n.player;if(i.patrol){t.siren=!1,this.driveCivilian(t,e);return}if(i.block){t.siren=!0,t.throttle=0,t.steer=0,t.handbrake=!0,i.life-=e;let _=s.pos(),M=Ue(t.x,t.y,_.x,_.y)>1500*1500;(i.life<=0||M||n.heat.stars<3)&&(i.block=!1,i.leaving=n.heat.stars===0||M,t.handbrake=!1);return}if(t.siren=!i.leaving,i.reverse>0){i.reverse-=e,t.throttle=-.8,t.steer=i.revSteer,t.handbrake=!1;return}if(i.leaving){i.anchored||this.anchorToRoad(t);let{target:_}=this.followLane(t,e);t.handbrake=!1,this.steerToward(t,_.x,_.y,200,e);return}let o=s.pos(),a=s.vel(),c=Math.hypot(o.x-t.x,o.y-t.y),l=wt(c/500,0,.8),h=o.x+a.x*l,u=o.y+a.y*l,d=c<520&&this.world.lineOfSight(t.x,t.y,o.x,o.y),f=n.heat.known;if(!d&&f&&!n.heat.seen){if(!i.searching&&Ue(t.x,t.y,f.x,f.y)<140*140&&(i.searching=!0,i.anchored=!1),i.searching){i.anchored||this.anchorToRoad(t);let{target:_}=this.followLane(t,e);t.handbrake=!1,this.steerToward(t,_.x,_.y,230,e);return}}else d&&(i.searching=!1);if(!d&&this.flowValid){let _=this.world.tracePath(this.flow,t.x,t.y,4),M=_[_.length-1];M&&(h=M.x,u=M.y)}let p=n.heat.stars,m=t.spec.maxSpeed*(.8+.05*p);d&&c<140&&(m=Math.max(140,s.speed()+60)),!s.car&&c<120&&(m=0);let g=Math.abs(sn(Math.atan2(u-t.y,h-t.x)-t.angle));g>1.1&&!d&&(m=Math.min(m,160)),t.handbrake=g>1.4&&t.speed>200,this.steerToward(t,h,u,m,e),t.throttle>.2&&t.speed<12?(i.stuck+=e,i.stuck>1.1&&(i.stuck=0,i.reverse=.85,i.revSteer=-Math.sign(sn(Math.atan2(u-t.y,h-t.x)-t.angle))||1)):i.stuck=Math.max(0,i.stuck-e*.5),c>1200&&!this.inView(t.x,t.y,120)?(i.lost+=e,i.lost>3&&(t.ai.leaving=!0)):i.lost=0}anchorToRoad(t){let e=this.world.nearestNode(t.x,t.y),i=Math.cos(t.angle),n=Math.sin(t.angle),s=e.links[0],o=-1/0;for(let a of e.links){let c=this.world.nodes[a],l=Math.hypot(c.x-e.x,c.y-e.y)||1,h=((c.x-e.x)*i+(c.y-e.y)*n)/l;h>o&&(o=h,s=a)}t.ai.from=e.id,t.ai.to=s,t.ai.next=this.chooseNext(e.id,s),t.ai.anchored=!0}updatePed(t,e){let i=t.ai;if(!i)return;if(t.timer-=e,t.state==="down"){if(t.move(0,0,e,3),this.world.resolveCircle(t,t.r),t.timer<=0&&t.keep){t.state="wait";return}t.timer<=0&&(t.state="flee",t.timer=2.5,t.fleeX=t.x-t.vx,t.fleeY=t.y-t.vy);return}if(t.state==="board"||t.state==="wait"||t.state==="boarding")return;let n=this.g.player,s=n.car&&n.car.speed>160?n.car:null;if(s&&Ue(s.x,s.y,t.x,t.y)<90*90&&t.state!=="flee"&&(t.state="flee",t.timer=1.8,t.fleeX=s.x,t.fleeY=s.y),t.state==="flee"){let u=t.x-t.fleeX,d=t.y-t.fleeY,f=Math.hypot(u,d)||1;if(t.move(u/f*130,d/f*130,e,8),this.world.resolveCircle(t,t.r),t.timer<=0){t.state="walk",i.returning=!0;let p=i.ring,v=1/0;for(let m=0;m<this.rings.length;m++){let g=this.rings[m],_=wt(t.x,g.x,g.x+g.w),M=wt(t.y,g.y,g.y+g.h),b=Ue(_,M,t.x,t.y);b<v&&(v=b,p=m)}i.ring=p,i.s=this.ringNearest(this.rings[p],t.x,t.y)}return}let o=this.rings[i.ring];if(i.returning){let u=this.ringPoint(o,i.s),d=u.x-t.x,f=u.y-t.y,p=Math.hypot(d,f);p<6?i.returning=!1:t.move(d/p*i.speed*1.4,f/p*i.speed*1.4,e),this.world.resolveCircle(t,t.r);return}i.s+=i.dir*i.speed*e;let a=this.ringPoint(o,i.s+i.dir*10),c=a.x-t.x,l=a.y-t.y,h=Math.hypot(c,l)||1;h>40&&(i.returning=!0,i.s=this.ringNearest(o,t.x,t.y)),t.move(c/h*i.speed,l/h*i.speed,e,6)}alarm(t,e,i){for(let n of this.peds)n.state==="walk"&&Ue(n.x,n.y,t,e)<i*i&&(n.state="flee",n.timer=1.6+Ut()*.8,n.fleeX=t,n.fleeY=e);for(let n of this.cars)n.ai&&n.ai.kind==="civ"&&Ue(n.x,n.y,t,e)<i*i&&(n.ai.spook=3)}nearestSirenDist(t,e){let i=1/0;for(let n of this.cars)!n.isPolice||n.wrecked||!n.siren||n.ai&&n.ai.leaving||(i=Math.min(i,Math.hypot(n.x-t,n.y-e)));return i}nearestPoliceDist(t,e){let i=1/0;for(let n of this.cars)!n.isPolice||n.wrecked||n.ai.leaving||(i=Math.min(i,Math.hypot(n.x-t,n.y-e)));return i}};var $f=3,qi=new Map;function Ie(r,t,e,i,n,s){r.beginPath(),r.moveTo(t+s,e),r.lineTo(t+i-s,e),r.quadraticCurveTo(t+i,e,t+i,e+s),r.lineTo(t+i,e+n-s),r.quadraticCurveTo(t+i,e+n,t+i-s,e+n),r.lineTo(t+s,e+n),r.quadraticCurveTo(t,e+n,t,e+n-s),r.lineTo(t,e+s),r.quadraticCurveTo(t,e,t+s,e),r.closePath()}function ic(r,t){let e=document.createElement("canvas");return e.width=Math.ceil(r),e.height=Math.ceil(t),e}function bs(r,t,e,i,n={}){let s=`${r}|${t}|${e}|${i}|${n.player?1:0}|${n.wrecked?1:0}`;if(qi.has(s))return qi.get(s);let o=$f,a=6,c=ic((t+a*2)*o,(e+a*2)*o),l=c.getContext("2d");l.scale(o,o),l.translate(a+t/2,a+e/2);let h=t/2,u=e/2,d=n.wrecked?B(y.ink,y.slate,.6):i,f=y.ink,p=n.wrecked?B(y.ink,y.slate,.3):B(y.ink,y.teal,.22),v=Q(y.mist,.22);if(r==="bike"){l.fillStyle=y.ink,Ie(l,h-8,-1.6,8,3.2,1.4),l.fill(),Ie(l,-h,-1.8,8,3.6,1.4),l.fill(),Ie(l,-h*.55,-u*.45,h*1.2,u*.9,2.5),l.fillStyle=d,l.fill(),l.lineWidth=1,l.strokeStyle=f,l.stroke(),l.fillStyle=B(y.ink,y.slate,.4),Ie(l,-h*.5,-u*.3,h*.55,u*.6,2),l.fill(),l.strokeStyle=B(y.slate,y.mist,.5),l.lineWidth=1.4,l.beginPath(),l.moveTo(h*.45,-u+.5),l.lineTo(h*.52,u-.5),l.stroke(),l.fillStyle=n.wrecked?B(y.slate,y.ink,.4):B(y.mist,y.amber,.2),l.fillRect(h-2,-1.2,1.6,2.4);let L={canvas:c,ox:a+t/2,oy:a+e/2,scale:o};return qi.set(s,L),L}if(r==="truck"){l.fillStyle=y.ink;for(let k of[h*.62,-h*.35,-h*.62])for(let N of[-1,1])Ie(l,k-4.5,N*u-(N>0?2.5:.5),9,3,1.2),l.fill();let L=h*.42;Ie(l,h-L,-u+1,L,e-2,4),l.fillStyle=d,l.fill(),l.lineWidth=1.2,l.strokeStyle=f,l.stroke(),l.fillStyle=p,l.fillRect(h-7,-u+3,4,e-6),l.fillStyle=v,l.fillRect(h-6.5,-u+4,1.2,e*.3),Ie(l,-h,-u,t-L-2,e,2),l.fillStyle=B(y.mist,y.slate,.18),l.fill(),l.stroke(),l.strokeStyle=Q(y.ink,.18),l.lineWidth=1,l.beginPath();for(let k=-h+6;k<h-L-4;k+=6)l.moveTo(k,-u+1),l.lineTo(k,u-1);l.stroke(),l.fillStyle=d,l.fillRect(-h+4,-2.5,t-L-10,5),l.fillStyle=n.wrecked?B(y.slate,y.ink,.4):B(y.mist,y.amber,.2),Ie(l,h-3.2,-u+3,2.6,4.2,1),l.fill(),Ie(l,h-3.2,u-7.2,2.6,4.2,1),l.fill(),l.fillStyle=n.wrecked?B(y.slate,y.ink,.4):B(y.coral,y.ink,.15),l.fillRect(-h+.6,-u+2,2,4),l.fillRect(-h+.6,u-6,2,4),n.wrecked&&(l.fillStyle=Q(y.ink,.45),l.beginPath(),l.ellipse(h*.6,0,h*.3,u*.7,0,0,Math.PI*2),l.fill());let C={canvas:c,ox:a+t/2,oy:a+e/2,scale:o};return qi.set(s,C),C}l.fillStyle=y.ink;let m=h*.62;for(let L of[-1,1])for(let C of[-1,1])Ie(l,L*m-4.5,C*u-(C>0?2.5:.5),9,3,1.2),l.fill();let g=r==="van"?4:6;Ie(l,-h,-u,t,e,g),l.fillStyle=d,l.fill(),l.lineWidth=1.2,l.strokeStyle=f,l.stroke(),l.save(),Ie(l,-h,-u,t,e,g),l.clip();let _=l.createLinearGradient(0,-u,0,u);_.addColorStop(0,Q(y.mist,.2)),_.addColorStop(.5,Q(y.mist,0)),_.addColorStop(1,Q(y.ink,.3)),l.fillStyle=_,l.fillRect(-h,-u,t,e),l.restore();let M,b,w,S;r==="van"?(M=h*.86,w=h*.58,S=-h*.92,b=-h*.95):r==="hatch"?(M=h*.5,w=h*.2,S=-h*.62,b=-h*.86):r==="coupe"?(M=h*.38,w=h*.02,S=-h*.42,b=-h*.7):(M=h*.44,w=h*.12,S=-h*.45,b=-h*.72);let x=u-3;l.beginPath(),l.moveTo(M,-x+2.5),l.lineTo(M,x-2.5),l.lineTo(w,x),l.lineTo(w,-x),l.closePath(),l.fillStyle=p,l.fill(),r!=="van"&&(l.beginPath(),l.moveTo(S,-x),l.lineTo(S,x),l.lineTo(b,x-2.5),l.lineTo(b,-x+2.5),l.closePath(),l.fillStyle=p,l.fill()),l.fillStyle=p,l.fillRect(S,-u+1.2,w-S,1.8),l.fillRect(S,u-3,w-S,1.8),Ie(l,S,-x,w-S,x*2,2.5),l.fillStyle=d,l.fill(),l.fillStyle=Q(y.mist,.1),l.fillRect(S+1,-x+1,w-S-2,x*.8),l.fillStyle=v,l.beginPath(),l.moveTo(M-1,-x+4),l.lineTo(M-3.5,-x+4),l.lineTo(w+1,-1),l.lineTo(w+3,-1),l.closePath(),l.fill(),l.fillStyle=n.wrecked?B(y.slate,y.ink,.4):B(y.mist,y.amber,.2),Ie(l,h-3.2,-u+2.2,2.6,4.2,1),l.fill(),Ie(l,h-3.2,u-6.4,2.6,4.2,1),l.fill(),l.fillStyle=n.wrecked?B(y.slate,y.ink,.4):B(y.coral,y.ink,.15),l.fillRect(-h+.6,-u+2.2,2,4),l.fillRect(-h+.6,u-6.2,2,4),l.fillStyle=d,l.fillRect(w+2,-u-1.6,3,2),l.fillRect(w+2,u-.4,3,2),n.player&&!n.wrecked&&(l.fillStyle=Q(y.ink,.55),l.fillRect(w+1,-3.2,h-w-2,2),l.fillRect(w+1,1.2,h-w-2,2),l.fillRect(S,-3.2,w-S,2),l.fillRect(S,1.2,w-S,2)),r==="police"&&!n.wrecked&&(l.fillStyle=y.ink,l.fillRect(-h*.35,-u,h*.7,2.2),l.fillRect(-h*.35,u-2.2,h*.7,2.2),Ie(l,-2.5,-x+1,5,x*2-2,1.5),l.fillStyle=B(y.ink,y.slate,.4),l.fill()),n.wrecked&&(l.fillStyle=Q(y.ink,.45),l.beginPath(),l.ellipse(h*.5,0,h*.35,u*.7,0,0,Math.PI*2),l.fill());let A={canvas:c,ox:a+t/2,oy:a+e/2,scale:o};return qi.set(s,A),A}function _o(r,t,e=1){let i=`light|${r}|${t}|${e}`;if(qi.has(i))return qi.get(i);let n=1,s=ic(t*2*n,t*2*n),o=s.getContext("2d"),a=o.createRadialGradient(t,t,0,t,t,t);a.addColorStop(0,Q(r,.32*e)),a.addColorStop(.4,Q(r,.14*e)),a.addColorStop(1,Q(r,0)),o.fillStyle=a,o.fillRect(0,0,t*2,t*2);let c={canvas:s,r:t};return qi.set(i,c),c}function lu(){let r="headlight";if(qi.has(r))return qi.get(r);let t=170,e=70,i=ic(t,e*2),n=i.getContext("2d"),s=n.createLinearGradient(0,0,t,0);s.addColorStop(0,Q(y.mist,.26)),s.addColorStop(1,Q(y.mist,0)),n.fillStyle=s,n.beginPath(),n.moveTo(0,e-9),n.lineTo(t,0),n.lineTo(t,e*2),n.lineTo(0,e+9),n.closePath(),n.fill();let o={canvas:i,oy:e};return qi.set(r,o),o}var pe=r=>`<path class="d" d="${r}"/>`,Ht=r=>`<path d="${r}"/>`,Yf={play:pe("M7 4.5 19.5 12 7 19.5z")+Ht("M7 4.5 19.5 12 7 19.5z"),pause:pe("M6 5h4v14H6zM14 5h4v14h-4z")+Ht("M6 5h4v14H6zM14 5h4v14h-4z"),wrench:pe("M15.5 3.5l4.9 2.8v3.4l-2.6 1.5-2.3-1.3-1.2 1.2-8.1 8.1-2.2-2.2 8.1-8.1 1.2-1.2-1.3-2.3z")+Ht("M15.5 3.5l4.9 2.8v3.4l-2.6 1.5-2.3-1.3-9.3 9.3-2.2-2.2 9.3-9.3-1.3-2.3z"),gear:pe("M9 3h6l1 2.6 2.6 1L21 9v6l-2.4 1.4-1 2.6L15 21H9l-1-2.6-2.6-1L3 15V9l2.4-1.4 1-2.6z")+Ht("M9 3h6l1 2.6 2.6 1L21 9v6l-2.4 1.4-1 2.6L15 21H9l-1-2.6-2.6-1L3 15V9l2.4-1.4 1-2.6z")+Ht("M10.5 9h3l1.5 1.5v3L13.5 15h-3L9 13.5v-3z"),help:pe("M6 4h12l2 2v9l-2 2h-7l-4 3.5V17H6l-2-2V6z")+Ht("M6 4h12l2 2v9l-2 2h-7l-4 3.5V17H6l-2-2V6z")+Ht("M10 8.6c.4-1 1.1-1.4 2-1.4 1.2 0 2 .7 2 1.7 0 1.5-2 1.6-2 3.1M12 14v.01"),music:pe("M9 6l10-2.5v3L9 9z")+Ht("M9 17.5V6l10-2.5v11.5M9 9l10-2.5")+pe("M4 15.5h5v4H4zM14 13.5h5v4h-5z")+Ht("M4 15.5h5v4H4zM14 13.5h5v4h-5z"),speaker:pe("M3.5 9h4L13 4.5v15L7.5 15h-4z")+Ht("M3.5 9h4L13 4.5v15L7.5 15h-4z")+Ht("M16 9.5l1.5 2.5-1.5 2.5M19 7l2.5 5-2.5 5"),touch:pe("M8.5 11V4.5h3V11l5.5 1 1.5 1.5-1 6.5-1.5 1.5H11l-5-5.5 1.5-1.5 1 .9")+Ht("M8.5 13.4V4.5h3V11l5.5 1 1.5 1.5-1 6.5-1.5 1.5H11l-5-5.5 1.5-1.5z"),beacon:pe("M7 11a5 5 0 0 1 10 0v5H7z")+Ht("M7 16v-5a5 5 0 0 1 10 0v5M4.5 16h15v3.5h-15zM12 2v2M4.2 5.2l1.4 1.4M19.8 5.2l-1.4 1.4"),cash:pe("M2.5 6.5h19v11h-19z")+Ht("M4.5 6.5h15l2 2v7l-2 2h-15l-2-2v-7z")+Ht("M10 9.5h4l1 1v3l-1 1h-4l-1-1v-3z"),rank:pe("M5 10l7-5 7 5v3l-7-5-7 5z")+Ht("M5 10l7-5 7 5v3l-7-5-7 5zM5 18l7-5 7 5"),clock:pe("M8 3.5h8L20.5 8v8L16 20.5H8L3.5 16V8z")+Ht("M8 3.5h8L20.5 8v8L16 20.5H8L3.5 16V8z")+Ht("M12 7.5V12l3 2"),box:pe("M3.5 7.5h17v12h-17z")+Ht("M5.5 4.5h13l2 3v12h-17v-12z")+Ht("M3.5 7.5h17M10 11.5h4"),person:pe("M9.5 3.5h5l1 1v4l-1 1h-5l-1-1v-4z")+Ht("M9.5 3.5h5l1 1v4l-1 1h-5l-1-1v-4zM4.5 20.5v-4l3-3h9l3 3v4"),bolt:pe("M13.5 2.5 5 13.5h6l-1.5 8 9-11.5h-6z")+Ht("M13.5 2.5 5 13.5h6l-1.5 8 9-11.5h-6z"),flag:pe("M6.5 4h12l-3 4.5 3 4.5h-12z")+Ht("M6.5 21.5V3M6.5 4h12l-3 4.5 3 4.5h-12"),car:pe("M4.5 12l2-5.5h11l2 5.5z")+Ht("M3.5 17.5V12l2.5-6h12l2.5 6v5.5zM3.5 12h17")+Ht("M6.5 17.5v2.5h3v-2.5M14.5 17.5v2.5h3v-2.5M6.5 14.5h2M15.5 14.5h2"),video:pe("M3 6h11l2 2v8l-2 2H3z")+Ht("M3 6h11l2 2v8l-2 2H3zM16 10.5l5-3v9l-5-3"),close:Ht("M6 6l12 12M18 6 6 18"),back:Ht("M14.5 5l-7 7 7 7"),next:Ht("M9.5 5l7 7-7 7"),check:Ht("M4.5 12.5l5 5L19.5 7"),home:pe("M4 11l8-6.5 8 6.5v9H4z")+Ht("M2.5 12 12 4.5l9.5 7.5M4.5 10.5V20h15v-9.5M10 20v-5h4v5"),shield:pe("M12 3l7.5 2.5v6c0 4.5-3 7.8-7.5 9.5-4.5-1.7-7.5-5-7.5-9.5v-6z")+Ht("M12 3l7.5 2.5v6c0 4.5-3 7.8-7.5 9.5-4.5-1.7-7.5-5-7.5-9.5v-6z")+Ht("M9 12l2 2 4-4"),tire:pe("M8.5 3h7L21 8.5v7L15.5 21h-7L3 15.5v-7z")+Ht("M8.5 3h7L21 8.5v7L15.5 21h-7L3 15.5v-7z")+Ht("M10.5 9h3L15 10.5v3L13.5 15h-3L9 13.5v-3zM12 3v3M12 18v3M3 12h3M18 12h3"),engine:pe("M6 9h10l2 2h2.5v5H18l-2 2.5H6z")+Ht("M6 9h10l2 2h2.5v5H18l-2 2.5H6zM6 12H3.5v3H6M9 9V6.5h5V9M9.5 4.5h4"),snow:Ht("M12 2.5v19M3.8 7.2l16.4 9.6M3.8 16.8l16.4-9.6M9.5 4l2.5 2.5L14.5 4M9.5 20l2.5-2.5 2.5 2.5M4 10.5l3.3.9-.9 3.3M20 13.5l-3.3-.9.9-3.3"),phone:pe("M7.5 2.5h9v19h-9z")+Ht("M9 2.5h6l1.5 1.5v16l-1.5 1.5H9L7.5 20V4zM7.5 6.5h9M7.5 16.5h9M11 19h2"),horn:pe("M3.5 9.5h3.5l8-5v15l-8-5H3.5z")+Ht("M3.5 9.5h3.5l8-5v15l-8-5H3.5zM18 9l2 3-2 3"),brake:Ht("M6.5 6l5.5 5.5L17.5 6M6.5 12.5 12 18l5.5-5.5"),drift:Ht("M4 17c2.5 0 4-3.5 7.5-3.5S16 17 20 15.5M4.5 10c2.5 0 3.5-3 6.5-3s4 2.7 7.5 2")+pe("M18 4.5h3v3.5h-3z"),reset:Ht("M5 12a7 7 0 1 0 2.1-5L4.5 9.5M4.5 4.5v5h5"),key:pe("M3 7h18v10H3z")+Ht("M5 7h14l2 2v6l-2 2H5l-2-2V9z")+Ht("M7 12h10"),radio:pe("M4.5 9.5h15l1.5 1.5v7.5l-1.5 1.5h-15L3 18.5V11z")+Ht("M4.5 9.5h15l1.5 1.5v7.5l-1.5 1.5h-15L3 18.5V11zM7 9.5 17 3.5")+Ht("M13.5 13h4v3h-4zM6.5 13.5h4M6.5 16h4"),map:pe("M3.5 5.5 9 3.5l6 2 5.5-2v15L15 20.5l-6-2-5.5 2z")+Ht("M3.5 5.5 9 3.5l6 2 5.5-2v15L15 20.5l-6-2-5.5 2zM9 3.5v15M15 5.5v15"),roam:pe("M10 21.5 11 13l-5-6.5h3.5L12 10l2.5-3.5H18L13 13l1 8.5z")+Ht("M10 21.5 11 13 6 6.5M14 21.5 13 13l5-6.5M12 10V2.5"),pin:pe("M6 3h12l2 2v10l-8 6.5L4 15V5z")+Ht("M6 3h12l2 2v10l-8 6.5L4 15V5z")};function he(r,t=""){let e=Yf[r]||"";return`<svg class="ico ${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" stroke-linejoin="miter" stroke-miterlimit="4" aria-hidden="true">${e}</svg>`}function Un(r,t=""){return`<span class="tag ${t}"><svg class="tag-bg" viewBox="0 0 48 48" aria-hidden="true">
    <path class="tag-shape" d="M10 3h30l5 5v32l-5 5H10L3 38V10z"/>
    <path class="tag-edge" d="M10 3h30l5 5v32l-5 5H10L3 38V10z" fill="none"/>
    <circle class="tag-hole" cx="10.5" cy="10.5" r="2.6"/>
  </svg>${r?he(r):""}</span>`}var cu={box:["M5.5 4.5h13l2 3v12h-17v-12z","M3.5 7.5h17M10 11.5h4"],person:["M9.5 3.5h5l1 1v4l-1 1h-5l-1-1v-4z","M4.5 20.5v-4l3-3h9l3 3v4"],bolt:["M13.5 2.5 5 13.5h6l-1.5 8 9-11.5h-6z"],flag:["M6.5 21.5V3","M6.5 4h12l-3 4.5 3 4.5h-12"]};var mr=900,Le=2*Zt;function Fn(r,t,e){let i=gs(r),n=gs(t);return`rgb(${Math.round(ne(i[0],n[0],e))},${Math.round(ne(i[1],n[1],e))},${Math.round(ne(i[2],n[2],e))})`}var Ms=class{constructor(t,e){this.canvas=t,this.ctx=t.getContext("2d",{alpha:!1}),this.world=e,this.w=1,this.h=1,this.dpr=1,this.time=0,this.buildArchitecture(),this.buildSurfaces(),this.lampSprite=_o(y.amber,92,1),this.tealSprite=_o(y.teal,70,1.2),this.coralSprite=_o(y.coral,70,1.2),this.head=lu(),this.buildMinimap()}resize(t,e,i){this.w=t,this.h=e,this.dpr=i,this.canvas.width=Math.round(t*i),this.canvas.height=Math.round(e*i)}buildMinimap(){let e=document.createElement("canvas");e.width=Math.ceil(Se*.1*2),e.height=Math.ceil(mi*.1*2);let i=e.getContext("2d");i.scale(.1*2,.1*2),i.fillStyle=Qt.grass,i.fillRect(0,0,Se,mi),i.fillStyle=B(y.slate,y.mist,.35),i.fillRect(Le,Le,Se-Le*2,ke-Le),i.fillStyle=Qt.water,i.fillRect(Le,ke,Se-Le*2,mi-ke);for(let s of this.world.piers)i.fillStyle=Qt.quay,i.fillRect(s.x,s.y,s.w,s.h);for(let s of this.world.blocks)i.fillStyle=s.type==="park"||s.type==="houses"?Qt.grass:B(y.ink,y.slate,.7),i.fillRect(s.x,s.y,s.w,s.h);i.fillStyle=B(y.ink,y.slate,.35);for(let s of this.world.buildings)i.fillRect(s.x,s.y,s.w,s.h);let n=this.world.garage;i.fillStyle=y.amber,i.fillRect(n.x-40,n.y-40,80,80),this.minimap={canvas:e,scale:.1*2}}draw(t,e){let i=this.ctx,n=t.camera,s=n.zoom,o=this.dpr;this.time=t.time,i.setTransform(1,0,0,1,0,0),i.fillStyle=Qt.grass,i.fillRect(0,0,this.canvas.width,this.canvas.height);let a=n.shakeX||0,c=n.shakeY||0;i.setTransform(s*o,0,0,s*o,(this.w/2-n.x*s+a)*o,(this.h/2-n.y*s+c)*o);let l=n.view;this.drawGround(i,l,t),this.drawSkids(i,t),this.drawMarkers(i,t,"ground"),this.drawRoute(i,t),this.drawBuildingShadows(i,l),this.drawEntities(i,t,e,l),this.drawLights(i,t,e,l),this.drawLampPosts(i,l,n),this.drawSignals(i,l,t),this.drawTrees(i,l,n),this.drawBuildings(i,l,n),this.drawCranes(i,l,n),this.drawParticles(i,t),this.drawMarkers(i,t,"top"),this.drawFloaters(i,t),i.setTransform(o,0,0,o,0,0),this.drawVignette(i,t),this.drawOffscreenArrow(i,t)}buildSurfaces(){let t=(n,s)=>{let o=document.createElement("canvas");return o.width=o.height=n,s(o.getContext("2d"),n),this.ctx.createPattern(o,"repeat")},e=Hi(4242);this.asphaltPat=t(256,(n,s)=>{n.fillStyle=Qt.asphalt,n.fillRect(0,0,s,s);for(let o=0;o<10;o++)n.fillStyle=Q(o%2?y.ink:y.slate,.12),n.beginPath(),n.arc(e()*s,e()*s,20+e()*40,0,It),n.fill();for(let o=0;o<2600;o++){n.fillStyle=e()<.5?Q(y.mist,.03+e()*.05):Q(y.ink,.12+e()*.12);let a=e()<.85?1:2;n.fillRect(Math.floor(e()*s),Math.floor(e()*s),a,a)}}),this.grainPat=t(128,(n,s)=>{for(let o=0;o<900;o++)n.fillStyle=e()<.5?Q(y.mist,.025):Q(y.ink,.06),n.fillRect(Math.floor(e()*s),Math.floor(e()*s),1,1)});let i=this.world;this.wear=[];for(let n of i.segments){let s=i.nodes[n.a],o=i.nodes[n.b],a=s.y===o.y,c=Math.abs(a?o.x-s.x:o.y-s.y),l=Hi(n.id*977+13),h=(f,p)=>a?{x:Math.min(s.x,o.x)+f,y:s.y+p}:{x:s.x+p,y:Math.min(s.y,o.y)+f},u={horiz:a,x0:Math.min(s.x,o.x)-fe/2,y0:Math.min(s.y,o.y)-fe/2,x1:Math.max(s.x,o.x)+fe/2,y1:Math.max(s.y,o.y)+fe/2,dashes:[],cracks:[],patches:[],holes:[],oil:[],a:h(0,0),L:c,at:h},d=fe/2+30;for(let f=d;f<c-d;f+=34){let p=16+l()*4,v=.22+l()*.3,m=l()<.22?.3+l()*.4:-1;u.dashes.push({t:f,len:p,alpha:v,chip:m})}for(let f=0,p=Math.floor(l()*3);f<p;f++){let v=60+l()*(c-120),m=(l()-.5)*60,g=[],_=0,M=m;for(let b=0;b<6;b++)g.push([v+_,M]),_+=6+l()*10,M+=(l()-.5)*10;u.cracks.push(g)}l()<.45&&u.patches.push({t:50+l()*(c-140),off:-30+l()*20,len:30+l()*50,wid:18+l()*22,tone:l()<.5}),l()<.6&&u.holes.push({t:70+l()*(c-140),off:(l()<.5?-1:1)*20});for(let f of[0,1])l()<.6&&u.oil.push({t:f?c-62-l()*20:62+l()*20,off:(f?1:-1)*20*(a?1:-1),rx:6+l()*6,ry:4+l()*3});this.wear.push(u)}}drawRoadWear(t,e){for(let i of this.wear)if(!(i.x0>e.x1||i.x1<e.x0||i.y0>e.y1||i.y1<e.y0)){t.fillStyle=Q(y.ink,.07);for(let n of[-27,-13,13,27]){let s=i.at(fe/2,n);i.horiz?t.fillRect(s.x,s.y-3,i.L-fe,6):t.fillRect(s.x-3,s.y,6,i.L-fe)}for(let n of i.patches){let s=i.at(n.t,n.off),o=i.horiz?n.len:n.wid,a=i.horiz?n.wid:n.len;t.fillStyle=n.tone?Q(y.ink,.16):Q(y.slate,.35),t.fillRect(s.x,s.y,o,a),t.strokeStyle=Q(y.ink,.3),t.lineWidth=1,t.strokeRect(s.x+.5,s.y+.5,o-1,a-1)}t.strokeStyle=Q(y.ink,.45),t.lineWidth=1,t.beginPath();for(let n of i.cracks)n.forEach(([s,o],a)=>{let c=i.at(s,o);a?t.lineTo(c.x,c.y):t.moveTo(c.x,c.y)});t.stroke();for(let n of i.oil){let s=i.at(n.t,n.off);t.fillStyle=Q(y.ink,.22),t.beginPath(),t.ellipse(s.x,s.y,i.horiz?n.rx:n.ry,i.horiz?n.ry:n.rx,0,0,It),t.fill(),t.fillStyle=Q(y.teal,.05),t.beginPath(),t.ellipse(s.x-1,s.y-1,(i.horiz?n.rx:n.ry)*.5,(i.horiz?n.ry:n.rx)*.5,0,0,It),t.fill()}for(let n of i.holes){let s=i.at(n.t,n.off);t.fillStyle=Q(y.mist,.08),t.beginPath(),t.arc(s.x-.8,s.y-.8,7,0,It),t.fill(),t.fillStyle=B(y.ink,y.slate,.55),t.beginPath(),t.arc(s.x,s.y,6.5,0,It),t.fill(),t.strokeStyle=Q(y.ink,.5),t.beginPath(),t.moveTo(s.x-4,s.y-2),t.lineTo(s.x+4,s.y-2),t.moveTo(s.x-4,s.y+1.5),t.lineTo(s.x+4,s.y+1.5),t.stroke()}for(let n of i.dashes){t.fillStyle=Q(y.mist,n.alpha);let s=i.at(n.t,0);if(n.chip<0)i.horiz?t.fillRect(s.x,s.y-1,n.len,2):t.fillRect(s.x-1,s.y,2,n.len);else{let o=n.len*n.chip,a=n.len-o-3;i.horiz?(t.fillRect(s.x,s.y-1,o,2),t.fillRect(s.x+o+3,s.y-1,a,2)):(t.fillRect(s.x-1,s.y,2,o),t.fillRect(s.x-1,s.y+o+3,2,a))}}}}drawWater(t,e){let i=this.time,n=ke,s=t.createLinearGradient(0,n,0,n+400);s.addColorStop(0,Qt.waterLight),s.addColorStop(.35,Qt.water),s.addColorStop(1,B(y.ink,y.teal,.1)),t.fillStyle=s,t.fillRect(Le,n,Se-Le*2,mi-n+400),t.lineCap="round";for(let[o,a,c,l,h]of[[.5,.1,34,26,0],[.9,.06,22,14,2]]){t.strokeStyle=Q(y.teal,a*1.8),t.lineWidth=2,t.beginPath();let u=Math.max(n+14,Math.floor(e.y0/c)*c);for(let d=u;d<e.y1;d+=c)for(let f=Math.floor(e.x0/90)*90-90;f<e.x1+90;f+=90){let p=f*73856093^d*19349663,v=(p&63)+Math.sin(i*o+f*.013+d*.05+h)*16+i*o*10,m=f+v%90,g=Math.sin(i*o*2+p)*1.5;t.moveTo(m,d+g),t.quadraticCurveTo(m+l/2,d-3+g,m+l,d+g)}t.stroke()}t.globalCompositeOperation="lighter";for(let o of this.world.lamps)if(!(o.y<ke-40||o.x<e.x0-40||o.x>e.x1+40))for(let a=0;a<7;a++){let c=ke+10+a*11,l=(10-a)*1.6*(.7+.3*Math.sin(i*3+a*1.7+o.x));t.fillStyle=Q(y.amber,.16-a*.018),t.fillRect(o.x-l/2+Math.sin(i*2+a)*2,c,l,3)}t.globalCompositeOperation="source-over",t.strokeStyle=Q(y.mist,.22),t.lineWidth=1.5,t.beginPath();for(let o=Math.max(Le,Math.floor(e.x0/18)*18);o<Math.min(Se-Le,e.x1);o+=18){let a=ke+4+Math.sin(i*1.6+o*.09)*1.8;t.moveTo(o,a),t.lineTo(o+10,a+Math.sin(i*1.6+o*.09+1)*1.2)}t.stroke(),t.fillStyle=Q(y.ink,.35),t.fillRect(Le,ke,Se-Le*2,6),t.lineCap="butt"}signalHeads(){if(this._heads)return this._heads;let t=[];for(let e of this.world.nodes)if(!(!e.signal&&e.links.length<3))for(let i of e.links){let n=this.world.nodes[i],s=Math.sign(n.x-e.x),o=Math.sign(n.y-e.y),a=e.x+s*(fe/2+10)+o*(fe/2+6),c=e.y+o*(fe/2+10)-s*(fe/2+6);t.push({x:a,y:c,node:e,horizontal:s!==0,dx:s,dy:o})}return this._heads=t,t}signalColor(t){return t==="go"?y.teal:t==="amber"?y.amber:y.coral}drawSignals(t,e,i){if(!(!i.traffic||!i.traffic.lightState))for(let n of this.signalHeads()){if(n.x<e.x0-20||n.x>e.x1+20||n.y<e.y0-20||n.y>e.y1+20)continue;let s=i.traffic.lightState(n.node,n.horizontal);t.fillStyle=Q(y.ink,.45),t.fillRect(n.x-2,n.y-2,8,8),t.fillStyle=B(y.ink,y.slate,.4),t.fillRect(n.x-4,n.y-4,8,8),t.fillStyle=this.signalColor(s),t.beginPath(),t.arc(n.x,n.y,2.6,0,It),t.fill()}}drawLampPosts(t,e,i){for(let n of this.world.lamps){if(n.x<e.x0-40||n.x>e.x1+40||n.y<e.y0-40||n.y>e.y1+40)continue;let s=this.pz(n.x,n.y,30,i);t.fillStyle=Q(y.ink,.4),t.beginPath(),t.ellipse(s[0]+9,s[1]+9,5,3.5,Math.PI/4,0,It),t.fill(),t.fillStyle=B(y.ink,y.slate,.55),t.beginPath(),t.ellipse(s[0],s[1],5.5,4,0,0,It),t.fill(),t.fillStyle=B(y.amber,y.mist,.45),t.beginPath(),t.ellipse(s[0]+.5,s[1]+.8,3,2,0,0,It),t.fill(),t.fillStyle=Q(y.mist,.35),t.fillRect(s[0]-3.5,s[1]-2.5,3,1)}}drawGround(t,e,i){let n=this.time;t.fillStyle=this.asphaltPat,t.fillRect(Math.max(Le,e.x0-10),Math.max(Le,e.y0-10),Math.min(Se-Le,e.x1+10)-Math.max(Le,e.x0-10),Math.min(vs,e.y1+10)-Math.max(Le,e.y0-10)),t.fillStyle=Qt.quay,t.fillRect(Le,vs,Se-Le*2,ke-vs),e.y1>ke&&this.drawWater(t,e);for(let s of this.world.piers)if(!(s.x>e.x1||s.x+s.w<e.x0||s.y>e.y1)){t.fillStyle=Qt.quay,t.fillRect(s.x,s.y,s.w,s.h),t.strokeStyle=Qt.quayEdge,t.lineWidth=3,t.strokeRect(s.x+1.5,s.y-2,s.w-3,s.h+.5),t.strokeStyle=Q(y.ink,.25),t.lineWidth=1,t.beginPath();for(let o=s.y+16;o<s.y+s.h;o+=16)t.moveTo(s.x+4,o),t.lineTo(s.x+s.w-4,o);t.stroke()}t.fillStyle=Qt.quayEdge,t.fillRect(Le,ke-4,Se-Le*2,4);for(let s of this.world.ground)s.kind==="bollard"||s.kind==="fountain"||s.x>e.x1||s.x+s.w<e.x0||s.y>e.y1||s.y+s.h<e.y0||this.drawFeature(t,s);for(let s of this.world.ground)s.kind!=="bollard"&&s.kind!=="fountain"||s.x<e.x0-50||s.x>e.x1+50||s.y<e.y0-50||s.y>e.y1+50||this.drawFeature(t,s);this.drawRoadWear(t,e),t.fillStyle=this.grainPat,t.fillRect(e.x0,e.y0,e.x1-e.x0,e.y1-e.y0),this.drawMarkings(t,e)}drawFeature(t,e){switch(e.kind){case"sidewalk":{t.fillStyle=Qt.sidewalk,t.fillRect(e.x,e.y,e.w,e.h),t.strokeStyle=Qt.curb,t.lineWidth=2.5,t.strokeRect(e.x+1.25,e.y+1.25,e.w-2.5,e.h-2.5),t.strokeStyle=Q(y.ink,.12),t.lineWidth=1,t.beginPath();for(let i=e.x+20;i<e.x+e.w;i+=20)t.moveTo(i,e.y),t.lineTo(i,e.y+20),t.moveTo(i,e.y+e.h-20),t.lineTo(i,e.y+e.h);for(let i=e.y+20;i<e.y+e.h;i+=20)t.moveTo(e.x,i),t.lineTo(e.x+20,i),t.moveTo(e.x+e.w-20,i),t.lineTo(e.x+e.w,i);t.stroke();break}case"grass":t.fillStyle=Qt.grass,t.fillRect(e.x,e.y,e.w,e.h),t.fillStyle=Q(y.teal,.05);for(let i=e.y;i<e.y+e.h;i+=24)t.fillRect(e.x,i,e.w,12);break;case"path":t.fillStyle=B(y.slate,y.mist,.3),t.fillRect(e.x,e.y,e.w,e.h);break;case"pond":t.fillStyle=Qt.waterLight,Ie(t,e.x,e.y,e.w,e.h,30),t.fill(),t.strokeStyle=Qt.curb,t.lineWidth=3,t.stroke();break;case"plaza":t.fillStyle=B(y.slate,y.mist,.17),t.fillRect(e.x,e.y,e.w,e.h),t.strokeStyle=Q(y.ink,.14),t.lineWidth=1,t.beginPath();for(let i=e.x+30;i<e.x+e.w;i+=30)t.moveTo(i,e.y),t.lineTo(i,e.y+e.h);for(let i=e.y+30;i<e.y+e.h;i+=30)t.moveTo(e.x,i),t.lineTo(e.x+e.w,i);t.stroke();break;case"concrete":t.fillStyle=B(y.slate,y.mist,.12),t.fillRect(e.x,e.y,e.w,e.h),t.strokeStyle=Q(y.ink,.18),t.lineWidth=1,t.beginPath();for(let i=e.x+80;i<e.x+e.w;i+=80)t.moveTo(i,e.y),t.lineTo(i,e.y+e.h);t.stroke();break;case"lot":t.fillStyle=Qt.lot,t.fillRect(e.x,e.y,e.w,e.h);break;case"stall":t.strokeStyle=Qt.marking,t.lineWidth=1.5,t.beginPath(),t.moveTo(e.x,e.y),t.lineTo(e.x,e.y+e.h),t.moveTo(e.x+e.w,e.y),t.lineTo(e.x+e.w,e.y+e.h),t.stroke();break;case"garagePad":{t.fillStyle=B(y.ink,y.amber,.12),t.fillRect(e.x,e.y,e.w,e.h),t.save(),t.beginPath(),t.rect(e.x,e.y,e.w,e.h),t.clip(),t.strokeStyle=Q(y.amber,.28),t.lineWidth=6,t.beginPath();for(let i=e.x-e.h;i<e.x+e.w;i+=22)t.moveTo(i,e.y+e.h),t.lineTo(i+e.h,e.y);t.stroke(),t.restore(),t.strokeStyle=y.amber,t.lineWidth=3,t.strokeRect(e.x+1.5,e.y+1.5,e.w-3,e.h-3);break}case"pool":t.fillStyle=B(y.teal,y.mist,.2),Ie(t,e.x,e.y,e.w,e.h,4),t.fill(),t.strokeStyle=y.mist,t.lineWidth=1.5,t.stroke();break;case"fountain":{t.fillStyle=Qt.curb,t.beginPath(),t.arc(e.x,e.y,e.r,0,It),t.fill(),t.fillStyle=Qt.waterLight,t.beginPath(),t.arc(e.x,e.y,e.r-5,0,It),t.fill();let i=this.time*.8%1;t.strokeStyle=Q(y.mist,.35*(1-i)),t.lineWidth=2,t.beginPath(),t.arc(e.x,e.y,6+i*(e.r-10),0,It),t.stroke(),t.fillStyle=Q(y.mist,.7),t.beginPath(),t.arc(e.x,e.y,4,0,It),t.fill();break}case"bollard":t.fillStyle=Q(y.ink,.4),t.beginPath(),t.arc(e.x+2.5,e.y+2.5,3.5,0,It),t.fill(),t.fillStyle=B(y.amber,y.ink,.35),t.beginPath(),t.arc(e.x,e.y,3.5,0,It),t.fill();break;default:break}}drawMarkings(t,e){let i=this.world;t.fillStyle=Q(y.mist,.28);for(let n of i.nodes)if(!(n.x<e.x0-80||n.x>e.x1+80||n.y<e.y0-80||n.y>e.y1+80)&&!(n.links.length<3))for(let s of n.links){let o=i.nodes[s],a=Math.sign(o.x-n.x),c=Math.sign(o.y-n.y),l=n.x+a*(fe/2+12),h=n.y+c*(fe/2+12);for(let u=-3;u<=3;u++){let d=(n.id*31+s*17+u*7)%10/10;t.fillStyle=Q(y.mist,.14+d*.18);let f=d<.25?5:0;a!==0?t.fillRect(l-7,h+u*11-3,14-f,6):t.fillRect(l+u*11-3,h-7,6,14-f)}}t.fillStyle=Qt.markingAmber;for(let n=Math.max(Le,Math.floor(e.x0/40)*40);n<Math.min(Se-Le,e.x1);n+=40)t.fillRect(n,vs+2,20,4)}drawSkids(t,e){let i=e.fx.skids;if(i.length){t.lineCap="round",t.lineWidth=3.2,t.strokeStyle=Q(y.ink,.32),t.beginPath();for(let n of i)t.moveTo(n.x0,n.y0),t.lineTo(n.x1,n.y1);t.stroke(),t.lineCap="butt"}}drawRoute(t,e){let i=e.route;if(!(!i||i.length<2)){t.lineJoin="round",t.lineCap="round",t.strokeStyle=Q(y.teal,.22),t.lineWidth=16,t.beginPath(),t.moveTo(i[0].x,i[0].y);for(let n=1;n<i.length;n++)t.lineTo(i[n].x,i[n].y);t.stroke(),t.strokeStyle=Q(y.teal,.75),t.lineWidth=4,t.setLineDash([2,16]),t.lineDashOffset=-this.time*40,t.stroke(),t.setLineDash([]),t.lineCap="butt"}}drawMarkers(t,e,i){let n=this.time;for(let s of e.markers){let o=s.color||y.teal;if(i==="ground"){let a=n*1.2%1;t.fillStyle=Q(o,.14),t.beginPath(),t.arc(s.x,s.y,s.r,0,It),t.fill(),t.strokeStyle=Q(o,.9),t.lineWidth=3,t.setLineDash([10,8]),t.lineDashOffset=-n*20,t.beginPath(),t.arc(s.x,s.y,s.r,0,It),t.stroke(),t.setLineDash([]),t.strokeStyle=Q(o,.5*(1-a)),t.lineWidth=2,t.beginPath(),t.arc(s.x,s.y,s.r*(.4+a*.6),0,It),t.stroke()}else s.icon&&this.drawTagPin(t,s.x,s.y,o,s.icon,Math.sin(n*2.6)*3)}}tagPath(t,e){let i=e/48,n=(o,a)=>[(o-24)*i,(a-24)*i],s=[[10,3],[40,3],[45,8],[45,40],[40,45],[10,45],[3,38],[3,10]];t.beginPath(),s.forEach(([o,a],c)=>{let[l,h]=n(o,a);c?t.lineTo(l,h):t.moveTo(l,h)}),t.closePath()}drawTagPin(t,e,i,n,s,o){let c=52+o;t.strokeStyle=Q(y.ink,.45),t.lineWidth=3,t.beginPath(),t.moveTo(e,i),t.lineTo(e+16,i+10),t.stroke(),t.fillStyle=Q(y.ink,.45),t.save(),t.translate(e+22,i+14),this.tagPath(t,38*.9),t.fill(),t.restore(),t.strokeStyle=B(y.mist,y.slate,.4),t.lineWidth=2,t.beginPath(),t.moveTo(e,i),t.lineTo(e,i-c+38/2),t.stroke(),t.save(),t.translate(e,i-c),t.rotate(Math.sin(this.time*1.8)*.06),this.tagPath(t,38),t.fillStyle=n,t.fill(),t.lineWidth=2,t.strokeStyle=y.ink,t.stroke(),t.save(),t.clip(),t.fillStyle=Q(y.mist,.22),t.fillRect(-38/2,-38/2,38,38*.22),t.restore();let l=38/48;t.fillStyle=y.ink,t.beginPath(),t.arc((10.5-24)*l,(10.5-24)*l,2.6*l+.6,0,It),t.fill(),this.drawPinIcon(t,s,1.5,1.5,.72),t.restore()}drawPinIcon(t,e,i,n,s=.7){let o=cu[e];if(o){this._pinPaths||(this._pinPaths={}),this._pinPaths[e]||(this._pinPaths[e]=o.map(a=>new Path2D(a))),t.save(),t.translate(i,n),t.scale(s,s),t.translate(-12,-12),t.strokeStyle=y.ink,t.lineWidth=2.4,t.lineCap="square",t.lineJoin="miter";for(let a of this._pinPaths[e])t.stroke(a);t.restore()}}drawBuildingShadows(t,e){t.fillStyle=Qt.shadow,t.beginPath();for(let i of this.world.buildings){let n=Math.min(70,i.height*.28);i.x>e.x1+20||i.x+i.w+n<e.x0-20||i.y>e.y1+20||i.y+i.h+n<e.y0-20||(t.moveTo(i.x,i.y),t.lineTo(i.x+i.w,i.y),t.lineTo(i.x+i.w+n,i.y+n),t.lineTo(i.x+i.w+n,i.y+i.h+n),t.lineTo(i.x+n,i.y+i.h+n),t.lineTo(i.x,i.y+i.h),t.closePath())}t.fill()}drawEntities(t,e,i,n){let s=e.player;for(let o of e.traffic.peds)o.x<n.x0-20||o.x>n.x1+20||o.y<n.y0-20||o.y>n.y1+20||this.drawPed(t,o,i);!s.car&&s.ped&&this.drawPed(t,s.ped,i,!0);for(let o of e.traffic.cars)o.x<n.x0-60||o.x>n.x1+60||o.y<n.y0-60||o.y>n.y1+60||this.drawCar(t,o,i,o===s.car||o===s.ownCar)}drawCar(t,e,i,n){let s=ne(e.px,e.x,i),o=ne(e.py,e.y,i),a=e.angle-e.pangle;a>Math.PI&&(a-=It),a<-Math.PI&&(a+=It);let c=e.pangle+a*i,l=bs(e.type,e.len,e.wid,e.color,{player:n&&e.type!=="police",wrecked:e.wrecked});if(t.save(),t.translate(s,o),t.rotate(c),t.fillStyle=Qt.shadow,Ie(t,-e.len/2+3,-e.wid/2+3,e.len,e.wid,6),t.fill(),t.drawImage(l.canvas,-l.ox,-l.oy,l.canvas.width/l.scale,l.canvas.height/l.scale),e.type==="bike"&&e.driver!==null&&!e.wrecked&&(t.fillStyle=n?y.amber:B(y.slate,y.mist,.3),t.beginPath(),t.ellipse(-3,0,4,6.5,0,0,It),t.fill(),t.fillStyle=B(y.ink,y.slate,.55),t.beginPath(),t.arc(-2,0,3.4,0,It),t.fill()),e.braking&&!e.wrecked&&(t.fillStyle=y.coral,t.fillRect(-e.len/2-1,-e.wid/2+2,3,4.5),t.fillRect(-e.len/2-1,e.wid/2-6.5,3,4.5)),!e.wrecked&&e.healthFrac<.6&&(t.fillStyle=`rgba(15,18,32,${(.6-e.healthFrac)*.6})`,t.beginPath(),t.ellipse(e.len*.3,0,e.len*.18,e.wid*.35,0,0,It),t.fill()),e.isPolice&&!e.wrecked&&e.siren){let h=Math.floor(e.sirenPhase*6)%2===0;t.fillStyle=h?y.coral:Q(y.coral,.25),t.fillRect(-2.5,-e.wid/2+3,5,e.wid/2-3),t.fillStyle=h?Q(y.teal,.25):y.teal,t.fillRect(-2.5,0,5,e.wid/2-3)}t.restore()}drawPed(t,e,i,n){let s=ne(e.px,e.x,i),o=ne(e.py,e.y,i);if(t.save(),t.translate(s,o),e.state==="down"){t.rotate(e.angle),t.fillStyle=Qt.shadow,t.beginPath(),t.ellipse(2,2,10,6,0,0,It),t.fill(),t.fillStyle=e.color,t.beginPath(),t.ellipse(0,0,9,5.5,0,0,It),t.fill(),t.fillStyle=e.skin,t.beginPath(),t.arc(9,0,3.5,0,It),t.fill(),t.restore();return}t.rotate(e.angle);let a=Math.sin(e.walkPhase)*Math.min(1,e.speed/40)*4;t.fillStyle=Qt.shadow,t.beginPath(),t.arc(2,2,7.5,0,It),t.fill(),t.fillStyle=B(y.ink,y.slate,.3),t.beginPath(),t.ellipse(a,-3,3,2,0,0,It),t.ellipse(-a,3,3,2,0,0,It),t.fill(),t.fillStyle=n?y.amber:e.color,t.beginPath(),t.ellipse(0,0,4.5,7.5,0,0,It),t.fill(),t.strokeStyle=Q(y.ink,.6),t.lineWidth=1,t.stroke(),t.fillStyle=e.skin,t.beginPath(),t.arc(.5,0,3.6,0,It),t.fill(),t.fillStyle=B(y.ink,y.slate,.2),t.beginPath(),t.arc(-.4,0,3.6,Math.PI*.5,Math.PI*1.5),t.fill(),t.restore(),n&&(t.strokeStyle=Q(y.amber,.8),t.lineWidth=2,t.beginPath(),t.arc(s,o,13+Math.sin(this.time*5)*1.5,0,It),t.stroke())}drawLights(t,e,i,n){t.globalCompositeOperation="lighter";let s=this.lampSprite;for(let a of this.world.lamps)a.x<n.x0-s.r||a.x>n.x1+s.r||a.y<n.y0-s.r||a.y>n.y1+s.r||t.drawImage(s.canvas,a.x-s.r,a.y-s.r);let o=this.head;for(let a of e.traffic.cars){if(a.x<n.x0-200||a.x>n.x1+200||a.y<n.y0-200||a.y>n.y1+200||a.wrecked)continue;let c=ne(a.px,a.x,i),l=ne(a.py,a.y,i);if((a.driver!==null||a===e.player.car)&&(t.save(),t.translate(c,l),t.rotate(a.angle),t.globalAlpha=a===e.player.car?1:.7,t.drawImage(o.canvas,a.len/2-2,-o.oy),t.restore(),t.globalAlpha=1),a.isPolice&&a.siren){let u=Math.floor(a.sirenPhase*6)%2===0?this.coralSprite:this.tealSprite;t.drawImage(u.canvas,c-u.r,l-u.r)}}t.globalCompositeOperation="source-over"}drawTrees(t,e,i){for(let n of this.world.trees){if(n.x<e.x0-40||n.x>e.x1+40||n.y<e.y0-40||n.y>e.y1+40)continue;let s=34/(mr-34),o=(n.x-i.x)*s,a=(n.y-i.y)*s;t.fillStyle=Qt.shadow,t.beginPath(),t.arc(n.x+6,n.y+6,n.r,0,It),t.fill(),t.fillStyle=Qt.tree,t.beginPath(),t.arc(n.x+o,n.y+a,n.r,0,It),t.fill(),t.fillStyle=Qt.treeLight,t.beginPath(),t.arc(n.x+o-n.r*.25,n.y+a-n.r*.25,n.r*.62,0,It),t.fill(),t.fillStyle=Q(y.mist,.08+n.shade*.05),t.beginPath(),t.arc(n.x+o-n.r*.38,n.y+a-n.r*.38,n.r*.28,0,It),t.fill()}}buildArchitecture(){let t=[y.amber,y.teal,y.coral];for(let e of this.world.buildings){let i=(e.detail+1)*7919,n=()=>(i=i*16807%2147483647,(i-1)/2147483646),s=v=>({roof:v,lit:Fn(v,y.ink,.3),dark:Fn(v,y.ink,.56),rim:Fn(v,y.mist,.2),well:Fn(v,y.ink,.14)}),o={x:e.x,y:e.y,w:e.w,h:e.h,z0:0,z1:e.height,...s(e.roof),windows:!0,parapet:e.kind!=="container"&&e.kind!=="house"};if(e.parts=[o],e.props=[],e.awning=null,e.kind==="container"){o.windows=!1,o.roof=Qt.container[e.container||0],Object.assign(o,s(o.roof));continue}e.kind==="house"&&(o.windows=!0,e.chimney=n()<.7);let a=o;if(e.kind==="tower"&&e.height>170&&e.w>70&&e.h>70){let v=e.height>250?2:1,m=e.height*(v===2?.55:.68);o.z1=m;let g={x:e.x,y:e.y,w:e.w,h:e.h};for(let _=0;_<v;_++){let M=g.w*(.1+n()*.08),b=g.h*(.1+n()*.08);g={x:g.x+M,y:g.y+b,w:g.w-M*2,h:g.h-b*2};let w=_===v-1?e.height:m+(e.height-m)*.55,S=_===0?Fn(e.roof,y.mist,.06):Fn(e.roof,y.ink,.06),x={...g,z0:m,z1:w,...s(S),windows:!0,parapet:!0};e.parts.push(x),a=x,m=w}}let c=a,l=c.w*c.h,h=c.z1;e.helipad=e.kind==="tower"&&e.parts.length>1&&e.detail%2===0&&c.w>50&&c.h>50;let u=e.helipad?{x:c.x+c.w*.15,y:c.y+c.h*.15,w:c.w*.7,h:c.h*.7}:null,d=(v,m)=>{for(let g=0;g<8;g++){let _={x:c.x+6+n()*Math.max(1,c.w-v-12),y:c.y+6+n()*Math.max(1,c.h-m-12)},M=u&&_.x<u.x+u.w&&_.x+v>u.x&&_.y<u.y+u.h&&_.y+m>u.y,b=e.props.some(w=>w.w&&_.x<w.x+w.w+3&&_.x+v>w.x-3&&_.y<w.y+w.h+3&&_.y+m>w.y-3);if(!M&&!b)return _}return null},f=(v,m)=>v&&e.props.push({...m,x:v.x,y:v.y});if(e.roofMarks=[],e.kind==="row"||e.kind==="hall"||e.kind==="tower"){let v=1+Math.floor(n()*3);for(let m=0;m<v;m++){let g=n()<.45?"sky":n()<.6?"patch":"hatch",_=g==="hatch"?7:10+n()*16,M=g==="hatch"?7:8+n()*12,b=d(_,M);b&&e.roofMarks.push({kind:g,x:b.x,y:b.y,w:_,h:M,z:c.z1})}}if(e.kind!=="house"&&e.kind!=="booth"&&e.kind!=="garage"&&e.kind!=="hall"&&l>1800){if(n()<.85){let m=16+n()*10,g=12+n()*8;f(d(m,g),{type:"box",w:m,h:g,z0:h,z1:h+12+n()*6,...s(Fn(c.roof,y.mist,.12))})}if((e.kind==="row"||e.kind==="tower")&&n()<.45){let m=d(16,16);m&&e.props.push({type:"tank",x:m.x+8,y:m.y+8,w:16,h:16,r:7+n()*2,z0:h,z1:h+16})}let v=Math.min(4,Math.floor(l/2200));for(let m=0;m<v;m++)f(d(13,10),{type:"ac",w:13,h:10,z0:h,z1:h+5,...s(B(y.slate,y.mist,.42))});if(e.kind==="row"&&c.w>60&&n()<.3){let m=c.w>=c.h,g=Math.min(70,(m?c.w:c.h)*.7),_=t[Math.floor(n()*3)];e.props.push({type:"board",x:m?c.x+(c.w-g)/2:c.x+c.w*.5,y:m?c.y+c.h*.5:c.y+(c.h-g)/2,w:m?g:3,h:m?3:g,z0:h+8,z1:h+30,roof:B(y.slate,y.ink,.3),lit:_,dark:_,face:_})}if(e.kind==="warehouse")for(let m=c.x+20;m<c.x+c.w-24;m+=46)e.props.push({type:"vent",x:m,y:c.y+c.h*.5-5,w:18,h:10,z0:h,z1:h+4,...s(B(y.slate,y.mist,.35))})}let p=this.world.blocks.find(v=>e.x>=v.x&&e.x<=v.x+v.w&&e.y>=v.y&&e.y<=v.y+v.h);if(p&&e.kind!=="booth"&&e.kind!=="garage"){let v=e.y-p.y,m=p.y+p.h-(e.y+e.h),g=e.x-p.x,_=p.x+p.w-(e.x+e.w),M=Math.min(v,m,g,_),b=M===m?"s":M===v?"n":M===g?"w":"e",w=b==="n"||b==="s"?e.w:e.h;if(w>34){let S=Math.min(w-12,e.kind==="house"?14:22+n()*14),x=6+n()*(w-S-12),A=e.kind==="house"?B(y.slate,y.mist,.3):t[Math.floor(n()*3)];e.awning={side:b,t0:x,len:S,depth:e.kind==="house"?5:8,color:A,stripe:Fn(A,y.ink,.35)}}}}}drawBuildings(t,e,i){let n=[];for(let s of this.world.buildings){let o=Math.min(.45,s.height/(mr-s.height)),a=Math.max(Math.abs(s.x-i.x),Math.abs(s.x+s.w-i.x))*o+40,c=Math.max(Math.abs(s.y-i.y),Math.abs(s.y+s.h-i.y))*o+40;s.x-a>e.x1||s.x+s.w+a<e.x0||s.y-c>e.y1||s.y+s.h+c<e.y0||n.push(s)}n.sort((s,o)=>s.height-o.height);for(let s of n){s.awning&&this.drawAwning(t,s,i);for(let o=0;o<s.parts.length;o++)this.drawPrism(t,s,s.parts[o],i,o===0);this.drawRoofDetail(t,s,i)}}pz(t,e,i,n){let s=Math.min(.45,i/(mr-i));return[t+(t-n.x)*s,e+(e-n.y)*s]}drawPrism(t,e,i,n,s){let o=(g,_,M)=>this.pz(g,_,M,n),a=i.x,c=i.y,l=i.x+i.w,h=i.y+i.h,u=(g,_,M,b)=>{t.beginPath(),t.moveTo(g[0],g[1]),t.lineTo(_[0],_[1]),t.lineTo(M[0],M[1]),t.lineTo(b[0],b[1]),t.closePath(),t.fill()},d=[];n.y<c&&d.push(["n",l,c,a,c,!0]),n.y>h&&d.push(["s",a,h,l,h,!1]),n.x<a&&d.push(["w",a,c,a,h,!0]),n.x>l&&d.push(["e",l,h,l,c,!1]);for(let g of d){let _=o(g[1],g[2],i.z0),M=o(g[3],g[4],i.z0),b=o(g[1],g[2],i.z1),w=o(g[3],g[4],i.z1);if(t.fillStyle=g[5]?i.lit:i.dark,u(_,M,w,b),i.face){this.drawBillboardFace(t,_,M,w,b,i.face);continue}i.windows&&i.z1-i.z0>20&&this.drawFacade(t,e,i,g,_,M,w,b,s),t.strokeStyle=g[5]?Q(y.mist,.1):Q(y.ink,.25),t.lineWidth=1,t.beginPath(),t.moveTo(b[0],b[1]),t.lineTo(w[0],w[1]),t.stroke()}let f=o(a,c,i.z1),p=o(l,h,i.z1),v=p[0]-f[0],m=p[1]-f[1];if(t.fillStyle=i.roof,t.fillRect(f[0],f[1],v,m),i.parapet&&v>14&&m>14){t.fillStyle=i.well,t.fillRect(f[0]+3,f[1]+3,v-3*2,m-3*2),t.fillStyle=Q(y.ink,.22),t.fillRect(f[0]+3,f[1]+3,v-3*2,3),t.fillRect(f[0]+3,f[1]+3+3,3,m-3*2-3),t.strokeStyle=Q(y.ink,.1),t.lineWidth=1,t.beginPath();let _=14;if(v>m)for(let M=f[0]+3+_;M<p[0]-3;M+=_)t.moveTo(M,f[1]+3),t.lineTo(M,p[1]-3);else for(let M=f[1]+3+_;M<p[1]-3;M+=_)t.moveTo(f[0]+3,M),t.lineTo(p[0]-3,M);t.stroke()}if(i.parapet&&v>30&&m>30){t.fillStyle=Q(y.ink,.16);for(let g=f[0]+8;g<p[0]-4;g+=8)t.fillRect(g,f[1],1,3),t.fillRect(g,p[1]-3,1,3)}t.lineWidth=1.5,t.strokeStyle=i.rim,t.beginPath(),t.moveTo(f[0]+.75,p[1]),t.lineTo(f[0]+.75,f[1]+.75),t.lineTo(p[0],f[1]+.75),t.stroke(),t.strokeStyle=Q(y.ink,.4),t.beginPath(),t.moveTo(p[0]-.75,f[1]),t.lineTo(p[0]-.75,p[1]-.75),t.lineTo(f[0],p[1]-.75),t.stroke()}drawFacade(t,e,i,n,s,o,a,c,l){let h=Math.hypot(n[3]-n[1],n[4]-n[2]),u=e.kind==="house",d=u?15:e.kind==="warehouse"?30:13,f=Math.floor((i.z1-i.z0)/d),p=u?16:e.kind==="warehouse"?22:11,v=Math.floor(h/p);if(f<1||v<1)return;let m=(I,U)=>{let R=s[0]+(o[0]-s[0])*I,z=s[1]+(o[1]-s[1])*I,O=c[0]+(a[0]-c[0])*I,j=c[1]+(a[1]-c[1])*I;return[R+(O-R)*U,z+(j-z)*U]},g=(I,U,R,z)=>{let O=m(I,R),j=m(U,R),V=m(U,z),W=m(I,z);t.moveTo(O[0],O[1]),t.lineTo(j[0],j[1]),t.lineTo(V[0],V[1]),t.lineTo(W[0],W[1]),t.closePath()},_=e.detail*9301+n[0].charCodeAt(0)*49297+Math.round(i.z0),M=()=>(_=(_*9301+49297)%233280,_/233280),b=i.z1-i.z0,w=e.kind==="warehouse"?.15:e.district==="downtown"?.38:.28,S=e.district==="downtown"&&e.detail%3===0,x=B(y.ink,y.slate,.45),A=l&&e.awning&&e.awning.side===n[0]&&!u&&e.kind!=="warehouse",L=A?1:0;t.strokeStyle=Q(y.ink,.18),t.lineWidth=1,t.beginPath();for(let I=1;I<f;I++){let U=I*d/b,R=m(0,U),z=m(1,U);t.moveTo(R[0],R[1]),t.lineTo(z[0],z[1])}t.stroke();let C=new Path2D,k=new Path2D,N=t;for(let I=L;I<f;I++){let U=(I*d+d*.28)/b,R=(I*d+d*.78)/b,z=0,O=!1;for(let j=0;j<v;j++){z<=0&&(O=M()<w,z=1+Math.floor(M()*3)),z--;let V=(j+.2)/v,W=(j+.8)/v,K=O?C:k,st=m(V,U),Et=m(W,U),$=m(W,R),lt=m(V,R);K.moveTo(st[0],st[1]),K.lineTo(Et[0],Et[1]),K.lineTo($[0],$[1]),K.lineTo(lt[0],lt[1]),K.closePath()}}if(N.fillStyle=x,N.fill(k),N.fillStyle=S?Qt.windowCool:Qt.window,N.fill(C),A){let I=e.awning,U=2/b,R=(d-2)/b;t.fillStyle=Q(y.amber,.55),t.beginPath(),g(.06,.94,U,R),t.fill(),t.fillStyle=Q(y.mist,.75),t.beginPath();let z=this.awningU(e,n,I.t0+I.len*.35,h),O=this.awningU(e,n,I.t0+I.len*.65,h);g(Math.min(z,O),Math.max(z,O),0,R),t.fill()}else if(l&&e.awning&&e.awning.side===n[0]){let I=e.awning,U=this.awningU(e,n,I.t0+I.len*.3,h),R=this.awningU(e,n,I.t0+I.len*.7,h);t.fillStyle=Q(y.amber,.7),t.beginPath(),g(Math.min(U,R),Math.max(U,R),0,Math.min(.9,11/b)),t.fill()}}awningU(t,e,i,n){let s=e[0]==="n"||e[0]==="e",o=i/n;return s?1-o:o}drawBillboardFace(t,e,i,n,s,o){let a=(l,h)=>[e[0]+(i[0]-e[0])*l+(s[0]-e[0])*h,e[1]+(i[1]-e[1])*l+(s[1]-e[1])*h];t.fillStyle=y.ink,t.beginPath();let c=[a(0,0),a(1,0),a(1,1),a(0,1)];t.moveTo(c[0][0],c[0][1]);for(let l of c)t.lineTo(l[0],l[1]);t.fill(),t.fillStyle=o,t.globalAlpha=.85,t.beginPath(),c=[a(.06,.15),a(.94,.15),a(.94,.85),a(.06,.85)],t.moveTo(c[0][0],c[0][1]);for(let l of c)t.lineTo(l[0],l[1]);t.fill(),t.globalAlpha=1,t.fillStyle=y.ink;for(let[l,h]of[[.14,.42],[.5,.6],[.66,.86]]){t.beginPath(),c=[a(l,.4),a(h,.4),a(h,.62),a(l,.62)],t.moveTo(c[0][0],c[0][1]);for(let u of c)t.lineTo(u[0],u[1]);t.fill()}}drawAwning(t,e,i){let n=e.awning,s=9,o,a,c,l;n.side==="s"?(o=e.x+n.t0,a=e.y+e.h,c=n.len,l=n.depth):n.side==="n"?(o=e.x+n.t0,a=e.y-n.depth,c=n.len,l=n.depth):n.side==="w"?(o=e.x-n.depth,a=e.y+n.t0,c=n.depth,l=n.len):(o=e.x+e.w,a=e.y+n.t0,c=n.depth,l=n.len),t.fillStyle=Qt.shadow,t.fillRect(o+4,a+4,c,l);let h=this.pz(o,a,s,i),u=this.pz(o+c,a+l,s,i);t.fillStyle=n.color,t.fillRect(h[0],h[1],u[0]-h[0],u[1]-h[1]),t.fillStyle=n.stripe;let d=n.side==="n"||n.side==="s",f=Math.max(2,Math.round((d?c:l)/6));for(let p=0;p<f;p+=2)d?t.fillRect(h[0]+(u[0]-h[0])*p/f,h[1],(u[0]-h[0])/f,u[1]-h[1]):t.fillRect(h[0],h[1]+(u[1]-h[1])*p/f,u[0]-h[0],(u[1]-h[1])/f);t.strokeStyle=Q(y.ink,.45),t.lineWidth=1,t.strokeRect(h[0]+.5,h[1]+.5,u[0]-h[0]-1,u[1]-h[1]-1)}drawProps(t,e,i){for(let n of e.props){let o=(n.z1-n.z0)*.45;if(n.type==="tank"){let u=this.pz(n.x,n.y,n.z0,i),d=this.pz(n.x,n.y,n.z1,i),f=Math.min(.45,n.z0/(mr-n.z0)),p=n.r*(1+f);t.fillStyle=Q(y.ink,.35),t.beginPath(),t.arc(u[0]+o,u[1]+o,p,0,It),t.fill(),t.strokeStyle=B(y.ink,y.slate,.5),t.lineWidth=1.5,t.beginPath();for(let[m,g]of[[-.7,-.7],[.7,-.7],[-.7,.7],[.7,.7]])t.moveTo(u[0]+m*p,u[1]+g*p),t.lineTo(u[0]+(d[0]-u[0])*.5+m*p,u[1]+(d[1]-u[1])*.5+g*p);t.stroke();let v=[u[0]+(d[0]-u[0])*.45,u[1]+(d[1]-u[1])*.45];t.strokeStyle=B(y.amber,y.ink,.62),t.lineWidth=p*2,t.lineCap="round",t.beginPath(),t.moveTo(v[0],v[1]),t.lineTo(d[0],d[1]),t.stroke(),t.lineCap="butt",t.fillStyle=B(y.amber,y.ink,.45),t.beginPath(),t.arc(d[0],d[1],p,0,It),t.fill(),t.strokeStyle=Q(y.ink,.35),t.lineWidth=1,t.beginPath(),t.arc(d[0],d[1],p*.6,0,It),t.stroke(),t.fillStyle=Q(y.mist,.16),t.beginPath(),t.arc(d[0]-p*.3,d[1]-p*.3,p*.4,0,It),t.fill();continue}let a=this.pz(n.x,n.y,n.z0,i),c=this.pz(n.x+n.w,n.y+n.h,n.z0,i);t.fillStyle=Q(y.ink,.35),t.beginPath(),t.moveTo(a[0],a[1]),t.lineTo(c[0],a[1]),t.lineTo(c[0]+o,a[1]+o),t.lineTo(c[0]+o,c[1]+o),t.lineTo(a[0]+o,c[1]+o),t.lineTo(a[0],c[1]),t.closePath(),t.fill(),this.drawPrism(t,e,{...n,windows:!1,parapet:!1,well:n.roof,rim:n.rim||Q(y.mist,.3)},i,!1);let l=this.pz(n.x,n.y,n.z1,i),h=this.pz(n.x+n.w,n.y+n.h,n.z1,i);if(n.type==="ac")t.strokeStyle=Q(y.ink,.5),t.lineWidth=1,t.beginPath(),t.arc((l[0]+h[0])/2,(l[1]+h[1])/2,Math.min(h[0]-l[0],h[1]-l[1])*.34,0,It),t.stroke();else if(n.type==="box")t.fillStyle=Q(y.ink,.3),t.fillRect(l[0]+3,l[1]+3,(h[0]-l[0])*.35,h[1]-l[1]-6);else if(n.type==="vent"){t.fillStyle=Q(y.ink,.35);for(let u=1;u<4;u++)t.fillRect(l[0]+(h[0]-l[0])*u/4-.5,l[1]+1,1,h[1]-l[1]-2)}}}drawRoofDetail(t,e,i){let n=e.parts[e.parts.length-1],s=this.pz(n.x,n.y,n.z1,i),o=this.pz(n.x+n.w,n.y+n.h,n.z1,i),a=s[0],c=s[1],l=o[0]-s[0],h=o[1]-s[1],u=e.detail;switch(e.kind){case"container":{t.strokeStyle=Q(y.ink,.3),t.lineWidth=1,t.beginPath();for(let d=a+4;d<a+l-2;d+=4)t.moveTo(d,c+1.5),t.lineTo(d,c+h-1.5);t.stroke(),t.fillStyle=Q(y.mist,.12),t.fillRect(a+1,c+1,l-2,2),t.fillStyle=Q(y.ink,.45);for(let[d,f]of[[a,c],[a+l-3,c],[a,c+h-3],[a+l-3,c+h-3]])t.fillRect(d,f,3,3);break}case"tower":{if(e.helipad){let f=a+l/2,p=c+h/2,v=Math.min(l,h)*.32;t.fillStyle=B(y.slate,y.ink,.35),t.beginPath(),t.arc(f,p,v,0,It),t.fill(),t.strokeStyle=Q(y.amber,.85),t.lineWidth=2,t.setLineDash([5,4]),t.stroke(),t.setLineDash([]),t.strokeStyle=Q(y.mist,.75),t.lineWidth=2.5,t.beginPath();let m=v*.38;t.moveTo(f-m,p-m),t.lineTo(f-m,p+m),t.moveTo(f+m,p-m),t.lineTo(f+m,p+m),t.moveTo(f-m,p),t.lineTo(f+m,p),t.stroke()}let d=Math.sin(this.time*2.4+u)>.55;t.fillStyle=d?y.coral:Q(y.coral,.25),t.beginPath(),t.arc(a+5,c+5,2.2,0,It),t.arc(a+l-5,c+h-5,2.2,0,It),t.fill();break}case"hall":{t.fillStyle=Q(y.teal,.18);for(let d=a+12;d<a+l-18;d+=24)t.fillRect(d,c+10,12,h-20);t.strokeStyle=Q(y.ink,.3),t.lineWidth=1;for(let d=a+12;d<a+l-18;d+=24)t.strokeRect(d+.5,c+10.5,11,h-21);break}case"garage":{t.fillStyle=Q(y.ink,.2);for(let f=c+8;f<c+h-6;f+=9)t.fillRect(a+6,f,l-12,3);let d=Math.min(150,l-16);t.fillStyle=Q(y.ink,.55),t.fillRect(a+l/2-d/2+4,c+h/2-15,d,34),t.fillStyle=y.ink,t.fillRect(a+l/2-d/2,c+h/2-19,d,34),t.strokeStyle=y.amber,t.lineWidth=2,t.strokeRect(a+l/2-d/2+3,c+h/2-16,d-6,28),t.fillStyle=y.amber,t.font='800 20px "QR Display", sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText("JUNO'S GARAGE",a+l/2,c+h/2-1);break}case"warehouse":{t.strokeStyle=Q(y.ink,.2),t.lineWidth=1.5,t.beginPath();for(let d=a+8;d<a+l;d+=8)t.moveTo(d,c+3),t.lineTo(d,c+h-3);t.stroke(),t.fillStyle=Q(y.teal,.14),t.fillRect(a+6,c+h*.22,l-12,h*.1);break}case"house":{let d=l>h;if(t.fillStyle=Q(y.ink,.18),d?t.fillRect(a,c+h/2,l,h/2):t.fillRect(a+l/2,c,l/2,h),t.strokeStyle=Q(y.ink,.12),t.lineWidth=1,t.beginPath(),d)for(let f=c+4;f<c+h;f+=4)t.moveTo(a+2,f),t.lineTo(a+l-2,f);else for(let f=a+4;f<a+l;f+=4)t.moveTo(f,c+2),t.lineTo(f,c+h-2);if(t.stroke(),t.strokeStyle=Q(y.mist,.25),t.lineWidth=2,t.beginPath(),d?(t.moveTo(a+h/2,c+h/2),t.lineTo(a+l-h/2,c+h/2)):(t.moveTo(a+l/2,c+l/2),t.lineTo(a+l/2,c+h-l/2)),t.stroke(),e.chimney){let f=a+l*.72,p=c+h*.25;t.fillStyle=Q(y.ink,.35),t.fillRect(f+3,p+3,7,7),t.fillStyle=B(y.coral,y.ink,.5),t.fillRect(f,p,7,7),t.fillStyle=y.ink,t.fillRect(f+2,p+2,3,3)}break}case"booth":t.fillStyle=Q(y.amber,.6),t.fillRect(a+3,c+3,l-6,3);break;default:break}if(e.roofMarks&&e.roofMarks.length)for(let d of e.roofMarks){let f=this.pz(d.x,d.y,d.z,i),p=this.pz(d.x+d.w,d.y+d.h,d.z,i),v=p[0]-f[0],m=p[1]-f[1];d.kind==="sky"?(t.fillStyle=Q(y.ink,.35),t.fillRect(f[0]+2,f[1]+2,v,m),t.fillStyle=B(y.teal,y.ink,.55),t.fillRect(f[0],f[1],v,m),t.fillStyle=Q(y.mist,.18),t.fillRect(f[0]+1,f[1]+1,v*.4,m-2),t.strokeStyle=B(y.slate,y.mist,.35),t.lineWidth=1,t.strokeRect(f[0]+.5,f[1]+.5,v-1,m-1),t.beginPath(),t.moveTo(f[0]+v/2,f[1]),t.lineTo(f[0]+v/2,f[1]+m),t.stroke()):d.kind==="patch"?(t.fillStyle=Q(y.ink,.12),t.fillRect(f[0],f[1],v,m),t.strokeStyle=Q(y.ink,.18),t.lineWidth=1,t.strokeRect(f[0]+.5,f[1]+.5,v-1,m-1)):(t.fillStyle=Q(y.ink,.3),t.fillRect(f[0]+1.5,f[1]+1.5,v,m),t.fillStyle=B(y.slate,y.mist,.3),t.fillRect(f[0],f[1],v,m),t.fillStyle=Q(y.ink,.35),t.fillRect(f[0]+2,f[1]+2,v-4,m-4))}e.props.length&&this.drawProps(t,e,i)}drawCranes(t,e,i){for(let n of this.world.cranes){let o=150/(mr-150),a=n.x-n.w/2,c=n.x+n.w/2,l=n.y-n.span/2,h=n.y+n.span/2;if(a>e.x1+200||c<e.x0-200||l>e.y1+200||h<e.y0-200)continue;let u=(S,x)=>[S+(S-i.x)*o,x+(x-i.y)*o],d=[[a,l],[a,h],[c,l],[c,h]];t.strokeStyle=B(y.amber,y.ink,.25),t.lineWidth=6,t.beginPath();for(let[S,x]of d){let[A,L]=u(S,x);t.moveTo(S,x),t.lineTo(A,L)}t.stroke();let f=u(a,l),p=u(a,h),v=u(c,l),m=u(c,h);t.strokeStyle=y.amber,t.lineWidth=9,t.beginPath(),t.moveTo(f[0],f[1]),t.lineTo(v[0],v[1]),t.moveTo(p[0],p[1]),t.lineTo(m[0],m[1]),t.stroke();let g=(Math.sin(this.time*.25+n.phase)+1)/2,_=ne(f[0],v[0],g),M=ne(f[1],v[1],g),b=ne(p[0],m[0],g),w=ne(p[1],m[1],g);t.strokeStyle=B(y.amber,y.ink,.1),t.lineWidth=12,t.beginPath(),t.moveTo(_,M),t.lineTo(b,w),t.stroke(),t.fillStyle=y.ink,t.fillRect((_+b)/2-10,(M+w)/2-8,20,16)}}drawParticles(t,e){for(let i of e.fx.parts){let n=i.t/i.life;t.globalAlpha=wt(1-n,0,1)*(i.alpha||1),t.fillStyle=i.color,i.kind==="smoke"?(t.beginPath(),t.arc(i.x,i.y,i.size*(.6+n*1.6),0,It),t.fill()):i.kind==="spark"?(t.strokeStyle=i.color,t.lineWidth=2,t.beginPath(),t.moveTo(i.x,i.y),t.lineTo(i.x-i.vx*.03,i.y-i.vy*.03),t.stroke()):i.kind==="ring"?(t.strokeStyle=i.color,t.lineWidth=3*(1-n),t.beginPath(),t.arc(i.x,i.y,i.size*(.3+n),0,It),t.stroke()):(t.save(),t.translate(i.x,i.y),t.rotate(i.rot||0),t.fillRect(-i.size/2,-i.size/4,i.size,i.size/2),t.restore())}t.globalAlpha=1}drawFloaters(t,e){t.textAlign="center",t.textBaseline="middle";let i=e.camera.zoom;for(let n of e.fx.floaters){let s=n.t/n.life,o=s<.15?.6+s/.15*.4:1;t.globalAlpha=wt((1-s)*2,0,1);let a=(n.size||18)/Math.max(.7,i)*o;t.font=`800 ${a*1.2}px "QR Display", sans-serif`,t.lineWidth=a*.22,t.strokeStyle=y.ink,t.lineJoin="round";let c=n.y-s*40;t.strokeText(n.text,n.x,c),t.fillStyle=n.color,t.fillText(n.text,n.x,c)}t.globalAlpha=1}drawVignette(t,e){let i=this.w,n=this.h;if(!this.vig||this.vig.w!==i||this.vig.h!==n){let o=t.createRadialGradient(i/2,n/2,Math.min(i,n)*.35,i/2,n/2,Math.max(i,n)*.75);o.addColorStop(0,"rgba(15,18,32,0)"),o.addColorStop(1,"rgba(15,18,32,0.55)"),this.vig={w:i,h:n,g:o}}t.fillStyle=this.vig.g,t.fillRect(0,0,i,n);let s=e.fx.flash;if(s.a>.01&&(t.fillStyle=Q(s.color,s.a),t.fillRect(0,0,i,n)),e.heat.stars>0&&e.state==="playing"){let o=.08+.06*Math.sin(this.time*6),a=t.createLinearGradient(0,0,0,n);a.addColorStop(0,Q(y.coral,o)),a.addColorStop(.12,Q(y.coral,0)),a.addColorStop(.88,Q(y.coral,0)),a.addColorStop(1,Q(y.coral,o)),t.fillStyle=a,t.fillRect(0,0,i,n)}}drawOffscreenArrow(t,e,i){let n=e.target;if(!n||e.state!=="playing")return;let s=e.camera,o=(n.x-s.x)*s.zoom+this.w/2,a=(n.y-s.y)*s.zoom+this.h/2;i&&([o,a]=i(n.x,n.y));let c=56,l=Math.min(this.h*.3,120),h=Math.max(96,this.h*.2);if(o>c&&o<this.w-c&&a>l&&a<this.h-h)return;let u=this.w/2,d=(l+this.h-h)/2,f=Math.atan2(a-d,o-u),p=this.w/2-c,v=(this.h-h-l)/2,m=Math.min(p/Math.abs(Math.cos(f)||1e-6),v/Math.abs(Math.sin(f)||1e-6)),g=u+Math.cos(f)*m,_=d+Math.sin(f)*m,M=n.color||y.teal;t.save(),t.translate(g,_),t.save(),t.translate(3,4),this.tagPath(t,40),t.fillStyle=Q(y.ink,.5),t.fill(),t.restore(),this.tagPath(t,40),t.fillStyle=B(y.ink,y.slate,.55),t.fill(),t.strokeStyle=M,t.lineWidth=2,t.stroke(),t.rotate(f),t.fillStyle=M,t.beginPath(),t.moveTo(11,0),t.lineTo(-3,-9),t.lineTo(-3,-4),t.lineTo(-9,-4),t.lineTo(-9,4),t.lineTo(-3,4),t.lineTo(-3,9),t.closePath(),t.fill(),t.restore();let b=Math.hypot(n.x-e.player.pos().x,n.y-e.player.pos().y),w=b>=1e3?`${(b/1e3).toFixed(1)} KM`:`${Math.round(b/10)*10} M`;t.font='800 15px "QR Display", sans-serif',t.textAlign="center",t.textBaseline="middle";let S=g-Math.cos(f)*44,x=_-Math.sin(f)*36,A=t.measureText(w).width+14;t.fillStyle=Q(y.ink,.82),Ie(t,S-A/2,x-10,A,20,4),t.fill(),t.fillStyle=y.mist,t.fillText(w,S,x+1)}drawMinimap(t,e,i){let n=this.minimap,s=n.scale,o=i.player.pos(),a=900,c=e/a;t.setTransform(1,0,0,1,0,0),t.clearRect(0,0,t.canvas.width,t.canvas.height);let l=t.canvas.width/e;t.setTransform(l,0,0,l,0,0),t.save(),Ie(t,0,0,e,e,12),t.clip(),t.fillStyle=Qt.grass,t.fillRect(0,0,e,e);let h=!i.save||i.save.data.settings.map!=="north",u=h?-Math.PI/2-i.player.heading():0,d=Math.cos(u),f=Math.sin(u);t.imageSmoothingEnabled=!0,t.save(),t.translate(e/2,e/2),t.rotate(u);let p=h?a*.75:a/2;t.drawImage(n.canvas,(o.x-p)*s,(o.y-p)*s,p*2*s,p*2*s,-p*c,-p*c,p*2*c,p*2*c),t.restore();let v=(g,_)=>{let M=(g-o.x)*c,b=(_-o.y)*c;return[M*d-b*f+e/2,M*f+b*d+e/2]};for(let g of i.offers||[]){let[_,M]=v(g.x,g.y);_<6||M<6||_>e-6||M>e-6||(t.fillStyle=g.color,t.strokeStyle=y.ink,t.lineWidth=2,t.beginPath(),t.arc(_,M,4.5,0,It),t.fill(),t.stroke())}if(i.route&&i.route.length>1){t.strokeStyle=y.teal,t.lineWidth=3,t.lineJoin="round",t.beginPath();let[g,_]=v(i.route[0].x,i.route[0].y);t.moveTo(g,_);for(let M=1;M<i.route.length;M++){let[b,w]=v(i.route[M].x,i.route[M].y);t.lineTo(b,w)}t.stroke()}for(let g of i.traffic.cars){if(!g.isPolice||g.wrecked)continue;let[_,M]=v(g.x,g.y);if(_<-4||M<-4||_>e+4||M>e+4)continue;let b=Math.floor(g.sirenPhase*6)%2===0;t.fillStyle=b?y.coral:y.mist,t.beginPath(),t.arc(_,M,3.5,0,It),t.fill()}{let g=this.world.garage,[_,M]=v(g.x,g.y);_=wt(_,8,e-8),M=wt(M,8,e-8),t.fillStyle=y.ink,Ie(t,_-7,M-7,14,14,3),t.fill(),t.strokeStyle=y.amber,t.lineWidth=1.5,t.stroke(),t.strokeStyle=y.amber,t.beginPath(),t.moveTo(_-3,M+3),t.lineTo(_+2,M-2),t.stroke()}if(i.target){let[g,_]=v(i.target.x,i.target.y),M=g>8&&_>8&&g<e-8&&_<e-8;g=wt(g,8,e-8),_=wt(_,8,e-8),t.fillStyle=i.target.color||y.teal,t.strokeStyle=y.ink,t.lineWidth=2,t.beginPath(),t.arc(g,_,M?6:5,0,It),t.fill(),t.stroke()}let m=h?-Math.PI/2:i.player.heading();if(t.save(),t.translate(e/2,e/2),t.rotate(m),t.fillStyle=y.amber,t.strokeStyle=y.ink,t.lineWidth=2,t.beginPath(),t.moveTo(8,0),t.lineTo(-6,-6),t.lineTo(-3,0),t.lineTo(-6,6),t.closePath(),t.fill(),t.stroke(),t.restore(),h){let g=e/2+-f*-1*(e/2-11)*1,_=e/2+d*-1*(e/2-11);t.fillStyle=y.ink,t.beginPath(),t.arc(g,_,8,0,It),t.fill(),t.fillStyle=y.mist,t.font='800 11px "QR Display", sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText("N",g,_+.5)}t.restore(),t.strokeStyle=Q(y.mist,.18),t.lineWidth=1.5,Ie(t,.75,.75,e-1.5,e-1.5,12),t.stroke()}};var Ia="188";var qu=0,Fc=1,Xu=2;var Qr=1,$u=2,ir=3,Xn=0,Ke=1,fi=2,cs=0,nr=1,ji=2,Oc=3,Bc=4,Yu=5;var hs=100,Ju=101,ju=102,Zu=103,Ku=104,Qu=200,td=201,ed=202,id=203,zc=204,Gc=205,nd=206,sd=207,rd=208,od=209,ad=210,ld=211,cd=212,hd=213,ud=214,ta=0,ea=1,ia=2,Vs=3,na=4,sa=5,Hs=6,ra=7,ka=0,dd=1,fd=2,zi=0,Vc=1,Hc=2,Wc=3,qc=4,Xc=5,$c=6,Yc=7;var Jc=300,In=301,$n=302,to=303,eo=304,Ws=1e3,an=1001,oa=1002,De=1003,La=1004;var jc=1005;var Ze=1006,pd=1007;var Zi=1008;var yi=1009,Zc=1010,Kc=1011,sr=1012,Da=1013,Ki=1014,Ei=1015,Qi=1016,Na=1017,Ua=1018,us=1020,Qc=35902,th=35899,eh=1021,ih=1022,tn=1023,cn=1026,pn=1027,Fa=1028,Oa=1029,Yn=1030,Ba=1031;var za=1033,io=33776,no=33777,so=33778,ro=33779,Ga=35840,Va=35841,Ha=35842,Wa=35843,qa=36196,Xa=37492,$a=37496,Ya=37488,Ja=37489,oo=37490,ja=37491,Za=37808,Ka=37809,Qa=37810,tl=37811,el=37812,il=37813,nl=37814,sl=37815,rl=37816,ol=37817,al=37818,ll=37819,cl=37820,hl=37821,ul=36492,dl=36494,fl=36495,pl=36283,ml=36284,ao=36285,gl=36286;var Tr=2300,aa=2301,Ko=2302,Rc=2303,Cc=2400,Pc=2401,Ic=2402;var md=3200;var yl=0,gd=1,kn="",Xe="srgb",Ar="srgb-linear",Er="linear",me="srgb";var Qo=7680;var yd=519,xd=512,vd=513,_d=514,nh=515,bd=516,Md=517,sh=518,rh=519,oh=35044,lo=35048;var ah="300 es",Fi=2e3,qs=2001;function Jf(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}var jf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array!="undefined"&&(jf.Float16Array=Float16Array);function Zf(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function Rr(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Sd(){let r=Rr("canvas");return r.style.display="block",r}var hu={},Xs=null;function Cr(...r){let t="THREE."+r.shift();Xs&&Xs("log",t,...r)}function wd(r){let t=r[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=r[1];e&&e.isStackTrace?r[0]+=" "+e.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function qt(...r){r=wd(r);let t="THREE."+r.shift();if(Xs)Xs("warn",t,...r);else{let e=r[0];e&&e.isStackTrace}}function Bt(...r){r=wd(r);let t="THREE."+r.shift();if(Xs)Xs("error",t,...r);else{let e=r[0];e&&e.isStackTrace}}function ln(...r){let t=r.join(" ");t in hu||(hu[t]=!0,qt(...r))}function Td(r,t,e){return new Promise(function(i,n){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:n();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}var Ad={[ta]:ta,[ia]:Hs,[na]:na,[Vs]:sa,[ea]:ea,[Hs]:ia,[ra]:ra,[sa]:Vs},hn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let s=n.indexOf(e);s!==-1&&n.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let s=0,o=n.length;s<o;s++)n[s].call(this,t);t.target=null}}},ii=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var nc=Math.PI/180,la=180/Math.PI;function ds(){let r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ii[r&255]+ii[r>>8&255]+ii[r>>16&255]+ii[r>>24&255]+"-"+ii[t&255]+ii[t>>8&255]+"-"+ii[t>>16&15|64]+ii[t>>24&255]+"-"+ii[e&63|128]+ii[e>>8&255]+"-"+ii[e>>16&255]+ii[e>>24&255]+ii[i&255]+ii[i>>8&255]+ii[i>>16&255]+ii[i>>24&255]).toLowerCase()}function ae(r,t,e){return Math.max(t,Math.min(e,r))}function Kf(r,t){return(r%t+t)%t}function sc(r,t,e){return(1-e)*r+e*t}function xl(r){return Math.pow(2,Math.floor(Math.log2(r)))}function vl(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ed(r,t){if(t.constructor===Float32Array||typeof Float16Array!="undefined"&&t.constructor===Float16Array)return r;let e=vl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/e,-1)}function Rd(r,t){if(t.constructor===Float32Array||typeof Float16Array!="undefined"&&t.constructor===Float16Array)return r;let e=vl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*e)}var dh=class dh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ae(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*i-o*n+t.x,this.y=s*n+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};dh.prototype.isVector2=!0;var zt=dh,un=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,s,o,a){let c=i[n+0],l=i[n+1],h=i[n+2],u=i[n+3],d=s[o+0],f=s[o+1],p=s[o+2],v=s[o+3];if(u!==v||c!==d||l!==f||h!==p){let m=c*d+l*f+h*p+u*v;m<0&&(d=-d,f=-f,p=-p,v=-v,m=-m);let g=1-a;if(m<.9995){let _=Math.acos(m),M=Math.sin(_);g=Math.sin(g*_)/M,a=Math.sin(a*_)/M,c=c*g+d*a,l=l*g+f*a,h=h*g+p*a,u=u*g+v*a}else{c=c*g+d*a,l=l*g+f*a,h=h*g+p*a,u=u*g+v*a;let _=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=_,l*=_,h*=_,u*=_}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,s,o){let a=i[n],c=i[n+1],l=i[n+2],h=i[n+3],u=s[o],d=s[o+1],f=s[o+2],p=s[o+3];return t[e]=a*p+h*u+c*f-l*d,t[e+1]=c*p+h*d+l*u-a*f,t[e+2]=l*p+h*f+a*d-c*u,t[e+3]=h*p-a*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,s=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(n/2),u=a(s/2),d=c(i/2),f=c(n/2),p=c(s/2);switch(o){case"XYZ":this._x=d*h*u+l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u+d*f*p;break;case"YZX":this._x=d*h*u+l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u-d*f*p;break;case"XZY":this._x=d*h*u-l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u+d*f*p;break;default:qt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],s=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=i+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(s-l)*f,this._z=(o-n)*f}else if(i>a&&i>u){let f=2*Math.sqrt(1+i-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(n+o)/f,this._z=(s+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-i-u);this._w=(s-l)/f,this._x=(n+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-i-a);this._w=(o-n)/f,this._x=(s+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ae(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,s=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+o*a+n*l-s*c,this._y=n*h+o*c+s*a-i*l,this._z=s*h+o*l+i*c-n*a,this._w=o*h-i*a-n*c-s*l,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,s=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,n=-n,s=-s,o=-o,a=-a);let c=1-e;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+i*e,this._y=this._y*c+n*e,this._z=this._z*c+s*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+i*e,this._y=this._y*c+n*e,this._z=this._z*c+s*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},fh=class fh{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(uu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(uu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*n,this.y=s[1]*e+s[4]*i+s[7]*n,this.z=s[2]*e+s[5]*i+s[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,s=t.elements,o=1/(s[3]*e+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*n+s[12])*o,this.y=(s[1]*e+s[5]*i+s[9]*n+s[13])*o,this.z=(s[2]*e+s[6]*i+s[10]*n+s[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,s=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*n-a*i),h=2*(a*e-s*n),u=2*(s*i-o*e);return this.x=e+c*l+o*u-a*h,this.y=i+c*h+a*l-s*u,this.z=n+c*u+s*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*n,this.y=s[1]*e+s[5]*i+s[9]*n,this.z=s[2]*e+s[6]*i+s[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,s=t.z,o=e.x,a=e.y,c=e.z;return this.x=n*c-s*a,this.y=s*o-i*c,this.z=i*a-n*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return rc.copy(this).projectOnVector(t),this.sub(rc)}reflect(t){return this.sub(rc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ae(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};fh.prototype.isVector3=!0;var H=fh,rc=new H,uu=new un,ph=class ph{constructor(t,e,i,n,s,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,o,a,c,l)}set(t,e,i,n,s,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=n,h[2]=a,h[3]=e,h[4]=s,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,s=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],d=i[2],f=i[5],p=i[8],v=n[0],m=n[3],g=n[6],_=n[1],M=n[4],b=n[7],w=n[2],S=n[5],x=n[8];return s[0]=o*v+a*_+c*w,s[3]=o*m+a*M+c*S,s[6]=o*g+a*b+c*x,s[1]=l*v+h*_+u*w,s[4]=l*m+h*M+u*S,s[7]=l*g+h*b+u*x,s[2]=d*v+f*_+p*w,s[5]=d*m+f*M+p*S,s[8]=d*g+f*b+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-i*s*h+i*a*c+n*s*l-n*o*c}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,d=a*c-h*s,f=l*s-o*c,p=e*u+i*d+n*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return t[0]=u*v,t[1]=(n*l-h*i)*v,t[2]=(a*i-n*o)*v,t[3]=d*v,t[4]=(h*e-n*c)*v,t[5]=(n*s-a*e)*v,t[6]=f*v,t[7]=(i*c-l*e)*v,t[8]=(o*e-i*s)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-n*l,n*c,-n*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return ln("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(oc.makeScale(t,e)),this}rotate(t){return ln("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(oc.makeRotation(-t)),this}translate(t,e){return ln("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(oc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};ph.prototype.isMatrix3=!0;var Yt=ph,oc=new Yt,du=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fu=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Qf(){let r={enabled:!0,workingColorSpace:Ar,spaces:{},convert:function(n,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===me&&(n.r=En(n.r),n.g=En(n.g),n.b=En(n.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(n.applyMatrix3(this.spaces[s].toXYZ),n.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===me&&(n.r=Gs(n.r),n.g=Gs(n.g),n.b=Gs(n.b))),n},workingToColorSpace:function(n,s){return this.convert(n,this.workingColorSpace,s)},colorSpaceToWorking:function(n,s){return this.convert(n,s,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===kn?Er:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,s=this.workingColorSpace){return n.fromArray(this.spaces[s].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,s,o){return n.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return r.define({[Ar]:{primaries:t,whitePoint:i,transfer:Er,toXYZ:du,fromXYZ:fu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Xe},outputColorSpaceConfig:{drawingBufferColorSpace:Xe}},[Xe]:{primaries:t,whitePoint:i,transfer:me,toXYZ:du,fromXYZ:fu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Xe}}}),r}var oe=Qf();function En(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Gs(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var Ss,ca=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Ss===void 0&&(Ss=Rr("canvas")),Ss.width=t.width,Ss.height=t.height;let n=Ss.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=Ss}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=Rr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),s=n.data;for(let o=0;o<s.length;o++)s[o]=En(s[o]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(En(e[i]/255)*255):e[i]=En(e[i]);return{data:e,width:t.width,height:t.height}}else return qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},tp=0,$s=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:tp++}),this.uuid=ds(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement!="undefined"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame!="undefined"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let o=0,a=n.length;o<a;o++)n[o].isDataTexture?s.push(ac(n[o].image)):s.push(ac(n[o]))}else s=ac(n);i.url=s}return e||(t.images[this.uuid]=i),i}};function ac(r){return typeof HTMLImageElement!="undefined"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&r instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&r instanceof ImageBitmap?ca.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(qt("Texture: Unable to serialize Texture."),{})}var ep=0,lc=new H,ui=class r extends hn{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,i=an,n=an,s=Ze,o=Zi,a=tn,c=yi,l=r.DEFAULT_ANISOTROPY,h=kn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ep++}),this.uuid=ds(),this.name="",this.source=new $s(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new zt(0,0),this.repeat=new zt(1,1),this.center=new zt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(lc).x}get height(){return this.source.getSize(lc).y}get depth(){return this.source.getSize(lc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){qt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){qt(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Jc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ws:t.x=t.x-Math.floor(t.x);break;case an:t.x=t.x<0?0:1;break;case oa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ws:t.y=t.y-Math.floor(t.y);break;case an:t.y=t.y<0?0:1;break;case oa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ui.DEFAULT_IMAGE=null;ui.DEFAULT_MAPPING=Jc;ui.DEFAULT_ANISOTROPY=1;var mh=class mh{constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*n+o[12]*s,this.y=o[1]*e+o[5]*i+o[9]*n+o[13]*s,this.z=o[2]*e+o[6]*i+o[10]*n+o[14]*s,this.w=o[3]*e+o[7]*i+o[11]*n+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ae(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,n,s,c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],p=c[9],v=c[2],m=c[6],g=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(p+m)<.1&&Math.abs(l+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(l+1)/2,b=(f+1)/2,w=(g+1)/2,S=(h+d)/4,x=(u+v)/4,A=(p+m)/4;return M>b&&M>w?M<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(M),n=S/i,s=x/i):b>w?b<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(b),i=S/n,s=A/n):w<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(w),i=x/s,n=A/s),this.set(i,n,s,e),this}let _=Math.sqrt((m-p)*(m-p)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(m-p)/_,this.y=(u-v)/_,this.z=(d-h)/_,this.w=Math.acos((l+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this.w=ae(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this.w=ae(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};mh.prototype.isVector4=!0;var Te=mh,ha=class extends hn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ze,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Te(0,0,t,e),this.scissorTest=!1,this.viewport=new Te(0,0,t,e),this.textures=[];let n=i.count;for(let s=0;s<n;s++)this.textures[s]=new ui({width:t,height:e,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ze,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,o=this.textures.length;s<o;s++){let a=this.textures[s],c=a.images?a.images[0]:a.image;c.width=t,c.height=e,c.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=c.depth>1)}let n=this._depthTexture;this.textures.length===0&&n!==null&&n.renderTarget===this&&(n.image.width=t,n.image.height=e,n.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new $s(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ti=class extends ha{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Pr=class extends ui{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=De,this.minFilter=De,this.wrapR=an,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ua=class extends ui{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=De,this.minFilter=De,this.wrapR=an,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Pa=class Pa{constructor(t,e,i,n,s,o,a,c,l,h,u,d,f,p,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,o,a,c,l,h,u,d,f,p,v,m)}set(t,e,i,n,s,o,a,c,l,h,u,d,f,p,v,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=n,g[1]=s,g[5]=o,g[9]=a,g[13]=c,g[2]=l,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Pa().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,n=1/ws.setFromMatrixColumn(t,0).length(),s=1/ws.setFromMatrixColumn(t,1).length(),o=1/ws.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,s=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(n),l=Math.sin(n),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let d=o*h,f=o*u,p=a*h,v=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+p*l,e[5]=d-v*l,e[9]=-a*c,e[2]=v-d*l,e[6]=p+f*l,e[10]=o*c}else if(t.order==="YXZ"){let d=c*h,f=c*u,p=l*h,v=l*u;e[0]=d+v*a,e[4]=p*a-f,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-p,e[6]=v+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*h,f=c*u,p=l*h,v=l*u;e[0]=d-v*a,e[4]=-o*u,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*h,e[9]=v-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*h,f=o*u,p=a*h,v=a*u;e[0]=c*h,e[4]=p*l-f,e[8]=d*l+v,e[1]=c*u,e[5]=v*l+d,e[9]=f*l-p,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,f=o*l,p=a*c,v=a*l;e[0]=c*h,e[4]=v-d*u,e[8]=p*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*u+p,e[10]=d-v*u}else if(t.order==="XZY"){let d=o*c,f=o*l,p=a*c,v=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+v,e[5]=o*h,e[9]=f*u-p,e[2]=p*u-f,e[6]=a*h,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ip,t,np)}lookAt(t,e,i){let n=this.elements;return Mi.subVectors(t,e),Mi.lengthSq()===0&&(Mi.z=1),Mi.normalize(),On.crossVectors(i,Mi),On.lengthSq()===0&&(Math.abs(i.z)===1?Mi.x+=1e-4:Mi.z+=1e-4,Mi.normalize(),On.crossVectors(i,Mi)),On.normalize(),bo.crossVectors(Mi,On),n[0]=On.x,n[4]=bo.x,n[8]=Mi.x,n[1]=On.y,n[5]=bo.y,n[9]=Mi.y,n[2]=On.z,n[6]=bo.z,n[10]=Mi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,s=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],d=i[9],f=i[13],p=i[2],v=i[6],m=i[10],g=i[14],_=i[3],M=i[7],b=i[11],w=i[15],S=n[0],x=n[4],A=n[8],L=n[12],C=n[1],k=n[5],N=n[9],I=n[13],U=n[2],R=n[6],z=n[10],O=n[14],j=n[3],V=n[7],W=n[11],K=n[15];return s[0]=o*S+a*C+c*U+l*j,s[4]=o*x+a*k+c*R+l*V,s[8]=o*A+a*N+c*z+l*W,s[12]=o*L+a*I+c*O+l*K,s[1]=h*S+u*C+d*U+f*j,s[5]=h*x+u*k+d*R+f*V,s[9]=h*A+u*N+d*z+f*W,s[13]=h*L+u*I+d*O+f*K,s[2]=p*S+v*C+m*U+g*j,s[6]=p*x+v*k+m*R+g*V,s[10]=p*A+v*N+m*z+g*W,s[14]=p*L+v*I+m*O+g*K,s[3]=_*S+M*C+b*U+w*j,s[7]=_*x+M*k+b*R+w*V,s[11]=_*A+M*N+b*z+w*W,s[15]=_*L+M*I+b*O+w*K,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],s=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],p=t[3],v=t[7],m=t[11],g=t[15],_=c*f-l*d,M=a*f-l*u,b=a*d-c*u,w=o*f-l*h,S=o*d-c*h,x=o*u-a*h;return e*(v*_-m*M+g*b)-i*(p*_-m*w+g*S)+n*(p*M-v*w+g*x)-s*(p*b-v*S+m*x)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],n=t[8],s=t[1],o=t[5],a=t[9],c=t[2],l=t[6],h=t[10];return e*(o*h-a*l)-i*(s*h-a*c)+n*(s*l-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],p=t[12],v=t[13],m=t[14],g=t[15],_=e*a-i*o,M=e*c-n*o,b=e*l-s*o,w=i*c-n*a,S=i*l-s*a,x=n*l-s*c,A=h*v-u*p,L=h*m-d*p,C=h*g-f*p,k=u*m-d*v,N=u*g-f*v,I=d*g-f*m,U=_*I-M*N+b*k+w*C-S*L+x*A;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/U;return t[0]=(a*I-c*N+l*k)*R,t[1]=(n*N-i*I-s*k)*R,t[2]=(v*x-m*S+g*w)*R,t[3]=(d*S-u*x-f*w)*R,t[4]=(c*C-o*I-l*L)*R,t[5]=(e*I-n*C+s*L)*R,t[6]=(m*b-p*x-g*M)*R,t[7]=(h*x-d*b+f*M)*R,t[8]=(o*N-a*C+l*A)*R,t[9]=(i*C-e*N-s*A)*R,t[10]=(p*S-v*b+g*_)*R,t[11]=(u*b-h*S-f*_)*R,t[12]=(a*L-o*k-c*A)*R,t[13]=(e*k-i*L+n*A)*R,t[14]=(v*M-p*w-m*_)*R,t[15]=(h*w-u*M+d*_)*R,this}scale(t){let e=this.elements,i=t.x,n=t.y,s=t.z;return e[0]*=i,e[4]*=n,e[8]*=s,e[1]*=i,e[5]*=n,e[9]*=s,e[2]*=i,e[6]*=n,e[10]*=s,e[3]*=i,e[7]*=n,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),s=1-i,o=t.x,a=t.y,c=t.z,l=s*o,h=s*a;return this.set(l*o+i,l*a-n*c,l*c+n*a,0,l*a+n*c,h*a+i,h*c-n*o,0,l*c-n*a,h*c+n*o,s*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,s,o){return this.set(1,i,s,0,t,1,o,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,s=e._x,o=e._y,a=e._z,c=e._w,l=s+s,h=o+o,u=a+a,d=s*l,f=s*h,p=s*u,v=o*h,m=o*u,g=a*u,_=c*l,M=c*h,b=c*u,w=i.x,S=i.y,x=i.z;return n[0]=(1-(v+g))*w,n[1]=(f+b)*w,n[2]=(p-M)*w,n[3]=0,n[4]=(f-b)*S,n[5]=(1-(d+g))*S,n[6]=(m+_)*S,n[7]=0,n[8]=(p+M)*x,n[9]=(m-_)*x,n[10]=(1-(d+v))*x,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),e.identity(),this;let o=ws.set(n[0],n[1],n[2]).length(),a=ws.set(n[4],n[5],n[6]).length(),c=ws.set(n[8],n[9],n[10]).length();s<0&&(o=-o),Xi.copy(this);let l=1/o,h=1/a,u=1/c;return Xi.elements[0]*=l,Xi.elements[1]*=l,Xi.elements[2]*=l,Xi.elements[4]*=h,Xi.elements[5]*=h,Xi.elements[6]*=h,Xi.elements[8]*=u,Xi.elements[9]*=u,Xi.elements[10]*=u,e.setFromRotationMatrix(Xi),i.x=o,i.y=a,i.z=c,this}makePerspective(t,e,i,n,s,o,a=Fi,c=!1){let l=this.elements,h=2*s/(e-t),u=2*s/(i-n),d=(e+t)/(e-t),f=(i+n)/(i-n),p,v;if(c)p=s/(o-s),v=o*s/(o-s);else if(a===Fi)p=-(o+s)/(o-s),v=-2*o*s/(o-s);else if(a===qs)p=-o/(o-s),v=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,n,s,o,a=Fi,c=!1){let l=this.elements,h=2/(e-t),u=2/(i-n),d=-(e+t)/(e-t),f=-(i+n)/(i-n),p,v;if(c)p=1/(o-s),v=o/(o-s);else if(a===Fi)p=-2/(o-s),v=-(o+s)/(o-s);else if(a===qs)p=-1/(o-s),v=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=p,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Pa.prototype.isMatrix4=!0;var ge=Pa,ws=new H,Xi=new ge,ip=new H(0,0,0),np=new H(1,1,1),On=new H,bo=new H,Mi=new H,pu=new ge,mu=new un,Rn=class r{constructor(t=0,e=0,i=0,n=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,s=n[0],o=n[4],a=n[8],c=n[1],l=n[5],h=n[9],u=n[2],d=n[6],f=n[10];switch(e){case"XYZ":this._y=Math.asin(ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ae(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(ae(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-ae(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ae(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return pu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(pu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return mu.setFromEuler(this),this.setFromQuaternion(mu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Rn.DEFAULT_ORDER="XYZ";var Ys=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},sp=0,gu=new H,Ts=new un,Mn=new ge,Mo=new H,gr=new H,rp=new H,op=new un,yu=new H(1,0,0),xu=new H(0,1,0),vu=new H(0,0,1),_u={type:"added"},ap={type:"removed"},As={type:"childadded",child:null},cc={type:"childremoved",child:null},hc=!0,uc=!0,Fe=class r extends hn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:sp++}),this.uuid=ds(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new H,e=new Rn,i=new un,n=new H(1,1,1);function s(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new ge},normalMatrix:{value:new Yt}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=hc,this.matrixWorldAutoUpdate=uc,this.matrixWorldNeedsUpdate=!1,this.layers=new Ys,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ts.setFromAxisAngle(t,e),this.quaternion.multiply(Ts),this}rotateOnWorldAxis(t,e){return Ts.setFromAxisAngle(t,e),this.quaternion.premultiply(Ts),this}rotateX(t){return this.rotateOnAxis(yu,t)}rotateY(t){return this.rotateOnAxis(xu,t)}rotateZ(t){return this.rotateOnAxis(vu,t)}translateOnAxis(t,e){return gu.copy(t).applyQuaternion(this.quaternion),this.position.add(gu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(yu,t)}translateY(t){return this.translateOnAxis(xu,t)}translateZ(t){return this.translateOnAxis(vu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Mn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Mo.copy(t):Mo.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),gr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mn.lookAt(gr,Mo,this.up):Mn.lookAt(Mo,gr,this.up),this.quaternion.setFromRotationMatrix(Mn),n&&(Mn.extractRotation(n.matrixWorld),Ts.setFromRotationMatrix(Mn),this.quaternion.premultiply(Ts.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Bt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(_u),As.child=t,this.dispatchEvent(As),As.child=null):Bt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ap),cc.child=t,this.dispatchEvent(cc),cc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Mn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Mn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Mn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(_u),As.child=t,this.dispatchEvent(As),As.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gr,t,rp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gr,op,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*i-s[8]*n,s[13]+=i-s[1]*e-s[5]*i-s[9]*n,s[14]+=n-s[2]*e-s[6]*i-s[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,n.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(n.count=this.count),this.isInstancedMesh&&(n.type="InstancedMesh",n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(n.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(a=>({...a})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];s(t.shapes,u)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(t.materials,this.material[c]));n.material=a}else n.material=s(t.materials,this.material);if(this.children.length>0){n.children=[];for(let a=0;a<this.children.length;a++)n.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];n.animations.push(s(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=n,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ln('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),hc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ln('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),hc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ln('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),uc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ln('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),uc=t}};Fe.DEFAULT_UP=new H(0,1,0);var gi=class extends Fe{constructor(){super(),this.isGroup=!0,this.type="Group"}},lp={type:"move"},Js=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new gi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new gi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new gi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,i),g=this._getHandJoint(l,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;l.inputState.pinching&&d>f+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(a.matrix.fromArray(n.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,n.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(n.linearVelocity)):a.hasLinearVelocity=!1,n.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(n.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(lp)))}return a!==null&&(a.visible=n!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new gi;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Cd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$i={h:0,s:0,l:0},ns={h:0,s:0,l:0};function dc(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}var ht=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Xe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,oe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=oe.workingColorSpace){return this.r=t,this.g=e,this.b=i,oe.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=oe.workingColorSpace){if(t=Kf(t,1),e=ae(e,0,1),i=ae(i,0,1),e===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+e):i+e-i*e,o=2*i-s;this.r=dc(o,s,t+1/3),this.g=dc(o,s,t),this.b=dc(o,s,t-1/3)}return oe.colorSpaceToWorking(this,n),this}setStyle(t,e=Xe){function i(s){s!==void 0&&parseFloat(s)<1&&qt("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=n[1],a=n[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:qt("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=n[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Xe){let i=Cd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):qt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=En(t.r),this.g=En(t.g),this.b=En(t.b),this}copyLinearToSRGB(t){return this.r=Gs(t.r),this.g=Gs(t.g),this.b=Gs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Xe){return oe.workingToColorSpace(ni.copy(this),t),Math.round(ae(ni.r*255,0,255))*65536+Math.round(ae(ni.g*255,0,255))*256+Math.round(ae(ni.b*255,0,255))}getHexString(t=Xe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=oe.workingColorSpace){oe.workingToColorSpace(ni.copy(this),e);let i=ni.r,n=ni.g,s=ni.b,o=Math.max(i,n,s),a=Math.min(i,n,s),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case i:c=(n-s)/u+(n<s?6:0);break;case n:c=(s-i)/u+2;break;case s:c=(i-n)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=oe.workingColorSpace){return oe.workingToColorSpace(ni.copy(this),e),t.r=ni.r,t.g=ni.g,t.b=ni.b,t}getStyle(t=Xe){oe.workingToColorSpace(ni.copy(this),t);let e=ni.r,i=ni.g,n=ni.b;return t!==Xe?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL($i),this.setHSL($i.h+t,$i.s+e,$i.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL($i),t.getHSL(ns),$i.s===0&&($i.h=ns.h),ns.s===0&&(ns.h=$i.h);let i=sc($i.h,ns.h,e),n=sc($i.s,ns.s,e),s=sc($i.l,ns.l,e);return this.setHSL(i,n,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*n,this.g=s[1]*e+s[4]*i+s[7]*n,this.b=s[2]*e+s[5]*i+s[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ni=new ht;ht.NAMES=Cd;var Ir=class r{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new ht(t),this.near=e,this.far=i}clone(){return new r(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},kr=class extends Fe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Rn,this.environmentIntensity=1,this.environmentRotation=new Rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Yi=new H,Sn=new H,fc=new H,wn=new H,Es=new H,Rs=new H,bu=new H,pc=new H,mc=new H,gc=new H,yc=new Te,xc=new Te,vc=new Te,js=class r{constructor(t=new H,e=new H,i=new H){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Yi.subVectors(t,e),n.cross(Yi);let s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(t,e,i,n,s){Yi.subVectors(n,e),Sn.subVectors(i,e),fc.subVectors(t,e);let o=Yi.dot(Yi),a=Yi.dot(Sn),c=Yi.dot(fc),l=Sn.dot(Sn),h=Sn.dot(fc),u=o*l-a*a;if(u===0)return s.set(0,0,0),null;let d=1/u,f=(l*c-a*h)*d,p=(o*h-a*c)*d;return s.set(1-f-p,p,f)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,wn)===null?!1:wn.x>=0&&wn.y>=0&&wn.x+wn.y<=1}static getInterpolation(t,e,i,n,s,o,a,c){return this.getBarycoord(t,e,i,n,wn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,wn.x),c.addScaledVector(o,wn.y),c.addScaledVector(a,wn.z),c)}static getInterpolatedAttribute(t,e,i,n,s,o){return yc.setScalar(0),xc.setScalar(0),vc.setScalar(0),yc.fromBufferAttribute(t,e),xc.fromBufferAttribute(t,i),vc.fromBufferAttribute(t,n),o.setScalar(0),o.addScaledVector(yc,s.x),o.addScaledVector(xc,s.y),o.addScaledVector(vc,s.z),o}static isFrontFacing(t,e,i,n){return Yi.subVectors(i,e),Sn.subVectors(t,e),Yi.cross(Sn).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Yi.subVectors(this.c,this.b),Sn.subVectors(this.a,this.b),Yi.cross(Sn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return r.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,s){return r.getInterpolation(t,this.a,this.b,this.c,e,i,n,s)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,s=this.c,o,a;Es.subVectors(n,i),Rs.subVectors(s,i),pc.subVectors(t,i);let c=Es.dot(pc),l=Rs.dot(pc);if(c<=0&&l<=0)return e.copy(i);mc.subVectors(t,n);let h=Es.dot(mc),u=Rs.dot(mc);if(h>=0&&u<=h)return e.copy(n);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0&&c-h>0)return o=c/(c-h),e.copy(i).addScaledVector(Es,o);gc.subVectors(t,s);let f=Es.dot(gc),p=Rs.dot(gc);if(p>=0&&f<=p)return e.copy(s);let v=f*l-c*p;if(v<=0&&l>=0&&p<=0)return a=l/(l-p),e.copy(i).addScaledVector(Rs,a);let m=h*p-f*u;if(m<=0&&u-h>=0&&f-p>=0)return bu.subVectors(s,n),a=(u-h)/(u-h+(f-p)),e.copy(n).addScaledVector(bu,a);let g=1/(m+v+d);return o=v*g,a=d*g,e.copy(i).addScaledVector(Es,o).addScaledVector(Rs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},dn=class{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ji.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ji.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Ji.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ji):Ji.fromBufferAttribute(s,o),Ji.applyMatrix4(t.matrixWorld),this.expandByPoint(Ji);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),So.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),So.copy(i.boundingBox)),So.applyMatrix4(t.matrixWorld),this.union(So)}let n=t.children;for(let s=0,o=n.length;s<o;s++)this.expandByObject(n[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Ji),Ji.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(yr),wo.subVectors(this.max,yr),Cs.subVectors(t.a,yr),Ps.subVectors(t.b,yr),Is.subVectors(t.c,yr),!_c(cp,Cs,Ps,Is,wo)))return!1;Bn.subVectors(Ps,Cs),zn.subVectors(Is,Ps),ss.subVectors(Cs,Is);let e=[0,-Bn.z,Bn.y,0,-zn.z,zn.y,0,-ss.z,ss.y,Bn.z,0,-Bn.x,zn.z,0,-zn.x,ss.z,0,-ss.x,-Bn.y,Bn.x,0,-zn.y,zn.x,0,-ss.y,ss.x,0];return _c(e,Cs,Ps,Is,wo)?(To.crossVectors(Bn,zn),e=[To.x,To.y,To.z],_c(e,Cs,Ps,Is,wo)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ji).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ji).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Tn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Tn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Tn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Tn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Tn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Tn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Tn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Tn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Tn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Tn=[new H,new H,new H,new H,new H,new H,new H,new H],Ji=new H,So=new dn,Cs=new H,Ps=new H,Is=new H,Bn=new H,zn=new H,ss=new H,yr=new H,wo=new H,To=new H,rs=new H,cp=[1,0,0,0,1,0,0,0,1];function _c(r,t,e,i,n){for(let s=0,o=r.length-3;s<=o;s+=3){rs.fromArray(r,s);let a=n.x*Math.abs(rs.x)+n.y*Math.abs(rs.y)+n.z*Math.abs(rs.z),c=t.dot(rs),l=e.dot(rs),h=i.dot(rs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Ve=new H,Ao=new zt,hp=0,si=class extends hn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=oh,this.updateRanges=[],this.gpuType=Ei,this.version=0,this._normalizationScale=t!==void 0?vl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ao.fromBufferAttribute(this,e),Ao.applyMatrix3(t),this.setXY(e,Ao.x,Ao.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix3(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix4(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ve.fromBufferAttribute(this,e),Ve.applyNormalMatrix(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ve.fromBufferAttribute(this,e),Ve.transformDirection(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ed(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Rd(t,this.array)}};var Lr=class extends si{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Dr=class extends si{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ve=class extends si{constructor(t,e,i){super(new Float32Array(t),e,i)}},up=new dn,xr=new H,bc=new H,Cn=class{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):up.setFromPoints(t).getCenter(i);let n=0;for(let s=0,o=t.length;s<o;s++)n=Math.max(n,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;xr.subVectors(t,this.center);let e=xr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(xr,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(bc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(xr.copy(t.center).add(bc)),this.expandByPoint(xr.copy(t.center).sub(bc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},dp=0,Ui=new ge,Mc=new Fe,ks=new H,Si=new dn,vr=new dn,rn=new H,Eo=new H,Ro=new H,He=class r extends hn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:dp++}),this.uuid=ds(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Jf(t)?Dr:Lr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Yt().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ui.makeRotationFromQuaternion(t),this.applyMatrix4(Ui),this}rotateX(t){return Ui.makeRotationX(t),this.applyMatrix4(Ui),this}rotateY(t){return Ui.makeRotationY(t),this.applyMatrix4(Ui),this}rotateZ(t){return Ui.makeRotationZ(t),this.applyMatrix4(Ui),this}translate(t,e,i){return Ui.makeTranslation(t,e,i),this.applyMatrix4(Ui),this}scale(t,e,i){return Ui.makeScale(t,e,i),this.applyMatrix4(Ui),this}lookAt(t){return Mc.lookAt(t),Mc.updateMatrix(),this.applyMatrix4(Mc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ks).negate(),this.translate(ks.x,ks.y,ks.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,s=t.length;n<s;n++){let o=t[n];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ve(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let s=t[n];e.setXYZ(n,s.x,s.y,s.z||0)}t.length>e.count&&qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new dn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Bt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let s=e[i];Si.setFromBufferAttribute(s),this.morphTargetsRelative?(Eo.addVectors(this.boundingBox.min,Si.min),Ro.addVectors(this.boundingBox.max,Si.max),this.boundingBox.expandByPoint(Eo),this.boundingBox.expandByPoint(Ro)):(this.boundingBox.expandByPoint(Si.min),this.boundingBox.expandByPoint(Si.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Bt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Cn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Bt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){let i=this.boundingSphere.center;if(Si.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];vr.setFromBufferAttribute(a),this.morphTargetsRelative?(Eo.addVectors(Si.min,vr.min),Ro.addVectors(Si.max,vr.max),Si.expandByPoint(Eo),Si.expandByPoint(Ro)):(Si.expandByPoint(vr.min),Si.expandByPoint(vr.max))}Si.getCenter(i);let n=0;for(let s=0,o=t.count;s<o;s++)rn.fromBufferAttribute(t,s),n=Math.max(n,i.distanceToSquared(rn));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)rn.fromBufferAttribute(a,l),c&&(ks.fromBufferAttribute(t,l),rn.add(ks)),n=Math.max(n,i.distanceToSquared(rn))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Bt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Bt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,s=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new si(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(i.count);for(let L=0;L<i.count;L++)a[L]=new H,c[L]=new H;let h=new H,u=new H,d=new H,f=new zt,p=new zt,v=new zt,m=new H,g=new H;function _(L,C,k){l[L]=l[C]=l[k]=1,h.fromBufferAttribute(i,L),u.fromBufferAttribute(i,C),d.fromBufferAttribute(i,k),f.fromBufferAttribute(s,L),p.fromBufferAttribute(s,C),v.fromBufferAttribute(s,k),u.sub(h),d.sub(h),p.sub(f),v.sub(f);let N=1/(p.x*v.y-v.x*p.y);isFinite(N)&&(m.copy(u).multiplyScalar(v.y).addScaledVector(d,-p.y).multiplyScalar(N),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-v.x).multiplyScalar(N),a[L].add(m),a[C].add(m),a[k].add(m),c[L].add(g),c[C].add(g),c[k].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let L=0,C=M.length;L<C;++L){let k=M[L],N=k.start,I=k.count;for(let U=N,R=Math.min(t.count,N+I);U<R;U+=3)_(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let b=new H,w=new H,S=new H,x=new H;function A(L){S.fromBufferAttribute(n,L),x.copy(S);let C=a[L];b.copy(C),b.sub(S.multiplyScalar(S.dot(C))).normalize(),b.lengthSq()===0&&(Math.abs(x.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(x,b).normalize()),w.crossVectors(x,C);let N=w.dot(c[L])<0?-1:1;o.setXYZW(L,b.x,b.y,b.z,N)}for(let L=0,C=i.count;L<C;++L)l[L]&&A(L);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new si(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let n=new H,s=new H,o=new H,a=new H,c=new H,l=new H,h=new H,u=new H;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),v=t.getX(d+1),m=t.getX(d+2);n.fromBufferAttribute(e,p),s.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),h.subVectors(o,s),u.subVectors(n,s),h.cross(u),a.fromBufferAttribute(i,p),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,m),a.add(h),c.add(h),l.add(h),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)n.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,s),u.subVectors(n,s),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)rn.fromBufferAttribute(t,e),rn.normalize(),t.setXYZ(e,rn.x,rn.y,rn.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),f=0,p=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?f=c[v]*a.data.stride+a.offset:f=c[v]*h;for(let g=0;g<h;g++)d[p++]=l[f++]}return new si(d,h,u)}if(this.index===null)return qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,i=this.index.array,n=this.attributes;for(let a in n){let c=n[a],l=t(c,i);e.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=t(d,i);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let n={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(n[c]=h,s=!0)}s&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let l in n){let h=n[l];this.setAttribute(l,h.clone(e))}let s=t.morphAttributes;for(let l in s){let h=[],u=s[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},da=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=oh,this.updateRanges=[],this.version=0,this.uuid=ds()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let n=0,s=this.stride;n<s;n++)this.array[t+n]=e.array[i+n];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Mu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),n=new this.constructor(i,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Mu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Mu(r){return r.buffer._uuid===void 0&&(r.buffer._uuid=ds()),r.byteOffset===0&&r.byteLength===r.buffer.byteLength?r.buffer._uuid:r.buffer._uuid+":"+r.byteOffset+":"+r.byteLength}var ci=new H,Nr=class r{constructor(t,e,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=n,this._normalizationScale=t!==void 0?vl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)ci.fromBufferAttribute(this,e),ci.applyMatrix4(t),this.setXYZ(e,ci.x,ci.y,ci.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ci.fromBufferAttribute(this,e),ci.applyNormalMatrix(t),this.setXYZ(e,ci.x,ci.y,ci.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ci.fromBufferAttribute(this,e),ci.transformDirection(t),this.setXYZ(e,ci.x,ci.y,ci.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this}setXYZW(t,e,i,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this.data.array[t+3]=s,this}clone(t){if(t===void 0){Cr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[n+s])}return new si(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new r(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Cr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[n+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ed(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Rd(t,this.data.array)}},Sc=new H,fp=new H,pp=new Yt,wi=class{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=Sc.subVectors(i,e).cross(fp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(Sc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||pp.getNormalMatrix(t),n=this.coplanarPoint(Sc).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},mp=0,fn=class extends hn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mp++}),this.uuid=ds(),this.name="",this.type="Material",this.blending=nr,this.side=Xn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zc,this.blendDst=Gc,this.blendEquation=hs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ht(0,0,0),this.blendAlpha=0,this.depthFunc=Vs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qo,this.stencilZFail=Qo,this.stencilZPass=Qo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){qt(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){qt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(e){let s=n(t.textures),o=n(t.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ht().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new wi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new zt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new zt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Zs=class extends fn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ht(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ls,_r=new H,Ds=new H,Ns=new H,Us=new zt,br=new zt,Pd=new ge,Co=new H,Mr=new H,Po=new H,Su=new zt,wc=new zt,wu=new zt,Ur=class extends Fe{constructor(t=new Zs){if(super(),this.isSprite=!0,this.type="Sprite",Ls===void 0){Ls=new He;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new da(e,5);Ls.setIndex([0,1,2,0,2,3]),Ls.setAttribute("position",new Nr(i,3,0,!1)),Ls.setAttribute("uv",new Nr(i,2,3,!1))}this.geometry=Ls,this.material=t,this.center=new zt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Bt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ds.setFromMatrixScale(this.matrixWorld),Pd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ns.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ds.multiplyScalar(-Ns.z);let i=this.material.rotation,n,s;i!==0&&(s=Math.cos(i),n=Math.sin(i));let o=this.center;Io(Co.set(-.5,-.5,0),Ns,o,Ds,n,s),Io(Mr.set(.5,-.5,0),Ns,o,Ds,n,s),Io(Po.set(.5,.5,0),Ns,o,Ds,n,s),Su.set(0,0),wc.set(1,0),wu.set(1,1);let a=t.ray.intersectTriangle(Co,Mr,Po,!1,_r);if(a===null&&(Io(Mr.set(-.5,.5,0),Ns,o,Ds,n,s),wc.set(0,1),a=t.ray.intersectTriangle(Co,Po,Mr,!1,_r),a===null))return;let c=t.ray.origin.distanceTo(_r);c<t.near||c>t.far||e.push({distance:c,point:_r.clone(),uv:js.getInterpolation(_r,Co,Mr,Po,Su,wc,wu,new zt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function Io(r,t,e,i,n,s){Us.subVectors(r,e).addScalar(.5).multiply(i),n!==void 0?(br.x=s*Us.x-n*Us.y,br.y=n*Us.x+s*Us.y):br.copy(Us),r.copy(t),r.x+=br.x,r.y+=br.y,r.applyMatrix4(Pd)}var An=new H,Tc=new H,ko=new H,Lo=new H,Ks=class{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,An)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=An.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(An.copy(this.origin).addScaledVector(this.direction,e),An.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){Tc.copy(t).add(e).multiplyScalar(.5),ko.copy(e).sub(t).normalize(),Lo.copy(this.origin).sub(Tc);let s=t.distanceTo(e)*.5,o=-this.direction.dot(ko),a=Lo.dot(this.direction),c=-Lo.dot(ko),l=Lo.lengthSq(),h=Math.abs(1-o*o),u,d,f,p;if(h>0)if(u=o*c-a,d=o*a-c,p=s*h,u>=0)if(d>=-p)if(d<=p){let v=1/h;u*=v,d*=v,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-p?(u=Math.max(0,-(-o*s+a)),d=u>0?-s:Math.min(Math.max(-s,-c),s),f=-u*u+d*(d+2*c)+l):d<=p?(u=0,d=Math.min(Math.max(-s,-c),s),f=d*(d+2*c)+l):(u=Math.max(0,-(o*s+a)),d=u>0?s:Math.min(Math.max(-s,-c),s),f=-u*u+d*(d+2*c)+l);else d=o>0?-s:s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(Tc).addScaledVector(ko,d),f}intersectSphere(t,e){if(t.radius<0)return null;An.subVectors(t.center,this.origin);let i=An.dot(this.direction),n=An.dot(An)-i*i,s=t.radius*t.radius;if(n>s)return null;let o=Math.sqrt(s-n),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,s,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(i=(t.min.x-d.x)*l,n=(t.max.x-d.x)*l):(i=(t.max.x-d.x)*l,n=(t.min.x-d.x)*l),h>=0?(s=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(s=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||s>n||((s>i||isNaN(i))&&(i=s),(o<n||isNaN(n))&&(n=o),u>=0?(a=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),i>c||a>n)||((a>i||i!==i)&&(i=a),(c<n||n!==n)&&(n=c),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,An)!==null}intersectTriangle(t,e,i,n,s){let o=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,u=t.x-o.x,d=t.y-o.y,f=t.z-o.z,p=e.x-o.x,v=e.y-o.y,m=e.z-o.z,g=i.x-o.x,_=i.y-o.y,M=i.z-o.z,b=Math.abs(c),w=Math.abs(l),S=Math.abs(h),x,A,L,C,k,N,I,U,R,z,O,j;if(b>=w&&b>=S?(L=c,N=u,R=p,j=g,c>=0?(x=l,A=h,C=d,k=f,I=v,U=m,z=_,O=M):(x=h,A=l,C=f,k=d,I=m,U=v,z=M,O=_)):w>=S?(L=l,N=d,R=v,j=_,l>=0?(x=h,A=c,C=f,k=u,I=m,U=p,z=M,O=g):(x=c,A=h,C=u,k=f,I=p,U=m,z=g,O=M)):(L=h,N=f,R=m,j=M,h>=0?(x=c,A=l,C=u,k=d,I=p,U=v,z=g,O=_):(x=l,A=c,C=d,k=u,I=v,U=p,z=_,O=g)),L===0)return null;let V=x/L,W=A/L,K=1/L,st=C-V*N,Et=k-W*N,$=I-V*R,lt=U-W*R,At=z-V*j,Ft=O-W*j,dt=At*lt-Ft*$,kt=st*Ft-Et*At,ue=$*Et-lt*st;if(n){if(dt<0||kt<0||ue<0)return null}else if((dt<0||kt<0||ue<0)&&(dt>0||kt>0||ue>0))return null;let Ot=dt+kt+ue;if(Ot===0)return null;let ce=K*(dt*N+kt*R+ue*j);return(Ot>0?ce<0:ce>0)?null:this.at(ce/Ot,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ye=class extends fn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.combine=ka,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Tu=new ge,os=new Ks,Do=new Cn,Au=new H,No=new H,Uo=new H,Fo=new H,Eu=new H,Ru=new H,Cu=new H,Oo=new zt,Bo=new zt,zo=new zt,Ac=new Te,Go=new Te,Pu=new H,Vo=new H,$t=class extends Fe{constructor(t=new He,e=new ye){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=n.length;s<o;s++){let a=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let n=this.geometry,s=n.attributes[t],o=n.morphAttributes[t],a=n.morphTargetsRelative;i.fromBufferAttribute(s,e);let c=this.morphTargetInfluences;if(o&&c){Go.setScalar(0);for(let l=0,h=o.length;l<h;l++){let u=c[l];u!==0&&(Ac.fromBufferAttribute(o[l],e),a?Go.addScaledVector(Ac,u):Go.addScaledVector(Ac.sub(i),u))}i.add(Go)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.material,s=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Do.copy(i.boundingSphere),Do.applyMatrix4(s),os.copy(t.ray).recast(t.near),!(Do.containsPoint(os.origin)===!1&&(os.intersectSphere(Do,Au)===null||os.origin.distanceToSquared(Au)>(t.far-t.near)**2))&&(Tu.copy(s).invert(),os.copy(t.ray).applyMatrix4(Tu),!(i.boundingBox!==null&&os.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,os)))}_computeIntersections(t,e,i){let n,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,v=d.length;p<v;p++){let m=d[p],g=o[m.materialIndex],_=Math.max(m.start,f.start),M=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let b=_,w=M;b<w;b+=3){let S=a.getX(b),x=a.getX(b+1),A=a.getX(b+2);n=Ho(this,g,t,i,l,h,u,S,x,A),n&&(n.faceIndex=Math.floor(b/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let p=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let m=p,g=v;m<g;m+=3){let _=a.getX(m),M=a.getX(m+1),b=a.getX(m+2);n=Ho(this,o,t,i,l,h,u,_,M,b),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,v=d.length;p<v;p++){let m=d[p],g=o[m.materialIndex],_=Math.max(m.start,f.start),M=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let b=_,w=M;b<w;b+=3){let S=b,x=b+1,A=b+2;n=Ho(this,g,t,i,l,h,u,S,x,A),n&&(n.faceIndex=Math.floor(b/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let p=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let m=p,g=v;m<g;m+=3){let _=m,M=m+1,b=m+2;n=Ho(this,o,t,i,l,h,u,_,M,b),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}}};function gp(r,t,e,i,n,s,o,a){let c;if(t.side===Ke?c=i.intersectTriangle(o,s,n,!0,a):c=i.intersectTriangle(n,s,o,t.side===Xn,a),c===null)return null;Vo.copy(a),Vo.applyMatrix4(r.matrixWorld);let l=e.ray.origin.distanceTo(Vo);return l<e.near||l>e.far?null:{distance:l,point:Vo.clone(),object:r}}function Ho(r,t,e,i,n,s,o,a,c,l){r.getVertexAttribute("position",a,No),r.getVertexAttribute("position",c,Uo),r.getVertexAttribute("position",l,Fo);let h=gp(r,t,e,i,No,Uo,Fo,Pu);if(h){let u=new H;js.getBarycoord(Pu,No,Uo,Fo,u),n&&(r.getVertexAttribute("uv",a,Oo),r.getVertexAttribute("uv",c,Bo),r.getVertexAttribute("uv",l,zo),h.uv=new zt().addScaledVector(Oo,u.x).addScaledVector(Bo,u.y).addScaledVector(zo,u.z)),s&&(r.getVertexAttribute("uv1",a,Oo),r.getVertexAttribute("uv1",c,Bo),r.getVertexAttribute("uv1",l,zo),h.uv1=new zt().addScaledVector(Oo,u.x).addScaledVector(Bo,u.y).addScaledVector(zo,u.z)),o&&(r.getVertexAttribute("normal",a,Eu),r.getVertexAttribute("normal",c,Ru),r.getVertexAttribute("normal",l,Cu),h.normal=new H().addScaledVector(Eu,u.x).addScaledVector(Ru,u.y).addScaledVector(Cu,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new H,materialIndex:0};js.getNormal(No,Uo,Fo,d.normal),h.face=d,h.barycoord=u}return h}var Fr=class extends ui{constructor(t=null,e=1,i=1,n,s,o,a,c,l=De,h=De,u,d){super(null,o,a,c,l,h,n,s,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Or=class extends si{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Fs=new ge,Iu=new ge,Wo=[],ku=new dn,yp=new ge,Sr=new $t,wr=new Cn,Oi=class extends $t{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Or(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,yp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new dn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Fs),ku.copy(t.boundingBox).applyMatrix4(Fs),this.boundingBox.union(ku)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Cn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Fs),wr.copy(t.boundingSphere).applyMatrix4(Fs),this.boundingSphere.union(wr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,s=i.length+1,o=t*s+1;for(let a=0;a<i.length;a++)i[a]=n[o+a]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(Sr.geometry=this.geometry,Sr.material=this.material,Sr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wr.copy(this.boundingSphere),wr.applyMatrix4(i),t.ray.intersectsSphere(wr)!==!1))for(let s=0;s<n;s++){this.getMatrixAt(s,Fs),Iu.multiplyMatrices(i,Fs),Sr.matrixWorld=Iu,Sr.raycast(t,Wo);for(let o=0,a=Wo.length;o<a;o++){let c=Wo[o];c.instanceId=s,c.object=this,e.push(c)}Wo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Or(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new Fr(new Float32Array(n*this.count),n,this.count,Fa,Ei));let s=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=n*t;return s[c]=a,s.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},as=new Cn,xp=new zt(.5,.5),qo=new H,Vn=class{constructor(t=new wi,e=new wi,i=new wi,n=new wi,s=new wi,o=new wi){this.planes=[t,e,i,n,s,o]}set(t,e,i,n,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(n),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Fi,i=!1){let n=this.planes,s=t.elements,o=s[0],a=s[1],c=s[2],l=s[3],h=s[4],u=s[5],d=s[6],f=s[7],p=s[8],v=s[9],m=s[10],g=s[11],_=s[12],M=s[13],b=s[14],w=s[15];if(n[0].setComponents(l-o,f-h,g-p,w-_).normalize(),n[1].setComponents(l+o,f+h,g+p,w+_).normalize(),n[2].setComponents(l+a,f+u,g+v,w+M).normalize(),n[3].setComponents(l-a,f-u,g-v,w-M).normalize(),i)n[4].setComponents(c,d,m,b).normalize(),n[5].setComponents(l-c,f-d,g-m,w-b).normalize();else if(n[4].setComponents(l-c,f-d,g-m,w-b).normalize(),e===Fi)n[5].setComponents(l+c,f+d,g+m,w+b).normalize();else if(e===qs)n[5].setComponents(c,d,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),as.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),as.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(as)}intersectsSprite(t){as.center.set(0,0,0);let e=xp.distanceTo(t.center);return as.radius=.7071067811865476+e,as.applyMatrix4(t.matrixWorld),this.intersectsSphere(as)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(qo.x=n.normal.x>0?t.max.x:t.min.x,qo.y=n.normal.y>0?t.max.y:t.min.y,qo.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(qo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Lu=new ge,fa=class r{constructor(){this.coordinateSystem=Fi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){let s=e[n];Lu.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[n]===void 0&&(i[n]=new Vn),i[n].setFromProjectionMatrix(Lu,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new Vn),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new r().copy(this)}};var Qs=class extends fn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ht(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Du=new ge,kc=new Ks,Xo=new Cn,$o=new H,Br=class extends Fe{constructor(t=new He,e=new Qs){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.matrixWorld,s=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Xo.copy(i.boundingSphere),Xo.applyMatrix4(n),Xo.radius+=s,t.ray.intersectsSphere(Xo)===!1)return;Du.copy(n).invert(),kc.copy(t.ray).applyMatrix4(Du);let a=s/n.getMaxScaleOnAxis(),c=a*a,l=i.index,u=i.attributes.position;if(l!==null){let d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let p=d,v=f;p<v;p++){let m=l.getX(p);$o.fromBufferAttribute(u,m),Nu($o,m,c,n,t,e,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let p=d,v=f;p<v;p++)$o.fromBufferAttribute(u,p),Nu($o,p,c,n,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=n.length;s<o;s++){let a=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Nu(r,t,e,i,n,s,o){let a=kc.distanceSqToPoint(r);if(a<e){let c=new H;kc.closestPointToPoint(r,c),c.applyMatrix4(i);let l=n.ray.origin.distanceTo(c);if(l<n.near||l>n.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var zr=class extends ui{constructor(t=[],e=In,i,n,s,o,a,c,l,h){super(t,e,i,n,s,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ls=class extends ui{constructor(t,e,i,n,s,o,a,c,l){super(t,e,i,n,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Pn=class extends ui{constructor(t,e,i=Ki,n,s,o,a=De,c=De,l,h=cn,u=1){if(h!==cn&&h!==pn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,n,s,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new $s(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Gr=class extends Pn{constructor(t,e=Ki,i=In,n,s,o=De,a=De,c,l=cn){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,n,s,o,a,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Vr=class extends ui{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ri=class r extends He{constructor(t=1,e=1,i=1,n=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:s,depthSegments:o};let a=this;n=Math.floor(n),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,i,e,t,o,s,0),p("z","y","x",1,-1,i,e,-t,o,s,1),p("x","z","y",1,1,t,i,e,n,o,2),p("x","z","y",1,-1,t,i,-e,n,o,3),p("x","y","z",1,-1,t,e,i,n,s,4),p("x","y","z",-1,-1,t,e,-i,n,s,5),this.setIndex(c),this.setAttribute("position",new ve(l,3)),this.setAttribute("normal",new ve(h,3)),this.setAttribute("uv",new ve(u,2));function p(v,m,g,_,M,b,w,S,x,A,L){let C=b/x,k=w/A,N=b/2,I=w/2,U=S/2,R=x+1,z=A+1,O=0,j=0,V=new H;for(let W=0;W<z;W++){let K=W*k-I;for(let st=0;st<R;st++){let Et=st*C-N;V[v]=Et*_,V[m]=K*M,V[g]=U,l.push(V.x,V.y,V.z),V[v]=0,V[m]=0,V[g]=S>0?1:-1,h.push(V.x,V.y,V.z),u.push(st/x),u.push(1-W/A),O+=1}}for(let W=0;W<A;W++)for(let K=0;K<x;K++){let st=d+K+R*W,Et=d+K+R*(W+1),$=d+(K+1)+R*(W+1),lt=d+(K+1)+R*W;c.push(st,Et,lt),c.push(Et,$,lt),j+=6}a.addGroup(f,j,L),f+=j,d+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Hr=class r extends He{constructor(t=1,e=1,i=1,n=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};let l=this;n=Math.floor(n),s=Math.floor(s);let h=[],u=[],d=[],f=[],p=0,v=[],m=i/2,g=0;_(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new ve(u,3)),this.setAttribute("normal",new ve(d,3)),this.setAttribute("uv",new ve(f,2));function _(){let b=new H,w=new H,S=0,x=(e-t)/i;for(let A=0;A<=s;A++){let L=[],C=A/s,k=C*(e-t)+t;for(let N=0;N<=n;N++){let I=N/n,U=I*c+a,R=Math.sin(U),z=Math.cos(U);w.x=k*R,w.y=-C*i+m,w.z=k*z,u.push(w.x,w.y,w.z),b.set(R,x,z).normalize(),d.push(b.x,b.y,b.z),f.push(I,1-C),L.push(p++)}v.push(L)}for(let A=0;A<n;A++)for(let L=0;L<s;L++){let C=v[L][A],k=v[L+1][A],N=v[L+1][A+1],I=v[L][A+1];(t>0||L!==0)&&(h.push(C,k,I),S+=3),(e>0||L!==s-1)&&(h.push(k,N,I),S+=3)}l.addGroup(g,S,0),g+=S}function M(b){let w=p,S=new zt,x=new H,A=0,L=b===!0?t:e,C=b===!0?1:-1;for(let N=1;N<=n;N++)u.push(0,m*C,0),d.push(0,C,0),f.push(.5,.5),p++;let k=p;for(let N=0;N<=n;N++){let U=N/n*c+a,R=Math.cos(U),z=Math.sin(U);x.x=L*z,x.y=m*C,x.z=L*R,u.push(x.x,x.y,x.z),d.push(0,C,0),S.x=R*.5+.5,S.y=z*.5*C+.5,f.push(S.x,S.y),p++}for(let N=0;N<n;N++){let I=w+N,U=k+N;b===!0?h.push(U,U+1,I):h.push(U+1,U,I),A+=3}l.addGroup(g,A,b===!0?1:2),g+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var pa=class r extends He{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};let s=[],o=[];a(n),l(i),h(),this.setAttribute("position",new ve(s,3)),this.setAttribute("normal",new ve(s.slice(),3)),this.setAttribute("uv",new ve(o,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let M=new H,b=new H,w=new H;for(let S=0;S<e.length;S+=3)f(e[S+0],M),f(e[S+1],b),f(e[S+2],w),c(M,b,w,_)}function c(_,M,b,w){let S=w+1,x=[];for(let A=0;A<=S;A++){x[A]=[];let L=_.clone().lerp(b,A/S),C=M.clone().lerp(b,A/S),k=S-A;for(let N=0;N<=k;N++)N===0&&A===S?x[A][N]=L:x[A][N]=L.clone().lerp(C,N/k)}for(let A=0;A<S;A++)for(let L=0;L<2*(S-A)-1;L++){let C=Math.floor(L/2);L%2===0?(d(x[A][C+1]),d(x[A+1][C]),d(x[A][C])):(d(x[A][C+1]),d(x[A+1][C+1]),d(x[A+1][C]))}}function l(_){let M=new H;for(let b=0;b<s.length;b+=3)M.x=s[b+0],M.y=s[b+1],M.z=s[b+2],M.normalize().multiplyScalar(_),s[b+0]=M.x,s[b+1]=M.y,s[b+2]=M.z}function h(){let _=new H;for(let M=0;M<s.length;M+=3){_.x=s[M+0],_.y=s[M+1],_.z=s[M+2];let b=m(_)/2/Math.PI+.5,w=g(_)/Math.PI+.5;o.push(b,1-w)}p(),u()}function u(){for(let _=0;_<o.length;_+=6){let M=o[_+0],b=o[_+2],w=o[_+4],S=Math.max(M,b,w),x=Math.min(M,b,w);S>.9&&x<.1&&(M<.2&&(o[_+0]+=1),b<.2&&(o[_+2]+=1),w<.2&&(o[_+4]+=1))}}function d(_){s.push(_.x,_.y,_.z)}function f(_,M){let b=_*3;M.x=t[b+0],M.y=t[b+1],M.z=t[b+2]}function p(){let _=new H,M=new H,b=new H,w=new H,S=new zt,x=new zt,A=new zt;for(let L=0,C=0;L<s.length;L+=9,C+=6){_.set(s[L+0],s[L+1],s[L+2]),M.set(s[L+3],s[L+4],s[L+5]),b.set(s[L+6],s[L+7],s[L+8]),S.set(o[C+0],o[C+1]),x.set(o[C+2],o[C+3]),A.set(o[C+4],o[C+5]),w.copy(_).add(M).add(b).divideScalar(3);let k=m(w);v(S,C+0,_,k),v(x,C+2,M,k),v(A,C+4,b,k)}}function v(_,M,b,w){w<0&&_.x===1&&(o[M]=_.x-1),b.x===0&&b.z===0&&(o[M]=w/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.vertices,t.indices,t.radius,t.detail)}};var Wr=class r extends pa{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new r(t.radius,t.detail)}};var Bi=class r extends He{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let s=t/2,o=e/2,a=Math.floor(i),c=Math.floor(n),l=a+1,h=c+1,u=t/a,d=e/c,f=[],p=[],v=[],m=[];for(let g=0;g<h;g++){let _=g*d-o;for(let M=0;M<l;M++){let b=M*u-s;p.push(b,-_,0),v.push(0,0,1),m.push(M/a),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let _=0;_<a;_++){let M=_+l*g,b=_+l*(g+1),w=_+1+l*(g+1),S=_+1+l*g;f.push(M,b,S),f.push(b,w,S)}this.setIndex(f),this.setAttribute("position",new ve(p,3)),this.setAttribute("normal",new ve(v,3)),this.setAttribute("uv",new ve(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.widthSegments,t.heightSegments)}};var qr=class r extends He{constructor(t=1,e=32,i=16,n=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new H,d=new H,f=[],p=[],v=[],m=[];for(let g=0;g<=i;g++){let _=[],M=g/i,b=o+M*a,w=t*Math.cos(b),S=Math.sqrt(t*t-w*w),x=0;g===0&&o===0?x=.5/e:g===i&&c===Math.PI&&(x=-.5/e);for(let A=0;A<=e;A++){let L=A/e,C=n+L*s;u.x=-S*Math.cos(C),u.y=w,u.z=S*Math.sin(C),p.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(L+x,1-M),_.push(l++)}h.push(_)}for(let g=0;g<i;g++)for(let _=0;_<e;_++){let M=h[g][_+1],b=h[g][_],w=h[g+1][_],S=h[g+1][_+1];(g!==0||o>0)&&f.push(M,b,S),(g!==i-1||c<Math.PI)&&f.push(b,w,S)}this.setIndex(f),this.setAttribute("position",new ve(p,3)),this.setAttribute("normal",new ve(v,3)),this.setAttribute("uv",new ve(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function fs(r){let t={};for(let e in r){t[e]={};for(let i in r[e]){let n=r[e][i];if(Uu(n))n.isRenderTargetTexture?(qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(Uu(n[0])){let s=[];for(let o=0,a=n.length;o<a;o++)s[o]=n[o].clone();t[e][i]=s}else t[e][i]=n.slice();else t[e][i]=n}}return t}function ai(r){let t={};for(let e=0;e<r.length;e++){let i=fs(r[e]);for(let n in i)t[n]=i[n]}return t}function Uu(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function vp(r){let t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function lh(r){let t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:oe.workingColorSpace}var _l={clone:fs,merge:ai},_p=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,bp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,di=class extends fn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_p,this.fragmentShader=bp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=fs(t.uniforms),this.uniformsGroups=vp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let o=this.uniforms[n].value;o&&o.isTexture?e.uniforms[n]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[n]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[n]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[n]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[n]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[n]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[n]={type:"m4",value:o.toArray()}:e.uniforms[n]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new ht().setHex(n.value);break;case"v2":this.uniforms[i].value=new zt().fromArray(n.value);break;case"v3":this.uniforms[i].value=new H().fromArray(n.value);break;case"v4":this.uniforms[i].value=new Te().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Yt().fromArray(n.value);break;case"m4":this.uniforms[i].value=new ge().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ma=class extends di{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var oi=class extends fn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yl,this.normalScale=new zt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.combine=ka,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ga=class extends fn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=md,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ya=class extends fn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Os(r,t){return!r||r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function Yo(r){return r!==void 0&&r.inTangents!==void 0&&r.outTangents!==void 0}var Hn=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],s=e[i-1];i:{t:{let o;e:{n:if(!(t<n)){for(let a=i+2;;){if(n===void 0){if(t<s)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=n,n=e[++i],t<n)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(i=2,s=a);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(n=s,s=e[--i-1],t>=s)break t}o=i,i=0;break e}break i}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(n=e[i],s=e[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,n)}return this.interpolate_(i,s,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,s=t*n;for(let o=0;o!==n;++o)e[o]=i[s+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},xa=class extends Hn{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Cc,endingEnd:Cc}}intervalChanged_(t,e,i){let n=this.parameterPositions,s=t-2,o=t+1,a=n[s],c=n[o];if(a===void 0)switch(this.getSettings_().endingStart){case Pc:s=t,a=2*e-i;break;case Ic:s=n.length-2,a=e+n[s]-n[s+1];break;default:s=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Pc:o=t,c=2*i-e;break;case Ic:o=1,c=i+n[1]-n[0];break;default:o=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-i),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(t,e,i,n){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(i-e)/(n-e),v=p*p,m=v*p,g=-d*m+2*d*v-d*p,_=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*p+1,M=(-1-f)*m+(1.5+f)*v+.5*p,b=f*m-f*v;for(let w=0;w!==a;++w)s[w]=g*o[h+w]+_*o[l+w]+M*o[c+w]+b*o[u+w];return s}},va=class extends Hn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(i-e)/(n-e),u=1-h;for(let d=0;d!==a;++d)s[d]=o[l+d]*u+o[c+d]*h;return s}},_a=class extends Hn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},ba=class extends Hn{interpolate_(t,e,i,n){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(i-e)/(n-e),v=1-p;for(let m=0;m!==a;++m)s[m]=o[l+m]*v+o[c+m]*p;return s}let d=a*2,f=t-1;for(let p=0;p!==a;++p){let v=o[l+p],m=o[c+p],g=f*d+p*2,_=u[g],M=u[g+1],b=t*d+p*2,w=h[b],S=h[b+1],x=Sp(i,e,_,w,n);s[p]=Id(x,v,M,S,m)}return s}};function Id(r,t,e,i,n){let s=1-r;return s*s*s*t+3*s*s*r*e+3*s*r*r*i+r*r*r*n}function Mp(r,t,e,i,n){let s=1-r;return 3*s*s*(e-t)+6*s*r*(i-e)+3*r*r*(n-i)}function Sp(r,t,e,i,n){let s=(r-t)/(n-t);for(let o=0;o<8;o++){let a=Id(s,t,e,i,n)-r;if(Math.abs(a)<1e-10)break;let c=Mp(s,t,e,i,n);if(Math.abs(c)<1e-10)break;s=Math.max(0,Math.min(1,s-a/c))}return s}var Ai=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Os(e,this.TimeBufferType),this.values=Os(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Os(t.times,Array),values:Os(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n),Yo(t.settings)&&(i.settings={inTangents:Os(t.settings.inTangents,Array),outTangents:Os(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new _a(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new va(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new xa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ba(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Tr:e=this.InterpolantFactoryMethodDiscrete;break;case aa:e=this.InterpolantFactoryMethodLinear;break;case Ko:e=this.InterpolantFactoryMethodSmooth;break;case Rc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return qt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Tr;case this.InterpolantFactoryMethodLinear:return aa;case this.InterpolantFactoryMethodSmooth:return Ko;case this.InterpolantFactoryMethodBezier:return Rc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t;Yo(this.settings)&&(Fu(this.settings.inTangents,t),Fu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t;Yo(this.settings)&&(Ou(this.settings.inTangents,t),Ou(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,n=i.length,s=0,o=n-1;for(;s!==n&&i[s]<t;)++s;for(;o!==-1&&i[o]>e;)--o;if(++o,s!==0||o!==n){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Bt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,s=i.length;s===0&&(Bt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){Bt("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){Bt("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(n!==void 0&&Zf(n))for(let a=0,c=n.length;a!==c;++a){let l=n[a];if(isNaN(l)){Bt("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===Ko,s=t.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(n)c=!0;else{let u=a*i,d=u-i,f=u+i;for(let p=0;p!==i;++p){let v=e[u+p];if(v!==e[d+p]||v!==e[f+p]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*i,d=o*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++o}}if(s>0){t[o]=t[s];for(let a=s*i,c=o*i,l=0;l!==i;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,Yo(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Fu(r,t){for(let e=0,i=r.length;e!==i;e+=2)r[e]+=t}function Ou(r,t){for(let e=0,i=r.length;e!==i;e+=2)r[e]*=t}Ai.prototype.ValueTypeName="";Ai.prototype.TimeBufferType=Float32Array;Ai.prototype.ValueBufferType=Float32Array;Ai.prototype.DefaultInterpolation=aa;var Wn=class extends Ai{constructor(t,e,i){super(t,e,i)}};Wn.prototype.ValueTypeName="bool";Wn.prototype.ValueBufferType=Array;Wn.prototype.DefaultInterpolation=Tr;Wn.prototype.InterpolantFactoryMethodLinear=void 0;Wn.prototype.InterpolantFactoryMethodSmooth=void 0;var Ma=class extends Ai{constructor(t,e,i,n){super(t,e,i,n)}};Ma.prototype.ValueTypeName="color";var Sa=class extends Ai{constructor(t,e,i,n){super(t,e,i,n)}};Sa.prototype.ValueTypeName="number";var wa=class extends Hn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(n-e),l=t*a;for(let h=l+a;l!==h;l+=4)un.slerpFlat(s,0,o,l-a,o,l,c);return s}},Xr=class extends Ai{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new wa(this.times,this.values,this.getValueSize(),t)}};Xr.prototype.ValueTypeName="quaternion";Xr.prototype.InterpolantFactoryMethodSmooth=void 0;var qn=class extends Ai{constructor(t,e,i){super(t,e,i)}};qn.prototype.ValueTypeName="string";qn.prototype.ValueBufferType=Array;qn.prototype.DefaultInterpolation=Tr;qn.prototype.InterpolantFactoryMethodLinear=void 0;qn.prototype.InterpolantFactoryMethodSmooth=void 0;var Ta=class extends Ai{constructor(t,e,i,n){super(t,e,i,n)}};Ta.prototype.ValueTypeName="vector";var Aa=class{constructor(t,e,i){let n=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,s===!1&&n.onStart!==void 0&&n.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,n.onProgress!==void 0&&n.onProgress(h,o,a),o===a&&(s=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],p=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},kd=new Aa,Ea=class{constructor(t){this.manager=t!==void 0?t:kd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,s){i.load(t,n,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ea.DEFAULT_MATERIAL_NAME="__DEFAULT";var tr=class extends Fe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ht(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},$r=class extends tr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Fe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ht(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Ec=new ge,Bu=new H,zu=new H,Ra=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new zt(512,512),this.mapType=yi,this.map=null,this.mapPass=null,this.matrix=new ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Vn,this._frameExtents=new zt(1,1),this._viewportCount=1,this._viewports=[new Te(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Bu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Bu),zu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(zu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,n){Ec.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Ec,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,o=n?n.z/s.x:1,a=n?n.w/s.y:1,c=n?n.x/s.x:0,l=n?n.y/s.y:0;t.coordinateSystem===qs||t.reversedDepth?e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),e.multiply(Ec)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Jo=new H,jo=new un,on=new H,Yr=class extends Fe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=Fi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Jo,jo,on),on.x===1&&on.y===1&&on.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Jo,jo,on.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let n=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Jo,jo,on),on.x===1&&on.y===1&&on.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Jo,jo,on.set(1,1,1)).invert(),n}clone(){return new this.constructor().copy(this)}},Gn=new H,Gu=new zt,Vu=new zt,hi=class extends Yr{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=la*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(nc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return la*2*Math.atan(Math.tan(nc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Gn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Gn.x,Gn.y).multiplyScalar(-t/Gn.z),Gn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Gn.x,Gn.y).multiplyScalar(-t/Gn.z)}getViewSize(t,e){return this.getViewBounds(t,Gu,Vu),e.subVectors(Vu,Gu)}setViewOffset(t,e,i,n,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(nc*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,s=-.5*n,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*n/c,e-=o.offsetY*i/l,n*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Jr=class extends Yr{constructor(t=-1,e=1,i=1,n=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,s=i-t,o=i+t,a=n+e,c=n-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Lc=class extends Ra{constructor(){super(new Jr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},jr=class extends tr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Fe.DEFAULT_UP),this.updateMatrix(),this.target=new Fe,this.shadow=new Lc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},Zr=class extends tr{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var Bs=-90,zs=1,er=class extends Fe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new hi(Bs,zs,t,e);n.layers=this.layers,this.add(n);let s=new hi(Bs,zs,t,e);s.layers=this.layers,this.add(s);let o=new hi(Bs,zs,t,e);o.layers=this.layers,this.add(o);let a=new hi(Bs,zs,t,e);a.layers=this.layers,this.add(a);let c=new hi(Bs,zs,t,e);c.layers=this.layers,this.add(c);let l=new hi(Bs,zs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,s,o,a,c]=e;for(let l of e)this.remove(l);if(t===Fi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===qs)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(i,1,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(i,4,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),i.texture.mipmapsAutoUpdate=v,t.setRenderTarget(i,5,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Ca=class extends hi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var ch="\\[\\]\\.:\\/",wp=new RegExp("["+ch+"]","g"),hh="[^"+ch+"]",Tp="[^"+ch.replace("\\.","")+"]",Ap=/((?:WC+[\/:])*)/.source.replace("WC",hh),Ep=/(WCOD+)?/.source.replace("WCOD",Tp),Rp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hh),Cp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hh),Pp=new RegExp("^"+Ap+Ep+Rp+Cp+"$"),Ip=["material","materials","bones","map"],Zo=["__proto__","constructor","prototype"],Dc=class{constructor(t,e,i){let n=i||Ee.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,s=i.length;n!==s;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ee=class r{constructor(t,e,i){this.path=e,this.parsedPath=i||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,i):new r(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(wp,"")}static parseTrackName(t){let e=Pp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let s=i.nodeName.substring(n+1);Ip.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){qt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Zo.includes(i)||Zo.includes(e.objectIndex)||Zo.includes(n)||Zo.includes(s)){Bt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){Bt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Bt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Bt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Bt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Bt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Bt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){Bt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[n];if(o===void 0){let l=e.nodeName;Bt("PropertyBinding: Trying to update property for track: "+l+"."+n+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){Bt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Bt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}if(o[s]===void 0){Bt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=n;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ee.Composite=Dc;Ee.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ee.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ee.prototype.GetterByBindingType=[Ee.prototype._getValue_direct,Ee.prototype._getValue_array,Ee.prototype._getValue_arrayElement,Ee.prototype._getValue_toArray];Ee.prototype.SetterByBindingTypeAndVersioning=[[Ee.prototype._setValue_direct,Ee.prototype._setValue_direct_setNeedsUpdate,Ee.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_array,Ee.prototype._setValue_array_setNeedsUpdate,Ee.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_arrayElement,Ee.prototype._setValue_arrayElement_setNeedsUpdate,Ee.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_fromArray,Ee.prototype._setValue_fromArray_setNeedsUpdate,Ee.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var vv=new Float32Array(1);var Hu=new ge,Kr=class{constructor(t,e,i=0,n=1/0){this.ray=new Ks(t,e),this.near=i,this.far=n,this.camera=null,this.layers=new Ys,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Bt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Hu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Hu),this}intersectObject(t,e=!0,i=[]){return Nc(t,this,i,e),i.sort(Wu),i}intersectObjects(t,e=!0,i=[]){for(let n=0,s=t.length;n<s;n++)Nc(t[n],this,i,e);return i.sort(Wu),i}};function Wu(r,t){return r.distance-t.distance}function Nc(r,t,e,i){let n=!0;if(r.layers.test(t.layers)&&r.raycast(t,e)===!1&&(n=!1),n===!0&&i===!0){let s=r.children;for(let o=0,a=s.length;o<a;o++)Nc(s[o],t,e,!0)}}var gh=class gh{constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let s=this.elements;return s[0]=t,s[2]=e,s[1]=i,s[3]=n,this}};gh.prototype.isMatrix2=!0;var Uc=gh;function uh(r,t,e,i){let n=kp(i);switch(e){case eh:return r*t;case Fa:return r*t/n.components*n.byteLength;case Oa:return r*t/n.components*n.byteLength;case Yn:return r*t*2/n.components*n.byteLength;case Ba:return r*t*2/n.components*n.byteLength;case ih:return r*t*3/n.components*n.byteLength;case tn:return r*t*4/n.components*n.byteLength;case za:return r*t*4/n.components*n.byteLength;case io:case no:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case so:case ro:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Va:case Wa:return Math.max(r,16)*Math.max(t,8)/4;case Ga:case Ha:return Math.max(r,8)*Math.max(t,8)/2;case qa:case Xa:case Ya:case Ja:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case $a:case oo:case ja:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Za:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Ka:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case Qa:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case tl:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case el:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case il:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case nl:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case sl:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case rl:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case ol:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case al:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case ll:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case cl:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case hl:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case ul:case dl:case fl:return Math.ceil(r/4)*Math.ceil(t/4)*16;case pl:case ml:return Math.ceil(r/4)*Math.ceil(t/4)*8;case ao:case gl:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function kp(r){switch(r){case yi:case Zc:return{byteLength:1,components:1};case sr:case Kc:case Qi:return{byteLength:2,components:1};case Na:case Ua:return{byteLength:2,components:4};case Ki:case Da:case Ei:return{byteLength:4,components:1};case Qc:case th:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ia}}));typeof window!="undefined"&&(window.__THREE__?qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ia);function tf(){let r=null,t=!1,e=null,i=null;function n(s,o){i=r.requestAnimationFrame(n),e(s,o)}return{start:function(){t!==!0&&e!==null&&r!==null&&(i=r.requestAnimationFrame(n),t=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function Lp(r){let t=new WeakMap;function e(c,l){let h=c.array,u=c.usage,d=h.byteLength,f=r.createBuffer();r.bindBuffer(l,f),r.bufferData(l,h,u),c.onUploadCallback();let p;if(h instanceof Float32Array)p=r.FLOAT;else if(typeof Float16Array!="undefined"&&h instanceof Float16Array)p=r.HALF_FLOAT;else if(h instanceof Uint16Array)p=r.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=r.SHORT;else if(h instanceof Uint32Array)p=r.UNSIGNED_INT;else if(h instanceof Int32Array)p=r.INT;else if(h instanceof Int8Array)p=r.BYTE;else if(h instanceof Uint8Array)p=r.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:d}}function i(c,l,h){let u=l.array,d=l.updateRanges;if(r.bindBuffer(h,c),d.length===0)r.bufferSubData(h,0,u);else{d.sort(n);let f=0;for(let p=1;p<d.length;p++){let v=d[f],m=d[p];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++f,d[f]=m)}d.length=f+1;for(let p=0,v=d.length;p<v;p++){let m=d[p];r.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(c,l){return c.start-l.start}function s(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=t.get(c);l&&(r.deleteBuffer(l.buffer),t.delete(c))}function a(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let u=t.get(c);(!u||u.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=t.get(c);if(h===void 0)t.set(c,e(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,c,l),h.version=c.version}}return{get:s,remove:o,update:a}}var Dp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Np=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Up=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Fp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Op=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Bp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Gp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Vp=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Hp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Wp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Xp=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,$p=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Yp=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Jp=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,jp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Zp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Kp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Qp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,tm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,em=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,im=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,nm=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,sm=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,rm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,om=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,am=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,lm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cm="gl_FragColor = linearToOutputTexel( gl_FragColor );",hm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,um=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,dm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,fm=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,pm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,mm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,gm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ym=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,xm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,vm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_m=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,bm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Mm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Sm=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,wm=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Tm=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Am=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Em=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Rm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Cm=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Pm=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Im=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,km=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Lm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Dm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Nm=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Um=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Fm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Om=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,zm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Gm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Vm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Hm=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Xm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$m=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ym=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jm=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,jm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Km=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Qm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,t0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,e0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,i0=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,n0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,s0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,r0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,o0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,a0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,l0=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,c0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,h0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,u0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,d0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,f0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,p0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,m0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,g0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,y0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,x0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,v0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_0=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,b0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,M0=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,S0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,w0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,T0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,A0=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,E0=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,R0=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,C0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,P0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,I0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,k0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,L0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,D0=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,N0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,U0=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,F0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,O0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,B0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,z0=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,G0=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,V0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,H0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,W0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,q0=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,X0=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,$0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Y0=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,J0=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,j0=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Z0=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,K0=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Q0=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,tg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,eg=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ig=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ng=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,sg=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,rg=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,og=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ag=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,lg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,cg=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,hg=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ug=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,dg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,te={alphahash_fragment:Dp,alphahash_pars_fragment:Np,alphamap_fragment:Up,alphamap_pars_fragment:Fp,alphatest_fragment:Op,alphatest_pars_fragment:Bp,aomap_fragment:zp,aomap_pars_fragment:Gp,batching_pars_vertex:Vp,batching_vertex:Hp,begin_vertex:Wp,beginnormal_vertex:qp,bsdfs:Xp,iridescence_fragment:$p,bumpmap_pars_fragment:Yp,clipping_planes_fragment:Jp,clipping_planes_pars_fragment:jp,clipping_planes_pars_vertex:Zp,clipping_planes_vertex:Kp,color_fragment:Qp,color_pars_fragment:tm,color_pars_vertex:em,color_vertex:im,common:nm,defaultnormal_vertex:sm,displacementmap_pars_vertex:rm,displacementmap_vertex:om,emissivemap_fragment:am,emissivemap_pars_fragment:lm,colorspace_fragment:cm,colorspace_pars_fragment:hm,envmap_fragment:um,envmap_common_pars_fragment:dm,envmap_pars_fragment:fm,envmap_pars_vertex:pm,envmap_physical_pars_fragment:Tm,envmap_vertex:mm,fog_vertex:gm,fog_pars_vertex:ym,fog_fragment:xm,fog_pars_fragment:vm,gradientmap_pars_fragment:_m,lightmap_pars_fragment:bm,lights_lambert_fragment:Mm,lights_lambert_pars_fragment:Sm,lights_pars_begin:wm,lights_toon_fragment:Am,lights_toon_pars_fragment:Em,lights_phong_fragment:Rm,lights_phong_pars_fragment:Cm,lights_physical_fragment:Pm,lights_physical_pars_fragment:Im,lights_fragment_begin:km,lights_fragment_maps:Lm,lights_fragment_end:Dm,lightprobes_pars_fragment:Nm,logdepthbuf_fragment:Um,logdepthbuf_pars_fragment:Fm,logdepthbuf_pars_vertex:Om,logdepthbuf_vertex:Bm,map_fragment:zm,map_pars_fragment:Gm,map_particle_fragment:Vm,map_particle_pars_fragment:Hm,metalnessmap_fragment:Wm,metalnessmap_pars_fragment:qm,morphinstance_vertex:Xm,morphcolor_vertex:$m,morphnormal_vertex:Ym,morphtarget_pars_vertex:Jm,morphtarget_vertex:jm,normal_fragment_begin:Zm,normal_fragment_maps:Km,normal_pars_fragment:Qm,normal_pars_vertex:t0,normal_vertex:e0,normalmap_pars_fragment:i0,clearcoat_normal_fragment_begin:n0,clearcoat_normal_fragment_maps:s0,clearcoat_pars_fragment:r0,iridescence_pars_fragment:o0,opaque_fragment:a0,packing:l0,premultiplied_alpha_fragment:c0,project_vertex:h0,dithering_fragment:u0,dithering_pars_fragment:d0,roughnessmap_fragment:f0,roughnessmap_pars_fragment:p0,shadowmap_pars_fragment:m0,shadowmap_pars_vertex:g0,shadowmap_vertex:y0,shadowmask_pars_fragment:x0,skinbase_vertex:v0,skinning_pars_vertex:_0,skinning_vertex:b0,skinnormal_vertex:M0,specularmap_fragment:S0,specularmap_pars_fragment:w0,tonemapping_fragment:T0,tonemapping_pars_fragment:A0,transmission_fragment:E0,transmission_pars_fragment:R0,uv_pars_fragment:C0,uv_pars_vertex:P0,uv_vertex:I0,worldpos_vertex:k0,background_vert:L0,background_frag:D0,backgroundCube_vert:N0,backgroundCube_frag:U0,cube_vert:F0,cube_frag:O0,depth_vert:B0,depth_frag:z0,distance_vert:G0,distance_frag:V0,equirect_vert:H0,equirect_frag:W0,linedashed_vert:q0,linedashed_frag:X0,meshbasic_vert:$0,meshbasic_frag:Y0,meshlambert_vert:J0,meshlambert_frag:j0,meshmatcap_vert:Z0,meshmatcap_frag:K0,meshnormal_vert:Q0,meshnormal_frag:tg,meshphong_vert:eg,meshphong_frag:ig,meshphysical_vert:ng,meshphysical_frag:sg,meshtoon_vert:rg,meshtoon_frag:og,points_vert:ag,points_frag:lg,shadow_vert:cg,shadow_frag:hg,sprite_vert:ug,sprite_frag:dg},uo=class extends Ti{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new zr(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},n=new ri(5,5,5),s=new di({name:"CubemapFromEquirect",uniforms:fs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ke,blending:cs});s.uniforms.tEquirect.value=e;let o=new $t(n,s),a=e.minFilter;return e.minFilter===Zi&&(e.minFilter=Ze),new er(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,n);t.setRenderTarget(s)}},Sl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new er(1,10,null),this._boxMesh=new $t(new ri(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===In||t.mapping===$n?(this._cubemapMaterial===null&&(this._cubemapMaterial=Dd(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ld(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let n=this._boxMesh,s=this._cubeCamera;n.material=i,s.renderTarget=t,s.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),s.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Dd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ld(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function wl(r,t,e){return new uo(r,{minFilter:Zi,generateMipmaps:t,type:Qi,colorSpace:Ar,depthBuffer:e})}function or(r,t,e){return new di({name:r,uniforms:t,vertexShader:te.cube_vert,fragmentShader:e,side:Ke,blending:cs,depthTest:!1,depthWrite:!1})}function Ld(r){return or(r+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Dd(r){return or(r+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var fg=256,Nd=256,pg=512,vh=class{constructor(t){this._cubeMapGenerator=new Sl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let n=e*9-1,s=(n<0?Math.max(n+1,0):Math.pow(2,n))/64,o=Math.min(Math.max(xl(6/s),16),fg),a=Math.min(2*o,Nd),c=2/a,l=2/o,h=Math.max(Math.sqrt(Math.max(s*s-l*l/3-c*c/6,0)),.25*l);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=wl(o,!1,!1),i.texture.minFilter=Ze);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=mg());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,n=t.mapping===In||t.mapping===$n?e[0].width||e[0].image.width:e.width/8,s=Math.min(Math.max(xl(n),Nd),pg);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=wl(s,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function mg(){return or("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var vt={common:{diffuse:{value:new ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new zt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ht(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new ht(16777215)},opacity:{value:1},center:{value:new zt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},gn={basic:{uniforms:ai([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:ai([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new ht(0)},envMapIntensity:{value:1}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:ai([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new ht(0)},specular:{value:new ht(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:ai([vt.common,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.roughnessmap,vt.metalnessmap,vt.fog,vt.lights,{emissive:{value:new ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:ai([vt.common,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.gradientmap,vt.fog,vt.lights,{emissive:{value:new ht(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:ai([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:ai([vt.points,vt.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:ai([vt.common,vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:ai([vt.common,vt.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:ai([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:ai([vt.sprite,vt.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distance:{uniforms:ai([vt.common,vt.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distance_vert,fragmentShader:te.distance_frag},shadow:{uniforms:ai([vt.lights,vt.fog,{color:{value:new ht(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};gn.physical={uniforms:ai([gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new zt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Yt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new zt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new ht(0)},specularColor:{value:new ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new zt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};var bl={r:0,b:0,g:0},gg=new ge,ef=new Yt;ef.set(-1,0,0,0,1,0,0,0,1);function yg(r,t,e,i,n,s){let o=new ht(0),a=n===!0?0:1,c,l,h=null,u=0,d=null,f=new WeakMap,p=null;function v(w){let S=w.isScene===!0?w.background:null;if(S&&S.isTexture){let x=S.mapping;(x===In||x===$n||x===to||x===eo)&&w.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=m(w):S=t.get(S)}return S}function m(w){let S=w.background,x=f.get(w);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(w,x));let A=w.backgroundBlurriness;if(x.texture!==S||x.version!==S.pmremVersion||x.blurriness!==A){let L=S.image;if(!(L&&(S.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;p===null&&(p=new vh(r)),x.renderTarget=p.fromTexture(S,A,x.renderTarget),x.texture!==S&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),S.addEventListener("dispose",x.onTextureDispose),x.texture=S),x.version=S.pmremVersion,x.blurriness=A}return x.renderTarget.texture}function g(w){let S=!1,x=v(w);x===null?M(o,a):x&&x.isColor&&(M(x,1),S=!0);let A=r.xr.getEnvironmentBlendMode();A==="additive"?e.buffers.color.setClear(0,0,0,1,s):A==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(r.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function _(w,S){let x=v(S);x&&x.isCubeTexture?(l===void 0&&(l=new $t(new ri(1,1,1),new di({name:"BackgroundCubeMaterial",uniforms:fs(gn.backgroundCube.uniforms),vertexShader:gn.backgroundCube.vertexShader,fragmentShader:gn.backgroundCube.fragmentShader,side:Ke,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(A,L,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=x,l.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(gg.makeRotationFromEuler(S.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(ef),l.material.toneMapped=oe.getTransfer(x.colorSpace)!==me,(h!==x||u!==x.version||d!==r.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,d=r.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new $t(new Bi(2,2),new di({name:"BackgroundMaterial",uniforms:fs(gn.background.uniforms),vertexShader:gn.background.vertexShader,fragmentShader:gn.background.fragmentShader,side:Xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=oe.getTransfer(x.colorSpace)!==me,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||d!==r.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,d=r.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function M(w,S){w.getRGB(bl,lh(r)),e.buffers.color.setClear(bl.r,bl.g,bl.b,S,s)}function b(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(w,S=1){o.set(w),a=S,M(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(w){a=w,M(o,a)},render:g,addToRenderList:_,dispose:b}}function xg(r,t){let e=r.getParameter(r.MAX_VERTEX_ATTRIBS),i={},n=d(null),s=n,o=!1;function a(k,N,I,U,R){let z=!1,O=u(k,U,I,N);s!==O&&(s=O,l(s.object)),z=f(k,U,I,R),z&&p(k,U,I,R),R!==null&&t.update(R,r.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,b(k,N,I,U),R!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(R).buffer))}function c(){return r.createVertexArray()}function l(k){return r.bindVertexArray(k)}function h(k){return r.deleteVertexArray(k)}function u(k,N,I,U){let R=U.wireframe===!0,z=i[N.id];z===void 0&&(z={},i[N.id]=z);let O=k.isInstancedMesh===!0?k.id:0,j=z[O];j===void 0&&(j={},z[O]=j);let V=j[I.id];V===void 0&&(V={},j[I.id]=V);let W=V[R];return W===void 0&&(W=d(c()),V[R]=W),W}function d(k){let N=[],I=[],U=[];for(let R=0;R<e;R++)N[R]=0,I[R]=0,U[R]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:I,attributeDivisors:U,object:k,attributes:{},index:null}}function f(k,N,I,U){let R=s.attributes,z=N.attributes,O=0,j=I.getAttributes();for(let V in j)if(j[V].location>=0){let K=R[V],st=z[V];if(st===void 0&&(V==="instanceMatrix"&&k.instanceMatrix&&(st=k.instanceMatrix),V==="instanceColor"&&k.instanceColor&&(st=k.instanceColor)),K===void 0||K.attribute!==st||st&&K.data!==st.data)return!0;O++}return s.attributesNum!==O||s.index!==U}function p(k,N,I,U){let R={},z=N.attributes,O=0,j=I.getAttributes();for(let V in j)if(j[V].location>=0){let K=z[V];K===void 0&&(V==="instanceMatrix"&&k.instanceMatrix&&(K=k.instanceMatrix),V==="instanceColor"&&k.instanceColor&&(K=k.instanceColor));let st={};st.attribute=K,K&&K.data&&(st.data=K.data),R[V]=st,O++}s.attributes=R,s.attributesNum=O,s.index=U}function v(){let k=s.newAttributes;for(let N=0,I=k.length;N<I;N++)k[N]=0}function m(k){g(k,0)}function g(k,N){let I=s.newAttributes,U=s.enabledAttributes,R=s.attributeDivisors;I[k]=1,U[k]===0&&(r.enableVertexAttribArray(k),U[k]=1),R[k]!==N&&(r.vertexAttribDivisor(k,N),R[k]=N)}function _(){let k=s.newAttributes,N=s.enabledAttributes;for(let I=0,U=N.length;I<U;I++)N[I]!==k[I]&&(r.disableVertexAttribArray(I),N[I]=0)}function M(k,N,I,U,R,z,O){O===!0?r.vertexAttribIPointer(k,N,I,R,z):r.vertexAttribPointer(k,N,I,U,R,z)}function b(k,N,I,U){v();let R=U.attributes,z=I.getAttributes(),O=N.defaultAttributeValues;for(let j in z){let V=z[j];if(V.location>=0){let W=R[j];if(W===void 0&&(j==="instanceMatrix"&&k.instanceMatrix&&(W=k.instanceMatrix),j==="instanceColor"&&k.instanceColor&&(W=k.instanceColor)),W!==void 0){let K=W.normalized,st=W.itemSize,Et=t.get(W);if(Et===void 0)continue;let $=Et.buffer,lt=Et.type,At=Et.bytesPerElement,Ft=lt===r.INT||lt===r.UNSIGNED_INT||W.gpuType===Da;if(W.isInterleavedBufferAttribute){let dt=W.data,kt=dt.isInterleavedBuffer===!0?dt.stride:dt.itemSize,ue=W.offset;if(dt.isInstancedInterleavedBuffer||dt.isInstancedBufferAttribute){for(let Ot=0;Ot<V.locationSize;Ot++)g(V.location+Ot,dt.meshPerAttribute);k.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let Ot=0;Ot<V.locationSize;Ot++)m(V.location+Ot);r.bindBuffer(r.ARRAY_BUFFER,$);for(let Ot=0;Ot<V.locationSize;Ot++)M(V.location+Ot,st/V.locationSize,lt,K,kt*At,(ue+st/V.locationSize*Ot)*At,Ft)}else{if(W.isInstancedBufferAttribute){for(let dt=0;dt<V.locationSize;dt++)g(V.location+dt,W.meshPerAttribute);k.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let dt=0;dt<V.locationSize;dt++)m(V.location+dt);r.bindBuffer(r.ARRAY_BUFFER,$);for(let dt=0;dt<V.locationSize;dt++)M(V.location+dt,st/V.locationSize,lt,K,st*At,st/V.locationSize*dt*At,Ft)}}else if(O!==void 0){let K=O[j];if(K!==void 0)switch(K.length){case 2:r.vertexAttrib2fv(V.location,K);break;case 3:r.vertexAttrib3fv(V.location,K);break;case 4:r.vertexAttrib4fv(V.location,K);break;default:r.vertexAttrib1fv(V.location,K)}}}}_()}function w(){L();for(let k in i){let N=i[k];for(let I in N){let U=N[I];for(let R in U){let z=U[R];for(let O in z)h(z[O].object),delete z[O];delete U[R]}}delete i[k]}}function S(k){if(i[k.id]===void 0)return;let N=i[k.id];for(let I in N){let U=N[I];for(let R in U){let z=U[R];for(let O in z)h(z[O].object),delete z[O];delete U[R]}}delete i[k.id]}function x(k){for(let N in i){let I=i[N];for(let U in I){let R=I[U];if(R[k.id]===void 0)continue;let z=R[k.id];for(let O in z)h(z[O].object),delete z[O];delete R[k.id]}}}function A(k){for(let N in i){let I=i[N],U=k.isInstancedMesh===!0?k.id:0,R=I[U];if(R!==void 0){for(let z in R){let O=R[z];for(let j in O)h(O[j].object),delete O[j];delete R[z]}delete I[U],Object.keys(I).length===0&&delete i[N]}}}function L(){C(),o=!0,s!==n&&(s=n,l(s.object))}function C(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:a,reset:L,resetDefaultState:C,dispose:w,releaseStatesOfGeometry:S,releaseStatesOfObject:A,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function vg(r,t,e){let i;function n(c){i=c}function s(c,l){r.drawArrays(i,c,l),e.update(l,i,1)}function o(c,l,h){h!==0&&(r.drawArraysInstanced(i,c,l,h),e.update(l,i,h))}function a(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,h);let d=0;for(let f=0;f<h;f++)d+=l[f];e.update(d,i,1)}this.setMode=n,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function _g(r,t,e,i){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");n=r.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function o(x){return!(x!==tn&&i.convert(x)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let A=x===Qi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==yi&&x!==Ei&&!A&&i.convert(x)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(qt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&qt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&qt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),p=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),g=r.getParameter(r.MAX_VERTEX_ATTRIBS),_=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),M=r.getParameter(r.MAX_VARYING_VECTORS),b=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),w=r.getParameter(r.MAX_SAMPLES),S=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:b,maxSamples:w,samples:S}}function bg(r){let t=this,e=null,i=0,n=!1,s=!1,o=new wi,a=new Yt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||n;return n=d,i=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,g=r.get(u);if(!n||p===null||p.length===0||s&&!m)s?h(null):l();else{let _=s?0:i,M=_*4,b=g.clippingState||null;c.value=b,b=h(p,d,M,f);for(let w=0;w!==M;++w)b[w]=e[w];g.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,p){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=c.value,p!==!0||m===null){let g=f+v*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let M=0,b=f;M!==v;++M,b+=4)o.copy(u[M]).applyMatrix4(_,a),o.normal.toArray(m,b),m[b+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}var Ud=256,Mg=3,Sg=20,nf=256,sf=16,wg=3,Tg=new H,Ag=new ht,Tl=class r{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Sl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,s={}){let{size:o=256,position:a=Tg}=s,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,d=c.autoClearColor,f=c.autoClearDepth,p=c.autoClearStencil,v=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,v===null&&(t.background=c.getClearColor(Ag));let m=new er(i,n,h);return m.position.copy(a),m.update(c,t),c.autoClear=u,c.autoClearColor=d,c.autoClearDepth=f,c.autoClearStencil=p,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Ud,xl(t))}_fromTexture(t,e){t.mapping===In||t.mapping===$n?this._setSize(t.image.length===0?Ud:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=wl(t,!1,!1),i=Math.log2(t)-Mg;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=wl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Eg(),this._integrationMaterial=Rg());let e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/sf);for(let o=0;o<=i;o++){let a=r.lodToRoughness(o,i);if(o>i-wg)s.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let c=a>0?Math.log2(e)+.5*Math.log2(6/(nf*Math.pow(a,4)))+.5:0;n.roughness.value=a,n.lodBias.value=c,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Cg());let i=this._blurMaterial,n=i.uniforms,s=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=s.texture,this._cubeMapGenerator.render(t,0,i),n.envMap.value=t.texture,this._cubeMapGenerator.render(s,0,i)}};function Eg(){return or("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${nf}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Rg(){return or("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:sf}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Cg(){return or("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Sg}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Pg(r){let t=new WeakMap,e=new WeakMap,i=null;function n(d,f=!1){return d==null?null:f?o(d):s(d)}function s(d){if(d&&d.isTexture){let f=d.mapping;if(f===to||f===eo)if(t.has(d)){let p=t.get(d).texture;return a(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let v=new uo(p.height);return v.fromEquirectangularTexture(r,d),t.set(d,v),d.addEventListener("dispose",l),a(v.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===to||f===eo,v=f===In||f===$n;if(p||v){let m=e.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return i===null&&(i=new Tl(r)),m=p?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let _=d.image;return p&&_&&_.height>0||v&&_&&c(_)?(i===null&&(i=new Tl(r)),m=p?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function a(d,f){return f===to?d.mapping=In:f===eo&&(d.mapping=$n),d}function c(d){let f=0,p=6;for(let v=0;v<p;v++)d[v]!==void 0&&f++;return f===p}function l(d){let f=d.target;f.removeEventListener("dispose",l);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:u}}function Ig(r){let t={};function e(i){if(t[i]!==void 0)return t[i];let n=r.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&ln("WebGLRenderer: "+i+" extension not supported."),n}}}function kg(r,t,e,i){let n={},s=new WeakMap,o=new FinalizationRegistry(p=>delete n[p]);function a(p){c(p.target)}function c(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete n[p.id],o.unregister(p);let v=s.get(p);v&&(t.remove(v),s.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function l(p,v){return n[v.id]!==void 0||(v.addEventListener("dispose",a),n[v.id]=new WeakRef(v),o.register(v,v.id,v),e.memory.geometries++),v}function h(p){let v=p.attributes;for(let m in v)t.update(v[m],r.ARRAY_BUFFER)}function u(p){let v=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let _=v!==null?v.count:m.count-1,M=m.count>=65535?Dr:Lr,b=new M(Math.ceil(_/3)*6,1),w=b.array;if(v!==null){let x=v.array;g=v.version;for(let A=0,L=0;A<_;A+=3){let C=x[A+0],k=x[A+1],N=x[A+2];w[L++]=C,w[L++]=k,w[L++]=k,w[L++]=N,w[L++]=N,w[L++]=C}}else{g=m.version;for(let x=0,A=0;x<_;x+=3){let L=x+0,C=x+1,k=x+2;w[A++]=L,w[A++]=C,w[A++]=C,w[A++]=k,w[A++]=k,w[A++]=L}}b.version=g;let S=s.get(p);S&&t.remove(S),s.set(p,b)}function d(p){let v=s.get(p);if(v){let m=p.index;m!==null&&v.version<m.version&&u(p)}else u(p);return s.get(p)}function f(){for(let p in n){let v=n[p].deref();v!==void 0&&c(v)}}return{get:l,update:h,getWireframeAttribute:d,dispose:f}}function Lg(r,t,e){let i;function n(u){i=u}let s,o;function a(u){s=u.type,o=u.bytesPerElement}function c(u,d){r.drawElements(i,d,s,u*o),e.update(d,i,1)}function l(u,d,f){f!==0&&(r.drawElementsInstanced(i,d,s,u*o,f),e.update(d,i,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,u,0,f);let v=0;for(let m=0;m<f;m++)v+=d[m];e.update(v,i,1)}this.setMode=n,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function Dg(r){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(e.calls++,o){case r.TRIANGLES:e.triangles+=a*(s/3);break;case r.LINES:e.lines+=a*(s/2);break;case r.LINE_STRIP:e.lines+=a*(s-1);break;case r.LINE_LOOP:e.lines+=a*s;break;case r.POINTS:e.points+=a*s;break;default:Bt("WebGLInfo: Unknown draw mode:",o);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function Ng(r,t,e){let i=new WeakMap,n=new Te;function s(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let L=function(){x.dispose(),i.delete(a),a.removeEventListener("dispose",L)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],M=0;f===!0&&(M=1),p===!0&&(M=2),v===!0&&(M=3);let b=a.attributes.position.count*M,w=1;b>t.maxTextureSize&&(w=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let S=new Float32Array(b*w*4*u),x=new Pr(S,b,w,u);x.type=Ei,x.needsUpdate=!0;let A=M*4;for(let C=0;C<u;C++){let k=m[C],N=g[C],I=_[C],U=b*w*4*C;for(let R=0;R<k.count;R++){let z=R*A;f===!0&&(n.fromBufferAttribute(k,R),S[U+z+0]=n.x,S[U+z+1]=n.y,S[U+z+2]=n.z,S[U+z+3]=0),p===!0&&(n.fromBufferAttribute(N,R),S[U+z+4]=n.x,S[U+z+5]=n.y,S[U+z+6]=n.z,S[U+z+7]=0),v===!0&&(n.fromBufferAttribute(I,R),S[U+z+8]=n.x,S[U+z+9]=n.y,S[U+z+10]=n.z,S[U+z+11]=I.itemSize===4?n.w:1)}}d={count:u,texture:x,size:new zt(b,w)},i.set(a,d),a.addEventListener("dispose",L)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(r,"morphTexture",o.morphTexture,e);else{let f=0;for(let v=0;v<l.length;v++)f+=l[v];let p=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(r,"morphTargetBaseInfluence",p),c.getUniforms().setValue(r,"morphTargetInfluences",l)}c.getUniforms().setValue(r,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}return{update:s}}function Ug(r,t,e,i,n){let s=new WeakMap;function o(l){let h=n.render.frame,u=l.geometry,d=t.get(l,u);if(s.get(d)!==h&&(t.update(d),s.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),s.get(l)!==h&&(e.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,r.ARRAY_BUFFER),s.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==h&&(f.update(),s.set(f,h))}return d}function a(){s=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var Fg={[Vc]:"LINEAR_TONE_MAPPING",[Hc]:"REINHARD_TONE_MAPPING",[Wc]:"CINEON_TONE_MAPPING",[qc]:"ACES_FILMIC_TONE_MAPPING",[$c]:"AGX_TONE_MAPPING",[Yc]:"NEUTRAL_TONE_MAPPING",[Xc]:"CUSTOM_TONE_MAPPING"};function Og(r,t,e,i,n,s){let o=new Ti(t,e,{type:r,depthBuffer:n,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,h=new He;h.setAttribute("position",new ve([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ve([0,2,0,0,2,0],2));let u=new ma({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new $t(h,u),f=new Jr(-1,1,1,-1,0,1),p=null,v=null,m=!1,g,_=null,M=[],b=!1,w=performance.now();this.setSize=function(S,x){o.setSize(S,x),a!==null&&a.setSize(S,x),c!==null&&c.setSize(S,x);for(let A=0;A<M.length;A++){let L=M[A];L.setSize&&L.setSize(S,x)}},this.setEffects=function(S){M=S,b=M.length>0&&M[0].isRenderPass===!0;let x=o.width,A=o.height;M.length>0&&a===null&&(a=new Ti(x,A,{type:Qi,depthBuffer:!1,stencilBuffer:!1}),c=new Ti(x,A,{type:Qi,depthBuffer:!1,stencilBuffer:!1}));let L=n===!0&&M.some(C=>C.needsDepthTexture===!0);L!==(o.depthTexture!==null)&&(L===!0&&l===null&&(l=new Pn(x,A),s===!0&&(l.format=pn,l.type=us)),o.dispose(),o.depthTexture=L?l:null,o.resolveDepthBuffer=L,o.storeMultisampledDepthBuffer=L);for(let C=0;C<M.length;C++){let k=M[C];k.setSize&&k.setSize(x,A),L&&k.needsDepthTexture===!0&&k.setDepthTexture&&k.setDepthTexture(l)}},this.begin=function(S,x){if(m||S.toneMapping===zi&&M.length===0)return!1;if(_=x,x!==null){let A=x.width,L=x.height;(o.width!==A||o.height!==L)&&this.setSize(A,L)}return b===!1&&S.setRenderTarget(o),g=S.toneMapping,S.toneMapping=zi,!0},this.hasRenderPass=function(){return b},this.end=function(S){S.toneMapping=g,m=!0;let x=performance.now(),A=(x-w)/1e3;w=x;let L=o,C=a;for(let k=0;k<M.length;k++){let N=M[k];N.enabled!==!1&&(N.render(S,C,L,A),N.needsSwap!==!1&&(L=C,C=C===a?c:a))}if(p!==S.outputColorSpace||v!==S.toneMapping){p=S.outputColorSpace,v=S.toneMapping,u.defines={},oe.getTransfer(p)===me&&(u.defines.SRGB_TRANSFER="");let k=Fg[v];k&&(u.defines[k]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=L.texture,S.setRenderTarget(_),S.render(d,f),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var rf=new ui,of=new Pn(1,1),af=new Gr(1),lf=new Pr,cf=new ua,hf=new zr,Fd=[],Od=[],Bd=new Float32Array(16),zd=new Float32Array(9),Gd=new Float32Array(4);function ar(r,t,e){let i=r[0];if(i<=0||i>0)return r;let n=t*e,s=Fd[n];if(s===void 0&&(s=new Float32Array(n),Fd[n]=s),t!==0){i.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,r[o].toArray(s,a)}return s}function $e(r,t){if(r.length!==t.length)return!1;for(let e=0,i=r.length;e<i;e++)if(r[e]!==t[e])return!1;return!0}function Ye(r,t){for(let e=0,i=t.length;e<i;e++)r[e]=t[e]}function El(r,t){let e=Od[t];e===void 0&&(e=new Int32Array(t),Od[t]=e);for(let i=0;i!==t;++i)e[i]=r.allocateTextureUnit();return e}function Bg(r,t){let e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function zg(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;r.uniform2fv(this.addr,t),Ye(e,t)}}function Gg(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if($e(e,t))return;r.uniform3fv(this.addr,t),Ye(e,t)}}function Vg(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;r.uniform4fv(this.addr,t),Ye(e,t)}}function Hg(r,t){let e=this.cache,i=t.elements;if(i===void 0){if($e(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),Ye(e,t)}else{if($e(e,i))return;Gd.set(i),r.uniformMatrix2fv(this.addr,!1,Gd),Ye(e,i)}}function Wg(r,t){let e=this.cache,i=t.elements;if(i===void 0){if($e(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),Ye(e,t)}else{if($e(e,i))return;zd.set(i),r.uniformMatrix3fv(this.addr,!1,zd),Ye(e,i)}}function qg(r,t){let e=this.cache,i=t.elements;if(i===void 0){if($e(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),Ye(e,t)}else{if($e(e,i))return;Bd.set(i),r.uniformMatrix4fv(this.addr,!1,Bd),Ye(e,i)}}function Xg(r,t){let e=this.cache;t=Number(t),e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function $g(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;r.uniform2iv(this.addr,t),Ye(e,t)}}function Yg(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($e(e,t))return;r.uniform3iv(this.addr,t),Ye(e,t)}}function Jg(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;r.uniform4iv(this.addr,t),Ye(e,t)}}function jg(r,t){let e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function Zg(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;r.uniform2uiv(this.addr,t),Ye(e,t)}}function Kg(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($e(e,t))return;r.uniform3uiv(this.addr,t),Ye(e,t)}}function Qg(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;r.uniform4uiv(this.addr,t),Ye(e,t)}}function Rl(r){return r.version===0&&(r.compareFunction=rh,r.needsUpdate=!0),r}function ty(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let s;this.type===r.SAMPLER_2D_SHADOW?s=Rl(of):s=rf,e.setTexture2D(t||s,n)}function ey(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||cf,n)}function iy(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let s;this.type===r.SAMPLER_CUBE_SHADOW?s=Rl(af):s=hf,e.setTextureCube(t||s,n)}function ny(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||lf,n)}function sy(r){switch(r){case 5126:return Bg;case 35664:return zg;case 35665:return Gg;case 35666:return Vg;case 35674:return Hg;case 35675:return Wg;case 35676:return qg;case 5124:case 35670:return Xg;case 35667:case 35671:return $g;case 35668:case 35672:return Yg;case 35669:case 35673:return Jg;case 5125:return jg;case 36294:return Zg;case 36295:return Kg;case 36296:return Qg;case 35678:case 36198:case 36298:case 36306:case 35682:return ty;case 35679:case 36299:case 36307:return ey;case 35680:case 36300:case 36308:case 36293:return iy;case 36289:case 36303:case 36311:case 36292:return ny}}function ry(r,t){r.uniform1fv(this.addr,t)}function oy(r,t){let e=ar(t,this.size,2);r.uniform2fv(this.addr,e)}function ay(r,t){let e=ar(t,this.size,3);r.uniform3fv(this.addr,e)}function ly(r,t){let e=ar(t,this.size,4);r.uniform4fv(this.addr,e)}function cy(r,t){let e=ar(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function hy(r,t){let e=ar(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function uy(r,t){let e=ar(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function dy(r,t){r.uniform1iv(this.addr,t)}function fy(r,t){r.uniform2iv(this.addr,t)}function py(r,t){r.uniform3iv(this.addr,t)}function my(r,t){r.uniform4iv(this.addr,t)}function gy(r,t){r.uniform1uiv(this.addr,t)}function yy(r,t){r.uniform2uiv(this.addr,t)}function xy(r,t){r.uniform3uiv(this.addr,t)}function vy(r,t){r.uniform4uiv(this.addr,t)}function _y(r,t,e){let i=this.cache,n=t.length,s=El(e,n);$e(i,s)||(r.uniform1iv(this.addr,s),Ye(i,s));let o;this.type===r.SAMPLER_2D_SHADOW?o=Rl(of):o=rf;for(let a=0;a!==n;++a)e.setTexture2D(t[a]||o,s[a])}function by(r,t,e){let i=this.cache,n=t.length,s=El(e,n);$e(i,s)||(r.uniform1iv(this.addr,s),Ye(i,s));for(let o=0;o!==n;++o)e.setTexture3D(t[o]||cf,s[o])}function My(r,t,e){let i=this.cache,n=t.length,s=El(e,n);$e(i,s)||(r.uniform1iv(this.addr,s),Ye(i,s));let o;this.type===r.SAMPLER_CUBE_SHADOW?o=Rl(af):o=hf;for(let a=0;a!==n;++a)e.setTextureCube(t[a]||o,s[a])}function Sy(r,t,e){let i=this.cache,n=t.length,s=El(e,n);$e(i,s)||(r.uniform1iv(this.addr,s),Ye(i,s));for(let o=0;o!==n;++o)e.setTexture2DArray(t[o]||lf,s[o])}function wy(r){switch(r){case 5126:return ry;case 35664:return oy;case 35665:return ay;case 35666:return ly;case 35674:return cy;case 35675:return hy;case 35676:return uy;case 5124:case 35670:return dy;case 35667:case 35671:return fy;case 35668:case 35672:return py;case 35669:case 35673:return my;case 5125:return gy;case 36294:return yy;case 36295:return xy;case 36296:return vy;case 35678:case 36198:case 36298:case 36306:case 35682:return _y;case 35679:case 36299:case 36307:return by;case 35680:case 36300:case 36308:case 36293:return My;case 36289:case 36303:case 36311:case 36292:return Sy}}var _h=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=sy(e.type)}},bh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=wy(e.type)}},Mh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let s=0,o=n.length;s!==o;++s){let a=n[s];a.setValue(t,e[a.id],i)}}},yh=/(\w+)(\])?(\[|\.)?/g;function Vd(r,t){r.seq.push(t),r.map[t.id]=t}function Ty(r,t,e){let i=r.name,n=i.length;for(yh.lastIndex=0;;){let s=yh.exec(i),o=yh.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===n){Vd(e,l===void 0?new _h(a,r,t):new bh(a,r,t));break}else{let u=e.map[a];u===void 0&&(u=new Mh(a),Vd(e,u)),e=u}}}var rr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);Ty(a,c,this)}let n=[],s=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(o):s.push(o);n.length>0&&(this.seq=n.concat(s))}setValue(t,e,i,n){let s=this.map[e];s!==void 0&&s.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let s=0,o=e.length;s!==o;++s){let a=e[s],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,s=t.length;n!==s;++n){let o=t[n];o.id in e&&i.push(o)}return i}};function Hd(r,t,e){let i=r.createShader(t);return r.shaderSource(i,e),r.compileShader(i),i}var Ay=37297,Ey=0;function Ry(r,t){let e=r.split(`
`),i=[],n=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=n;o<s;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Wd=new Yt;function Cy(r){oe._getMatrix(Wd,oe.workingColorSpace,r);let t=`mat3( ${Wd.elements.map(e=>e.toFixed(4))} )`;switch(oe.getTransfer(r)){case Er:return[t,"LinearTransferOETF"];case me:return[t,"sRGBTransferOETF"];default:return qt("WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function qd(r,t,e){let i=r.getShaderParameter(t,r.COMPILE_STATUS),s=(r.getShaderInfoLog(t)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+Ry(r.getShaderSource(t),a)}else return s}function Py(r,t){let e=Cy(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Iy={[Vc]:"Linear",[Hc]:"Reinhard",[Wc]:"Cineon",[qc]:"ACESFilmic",[$c]:"AgX",[Yc]:"Neutral",[Xc]:"Custom"};function ky(r,t){let e=Iy[t];return e===void 0?(qt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ml=new H;function Ly(){oe.getLuminanceCoefficients(Ml);let r=Ml.x.toFixed(4),t=Ml.y.toFixed(4),e=Ml.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Dy(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ho).join(`
`)}function Ny(r){let t=[];for(let e in r){let i=r[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Uy(r,t){let e={},i=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let s=r.getActiveAttrib(t,n),o=s.name,a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:r.getAttribLocation(t,o),locationSize:a}}return e}function ho(r){return r!==""}function Xd(r,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function $d(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Fy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sh(r){return r.replace(Fy,Oy)}function Oy(r,t){let e=te[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Sh(e)}var By=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yd(r){return r.replace(By,zy)}function zy(r,t,e,i){let n="";for(let s=parseInt(t);s<parseInt(e);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function Jd(r){let t=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Gy={[Qr]:"SHADOWMAP_TYPE_PCF",[ir]:"SHADOWMAP_TYPE_VSM"};function Vy(r){return Gy[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Hy={[$n]:"ENVMAP_MODE_REFRACTION"};function Wy(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":Hy[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}var qy={[ka]:"ENVMAP_BLENDING_MULTIPLY",[dd]:"ENVMAP_BLENDING_MIX",[fd]:"ENVMAP_BLENDING_ADD"};function Xy(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":qy[r.combine]||"ENVMAP_BLENDING_NONE"}function $y(r,t,e,i){let n=r.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,c=Vy(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Wy(e),u=Xy(e),d=Dy(e),f=Ny(s),p=n.createProgram(),v,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(ho).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(ho).join(`
`),m.length>0&&(m+=`
`)):(v=[Jd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ho).join(`
`),m=[Jd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==zi?"#define TONE_MAPPING":"",e.toneMapping!==zi?te.tonemapping_pars_fragment:"",e.toneMapping!==zi?ky("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,Py("linearToOutputTexel",e.outputColorSpace),Ly(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ho).join(`
`)),o=Sh(o),o=Xd(o,e),o=$d(o,e),a=Sh(a),a=Xd(a,e),a=$d(a,e),o=Yd(o),a=Yd(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===ah?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ah?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=g+v+o,M=g+m+a,b=Hd(n,n.VERTEX_SHADER,_),w=Hd(n,n.FRAGMENT_SHADER,M);n.attachShader(p,b),n.attachShader(p,w),e.index0AttributeName!==void 0?n.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(p,0,"position"),n.linkProgram(p);function S(C){if(r.debug.checkShaderErrors){let k=n.getProgramInfoLog(p)||"",N=n.getShaderInfoLog(b)||"",I=n.getShaderInfoLog(w)||"",U=k.trim(),R=N.trim(),z=I.trim(),O=!0,j=!0;if(n.getProgramParameter(p,n.LINK_STATUS)===!1)if(O=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(n,p,b,w);else{let V=qd(n,b,"vertex"),W=qd(n,w,"fragment");Bt("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(p,n.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+U+`
`+V+`
`+W)}else U!==""?qt("WebGLProgram: Program Info Log:",U):(R===""||z==="")&&(j=!1);j&&(C.diagnostics={runnable:O,programLog:U,vertexShader:{log:R,prefix:v},fragmentShader:{log:z,prefix:m}})}n.deleteShader(b),n.deleteShader(w),x=new rr(n,p),A=Uy(n,p)}let x;this.getUniforms=function(){return x===void 0&&S(this),x};let A;this.getAttributes=function(){return A===void 0&&S(this),A};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=n.getProgramParameter(p,Ay)),L},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ey++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=b,this.fragmentShader=w,this}var Yy=0,wh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Th(t),e.set(t,i)),i}},Th=class{constructor(t){this.id=Yy++,this.code=t,this.usedTimes=0}};function Jy(r){return r===Yn||r===oo||r===ao}function jy(r,t,e,i,n,s){let o=new Ys,a=new wh,c=new Set,l=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return c.add(x),x===0?"uv":`uv${x}`}function p(x,A,L,C,k,N){let I=C.fog,U=k.geometry,R=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?C.environment:null,z=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,O=t.get(x.envMap||R,z),j=d[x.type],V=i.precision;x.precision!==null&&(V=i.getMaxPrecision(x.precision),V!==x.precision&&qt("WebGLProgram.getParameters:",x.precision,"not supported, using",V,"instead."));let W=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,K=W!==void 0?W.length:0,st=0;U.morphAttributes.position!==void 0&&(st=1),U.morphAttributes.normal!==void 0&&(st=2),U.morphAttributes.color!==void 0&&(st=3);let Et,$,lt,At;if(j){let bt=gn[j];Et=bt.vertexShader,$=bt.fragmentShader}else{Et=x.vertexShader,$=x.fragmentShader;let bt=a.getVertexShaderStage(x),Kt=a.getFragmentShaderStage(x);a.update(x,bt,Kt),lt=bt.id,At=Kt.id}let Ft=r.getRenderTarget(),dt=r.state.buffers.depth.getReversed(),kt=k.isInstancedMesh===!0,ue=k.isBatchedMesh===!0,Ot=!!x.map,ce=!!x.matcap,_e=!!O,ee=_e&&O.isPMREMTexture===!0,Oe=!!x.aoMap,Re=!!x.lightMap,Qe=!!x.bumpMap&&x.wireframe===!1,be=!!x.normalMap,pi=!!x.displacementMap,Be=!!x.emissiveMap,_i=!!x.metalnessMap,Pi=!!x.roughnessMap,Ii=x.anisotropy>0,G=x.clearcoat>0,ki=x.diffuseRoughness>0,Ce=x.dispersion>0,Pe=x.retroreflectivity>0,pt=x.iridescence>0,We=x.sheen>0,Gt=x.transmission>0,Jt=Ii&&!!x.anisotropyMap,P=G&&!!x.clearcoatMap,T=G&&!!x.clearcoatNormalMap,q=G&&!!x.clearcoatRoughnessMap,rt=ki&&!!x.diffuseRoughnessMap,nt=pt&&!!x.iridescenceMap,ut=pt&&!!x.iridescenceThicknessMap,mt=We&&!!x.sheenColorMap,et=We&&!!x.sheenRoughnessMap,it=!!x.specularMap,ft=!!x.specularColorMap,Rt=!!x.specularIntensityMap,D=Gt&&!!x.transmissionMap,tt=Gt&&!!x.thicknessMap,ot=!!x.gradientMap,ct=!!x.alphaMap,xt=x.alphaTest>0,_t=!!x.alphaHash,Vt=!!x.extensions,at=zi;x.toneMapped&&(Ft===null||Ft.isXRRenderTarget===!0)&&(at=r.toneMapping);let jt=ee?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,Dt={shaderID:j,shaderType:x.type,shaderName:x.name,vertexShader:Et,fragmentShader:$,defines:x.defines,customVertexShaderID:lt,customFragmentShaderID:At,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:V,batching:ue,batchingColor:ue&&k._colorsTexture!==null,instancing:kt,instancingColor:kt&&k.instanceColor!==null,instancingMorph:kt&&k.morphTexture!==null,outputColorSpace:Ft===null?r.outputColorSpace:Ft.isXRRenderTarget===!0?Ft.texture.colorSpace:oe.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ot,matcap:ce,envMap:_e,envMapMode:_e&&O.mapping,envMapPMREM:ee,envMapMaxLod:ee?jt.length-1:null,envMapSize:ee?jt[0].width:null,aoMap:Oe,lightMap:Re,bumpMap:Qe,normalMap:be,displacementMap:pi,emissiveMap:Be,normalMapObjectSpace:be&&x.normalMapType===gd,normalMapTangentSpace:be&&x.normalMapType===yl,packedNormalMap:be&&x.normalMapType===yl&&Jy(x.normalMap.format),metalnessMap:_i,roughnessMap:Pi,anisotropy:Ii,anisotropyMap:Jt,clearcoat:G,clearcoatMap:P,clearcoatNormalMap:T,clearcoatRoughnessMap:q,diffuseRoughness:ki,diffuseRoughnessMap:rt,dispersion:Ce,retroreflection:Pe,iridescence:pt,iridescenceMap:nt,iridescenceThicknessMap:ut,sheen:We,sheenColorMap:mt,sheenRoughnessMap:et,specularMap:it,specularColorMap:ft,specularIntensityMap:Rt,transmission:Gt,transmissionMap:D,thicknessMap:tt,gradientMap:ot,opaque:x.transparent===!1&&x.blending===nr&&x.alphaToCoverage===!1,alphaMap:ct,alphaTest:xt,alphaHash:_t,combine:x.combine,mapUv:Ot&&f(x.map.channel),aoMapUv:Oe&&f(x.aoMap.channel),lightMapUv:Re&&f(x.lightMap.channel),bumpMapUv:Qe&&f(x.bumpMap.channel),normalMapUv:be&&f(x.normalMap.channel),displacementMapUv:pi&&f(x.displacementMap.channel),emissiveMapUv:Be&&f(x.emissiveMap.channel),metalnessMapUv:_i&&f(x.metalnessMap.channel),roughnessMapUv:Pi&&f(x.roughnessMap.channel),anisotropyMapUv:Jt&&f(x.anisotropyMap.channel),clearcoatMapUv:P&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:T&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:rt&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:nt&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:ut&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:mt&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:et&&f(x.sheenRoughnessMap.channel),specularMapUv:it&&f(x.specularMap.channel),specularColorMapUv:ft&&f(x.specularColorMap.channel),specularIntensityMapUv:Rt&&f(x.specularIntensityMap.channel),transmissionMapUv:D&&f(x.transmissionMap.channel),thicknessMapUv:tt&&f(x.thicknessMap.channel),alphaMapUv:ct&&f(x.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(be||Ii),vertexNormals:!!U.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!U.attributes.uv&&(Ot||ct),fog:!!I,useFog:x.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||U.attributes.normal===void 0&&be===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:dt,skinning:k.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:st,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(bt=>bt.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:x.dithering,shadowMapEnabled:r.shadowMap.enabled&&L.length>0,shadowMapType:r.shadowMap.type,toneMapping:at,decodeVideoTexture:Ot&&x.map.isVideoTexture===!0&&oe.getTransfer(x.map.colorSpace)===me,decodeVideoTextureEmissive:Be&&x.emissiveMap.isVideoTexture===!0&&oe.getTransfer(x.emissiveMap.colorSpace)===me,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===fi,flipSided:x.side===Ke,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Vt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vt&&x.extensions.multiDraw===!0||ue)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Dt.vertexUv1s=c.has(1),Dt.vertexUv2s=c.has(2),Dt.vertexUv3s=c.has(3),c.clear(),Dt}function v(x){let A=[];if(x.shaderID?A.push(x.shaderID):(A.push(x.customVertexShaderID),A.push(x.customFragmentShaderID)),x.defines!==void 0)for(let L in x.defines)A.push(L),A.push(x.defines[L]);return x.isRawShaderMaterial===!1&&(m(A,x),g(A,x)),A.push(x.customProgramCacheKey),A.join()}function m(x,A){x.push(A.precision),x.push(A.outputColorSpace),x.push(A.envMapMode),x.push(A.envMapPMREM),x.push(A.envMapMaxLod),x.push(A.envMapSize),x.push(A.mapUv),x.push(A.alphaMapUv),x.push(A.lightMapUv),x.push(A.aoMapUv),x.push(A.bumpMapUv),x.push(A.normalMapUv),x.push(A.displacementMapUv),x.push(A.emissiveMapUv),x.push(A.metalnessMapUv),x.push(A.roughnessMapUv),x.push(A.anisotropyMapUv),x.push(A.clearcoatMapUv),x.push(A.clearcoatNormalMapUv),x.push(A.clearcoatRoughnessMapUv),x.push(A.diffuseRoughnessMapUv),x.push(A.iridescenceMapUv),x.push(A.iridescenceThicknessMapUv),x.push(A.sheenColorMapUv),x.push(A.sheenRoughnessMapUv),x.push(A.specularMapUv),x.push(A.specularColorMapUv),x.push(A.specularIntensityMapUv),x.push(A.transmissionMapUv),x.push(A.thicknessMapUv),x.push(A.combine),x.push(A.fogExp2),x.push(A.sizeAttenuation),x.push(A.morphTargetsCount),x.push(A.numSunLights),x.push(A.numDirLights),x.push(A.numPointLights),x.push(A.numSpotLights),x.push(A.numSpotLightMaps),x.push(A.numHemiLights),x.push(A.numRectAreaLights),x.push(A.numSunLightShadows),x.push(A.numDirLightShadows),x.push(A.numPointLightShadows),x.push(A.numSpotLightShadows),x.push(A.numSpotLightShadowsWithMaps),x.push(A.numLightProbeGrids),x.push(A.shadowMapType),x.push(A.toneMapping),x.push(A.numClippingPlanes),x.push(A.numClipIntersection),x.push(A.depthPacking)}function g(x,A){o.disableAll(),A.instancing&&o.enable(0),A.instancingColor&&o.enable(1),A.instancingMorph&&o.enable(2),A.matcap&&o.enable(3),A.envMap&&o.enable(4),A.normalMapObjectSpace&&o.enable(5),A.normalMapTangentSpace&&o.enable(6),A.clearcoat&&o.enable(7),A.iridescence&&o.enable(8),A.alphaTest&&o.enable(9),A.vertexColors&&o.enable(10),A.vertexAlphas&&o.enable(11),A.vertexUv1s&&o.enable(12),A.vertexUv2s&&o.enable(13),A.vertexUv3s&&o.enable(14),A.vertexTangents&&o.enable(15),A.anisotropy&&o.enable(16),A.alphaHash&&o.enable(17),A.batching&&o.enable(18),A.dispersion&&o.enable(19),A.retroreflection&&o.enable(24),A.diffuseRoughness&&o.enable(25),A.batchingColor&&o.enable(20),A.gradientMap&&o.enable(21),A.packedNormalMap&&o.enable(22),A.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),A.fog&&o.enable(0),A.useFog&&o.enable(1),A.flatShading&&o.enable(2),A.logarithmicDepthBuffer&&o.enable(3),A.reversedDepthBuffer&&o.enable(4),A.skinning&&o.enable(5),A.morphTargets&&o.enable(6),A.morphNormals&&o.enable(7),A.morphColors&&o.enable(8),A.premultipliedAlpha&&o.enable(9),A.shadowMapEnabled&&o.enable(10),A.doubleSided&&o.enable(11),A.flipSided&&o.enable(12),A.useDepthPacking&&o.enable(13),A.dithering&&o.enable(14),A.transmission&&o.enable(15),A.sheen&&o.enable(16),A.opaque&&o.enable(17),A.pointsUvs&&o.enable(18),A.decodeVideoTexture&&o.enable(19),A.decodeVideoTextureEmissive&&o.enable(20),A.alphaToCoverage&&o.enable(21),A.numLightProbeGrids>0&&o.enable(22),A.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function _(x){let A=d[x.type],L;if(A){let C=gn[A];L=_l.clone(C.uniforms)}else L=x.uniforms;return L}function M(x,A){let L=h.get(A);return L!==void 0?++L.usedTimes:(L=new $y(r,A,x,n),l.push(L),h.set(A,L)),L}function b(x){if(--x.usedTimes===0){let A=l.indexOf(x);l[A]=l[l.length-1],l.pop(),h.delete(x.cacheKey),x.destroy()}}function w(x){a.remove(x)}function S(){a.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:_,acquireProgram:M,releaseProgram:b,releaseShaderCache:w,programs:l,dispose:S}}function Zy(){let r=new WeakMap;function t(o){return r.has(o)}function e(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function i(o){r.delete(o)}function n(o,a,c){r.get(o)[a]=c}function s(){r=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:s}}function Ky(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.materialVariant!==t.materialVariant?r.materialVariant-t.materialVariant:r.z!==t.z?r.z-t.z:r.id-t.id}function jd(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function Zd(){let r=[],t=0,e=[],i=[],n=[];function s(){t=0,e.length=0,i.length=0,n.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,p,v,m,g){let _=r[t];return _===void 0?(_={id:d.id,object:d,geometry:f,material:p,materialVariant:o(d),groupOrder:v,renderOrder:d.renderOrder,z:m,group:g},r[t]=_):(_.id=d.id,_.object=d,_.geometry=f,_.material=p,_.materialVariant=o(d),_.groupOrder=v,_.renderOrder=d.renderOrder,_.z=m,_.group=g),t++,_}function c(d,f,p,v,m,g,_){_.reversedDepth===!0&&(m=-m);let M=a(d,f,p,v,m,g);p.transmission>0?i.push(M):p.transparent===!0?n.push(M):e.push(M)}function l(d,f,p,v,m,g){let _=a(d,f,p,v,m,g);p.transmission>0?i.unshift(_):p.transparent===!0?n.unshift(_):e.unshift(_)}function h(d,f){e.length>1&&e.sort(d||Ky),i.length>1&&i.sort(f||jd),n.length>1&&n.sort(f||jd)}function u(){for(let d=t,f=r.length;d<f;d++){let p=r[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:n,init:s,push:c,unshift:l,finish:u,sort:h}}function Qy(){let r=new WeakMap;function t(i,n){let s=r.get(i),o;return s===void 0?(o=new Zd,r.set(i,[o])):n>=s.length?(o=new Zd,s.push(o)):o=s[n],o}function e(){r=new WeakMap}return{get:t,dispose:e}}function tx(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new H,color:new ht};break;case"SpotLight":e={position:new H,direction:new H,color:new ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new ht,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new ht,groundColor:new ht};break;case"RectAreaLight":e={color:new ht,position:new H,halfWidth:new H,halfHeight:new H};break}return r[t.id]=e,e}}}function ex(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}var ix=0;function nx(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function sx(r){let t=new tx,e=ex(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},n=new H,s=new ge,o=new ge;function a(l){let h=0,u=0,d=0,f=0,p=0,v=0,m=0,g=0,_=0,M=0,b=0,w=0,S=0,x=0,A=0,L=0;l.sort(nx);for(let k=0,N=l.length;k<N;k++){let I=l[k],U=I.color,R=I.intensity,z=I.distance,O=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Yn?O=I.shadow.map.texture:O=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=U.r*R,u+=U.g*R,d+=U.b*R;else if(I.isSunLight){let j=t.get(I);if(j.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let V=I.shadow,W=e.get(I);W.shadowIntensity=V.intensity,W.shadowBias=V.bias,W.shadowNormalBias=V.normalBias,W.shadowRadius=V.radius,W.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),i.sunShadow[p]=W,i.sunShadowMap[p]=O;let K=V.getViewportCount();for(let st=0;st<K;st++)i.sunShadowMatrix[v+st]=V.getMatrix(st),i.sunShadowCascade[v+st]=V._cascadeData[st];v+=K,p++}i.sun[f]=j,f++}else if(I.isDirectionalLight){let j=t.get(I);if(j.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let V=I.shadow,W=e.get(I);W.shadowIntensity=V.intensity,W.shadowBias=V.bias,W.shadowNormalBias=V.normalBias,W.shadowRadius=V.radius,W.shadowMapSize=V.mapSize,i.directionalShadow[m]=W,i.directionalShadowMap[m]=O,i.directionalShadowMatrix[m]=I.shadow.matrix,w++}i.directional[m]=j,m++}else if(I.isSpotLight){let j=t.get(I);j.position.setFromMatrixPosition(I.matrixWorld),j.color.copy(U).multiplyScalar(R),j.distance=z,j.coneCos=Math.cos(I.angle),j.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),j.decay=I.decay,i.spot[_]=j;let V=I.shadow;if(I.map&&(i.spotLightMap[A]=I.map,A++,V.updateMatrices(I),I.castShadow&&L++),i.spotLightMatrix[_]=V.matrix,I.castShadow){let W=e.get(I);W.shadowIntensity=V.intensity,W.shadowBias=V.bias,W.shadowNormalBias=V.normalBias,W.shadowRadius=V.radius,W.shadowMapSize=V.mapSize,i.spotShadow[_]=W,i.spotShadowMap[_]=O,x++}_++}else if(I.isRectAreaLight){let j=t.get(I);j.color.copy(U).multiplyScalar(R),j.halfWidth.set(I.width*.5,0,0),j.halfHeight.set(0,I.height*.5,0),i.rectArea[M]=j,M++}else if(I.isPointLight){let j=t.get(I);if(j.color.copy(I.color).multiplyScalar(I.intensity),j.distance=I.distance,j.decay=I.decay,I.castShadow){let V=I.shadow,W=e.get(I);W.shadowIntensity=V.intensity,W.shadowBias=V.bias,W.shadowNormalBias=V.normalBias,W.shadowRadius=V.radius,W.shadowMapSize=V.mapSize,W.shadowCameraNear=V.camera.near,W.shadowCameraFar=V.camera.far,i.pointShadow[g]=W,i.pointShadowMap[g]=O,i.pointShadowMatrix[g]=I.shadow.matrix,S++}i.point[g]=j,g++}else if(I.isHemisphereLight){let j=t.get(I);j.skyColor.copy(I.color).multiplyScalar(R),j.groundColor.copy(I.groundColor).multiplyScalar(R),i.hemi[b]=j,b++}}M>0&&(r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=vt.LTC_FLOAT_1,i.rectAreaLTC2=vt.LTC_FLOAT_2):(i.rectAreaLTC1=vt.LTC_HALF_1,i.rectAreaLTC2=vt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let C=i.hash;(C.sunLength!==f||C.directionalLength!==m||C.pointLength!==g||C.spotLength!==_||C.rectAreaLength!==M||C.hemiLength!==b||C.numSunShadows!==p||C.numDirectionalShadows!==w||C.numPointShadows!==S||C.numSpotShadows!==x||C.numSpotMaps!==A)&&(i.sun.length=f,i.directional.length=m,i.spot.length=_,i.rectArea.length=M,i.point.length=g,i.hemi.length=b,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+A-L,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=L,C.sunLength=f,C.directionalLength=m,C.pointLength=g,C.spotLength=_,C.rectAreaLength=M,C.hemiLength=b,C.numSunShadows=p,C.numDirectionalShadows=w,C.numPointShadows=S,C.numSpotShadows=x,C.numSpotMaps=A,i.version=ix++)}function c(l,h){let u=0,d=0,f=0,p=0,v=0,m=0,g=h.matrixWorldInverse;for(let _=0,M=l.length;_<M;_++){let b=l[_];if(b.isSunLight){let w=i.sun[u];w.direction.setFromMatrixPosition(b.matrixWorld),w.direction.transformDirection(g),u++}else if(b.isDirectionalLight){let w=i.directional[d];w.direction.setFromMatrixPosition(b.matrixWorld),n.setFromMatrixPosition(b.target.matrixWorld),w.direction.sub(n),w.direction.transformDirection(g),d++}else if(b.isSpotLight){let w=i.spot[p];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(b.matrixWorld),n.setFromMatrixPosition(b.target.matrixWorld),w.direction.sub(n),w.direction.transformDirection(g),p++}else if(b.isRectAreaLight){let w=i.rectArea[v];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(g),o.identity(),s.copy(b.matrixWorld),s.premultiply(g),o.extractRotation(s),w.halfWidth.set(b.width*.5,0,0),w.halfHeight.set(0,b.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),v++}else if(b.isPointLight){let w=i.point[f];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(g),f++}else if(b.isHemisphereLight){let w=i.hemi[m];w.direction.setFromMatrixPosition(b.matrixWorld),w.direction.transformDirection(g),m++}}}return{setup:a,setupView:c,state:i}}function Kd(r){let t=new sx(r),e=[],i=[],n=[];function s(u){h.camera=u,e.length=0,i.length=0,n.length=0}function o(u){u.isLightProbeGrid?n.push(u):e.push(u)}function a(u){i.push(u)}function c(){t.setup(e),n.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function l(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function rx(r){let t=new WeakMap;function e(n,s=0){let o=t.get(n),a;return o===void 0?(a=new Kd(r),t.set(n,[a])):s>=o.length?(a=new Kd(r),o.push(a)):a=o[s],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var ox=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ax=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,lx=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],cx=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],Qd=new ge,co=new H,xh=new H;function hx(r,t,e){let i=new Vn,n=new zt,s=new zt,o=new Te,a=new ga,c=new ya,l={},h=e.maxTextureSize,u={[Xn]:Ke,[Ke]:Xn,[fi]:fi},d=new di({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new zt},radius:{value:4}},vertexShader:ox,fragmentShader:ax}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new He;p.setAttribute("position",new si(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new $t(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qr;let g=this.type;this.render=function(S,x,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===$u&&(qt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Qr);let L=r.getRenderTarget(),C=r.getActiveCubeFace(),k=r.getActiveMipmapLevel(),N=r.state;N.setBlending(cs),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let I=g!==this.type;I&&x.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(R=>R.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,R=S.length;U<R;U++){let z=S[U],O=z.shadow;if(O===void 0){qt("WebGLShadowMap:",z,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;n.copy(O.mapSize);let j=O.getFrameExtents();n.multiply(j),s.copy(O.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(s.x=Math.floor(h/j.x),n.x=s.x*j.x,O.mapSize.x=s.x),n.y>h&&(s.y=Math.floor(h/j.y),n.y=s.y*j.y,O.mapSize.y=s.y));let V=r.state.buffers.depth.getReversed();if(O.camera._reversedDepth=V,O.map===null||I===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===ir){if(z.isPointLight){qt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new Ti(n.x,n.y,{format:Yn,type:Qi,minFilter:Ze,magFilter:Ze,generateMipmaps:!1}),O.map.texture.name=z.name+".shadowMap",O.map.depthTexture=new Pn(n.x,n.y,Ei),O.map.depthTexture.name=z.name+".shadowMapDepth",O.map.depthTexture.format=cn,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=De,O.map.depthTexture.magFilter=De}else z.isPointLight?(O.map=new uo(n.x),O.map.depthTexture=new Gr(n.x,Ki)):(O.map=new Ti(n.x,n.y),O.map.depthTexture=new Pn(n.x,n.y,Ki)),O.map.depthTexture.name=z.name+".shadowMap",O.map.depthTexture.format=cn,this.type===Qr?(O.map.depthTexture.compareFunction=V?sh:nh,O.map.depthTexture.minFilter=Ze,O.map.depthTexture.magFilter=Ze):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=De,O.map.depthTexture.magFilter=De);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==n.x||O.map.height!==n.y)&&O.map.setSize(n.x,n.y);let W=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();z.isPointLight!==!0&&O.updateMatrices(z,A);let K=O.camera.layers.mask&4294967294?O.camera.layers:A.layers;for(let st=0;st<W;st++){let Et=O.getCamera(st);if(z.isPointLight){let $=O.camera,lt=O.matrix,At=z.distance||$.far;At!==$.far&&($.far=At,$.updateProjectionMatrix()),co.setFromMatrixPosition(z.matrixWorld),$.position.copy(co),xh.copy($.position),xh.add(lx[st]),$.up.copy(cx[st]),$.lookAt(xh),$.updateMatrixWorld(),lt.makeTranslation(-co.x,-co.y,-co.z),Qd.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),O._frustum.setFromProjectionMatrix(Qd,$.coordinateSystem,$.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)r.setRenderTarget(O.map,st),r.clear();else{st===0&&(r.setRenderTarget(O.map),r.clear());let $=O.getViewport(st);o.set(s.x*$.x,s.y*$.y,s.x*$.z,s.y*$.w),N.viewport(o)}i=O.getFrustum(st),b(x,A,Et,z,K,this.type)}O.isPointLightShadow!==!0&&this.type===ir&&_(O,A),O.needsUpdate=!1}g=this.type,m.needsUpdate=!1,r.setRenderTarget(L,C,k)};function _(S,x){let A=t.update(v);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new Ti(n.x,n.y,{format:Yn,type:Qi}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,r.setRenderTarget(S.mapPass),r.clear(),r.renderBufferDirect(x,null,A,d,v,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,r.setRenderTarget(S.map),r.clear(),r.renderBufferDirect(x,null,A,f,v,null)}function M(S,x,A,L){let C=null,k=A.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(k!==void 0)C=k;else if(C=A.isPointLight===!0?c:a,r.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let N=C.uuid,I=x.uuid,U=l[N];U===void 0&&(U={},l[N]=U);let R=U[I];R===void 0&&(R=C.clone(),U[I]=R,x.addEventListener("dispose",w)),C=R}if(C.visible=x.visible,C.wireframe=x.wireframe,L===ir?C.side=x.shadowSide!==null?x.shadowSide:x.side:C.side=x.shadowSide!==null?x.shadowSide:u[x.side],C.alphaMap=x.alphaMap,C.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,C.map=x.map,C.clipShadows=x.clipShadows,C.clippingPlanes=x.clippingPlanes,C.clipIntersection=x.clipIntersection,C.displacementMap=x.displacementMap,C.displacementScale=x.displacementScale,C.displacementBias=x.displacementBias,C.wireframeLinewidth=x.wireframeLinewidth,C.linewidth=x.linewidth,A.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let N=r.properties.get(C);N.light=A}return C}function b(S,x,A,L,C,k){if(S.visible===!1)return;if(S.layers.test(C)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&k===ir)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,S.matrixWorld);let U=t.update(S),R=S.material;if(Array.isArray(R)){let z=U.groups;for(let O=0,j=z.length;O<j;O++){let V=z[O],W=R[V.materialIndex];if(W&&W.visible){let K=M(S,W,L,k);S.onBeforeShadow(r,S,x,A,U,K,V),r.renderBufferDirect(A,null,U,K,S,V),S.onAfterShadow(r,S,x,A,U,K,V)}}}else if(R.visible){let z=M(S,R,L,k);S.onBeforeShadow(r,S,x,A,U,z,null),r.renderBufferDirect(A,null,U,z,S,null),S.onAfterShadow(r,S,x,A,U,z,null)}}let I=S.children;for(let U=0,R=I.length;U<R;U++)b(I[U],x,A,L,C,k)}function w(S){S.target.removeEventListener("dispose",w);for(let A in l){let L=l[A],C=S.target.uuid;C in L&&(L[C].dispose(),delete L[C])}}}function ux(r,t){function e(){let D=!1,tt=new Te,ot=null,ct=new Te(0,0,0,0);return{setMask:function(xt){ot!==xt&&!D&&(r.colorMask(xt,xt,xt,xt),ot=xt)},setLocked:function(xt){D=xt},setClear:function(xt,_t,Vt,at,jt){jt===!0&&(xt*=at,_t*=at,Vt*=at),tt.set(xt,_t,Vt,at),ct.equals(tt)===!1&&(r.clearColor(xt,_t,Vt,at),ct.copy(tt))},reset:function(){D=!1,ot=null,ct.set(-1,0,0,0)}}}function i(){let D=!1,tt=!1,ot=null,ct=null,xt=null;return{setReversed:function(_t){if(tt!==_t){let Vt=t.get("EXT_clip_control");_t?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT),tt=_t;let at=xt;xt=null,this.setClear(at)}},getReversed:function(){return tt},setTest:function(_t){_t?dt(r.DEPTH_TEST):kt(r.DEPTH_TEST)},setMask:function(_t){ot!==_t&&!D&&(r.depthMask(_t),ot=_t)},setFunc:function(_t){if(tt&&(_t=Ad[_t]),ct!==_t){switch(_t){case ta:r.depthFunc(r.NEVER);break;case ea:r.depthFunc(r.ALWAYS);break;case ia:r.depthFunc(r.LESS);break;case Vs:r.depthFunc(r.LEQUAL);break;case na:r.depthFunc(r.EQUAL);break;case sa:r.depthFunc(r.GEQUAL);break;case Hs:r.depthFunc(r.GREATER);break;case ra:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}ct=_t}},setLocked:function(_t){D=_t},setClear:function(_t){xt!==_t&&(xt=_t,tt&&(_t=1-_t),r.clearDepth(_t))},reset:function(){D=!1,ot=null,ct=null,xt=null,tt=!1}}}function n(){let D=!1,tt=null,ot=null,ct=null,xt=null,_t=null,Vt=null,at=null,jt=null;return{setTest:function(Dt){D||(Dt?dt(r.STENCIL_TEST):kt(r.STENCIL_TEST))},setMask:function(Dt){tt!==Dt&&!D&&(r.stencilMask(Dt),tt=Dt)},setFunc:function(Dt,bt,Kt){(ot!==Dt||ct!==bt||xt!==Kt)&&(r.stencilFunc(Dt,bt,Kt),ot=Dt,ct=bt,xt=Kt)},setOp:function(Dt,bt,Kt){(_t!==Dt||Vt!==bt||at!==Kt)&&(r.stencilOp(Dt,bt,Kt),_t=Dt,Vt=bt,at=Kt)},setLocked:function(Dt){D=Dt},setClear:function(Dt){jt!==Dt&&(r.clearStencil(Dt),jt=Dt)},reset:function(){D=!1,tt=null,ot=null,ct=null,xt=null,_t=null,Vt=null,at=null,jt=null}}}let s=new e,o=new i,a=new n,c={},l=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],v=null,m=!1,g=null,_=null,M=null,b=null,w=null,S=null,x=null,A=new ht(0,0,0),L=0,C=!1,k=null,N=null,I=null,U=null,R=null,z=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,j=0,V=r.getParameter(r.VERSION);V.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(V)[1]),O=j>=1):V.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),O=j>=2);let W=null,K={},st=r.getParameter(r.SCISSOR_BOX),Et=r.getParameter(r.VIEWPORT),$=new Te().fromArray(st),lt=new Te().fromArray(Et);function At(D,tt,ot,ct){let xt=new Uint8Array(4),_t=r.createTexture();r.bindTexture(D,_t),r.texParameteri(D,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(D,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Vt=0;Vt<ot;Vt++)D===r.TEXTURE_3D||D===r.TEXTURE_2D_ARRAY?r.texImage3D(tt,0,r.RGBA,1,1,ct,0,r.RGBA,r.UNSIGNED_BYTE,xt):r.texImage2D(tt+Vt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,xt);return _t}let Ft={};Ft[r.TEXTURE_2D]=At(r.TEXTURE_2D,r.TEXTURE_2D,1),Ft[r.TEXTURE_CUBE_MAP]=At(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ft[r.TEXTURE_2D_ARRAY]=At(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Ft[r.TEXTURE_3D]=At(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),dt(r.DEPTH_TEST),o.setFunc(Vs),be(!1),pi(Fc),dt(r.CULL_FACE),Re(cs);function dt(D){h[D]!==!0&&(r.enable(D),h[D]=!0)}function kt(D){h[D]!==!1&&(r.disable(D),h[D]=!1)}function ue(D,tt){return D===r.FRAMEBUFFER?d[r.DRAW_FRAMEBUFFER]===tt&&d[r.READ_FRAMEBUFFER]===tt?!1:(r.bindFramebuffer(r.FRAMEBUFFER,tt),d[r.DRAW_FRAMEBUFFER]=tt,d[r.READ_FRAMEBUFFER]=tt,!0):d[D]===tt?!1:(r.bindFramebuffer(D,tt),d[D]=tt,!0)}function Ot(D){return D===r.FRAMEBUFFER&&(D=r.DRAW_FRAMEBUFFER),d[D]||null}function ce(D,tt){let ot=p,ct=!1;if(D){ot=f.get(tt),ot===void 0&&(ot=[],f.set(tt,ot));let xt=D.textures;if(ot.length!==xt.length||ot[0]!==r.COLOR_ATTACHMENT0){for(let _t=0,Vt=xt.length;_t<Vt;_t++)ot[_t]=r.COLOR_ATTACHMENT0+_t;ot.length=xt.length,ct=!0}}else ot[0]!==r.BACK&&(ot[0]=r.BACK,ct=!0);ct&&r.drawBuffers(ot)}function _e(D){return v!==D?(r.useProgram(D),v=D,!0):!1}let ee={[hs]:r.FUNC_ADD,[Ju]:r.FUNC_SUBTRACT,[ju]:r.FUNC_REVERSE_SUBTRACT};ee[Zu]=r.MIN,ee[Ku]=r.MAX;let Oe={[Qu]:r.ZERO,[td]:r.ONE,[ed]:r.SRC_COLOR,[zc]:r.SRC_ALPHA,[ad]:r.SRC_ALPHA_SATURATE,[rd]:r.DST_COLOR,[nd]:r.DST_ALPHA,[id]:r.ONE_MINUS_SRC_COLOR,[Gc]:r.ONE_MINUS_SRC_ALPHA,[od]:r.ONE_MINUS_DST_COLOR,[sd]:r.ONE_MINUS_DST_ALPHA,[ld]:r.CONSTANT_COLOR,[cd]:r.ONE_MINUS_CONSTANT_COLOR,[hd]:r.CONSTANT_ALPHA,[ud]:r.ONE_MINUS_CONSTANT_ALPHA};function Re(D,tt,ot,ct,xt,_t,Vt,at,jt,Dt){if(D===cs){m===!0&&(kt(r.BLEND),m=!1);return}if(m===!1&&(dt(r.BLEND),m=!0),D!==Yu){if(D!==g||Dt!==C){if((_!==hs||w!==hs)&&(r.blendEquation(r.FUNC_ADD),_=hs,w=hs),Dt)switch(D){case nr:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case ji:r.blendFunc(r.ONE,r.ONE);break;case Oc:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Bc:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:Bt("WebGLState: Invalid blending: ",D);break}else switch(D){case nr:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case ji:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case Oc:Bt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Bc:Bt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Bt("WebGLState: Invalid blending: ",D);break}M=null,b=null,S=null,x=null,A.set(0,0,0),L=0,g=D,C=Dt}return}xt=xt||tt,_t=_t||ot,Vt=Vt||ct,(tt!==_||xt!==w)&&(r.blendEquationSeparate(ee[tt],ee[xt]),_=tt,w=xt),(ot!==M||ct!==b||_t!==S||Vt!==x)&&(r.blendFuncSeparate(Oe[ot],Oe[ct],Oe[_t],Oe[Vt]),M=ot,b=ct,S=_t,x=Vt),(at.equals(A)===!1||jt!==L)&&(r.blendColor(at.r,at.g,at.b,jt),A.copy(at),L=jt),g=D,C=!1}function Qe(D,tt){D.side===fi?kt(r.CULL_FACE):dt(r.CULL_FACE);let ot=D.side===Ke;tt&&(ot=!ot),be(ot),D.blending===nr&&D.transparent===!1?Re(cs):Re(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),s.setMask(D.colorWrite);let ct=D.stencilWrite;a.setTest(ct),ct&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),_i(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?dt(r.SAMPLE_ALPHA_TO_COVERAGE):kt(r.SAMPLE_ALPHA_TO_COVERAGE)}function be(D){k!==D&&(D?r.frontFace(r.CW):r.frontFace(r.CCW),k=D)}function pi(D){D!==qu?(dt(r.CULL_FACE),D!==N&&(D===Fc?r.cullFace(r.BACK):D===Xu?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):kt(r.CULL_FACE),N=D}function Be(D){D!==I&&(O&&r.lineWidth(D),I=D)}function _i(D,tt,ot){D?(dt(r.POLYGON_OFFSET_FILL),(U!==tt||R!==ot)&&(U=tt,R=ot,o.getReversed()&&(tt=-tt,ot=-ot),r.polygonOffset(tt,ot))):kt(r.POLYGON_OFFSET_FILL)}function Pi(D){D?dt(r.SCISSOR_TEST):kt(r.SCISSOR_TEST)}function Ii(D){D===void 0&&(D=r.TEXTURE0+z-1),W!==D&&(r.activeTexture(D),W=D)}function G(D,tt,ot){ot===void 0&&(W===null?ot=r.TEXTURE0+z-1:ot=W);let ct=K[ot];ct===void 0&&(ct={type:void 0,texture:void 0},K[ot]=ct),(ct.type!==D||ct.texture!==tt)&&(W!==ot&&(r.activeTexture(ot),W=ot),r.bindTexture(D,tt||Ft[D]),ct.type=D,ct.texture=tt)}function ki(){let D=K[W];D!==void 0&&D.type!==void 0&&(r.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Ce(){try{r.compressedTexImage2D(...arguments)}catch(D){Bt("WebGLState:",D)}}function Pe(){try{r.compressedTexImage3D(...arguments)}catch(D){Bt("WebGLState:",D)}}function pt(){try{r.texSubImage2D(...arguments)}catch(D){Bt("WebGLState:",D)}}function We(){try{r.texSubImage3D(...arguments)}catch(D){Bt("WebGLState:",D)}}function Gt(){try{r.compressedTexSubImage2D(...arguments)}catch(D){Bt("WebGLState:",D)}}function Jt(){try{r.compressedTexSubImage3D(...arguments)}catch(D){Bt("WebGLState:",D)}}function P(){try{r.texStorage2D(...arguments)}catch(D){Bt("WebGLState:",D)}}function T(){try{r.texStorage3D(...arguments)}catch(D){Bt("WebGLState:",D)}}function q(){try{r.texImage2D(...arguments)}catch(D){Bt("WebGLState:",D)}}function rt(){try{r.texImage3D(...arguments)}catch(D){Bt("WebGLState:",D)}}function nt(D){return u[D]!==void 0?u[D]:r.getParameter(D)}function ut(D,tt){u[D]!==tt&&(r.pixelStorei(D,tt),u[D]=tt)}function mt(D){$.equals(D)===!1&&(r.scissor(D.x,D.y,D.z,D.w),$.copy(D))}function et(D){lt.equals(D)===!1&&(r.viewport(D.x,D.y,D.z,D.w),lt.copy(D))}function it(D,tt){let ot=l.get(tt);ot===void 0&&(ot=new WeakMap,l.set(tt,ot));let ct=ot.get(D);ct===void 0&&(ct=r.getUniformBlockIndex(tt,D.name),r.uniformBlockBinding(tt,ct,ct),ot.set(D,ct))}function ft(D,tt,ot){let xt=l.get(tt).get(D);c[xt]!==ot&&(r.bindBufferBase(r.UNIFORM_BUFFER,xt,ot),c[xt]=ot)}function Rt(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),h={},u={},W=null,K={},d={},c={},f=new WeakMap,p=[],v=null,m=!1,g=null,_=null,M=null,b=null,w=null,S=null,x=null,A=new ht(0,0,0),L=0,C=!1,k=null,N=null,I=null,U=null,R=null,$.set(0,0,r.canvas.width,r.canvas.height),lt.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:dt,disable:kt,bindFramebuffer:ue,getBoundFramebuffer:Ot,drawBuffers:ce,useProgram:_e,setBlending:Re,setMaterial:Qe,setFlipSided:be,setCullFace:pi,setLineWidth:Be,setPolygonOffset:_i,setScissorTest:Pi,activeTexture:Ii,bindTexture:G,unbindTexture:ki,compressedTexImage2D:Ce,compressedTexImage3D:Pe,texImage2D:q,texImage3D:rt,pixelStorei:ut,getParameter:nt,updateUBOMapping:it,uniformBlockBinding:ft,texStorage2D:P,texStorage3D:T,texSubImage2D:pt,texSubImage3D:We,compressedTexSubImage2D:Gt,compressedTexSubImage3D:Jt,scissor:mt,viewport:et,reset:Rt}}function dx(r,t,e,i,n,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new zt,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,v=new FinalizationRegistry(P=>p.delete(P)),m=!1;try{m=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,T){return m?new OffscreenCanvas(P,T):Rr("canvas")}function _(P,T,q){let rt=1,nt=Jt(P);if((nt.width>q||nt.height>q)&&(rt=q/Math.max(nt.width,nt.height)),rt<1)if(typeof HTMLImageElement!="undefined"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&P instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&P instanceof ImageBitmap||typeof VideoFrame!="undefined"&&P instanceof VideoFrame){let ut=Math.floor(rt*nt.width),mt=Math.floor(rt*nt.height);d===void 0&&(d=g(ut,mt));let et=T?g(ut,mt):d;return et.width=ut,et.height=mt,et.getContext("2d").drawImage(P,0,0,ut,mt),qt("WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+ut+"x"+mt+")."),et}else return"data"in P&&qt("WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),P;return P}function M(P){return P.type===Ei&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function b(P){r.generateMipmap(P)}function w(P){return P.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?r.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function S(P,T,q,rt,nt,ut=!1){if(P!==null){if(r[P]!==void 0)return r[P];qt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let mt;rt&&(mt=t.get("EXT_texture_norm16"),mt||qt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let et=T;if(T===r.RED&&(q===r.FLOAT&&(et=r.R32F),q===r.HALF_FLOAT&&(et=r.R16F),q===r.UNSIGNED_BYTE&&(et=r.R8),q===r.UNSIGNED_SHORT&&mt&&(et=mt.R16_EXT),q===r.SHORT&&mt&&(et=mt.R16_SNORM_EXT)),T===r.RED_INTEGER&&(q===r.UNSIGNED_BYTE&&(et=r.R8UI),q===r.UNSIGNED_SHORT&&(et=r.R16UI),q===r.UNSIGNED_INT&&(et=r.R32UI),q===r.BYTE&&(et=r.R8I),q===r.SHORT&&(et=r.R16I),q===r.INT&&(et=r.R32I)),T===r.RG&&(q===r.FLOAT&&(et=r.RG32F),q===r.HALF_FLOAT&&(et=r.RG16F),q===r.UNSIGNED_BYTE&&(et=r.RG8),q===r.UNSIGNED_SHORT&&mt&&(et=mt.RG16_EXT),q===r.SHORT&&mt&&(et=mt.RG16_SNORM_EXT)),T===r.RG_INTEGER&&(q===r.UNSIGNED_BYTE&&(et=r.RG8UI),q===r.UNSIGNED_SHORT&&(et=r.RG16UI),q===r.UNSIGNED_INT&&(et=r.RG32UI),q===r.BYTE&&(et=r.RG8I),q===r.SHORT&&(et=r.RG16I),q===r.INT&&(et=r.RG32I)),T===r.RGB_INTEGER&&(q===r.UNSIGNED_BYTE&&(et=r.RGB8UI),q===r.UNSIGNED_SHORT&&(et=r.RGB16UI),q===r.UNSIGNED_INT&&(et=r.RGB32UI),q===r.BYTE&&(et=r.RGB8I),q===r.SHORT&&(et=r.RGB16I),q===r.INT&&(et=r.RGB32I)),T===r.RGBA_INTEGER&&(q===r.UNSIGNED_BYTE&&(et=r.RGBA8UI),q===r.UNSIGNED_SHORT&&(et=r.RGBA16UI),q===r.UNSIGNED_INT&&(et=r.RGBA32UI),q===r.BYTE&&(et=r.RGBA8I),q===r.SHORT&&(et=r.RGBA16I),q===r.INT&&(et=r.RGBA32I)),T===r.RGB&&(q===r.UNSIGNED_SHORT&&mt&&(et=mt.RGB16_EXT),q===r.SHORT&&mt&&(et=mt.RGB16_SNORM_EXT),q===r.UNSIGNED_INT_5_9_9_9_REV&&(et=r.RGB9_E5),q===r.UNSIGNED_INT_10F_11F_11F_REV&&(et=r.R11F_G11F_B10F)),T===r.RGBA){let it=ut?Er:oe.getTransfer(nt);q===r.FLOAT&&(et=r.RGBA32F),q===r.HALF_FLOAT&&(et=r.RGBA16F),q===r.UNSIGNED_BYTE&&(et=it===me?r.SRGB8_ALPHA8:r.RGBA8),q===r.UNSIGNED_SHORT&&mt&&(et=mt.RGBA16_EXT),q===r.SHORT&&mt&&(et=mt.RGBA16_SNORM_EXT),q===r.UNSIGNED_SHORT_4_4_4_4&&(et=r.RGBA4),q===r.UNSIGNED_SHORT_5_5_5_1&&(et=r.RGB5_A1)}return(et===r.R16F||et===r.R32F||et===r.RG16F||et===r.RG32F||et===r.RGBA16F||et===r.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function x(P,T){let q;return P?T===null||T===Ki||T===us?q=r.DEPTH24_STENCIL8:T===Ei?q=r.DEPTH32F_STENCIL8:T===sr&&(q=r.DEPTH24_STENCIL8,qt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Ki||T===us?q=r.DEPTH_COMPONENT24:T===Ei?q=r.DEPTH_COMPONENT32F:T===sr&&(q=r.DEPTH_COMPONENT16),q}function A(P,T){return M(P)===!0||P.isFramebufferTexture&&P.minFilter!==De&&P.minFilter!==Ze?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function L(P){let T=new WeakRef(P);i.get(P).__ref=T,p.add(T),v.register(P,T,T)}function C(P){let T=i.get(P).__ref;T!==void 0&&(p.delete(T),v.unregister(T))}function k(P){I(P.target)}function N(P){U(P.target)}function I(P){P.removeEventListener("dispose",k),C(P),z(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&u.delete(P)}function U(P){P.removeEventListener("dispose",N),C(P),j(P)}function R(){for(let P of p){let T=P.deref();T!==void 0&&(T.isRenderTarget===!0?U(T):I(T))}p.clear(),u.clear()}function z(P){let T=i.get(P);if(T.__webglInit===void 0)return;let q=P.source,rt=f.get(q);if(rt){let nt=rt[T.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&O(P),Object.keys(rt).length===0&&f.delete(q)}i.remove(P)}function O(P){let T=i.get(P);r.deleteTexture(T.__webglTexture);let q=P.source,rt=f.get(q);delete rt[T.__cacheKey],o.memory.textures--}function j(P){let T=i.get(P);T.__depthDisposeCallback&&T.__depthDisposeCallback();let q=P.depthTexture;if(q&&q.renderTarget===P&&I(q),P.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(T.__webglFramebuffer[nt]))for(let ut=0;ut<T.__webglFramebuffer[nt].length;ut++)r.deleteFramebuffer(T.__webglFramebuffer[nt][ut]);else r.deleteFramebuffer(T.__webglFramebuffer[nt]);T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer[nt])}else{if(Array.isArray(T.__webglFramebuffer))for(let nt=0;nt<T.__webglFramebuffer.length;nt++)r.deleteFramebuffer(T.__webglFramebuffer[nt]);else r.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&r.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let nt=0;nt<T.__webglColorRenderbuffer.length;nt++)T.__webglColorRenderbuffer[nt]&&r.deleteRenderbuffer(T.__webglColorRenderbuffer[nt]);T.__webglDepthRenderbuffer&&r.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let rt=P.textures;for(let nt=0,ut=rt.length;nt<ut;nt++){let mt=i.get(rt[nt]);mt.__webglTexture&&(r.deleteTexture(mt.__webglTexture),o.memory.textures--),i.remove(rt[nt])}i.remove(P)}let V=0;function W(){V=0}function K(){return V}function st(P){V=P}function Et(){let P=V;return P>=n.maxTextures&&qt("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+n.maxTextures),V+=1,P}function $(P){let T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.mipmapsAutoUpdate),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function lt(P,T){let q=i.get(P);if(P.isVideoTexture&&We(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&q.__version!==P.version){let rt=P.image;if(rt===null)qt("WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)qt("WebGLRenderer: Texture marked for update but image is incomplete");else{Re(q,P,T);return}}else P.isExternalTexture&&(q.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(r.TEXTURE_2D,q.__webglTexture,r.TEXTURE0+T)}function At(P,T){let q=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&q.__version!==P.version){Re(q,P,T);return}else P.isExternalTexture&&(q.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(r.TEXTURE_2D_ARRAY,q.__webglTexture,r.TEXTURE0+T)}function Ft(P,T){let q=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&q.__version!==P.version){Re(q,P,T);return}e.bindTexture(r.TEXTURE_3D,q.__webglTexture,r.TEXTURE0+T)}function dt(P,T){let q=i.get(P);if(P.version>0&&q.__version!==P.version){Qe(q,P,T);return}e.bindTexture(r.TEXTURE_CUBE_MAP,q.__webglTexture,r.TEXTURE0+T)}let kt={[Ws]:r.REPEAT,[an]:r.CLAMP_TO_EDGE,[oa]:r.MIRRORED_REPEAT},ue={[De]:r.NEAREST,[La]:r.NEAREST_MIPMAP_NEAREST,[jc]:r.NEAREST_MIPMAP_LINEAR,[Ze]:r.LINEAR,[pd]:r.LINEAR_MIPMAP_NEAREST,[Zi]:r.LINEAR_MIPMAP_LINEAR},Ot={[xd]:r.NEVER,[rh]:r.ALWAYS,[vd]:r.LESS,[nh]:r.LEQUAL,[_d]:r.EQUAL,[sh]:r.GEQUAL,[bd]:r.GREATER,[Md]:r.NOTEQUAL};function ce(P,T){let q=T.magFilter,rt=T.minFilter;if(T.type===Ei&&T.format!==cn&&T.format!==pn&&t.has("OES_texture_float_linear")===!1&&((q!==De||rt!==De&&rt!==La)&&ln("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),q=De,rt=rt!==De&&rt!==Ze&&T.mipmaps.length>0?La:De),r.texParameteri(P,r.TEXTURE_WRAP_S,kt[T.wrapS]),r.texParameteri(P,r.TEXTURE_WRAP_T,kt[T.wrapT]),(P===r.TEXTURE_3D||P===r.TEXTURE_2D_ARRAY)&&r.texParameteri(P,r.TEXTURE_WRAP_R,kt[T.wrapR]),r.texParameteri(P,r.TEXTURE_MAG_FILTER,ue[q]),r.texParameteri(P,r.TEXTURE_MIN_FILTER,ue[rt]),T.compareFunction&&(r.texParameteri(P,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(P,r.TEXTURE_COMPARE_FUNC,Ot[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===De||T.minFilter!==jc&&T.minFilter!==Zi||T.type===Ei&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let nt=t.get("EXT_texture_filter_anisotropic");r.texParameterf(P,nt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,n.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function _e(P,T){let q=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",k),L(T));let rt=T.source,nt=f.get(rt);nt===void 0&&(nt={},f.set(rt,nt));let ut=$(T);if(ut!==P.__cacheKey){nt[ut]===void 0&&(nt[ut]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,q=!0),nt[ut].usedTimes++;let mt=nt[P.__cacheKey];mt!==void 0&&(nt[P.__cacheKey].usedTimes--,mt.usedTimes===0&&O(T)),P.__cacheKey=ut,P.__webglTexture=nt[ut].texture}return q}function ee(P,T,q){return Math.floor(Math.floor(P/q)/T)}function Oe(P,T,q,rt){let ut=P.updateRanges;if(ut.length===0)e.texSubImage2D(r.TEXTURE_2D,0,0,0,T.width,T.height,q,rt,T.data);else{ut.sort((Rt,D)=>Rt.start-D.start);let mt=0;for(let Rt=1;Rt<ut.length;Rt++){let D=ut[mt],tt=ut[Rt],ot=D.start+D.count,ct=ee(tt.start,T.width,4),xt=ee(D.start,T.width,4);tt.start<=ot+1&&ct===xt&&ee(tt.start+tt.count-1,T.width,4)===ct?D.count=Math.max(D.count,tt.start+tt.count-D.start):(++mt,ut[mt]=tt)}ut.length=mt+1;let et=e.getParameter(r.UNPACK_ROW_LENGTH),it=e.getParameter(r.UNPACK_SKIP_PIXELS),ft=e.getParameter(r.UNPACK_SKIP_ROWS);e.pixelStorei(r.UNPACK_ROW_LENGTH,T.width);for(let Rt=0,D=ut.length;Rt<D;Rt++){let tt=ut[Rt],ot=Math.floor(tt.start/4),ct=Math.ceil(tt.count/4),xt=ot%T.width,_t=Math.floor(ot/T.width),Vt=ct,at=1;e.pixelStorei(r.UNPACK_SKIP_PIXELS,xt),e.pixelStorei(r.UNPACK_SKIP_ROWS,_t),e.texSubImage2D(r.TEXTURE_2D,0,xt,_t,Vt,at,q,rt,T.data)}P.clearUpdateRanges(),e.pixelStorei(r.UNPACK_ROW_LENGTH,et),e.pixelStorei(r.UNPACK_SKIP_PIXELS,it),e.pixelStorei(r.UNPACK_SKIP_ROWS,ft)}}function Re(P,T,q){let rt=r.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(rt=r.TEXTURE_2D_ARRAY),T.isData3DTexture&&(rt=r.TEXTURE_3D);let nt=_e(P,T),ut=T.source;e.bindTexture(rt,P.__webglTexture,r.TEXTURE0+q);let mt=i.get(ut);if(ut.version!==mt.__version||nt===!0){if(e.activeTexture(r.TEXTURE0+q),(typeof ImageBitmap!="undefined"&&T.image instanceof ImageBitmap)===!1){let at=oe.getPrimaries(oe.workingColorSpace),jt=T.colorSpace===kn?null:oe.getPrimaries(T.colorSpace),Dt=T.colorSpace===kn||at===jt?r.NONE:r.BROWSER_DEFAULT_WEBGL;e.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt)}e.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment);let it=_(T.image,!1,n.maxTextureSize);it=Gt(T,it);let ft=s.convert(T.format,T.colorSpace),Rt=s.convert(T.type),D=S(T.internalFormat,ft,Rt,T.normalized,T.colorSpace,T.isVideoTexture);ce(rt,T);let tt,ot=T.mipmaps,ct=T.isVideoTexture!==!0,xt=mt.__version===void 0||nt===!0,_t=ut.dataReady,Vt=A(T,it);if(T.isDepthTexture)D=x(T.format===pn,T.type),xt&&(ct?e.texStorage2D(r.TEXTURE_2D,1,D,it.width,it.height):e.texImage2D(r.TEXTURE_2D,0,D,it.width,it.height,0,ft,Rt,null));else if(T.isDataTexture)if(ot.length>0){ct&&xt&&e.texStorage2D(r.TEXTURE_2D,Vt,D,ot[0].width,ot[0].height);for(let at=0,jt=ot.length;at<jt;at++)tt=ot[at],ct?_t&&e.texSubImage2D(r.TEXTURE_2D,at,0,0,tt.width,tt.height,ft,Rt,tt.data):e.texImage2D(r.TEXTURE_2D,at,D,tt.width,tt.height,0,ft,Rt,tt.data);T.generateMipmaps=!1}else ct?(xt&&e.texStorage2D(r.TEXTURE_2D,Vt,D,it.width,it.height),_t&&Oe(T,it,ft,Rt)):e.texImage2D(r.TEXTURE_2D,0,D,it.width,it.height,0,ft,Rt,it.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ct&&xt&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Vt,D,ot[0].width,ot[0].height,it.depth);for(let at=0,jt=ot.length;at<jt;at++)if(tt=ot[at],T.format!==tn)if(ft!==null)if(ct){if(_t)if(T.layerUpdates.size>0){let Dt=uh(tt.width,tt.height,T.format,T.type);for(let bt of T.layerUpdates){let Kt=tt.data.subarray(bt*Dt/tt.data.BYTES_PER_ELEMENT,(bt+1)*Dt/tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,at,0,0,bt,tt.width,tt.height,1,ft,Kt)}}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,at,0,0,0,tt.width,tt.height,it.depth,ft,tt.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,at,D,tt.width,tt.height,it.depth,0,tt.data,0,0);else qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ct?_t&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,at,0,0,0,tt.width,tt.height,it.depth,ft,Rt,tt.data):e.texImage3D(r.TEXTURE_2D_ARRAY,at,D,tt.width,tt.height,it.depth,0,ft,Rt,tt.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{ct&&xt&&e.texStorage2D(r.TEXTURE_2D,Vt,D,ot[0].width,ot[0].height);for(let at=0,jt=ot.length;at<jt;at++)tt=ot[at],T.format!==tn?ft!==null?ct?_t&&e.compressedTexSubImage2D(r.TEXTURE_2D,at,0,0,tt.width,tt.height,ft,tt.data):e.compressedTexImage2D(r.TEXTURE_2D,at,D,tt.width,tt.height,0,tt.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ct?_t&&e.texSubImage2D(r.TEXTURE_2D,at,0,0,tt.width,tt.height,ft,Rt,tt.data):e.texImage2D(r.TEXTURE_2D,at,D,tt.width,tt.height,0,ft,Rt,tt.data)}else if(T.isDataArrayTexture)if(ct){if(xt&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Vt,D,it.width,it.height,it.depth),_t)if(T.layerUpdates.size>0){let at=uh(it.width,it.height,T.format,T.type);for(let jt of T.layerUpdates){let Dt=it.data.subarray(jt*at/it.data.BYTES_PER_ELEMENT,(jt+1)*at/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,jt,it.width,it.height,1,ft,Rt,Dt)}T.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,ft,Rt,it.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,D,it.width,it.height,it.depth,0,ft,Rt,it.data);else if(T.isData3DTexture)ct?(xt&&e.texStorage3D(r.TEXTURE_3D,Vt,D,it.width,it.height,it.depth),_t&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,ft,Rt,it.data)):e.texImage3D(r.TEXTURE_3D,0,D,it.width,it.height,it.depth,0,ft,Rt,it.data);else if(T.isFramebufferTexture){if(xt)if(ct)e.texStorage2D(r.TEXTURE_2D,Vt,D,it.width,it.height);else{let at=it.width,jt=it.height;for(let Dt=0;Dt<Vt;Dt++)e.texImage2D(r.TEXTURE_2D,Dt,D,at,jt,0,ft,Rt,null),at>>=1,jt>>=1}}else if(T.isHTMLTexture){if(typeof r.texElementSubImage2D=="function"){let at=r.canvas;if(at.getAttribute("content")!=="drawable"&&at.setAttribute("content","drawable"),it.hasAttribute("drawable")||it.setAttribute("drawable",""),it.parentNode!==at){at.appendChild(it),u.add(T),at.onpaint=Kt=>{let ze=Kt.changedElements;for(let Gi of u)ze.includes(Gi.image)&&(Gi.needsUpdate=!0)},at.requestPaint();return}let jt;try{jt=at.getElementImageDefaultSize(it)}catch(Kt){if(Kt.name!=="InvalidStateError")throw Kt;at.requestPaint();return}let Dt=Math.ceil(jt.width),bt=Math.ceil(jt.height);if(Dt===0||bt===0)return;(xt||P.__width!==Dt||P.__height!==bt)&&(e.texImage2D(r.TEXTURE_2D,0,r.RGBA8,Dt,bt,0,r.RGBA,r.UNSIGNED_BYTE,null),P.__width=Dt,P.__height=bt),r.texElementSubImage2D(r.TEXTURE_2D,0,0,0,it,{width:Dt,height:bt}),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(ot.length>0){if(ct&&xt){let at=Jt(ot[0]);e.texStorage2D(r.TEXTURE_2D,Vt,D,at.width,at.height)}for(let at=0,jt=ot.length;at<jt;at++)tt=ot[at],ct?_t&&e.texSubImage2D(r.TEXTURE_2D,at,0,0,ft,Rt,tt):e.texImage2D(r.TEXTURE_2D,at,D,ft,Rt,tt);T.generateMipmaps=!1}else if(ct){if(xt){let at=Jt(it);e.texStorage2D(r.TEXTURE_2D,Vt,D,at.width,at.height)}_t&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,ft,Rt,it)}else e.texImage2D(r.TEXTURE_2D,0,D,ft,Rt,it);M(T)&&T.mipmapsAutoUpdate===!0&&b(rt),mt.__version=ut.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function Qe(P,T,q){if(T.image.length!==6)return;let rt=_e(P,T),nt=T.source;e.bindTexture(r.TEXTURE_CUBE_MAP,P.__webglTexture,r.TEXTURE0+q);let ut=i.get(nt);if(nt.version!==ut.__version||rt===!0){e.activeTexture(r.TEXTURE0+q);let mt=oe.getPrimaries(oe.workingColorSpace),et=T.colorSpace===kn?null:oe.getPrimaries(T.colorSpace),it=T.colorSpace===kn||mt===et?r.NONE:r.BROWSER_DEFAULT_WEBGL;e.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);let ft=T.isCompressedTexture||T.image[0].isCompressedTexture,Rt=T.image[0]&&T.image[0].isDataTexture,D=[];for(let bt=0;bt<6;bt++)!ft&&!Rt?D[bt]=_(T.image[bt],!0,n.maxCubemapSize):D[bt]=Rt?T.image[bt].image:T.image[bt],D[bt]=Gt(T,D[bt]);let tt=D[0],ot=s.convert(T.format,T.colorSpace),ct=s.convert(T.type),xt=S(T.internalFormat,ot,ct,T.normalized,T.colorSpace),_t=T.isVideoTexture!==!0,Vt=ut.__version===void 0||rt===!0,at=nt.dataReady,jt=A(T,tt);ce(r.TEXTURE_CUBE_MAP,T);let Dt;if(T.isDepthTexture){if(xt=x(T.format===pn,T.type),Vt)if(_t)e.texStorage2D(r.TEXTURE_CUBE_MAP,1,xt,tt.width,tt.height);else for(let bt=0;bt<6;bt++)e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,xt,tt.width,tt.height,0,ot,ct,null)}else if(ft){_t&&Vt&&e.texStorage2D(r.TEXTURE_CUBE_MAP,jt,xt,tt.width,tt.height);for(let bt=0;bt<6;bt++){Dt=D[bt].mipmaps;for(let Kt=0;Kt<Dt.length;Kt++){let ze=Dt[Kt];T.format!==tn?ot!==null?_t?at&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Kt,0,0,ze.width,ze.height,ot,ze.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Kt,xt,ze.width,ze.height,0,ze.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):_t?at&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Kt,0,0,ze.width,ze.height,ot,ct,ze.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Kt,xt,ze.width,ze.height,0,ot,ct,ze.data)}}}else{if(Dt=T.mipmaps,_t&&Vt){Dt.length>0&&jt++;let bt=Jt(D[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,jt,xt,bt.width,bt.height)}for(let bt=0;bt<6;bt++)if(Rt){_t?at&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,D[bt].width,D[bt].height,ot,ct,D[bt].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,xt,D[bt].width,D[bt].height,0,ot,ct,D[bt].data);for(let Kt=0;Kt<Dt.length;Kt++){let Gi=Dt[Kt].image[bt].image;_t?at&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Kt+1,0,0,Gi.width,Gi.height,ot,ct,Gi.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Kt+1,xt,Gi.width,Gi.height,0,ot,ct,Gi.data)}}else{_t?at&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,ot,ct,D[bt]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,xt,ot,ct,D[bt]);for(let Kt=0;Kt<Dt.length;Kt++){let ze=Dt[Kt];_t?at&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Kt+1,0,0,ot,ct,ze.image[bt]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Kt+1,xt,ot,ct,ze.image[bt])}}}M(T)&&T.mipmapsAutoUpdate===!0&&b(r.TEXTURE_CUBE_MAP),ut.__version=nt.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function be(P,T,q,rt,nt,ut){let mt=s.convert(q.format,q.colorSpace),et=s.convert(q.type),it=S(q.internalFormat,mt,et,q.normalized,q.colorSpace),ft=i.get(T),Rt=i.get(q);if(Rt.__renderTarget=T,!ft.__hasExternalTextures){let D=Math.max(1,T.width>>ut),tt=Math.max(1,T.height>>ut);nt===r.TEXTURE_3D||nt===r.TEXTURE_2D_ARRAY?e.texImage3D(nt,ut,it,D,tt,T.depth,0,mt,et,null):e.texImage2D(nt,ut,it,D,tt,0,mt,et,null)}e.bindFramebuffer(r.FRAMEBUFFER,P),pt(T)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,rt,nt,Rt.__webglTexture,0,Pe(T)):(nt===r.TEXTURE_2D||nt>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,rt,nt,Rt.__webglTexture,ut),e.bindFramebuffer(r.FRAMEBUFFER,null)}function pi(P,T,q){if(r.bindRenderbuffer(r.RENDERBUFFER,P),T.depthBuffer){let rt=T.depthTexture,nt=rt&&rt.isDepthTexture?rt.type:null,ut=x(T.stencilBuffer,nt),mt=T.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;pt(T)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Pe(T),ut,T.width,T.height):q?r.renderbufferStorageMultisample(r.RENDERBUFFER,Pe(T),ut,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,ut,T.width,T.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,mt,r.RENDERBUFFER,P)}else{let rt=T.textures;for(let nt=0;nt<rt.length;nt++){let ut=rt[nt],mt=s.convert(ut.format,ut.colorSpace),et=s.convert(ut.type),it=S(ut.internalFormat,mt,et,ut.normalized,ut.colorSpace);pt(T)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Pe(T),it,T.width,T.height):q?r.renderbufferStorageMultisample(r.RENDERBUFFER,Pe(T),it,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,it,T.width,T.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Be(P,T,q){let rt=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(r.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let nt=i.get(T.depthTexture);nt.__renderTarget=T;let ut=rt?T.depthTexture.image[0]:T.depthTexture.image;(!nt.__webglTexture||ut.width!==T.width||ut.height!==T.height)&&(ut.width=T.width,ut.height=T.height,T.depthTexture.needsUpdate=!0),rt?dt(T.depthTexture,0):lt(T.depthTexture,0);let mt=nt.__webglTexture,et=Pe(T),it=rt?r.TEXTURE_CUBE_MAP_POSITIVE_X+q:r.TEXTURE_2D,ft=T.depthTexture.format===pn?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(T.depthTexture.format===cn)pt(T)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ft,it,mt,0,et):r.framebufferTexture2D(r.FRAMEBUFFER,ft,it,mt,0);else if(T.depthTexture.format===pn)pt(T)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ft,it,mt,0,et):r.framebufferTexture2D(r.FRAMEBUFFER,ft,it,mt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function _i(P){let T=i.get(P),q=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){let rt=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),rt){let nt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,rt.removeEventListener("dispose",nt)};rt.addEventListener("dispose",nt),T.__depthDisposeCallback=nt}T.__boundDepthTexture=rt}if(P.depthTexture&&!T.__autoAllocateDepthBuffer)if(q)for(let rt=0;rt<6;rt++)Be(T.__webglFramebuffer[rt],P,rt);else P.texture.mipmaps.length>0?Be(T.__webglFramebuffer[0],P,0):Be(T.__webglFramebuffer,P,0);else if(q){T.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(e.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer[rt]),T.__webglDepthbuffer[rt]===void 0)T.__webglDepthbuffer[rt]=r.createRenderbuffer(),pi(T.__webglDepthbuffer[rt],P,!1);else{let nt=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ut=T.__webglDepthbuffer[rt];r.bindRenderbuffer(r.RENDERBUFFER,ut),r.framebufferRenderbuffer(r.FRAMEBUFFER,nt,r.RENDERBUFFER,ut)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=r.createRenderbuffer(),pi(T.__webglDepthbuffer,P,!1);else{let nt=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ut=T.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,ut),r.framebufferRenderbuffer(r.FRAMEBUFFER,nt,r.RENDERBUFFER,ut)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function Pi(P,T,q){let rt=i.get(P);T!==void 0&&be(rt.__webglFramebuffer,P,P.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),q!==void 0&&_i(P)}function Ii(P){let T=P.texture,q=i.get(P),rt=i.get(T);P.addEventListener("dispose",N),L(P);let nt=P.textures,ut=P.isWebGLCubeRenderTarget===!0,mt=nt.length>1;if(mt||(rt.__webglTexture===void 0&&(rt.__webglTexture=r.createTexture()),rt.__version=T.version,o.memory.textures++),ut){q.__webglFramebuffer=[];for(let et=0;et<6;et++)if(T.mipmaps.length>0){q.__webglFramebuffer[et]=[];for(let it=0;it<T.mipmaps.length;it++)q.__webglFramebuffer[et][it]=r.createFramebuffer()}else q.__webglFramebuffer[et]=r.createFramebuffer()}else{if(T.mipmaps.length>0){q.__webglFramebuffer=[];for(let et=0;et<T.mipmaps.length;et++)q.__webglFramebuffer[et]=r.createFramebuffer()}else q.__webglFramebuffer=r.createFramebuffer();if(mt)for(let et=0,it=nt.length;et<it;et++){let ft=i.get(nt[et]);ft.__webglTexture===void 0&&(ft.__webglTexture=r.createTexture(),o.memory.textures++)}if(P.samples>0&&pt(P)===!1){q.__webglMultisampledFramebuffer=r.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let et=0;et<nt.length;et++){let it=nt[et];q.__webglColorRenderbuffer[et]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,q.__webglColorRenderbuffer[et]);let ft=s.convert(it.format,it.colorSpace),Rt=s.convert(it.type),D=S(it.internalFormat,ft,Rt,it.normalized,it.colorSpace,P.isXRRenderTarget===!0),tt=Pe(P);r.renderbufferStorageMultisample(r.RENDERBUFFER,tt,D,P.width,P.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+et,r.RENDERBUFFER,q.__webglColorRenderbuffer[et])}r.bindRenderbuffer(r.RENDERBUFFER,null),P.depthBuffer&&(q.__webglDepthRenderbuffer=r.createRenderbuffer(),pi(q.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(ut){e.bindTexture(r.TEXTURE_CUBE_MAP,rt.__webglTexture),ce(r.TEXTURE_CUBE_MAP,T);for(let et=0;et<6;et++)if(T.mipmaps.length>0)for(let it=0;it<T.mipmaps.length;it++)be(q.__webglFramebuffer[et][it],P,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+et,it);else be(q.__webglFramebuffer[et],P,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+et,0);M(T)?b(r.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(mt){for(let et=0,it=nt.length;et<it;et++){let ft=nt[et],Rt=i.get(ft),D=r.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(D=P.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(D,Rt.__webglTexture),ce(D,ft),be(q.__webglFramebuffer,P,ft,r.COLOR_ATTACHMENT0+et,D,0),M(ft)&&b(D)}e.unbindTexture()}else{let et=r.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(et=P.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(et,rt.__webglTexture),ce(et,T),T.mipmaps.length>0)for(let it=0;it<T.mipmaps.length;it++)be(q.__webglFramebuffer[it],P,T,r.COLOR_ATTACHMENT0,et,it);else be(q.__webglFramebuffer,P,T,r.COLOR_ATTACHMENT0,et,0);M(T)?b(et):T.mipmaps.length>0&&r.texParameteri(et,r.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&_i(P)}function G(P){let T=P.textures;for(let q=0,rt=T.length;q<rt;q++){let nt=T[q];if(M(nt)&&nt.mipmapsAutoUpdate===!0){let ut=w(P),mt=i.get(nt).__webglTexture;e.bindTexture(ut,mt),b(ut),e.unbindTexture()}}}let ki=[];function Ce(P){if(P.samples>0){if(pt(P)===!1){let T=P.textures,q=P.width,rt=P.height,nt=r.COLOR_BUFFER_BIT,ut=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,mt=i.get(P),et=T.length>1;if(et)for(let ft=0;ft<T.length;ft++)e.bindFramebuffer(r.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ft,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,mt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ft,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,mt.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(r.DRAW_FRAMEBUFFER,mt.__webglFramebuffer[0]):e.bindFramebuffer(r.DRAW_FRAMEBUFFER,mt.__webglFramebuffer);for(let ft=0;ft<T.length;ft++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(nt|=r.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(nt|=r.STENCIL_BUFFER_BIT)),et){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,mt.__webglColorRenderbuffer[ft]);let Rt=i.get(T[ft]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Rt,0)}r.blitFramebuffer(0,0,q,rt,0,0,q,rt,nt,r.NEAREST),c===!0&&(ki.length=0,ki.push(r.COLOR_ATTACHMENT0+ft),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&ki.push(ut),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,ki))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),et)for(let ft=0;ft<T.length;ft++){e.bindFramebuffer(r.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ft,r.RENDERBUFFER,mt.__webglColorRenderbuffer[ft]);let Rt=i.get(T[ft]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,mt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ft,r.TEXTURE_2D,Rt,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,mt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&c){let T=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[T])}}}function Pe(P){return Math.min(n.maxSamples,P.samples)}function pt(P){let T=i.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function We(P){let T=o.render.frame;h.get(P)!==T&&(h.set(P,T),P.update())}function Gt(P,T){let q=P.colorSpace,rt=P.format,nt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||q!==Ar&&q!==kn&&(oe.getTransfer(q)===me?(rt!==tn||nt!==yi)&&qt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Bt("WebGLTextures: Unsupported texture color space:",q)),T}function Jt(P){return typeof HTMLImageElement!="undefined"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame!="undefined"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=Et,this.resetTextureUnits=W,this.getTextureUnits=K,this.setTextureUnits=st,this.setTexture2D=lt,this.setTexture2DArray=At,this.setTexture3D=Ft,this.setTextureCube=dt,this.rebindTextures=Pi,this.setupRenderTarget=Ii,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=Ce,this.setupDepthRenderbuffer=_i,this.setupFrameBufferTexture=be,this.useMultisampledRTT=pt,this.dispose=R}function fx(r,t){function e(i,n=kn){let s,o=oe.getTransfer(n);if(i===yi)return r.UNSIGNED_BYTE;if(i===Na)return r.UNSIGNED_SHORT_4_4_4_4;if(i===Ua)return r.UNSIGNED_SHORT_5_5_5_1;if(i===Qc)return r.UNSIGNED_INT_5_9_9_9_REV;if(i===th)return r.UNSIGNED_INT_10F_11F_11F_REV;if(i===Zc)return r.BYTE;if(i===Kc)return r.SHORT;if(i===sr)return r.UNSIGNED_SHORT;if(i===Da)return r.INT;if(i===Ki)return r.UNSIGNED_INT;if(i===Ei)return r.FLOAT;if(i===Qi)return r.HALF_FLOAT;if(i===eh)return r.ALPHA;if(i===ih)return r.RGB;if(i===tn)return r.RGBA;if(i===cn)return r.DEPTH_COMPONENT;if(i===pn)return r.DEPTH_STENCIL;if(i===Fa)return r.RED;if(i===Oa)return r.RED_INTEGER;if(i===Yn)return r.RG;if(i===Ba)return r.RG_INTEGER;if(i===za)return r.RGBA_INTEGER;if(i===io||i===no||i===so||i===ro)if(o===me)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===io)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===no)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===so)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ro)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===io)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===no)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===so)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ro)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ga||i===Va||i===Ha||i===Wa)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Ga)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Va)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ha)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Wa)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===qa||i===Xa||i===$a||i===Ya||i===Ja||i===oo||i===ja)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===qa||i===Xa)return o===me?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===$a)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ya)return s.COMPRESSED_R11_EAC;if(i===Ja)return s.COMPRESSED_SIGNED_R11_EAC;if(i===oo)return s.COMPRESSED_RG11_EAC;if(i===ja)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Za||i===Ka||i===Qa||i===tl||i===el||i===il||i===nl||i===sl||i===rl||i===ol||i===al||i===ll||i===cl||i===hl)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Za)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ka)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Qa)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===tl)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===el)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===il)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===nl)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===sl)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===rl)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ol)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===al)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ll)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===cl)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===hl)return o===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ul||i===dl||i===fl)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===ul)return o===me?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===dl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===fl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===pl||i===ml||i===ao||i===gl)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===pl)return s.COMPRESSED_RED_RGTC1_EXT;if(i===ml)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ao)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===gl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===us?r.UNSIGNED_INT_24_8:r[i]!==void 0?r[i]:null}return{convert:e}}var px=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,mx=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Ah=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Vr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new di({vertexShader:px,fragmentShader:mx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new $t(new Bi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Eh=class extends hn{constructor(t,e){super();let i=this,n=null,s=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,p=null,v=typeof XRWebGLBinding!="undefined",m=new Ah,g={},_=e.getContextAttributes(),M=null,b=null,w=[],S=[],x=new zt,A=null,L=null,C=new hi;C.viewport=new Te;let k=new hi;k.viewport=new Te;let N=[C,k],I=new Ca,U=null,R=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let lt=w[$];return lt===void 0&&(lt=new Js,w[$]=lt),lt.getTargetRaySpace()},this.getControllerGrip=function($){let lt=w[$];return lt===void 0&&(lt=new Js,w[$]=lt),lt.getGripSpace()},this.getHand=function($){let lt=w[$];return lt===void 0&&(lt=new Js,w[$]=lt),lt.getHandSpace()};function z($){let lt=S.indexOf($.inputSource);if(lt===-1)return;let At=w[lt];At!==void 0&&(At.update($.inputSource,$.frame,l||o),At.dispatchEvent({type:$.type,data:$.inputSource}))}function O(){n.removeEventListener("select",z),n.removeEventListener("selectstart",z),n.removeEventListener("selectend",z),n.removeEventListener("squeeze",z),n.removeEventListener("squeezestart",z),n.removeEventListener("squeezeend",z),n.removeEventListener("end",O),n.removeEventListener("inputsourceschange",j);for(let $=0;$<w.length;$++){let lt=S[$];lt!==null&&(S[$]=null,w[$].disconnect(lt))}U=null,R=null,m.reset();for(let $ in g)delete g[$];if(t.setRenderTarget(M),f=null,d=null,u=null,n=null,b=null,Et.stop(),i.isPresenting=!1,t.setPixelRatio(A),t.setSize(x.width,x.height,!1),L!==null){let $=L.camera;$.fov=L.fov,$.zoom=L.zoom,$.updateProjectionMatrix(),L=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){s=$,i.isPresenting===!0&&qt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,i.isPresenting===!0&&qt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(n,e)),u},this.getFrame=function(){return p},this.getSession=function(){return n},this.setSession=async function($){if(n=$,n!==null){if(M=t.getRenderTarget(),n.addEventListener("select",z),n.addEventListener("selectstart",z),n.addEventListener("selectend",z),n.addEventListener("squeeze",z),n.addEventListener("squeezestart",z),n.addEventListener("squeezeend",z),n.addEventListener("end",O),n.addEventListener("inputsourceschange",j),_.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let At=null,Ft=null,dt=null;_.depth&&(dt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,At=_.stencil?pn:cn,Ft=_.stencil?us:Ki);let kt={colorFormat:e.RGBA8,depthFormat:dt,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(kt),n.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),b=new Ti(d.textureWidth,d.textureHeight,{format:tn,type:yi,depthTexture:new Pn(d.textureWidth,d.textureHeight,Ft,void 0,void 0,void 0,void 0,void 0,void 0,At),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let At={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(n,e,At),n.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new Ti(f.framebufferWidth,f.framebufferHeight,{format:tn,type:yi,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await n.requestReferenceSpace(a),Et.setContext(n),Et.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function j($){for(let lt=0;lt<$.removed.length;lt++){let At=$.removed[lt],Ft=S.indexOf(At);Ft>=0&&(S[Ft]=null,w[Ft].disconnect(At))}for(let lt=0;lt<$.added.length;lt++){let At=$.added[lt],Ft=S.indexOf(At);if(Ft===-1){for(let kt=0;kt<w.length;kt++)if(kt>=S.length){S.push(At),Ft=kt;break}else if(S[kt]===null){S[kt]=At,Ft=kt;break}if(Ft===-1)break}let dt=w[Ft];dt&&dt.connect(At)}}function V($,lt){lt===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(lt.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(n===null)return;let lt=$.near,At=$.far;m.texture!==null&&(m.depthNear>0&&(lt=m.depthNear),m.depthFar>0&&(At=m.depthFar)),I.near=k.near=C.near=lt,I.far=k.far=C.far=At,(U!==I.near||R!==I.far)&&(n.updateRenderState({depthNear:I.near,depthFar:I.far}),U=I.near,R=I.far),I.layers.mask=$.layers.mask|6,C.layers.mask=I.layers.mask&-5,k.layers.mask=I.layers.mask&-3;let Ft=$.parent,dt=I.cameras;V(I,Ft);for(let kt=0;kt<dt.length;kt++)V(dt[kt],Ft);I.projectionMatrix.copy(C.projectionMatrix),I.projectionMatrixInverse.copy(C.projectionMatrixInverse),L===null&&$.isPerspectiveCamera&&(L={camera:$,fov:$.fov,zoom:$.zoom}),W($,I,Ft)};function W($,lt,At){At===null?$.matrix.copy(lt.matrixWorld):($.matrix.copy(At.matrixWorld),$.matrix.invert(),$.matrix.multiply(lt.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(lt.projectionMatrix),$.projectionMatrixInverse.copy(lt.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=la*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function($){c=$,d!==null&&(d.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function($){return g[$]};let K=null;function st($,lt){if(h=lt.getViewerPose(l||o),p=lt,h!==null){let At=h.views;f!==null&&(t.setRenderTargetFramebuffer(b,f.framebuffer),t.setRenderTarget(b));let Ft=!1;At.length!==I.cameras.length&&(I.cameras.length=0,Ft=!0);for(let Ot=0;Ot<At.length;Ot++){let ce=At[Ot],_e=null;if(f!==null)_e=f.getViewport(ce);else{let Oe=u.getViewSubImage(d,ce);_e=Oe.viewport,Ot===0&&(t.setRenderTargetTextures(b,Oe.colorTexture,Oe.depthStencilTexture),t.setRenderTarget(b))}let ee=N[Ot];ee===void 0&&(ee=new hi,ee.layers.enable(Ot),ee.viewport=new Te,N[Ot]=ee),ee.matrix.fromArray(ce.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(ce.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(_e.x,_e.y,_e.width,_e.height),Ot===0&&(I.matrix.copy(ee.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Ft===!0&&I.cameras.push(ee)}let dt=n.enabledFeatures;if(dt&&dt.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&v){u=i.getBinding();let Ot=u.getDepthInformation(At[0]);Ot&&Ot.isValid&&Ot.texture&&m.init(Ot,n.renderState)}if(dt&&dt.includes("camera-access")&&v){t.state.unbindTexture(),u=i.getBinding();for(let Ot=0;Ot<At.length;Ot++){let ce=At[Ot].camera;if(ce){let _e=g[ce];_e||(_e=new Vr,g[ce]=_e);let ee=u.getCameraImage(ce);_e.sourceTexture=ee}}}}for(let At=0;At<w.length;At++){let Ft=S[At],dt=w[At];Ft!==null&&dt!==void 0&&dt.update(Ft,lt,l||o)}K&&K($,lt),lt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:lt}),p=null}let Et=new tf;Et.setAnimationLoop(st),this.setAnimationLoop=function($){K=$},this.dispose=function(){}}},gx=new ge,uf=new Yt;uf.set(-1,0,0,0,1,0,0,0,1);function yx(r,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,lh(r)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function n(m,g,_,M,b){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?s(m,g):g.isMeshLambertMaterial?(s(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(s(m,g),u(m,g)):g.isMeshPhongMaterial?(s(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(s(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,b)):g.isMeshMatcapMaterial?(s(m,g),p(m,g)):g.isMeshDepthMaterial?s(m,g):g.isMeshDistanceMaterial?(s(m,g),v(m,g)):g.isMeshNormalMaterial?s(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?c(m,g,_,M):g.isSpriteMaterial?l(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Ke&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Ke&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let _=t.get(g),M=_.envMap,b=_.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(gx.makeRotationFromEuler(b)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(uf),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,_,M){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=M*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,_){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Ke&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){let _=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function xx(r,t,e,i){let n={},s={};function o(_,M){let b=M.program;i.uniformBlockBinding(_,b,n[_.id])}function a(_,M){let b=n[_.id];b===void 0&&(p(_),b=c(_),n[_.id]=b,_.addEventListener("dispose",m));let w=M.program;i.updateUBOMapping(_,w);let S=t.render.frame;s[_.id]!==S&&(l(_),s[_.id]=S)}function c(_){let M=r.createBuffer(),b=_.__size,w=_.usage;return r.bindBuffer(r.UNIFORM_BUFFER,M),r.bufferData(r.UNIFORM_BUFFER,b,w),r.bindBuffer(r.UNIFORM_BUFFER,null),M}function l(_){let M=n[_.id],b=_.uniforms,w=_.__cache;r.bindBuffer(r.UNIFORM_BUFFER,M);for(let S=0,x=b.length;S<x;S++){let A=b[S];if(Array.isArray(A))for(let L=0,C=A.length;L<C;L++)h(A[L],S,L,w);else h(A,S,0,w)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function h(_,M,b,w){if(d(_,M,b,w)===!0){let S=_.__offset,x=_.value;if(Array.isArray(x)){let A=0;for(let L=0;L<x.length;L++){let C=x[L],k=v(C,!0);u(C,_.__data,A),A+=k.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,_.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,S,_.__data)}}function u(_,M,b){typeof _=="number"||typeof _=="boolean"?M[b]=_:_.isMatrix3?(M[b]=_.elements[0],M[b+1]=_.elements[1],M[b+2]=_.elements[2],M[b+3]=0,M[b+4]=_.elements[3],M[b+5]=_.elements[4],M[b+6]=_.elements[5],M[b+7]=0,M[b+8]=_.elements[6],M[b+9]=_.elements[7],M[b+10]=_.elements[8],M[b+11]=0):ArrayBuffer.isView(_)?M.set(_.subarray(0,M.length-b),b):_.toArray(M,b)}function d(_,M,b,w){let S=_.value,x=M+"_"+b;if(Array.isArray(S)){w[x]===void 0&&(w[x]=[]);let A=w[x],L=!1;for(let C=0;C<S.length;C++)f(S[C],A,C)===!0&&(L=!0);return L}return f(S,w,x)}function f(_,M,b){if(M[b]===void 0)return typeof _=="number"||typeof _=="boolean"?M[b]=_:ArrayBuffer.isView(_)?M[b]=_.slice():M[b]=_.clone(),!0;{let w=M[b];if(typeof _=="number"||typeof _=="boolean"){if(w!==_)return M[b]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(w.equals(_)===!1)return w.copy(_),!0}}return!1}function p(_){let M=_.uniforms,b=0,w=16;for(let x=0,A=M.length;x<A;x++){let L=Array.isArray(M[x])?M[x]:[M[x]];for(let C=0,k=L.length;C<k;C++){let N=L[C],I=Array.isArray(N.value)?N.value:[N.value],U=Array.isArray(M[x])||Array.isArray(N.value),R=b;for(let O=0,j=I.length;O<j;O++){let V=I[O],W=v(V,U),K=b%w,st=K%W.boundary,Et=K+st;b+=st,Et!==0&&w-Et<W.storage&&(b+=w-Et),O===0&&(R=b),b+=W.storage}let z=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new z((b-R)/Float32Array.BYTES_PER_ELEMENT),N.__offset=R}}let S=b%w;return S>0&&(b+=w-S),_.__size=b,_.__cache={},this}function v(_,M){let b={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(b.boundary=4,b.storage=4):_.isVector2?(b.boundary=8,b.storage=8):_.isVector3||_.isColor?(b.boundary=16,b.storage=12):_.isVector4?(b.boundary=16,b.storage=16):_.isMatrix3?(b.boundary=16,b.storage=48):_.isMatrix4?(b.boundary=16,b.storage=64):_.isTexture?qt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(b.boundary=16,b.storage=_.byteLength):qt("WebGLRenderer: Unsupported uniform value type.",_),M===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(_){let M=_.target;M.removeEventListener("dispose",m),r.deleteBuffer(n[M.id]),delete n[M.id],delete s[M.id]}function g(){for(let _ in n)r.deleteBuffer(n[_]);n={},s={}}return{bind:o,update:a,dispose:g}}var vx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),mn=null;function _x(){return mn===null&&(mn=new Fr(vx,16,16,Yn,Qi),mn.name="DFG_LUT",mn.minFilter=Ze,mn.magFilter=Ze,mn.wrapS=an,mn.wrapT=an,mn.generateMipmaps=!1,mn.needsUpdate=!0),mn}var Al=class{constructor(t={}){let{canvas:e=Sd(),context:i=null,depth:n=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=yi}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext!="undefined"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let v=f,m=new Set([za,Ba,Oa]),g=new Set([yi,Ki,sr,us,Na,Ua]),_=new Uint32Array(4),M=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,S=null,x=[],A=[],L=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=zi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,k=!1,N=null,I=null,U=null,R=null;this._outputColorSpace=Xe;let z=0,O=0,j=null,V=-1,W=null,K=new Te,st=new Te,Et=null,$=new ht(0),lt=0,At=e.width,Ft=e.height,dt=1,kt=null,ue=null,Ot=new Te(0,0,At,Ft),ce=new Te(0,0,At,Ft),_e=!1,ee=new Vn,Oe=new fa,Re=!1,Qe=!1,be=new ge,pi=new H,Be=new Te,_i={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Pi=!1;function Ii(){return j===null?dt:1}let G=i;function ki(E,F){return e.getContext(E,F)}let Ce,Pe,pt,We,Gt,Jt,P,T,q,rt,nt,ut,mt,et,it,ft,Rt,D,tt,ot,ct,xt,_t;try{let E={alpha:!0,depth:n,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ia}`),e.addEventListener("webglcontextlost",jt,!1),e.addEventListener("webglcontextrestored",Dt,!1),e.addEventListener("webglcontextcreationerror",bt,!1),G===null){let F="webgl2";if(G=ki(F,E),G===null)throw ki(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Vt()}catch(E){throw e.removeEventListener("webglcontextlost",jt,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),Bt("WebGLRenderer: "+E.message),E}function Vt(){Ce=new Ig(G),Ce.init(),ct=new fx(G,Ce),Pe=new _g(G,Ce,t,ct),pt=new ux(G,Ce),Pe.reversedDepthBuffer&&d&&pt.buffers.depth.setReversed(!0),I=G.createFramebuffer(),U=G.createFramebuffer(),R=G.createFramebuffer(),We=new Dg(G),Gt=new Zy,Jt=new dx(G,Ce,pt,Gt,Pe,ct,We),P=new Pg(C),T=new Lp(G),xt=new xg(G,T),q=new kg(G,T,We,xt),rt=new Ug(G,q,T,xt,We),D=new Ng(G,Pe,Jt),it=new bg(Gt),nt=new jy(C,P,Ce,Pe,xt,it),ut=new yx(C,Gt),mt=new Qy,et=new rx(Ce),Rt=new yg(C,P,pt,rt,p,c),ft=new hx(C,rt,Pe),_t=new xx(G,We,Pe,pt),tt=new vg(G,Ce,We),ot=new Lg(G,Ce,We),We.programs=nt.programs,C.capabilities=Pe,C.extensions=Ce,C.properties=Gt,C.renderLists=mt,C.shadowMap=ft,C.state=pt,C.info=We}v!==yi&&(L=new Og(v,e.width,e.height,a,n,s));let at=new Eh(C,G);this.xr=at,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let E=Ce.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Ce.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return dt},this.setPixelRatio=function(E){E===void 0||E===dt||(dt=E,this.setSize(At,Ft,!1))},this.getSize=function(E){return E.set(At,Ft)},this.setSize=function(E,F,Z=!0){if(at.isPresenting){qt("WebGLRenderer: Can't change size while VR device is presenting.");return}At=E,Ft=F,e.width=Math.floor(E*dt),e.height=Math.floor(F*dt),Z===!0&&(e.style.width=E+"px",e.style.height=F+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,E,F)},this.getDrawingBufferSize=function(E){return E.set(At*dt,Ft*dt).floor()},this.setDrawingBufferSize=function(E,F,Z){At=E,Ft=F,dt=Z,e.width=Math.floor(E*Z),e.height=Math.floor(F*Z),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,E,F)},this.setEffects=function(E){if(v===yi){Bt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let F=0;F<E.length;F++)if(E[F].isOutputPass===!0){qt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(K)},this.getViewport=function(E){return E.copy(Ot)},this.setViewport=function(E,F,Z,X){E.isVector4?Ot.set(E.x,E.y,E.z,E.w):Ot.set(E,F,Z,X),pt.viewport(K.copy(Ot).multiplyScalar(Ii()).round())},this.getScissor=function(E){return E.copy(ce)},this.setScissor=function(E,F,Z,X){E.isVector4?ce.set(E.x,E.y,E.z,E.w):ce.set(E,F,Z,X),pt.scissor(st.copy(ce).multiplyScalar(Ii()).round())},this.getScissorTest=function(){return _e},this.setScissorTest=function(E){pt.setScissorTest(_e=E)},this.setOpaqueSort=function(E){kt=E},this.setTransparentSort=function(E){ue=E},this.getClearColor=function(E){return E.copy(Rt.getClearColor())},this.setClearColor=function(){Rt.setClearColor(...arguments)},this.getClearAlpha=function(){return Rt.getClearAlpha()},this.setClearAlpha=function(){Rt.setClearAlpha(...arguments)},this.clear=function(E=!0,F=!0,Z=!0){let X=0;if(E){let Y=!1;if(j!==null){let gt=j.texture.format;Y=m.has(gt)}if(Y){let gt=j.texture.type,Ct=g.has(gt),yt=Rt.getClearColor(),Mt=Rt.getClearAlpha(),Nt=yt.r,Wt=yt.g,re=yt.b;Ct?(_[0]=Nt,_[1]=Wt,_[2]=re,_[3]=Mt,G.clearBufferuiv(G.COLOR,0,_)):(M[0]=Nt,M[1]=Wt,M[2]=re,M[3]=Mt,G.clearBufferiv(G.COLOR,0,M))}else X|=G.COLOR_BUFFER_BIT}F&&(X|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(X|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&G.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),N=E},this.dispose=function(){e.removeEventListener("webglcontextlost",jt,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),L!==null&&L.dispose(),Rt.dispose(),mt.dispose(),et.dispose(),Jt.dispose(),Gt.dispose(),P.dispose(),rt.dispose(),q.dispose(),xt.dispose(),_t.dispose(),nt.dispose(),at.dispose(),at.removeEventListener("sessionstart",Bh),at.removeEventListener("sessionend",zh),Qn.stop()};function jt(E){E.preventDefault(),Cr("WebGLRenderer: Context Lost."),k=!0}function Dt(){Cr("WebGLRenderer: Context Restored."),k=!1;let E=We.autoReset,F=ft.enabled,Z=ft.autoUpdate,X=ft.needsUpdate,Y=ft.type;Vt(),We.autoReset=E,ft.enabled=F,ft.autoUpdate=Z,ft.needsUpdate=X,ft.type=Y}function bt(E){Bt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Kt(E){let F=E.target;F.removeEventListener("dispose",Kt),ze(F)}function ze(E){Gi(E),Gt.remove(E)}function Gi(E){let F=Gt.get(E).programs;F!==void 0&&(F.forEach(function(Z){nt.releaseProgram(Z)}),(E.isShaderMaterial||E.isNodeMaterial)&&nt.releaseShaderCache(E))}this.renderBufferDirect=function(E,F,Z,X,Y,gt){F===null&&(F=_i);let Ct=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,yt=Bf(E,F,Z,X,Y);pt.setMaterial(X,Ct);let Mt=Z.index,Nt=1;if(X.wireframe===!0){if(Mt=q.getWireframeAttribute(Z),Mt===void 0)return;Nt=2}let Wt=Z.drawRange,re=Z.attributes.position,Lt=Wt.start*Nt,ie=(Wt.start+Wt.count)*Nt;gt!==null&&(Lt=Math.max(Lt,gt.start*Nt),ie=Math.min(ie,(gt.start+gt.count)*Nt)),Mt!==null?(Lt=Math.max(Lt,0),ie=Math.min(ie,Mt.count)):re!=null&&(Lt=Math.max(Lt,0),ie=Math.min(ie,re.count));let Ne=ie-Lt;if(Ne<0||Ne===1/0)return;xt.setup(Y,X,yt,Z,Mt);let we,Me=tt;if(Mt!==null&&(we=T.get(Mt),Me=ot,Me.setIndex(we)),Y.isMesh)X.wireframe===!0?(pt.setLineWidth(X.wireframeLinewidth*Ii()),Me.setMode(G.LINES)):Me.setMode(G.TRIANGLES);else if(Y.isLine){let ti=X.linewidth;ti===void 0&&(ti=1),pt.setLineWidth(ti*Ii()),Y.isLineSegments?Me.setMode(G.LINES):Y.isLineLoop?Me.setMode(G.LINE_LOOP):Me.setMode(G.LINE_STRIP)}else Y.isPoints?Me.setMode(G.POINTS):Y.isSprite&&Me.setMode(G.TRIANGLES);if(Y.isBatchedMesh)if(Ce.get("WEBGL_multi_draw"))Me.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let ti=Y._multiDrawStarts,Pt=Y._multiDrawCounts,li=Y._multiDrawCount,de=Mt?T.get(Mt).bytesPerElement:1,ts=Gt.get(X).currentProgram.getUniforms();for(let ei=0;ei<li;ei++)ts.setValue(G,"_gl_DrawID",ei),Me.render(ti[ei]/de,Pt[ei])}else if(Y.isInstancedMesh)Me.renderInstances(Lt,Ne,Y.count);else if(Z.isInstancedBufferGeometry){let ti=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Pt=Math.min(Z.instanceCount,ti);Me.renderInstances(Lt,Ne,Pt)}else Me.render(Lt,Ne)};function Oh(E,F,Z,X){N!==null&&E.isNodeMaterial&&N.setObject(X,E),Re===!0&&it.setState(E,Z,!1),E.transparent===!0&&E.side===fi&&E.forceSinglePass===!1?(E.side=Ke,E.needsUpdate=!0,dr(E,F,X),E.side=Xn,E.needsUpdate=!0,dr(E,F,X),E.side=fi):dr(E,F,X)}this.compile=function(E,F,Z=null){Z===null&&(Z=E),N!==null&&N.renderStart(E,F,Z),S=et.get(Z),S.init(F),A.push(S),Z.traverseVisible(function(Y){Y.isLight&&Y.layers.test(F.layers)&&(S.pushLight(Y),Y.castShadow&&S.pushShadow(Y))}),E!==Z&&E.traverseVisible(function(Y){Y.isLight&&Y.layers.test(F.layers)&&(S.pushLight(Y),Y.castShadow&&S.pushShadow(Y))}),S.setupLights(),N!==null&&N.updateLights(S.state.lightsArray),Qe=this.localClippingEnabled,Re=it.init(this.clippingPlanes,Qe),Re===!0&&it.setGlobalState(this.clippingPlanes,F),N!==null&&ft.render(S.state.shadowsArray,Z,F);let X=new Set;return E.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let gt=Y.material;if(gt)if(Array.isArray(gt))for(let Ct=0;Ct<gt.length;Ct++){let yt=gt[Ct];Oh(yt,Z,F,Y),X.add(yt)}else Oh(gt,Z,F,Y),X.add(gt)}),S=A.pop(),N!==null&&N.renderEnd(),X},this.compileAsync=function(E,F,Z=null){let X=this.compile(E,F,Z);return new Promise(Y=>{function gt(){if(X.forEach(function(Ct){let Mt=Gt.get(Ct).currentProgram;(Mt===void 0||Mt.isReady())&&X.delete(Ct)}),X.size===0){Y(E);return}setTimeout(gt,10)}Ce.get("KHR_parallel_shader_compile")!==null?gt():setTimeout(gt,10)})};let $l=null;function Ff(E){$l&&$l(E)}function Bh(){Qn.stop()}function zh(){Qn.start()}let Qn=new tf;Qn.setAnimationLoop(Ff),typeof self!="undefined"&&Qn.setContext(self),this.setAnimationLoop=function(E){$l=E,at.setAnimationLoop(E),E===null?Qn.stop():Qn.start()},at.addEventListener("sessionstart",Bh),at.addEventListener("sessionend",zh),this.render=function(E,F){if(F!==void 0&&F.isCamera!==!0){Bt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;N!==null&&N.renderStart(E,F);let Z=at.enabled===!0&&at.isPresenting===!0,X=L!==null&&(j===null||Z)&&L.begin(C,j);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(at.cameraAutoUpdate===!0&&at.updateCamera(F),F=at.getCamera()),E.isScene===!0&&E.onBeforeRender(C,E,F,j),S=et.get(E,A.length),S.init(F),S.state.textureUnits=Jt.getTextureUnits(),A.push(S),be.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?Oe.setFromArrayCamera(F):ee.setFromProjectionMatrix(be,Fi,F.reversedDepth),Qe=this.localClippingEnabled,Re=it.init(this.clippingPlanes,Qe),w=mt.get(E,x.length),w.init(),x.push(w),this.info.render.frame++,at.enabled===!0&&at.isPresenting===!0){let Ct=C.xr.getDepthSensingMesh();Ct!==null&&Yl(Ct,F,-1/0,C.sortObjects)}Yl(E,F,0,C.sortObjects),w.finish(),N!==null&&N.updateLights(S.state.lightsArray),C.sortObjects===!0&&w.sort(kt,ue),Pi=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,Pi&&Rt.addToRenderList(w,E),this.info.autoReset===!0&&this.info.reset(),Re===!0&&it.beginShadows();let Y=S.state.shadowsArray;if(ft.render(Y,E,F),Re===!0&&it.endShadows(),(X&&L.hasRenderPass())===!1){let Ct=w.opaque,yt=w.transmissive;if(S.setupLights(),F.isArrayCamera){let Mt=F.cameras;if(yt.length>0)for(let Nt=0,Wt=Mt.length;Nt<Wt;Nt++){let re=Mt[Nt];Vh(Ct,yt,E,re)}Pi&&Rt.render(E);for(let Nt=0,Wt=Mt.length;Nt<Wt;Nt++){let re=Mt[Nt];Gh(w,E,re,re.viewport)}}else yt.length>0&&Vh(Ct,yt,E,F),Pi&&Rt.render(E),Gh(w,E,F)}j!==null&&O===0&&(Jt.updateMultisampleRenderTarget(j),Jt.updateRenderTargetMipmap(j)),X&&L.end(C),E.isScene===!0&&E.onAfterRender(C,E,F),xt.resetDefaultState(),V=-1,W=null,A.pop(),A.length>0?(S=A[A.length-1],Jt.setTextureUnits(S.state.textureUnits),Re===!0&&it.setGlobalState(C.clippingPlanes,S.state.camera)):S=null,x.pop(),x.length>0?w=x[x.length-1]:w=null,N!==null&&N.renderEnd()};function Yl(E,F,Z,X){if(E.visible===!1)return;if(E.layers.test(F.layers)){if(E.isGroup)Z=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(F);else if(E.isLight)S.pushLight(E),E.castShadow&&S.pushShadow(E);else if(E.isSprite){let Ct=F.isArrayCamera?Oe:ee;if(!E.frustumCulled||E.intersectsFrustum(Ct)){X&&Be.setFromMatrixPosition(E.matrixWorld).applyMatrix4(be);let yt=rt.update(E),Mt=E.material;Mt.visible&&w.push(E,yt,Mt,Z,Be.z,null,F)}}else if(E.isMesh||E.isLine||E.isPoints){let Ct=F.isArrayCamera?Oe:ee;if(!E.frustumCulled||E.intersectsFrustum(Ct)){let yt=rt.update(E),Mt=E.material;if(X&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Be.copy(E.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),Be.copy(yt.boundingSphere.center)),Be.applyMatrix4(E.matrixWorld).applyMatrix4(be)),Array.isArray(Mt)){let Nt=yt.groups;for(let Wt=0,re=Nt.length;Wt<re;Wt++){let Lt=Nt[Wt],ie=Mt[Lt.materialIndex];ie&&ie.visible&&w.push(E,yt,ie,Z,Be.z,Lt,F)}}else Mt.visible&&w.push(E,yt,Mt,Z,Be.z,null,F)}}}let gt=E.children;for(let Ct=0,yt=gt.length;Ct<yt;Ct++)Yl(gt[Ct],F,Z,X)}function Gh(E,F,Z,X){let{opaque:Y,transmissive:gt,transparent:Ct}=E;S.setupLightsView(Z),Re===!0&&it.setGlobalState(C.clippingPlanes,Z),X&&pt.viewport(K.copy(X)),Y.length>0&&fo(Y,F,Z),gt.length>0&&fo(gt,F,Z),Ct.length>0&&fo(Ct,F,Z),pt.buffers.depth.setTest(!0),pt.buffers.depth.setMask(!0),pt.buffers.color.setMask(!0),pt.setPolygonOffset(!1)}function Vh(E,F,Z,X){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[X.id]===void 0){let Lt=Ce.has("EXT_color_buffer_half_float")||Ce.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[X.id]=new Ti(1,1,{generateMipmaps:!0,type:Lt?Qi:yi,minFilter:Zi,samples:Math.max(4,Pe.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:oe.workingColorSpace})}let gt=S.state.transmissionRenderTarget[X.id],Ct=X.viewport||K;gt.setSize(Ct.z*C.transmissionResolutionScale,Ct.w*C.transmissionResolutionScale);let yt=C.getRenderTarget(),Mt=C.getActiveCubeFace(),Nt=C.getActiveMipmapLevel();C.setRenderTarget(gt),C.getClearColor($),lt=C.getClearAlpha(),lt<1&&C.setClearColor(16777215,.5),C.clear(),Pi&&Rt.render(Z);let Wt=C.toneMapping;C.toneMapping=zi;let re=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),S.setupLightsView(X),Re===!0&&it.setGlobalState(C.clippingPlanes,X),fo(E,Z,X),Jt.updateMultisampleRenderTarget(gt),Jt.updateRenderTargetMipmap(gt),Ce.has("WEBGL_multisampled_render_to_texture")===!1){let Lt=!1;for(let ie=0,Ne=F.length;ie<Ne;ie++){let we=F[ie],{object:Me,geometry:ti,material:Pt,group:li}=we;if(Pt.side===fi&&Me.layers.test(X.layers)){let de=Pt.side;Pt.side=Ke,Pt.needsUpdate=!0,Hh(Me,Z,X,ti,Pt,li),Pt.side=de,Pt.needsUpdate=!0,Lt=!0}}Lt===!0&&(Jt.updateMultisampleRenderTarget(gt),Jt.updateRenderTargetMipmap(gt))}C.setRenderTarget(yt,Mt,Nt),C.setClearColor($,lt),re!==void 0&&(X.viewport=re),C.toneMapping=Wt}function fo(E,F,Z){let X=F.isScene===!0?F.overrideMaterial:null;for(let Y=0,gt=E.length;Y<gt;Y++){let Ct=E[Y],{object:yt,geometry:Mt,group:Nt}=Ct,Wt=Ct.material;Wt.allowOverride===!0&&X!==null&&(Wt=X),yt.layers.test(Z.layers)&&Hh(yt,F,Z,Mt,Wt,Nt)}}function Hh(E,F,Z,X,Y,gt){N!==null&&Y.isNodeMaterial&&N.setObject(E,Y),E.onBeforeRender(C,F,Z,X,Y,gt),E.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),Y.onBeforeRender(C,F,Z,X,E,gt),Y.transparent===!0&&Y.side===fi&&Y.forceSinglePass===!1?(Y.side=Ke,Y.needsUpdate=!0,C.renderBufferDirect(Z,F,X,Y,E,gt),Y.side=Xn,Y.needsUpdate=!0,C.renderBufferDirect(Z,F,X,Y,E,gt),Y.side=fi):C.renderBufferDirect(Z,F,X,Y,E,gt),E.onAfterRender(C,F,Z,X,Y,gt)}function Wh(E){let F=0;for(let Z of E)Z.texture!==null&&F++;return F}function dr(E,F,Z){F.isScene!==!0&&(F=_i);let X=Gt.get(E),Y=S.state.lights,gt=S.state.shadowsArray,Ct=Y.state.version,yt=nt.getParameters(E,Y.state,gt,F,Z,S.state.lightProbeGridArray),Mt=nt.getProgramCacheKey(yt),Nt=X.programs;X.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?F.environment:null,X.fog=F.fog;let Wt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;X.envMap=P.get(E.envMap||X.environment,Wt),X.envMapRotation=X.environment!==null&&E.envMap===null?F.environmentRotation:E.envMapRotation,Nt===void 0&&(E.addEventListener("dispose",Kt),Nt=new Map,X.programs=Nt,X.programVariants=new Map);let re=Nt.get(Mt);if(re!==void 0){if(X.currentProgram===re&&X.lightsStateVersion===Ct)return Xh(E,yt),re}else yt.uniforms=nt.getUniforms(E),N!==null&&E.isNodeMaterial&&N.build(E,Z,yt),E.onBeforeCompile(yt,C),re=nt.acquireProgram(yt,Mt),Nt.set(Mt,re),X.uniforms=yt.uniforms;let Lt=X.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Lt.clippingPlanes=it.uniform),Xh(E,yt),X.needsLights=Gf(E),X.lightsStateVersion=Ct,X.needsLights&&(Lt.ambientLightColor.value=Y.state.ambient,Lt.sunLights.value=Y.state.sun,Lt.sunLightShadows.value=Y.state.sunShadow,Lt.directionalLights.value=Y.state.directional,Lt.directionalLightShadows.value=Y.state.directionalShadow,Lt.spotLights.value=Y.state.spot,Lt.spotLightShadows.value=Y.state.spotShadow,Lt.rectAreaLights.value=Y.state.rectArea,Lt.ltc_1.value=Y.state.rectAreaLTC1,Lt.ltc_2.value=Y.state.rectAreaLTC2,Lt.pointLights.value=Y.state.point,Lt.pointLightShadows.value=Y.state.pointShadow,Lt.hemisphereLights.value=Y.state.hemi,Lt.sunShadowMatrix.value=Y.state.sunShadowMatrix,Lt.sunShadowCascade.value=Y.state.sunShadowCascade,Lt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Lt.spotLightMatrix.value=Y.state.spotLightMatrix,Lt.spotLightMap.value=Y.state.spotLightMap,Lt.pointShadowMatrix.value=Y.state.pointShadowMatrix),X.numLightProbeGrids=Wh(S.state.lightProbeGridArray),X.currentProgram=re,X.uniformsList=null,re}function Of(E,F,Z,X,Y){let gt=Gt.get(E),Ct=gt.currentProgram.id+","+X+","+Y,yt=gt.programVariants.get(Ct);return yt===void 0?(yt=dr(E,F,Z),gt.programVariants.set(Ct,yt)):(gt.currentProgram=yt,gt.uniformsList=null,gt.outputColorSpace=X,gt.toneMapping=Y),yt}function qh(E){if(E.uniformsList===null){let F=E.currentProgram.getUniforms();E.uniformsList=rr.seqWithValue(F.seq,E.uniforms)}return E.uniformsList}function Xh(E,F){let Z=Gt.get(E);Z.outputColorSpace=F.outputColorSpace,Z.batching=F.batching,Z.batchingColor=F.batchingColor,Z.instancing=F.instancing,Z.instancingColor=F.instancingColor,Z.instancingMorph=F.instancingMorph,Z.skinning=F.skinning,Z.morphTargets=F.morphTargets,Z.morphNormals=F.morphNormals,Z.morphColors=F.morphColors,Z.morphTargetsCount=F.morphTargetsCount,Z.numClippingPlanes=F.numClippingPlanes,Z.numIntersection=F.numClipIntersection,Z.vertexAlphas=F.vertexAlphas,Z.vertexTangents=F.vertexTangents,Z.toneMapping=F.toneMapping}function Bf(E,F,Z,X,Y){F.isScene!==!0&&(F=_i),Jt.resetTextureUnits();let gt=F.fog,Ct=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?F.environment:null,yt=j===null?C.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:oe.workingColorSpace,Mt=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,Nt=P.get(X.envMap||Ct,Mt),Wt=X.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,re=!!Z.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Lt=!!Z.morphAttributes.position,ie=!!Z.morphAttributes.normal,Ne=!!Z.morphAttributes.color,we=zi;X.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(we=C.toneMapping);let Me=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,ti=Me!==void 0?Me.length:0,Pt=Gt.get(X),li=S.state.lights;if(Re===!0&&(Qe===!0||E!==W)){let Ae=E===W&&X.id===V;it.setState(X,E,Ae)}let de=!1,ts=!1;X.version===Pt.__version?Pt.needsLights&&Pt.lightsStateVersion!==li.state.version||Y.isBatchedMesh&&Pt.batching===!1||!Y.isBatchedMesh&&Pt.batching===!0||Y.isBatchedMesh&&Pt.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Pt.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Pt.instancing===!1||!Y.isInstancedMesh&&Pt.instancing===!0||Y.isSkinnedMesh&&Pt.skinning===!1||!Y.isSkinnedMesh&&Pt.skinning===!0||Y.isInstancedMesh&&Pt.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Pt.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Pt.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Pt.instancingMorph===!1&&Y.morphTexture!==null||Pt.envMap!==Nt||X.fog===!0&&Pt.fog!==gt||Pt.numClippingPlanes!==void 0&&(Pt.numClippingPlanes!==it.numPlanes||Pt.numIntersection!==it.numIntersection)||Pt.vertexAlphas!==Wt||Pt.vertexTangents!==re||Pt.morphTargets!==Lt||Pt.morphNormals!==ie||Pt.morphColors!==Ne||Pt.morphTargetsCount!==ti||Pt.numLightProbeGrids!==Wh(S.state.lightProbeGridArray)?de=!0:(Pt.outputColorSpace!==yt||Pt.toneMapping!==we)&&(ts=!0):(de=!0,Pt.__version=X.version);let ei=Pt.currentProgram;(de===!0||ts===!0)&&(ei=ts===!0?Of(X,F,Y,yt,we):dr(X,F,Y),N&&X.isNodeMaterial&&N.onUpdateProgram(X,ei,Pt));let po=!1,Ln=!1,es=!1,le=ei.getUniforms(),je=Pt.uniforms;if(pt.useProgram(ei.program)&&(po=!0,Ln=!0,es=!0),X.id!==V&&(V=X.id,Ln=!0),po||W!==E){pt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),le.setValue(G,"projectionMatrix",E.projectionMatrix),le.setValue(G,"viewMatrix",E.matrixWorldInverse);let qe=le.map.cameraPosition;qe!==void 0&&qe.setValue(G,pi.setFromMatrixPosition(E.matrixWorld)),Pe.logarithmicDepthBuffer&&le.setValue(G,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&le.setValue(G,"isOrthographic",E.isOrthographicCamera===!0),W!==E&&(W=E,Ln=!0,es=!0)}if(Pt.needsLights&&(li.state.sunShadowMap.length>0&&le.setValue(G,"sunShadowMap",li.state.sunShadowMap,Jt),li.state.directionalShadowMap.length>0&&le.setValue(G,"directionalShadowMap",li.state.directionalShadowMap,Jt),li.state.spotShadowMap.length>0&&le.setValue(G,"spotShadowMap",li.state.spotShadowMap,Jt),li.state.pointShadowMap.length>0&&le.setValue(G,"pointShadowMap",li.state.pointShadowMap,Jt)),Y.isSkinnedMesh){le.setOptional(G,Y,"bindMatrix"),le.setOptional(G,Y,"bindMatrixInverse");let Ae=Y.skeleton;Ae&&(Ae.boneTexture===null&&Ae.computeBoneTexture(),le.setValue(G,"boneTexture",Ae.boneTexture,Jt))}Y.isBatchedMesh&&(le.setOptional(G,Y,"batchingTexture"),le.setValue(G,"batchingTexture",Y._matricesTexture,Jt),le.setOptional(G,Y,"batchingIdTexture"),le.setValue(G,"batchingIdTexture",Y._indirectTexture,Jt),le.setOptional(G,Y,"batchingColorTexture"),Y._colorsTexture!==null&&le.setValue(G,"batchingColorTexture",Y._colorsTexture,Jt));let Vi=Z.morphAttributes;if((Vi.position!==void 0||Vi.normal!==void 0||Vi.color!==void 0)&&D.update(Y,Z,ei),(Ln||Pt.receiveShadow!==Y.receiveShadow)&&(Pt.receiveShadow=Y.receiveShadow,le.setValue(G,"receiveShadow",Y.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&F.environment!==null&&(je.envMapIntensity.value=F.environmentIntensity),je.dfgLUT!==void 0&&(je.dfgLUT.value=_x()),Ln){if(le.setValue(G,"toneMappingExposure",C.toneMappingExposure),Pt.needsLights&&zf(je,es),gt&&X.fog===!0&&ut.refreshFogUniforms(je,gt),ut.refreshMaterialUniforms(je,X,dt,Ft,S.state.transmissionRenderTarget[E.id]),Pt.needsLights&&Pt.numLightProbeGrids>0){let Ae=b,qe=0;for(let nn of S.state.lightProbeGridArray)nn.texture!==null&&(Ae.textures[qe]=nn.texture,Ae.min[qe]=nn.boundingBox.min,Ae.max[qe]=nn.boundingBox.max,Ae.resolution[qe]=nn.resolution,Ae.intensity[qe]=nn.intensity,qe++);for(let nn in Ae)Ae[nn].length=qe;je.probesSH.value=Ae.textures,je.probesMin.value=Ae.min,je.probesMax.value=Ae.max,je.probesResolution.value=Ae.resolution,je.probesIntensity.value=Ae.intensity}rr.upload(G,qh(Pt),je,Jt)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(rr.upload(G,qh(Pt),je,Jt),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&le.setValue(G,"center",Y.center),le.setValue(G,"modelViewMatrix",Y.modelViewMatrix),le.setValue(G,"normalMatrix",Y.normalMatrix),le.setValue(G,"modelMatrix",Y.matrixWorld),X.uniformsGroups!==void 0){let Ae=X.uniformsGroups;for(let qe=0,nn=Ae.length;qe<nn;qe++){let Yh=Ae[qe];_t.update(Yh,ei),_t.bind(Yh,ei)}}return ei}function zf(E,F){E.ambientLightColor.needsUpdate=F,E.sunLights.needsUpdate=F,E.sunLightShadows.needsUpdate=F,E.directionalLights.needsUpdate=F,E.directionalLightShadows.needsUpdate=F,E.pointLights.needsUpdate=F,E.pointLightShadows.needsUpdate=F,E.spotLights.needsUpdate=F,E.spotLightShadows.needsUpdate=F,E.rectAreaLights.needsUpdate=F,E.hemisphereLights.needsUpdate=F}function Gf(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(E,F,Z){let X=Gt.get(E);X.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Gt.get(E.texture).__webglTexture=F,Gt.get(E.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:Z,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,F){let Z=Gt.get(E);Z.__webglFramebuffer=F,Z.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(E,F=0,Z=0){j=E,z=F,O=Z;let X=null,Y=!1,gt=!1;if(E){let yt=Gt.get(E);if(yt.__useDefaultFramebuffer!==void 0){pt.bindFramebuffer(G.FRAMEBUFFER,yt.__webglFramebuffer),K.copy(E.viewport),st.copy(E.scissor),Et=E.scissorTest,pt.viewport(K),pt.scissor(st),pt.setScissorTest(Et),V=-1;return}else if(yt.__webglFramebuffer===void 0)Jt.setupRenderTarget(E);else if(yt.__hasExternalTextures)Jt.rebindTextures(E,Gt.get(E.texture).__webglTexture,Gt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Wt=E.depthTexture;if(yt.__boundDepthTexture!==Wt){if(Wt!==null&&Gt.has(Wt)&&(E.width!==Wt.image.width||E.height!==Wt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Jt.setupDepthRenderbuffer(E)}}let Mt=E.texture;(Mt.isData3DTexture||Mt.isDataArrayTexture||Mt.isCompressedArrayTexture)&&(gt=!0);let Nt=Gt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Nt[F])?X=Nt[F][Z]:X=Nt[F],Y=!0):E.samples>0&&Jt.useMultisampledRTT(E)===!1?X=Gt.get(E).__webglMultisampledFramebuffer:Array.isArray(Nt)?X=Nt[Z]:X=Nt,K.copy(E.viewport),st.copy(E.scissor),Et=E.scissorTest}else K.copy(Ot).multiplyScalar(dt).round(),st.copy(ce).multiplyScalar(dt).round(),Et=_e;if(Z!==0&&(X=I),pt.bindFramebuffer(G.FRAMEBUFFER,X)&&pt.drawBuffers(E,X),pt.viewport(K),pt.scissor(st),pt.setScissorTest(Et),Y){let yt=Gt.get(E.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+F,yt.__webglTexture,Z)}else if(gt){let yt=F;for(let Mt=0;Mt<E.textures.length;Mt++){let Nt=Gt.get(E.textures[Mt]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Mt,Nt.__webglTexture,Z,yt)}}else if(E!==null&&Z!==0){let yt=Gt.get(E.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,yt.__webglTexture,Z)}V=-1};function $h(E){let F=Gt.get(E);return(F.__readFormat!==E.format||F.__readType!==E.type)&&(F.__readFormat=E.format,F.__readType=E.type,F.__formatReadable=Pe.textureFormatReadable(E.format),F.__typeReadable=Pe.textureTypeReadable(E.type)),F}this.readRenderTargetPixels=function(E,F,Z,X,Y,gt,Ct,yt=0){if(!(E&&E.isWebGLRenderTarget)){Bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=Gt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ct!==void 0&&(Mt=Mt[Ct]),Array.isArray(Mt)&&(Mt=Mt[0]),Mt){let Nt=pt.getBoundFramebuffer(G.READ_FRAMEBUFFER);pt.bindFramebuffer(G.READ_FRAMEBUFFER,Mt);try{let Wt=E.textures[yt],re=Wt.format,Lt=Wt.type;E.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+yt);let ie=$h(Wt);if(ie.__formatReadable===!1){Bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ie.__typeReadable===!1){Bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=E.width-X&&Z>=0&&Z<=E.height-Y&&G.readPixels(F,Z,X,Y,ct.convert(re),ct.convert(Lt),gt)}finally{pt.bindFramebuffer(G.READ_FRAMEBUFFER,Nt)}}},this.readRenderTargetPixelsAsync=async function(E,F,Z,X,Y,gt,Ct,yt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=Gt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ct!==void 0&&(Mt=Mt[Ct]),Array.isArray(Mt)&&(Mt=Mt[0]),Mt)if(F>=0&&F<=E.width-X&&Z>=0&&Z<=E.height-Y){let Nt=pt.getBoundFramebuffer(G.READ_FRAMEBUFFER);pt.bindFramebuffer(G.READ_FRAMEBUFFER,Mt);let Wt=E.textures[yt],re=Wt.format,Lt=Wt.type;E.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+yt);let ie=$h(Wt);if(ie.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ie.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ne=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,Ne),G.bufferData(G.PIXEL_PACK_BUFFER,gt.byteLength,G.STREAM_READ),G.readPixels(F,Z,X,Y,ct.convert(re),ct.convert(Lt),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),pt.bindFramebuffer(G.READ_FRAMEBUFFER,Nt);let we=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await Td(G,we,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,Ne),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,gt),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(Ne),G.deleteSync(we),gt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,F=null,Z=0){let X=Math.pow(2,-Z),Y=Math.floor(E.image.width*X),gt=Math.floor(E.image.height*X),Ct=F!==null?F.x:0,yt=F!==null?F.y:0;Jt.setTexture2D(E,0),pt.activeTexture(G.TEXTURE0),G.copyTexSubImage2D(G.TEXTURE_2D,Z,0,0,Ct,yt,Y,gt),pt.unbindTexture()},this.copyTextureToTexture=function(E,F,Z=null,X=null,Y=0,gt=0){let Ct,yt,Mt,Nt,Wt,re,Lt,ie,Ne,we=E.isCompressedTexture?E.mipmaps[gt]:E.image;if(Z!==null)Ct=Z.max.x-Z.min.x,yt=Z.max.y-Z.min.y,Mt=Z.isBox3?Z.max.z-Z.min.z:1,Nt=Z.min.x,Wt=Z.min.y,re=Z.isBox3?Z.min.z:0;else{let le=Math.pow(2,-Y);Ct=Math.floor(E.width*le),yt=Math.floor(E.height*le),E.isDataArrayTexture?Mt=we.depth:E.isData3DTexture?Mt=Math.floor(we.depth*le):Mt=1,Nt=0,Wt=0,re=0}X!==null?(Lt=X.x,ie=X.y,Ne=X.z):(Lt=0,ie=0,Ne=0);let Me=ct.convert(F.format),ti=ct.convert(F.type),Pt;F.isData3DTexture?(Jt.setTexture3D(F,0),Pt=G.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Jt.setTexture2DArray(F,0),Pt=G.TEXTURE_2D_ARRAY):(Jt.setTexture2D(F,0),Pt=G.TEXTURE_2D),pt.activeTexture(G.TEXTURE0),pt.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,F.flipY),pt.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),pt.pixelStorei(G.UNPACK_ALIGNMENT,F.unpackAlignment);let li=pt.getParameter(G.UNPACK_ROW_LENGTH),de=pt.getParameter(G.UNPACK_IMAGE_HEIGHT),ts=pt.getParameter(G.UNPACK_SKIP_PIXELS),ei=pt.getParameter(G.UNPACK_SKIP_ROWS),po=pt.getParameter(G.UNPACK_SKIP_IMAGES);pt.pixelStorei(G.UNPACK_ROW_LENGTH,we.width),pt.pixelStorei(G.UNPACK_IMAGE_HEIGHT,we.height),pt.pixelStorei(G.UNPACK_SKIP_PIXELS,Nt),pt.pixelStorei(G.UNPACK_SKIP_ROWS,Wt),pt.pixelStorei(G.UNPACK_SKIP_IMAGES,re);let Ln=E.isDataArrayTexture||E.isData3DTexture,es=F.isDataArrayTexture||F.isData3DTexture;if(E.isDepthTexture){let le=Gt.get(E),je=Gt.get(F),Vi=Gt.get(le.__renderTarget),Ae=Gt.get(je.__renderTarget);pt.bindFramebuffer(G.READ_FRAMEBUFFER,Vi.__webglFramebuffer),pt.bindFramebuffer(G.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let qe=0;qe<Mt;qe++)Ln&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Gt.get(E).__webglTexture,Y,re+qe),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Gt.get(F).__webglTexture,gt,Ne+qe)),G.blitFramebuffer(Nt,Wt,Nt+Ct,Wt+yt,Lt,ie,Lt+Ct,ie+yt,G.DEPTH_BUFFER_BIT,G.NEAREST);pt.bindFramebuffer(G.READ_FRAMEBUFFER,null),pt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(Y!==0||E.isRenderTargetTexture||Gt.has(E)){let le=Gt.get(E),je=Gt.get(F);pt.bindFramebuffer(G.READ_FRAMEBUFFER,U),pt.bindFramebuffer(G.DRAW_FRAMEBUFFER,R);for(let Vi=0;Vi<Mt;Vi++)Ln?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,le.__webglTexture,Y,re+Vi):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,le.__webglTexture,Y),es?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,je.__webglTexture,gt,Ne+Vi):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,je.__webglTexture,gt),Y!==0?G.blitFramebuffer(Nt,Wt,Nt+Ct,Wt+yt,Lt,ie,Lt+Ct,ie+yt,G.COLOR_BUFFER_BIT,G.NEAREST):es?G.copyTexSubImage3D(Pt,gt,Lt,ie,Ne+Vi,Nt,Wt,Ct,yt):G.copyTexSubImage2D(Pt,gt,Lt,ie,Nt,Wt,Ct,yt);pt.bindFramebuffer(G.READ_FRAMEBUFFER,null),pt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else es?E.isDataTexture||E.isData3DTexture?G.texSubImage3D(Pt,gt,Lt,ie,Ne,Ct,yt,Mt,Me,ti,we.data):F.isCompressedArrayTexture?G.compressedTexSubImage3D(Pt,gt,Lt,ie,Ne,we.width,we.height,Mt,Me,we.data):G.texSubImage3D(Pt,gt,Lt,ie,Ne,Ct,yt,Mt,Me,ti,we):E.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,gt,Lt,ie,Ct,yt,Me,ti,we.data):E.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,gt,Lt,ie,we.width,we.height,Me,we.data):G.texSubImage2D(G.TEXTURE_2D,gt,Lt,ie,Ct,yt,Me,ti,we);pt.pixelStorei(G.UNPACK_ROW_LENGTH,li),pt.pixelStorei(G.UNPACK_IMAGE_HEIGHT,de),pt.pixelStorei(G.UNPACK_SKIP_PIXELS,ts),pt.pixelStorei(G.UNPACK_SKIP_ROWS,ei),pt.pixelStorei(G.UNPACK_SKIP_IMAGES,po),gt===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&G.generateMipmap(Pt),pt.unbindTexture()},this.initRenderTarget=function(E){Gt.get(E).__webglFramebuffer===void 0&&Jt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Jt.setTextureCube(E,0):E.isData3DTexture?Jt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Jt.setTexture2DArray(E,0):Jt.setTexture2D(E,0),pt.unbindTexture()},this.resetState=function(){z=0,O=0,j=null,pt.reset(),xt.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=oe._getUnpackColorSpace()}};var Cl=new ht;function Tt(r){return Cl.set(r),[Cl.r,Cl.g,Cl.b]}function se(r,t){return[r[0]*t,r[1]*t,r[2]*t]}function Pl(r,t,e){return[r[0]+(t[0]-r[0])*e,r[1]+(t[1]-r[1])*e,r[2]+(t[2]-r[2])*e]}var Je=class{constructor(){this.p=[],this.n=[],this.c=[],this.u=[]}get empty(){return this.p.length===0}tri(t,e,i,n,s,o,a,c){this.p.push(t[0],t[1],t[2],e[0],e[1],e[2],i[0],i[1],i[2]);for(let l=0;l<3;l++)this.n.push(n[0],n[1],n[2]),this.c.push(s[0],s[1],s[2]);this.u.push(o[0],o[1],a[0],a[1],c[0],c[1])}quad(t,e,i,n,s,o,a){let c=e[0]-t[0],l=e[1]-t[1],h=e[2]-t[2],u=i[0]-t[0],d=i[1]-t[1],f=i[2]-t[2],p=l*f-h*d,v=h*u-c*f,m=c*d-l*u,g=a||bx;p*s[0]+v*s[1]+m*s[2]>=0?(this.tri(t,e,i,s,o,g[0],g[1],g[2]),this.tri(t,i,n,s,o,g[0],g[2],g[3])):(this.tri(t,i,e,s,o,g[0],g[2],g[1]),this.tri(t,n,i,s,o,g[0],g[3],g[2]))}box(t,e,i,n,s,o,a,c=null,l=!0){let h=u=>c&&c[u]||a;this.quad([t,o,e],[i,o,e],[i,o,n],[t,o,n],Jn,h("top")),this.quad([t,s,e],[i,s,e],[i,o,e],[t,o,e],jn,h("n")),this.quad([t,s,n],[i,s,n],[i,o,n],[t,o,n],xi,h("s")),this.quad([t,s,e],[t,s,n],[t,o,n],[t,o,e],lr,h("w")),this.quad([i,s,e],[i,s,n],[i,o,n],[i,o,e],ps,h("e")),l||this.quad([t,s,e],[i,s,e],[i,s,n],[t,s,n],Mx,h("top"))}cylinder(t,e,i,n,s,o,a=o,c=10){for(let l=0;l<c;l++){let h=l/c*Math.PI*2,u=(l+1)/c*Math.PI*2,d=(h+u)/2,f=[t+Math.cos(h)*i,e+Math.sin(h)*i],p=[t+Math.cos(u)*i,e+Math.sin(u)*i];this.quad([f[0],n,f[1]],[p[0],n,p[1]],[p[0],s,p[1]],[f[0],s,f[1]],[Math.cos(d),0,Math.sin(d)],o),this.tri([t,s,e],[p[0],s,p[1]],[f[0],s,f[1]],Jn,a,yn,yn,yn)}}wheel(t,e,i,n,s,o,a,c=8){for(let l=0;l<c;l++){let h=l/c*Math.PI*2,u=(l+1)/c*Math.PI*2,d=(h+u)/2,f=[t+Math.cos(h)*s,e+Math.sin(h)*s],p=[t+Math.cos(u)*s,e+Math.sin(u)*s];this.quad([f[0],f[1],i],[p[0],p[1],i],[p[0],p[1],n],[f[0],f[1],n],[Math.cos(d),Math.sin(d),0],o);let v=n>i?n:i;this.tri([t,e,v],[f[0],f[1],v],[p[0],p[1],v],[0,0,Math.sign(v)||1],a,yn,yn,yn)}}build(){let t=new He;return t.setAttribute("position",new ve(this.p,3)),t.setAttribute("normal",new ve(this.n,3)),t.setAttribute("color",new ve(this.c,3)),t.setAttribute("uv",new ve(this.u,2)),t.computeBoundingSphere(),t.computeBoundingBox(),t}},yn=[0,0],bx=[yn,yn,yn,yn],Jn=[0,1,0],Mx=[0,-1,0],jn=[0,0,-1],xi=[0,0,1],lr=[-1,0,0],ps=[1,0,0];function Ri(r,t){let e=document.createElement("canvas");return e.width=Math.ceil(r),e.height=Math.ceil(t),e}var vn=16;function xn(r,{repeat:t=!1,srgb:e=!0,mip:i=!0}={}){let n=new ls(r);return e&&(n.colorSpace=Xe),t&&(n.wrapS=n.wrapT=Ws),n.minFilter=i?Zi:Ze,n.generateMipmaps=i,n}function Il(r,t){let i=vn,n=32*i,s=Ri(n,n),o=Ri(n,n),a=s.getContext("2d"),c=o.getContext("2d"),l=Hi(t);a.fillStyle="#ffffff",a.fillRect(0,0,n,n),c.fillStyle="#000000",c.fillRect(0,0,n,n);let h=[B(y.amber,y.mist,.35),y.amber,B(y.amber,y.coral,.2),B(y.amber,y.mist,.6)],u=[B(y.teal,y.mist,.45),B(y.mist,y.teal,.2),y.mist];for(let d=0;d<i;d++){let f=r==="office"?l()<.45?.85:.12:.34,p=r==="office"&&l()<.55?u:h;for(let v=0;v<i;v++){let m=v*32,g=d*32;a.fillStyle="rgba(15,18,32,0.22)",a.fillRect(m,g+32-3,32,3);let _,M,b,w;r==="office"?(_=m+2,M=g+5,b=28,w=21,a.fillStyle="rgba(15,18,32,0.35)",a.fillRect(m+32-2,g,2,32)):r==="shed"?(_=m+4,M=g+8,b=24,w=8):(_=m+8,M=g+6,b=16,w=19);let S=l()<f;if(a.fillStyle=S?B(y.amber,y.mist,.5):B(y.ink,y.slate,.55),a.fillRect(_,M,b,w),r!=="office"&&(a.fillStyle="rgba(232,236,246,0.35)",a.fillRect(_-1,M+w,b+2,2)),S){let x=p[Math.floor(l()*p.length)],A=c.createLinearGradient(0,M,0,M+w);A.addColorStop(0,x),A.addColorStop(1,B(x,y.ink,.35)),c.fillStyle=A,c.globalAlpha=.55+l()*.45,c.fillRect(_,M,b,w),c.globalAlpha=1,l()<.3&&(c.fillStyle="rgba(0,0,0,0.6)",c.fillRect(_,M,b,w*(.25+l()*.4)))}else l()<.15&&(c.fillStyle=Q(y.teal,.25),c.fillRect(_+b*.3,M+w*.4,b*.35,w*.4))}}return{map:xn(s,{repeat:!0}),emissive:xn(o,{repeat:!0})}}function ms(r,t=.32){let i=Ri(128,128),n=i.getContext("2d"),s=n.createRadialGradient(128/2,128/2,0,128/2,128/2,128/2);return s.addColorStop(0,Q(r,1)),s.addColorStop(t,Q(r,.35)),s.addColorStop(1,Q(r,0)),n.fillStyle=s,n.fillRect(0,0,128,128),xn(i)}function df(){let e=Ri(256,128),i=e.getContext("2d"),n=i.createLinearGradient(0,0,256,0);n.addColorStop(0,Q(y.mist,.55)),n.addColorStop(.35,Q(y.mist,.22)),n.addColorStop(1,Q(y.mist,0)),i.fillStyle=n,i.beginPath(),i.moveTo(0,128/2-12),i.lineTo(256,0),i.lineTo(256,128),i.lineTo(0,128/2+12),i.closePath(),i.fill(),i.globalCompositeOperation="destination-in";let s=i.createLinearGradient(0,0,0,128);return s.addColorStop(0,"rgba(0,0,0,0)"),s.addColorStop(.3,"rgba(0,0,0,1)"),s.addColorStop(.7,"rgba(0,0,0,1)"),s.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=s,i.fillRect(0,0,256,128),xn(e)}function ff(){let t=Ri(64,64),e=t.getContext("2d");return e.filter="blur(6px)",e.fillStyle="rgba(15,18,32,0.9)",e.fillRect(12,12,40,40),e.filter="none",xn(t)}function pf(){let t=Ri(256,256),e=t.getContext("2d");return e.fillStyle=B(y.ink,y.slate,.6),e.beginPath(),e.arc(256/2,256/2,256*.46,0,Math.PI*2),e.fill(),e.strokeStyle=y.amber,e.lineWidth=8,e.setLineDash([18,12]),e.beginPath(),e.arc(256/2,256/2,256*.42,0,Math.PI*2),e.stroke(),e.setLineDash([]),e.strokeStyle=y.mist,e.lineWidth=14,e.lineCap="square",e.beginPath(),e.moveTo(256*.36,256*.32),e.lineTo(256*.36,256*.68),e.moveTo(256*.64,256*.32),e.lineTo(256*.64,256*.68),e.moveTo(256*.36,256*.5),e.lineTo(256*.64,256*.5),e.stroke(),xn(t)}function mf(r,t=y.amber,e=y.ink){let s=Ri(512,112),o=()=>{let c=s.getContext("2d");c.clearRect(0,0,512,112),c.fillStyle=e,c.fillRect(0,0,512,112),c.strokeStyle=t,c.lineWidth=6,c.strokeRect(9,9,494,94),c.fillStyle=t,c.font='900 62px "QR Display", "Arial Narrow", sans-serif',c.textAlign="center",c.textBaseline="middle",c.fillText(r,512/2,112/2+3)};o();let a=xn(s);return typeof document!="undefined"&&document.fonts&&document.fonts.ready&&document.fonts.ready.then(()=>{o(),a.needsUpdate=!0}),a}function gf(r){let e=Ri(256,256),i=e.getContext("2d"),n=256*.44;return i.fillStyle=Q(r,.16),i.beginPath(),i.arc(256/2,256/2,n,0,Math.PI*2),i.fill(),i.strokeStyle=r,i.lineWidth=10,i.setLineDash([26,18]),i.beginPath(),i.arc(256/2,256/2,n,0,Math.PI*2),i.stroke(),xn(e)}function yf(){let t=Ri(128,128),e=t.getContext("2d");return e.strokeStyle="#ffffff",e.lineWidth=7,e.beginPath(),e.arc(128/2,128/2,128*.44,0,Math.PI*2),e.stroke(),xn(t)}function xf(r,t,e){let n=Ri(128,128),s=n.getContext("2d"),o=96;s.translate(128/2,128/2),s.save(),s.translate(5,6),r.tagPath(s,o),s.fillStyle=Q(y.ink,.45),s.fill(),s.restore(),r.tagPath(s,o),s.fillStyle=t,s.fill(),s.lineWidth=5,s.strokeStyle=y.ink,s.stroke(),s.save(),s.clip(),s.fillStyle=Q(y.mist,.22),s.fillRect(-o/2,-o/2,o,o*.22),s.restore();let a=o/48;return s.fillStyle=y.ink,s.beginPath(),s.arc((10.5-24)*a,(10.5-24)*a,2.6*a+1.2,0,Math.PI*2),s.fill(),r.drawPinIcon(s,e,3,3,1.8),xn(n,{mip:!1})}function vf(){return{zenith:B(y.ink,y.slate,.15),horizon:B(y.slate,y.coral,.12),glow:B(y.slate,y.amber,.22)}}var _f=4,bf=4,Sx={tower:{atlas:"office",bay:10,floor:12},hall:{atlas:"res",bay:14,floor:18},row:{atlas:"res",bay:12,floor:14},building:{atlas:"res",bay:12,floor:14},house:{atlas:"res",bay:16,floor:15},warehouse:{atlas:"shed",bay:24,floor:30},garage:{atlas:"shed",bay:20,floor:30},booth:{atlas:"res",bay:12,floor:13}};function Mf(r,t,e){let i=new gi,n=e.maxAniso||1,s=[],o=C=>(s.push(C),C),a=e.groundScale||1.2,c=Se/_f,l=mi/bf,h=[];for(let C=0;C<bf;C++)for(let k=0;k<_f;k++){let N=k*c,I=C*l,U=Math.round(c*a),R=Math.round(l*a),z=Ri(U,R),O=z.getContext("2d");O.fillStyle=Qt.grass,O.fillRect(0,0,U,R),O.setTransform(a,0,0,a,-N*a,-I*a);let j={x0:N-4,y0:I-4,x1:N+c+4,y1:I+l+4};r.drawGround(O,j,{camera:{x:0,y:0,zoom:1}}),Cx(O,r,t,j),Px(O,r,t,j);let V=new ls(z);V.colorSpace=Xe,V.anisotropy=n,V.minFilter=Zi;let W=o(new ye({map:V}));o(V),h.push(W);let K=o(new Bi(c,l)),st=new $t(K,W);st.rotation.x=-Math.PI/2,st.position.set(N+c/2,0,I+l/2),st.matrixAutoUpdate=!1,st.updateMatrix(),i.add(st)}{let C=o(new ye({color:new ht(B(y.ink,y.teal,.2))})),k=o(new Bi(14e3,14e3)),N=new $t(k,C);N.rotation.x=-Math.PI/2,N.position.set(Se/2,-1.5,mi/2-4e3),i.add(N)}let u={office:Il("office",11),res:Il("res",23),shed:Il("shed",37)},d={office:new Je,res:new Je,shed:new Je},f=new Je,p=new Je,v=[],m=o(pf()),g=null;for(let C of t.buildings){let k=Sx[C.kind],N=(C.detail+7)*31,I=N%vn/vn,U=Math.floor(N/vn)%vn/vn;C.parts.forEach((R,z)=>{let O=Tt(R.roof),j=Tt(C.kind==="container"?R.roof:wx(R.roof)),V=R.x,W=R.y,K=R.x+R.w,st=R.y+R.h,Et=R.z0,$=R.z1,lt=C.kind==="house"&&z===0;lt||f.quad([V,$,W],[K,$,W],[K,$,st],[V,$,st],Jn,R.parapet?se(O,.86):O);let At=k&&R.windows&&$-Et>16,Ft=[[[V,W],[K,W],jn,R.w],[[K,st],[V,st],xi,R.w],[[V,st],[V,W],lr,R.h],[[K,W],[K,st],ps,R.h]];for(let[dt,kt,ue,Ot]of Ft){let ce=[dt[0],Et,dt[1]],_e=[kt[0],Et,kt[1]],ee=[kt[0],$,kt[1]],Oe=[dt[0],$,dt[1]];if(At){let Re=Math.max(1,Math.round(Ot/k.bay)),Qe=I+(ue===xi||ue===ps?.5:0),be=Qe+Re/vn,pi=U+Et/k.floor/vn,Be=U+$/k.floor/vn;d[k.atlas].quad(ce,_e,ee,Oe,ue,j,[[Qe,pi],[be,pi],[be,Be],[Qe,Be]])}else f.quad(ce,_e,ee,Oe,ue,C.kind==="container"?Tx(j,ue):j)}if(R.parapet&&R.w>14&&R.h>14){let ue=Tt(R.rim||R.roof);f.box(V,W,K,W+2.2,$,$+3.2,ue),f.box(V,st-2.2,K,st,$,$+3.2,ue),f.box(V,W+2.2,V+2.2,st-2.2,$,$+3.2,ue),f.box(K-2.2,W+2.2,K,st-2.2,$,$+3.2,ue)}if(C.kind==="container"){let dt=se(j,.7);for(let kt=V+4;kt<K-2;kt+=5)f.quad([kt,Et,W-.3],[kt+1.4,Et,W-.3],[kt+1.4,$,W-.3],[kt,$,W-.3],jn,dt),f.quad([kt,Et,st+.3],[kt+1.4,Et,st+.3],[kt+1.4,$,st+.3],[kt,$,st+.3],xi,dt)}lt&&Ax(f,C,R,O,j)});for(let R of C.props||[])if(R.type==="tank"){let z=Tt(B(y.ink,y.slate,.6)),O=Tt(B(y.slate,y.mist,.32));f.box(R.x-R.r*.7,R.y-1,R.x-R.r*.7+2,R.y+1,R.z0,R.z0+6,z),f.box(R.x+R.r*.7-2,R.y-1,R.x+R.r*.7,R.y+1,R.z0,R.z0+6,z),f.cylinder(R.x,R.y,R.r,R.z0+6,R.z1+6,O,se(O,1.1),10),f.cylinder(R.x,R.y,R.r*.55,R.z1+6,R.z1+9,se(O,.8),se(O,.9),8)}else if(R.type==="board"){let z=Tt(B(y.ink,y.slate,.4)),O=R.w>R.h;f.box(R.x,R.y,R.x+R.w,R.y+R.h,R.z0-8,R.z1,z);let j=Tt(B(R.face,y.mist,.15)),V=se(j,.55),{x:W,y:K,w:st,h:Et,z0:$,z1:lt}=R;O?(p.quad([W+1,$+1,K-.2],[W+st-1,$+1,K-.2],[W+st-1,lt-1,K-.2],[W+1,lt-1,K-.2],jn,V),p.quad([W+1,$+1,K+Et+.2],[W+st-1,$+1,K+Et+.2],[W+st-1,lt-1,K+Et+.2],[W+1,lt-1,K+Et+.2],xi,j)):(p.quad([W-.2,$+1,K+1],[W-.2,$+1,K+Et-1],[W-.2,lt-1,K+Et-1],[W-.2,lt-1,K+1],lr,j),p.quad([W+st+.2,$+1,K+1],[W+st+.2,$+1,K+Et-1],[W+st+.2,lt-1,K+Et-1],[W+st+.2,lt-1,K+1],ps,V))}else{let z=Tt(R.roof||B(y.slate,y.mist,.4));if(f.box(R.x,R.y,R.x+R.w,R.y+R.h,R.z0,R.z1,z,{top:se(z,1.12)}),R.type==="ac"){let O=Tt(B(y.ink,y.slate,.4));f.cylinder(R.x+R.w*.5,R.y+R.h*.5,Math.min(R.w,R.h)*.32,R.z1,R.z1+.4,O,O,8)}else if(R.type==="box"){let O=Tt(B(y.ink,y.slate,.5));f.quad([R.x+R.w*.35,R.z0,R.y+R.h+.2],[R.x+R.w*.65,R.z0,R.y+R.h+.2],[R.x+R.w*.65,R.z0+9,R.y+R.h+.2],[R.x+R.w*.35,R.z0+9,R.y+R.h+.2],xi,O)}}for(let R of C.roofMarks||[]){let z=R.z+.25;R.kind==="sky"?p.quad([R.x,z,R.y],[R.x+R.w,z,R.y],[R.x+R.w,z,R.y+R.h],[R.x,z,R.y+R.h],Jn,Tt(B(y.teal,y.ink,.55))):R.kind==="patch"?f.quad([R.x,z,R.y],[R.x+R.w,z,R.y],[R.x+R.w,z,R.y+R.h],[R.x,z,R.y+R.h],Jn,Tt(B(y.ink,y.slate,.45))):f.box(R.x,R.y,R.x+R.w,R.y+R.h,R.z,R.z+1.6,Tt(B(y.slate,y.mist,.3)))}if(C.chimney){let R=C.parts[0],z=R.x+R.w*.72,O=R.y+R.h*.3;f.box(z-3,O-3,z+3,O+3,R.z1,R.z1+Math.min(R.w,R.h)*.3+8,Tt(B(y.coral,y.ink,.55)))}if(C.helipad){let R=C.parts[C.parts.length-1],z=Math.min(R.w,R.h)*.7;v.push({x:R.x+R.w/2,z:R.y+R.h/2,y:R.z1+.35,s:z,tex:m})}C.awning&&Ex(f,p,C),C.kind==="garage"&&(g=Rx(f,p,C))}let _={};for(let C of Object.keys(d)){if(d[C].empty)continue;let k=o(new oi({vertexColors:!0,map:u[C].map,emissiveMap:u[C].emissive,emissive:new ht(16777215),emissiveIntensity:1.15}));_[C]=k;let N=new $t(o(d[C].build()),k);N.matrixAutoUpdate=!1,i.add(N)}let M=o(new oi({vertexColors:!0}));i.add(kl(new $t(o(f.build()),M)));let b=o(new ye({vertexColors:!0}));p.empty||i.add(kl(new $t(o(p.build()),b)));for(let C of v){let k=o(new ye({map:C.tex,transparent:!0})),N=new $t(o(new Bi(C.s,C.s)),k);N.rotation.x=-Math.PI/2,N.position.set(C.x,C.y,C.z),i.add(kl(N))}g&&i.add(g);{let C=o(new Wr(1,1)),k=o(new oi({flatShading:!0})),N=t.trees,I=new Oi(C,k,N.length*2),U=new Fe,R=new ht(Qt.tree),z=new ht(Qt.treeLight),O=new ht,j=0;for(let K of N){let st=K.r*.9+8;U.position.set(K.x,st,K.y),U.rotation.set(0,K.shade*6,0),U.scale.set(K.r,K.r*.82,K.r),U.updateMatrix(),I.setMatrixAt(j,U.matrix),O.copy(R).lerp(z,.1+K.shade*.3),I.setColorAt(j++,O),U.position.set(K.x-K.r*.22,st+K.r*.45,K.y-K.r*.22),U.scale.set(K.r*.6,K.r*.5,K.r*.6),U.updateMatrix(),I.setMatrixAt(j,U.matrix),O.copy(z).lerp(new ht(y.teal),.08+K.shade*.1),I.setColorAt(j++,O)}I.instanceMatrix.needsUpdate=!0,I.computeBoundingSphere(),i.add(I);let V=o(new Hr(1.6,2.2,1,6));V.translate(0,.5,0);let W=new Oi(V,o(new oi({color:new ht(B(y.ink,y.amber,.18))})),N.length);N.forEach((K,st)=>{U.position.set(K.x,0,K.y),U.rotation.set(0,0,0),U.scale.set(1,K.r*.9+2,1),U.updateMatrix(),W.setMatrixAt(st,U.matrix)}),W.instanceMatrix.needsUpdate=!0,W.computeBoundingSphere(),i.add(W)}let w=30;{let C=t.lamps,k=o(new ri(1.6,w,1.6));k.translate(0,w/2,0);let N=new Oi(k,o(new oi({color:new ht(B(y.ink,y.slate,.7))})),C.length),I=o(new ri(7,2.2,4));I.translate(0,w+.5,0);let U=new Oi(I,o(new ye({color:new ht(B(y.amber,y.mist,.5))})),C.length),R=new Fe,z=[];C.forEach((V,W)=>{R.position.set(V.x,0,V.y),R.updateMatrix(),N.setMatrixAt(W,R.matrix),U.setMatrixAt(W,R.matrix),z.push(V.x,w-1,V.y)}),N.computeBoundingSphere(),U.computeBoundingSphere(),i.add(N,U);let O=o(new He);O.setAttribute("position",new ve(z,3));let j=o(new Qs({map:o(ms(y.amber,.18)),size:34,transparent:!0,depthWrite:!1,blending:ji,color:new ht(B(y.amber,y.mist,.3))}));i.add(new Br(O,j))}let S=[];{let C=o(new oi({vertexColors:!0}));for(let k of t.cranes){let I=new Je,U=Tt(y.amber),R=Tt(B(y.amber,y.ink,.35)),z=k.x-k.w/2,O=k.x+k.w/2,j=k.y-k.span/2,V=k.y+k.span/2;for(let[Et,$]of[[z,j],[z,V],[O,j],[O,V]])I.box(Et-4,$-4,Et+4,$+4,0,150,R);I.box(z-6,j-5,O+6,j+5,150,160,U),I.box(z-6,V-5,O+6,V+5,150,160,U);for(let Et of[z,O])I.box(Et-2,j,Et+2,V,150*.45,150*.45+5,R);i.add(kl(new $t(o(I.build()),C)));let W=new Je;W.box(-9,j-2,9,V+2,160,168,Tt(B(y.amber,y.mist,.15))),W.box(-1,k.y-1,1,k.y+1,60,160,Tt(y.ink)),W.box(-14,k.y-30,14,k.y+30,52,60,Tt(B(y.ink,y.slate,.6)));let K=new $t(o(W.build()),C);i.add(K);let st=new $t(o(new ri(3,3,3)),o(new ye({color:new ht(y.coral)})));st.position.set(O+4,162,j),i.add(st),S.push({cr:k,x0:z,x1:O,trolley:K,beacon:st})}}let x=Ix(t,o);i.add(x.mesh);let A=vf(),L=new $t(o(new qr(9e3,24,12)),o(new di({side:Ke,depthWrite:!1,fog:!1,uniforms:{uZenith:{value:new ht(A.zenith)},uHorizon:{value:new ht(A.horizon)},uGlow:{value:new ht(A.glow)}},vertexShader:"varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`uniform vec3 uZenith; uniform vec3 uHorizon; uniform vec3 uGlow; varying vec3 vDir;
        float h21(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); }
        void main(){
          float h = clamp(vDir.y, 0.0, 1.0);
          vec3 col = mix(uHorizon, uZenith, pow(h, 0.45));
          // the city lights the haze to the north (toward -z)
          col += uGlow * 0.35 * pow(1.0 - h, 6.0) * smoothstep(0.2, -0.8, vDir.z);
          // sparse stars
          vec2 g = floor(vDir.xz / max(0.15, vDir.y + 0.15) * 180.0);
          float s = step(0.9965, h21(g)) * smoothstep(0.15, 0.5, h);
          col += vec3(s * 0.5);
          gl_FragColor = vec4(col, 1.0);
          #include <colorspace_fragment>
        }`})));return L.renderOrder=-10,L.frustumCulled=!1,{root:i,sky:L,water:x,wallMats:_,update(C){x.uniforms.uTime.value=C;for(let k of S){let N=(Math.sin(C*.25+k.cr.phase)+1)/2;k.trolley.position.x=k.x0+(k.x1-k.x0)*N,k.beacon.visible=Math.floor(C*1.2)%2===0}},dispose(){for(let C of s)C&&C.dispose&&C.dispose()}}}function kl(r){return r.matrixAutoUpdate=!1,r.updateMatrix(),r}function wx(r){return B(r,y.mist,.08)}function Tx(r,t){return t===jn||t===xi?r:se(r,.82)}function Ax(r,t,e,i,n){let s=e.x-2,o=e.y-2,a=e.x+e.w+2,c=e.y+e.h+2,l=e.z1,h=e.w>=e.h,u=Math.min(e.w,e.h)*.36+4,d=i,f=se(i,.8);if(h){let p=(o+c)/2,v=cr([0,u,-(p-o)]),m=cr([0,u,c-p]);r.quad([s,l,o],[a,l,o],[a,l+u,p],[s,l+u,p],v,d),r.quad([s,l,c],[a,l,c],[a,l+u,p],[s,l+u,p],m,f),r.tri([s+2,l,o+2],[s+2,l,c-2],[s+2,l+u-1,p],lr,n,[0,0],[0,0],[0,0]),r.tri([a-2,l,o+2],[a-2,l+u-1,p],[a-2,l,c-2],ps,n,[0,0],[0,0],[0,0]),r.box(s,p-.8,a,p+.8,l+u-.5,l+u+.8,se(i,.65))}else{let p=(s+a)/2,v=cr([-(p-s),u,0]),m=cr([a-p,u,0]);r.quad([s,l,o],[s,l,c],[p,l+u,c],[p,l+u,o],v,d),r.quad([a,l,o],[a,l,c],[p,l+u,c],[p,l+u,o],m,f),r.tri([s+2,l,o+2],[p,l+u-1,o+2],[a-2,l,o+2],jn,n,[0,0],[0,0],[0,0]),r.tri([s+2,l,c-2],[a-2,l,c-2],[p,l+u-1,c-2],xi,n,[0,0],[0,0],[0,0]),r.box(p-.8,o,p+.8,c,l+u-.5,l+u+.8,se(i,.65))}}function cr(r){let t=Math.hypot(r[0],r[1],r[2])||1;return[r[0]/t,r[1]/t,r[2]/t]}function Ex(r,t,e){let i=e.awning,n=e.kind!=="house",s=1,o=n?9:10,a=n?11:12,c=i.depth,l=Tt(i.color),h=Tt(i.stripe),u=Tt(B(y.amber,y.mist,.35)),d=Tt(B(y.amber,y.ink,.25)),f=(g,_,M)=>{let b=Math.max(1,Math.round((_-g)/4));for(let w=0;w<b;w++)M(g+(_-g)*w/b,g+(_-g)*(w+1)/b,w)},{t0:p,len:v,side:m}=i;if(m==="s"||m==="n"){let g=m==="s"?e.y+e.h:e.y,_=m==="s"?1:-1,M=m==="s"?xi:jn,b=e.x+p,w=e.x+p+v;t.quad([b,s,g+_*.3],[w,s,g+_*.3],[w,o,g+_*.3],[b,o,g+_*.3],M,n?u:d),f(b-1,w+1,(S,x,A)=>r.quad([S,a,g],[x,a,g],[x,a-3,g+_*c],[S,a-3,g+_*c],cr([0,c,_*3]),A%2?h:l))}else{let g=m==="e"?e.x+e.w:e.x,_=m==="e"?1:-1,M=m==="e"?ps:lr,b=e.y+p,w=e.y+p+v;t.quad([g+_*.3,s,b],[g+_*.3,s,w],[g+_*.3,o,w],[g+_*.3,o,b],M,n?u:d),f(b-1,w+1,(S,x,A)=>r.quad([g,a,S],[g,a,x],[g+_*c,a-3,x],[g+_*c,a-3,S],cr([_*3,c,0]),A%2?h:l))}}function Rx(r,t,e){let i=e.y+e.h,n=e.x+e.w*.3,s=e.x+e.w*.7,o=Tt(B(y.slate,y.mist,.25));for(let p=1;p<24;p+=3)r.quad([n,p,i+.3],[s,p,i+.3],[s,p+2.2,i+.3],[n,p+2.2,i+.3],xi,o);t.quad([n-2,24,i+.4],[s+2,24,i+.4],[s+2,27,i+.4],[n-2,27,i+.4],xi,Tt(y.amber)),t.quad([n,.2,i+.2],[s,.2,i+.2],[s,1,i+.2],[n,1,i+.2],xi,Tt(B(y.amber,y.mist,.4)));let a=mf("JUNO'S GARAGE"),c=Math.min(e.w*.62,150),l=c*(112/512),h=new $t(new Bi(c,l),new ye({map:a,side:fi}));h.position.set(e.x+e.w/2,e.height+l/2+6,i-8),h.rotation.x=-.18;let u=new Je,d=Tt(B(y.ink,y.slate,.6));u.box(-c*.35-1.5,-1.5,-c*.35+1.5,1.5,-l/2-6,-l/2,d),u.box(c*.35-1.5,-1.5,c*.35+1.5,1.5,-l/2-6,-l/2,d);let f=new $t(u.build(),new oi({vertexColors:!0}));return h.add(f),h}function Cx(r,t,e,i){t.drawBuildingShadows(r,i),r.fillStyle=Qt.shadow,r.beginPath();for(let n of e.trees)n.x<i.x0-40||n.x>i.x1+40||n.y<i.y0-40||n.y>i.y1+40||(r.moveTo(n.x+10+n.r,n.y+10),r.arc(n.x+10,n.y+10,n.r,0,Math.PI*2));r.fill(),r.strokeStyle=Q(y.ink,.35),r.lineWidth=2,r.beginPath();for(let n of e.lamps)n.x<i.x0-40||n.x>i.x1+40||n.y<i.y0-40||n.y>i.y1+40||(r.moveTo(n.x,n.y),r.lineTo(n.x+16,n.y+16));r.stroke()}function Px(r,t,e,i){let n=t.lampSprite;r.globalCompositeOperation="lighter";for(let s of e.lamps)s.x<i.x0-n.r||s.x>i.x1+n.r||s.y<i.y0-n.r||s.y>i.y1+n.r||(r.drawImage(n.canvas,s.x-n.r,s.y-n.r),r.drawImage(n.canvas,s.x-n.r*.6,s.y-n.r*.6,n.r*1.2,n.r*1.2));r.globalCompositeOperation="source-over"}function Ix(r,t){let e=new Je,i=[],n=mi+6e3,s=r.piers.slice().sort((d,f)=>d.x-f.x),o=-6e3;for(let d of s)i.push([o,ke,d.x,n]),i.push([d.x,d.y+d.h,d.x+d.w,n]),o=d.x+d.w;i.push([o,ke,Se+6e3,n]);let a=[1,1,1];for(let[d,f,p,v]of i)e.quad([d,.4,f],[p,.4,f],[p,.4,v],[d,.4,v],Jn,a);let c=[];for(let d=2*Zt+60;d<Se-2*Zt;d+=180)c.push(d);let l=_l.merge([vt.fog,{uTime:{value:0},uNear:{value:new ht(B(y.ink,y.teal,.26))},uFar:{value:new ht(B(y.ink,y.teal,.1))},uSwell:{value:new ht(B(y.teal,y.mist,.35))},uLamp:{value:new ht(B(y.amber,y.mist,.25))},uFoam:{value:new ht(y.mist)},uQuay:{value:ke},uLampX0:{value:c[0]||140},uLampX1:{value:c[c.length-1]||Se}}]),h=t(new di({uniforms:l,fog:!0,vertexShader:`varying vec3 vW;
      #include <fog_pars_vertex>
      void main(){
        vec4 w = modelMatrix * vec4(position, 1.0);
        vW = w.xyz;
        vec4 mvPosition = viewMatrix * w;
        gl_Position = projectionMatrix * mvPosition;
        #include <fog_vertex>
      }`,fragmentShader:`uniform float uTime; uniform vec3 uNear; uniform vec3 uFar; uniform vec3 uSwell; uniform vec3 uLamp; uniform vec3 uFoam;
      uniform float uQuay; uniform float uLampX0; uniform float uLampX1; varying vec3 vW;
      #include <fog_pars_fragment>
      float h21(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float vn(vec2 p){ vec2 i = floor(p); vec2 f = fract(p); f = f*f*(3.0-2.0*f);
        return mix(mix(h21(i), h21(i+vec2(1,0)), f.x), mix(h21(i+vec2(0,1)), h21(i+vec2(1,1)), f.x), f.y); }
      void main(){
        vec2 p = vW.xz;
        float d = max(0.0, p.y - uQuay);
        vec3 col = mix(uNear, uFar, smoothstep(0.0, 900.0, d));
        float t = uTime;
        // two crossing swell trains
        float s1 = sin(p.x * 0.021 + t * 0.7 + sin(p.y * 0.012 + t * 0.35) * 2.2);
        float s2 = sin(p.y * 0.05 - t * 1.25 + p.x * 0.013 + vn(p * 0.01) * 3.0);
        float crest = smoothstep(0.55, 0.98, s1 * 0.55 + s2 * 0.45);
        col += uSwell * crest * 0.09;
        // fine chop
        float chop = vn(p * 0.09 + vec2(t * 0.6, -t * 0.4)) * vn(p * 0.05 - vec2(t * 0.3, t * 0.2));
        col += uSwell * smoothstep(0.35, 0.6, chop) * 0.07;
        // wobbling reflections of the quay lamps
        float lx = mod(p.x - uLampX0 + 90.0, 180.0) - 90.0;
        float inRange = step(uLampX0 - 90.0, p.x) * step(p.x, uLampX1 + 90.0);
        float wob = sin(d * 0.16 - t * 3.0) * 4.0 + sin(d * 0.05 + t) * 3.0;
        float streak = exp(-pow((lx + wob) / (6.0 + d * 0.05), 2.0)) * exp(-d / 190.0);
        float broken = 0.55 + 0.45 * step(0.35, fract(d * 0.045 - t * 0.5 + h21(vec2(floor(p.x / 180.0), 1.0))));
        col += uLamp * streak * broken * 0.55 * inRange;
        // glints
        float g = pow(vn(p * 0.12 + vec2(t * 0.9, t * 0.5)), 18.0) * smoothstep(0.0, 300.0, d);
        col += uFoam * g * 0.22;
        // foam line against the quay wall
        float foam = exp(-d / 5.0) * (0.55 + 0.45 * sin(p.x * 0.12 + t * 2.2));
        col = mix(col, uFoam * 0.7, clamp(foam, 0.0, 0.6));
        gl_FragColor = vec4(col, 1.0);
        #include <colorspace_fragment>
        #include <fog_fragment>
      }`})),u=new $t(t(e.build()),h);return u.frustumCulled=!1,{mesh:u,uniforms:l}}var Rh={coupe:11,sedan:12.5,hatch:13.5,van:18,police:13,truck:24,bike:10},Ll=class{constructor(t,e){this.painter=t,this.root=e,this.bodyMat=new oi({vertexColors:!0}),this.lightMat=new ye({vertexColors:!0}),this.carGeo=new Map,this.lightGeo=new Map,this.pool=new Map,this.live=new Map,this.seen=new Set;let i=()=>{let n=new Bi(1,1);return n.rotateX(-Math.PI/2),n};this.plane=i(),this.beamGeo=i(),this.beamGeo.translate(.5,0,0),this.beamMat=new ye({map:df(),transparent:!0,depthWrite:!1,blending:ji}),this.beamMatDim=this.beamMat.clone(),this.beamMatDim.opacity=.55,this.shadowMat=new ye({map:ff(),transparent:!0,depthWrite:!1,opacity:.75}),this.coralGlow=new ye({map:ms(y.coral),transparent:!0,depthWrite:!1,blending:ji}),this.tealGlow=new ye({map:ms(y.teal),transparent:!0,depthWrite:!1,blending:ji}),this.brakeGlow=new ye({map:ms(y.coral,.2),transparent:!0,depthWrite:!1,blending:ji,opacity:.8}),this.sirenOn={coral:new ye({color:new ht(B(y.coral,y.mist,.25))}),teal:new ye({color:new ht(B(y.teal,y.mist,.25))})},this.sirenOff={coral:new ye({color:new ht(B(y.coral,y.ink,.55))}),teal:new ye({color:new ht(B(y.teal,y.ink,.55))})},this.sirenBox=new ri(1,1,1),this.xrayMat=new ye({color:new ht(y.amber),transparent:!0,opacity:.4,depthWrite:!1,depthFunc:Hs}),this.ringTex=yf(),this.playerRing=new $t(this.plane,new ye({map:this.ringTex,transparent:!0,depthWrite:!1,color:new ht(y.amber)})),this.playerRing.visible=!1,e.add(this.playerRing),this.markers=new gi,e.add(this.markers),this.markerCache=new Map,this.buildRoute(),this.buildSkids(),this.buildSignals()}buildSignals(){let t=this.painter.signalHeads();this.heads=t;let e=t.length,i=new ri(1.6,22,1.6);i.translate(0,11,0);let n=new Oi(i,new oi({color:new ht(B(y.ink,y.slate,.6))}),e),s=new ri(5,6,5);s.translate(0,24,0);let o=new Oi(s,new oi({color:new ht(B(y.ink,y.slate,.35))}),e),a=new ri(3.4,1.2,3.4);a.translate(0,27.6,0),this.lenses=new Oi(a,new ye({color:16777215}),e);let c=new Fe;t.forEach((l,h)=>{c.position.set(l.x,0,l.y),c.updateMatrix(),n.setMatrixAt(h,c.matrix),o.setMatrixAt(h,c.matrix),this.lenses.setMatrixAt(h,c.matrix),this.lenses.setColorAt(h,new ht(y.coral))});for(let l of[n,o,this.lenses])l.instanceMatrix.needsUpdate=!0,l.computeBoundingSphere(),this.root.add(l);this.lensState=new Array(e).fill(""),this.lensCols={go:new ht(B(y.teal,y.mist,.2)),amber:new ht(y.amber),stop:new ht(y.coral)}}syncSignals(t){if(!this.lenses||!t.traffic.lightState)return;let e=!1;for(let i=0;i<this.heads.length;i++){let n=this.heads[i],s=t.traffic.lightState(n.node,n.horizontal);s!==this.lensState[i]&&(this.lensState[i]=s,this.lenses.setColorAt(i,this.lensCols[s]),e=!0)}e&&(this.lenses.instanceColor.needsUpdate=!0)}carGeometry(t,e,i,n,s,o,a=!1){let c=`${t}|${n}|${s?1:0}|${o?1:0}|${a?1:0}`;if(this.carGeo.has(c))return this.carGeo.get(c);if(t==="bike")return this.cacheGeo(c,this.bikeGeometry(e,i,n,s));if(t==="truck")return this.cacheGeo(c,this.truckGeometry(e,i,n,s,a));let l=new Je,h=Rh[t]||12,u=e/2,d=i/2,f=Tt(n);s?f=Pl(se(f,.35),Tt(y.ink),.3):a&&(f=se(f,.82));let p=se(f,.7),v=s?Tt(y.ink):Tt(B(y.ink,y.slate,.55)),m=Tt(B(y.slate,y.teal,.22)),g=Tt(B(y.ink,y.slate,.15)),_=Tt(B(y.slate,y.mist,.45)),M=Tt(B(y.ink,y.slate,.35)),b=h*.5;l.box(-u+1,-d+.6,u-1,d-.6,2.2,4,M),l.box(-u,-d,u,d,3.5,b,f,{s:p,e:f,n:f,w:p});let w=-u*.5,S=u*.28,x=d*.86;t==="van"&&(w=-u*.92,S=u*.52,x=d*.96),t==="hatch"&&(w=-u*.72,S=u*.26),t==="coupe"&&(w=-u*.38,S=u*.22,x=d*.8);let A=h,L=t==="van"?2:7,C=t==="van"||t==="hatch"?1.5:5,k=(z,O,j,V,W,K)=>l.quad(z,O,j,V,W,K);k([S+L,b,-x],[S+L,b,x],[S,A,x],[S,A,-x],Ch([A-b,L,0]),m),k([w-C,b,-x],[w-C,b,x],[w,A,x],[w,A,-x],Ch([-(A-b),C,0]),v),k([w-C,b,-x],[S+L,b,-x],[S,A,-x],[w,A,-x],[0,0,-1],v),k([w-C,b,x],[S+L,b,x],[S,A,x],[w,A,x],[0,0,1],v),l.box(w,-x,S,x,A-.3,A+.5,se(f,1.08));let N=t==="van"?f:M;if(l.box((w+S)/2-.8,-x-.1,(w+S)/2+.8,x+.1,b,A,N),o&&!s){let z=Tt(y.ink);l.box(S+L,-2.6,u-.4,-1,b,b+.25,z),l.box(S+L,1,u-.4,2.6,b,b+.25,z),l.box(w,-2.6,S,-1,A+.5,A+.75,z),l.box(w,1,S,2.6,A+.5,A+.75,z),l.box(-u-.5,-d+1,-u+3,d-1,b-1,b+1.2,p)}if(t==="police"&&!s){let z=Tt(B(y.ink,y.slate,.3));l.box(-u*.45,-d-.05,u*.3,-d+.2,3.6,b-.5,z),l.box(-u*.45,d-.2,u*.3,d+.05,3.6,b-.5,z),l.box(w+2,-x+1,S-2,x-1,A+.5,A+1.4,z)}if(t==="van"&&!s){let z=Tt(B(y.ink,y.slate,.5));for(let O of[w+4,(w+S)/2,S-4])l.box(O-.6,-x,O+.6,x,A+.5,A+2,z)}let I=t==="van"?4.2:3.6,U=u*.62;for(let z of[-U,U])l.wheel(z,I,-d-.8,-d+2.4,I,g,_),l.wheel(z,I,d+.8,d-2.4,I,g,_);a&&!s&&this.dents(l,u,d,b,f);let R=l.build();return this.carGeo.set(c,R),R}cacheGeo(t,e){return this.carGeo.set(t,e),e}dents(t,e,i,n,s){let o=se(s,.55),a=Tt(B(y.slate,y.mist,.35));t.box(e*.55,-i*.7,e-.5,-i*.1,n,n+.6,o),t.box(e*.7,i*.2,e-1,i*.6,n-.3,n+.4,o),t.box(-e*.3,-i-.15,e*.2,-i+.1,n*.55,n*.75,a),t.box(-e*.8,i-.1,-e*.35,i+.15,n*.5,n*.7,a)}truckGeometry(t,e,i,n,s){let o=new Je,a=t/2,c=e/2,l=Tt(i);n?l=Pl(se(l,.35),Tt(y.ink),.3):s&&(l=se(l,.82));let h=n?se(Tt(y.slate),.6):Tt(B(y.mist,y.slate,.2)),u=Tt(B(y.ink,y.slate,.35)),d=Tt(B(y.slate,y.teal,.22)),f=Tt(B(y.ink,y.slate,.15)),p=Tt(B(y.slate,y.mist,.45)),v=t*.27,m=a-v;o.box(-a+1,-c+1,a-1,c-1,2.5,5,u),o.box(m,-c+.5,a-3,c-.5,5,17,l,{s:se(l,.75),w:se(l,.8)}),o.quad([a-3,9,-c+1.5],[a-3,9,c-1.5],[a-6,17,c-1.5],[a-6,17,-c+1.5],Ch([8,3,0]),d),o.box(a-3,-c+.5,a,c-.5,4.5,9,l),o.box(m+1,-c*.6,a-7,c*.6,17,18.5,se(l,.9)),o.box(-a,-c,m-1.5,c,5,24,h,{s:se(h,.78),w:se(h,.86),top:se(h,1.05)});let g=se(h,.8);for(let M=-a+5;M<m-3;M+=7)o.box(M,-c+.5,M+1.2,c-.5,24,24.6,g);o.box(-a+2,-c-.15,m-4,-c+.1,11,16,l),o.box(-a+2,c-.1,m-4,c+.15,11,16,l),o.box(-a-.3,-c+2,-a+.1,c-2,6,23,se(h,.7));let _=4.6;for(let M of[a*.66,-a*.42,-a*.7])o.wheel(M,_,-c-.6,-c+2.6,_,f,p),o.wheel(M,_,c+.6,c-2.6,_,f,p);return s&&!n&&this.dents(o,a,c,9,l),o.build()}bikeGeometry(t,e,i,n){let s=new Je,o=t/2,a=Tt(i);n&&(a=Pl(se(a,.35),Tt(y.ink),.3));let c=Tt(B(y.ink,y.slate,.15)),l=Tt(B(y.slate,y.mist,.5)),h=Tt(B(y.slate,y.mist,.45)),u=Tt(B(y.ink,y.slate,.3)),d=4.2;for(let f of[o-d,-o+d])s.wheel(f,d,-1.3,1.3,d,c,l,10);return s.box(-o*.55,-1.6,o*.55,1.6,4,7.5,h),s.box(-o*.05,-2.6,o*.42,2.6,7.5,10,a,{top:se(a,1.12)}),s.box(-o*.62,-2.2,-o*.02,2.2,8,9.6,u),s.box(-o*.9,-1.8,-o*.55,1.8,7,9.2,a),s.box(o*.5,-1.2,o*.62,1.2,6,12,h),s.box(o*.44,-5.2,o*.56,5.2,12,12.8,Tt(y.ink)),s.build()}riderGeometry(t,e){let i=`rider|${t}|${e}`;if(this.carGeo.has(i))return this.carGeo.get(i);let n=new Je,s=Tt(t),o=Tt(B(y.ink,y.slate,.45)),a=Tt(B(y.ink,y.slate,.55));return n.box(-5,-3.4,2,-1,7,10.5,o),n.box(-5,1,2,3.4,7,10.5,o),n.box(-5.5,-3.8,-.5,3.8,10.5,17.5,s,{top:se(s,1.1)}),n.box(-1,-4.6,5.5,-3,14,15.6,se(s,.85)),n.box(-1,3,5.5,4.6,14,15.6,se(s,.85)),n.box(-4.8,-2.4,0,2.4,17.5,22,a),n.box(-.2,-1.8,.4,1.8,18.5,20.5,Tt(B(y.teal,y.ink,.4))),this.cacheGeo(i,n.build())}lightGeometry(t,e,i){let n=`${t}|${e}|${i}`;if(this.lightGeo.has(n))return this.lightGeo.get(n);let s=new Je,o=e/2,a=i/2,c=Rh[t]||12,l=t==="truck"?5.5:c*.3,h=t==="truck"?8.5:c*.46,u=Tt(B(y.mist,y.amber,.12)),d=Tt(B(y.coral,y.ink,.35));if(t==="bike"){s.box(o*.55,-1.4,o*.72,1.4,9,11,u),s.box(-o*.95,-1,-o*.85,1,8,9.2,d);let p=s.build();return this.lightGeo.set(n,p),p}s.box(o-.2,-a+1.2,o+.5,-a+5,l,h,u),s.box(o-.2,a-5,o+.5,a-1.2,l,h,u),s.box(-o-.5,-a+1,-o+.2,-a+5.5,l,h,d),s.box(-o-.5,a-5.5,-o+.2,a-1,l,h,d);let f=s.build();return this.lightGeo.set(n,f),f}makeCar(t,e){let i=new gi,n=new $t(this.plane,this.shadowMat);n.scale.set(t.len+10,1,t.wid+10),n.position.set(3,.3,3),n.renderOrder=1,i.add(n);let s=new $t(this.carGeometry(t.type,t.len,t.wid,t.color,!1,e),this.bodyMat);i.add(s);let o=new $t(this.lightGeometry(t.type,t.len,t.wid),this.lightMat);i.add(o);let a=new $t(this.beamGeo,e?this.beamMat:this.beamMatDim);a.scale.set(e?190:150,1,e?120:96),a.position.set(t.len/2,.5,0),a.renderOrder=2,i.add(a);let c=new $t(this.plane,this.brakeGlow);c.scale.set(18,1,t.wid+10),c.position.set(-t.len/2-5,.6,0),c.renderOrder=2,i.add(c);let l={body:s,lights:o,beam:a,brake:c,shadow:n,sirens:null,key:"",xray:null,rider:null};if(t.type==="bike"){let h=new $t(this.riderGeometry(e?y.amber:B(y.slate,y.mist,.3),""),this.bodyMat);i.add(h),l.rider=h,n.scale.set(t.len+8,1,16)}if(e){let h=new $t(s.geometry,this.xrayMat);h.renderOrder=40,i.add(h),l.xray=h}if(t.type==="police"){let h=Rh.police,u=new $t(this.sirenBox,this.sirenOn.coral),d=new $t(this.sirenBox,this.sirenOn.teal);u.scale.set(3.4,2,t.wid*.36),d.scale.set(3.4,2,t.wid*.36),u.position.set(-2,h+2.2,-t.wid*.2),d.position.set(-2,h+2.2,t.wid*.2);let f=new $t(this.plane,this.coralGlow);f.scale.set(150,1,150),f.position.y=.7,f.renderOrder=2,i.add(u,d,f),l.sirens={a:u,b:d,pool:f}}return i.userData=l,this.root.add(i),i}syncCar(t,e,i){let n=t===i.player.car||t===i.player.ownCar,s=this.live.get(t),o=`${t.type}|${t.color}|${n?1:0}`;if(!s){let m=this.pool.get(o);s=m&&m.length?m.pop():this.makeCar(t,n),s.visible=!0,s.userData.poolKey=o,this.live.set(t,s)}let a=s.userData,c=!t.wrecked&&t.healthFrac<.5,l=t.wrecked?"w":c?"d":"ok";a.key!==l&&(a.key=l,a.body.geometry=this.carGeometry(t.type,t.len,t.wid,t.color,t.wrecked,n,c),a.lights.visible=!t.wrecked,a.xray&&(a.xray.geometry=a.body.geometry)),a.xray&&(a.xray.visible=t===i.player.car);let h=ne(t.px,t.x,e),u=ne(t.py,t.y,e),d=t.angle-t.pangle;d>Math.PI&&(d-=It),d<-Math.PI&&(d+=It);let f=t.pangle+d*e;s.position.set(h,0,u),s.rotation.y=-f;let p=t.wrecked?0:Math.max(-.08,Math.min(.08,(t.slip||0)*7e-4*Math.sign(t.steer||0)));a.body.rotation.x=p,a.body.rotation.z=t.braking&&t.speed>60?-.025:t.throttle>.5&&t.speed<200?.02:0;let v=!t.wrecked&&(t.driver!==null||t===i.player.car);if(a.rider&&(a.rider.visible=v,a.rider.rotation.x=-(t.steer||0)*Math.min(1,t.speed/300)*.3,a.body.rotation.x=a.rider.rotation.x*.8),a.beam.visible=v,a.brake.visible=v&&!!t.braking&&t.speed>8,a.sirens){let m=t.siren&&!t.wrecked,g=Math.floor(t.sirenPhase*6)%2===0;a.sirens.a.material=m&&g?this.sirenOn.coral:this.sirenOff.coral,a.sirens.b.material=m&&!g?this.sirenOn.teal:this.sirenOff.teal,a.sirens.pool.visible=m,a.sirens.pool.material=g?this.coralGlow:this.tealGlow}this.seen.add(t)}pedGeometry(t,e){let i=`ped|${t}|${e}`;if(this.carGeo.has(i))return this.carGeo.get(i);let n=new Je,s=Tt(t),o=Tt(B(y.ink,y.slate,.45)),a=Tt(e),c=Tt(B(y.ink,y.slate,.2));n.box(-1.6,-3.4,1.6,-.6,0,8,o),n.box(-1.6,.6,1.6,3.4,0,8,o),n.box(-2.4,-4.4,2.4,4.4,8,14.5,s,{top:se(s,1.1)}),n.box(-1.2,-5.4,1.2,-4.2,8.5,14,se(s,.85)),n.box(-1.2,4.2,1.2,5.4,8.5,14,se(s,.85)),n.box(-2,-2,2,2,14.5,18.4,a),n.box(-2.2,-2.2,1,2.2,17.4,19,c);let l=n.build();return this.carGeo.set(i,l),l}syncPed(t,e,i){let n=this.live.get(t),s=i?y.amber:t.color,o=`ped|${s}|${t.skin}`;if(!n){let h=this.pool.get(o);if(h&&h.length)n=h.pop();else{n=new gi;let u=new $t(this.plane,this.shadowMat);u.scale.set(14,1,14),u.position.set(3,.3,3);let d=new $t(this.pedGeometry(s,t.skin),this.bodyMat);if(n.add(u,d),i){let f=new $t(d.geometry,this.xrayMat);f.renderOrder=40,d.add(f)}n.userData={body:d,shadow:u},this.root.add(n)}n.visible=!0,n.userData.poolKey=o,this.live.set(t,n)}let a=ne(t.px,t.x,e),c=ne(t.py,t.y,e);n.position.set(a,0,c),n.rotation.y=-t.angle;let l=n.userData.body;if(t.state==="down")l.rotation.set(Math.PI/2,0,0),l.position.set(0,2,0);else{let h=Math.min(1,(t.speed||0)/40),u=Math.sin(t.walkPhase||0);l.rotation.set(u*.12*h,0,-.08*h),l.position.set(0,Math.abs(u)*1.2*h,0)}this.seen.add(t)}sync(t,e,i){this.seen.clear();let n=t.camera.view;for(let o of t.traffic.cars)o.x<n.x0-120||o.x>n.x1+120||o.y<n.y0-120||o.y>n.y1+120||this.syncCar(o,e,t);for(let o of t.traffic.peds)o.x<n.x0-40||o.x>n.x1+40||o.y<n.y0-40||o.y>n.y1+40||this.syncPed(o,e,!1);let s=t.player;if(!s.car&&s.ped){this.syncPed(s.ped,e,!0);let o=this.playerRing;o.visible=!0;let a=30+Math.sin(i*5)*3;o.scale.set(a,1,a),o.position.set(ne(s.ped.px,s.ped.x,e),.8,ne(s.ped.py,s.ped.y,e))}else this.playerRing.visible=!1;for(let[o,a]of this.live){if(this.seen.has(o))continue;a.visible=!1,this.live.delete(o);let c=a.userData.poolKey;this.pool.has(c)||this.pool.set(c,[]),this.pool.get(c).push(a)}this.syncSignals(t),this.syncMarkers(t,i),this.syncRoute(t,i),this.syncSkids(t)}markerParts(t,e){let i=`${t}|${e}`;if(this.markerCache.has(i))return this.markerCache.get(i);let n=new gi,s=new $t(this.plane,new ye({map:gf(t),transparent:!0,depthWrite:!1}));s.position.y=.9;let o=new $t(this.plane,new ye({map:this.ringTex,transparent:!0,depthWrite:!1,color:new ht(t)}));o.position.y=1;let a=new $t(this.plane,new ye({map:ms(t,.25),transparent:!0,depthWrite:!1,blending:ji}));a.position.y=1.1;let c=new $t(new ri(1.4,1,1.4),new oi({color:new ht(B(y.mist,y.slate,.4))})),l=new Ur(new Zs({map:xf(this.painter,t,e||"parcel"),depthTest:!1,transparent:!0}));l.renderOrder=20,n.add(s,o,a,c,l);let h={g:n,ring:s,pulse:o,beacon:a,stake:c,pin:l,hasIcon:!!e};return this.markers.add(n),this.markerCache.set(i,h),h}syncMarkers(t,e){for(let i of this.markerCache.values())i.g.visible=!1;for(let i of t.markers||[]){let n=this.markerParts(i.color||y.teal,i.icon);n.g.visible=!0,n.g.position.set(i.x,0,i.y);let s=i.r*2.15;n.ring.scale.set(s,1,s),n.ring.rotation.y=e*.35;let o=e*1.2%1,a=i.r*2*(.4+o*.6);n.pulse.scale.set(a,1,a),n.pulse.material.opacity=.6*(1-o),n.beacon.scale.set(i.r*3.2,1,i.r*3.2);let l=58+Math.sin(e*2.6)*3;n.stake.visible=n.hasIcon,n.pin.visible=n.hasIcon,n.stake.scale.set(1,l-14,1),n.stake.position.y=(l-14)/2,n.pin.position.y=l,n.pin.scale.set(44,44,1),n.pin.material.rotation=Math.sin(e*1.8)*.06}}buildRoute(){let t=new He;this.routeCap=512,this.routePos=new Float32Array(this.routeCap*12),this.routeUv=new Float32Array(this.routeCap*8);let e=[];for(let i=0;i<this.routeCap;i++){let n=i*4;e.push(n,n+2,n+1,n+1,n+2,n+3)}t.setIndex(e),t.setAttribute("position",new si(this.routePos,3).setUsage(lo)),t.setAttribute("uv",new si(this.routeUv,2).setUsage(lo)),t.setDrawRange(0,0),this.routeMat=new di({side:fi,transparent:!0,depthWrite:!1,uniforms:{uTime:{value:0},uColor:{value:new ht(y.teal)}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uTime; uniform vec3 uColor; varying vec2 vUv;
        void main(){
          float across = abs(vUv.y - 0.5) * 2.0;
          float band = (1.0 - smoothstep(0.7, 1.0, across)) * 0.24;
          float cell = fract((vUv.x + uTime * 40.0) / 18.0);
          float dot = (1.0 - smoothstep(0.12, 0.26, abs(cell - 0.5) * 2.0 * 0.5 + across * 0.55)) * 0.95;
          float a = max(band, dot);
          gl_FragColor = vec4(uColor * (1.0 + dot * 0.4), a);
          #include <colorspace_fragment>
        }`}),this.routeMesh=new $t(t,this.routeMat),this.routeMesh.frustumCulled=!1,this.routeMesh.renderOrder=3,this.root.add(this.routeMesh),this.routeRef=null}syncRoute(t,e){this.routeMat.uniforms.uTime.value=e;let i=t.route;if(i===this.routeRef)return;this.routeRef=i;let n=this.routeMesh.geometry;if(!i||i.length<2){n.setDrawRange(0,0);return}let s=8,o=0,a=0,c=this.routePos,l=this.routeUv;for(let h=0;h<i.length-1&&a<this.routeCap;h++){let u=i[h],d=i[h+1],f=d.x-u.x,p=d.y-u.y,v=Math.hypot(f,p);if(v<.01)continue;let m=-p/v*s,g=f/v*s,_=f/v*s*.5,M=p/v*s*.5,b=u.x-(h?_:0),w=u.y-(h?M:0),S=d.x+_,x=d.y+M,A=a*12;c.set([b+m,.7,w+g,b-m,.7,w-g,S+m,.7,x+g,S-m,.7,x-g],A);let L=o-(h?s*.5:0),C=o+v+s*.5;l.set([-L,0,-L,1,-C,0,-C,1],a*8),o+=v,a++}n.attributes.position.needsUpdate=!0,n.attributes.uv.needsUpdate=!0,n.setDrawRange(0,a*6)}buildSkids(){this.skidCap=900;let t=new He;this.skidPos=new Float32Array(this.skidCap*12);let e=[];for(let i=0;i<this.skidCap;i++){let n=i*4;e.push(n,n+2,n+1,n+1,n+2,n+3)}t.setIndex(e),t.setAttribute("position",new si(this.skidPos,3).setUsage(lo)),t.setDrawRange(0,0),this.skidMesh=new $t(t,new ye({color:new ht(y.ink),transparent:!0,opacity:.38,depthWrite:!1,side:fi})),this.skidMesh.frustumCulled=!1,this.skidMesh.renderOrder=1,this.root.add(this.skidMesh),this.skidSig=""}syncSkids(t){let e=t.fx.skids,i=e[e.length-1],n=`${e.length}|${i?i.x1:0}|${i?i.y1:0}`;if(n===this.skidSig)return;this.skidSig=n;let s=this.skidPos,o=Math.min(e.length,this.skidCap);for(let c=0;c<o;c++){let l=e[c],h=l.x1-l.x0,u=l.y1-l.y0,d=Math.hypot(h,u)||1,f=-u/d*1.6,p=h/d*1.6;s.set([l.x0+f,.35,l.y0+p,l.x0-f,.35,l.y0-p,l.x1+f,.35,l.y1+p,l.x1-f,.35,l.y1-p],c*12)}let a=this.skidMesh.geometry;a.attributes.position.needsUpdate=!0,a.setDrawRange(0,o*6)}get liveCount(){return this.live.size}};function Ch(r){let t=Math.hypot(r[0],r[1],r[2])||1;return[r[0]/t,r[1]/t,r[2]/t]}var Ph=38,kx=64*Math.PI/180,Lx=27*Math.PI/180,Dl=class{constructor(t,e,i={}){if(this.kind="3d",this.canvas=t,this.world=e,this.w=1,this.h=1,this.dpr=1,this.time=0,this.lowPower=!!i.lowPower,this.gl=new Al({canvas:t,antialias:!this.lowPower,alpha:!1,powerPreference:"high-performance",stencil:!1}),!this.gl.capabilities.isWebGL2)throw new Error("WebGL2 unavailable");this.gl.outputColorSpace=Xe,this.gl.toneMapping=zi,this.gl.setClearColor(new ht(B(y.ink,y.slate,.2)),1),this.painter=new Ms(document.createElement("canvas"),e),this.scene=new kr;let n=new ht(B(y.ink,y.slate,.3));this.scene.fog=new Ir(n,900,2400),this.camera=new hi(Ph,1,5,12e3);let s=new $r(new ht(B(y.slate,y.teal,.25)),new ht(B(y.ink,y.amber,.2)),1.5),o=new Zr(new ht(B(y.slate,y.mist,.2)),.45),a=new jr(new ht(B(y.mist,y.teal,.12)),2.1);a.position.set(-.62,1,-.5),this.scene.add(s,o,a),this.city=Mf(this.painter,e,{maxAniso:Math.min(8,this.gl.capabilities.getMaxAnisotropy()),groundScale:this.lowPower?.9:1.25}),this.scene.add(this.city.root,this.city.sky),this.actors=new Ll(this.painter,this.scene),this.overlay=document.createElement("canvas"),this.overlay.className="qr-view qr-overlay",this.overlay.style.pointerEvents="none",t.insertAdjacentElement("afterend",this.overlay),this.octx=this.overlay.getContext("2d"),this.blend=0,this.perf={acc:0,n:0,scale:1,cool:0},this.tmp=new H,this.fwd=new H,this.ray=new Kr,this.groundPlane=new wi(new H(0,1,0),0),this.lost=!1,t.addEventListener("webglcontextlost",c=>{c.preventDefault(),this.lost=!0}),t.addEventListener("webglcontextrestored",()=>{this.lost=!1}),this.gl.compile(this.scene,this.camera)}get minimap(){return this.painter.minimap}resize(t,e,i){this.w=t,this.h=e,this.dpr=i,this.applySize(),this.overlay.width=Math.round(t*i),this.overlay.height=Math.round(e*i),this.painter.w=t,this.painter.h=e,this.painter.dpr=i,this.camera.aspect=t/e,this.camera.updateProjectionMatrix()}applySize(){let t=Math.max(.5,this.dpr*this.perf.scale);this.gl.setPixelRatio(t),this.gl.setSize(this.w,this.h,!1)}placeCamera(t,e){let i=t.camera,n=t.state!=="menu"&&t.state!=="boot";this.blend+=((n?1:0)-this.blend)*bi(n?2.6:1.4,e),Math.abs(this.blend-(n?1:0))<.002&&(this.blend=n?1:0);let s=this.blend,o=s*s*(3-2*s),a=Math.tan(Ph/2*Math.PI/180),c=this.h/(2*a*Math.max(.3,i.zoom))*1.02,h=ne(620,c,o),u=ne(Lx,kx,o),d=ne(Math.sin(this.time*.05)*.9+.35,0,o),f=1/Math.max(.3,i.zoom),p=i.x+(i.shakeX||0)*f,v=i.y+(i.shakeY||0)*f+ne(-60,0,o),m=Math.cos(u)*h;this.camera.position.set(p+Math.sin(d)*m,Math.sin(u)*h,v+Math.cos(d)*m),this.camera.lookAt(p,ne(30,0,o),v),this.camera.updateMatrixWorld(),this.D=h;let g=this.scene.fog;g.near=ne(700,h*.95,o),g.far=ne(2600,h*2.3,o),this.city.sky.position.copy(this.camera.position),this.updateView(i,p,v)}updateView(t,e,i){let n=this.blend>.5?1500:1100,s=e,o=e,a=i,c=i,l=new zt;for(let[u,d]of[[-1,-1],[1,-1],[1,1],[-1,1],[0,1],[0,-1]]){l.set(u,d),this.ray.setFromCamera(l,this.camera);let f=this.ray.ray.intersectPlane(this.groundPlane,this.tmp),p,v;if(f&&f.distanceTo(this.camera.position)<6e3)p=f.x,v=f.z;else{let m=this.ray.ray.direction;p=this.camera.position.x+m.x*n*2,v=this.camera.position.z+m.z*n*2}s=Math.min(s,p),o=Math.max(o,p),a=Math.min(a,v),c=Math.max(c,v)}let h=t.view;h.x0=Math.max(s,e-n),h.x1=Math.min(o,e+n),h.y0=Math.max(a,i-n),h.y1=Math.min(c,i+n)}project(t,e,i=0){let n=this.tmp.set(t,i,e),s=this.fwd.copy(n).sub(this.camera.position).dot(this.camera.getWorldDirection(new H));n.project(this.camera);let o=Math.tan(Ph/2*Math.PI/180),a=this.h/(2*o*Math.max(1,Math.abs(s)));return[(n.x+1)*.5*this.w,(1-n.y)*.5*this.h,a,s>0]}draw(t,e){let i=wt(t.time-this.time,0,.1)||.016666666666666666;if(this.time=t.time,this.painter.time=t.time,this.lost)return;let n=performance.now();this.placeCamera(t,i),this.city.update(this.time),this.actors.sync(t,e,this.time),this.gl.render(this.scene,this.camera),this.drawOverlay(t),this.adapt(performance.now()-n,i)}adapt(t,e){let i=this.perf;if(i.acc+=e,i.n++,i.cool-=e,i.acc<1.5||i.cool>0)return;let n=i.acc/i.n;i.acc=0,i.n=0;let s=i.scale;n>1/40?s=Math.max(.55,s-.15):n<1/57&&s<1&&(s=Math.min(1,s+.1)),s!==i.scale&&(i.scale=s,i.cool=2,this.applySize())}drawOverlay(t){let e=this.octx,i=this.dpr;e.setTransform(1,0,0,1,0,0),e.clearRect(0,0,this.overlay.width,this.overlay.height),e.setTransform(i,0,0,i,0,0),this.drawParticles(e,t),this.drawFloaters(e,t),this.painter.drawVignette(e,t),this.painter.drawOffscreenArrow(e,t,(n,s)=>{let[o,a,,c]=this.project(n,s,0);return c?[o,a]:[this.w/2+(this.w/2-o)*100,this.h/2+(this.h/2-a)*100]})}drawParticles(t,e){for(let i of e.fx.parts){let[n,s,o,a]=this.project(i.x,i.y,i.kind==="smoke"?6:3);if(!a||n<-60||s<-60||n>this.w+60||s>this.h+60)continue;let c=i.t/i.life;if(t.globalAlpha=wt(1-c,0,1)*(i.alpha||1),t.fillStyle=i.color,i.kind==="smoke")t.beginPath(),t.arc(n,s-c*14*o,i.size*(.6+c*1.6)*o,0,It),t.fill();else if(i.kind==="spark")t.strokeStyle=i.color,t.lineWidth=Math.max(1,2*o),t.beginPath(),t.moveTo(n,s),t.lineTo(n-i.vx*.03*o,s-i.vy*.03*o*.85),t.stroke();else if(i.kind==="ring")t.strokeStyle=i.color,t.lineWidth=3*(1-c)*o+.5,t.beginPath(),t.ellipse(n,s,i.size*(.3+c)*o,i.size*(.3+c)*o*.86,0,0,It),t.stroke();else{t.save(),t.translate(n,s-(1-c)*10*o),t.rotate(i.rot||0);let l=i.size*o;t.fillRect(-l/2,-l/4,l,l/2),t.restore()}}t.globalAlpha=1}drawFloaters(t,e){t.textAlign="center",t.textBaseline="middle";for(let i of e.fx.floaters){let n=i.t/i.life,[s,o,,a]=this.project(i.x,i.y,26+n*40);if(!a)continue;let c=n<.15?.6+n/.15*.4:1;t.globalAlpha=wt((1-n)*2,0,1);let l=(i.size||18)*1.25*c;t.font=`800 ${l}px "QR Display", sans-serif`,t.lineWidth=l*.2,t.strokeStyle=y.ink,t.lineJoin="round",t.strokeText(i.text,s,o),t.fillStyle=i.color,t.fillText(i.text,s,o)}t.globalAlpha=1}drawMinimap(t,e,i){this.painter.drawMinimap(t,e,i)}stats(){let t=this.gl.info;return{kind:this.kind,calls:t.render.calls,triangles:t.render.triangles,actors:this.actors.liveCount,scale:this.perf.scale,blend:this.blend,cam:[this.camera.position.x,this.camera.position.y,this.camera.position.z]}}destroy(){this.city.dispose(),this.gl.dispose(),this.overlay.parentNode&&this.overlay.parentNode.removeChild(this.overlay)}};var Sf={KeyW:"up",ArrowUp:"up",KeyS:"down",ArrowDown:"down",KeyA:"left",ArrowLeft:"left",KeyD:"right",ArrowRight:"right",Space:"handbrake",ShiftLeft:"handbrake",ShiftRight:"handbrake",KeyE:"enter",KeyF:"enter",KeyH:"horn",KeyQ:"horn",Escape:"pause",KeyP:"pause",KeyT:"radio",KeyR:"recover"},Nl=class{constructor(t){this.root=t,this.keys=new Set,this.pressed=new Set,this.touch={active:!1,stickX:0,stickY:0,mag:0,gas:!1,brake:!1,drift:!1},this.lastDevice="keyboard",this.enabled=!0,this.listeners=[],this.pad={prev:{}},this.onAnyInput=null,this.on(window,"keydown",e=>{let i=Sf[e.code];!i||e.defaultPrevented||((e.code.startsWith("Arrow")||e.code==="Space")&&e.preventDefault(),this.enabled&&(e.repeat||this.pressed.add(i),this.keys.add(i),this.lastDevice="keyboard",this.onAnyInput&&this.onAnyInput("keyboard")))}),this.on(window,"keyup",e=>{let i=Sf[e.code];i&&this.keys.delete(i)}),this.on(window,"blur",()=>this.clear())}on(t,e,i,n){t.addEventListener(e,i,n),this.listeners.push(()=>t.removeEventListener(e,i,n))}clear(){this.keys.clear(),this.pressed.clear(),this.touch.gas=this.touch.brake=this.touch.drift=!1,this.touch.stickX=this.touch.stickY=this.touch.mag=0}press(t){this.enabled&&(this.pressed.add(t),this.lastDevice="touch")}consume(t){return this.pressed.has(t)?(this.pressed.delete(t),!0):!1}endFrame(){this.pressed.clear()}pollGamepad(){let t=navigator.getGamepads?navigator.getGamepads():[],e=null;for(let c of t)if(c&&c.connected){e=c;break}if(!e)return null;let i=c=>Math.abs(c)<.18?0:c,n=c=>!!(e.buttons[c]&&e.buttons[c].pressed),s=c=>e.buttons[c]?e.buttons[c].value:0,o={x:i(e.axes[0]||0),y:i(e.axes[1]||0),gas:Math.max(s(7),n(0)?1:0),brake:Math.max(s(6),n(2)?1:0),handbrake:n(1)||n(5)},a={enter:n(3),horn:n(4),pause:n(9),radio:n(8),recover:n(13)};for(let c in a)a[c]&&!this.pad.prev[c]&&this.pressed.add(c),this.pad.prev[c]=a[c];return(o.x||o.y||o.gas||o.brake||o.handbrake)&&(this.lastDevice="gamepad"),o}read(){let t=this.keys,e=this.pollGamepad(),i=(t.has("right")?1:0)-(t.has("left")?1:0),n=(t.has("down")?1:0)-(t.has("up")?1:0),s=(t.has("up")?1:0)-(t.has("down")?1:0),o=i,a=t.has("handbrake"),c=null;e&&(e.x&&(i=e.x,o=e.x),e.y&&(n=e.y),(e.gas||e.brake)&&(s=e.gas-e.brake),a=a||e.handbrake);let l=this.touch;l.active&&(l.mag>.12&&(i=l.stickX,n=l.stickY,c={angle:Math.atan2(l.stickY,l.stickX),mag:l.mag}),l.gas&&(s=1),l.brake&&(s=-1),a=a||l.drift);let h=Math.hypot(i,n);return h>1&&(i/=h,n/=h),{mx:i,my:n,throttle:wt(s,-1,1),steer:wt(o,-1,1),handbrake:a,absolute:c}}destroy(){for(let t of this.listeners)t();this.listeners.length=0}};var Dx=96,vi=60/Dx,Ef=8,Ul=Ef*4*vi,wf=[[57,60,64],[53,57,60],[48,52,55],[55,59,62]],Ih=[45,41,36,43],hr=r=>440*Math.pow(2,(r-69)/12),Tf=["Quay 97.1","Lowtide 88.4",null],Nx=78,en=60/Nx,Af=8*4*en,Ux=[[50,53,57,60,64],[43,53,57,59,64],[48,52,55,59,62],[45,49,55,58,61]],Fx=[38,43,36,45],Fl=class{constructor(){this.ctx=null,this.ready=!1,this.musicOn=!0,this.sfxOn=!0,this.externalMute=!1,this.suspended=!1,this.intensity=0,this.engine=null,this.listener={x:0,y:0},this.lastPlay={},this.station=0,this.inCar=!1}nextStation(){return this.setStation((this.station+1)%Tf.length),Tf[this.station]}setStation(t){this.station=t,t===1&&this.renderLofi(),this.applyStation()}applyStation(t){if(!this.ready||!this.scoreBus)return;let e=this.ctx.currentTime,i=this.inCar?this.station:0,n=t?.01:.35;this.scoreBus.gain.setTargetAtTime(i===0?1:0,e,n),this.lofiBus.gain.setTargetAtTime(i===1?.9:0,e,n)}unlock(){if(!this.ctx){let t=window.AudioContext||window.webkitAudioContext;if(!t)return;try{this.ctx=new t({latencyHint:"interactive"})}catch{return}this.build()}this.applySuspend()}build(){let t=this.ctx;this.out=t.createDynamicsCompressor(),this.out.threshold.value=-10,this.out.knee.value=8,this.out.ratio.value=4,this.out.attack.value=.003,this.out.release.value=.2,this.master=t.createGain(),this.master.gain.value=.9,this.master.connect(this.out),this.out.connect(t.destination),this.musicBus=t.createGain(),this.musicBus.gain.value=this.musicOn?.5:0,this.musicBus.connect(this.master),this.sfxBus=t.createGain(),this.sfxBus.gain.value=this.sfxOn?.85:0,this.sfxBus.connect(this.master);let e=t.sampleRate*2;this.noise=t.createBuffer(1,e,t.sampleRate);let i=this.noise.getChannelData(0);for(let n=0;n<e;n++)i[n]=Math.random()*2-1;this.buildLoops(),this.renderMusic(),this.ready=!0,this.station===1&&this.renderLofi(),this.applyStation(!0),this.applyMute(!0)}setMusic(t){this.musicOn=t,this.applyMute()}setSfx(t){this.sfxOn=t,this.applyMute()}setExternalMute(t){this.externalMute=!!t,this.applyMute()}applyMute(t){if(!this.ctx)return;let e=this.ctx.currentTime,i=this.externalMute,n=i||!this.musicOn?0:.5,s=i||!this.sfxOn?0:.85,o=t?.001:.015;for(let[a,c]of[[this.musicBus,n],[this.sfxBus,s]])a.gain.cancelScheduledValues(e),a.gain.setValueAtTime(a.gain.value,e),a.gain.linearRampToValueAtTime(c,e+o)}setSuspended(t){this.suspended=t,this.applySuspend()}applySuspend(){this.ctx&&(this.suspended?this.ctx.state==="running"&&this.ctx.suspend().catch(()=>{}):this.ctx.state!=="running"&&this.ctx.resume().catch(()=>{}))}buildLoops(){let t=this.ctx,e=t.createGain();e.gain.value=0;let i=t.createBiquadFilter();i.type="lowpass",i.frequency.value=600,i.Q.value=2;let n=t.createOscillator();n.type="sawtooth";let s=t.createOscillator();s.type="square";let o=t.createGain();o.gain.value=.35;let a=t.createGain();a.gain.value=.18,n.connect(o).connect(i),s.connect(a).connect(i),i.connect(e).connect(this.sfxBus),n.frequency.value=40,s.frequency.value=20,n.start(),s.start(),this.engine={gain:e,lp:i,o1:n,o2:s,rpm:0};let c=t.createBufferSource();c.buffer=this.noise,c.loop=!0;let l=t.createBiquadFilter();l.type="bandpass",l.frequency.value=1700,l.Q.value=6;let h=t.createGain();h.gain.value=0,c.connect(l).connect(h).connect(this.sfxBus),c.start(),this.screech={gain:h,bp:l};let u=t.createOscillator();u.type="triangle",u.frequency.value=700;let d=t.createBiquadFilter();d.type="lowpass",d.frequency.value=2400;let f=t.createGain();f.gain.value=0,u.connect(d).connect(f).connect(this.sfxBus),u.start(),this.siren={gain:f,osc:u,phase:0}}update(t,e){if(!this.ready)return;let i=this.ctx.currentTime;e.inCar!==this.inCar&&(this.inCar=e.inCar,this.applyStation());let n=this.engine,s=e.inCar?wt(e.throttle,0,1)*.4+e.speedFrac*.75:0;n.rpm+=(s-n.rpm)*Math.min(1,t*6);let o=[.25,.5,.75,1.01],a=0;for(;a<o.length-1&&e.speedFrac>o[a];)a++;let c=a===0?0:o[a-1],l=(e.speedFrac-c)/(o[a]-c),h=.25+.75*wt(l*.7+e.throttle*.15,0,1),u=32+h*70+a*6;n.o1.frequency.setTargetAtTime(u,i,.05),n.o2.frequency.setTargetAtTime(u*.5,i,.05),n.lp.frequency.setTargetAtTime(320+h*900+e.throttle*300,i,.05),n.gain.gain.setTargetAtTime(e.inCar?.06+h*.07:0,i,.08),this.screech.gain.gain.setTargetAtTime(e.inCar?wt((e.slip-120)/300,0,1)*.09:0,i,.05),this.screech.bp.frequency.setTargetAtTime(1400+e.speedFrac*800,i,.1);let d=e.sirenDist,f=d<1100?wt(1-d/1100,0,1)**1.5*.085:0;this.siren.phase+=t;let p=Math.sin(this.siren.phase*Math.PI*1.3)>0?960:720;this.siren.osc.frequency.setTargetAtTime(p,i,.03),this.siren.gain.gain.setTargetAtTime(f,i,.15),this.beatGain&&(this.beatGain.gain.setTargetAtTime(this.intensity>.2?.75+.25*this.intensity:0,i,.6),this.padGain.gain.setTargetAtTime(this.intensity>.8?.6:.85,i,.6))}silenceLoops(){if(!this.ready)return;let t=this.ctx.currentTime;this.engine.gain.gain.setTargetAtTime(0,t,.03),this.screech.gain.gain.setTargetAtTime(0,t,.03),this.siren.gain.gain.setTargetAtTime(0,t,.03)}renderLoop(t,e){let n=window.OfflineAudioContext||window.webkitOfflineAudioContext;if(!n)return Promise.reject(new Error("no OfflineAudioContext"));let s=Math.ceil(t*2*44100),o=new n(2,s,44100),a=o.createGain();a.connect(o.destination);let c=o.createBuffer(1,44100,44100),l=c.getChannelData(0);for(let h=0;h<44100;h++)l[h]=Math.random()*2-1;for(let h=0;h<2;h++)e(o,a,h*t,c);return o.startRendering().then(h=>{let u=Math.floor(t*44100),d=Math.floor(t*44100),f=this.ctx.createBuffer(2,d,44100);for(let p=0;p<2;p++)f.copyToChannel(h.getChannelData(p).subarray(u,u+d),p);return f})}renderLofi(){this.lofiRequested||!this.ready||(this.lofiRequested=!0,this.renderLoop(Af,(t,e,i,n)=>this.writeLofi(t,e,i,n)).then(t=>{let e=this.ctx.createBufferSource();e.buffer=t,e.loop=!0,e.connect(this.lofiBus),e.start(this.ctx.currentTime+.05)}).catch(()=>{this.lofiRequested=!1}))}writeLofi(t,e,i,n){let s=t.createGain();s.gain.value=.11;let o=t.createBiquadFilter();o.type="lowpass",o.frequency.value=1500,s.connect(o).connect(e);for(let u=0;u<4;u++){let d=i+u*8*en;for(let f=0;f<4;f++){let p=d+[0,2.5,4,6.5][f]*en+.02,v=f%2?en*1.2:en*2.2;for(let m of Ux[u])for(let g of["sine","triangle"]){let _=t.createOscillator();_.type=g,_.frequency.value=hr(m+12);let M=t.createGain(),b=g==="sine"?.2:.07;M.gain.setValueAtTime(0,p),M.gain.linearRampToValueAtTime(b,p+.012),M.gain.exponentialRampToValueAtTime(b*.35,p+.25),M.gain.exponentialRampToValueAtTime(.001,p+v),_.connect(M).connect(s),_.start(p),_.stop(p+v+.05)}}for(let f=0;f<8;f+=2){let p=d+f*en,v=t.createOscillator();v.type="sine",v.frequency.value=hr(Fx[u]+(f===6?7:0));let m=t.createGain();m.gain.setValueAtTime(0,p),m.gain.linearRampToValueAtTime(.3,p+.02),m.gain.exponentialRampToValueAtTime(.001,p+en*1.8),v.connect(m).connect(e),v.start(p),v.stop(p+en*2)}}let a=32;for(let u=0;u<a;u++){let d=i+u*en;for(let f of u%4===0?[d]:u%4===1?[d+en*.5]:[]){let p=t.createOscillator();p.type="sine",p.frequency.setValueAtTime(110,f),p.frequency.exponentialRampToValueAtTime(45,f+.14);let v=t.createGain();v.gain.setValueAtTime(1e-4,f),v.gain.linearRampToValueAtTime(.42,f+.006),v.gain.exponentialRampToValueAtTime(.001,f+.3),p.connect(v).connect(e),p.start(f),p.stop(f+.32)}if(u%2===1){let f=t.createBufferSource();f.buffer=n;let p=t.createBiquadFilter();p.type="bandpass",p.frequency.value=2600,p.Q.value=.6;let v=t.createGain();v.gain.setValueAtTime(1e-4,d),v.gain.linearRampToValueAtTime(.16,d+.01),v.gain.exponentialRampToValueAtTime(.001,d+.28),f.connect(p).connect(v).connect(e),f.start(d,u*.017%.5),f.stop(d+.3)}for(let f of[0,.58]){let p=d+f*en,v=t.createBufferSource();v.buffer=n;let m=t.createBiquadFilter();m.type="highpass",m.frequency.value=6500;let g=t.createGain();g.gain.setValueAtTime(1e-4,p),g.gain.linearRampToValueAtTime(f?.045:.03,p+.004),g.gain.exponentialRampToValueAtTime(.001,p+.06),v.connect(m).connect(g).connect(e),v.start(p,u*2*.031%.5),v.stop(p+.07)}}let c=t.createBufferSource();c.buffer=n,c.loop=!0;let l=t.createBiquadFilter();l.type="highpass",l.frequency.value=3e3;let h=t.createGain();h.gain.value=.012,c.connect(l).connect(h).connect(e),c.start(i),c.stop(i+Af)}renderMusic(){let e=window.OfflineAudioContext||window.webkitOfflineAudioContext;if(!e)return;this.scoreBus=this.ctx.createGain(),this.lofiBus=this.ctx.createGain(),this.lofiBus.gain.value=0,this.scoreBus.connect(this.musicBus),this.lofiBus.connect(this.musicBus);let i=Math.ceil(Ul*2*44100),n=a=>{let c=new e(2,i,44100),l=c.createGain();l.gain.value=1,l.connect(c.destination);let h=c.createBuffer(1,44100,44100),u=h.getChannelData(0);for(let d=0;d<44100;d++)u[d]=Math.random()*2-1;for(let d=0;d<2;d++)a(c,l,d*Ul,h);return c.startRendering().then(d=>{let f=Math.floor(Ul*44100),p=Math.floor(Ul*44100),v=this.ctx.createBuffer(2,p,(this.ctx.sampleRate===44100,44100));for(let m=0;m<2;m++)v.copyToChannel(d.getChannelData(m).subarray(f,f+p),m);return v})},s=n((a,c,l)=>this.writePad(a,c,l)),o=n((a,c,l,h)=>this.writeBeat(a,c,l,h));Promise.all([s,o]).then(([a,c])=>{let l=this.ctx.currentTime+.05;this.padGain=this.ctx.createGain(),this.padGain.gain.value=.85,this.beatGain=this.ctx.createGain(),this.beatGain.gain.value=0,this.padGain.connect(this.scoreBus),this.beatGain.connect(this.scoreBus);for(let[h,u]of[[a,this.padGain],[c,this.beatGain]]){let d=this.ctx.createBufferSource();d.buffer=h,d.loop=!0,d.connect(u),d.start(l)}}).catch(()=>{})}writePad(t,e,i){let n=t.createGain();n.gain.value=.16;let s=t.createBiquadFilter();s.type="lowpass",s.frequency.value=1100,s.Q.value=.7,n.connect(s).connect(e);for(let o=0;o<4;o++){let a=i+o*8*vi,c=8*vi;for(let l of wf[o])for(let h of[-7,7]){let u=t.createOscillator();u.type="sawtooth",u.frequency.value=hr(l),u.detune.value=h;let d=t.createGain();d.gain.setValueAtTime(0,a),d.gain.linearRampToValueAtTime(.22,a+.6),d.gain.setValueAtTime(.22,a+c-.5),d.gain.linearRampToValueAtTime(0,a+c+.25),u.connect(d).connect(n),u.start(a),u.stop(a+c+.3)}for(let l=0;l<8;l++){let h=a+l*vi,u=l%4===3?Ih[o]+12:Ih[o],d=t.createOscillator();d.type="triangle",d.frequency.value=hr(u);let f=t.createGain();f.gain.setValueAtTime(0,h),f.gain.linearRampToValueAtTime(.32,h+.015),f.gain.exponentialRampToValueAtTime(.001,h+vi*.9),d.connect(f).connect(e),d.start(h),d.stop(h+vi)}for(let l=0;l<16;l++){let h=a+l*vi*.5,d=wf[o][l%3]+12+(l%6===5?12:0),f=t.createOscillator();f.type="square",f.frequency.value=hr(d);let p=t.createBiquadFilter();p.type="lowpass",p.frequency.value=1800;let v=t.createGain();v.gain.setValueAtTime(0,h),v.gain.linearRampToValueAtTime(.035,h+.01),v.gain.exponentialRampToValueAtTime(.001,h+vi*.45),f.connect(p).connect(v).connect(e),f.start(h),f.stop(h+vi*.5)}}}writeBeat(t,e,i,n){let s=Ef*4;for(let o=0;o<s;o++){let a=i+o*vi;{let l=t.createOscillator();l.type="sine",l.frequency.setValueAtTime(140,a),l.frequency.exponentialRampToValueAtTime(42,a+.12);let h=t.createGain();h.gain.setValueAtTime(1e-4,a),h.gain.linearRampToValueAtTime(.55,a+.004),h.gain.exponentialRampToValueAtTime(.001,a+.32),l.connect(h).connect(e),l.start(a),l.stop(a+.35)}if(o%2===1){let l=t.createBufferSource();l.buffer=n;let h=t.createBiquadFilter();h.type="bandpass",h.frequency.value=1900,h.Q.value=.8;let u=t.createGain();u.gain.setValueAtTime(1e-4,a),u.gain.linearRampToValueAtTime(.32,a+.003),u.gain.exponentialRampToValueAtTime(.001,a+.2),l.connect(h).connect(u).connect(e),l.start(a,o*.013%.5),l.stop(a+.22)}for(let l=0;l<2;l++){let h=a+l*vi*.5,u=t.createBufferSource();u.buffer=n;let d=t.createBiquadFilter();d.type="highpass",d.frequency.value=7e3;let f=t.createGain(),p=l===1?.11:.06;f.gain.setValueAtTime(1e-4,h),f.gain.linearRampToValueAtTime(p,h+.002),f.gain.exponentialRampToValueAtTime(.001,h+.05),u.connect(d).connect(f).connect(e),u.start(h,(o*2+l)*.021%.5),u.stop(h+.06)}let c=Math.floor(o/8)%4;for(let l=0;l<4;l++){if(l===0)continue;let h=a+l*vi*.25,u=t.createOscillator();u.type="sawtooth",u.frequency.value=hr(Ih[c]+12);let d=t.createBiquadFilter();d.type="lowpass",d.frequency.value=520,d.Q.value=3;let f=t.createGain();f.gain.setValueAtTime(1e-4,h),f.gain.linearRampToValueAtTime(.12,h+.005),f.gain.exponentialRampToValueAtTime(.001,h+vi*.22),u.connect(d).connect(f).connect(e),u.start(h),u.stop(h+vi*.25)}}}canPlay(t,e){let i=performance.now();return this.lastPlay[t]&&i-this.lastPlay[t]<e?!1:(this.lastPlay[t]=i,!0)}attenuation(t,e){if(t===void 0)return 1;let i=Math.hypot(t-this.listener.x,e-this.listener.y);return wt(1-i/900,0,1)}tone(t,e,i,n,s,o=0,a){if(!this.ready||this.suspended)return;let c=this.ctx,l=c.currentTime+o,h=c.createOscillator();h.type=t,h.frequency.setValueAtTime(e,l),i!==e&&h.frequency.exponentialRampToValueAtTime(i,l+n);let u=c.createGain();u.gain.setValueAtTime(1e-4,l),u.gain.linearRampToValueAtTime(s,l+.006),u.gain.exponentialRampToValueAtTime(1e-4,l+n);let d=h;if(a){let f=c.createBiquadFilter();f.type="lowpass",f.frequency.value=a,d=h.connect(f)}d.connect(u).connect(this.sfxBus),h.start(l),h.stop(l+n+.02)}noiseHit(t,e,i,n,s="bandpass",o=0){if(!this.ready||this.suspended)return;let a=this.ctx,c=a.currentTime+o,l=a.createBufferSource();l.buffer=this.noise;let h=a.createBiquadFilter();h.type=s,h.frequency.value=t,h.Q.value=e;let u=a.createGain();u.gain.setValueAtTime(1e-4,c),u.gain.linearRampToValueAtTime(n,c+.004),u.gain.exponentialRampToValueAtTime(1e-4,c+i),l.connect(h).connect(u).connect(this.sfxBus),l.start(c,Math.random()*1.5),l.stop(c+i+.02)}hover(){this.canPlay("hover",60)&&this.tone("sine",1300,1500,.05,.05)}click(){this.canPlay("click",40)&&(this.tone("triangle",720,980,.07,.16),this.noiseHit(4200,1,.03,.05))}back(){this.canPlay("back",40)&&this.tone("triangle",820,560,.08,.14)}denied(){this.canPlay("denied",120)&&(this.tone("square",220,180,.12,.08,0,1200),this.tone("square",180,150,.14,.08,.1,1200))}cash(t=1){if(!this.canPlay("cash",70))return;(t>1?[1046,1318,1568,2093]:[1318,1760]).forEach((i,n)=>this.tone("square",i,i,.11,.06,n*.055,3200))}pickup(){this.canPlay("pickup",100)&&[659,880,1174].forEach((t,e)=>this.tone("triangle",t,t,.16,.14,e*.07))}success(){[523,659,784,1046,1318].forEach((t,e)=>this.tone("triangle",t,t,.32,.13,e*.08)),this.tone("sine",262,262,.7,.12,.05)}rankUp(){[784,988,1175,1568].forEach((t,e)=>this.tone("square",t,t,.22,.07,.5+e*.09,2600))}fail(){[392,330,262].forEach((t,e)=>this.tone("triangle",t,t*.97,.3,.14,e*.16)),this.tone("sine",98,70,.8,.14,.3)}crash(t,e,i){let n=this.attenuation(e,i);if(n<=.02||!this.canPlay("crash",90))return;let s=wt(t,.15,1)*n;this.noiseHit(900,.6,.18+s*.25,.34*s,"lowpass"),this.tone("sine",120,45,.25,.32*s),s>.5&&this.noiseHit(3500,2,.25,.1*s,"bandpass",.02)}thud(t,e){let i=this.attenuation(t,e);i<=.02||!this.canPlay("thud",120)||(this.tone("sine",180,70,.16,.22*i),this.noiseHit(500,1,.1,.12*i,"lowpass"))}horn(t,e,i=1){let n=this.attenuation(t,e)*i;n<=.02||!this.canPlay("horn"+Math.round(t||0),300)||(this.tone("square",392,392,.32,.05*n,0,1500),this.tone("square",494,494,.32,.045*n,0,1500))}playerHorn(){this.canPlay("phorn",250)&&(this.tone("sawtooth",349,349,.36,.06,0,1400),this.tone("sawtooth",440,440,.36,.055,0,1400))}door(){this.canPlay("door",150)&&(this.noiseHit(1200,1.5,.05,.16),this.tone("sine",160,90,.12,.2,.03))}whoosh(){this.canPlay("whoosh",200)&&(this.noiseHit(1800,1.2,.3,.12,"bandpass"),this.tone("sine",900,1400,.12,.05,.02))}tick(t){this.canPlay("tick",200)&&this.tone("square",t?1760:1320,t?1760:1320,.05,.05,0,3e3)}heatUp(){this.canPlay("heatup",400)&&(this.tone("sawtooth",523,523,.12,.06,0,2e3),this.tone("sawtooth",659,659,.16,.06,.11,2e3))}heatLost(){this.canPlay("heatlost",400)&&[880,740,587].forEach((t,e)=>this.tone("triangle",t,t,.2,.1,e*.08))}bustedHit(){this.tone("square",196,196,.25,.08,0,900),this.tone("square",147,147,.5,.08,.22,900)}};var Ox=360,Bx=900,Ol=class{constructor(){this.parts=[],this.skids=[],this.floaters=[],this.flash={a:0,color:y.mist},this.trauma=0}reset(){this.parts.length=0,this.skids.length=0,this.floaters.length=0,this.flash.a=0,this.trauma=0}add(t){this.parts.length>=Ox&&this.parts.shift(),t.t=0,this.parts.push(t)}smoke(t,e,i=0,n=0,s=Q(y.mist,.5),o=6){this.add({kind:"smoke",x:t,y:e,vx:i+Ut.range(-14,14),vy:n+Ut.range(-14,14),life:Ut.range(.6,1.1),size:o,color:s,alpha:.55,drag:2})}sparks(t,e,i,n,s=8){for(let o=0;o<s;o++){let a=Math.atan2(n,i)+Ut.range(-1.1,1.1),c=Ut.range(160,420);this.add({kind:"spark",x:t,y:e,vx:Math.cos(a)*c,vy:Math.sin(a)*c,life:Ut.range(.18,.4),color:o%3?y.amber:y.mist,drag:4})}}debris(t,e,i,n=6){for(let s=0;s<n;s++){let o=Ut()*Math.PI*2,a=Ut.range(60,200);this.add({kind:"chip",x:t,y:e,vx:Math.cos(o)*a,vy:Math.sin(o)*a,life:Ut.range(.5,.9),size:Ut.range(3,6),color:i,rot:Ut()*6,spin:Ut.range(-12,12),drag:3})}}ring(t,e,i,n=60){this.add({kind:"ring",x:t,y:e,vx:0,vy:0,life:.6,size:n,color:i})}confetti(t,e,i=40){let n=[y.amber,y.teal,y.coral,y.mist];for(let s=0;s<i;s++){let o=Ut()*Math.PI*2,a=Ut.range(80,300);this.add({kind:"chip",x:t,y:e,vx:Math.cos(o)*a,vy:Math.sin(o)*a,life:Ut.range(.8,1.4),size:Ut.range(4,8),color:n[s%4],rot:Ut()*6,spin:Ut.range(-10,10),drag:2.2})}}skid(t,e,i,n){this.skids.length>=Bx&&this.skids.shift(),this.skids.push({x0:t,y0:e,x1:i,y1:n})}floater(t,e,i,n=y.amber,s=18){this.floaters.length>14&&this.floaters.shift(),this.floaters.push({x:t,y:e,text:i,color:n,size:s,t:0,life:1.3})}doFlash(t,e){this.flash.color=t,this.flash.a=Math.max(this.flash.a,e)}shake(t){this.trauma=wt(this.trauma+t,0,1)}update(t){for(let e=this.parts.length-1;e>=0;e--){let i=this.parts[e];if(i.t+=t,i.t>=i.life){this.parts.splice(e,1);continue}let n=Math.exp(-(i.drag||0)*t);i.vx*=n,i.vy*=n,i.x+=i.vx*t,i.y+=i.vy*t,i.spin&&(i.rot+=i.spin*t)}for(let e=this.floaters.length-1;e>=0;e--){let i=this.floaters[e];i.t+=t,i.t>=i.life&&this.floaters.splice(e,1)}this.flash.a*=Math.exp(-6*t),this.trauma=Math.max(0,this.trauma-t*1.6)}shakeOffset(t){let e=this.trauma*this.trauma*14;return{x:e*(Math.sin(t*71.3)*.6+Math.sin(t*37.1)*.4),y:e*(Math.cos(t*63.7)*.6+Math.sin(t*29.3)*.4)}}};var kh=["parcel","fare","hot","chain"],zx={parcel:180,fare:220,hot:460,chain:520},Gx={parcel:"jobParcel",fare:"jobFare",hot:"jobHot",chain:"jobChain"},Rf={parcel:"box",fare:"person",hot:"bolt",chain:"flag"},Vx=["juno1","juno2","juno3","juno4"],Hx={parcel:"junoParcel",fare:"junoFare",hot:"junoHot",chain:"junoChain"},Bl=class{constructor(t){this.g=t,this.world=t.world,this.job=null,this.field=new Float32Array(this.world.ncols*this.world.nrows)}routeLength(t,e,i,n){this.world.flowField(i,n,this.field);let s=this.world.nearestWalkCell(t,e),o=this.field[s];return o>=1e8?Ge(t,e,i,n)*1.5:o*20}pickSpot(t,e,i,n,s=[]){let o=this.world.spots,a=null;for(let c=0;c<60;c++){let l=o[Math.floor(Ut()*o.length)],h=Ge(l.x,l.y,t,e);if(!(h<i||h>n)&&!s.some(u=>Ge(u.x,u.y,l.x,l.y)<500)){a=l;break}}if(!a){let c=-1;for(let l of o){let h=Ge(l.x,l.y,t,e);h<=n&&h>c&&!s.some(u=>Ge(u.x,u.y,l.x,l.y)<300)&&(c=h,a=l)}}return a||o[0]}chooseType(){let t=this.g.save.data;if(t.storyStep<kh.length)return kh[t.storyStep];let e=this.g.rank(),i=["parcel","parcel","fare","fare","fare"];e>=1&&i.push("hot","hot"),e>=2&&i.push("chain","chain");let n=i[Math.floor(Ut()*i.length)];return this.last2&&this.last2[0]===n&&this.last2[1]===n&&(n=i.find(s=>s!==n)||n),n}difficulty(){return wt(this.g.save.data.jobs/24,0,1)}makeOffers(t){let e=this.g.player.pos(),i=[],n=this.g.rank(),s=["parcel","fare"];(n>=1||this.g.save.data.storyStep>=3)&&s.push("hot"),(n>=2||this.g.save.data.storyStep>=4)&&s.push("chain");for(let o=s.length-1;o>0;o--){let a=Math.floor(Ut()*(o+1));[s[o],s[a]]=[s[a],s[o]]}for(let o=0;o<t;o++){let a=s[o%s.length],c=this.pickSpot(e.x,e.y,380,1250,i);i.push({x:c.x,y:c.y,angle:c.angle,type:a,icon:Rf[a],color:a==="hot"?y.coral:y.teal})}return i}create(t={}){let e=this.g,i=e.save.data,n=!t.type&&i.storyStep<kh.length,s=t.type||this.chooseType();this.last2=[this.last2?this.last2[1]:null,s];let o=this.difficulty(),a=e.player.pos(),c=215+o*75,l=n?22:16-o*6,h=[],u=t.at||this.pickSpot(a.x,a.y,350,n&&i.storyStep===0?700:900);h.push({kind:s==="fare"?"board":"pickup",x:u.x,y:u.y,angle:u.angle});let f=[this.routeLength(a.x,a.y,u.x,u.y)],p=n?700:800+o*300,v=n?1200:1500+o*700;if(s==="chain"){let b=u,w=[u];for(let S=0;S<3;S++){let x=this.pickSpot(b.x,b.y,520,1e3,w);w.push(x),h.push({kind:"drop",x:x.x,y:x.y,angle:x.angle,chain:S+1}),f.push(this.routeLength(b.x,b.y,x.x,x.y)),b=x}}else{let b=this.pickSpot(u.x,u.y,p,v,[u]);h.push({kind:"drop",x:b.x,y:b.y,angle:b.angle}),f.push(this.routeLength(u.x,u.y,b.x,b.y))}let m=f.reduce((b,w)=>b+w,0),g;s==="chain"?g=f[0]/c+f[1]/c+l:g=m/c+l+(s==="hot"?45:0)+(s==="fare"?6:0);let _=e.rank(),M=Math.round((zx[s]+m*.1)*(1+.12*_)/10)*10;return this.job={type:s,title:J(Gx[s]),icon:Rf[s],message:J(n?Vx[i.storyStep]:Hx[s]),story:n,stages:h,legs:f,refSpeed:c,stage:0,time:Math.ceil(g),timeMax:Math.ceil(g),pay:M,style:0,comfort:1,passenger:null,carried:!1,extendUsed:!1,boardTimer:0,done:!1,lowTimeWarned:!1},s==="fare"&&this.spawnPassenger(),this.job}spawnPassenger(){let t=this.job,e=t.stages[0],i=-Math.sin(e.angle),n=Math.cos(e.angle),s=new bn(e.x+i*20,e.y+n*20,fr[Math.floor(Ut()*fr.length)],ys[1]);s.state="wait",s.keep=!0,s.ai={ring:0,s:0,dir:1,speed:40,returning:!1},s.angle=Math.atan2(-n,-i),this.g.traffic.peds.push(s),t.passenger=s}current(){return this.job}stageInfo(){let t=this.job;if(!t)return null;let e=t.stages[t.stage];if(!e)return null;let i,n=y.teal,s=t.icon;if(t.type==="parcel")i=e.kind==="pickup"?J("objPickParcel"):J("objDropParcel");else if(t.type==="fare"){let o=this.g.player.car;e.kind==="board"?i=t.boardTimer>0?J("objBoarding"):o&&o.type==="bike"?J("objNeedCar"):o?J("objStopForFare"):J("objGetCar"):i=J("objDropFare")}else t.type==="hot"?e.kind==="pickup"?i=J("objPickHot"):this.g.heat.stars>0?(i=J("objLoseHeat"),n=y.coral):i=J("objDropHot"):t.type==="chain"&&(i=e.kind==="pickup"?J("objPickParcel"):J("objChain",{n:e.chain,total:3}));return e.kind==="drop"&&(s="flag"),{x:e.x,y:e.y,text:i,color:n,icon:s,kind:e.kind}}update(t){let e=this.job;if(!e||e.done)return null;let i=this.g;if(e.time-=t,e.time<=10&&!e.lowTimeWarned&&(e.lowTimeWarned=!0,i.ui.toast(J("hurryUp"),"danger")),e.time<=10&&e.time>0){let h=Math.ceil(e.time);h!==e._lastTick&&(e._lastTick=h,i.audio.tick(h<=5))}if(e.time<=0)return e.time=0,"timeup";let n=e.stages[e.stage],s=i.player.pos(),o=i.player.car,a=i.player.speed(),c=Ge(s.x,s.y,n.x,n.y);if(n.kind==="board"){let h=e.passenger;if(e.boardTimer>0){if(e.boardTimer-=t,!o||o.speed>60)return e.boardTimer=0,h.state="wait",null;let u=o.x-h.x,d=o.y-h.y,f=Math.hypot(u,d)||1;if(h.move(u/f*70,d/f*70,t,10),f<26||e.boardTimer<=0){h.state="board",h.hidden=!0;let p=i.traffic.peds.indexOf(h);p>=0&&i.traffic.peds.splice(p,1),e.carried=!0,e.boardTimer=0,i.ui.hideQuickHint(),i.audio.door(),this.advance()}return null}return o&&!o.wrecked&&o.type!=="bike"&&Ge(o.x,o.y,h.x,h.y)<90&&o.speed<45&&(e.boardTimer=2.2,h.state="boarding"),null}if(c<46){if(n.kind==="drop"&&e.type==="hot"&&i.heat.stars>0)return null;let h=n.kind==="pickup"?260:150;if(a>h)return(!e._slowWarn||i.time-e._slowWarn>2)&&(e._slowWarn=i.time,i.fx.floater(s.x,s.y-30,"\u25BC",y.mist,22)),null;if(e.type==="fare"&&n.kind==="drop"){if(!o)return null;if(a>60)return(!e._stopWarn||i.time-e._stopWarn>2)&&(e._stopWarn=i.time,i.fx.floater(s.x,s.y-30,"\u25BC",y.mist,22)),null;this.dropPassenger()}if(n.kind==="pickup")e.carried=!0,i.audio.pickup(),i.fx.ring(n.x,n.y,y.teal,70),i.ui.toast(J("pickedUp"),"good"),i.ui.hideQuickHint(),e.type==="hot"&&i.heat.add(2.2,!0);else if(e.type==="chain"&&e.stage<e.stages.length-1){i.audio.pickup(),i.fx.ring(n.x,n.y,y.teal,70);let u=Math.ceil(e.legs[e.stage+1]/e.refSpeed+6);e.time+=u,i.ui.toast(`${J("stopReached")}  +${u}s`,"good")}return this.advance()}return null}dropPassenger(){let t=this.job,e=this.g.player.car,i=t.passenger;if(!i||!e)return;let n=-Math.sin(e.angle),s=Math.cos(e.angle);i.x=e.x+n*22,i.y=e.y+s*22,i.px=i.x,i.py=i.y,i.state="flee",i.fleeX=e.x,i.fleeY=e.y,i.timer=1.2,i.keep=!1,i.hidden=!1,this.g.traffic.peds.push(i),this.g.audio.door()}advance(){let t=this.job;return t.stage++,t.stage>=t.stages.length?(t.done=!0,"complete"):(this.g.refreshRoute(!0),null)}onImpact(t){let e=this.job;return!e||e.type!=="fare"||!e.carried||e.done?null:(e.comfort=Math.max(0,e.comfort-t),t>.04&&this.g.ui.toast(J("passengerHurt"),"warn",1.2),e.comfort<=0?"fareleft":null)}payout(){let t=this.job,e=Math.round(Math.max(0,t.time)*6),i=t.type==="fare"?Math.round(t.pay*.45*t.comfort):0;return{pay:t.pay,timeBonus:e,tip:i,style:t.style,total:t.pay+e+i+t.style}}clear(){let t=this.job;t&&t.passenger&&this.g.traffic.peds.indexOf(t.passenger)>=0&&(t.passenger.keep=!1,(t.passenger.state==="wait"||t.passenger.state==="boarding")&&(t.passenger.state="flee",t.passenger.timer=.05,t.passenger.fleeX=t.passenger.x+1,t.passenger.fleeY=t.passenger.y)),this.job=null}};var Cf="quayside-rush.save.v1",Zn={engine:{max:5,base:400,mult:1.75},grip:{max:5,base:350,mult:1.75},armor:{max:5,base:300,mult:1.75},cool:{max:3,base:600,mult:2}};function Vl(r,t){let e=Zn[r];return Math.round(e.base*Math.pow(e.mult,t)/50)*50}var Kn=[0,3,7,12,18,26];function If(r){let t=0;for(let e=0;e<Kn.length;e++)r>=Kn[e]&&(t=e);return t}function zl(){return{v:1,cash:0,jobs:0,best:0,totalEarned:0,upgrades:{engine:0,grip:0,armor:0,cool:0},settings:{music:!0,sfx:!0,touch:"auto",radio:0,map:"rotate"},seenHowTo:!1,storyStep:0}}var ur=(r,t,e=0,i=1e12)=>typeof r=="number"&&Number.isFinite(r)?Math.min(i,Math.max(e,r)):t,Lh=(r,t)=>typeof r=="boolean"?r:t;function Pf(r){let t=zl();if(!r||typeof r!="object")return t;t.cash=Math.floor(ur(r.cash,0)),t.jobs=Math.floor(ur(r.jobs,0,0,1e6)),t.best=Math.floor(ur(r.best,0)),t.totalEarned=Math.floor(ur(r.totalEarned,0)),t.storyStep=Math.floor(ur(r.storyStep,0,0,10)),t.seenHowTo=Lh(r.seenHowTo,!1);let e=r.upgrades&&typeof r.upgrades=="object"?r.upgrades:{};for(let n of Object.keys(Zn))t.upgrades[n]=Math.floor(ur(e[n],0,0,Zn[n].max));let i=r.settings&&typeof r.settings=="object"?r.settings:{};return t.settings.music=Lh(i.music,!0),t.settings.sfx=Lh(i.sfx,!0),t.settings.touch=["auto","on","off"].includes(i.touch)?i.touch:"auto",t.settings.radio=[0,1,2].includes(i.radio)?i.radio:0,t.settings.map=["rotate","north"].includes(i.map)?i.map:"rotate",t}function Wx(){let r=null,t=!0;try{let e="__qr_probe__";window.localStorage.setItem(e,"1"),window.localStorage.removeItem(e)}catch{t=!1}return{load(){if(!t)return Promise.resolve(r);try{return Promise.resolve(window.localStorage.getItem(Cf))}catch{return Promise.resolve(r)}},save(e){if(r=e,!t)return Promise.resolve();try{window.localStorage.setItem(Cf,e)}catch{}return Promise.resolve()}}}var Gl=class{constructor(t){this.adapter=t||Wx(),this.data=zl(),this.pending=null}async load(){try{let t=await this.adapter.load();typeof t=="string"&&t.length?this.data=Pf(JSON.parse(t)):t&&typeof t=="object"&&(this.data=Pf(t))}catch{this.data=zl()}return this.data}save(){this.pending||(this.pending=setTimeout(()=>{this.pending=null,this.flush()},120))}flush(){this.pending&&(clearTimeout(this.pending),this.pending=null);try{let t=this.adapter.save(JSON.stringify(this.data));t&&t.catch&&t.catch(()=>{})}catch{}}reset(){let t=this.data.settings;this.data=zl(),this.data.settings=t,this.data.seenHowTo=!0,this.flush()}};var kf=`/* Type: Sofia Sans Extra Condensed (display: tall harbor-signage letterforms) + Sofia Sans (body). One superfamily, Latin + Cyrillic, SIL OFL. */
@font-face { font-family: 'QR Display'; src: url('assets/fonts/sofiaxc-latin.woff2') format('woff2'); font-weight: 500 900; font-display: swap; unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2074, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+25B2-25BC, U+2714, U+FEFF, U+FFFD; }
@font-face { font-family: 'QR Display'; src: url('assets/fonts/sofiaxc-cyrillic.woff2') format('woff2'); font-weight: 500 900; font-display: swap; unicode-range: U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116; }
@font-face { font-family: 'QR Text'; src: url('assets/fonts/sofia-latin.woff2') format('woff2'); font-weight: 400 700; font-display: swap; unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2074, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+25B2-25BC, U+2714, U+FEFF, U+FFFD; }
@font-face { font-family: 'QR Text'; src: url('assets/fonts/sofia-cyrillic.woff2') format('woff2'); font-weight: 400 700; font-display: swap; unicode-range: U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116; }

/* Quayside Rush UI. Palette: ink / slate / mist + amber (primary), teal (secondary), coral (accent). */

.qr-root {
  --ink: #0f1220; --slate: #2a3048; --mist: #e8ecf6; --amber: #ffb547; --teal: #3ad1c3; --coral: #ff4d6a;
  /* derived shades: exact mixes of the six palette colors (see palette.js) */
  --amber-hi: #f9c373; --amber-lo: #ab7c39; --amber-dk: #876434; --teal-hi: #66d8d0; --teal-lo: #298582; --mist-lo: #9297a8; --slate-dk: #1b2032; --slate-md: #22273c;
  --mist-70: rgba(232,236,246,.7); --mist-50: rgba(232,236,246,.5); --mist-14: rgba(232,236,246,.14); --mist-08: rgba(232,236,246,.08);
  --g: .5em; /* spacing grid unit */
  --r: .75em;
  --panel: linear-gradient(180deg, rgba(42,48,72,.97), rgba(26,30,48,.97));
  --panel-shadow: .25em .5em 1.5em rgba(15,18,32,.6), inset 0 1px 0 rgba(232,236,246,.06);
  --ease: cubic-bezier(.2,.8,.2,1);
  position: relative; width: 100%; height: 100%; overflow: hidden;
  background: var(--ink); color: var(--mist);
  font-family: 'QR Text', 'Segoe UI', sans-serif; font-weight: 400; font-size: 15px; line-height: 1.35;
  user-select: none; -webkit-user-select: none; -webkit-tap-highlight-color: transparent; touch-action: none;
}
.qr-root *, .qr-root *::before, .qr-root *::after { box-sizing: border-box; }
.qr-root canvas.qr-view { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
.qr-root .ico { width: 1.25em; height: 1.25em; flex: none; display: block; }
.qr-root .ico .d { fill: currentColor; stroke: none; opacity: .25; }
.qr-root .display { font-family: 'QR Display', 'Arial Narrow', sans-serif; font-weight: 800; letter-spacing: .03em; text-transform: uppercase; }
.qr-root .muted { color: var(--mist-70); }
.qr-root .xs { font-size: .92em; }
.qr-root .caps { text-transform: uppercase; letter-spacing: .08em; }
.qr-root [hidden] { display: none !important; }

/* ---------------------------------------------------------------- buttons */
.qr-root .btn {
  position: relative; display: inline-flex; align-items: center; justify-content: center; gap: var(--g);
  min-height: max(44px, 3.25em); padding: 0 calc(var(--g) * 3); border-radius: var(--r); border: 1px solid transparent;
  font-family: 'QR Display', 'Arial Narrow', sans-serif; font-weight: 800; font-size: 1.25em; text-transform: uppercase; letter-spacing: .06em;
  color: var(--mist); background: var(--mist-08); border-color: var(--mist-14);
  cursor: pointer; outline: none; transition: transform .14s var(--ease), background-color .14s, box-shadow .2s, color .14s, opacity .2s;
  -webkit-appearance: none; appearance: none; white-space: nowrap;
}
.qr-root .btn:hover { background: var(--mist-14); transform: translateY(-2px); }
.qr-root .btn:active { transform: translateY(1px) scale(.98); }
.qr-root .btn:focus-visible { box-shadow: 0 0 0 3px var(--ink), 0 0 0 5px var(--teal); }
.qr-root .btn:disabled, .qr-root .btn[aria-disabled="true"] { opacity: .45; cursor: default; transform: none; box-shadow: none; }
.qr-root .btn-primary { background: var(--amber); color: var(--ink); border-color: rgba(232,236,246,.3); box-shadow: 0 .3em 0 var(--amber-lo), 0 .6em 1.4em rgba(255,181,71,.25); }
.qr-root .btn-primary:hover { background: var(--amber-hi); box-shadow: 0 .4em 0 var(--amber-lo), 0 .8em 1.8em rgba(255,181,71,.35); }
.qr-root .btn-primary:active { box-shadow: 0 .1em 0 var(--amber-lo), 0 .3em .8em rgba(255,181,71,.25); }
.qr-root .btn-primary:disabled { background: var(--slate); color: var(--mist-70); border-color: var(--mist-14); }
.qr-root .btn-primary.pulse:not(:disabled)::after { content: ''; position: absolute; inset: -4px; border-radius: calc(var(--r) + 4px); border: 2px solid var(--amber); opacity: 0; animation: qr-pulse 1.8s var(--ease) infinite; pointer-events: none; }
.qr-root .btn-reward { background: var(--teal); color: var(--ink); border-color: rgba(232,236,246,.3); box-shadow: 0 .3em 0 var(--teal-lo); }
.qr-root .btn-reward:hover { background: var(--teal-hi); }
.qr-root .btn-reward:active { box-shadow: 0 .1em 0 var(--teal-lo); }
.qr-root .btn-buy { color: var(--amber); border-color: rgba(255,181,71,.45); background: rgba(255,181,71,.1); }
.qr-root .btn-buy:hover { background: rgba(255,181,71,.2); }
.qr-root .btn-danger { color: var(--coral); border-color: rgba(255,77,106,.45); background: rgba(255,77,106,.08); }
.qr-root .btn-danger:hover { background: rgba(255,77,106,.16); }
.qr-root .btn-lg { min-height: max(52px, 3.75em); font-size: 1.25em; padding: 0 calc(var(--g) * 4); }
.qr-root .btn-block { width: 100%; }
.qr-root .btn.is-loading { pointer-events: none; }
.qr-root .btn.is-loading .ico { animation: qr-spin .9s linear infinite; }
.qr-root .icon-btn { width: max(44px, 3em); height: max(44px, 3em); min-height: 0; padding: 0; border-radius: var(--r); }
.qr-root .icon-btn .ico { width: 1.4em; height: 1.4em; }

@keyframes qr-pulse { 0% { opacity: .7; transform: scale(1); } 100% { opacity: 0; transform: scale(1.12); } }
@keyframes qr-spin { to { transform: rotate(360deg); } }
@keyframes qr-pop { 0% { transform: scale(1); } 40% { transform: scale(1.18); } 100% { transform: scale(1); } }
@keyframes qr-shake { 0%,100% { transform: translateX(0); } 25% { transform: translateX(-3px); } 75% { transform: translateX(3px); } }
@keyframes qr-stripes { to { background-position: 4em 0; } }
@keyframes qr-in { from { opacity: 0; transform: translateY(1em) scale(.97); } to { opacity: 1; transform: none; } }

/* ---------------------------------------------------------------- panels & screens */
.qr-root .panel { background: var(--panel); border: 1px solid var(--mist-08); border-radius: calc(var(--r) * 1.4); box-shadow: var(--panel-shadow); }
.qr-root .screen { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; padding: calc(var(--g) * 3); opacity: 0; visibility: hidden; transition: opacity .28s var(--ease), visibility 0s linear .28s; z-index: 20; }
.qr-root .screen.is-open { opacity: 1; visibility: visible; transition: opacity .28s var(--ease); }
.qr-root .screen.modal { background: rgba(15,18,32,.66); backdrop-filter: blur(3px); -webkit-backdrop-filter: blur(3px); z-index: 30; }
.qr-root .screen.is-open .panel { animation: qr-in .34s var(--ease) both; }
.qr-root .dialog { width: min(30em, 100%); max-height: 100%; overflow: auto; padding: calc(var(--g) * 4); display: flex; flex-direction: column; gap: calc(var(--g) * 2); touch-action: pan-y; }
.qr-root .dialog.wide { width: min(46em, 100%); }
.qr-root .dialog-head { display: flex; align-items: center; justify-content: space-between; gap: calc(var(--g) * 2); }
.qr-root .dialog-title { font-family: 'QR Display', sans-serif; font-weight: 900; font-size: 2.5em; line-height: 1; margin: 0; text-transform: uppercase; letter-spacing: .02em; }
.qr-root .dialog-sub { margin: 0; color: var(--mist-70); }
.qr-root .stack { display: flex; flex-direction: column; gap: calc(var(--g) * 1.5); }
.qr-root .row { display: flex; gap: calc(var(--g) * 1.5); flex-wrap: wrap; }
.qr-root .row > .btn { flex: 1 1 0; }

/* ---------------------------------------------------------------- logo
   Lockup: a port-authority style plate. Small tracked QUAYSIDE over a tall
   condensed RUSH, underlined by the GPS route that ends in a cargo tag. */
.qr-root .logo { display: inline-flex; flex-direction: column; align-items: flex-start; line-height: .82; position: relative; filter: drop-shadow(.06em .1em 0 rgba(15,18,32,.85)) drop-shadow(.1em .3em .6em rgba(15,18,32,.55)); }
.qr-root .logo .l1 { font-family: 'QR Display', sans-serif; font-weight: 700; font-size: 1.5em; letter-spacing: .52em; margin-right: -.52em; color: var(--mist); padding-left: .12em; }
.qr-root .logo .l2 { font-family: 'QR Display', sans-serif; font-weight: 900; font-size: 6.2em; letter-spacing: .01em; color: var(--amber); margin-top: .02em;
  background: linear-gradient(180deg, var(--amber-hi) 0%, var(--amber) 55%, var(--amber-lo) 100%); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent; }
.qr-root .logo .route { display: flex; align-items: center; gap: .3em; width: 100%; margin-top: .25em; height: .9em; }
.qr-root .logo .route i { flex: 1; height: .22em; background: repeating-linear-gradient(90deg, var(--teal) 0 .5em, transparent .5em .85em); border-radius: .11em; }
.qr-root .logo .route b { width: .9em; height: .9em; flex: none; background: var(--teal); clip-path: polygon(30% 0, 100% 0, 100% 100%, 30% 100%, 0 70%, 0 30%); position: relative; }
.qr-root .logo .route b::after { content: ''; position: absolute; left: 22%; top: 50%; width: .2em; height: .2em; margin-top: -.1em; border-radius: 50%; background: var(--ink); }

/* ---------------------------------------------------------------- cargo tag badge */
.qr-root .tag { position: relative; display: inline-grid; place-items: center; width: 2.75em; height: 2.75em; flex: none; color: var(--teal); }
.qr-root .tag .tag-bg { position: absolute; inset: 0; width: 100%; height: 100%; }
.qr-root .tag .tag-shape { fill: currentColor; opacity: .16; }
.qr-root .tag .tag-edge { stroke: currentColor; stroke-width: 2; opacity: .55; }
.qr-root .tag .tag-hole { fill: var(--ink); stroke: currentColor; stroke-width: 1.5; opacity: .8; }
.qr-root .tag .ico { position: relative; width: 46%; height: 46%; margin: 8% 0 0 8%; }
.qr-root .tag.amber { color: var(--amber); }
.qr-root .tag.coral { color: var(--coral); }
.qr-root .tag.solid .tag-shape { opacity: 1; }
.qr-root .tag.solid .tag-edge { stroke: var(--ink); opacity: .4; }
.qr-root .tag.solid .ico { color: var(--ink); }
.qr-root .tag.lg { width: 4.5em; height: 4.5em; }

/* ---------------------------------------------------------------- loading */
.qr-root .loading { background: radial-gradient(120% 90% at 50% 30%, var(--slate-md) 0%, var(--ink) 70%); z-index: 50; flex-direction: column; gap: calc(var(--g) * 4); }
.qr-root .loading::before { content: ''; position: absolute; inset: 0; background: repeating-linear-gradient(115deg, rgba(255,181,71,.035) 0 1em, transparent 1em 2em); background-size: 4em 100%; animation: qr-stripes 2.4s linear infinite; pointer-events: none; }
.qr-root .loading .logo { font-size: .8em; }
.qr-root .load-box { width: min(22em, 80%); display: flex; flex-direction: column; gap: var(--g); position: relative; }
.qr-root .load-bar { height: .75em; border-radius: .375em; background: var(--slate); overflow: hidden; box-shadow: inset 0 1px 2px rgba(15,18,32,.6); }
.qr-root .load-fill { height: 100%; width: 0; border-radius: inherit; background: linear-gradient(90deg, var(--amber), var(--amber-hi)); transition: width .3s var(--ease); box-shadow: 0 0 .8em rgba(255,181,71,.6); }
.qr-root .load-meta { display: flex; justify-content: space-between; color: var(--mist-70); }
.qr-root .load-tip { position: absolute; bottom: calc(var(--g) * 4); left: 50%; transform: translateX(-50%); width: max-content; max-width: calc(100% - 3em); text-align: center; padding: .5em 1.2em; border-radius: 2em; background: rgba(42,48,72,.6); color: var(--mist-70); }

/* ---------------------------------------------------------------- main menu */
.qr-root .menu { justify-content: flex-start; align-items: stretch; padding: 0; background: linear-gradient(90deg, rgba(15,18,32,.92) 0%, rgba(15,18,32,.72) 38%, rgba(15,18,32,0) 70%); }
.qr-root .menu-col { display: flex; flex-direction: column; justify-content: center; gap: calc(var(--g) * 4); padding: calc(var(--g) * 5) calc(var(--g) * 6); width: min(30em, 100%); }
.qr-root .menu-col .logo { align-self: flex-start; }
.qr-root .menu-tag { margin: 0; color: var(--mist); opacity: .9; font-size: 1.15em; max-width: 22em; text-shadow: .05em .08em 0 rgba(15,18,32,.9), 0 0 .8em rgba(15,18,32,.8); }
.qr-root .menu-actions { display: flex; flex-direction: column; gap: calc(var(--g) * 1.5); width: min(20em, 100%); }
.qr-root .menu-actions .sub { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: calc(var(--g) * 1.5); }
.qr-root .menu-actions .sub .btn { padding: .4em .3em; flex-direction: column; gap: .25em; min-height: max(56px, 4.25em); font-size: .92em; white-space: normal; text-align: center; line-height: 1.1; }
.qr-root .menu-actions .sub .btn .ico { width: 1.5em; height: 1.5em; }
.qr-root .menu-stats { position: absolute; right: calc(var(--g) * 4); bottom: calc(var(--g) * 4); padding: calc(var(--g) * 2.5); display: grid; grid-template-columns: auto auto; gap: calc(var(--g) * 1.5) calc(var(--g) * 4); min-width: 17em; }
.qr-root .stat { display: flex; flex-direction: column; gap: .15em; }
.qr-root .stat b { font-family: 'QR Display', sans-serif; font-weight: 800; text-transform: uppercase; letter-spacing: .03em; font-size: 1.35em; }
.qr-root .stat .lbl { font-size: .92em; color: var(--mist-70); text-transform: uppercase; letter-spacing: .08em; }
.qr-root .stat.wide { grid-column: 1 / -1; }
.qr-root .rankbar { height: .5em; border-radius: .25em; background: var(--slate); overflow: hidden; margin-top: .35em; }
.qr-root .rankbar i { display: block; height: 100%; background: var(--teal); border-radius: inherit; }
.qr-root .amber { color: var(--amber); }
.qr-root .teal { color: var(--teal); }
.qr-root .coral { color: var(--coral); }

/* ---------------------------------------------------------------- HUD */
.qr-root .hud { position: absolute; inset: 0; pointer-events: none; z-index: 10; opacity: 0; transition: opacity .3s var(--ease); }
.qr-root .hud.is-on { opacity: 1; }
.qr-root .hud .pe { pointer-events: auto; }
.qr-root .hud-tl { position: absolute; left: calc(var(--g) * 2); top: calc(var(--g) * 2); display: flex; flex-direction: column; gap: var(--g); align-items: flex-start; max-width: 40%; }
.qr-root .pill { display: inline-flex; align-items: center; gap: var(--g); padding: var(--g) calc(var(--g) * 1.75); border-radius: 2em; background: rgba(15,18,32,.78); border: 1px solid var(--mist-08); box-shadow: 0 .25em .75em rgba(15,18,32,.45); }
.qr-root .cash { font-family: 'QR Display', sans-serif; font-weight: 800; font-size: 1.75em; color: var(--amber); letter-spacing: .03em; line-height: 1; }
.qr-root .cash .ico { width: 1.1em; height: 1.1em; }
.qr-root .cash.bump { animation: qr-pop .35s var(--ease); }
.qr-root .rankchip { font-size: .92em; color: var(--mist-70); display: inline-flex; align-items: center; gap: .5em; padding: .35em .9em; border-radius: 2em; background: rgba(15,18,32,.72); border: 1px solid var(--mist-08); }
.qr-root .rankchip b { color: var(--teal); font-weight: 600; }
.qr-root .juno { display: flex; gap: calc(var(--g) * 1.25); align-items: flex-start; padding: calc(var(--g) * 1.25) calc(var(--g) * 1.75); max-width: 21em; transform: translateX(calc(-100% - 3em)); opacity: 0; visibility: hidden; transition: transform .45s var(--ease), opacity .45s var(--ease), visibility 0s linear .45s; }
.qr-root .juno.is-on { transform: none; opacity: 1; visibility: visible; transition: transform .45s var(--ease), opacity .45s var(--ease); }
.qr-root .juno .tag { width: 2.4em; height: 2.4em; }
.qr-root .juno p { margin: 0; font-size: .95em; }

.qr-root .jobcard { position: absolute; left: 50%; top: calc(var(--g) * 2); transform: translateX(-50%); display: flex; align-items: center; gap: calc(var(--g) * 1.75); padding: calc(var(--g) * 1.25) calc(var(--g) * 2); min-width: 18em; max-width: min(30em, 46%); }
.qr-root .jobcard .jico { display: contents; }

.qr-root .jobcard .jtxt { flex: 1; min-width: 0; }
.qr-root .jobcard .jtitle { font-size: .92em; color: var(--mist-70); text-transform: uppercase; letter-spacing: .08em; }
.qr-root .jobcard .jobj { font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.qr-root .jobcard .jobj.coral { color: var(--coral); }
.qr-root .timer { font-family: 'QR Display', sans-serif; font-weight: 800; font-size: 2.2em; min-width: 2.6em; text-align: right; font-variant-numeric: tabular-nums; line-height: 1; }
.qr-root .timer.low { color: var(--coral); animation: qr-pop 1s var(--ease) infinite; }
.qr-root .comfort { display: flex; align-items: center; gap: var(--g); margin-top: .3em; font-size: .92em; color: var(--mist-70); }
.qr-root .comfort .bar { flex: 1; height: .4em; border-radius: .2em; background: var(--slate); overflow: hidden; }
.qr-root .comfort .bar i { display: block; height: 100%; background: var(--teal); transition: width .3s var(--ease), background-color .3s; }

.qr-root .hud-tr { position: absolute; right: calc(var(--g) * 2); top: calc(var(--g) * 2); display: flex; gap: calc(var(--g) * 1.5); align-items: flex-start; }
.qr-root .heat { display: flex; flex-direction: column; align-items: flex-end; gap: .35em; padding: var(--g) calc(var(--g) * 1.5); }
.qr-root .heatbar { display: flex; align-items: center; gap: .45em; }
.qr-root .heatbar .ico { width: 1.3em; height: 1.3em; color: var(--mist-50); transition: color .2s; }
.qr-root .heatbar.on .ico { color: var(--coral); animation: qr-pop 1s var(--ease) infinite; }
.qr-root .segs { display: flex; gap: .22em; }
.qr-root .segs i { width: .8em; height: 1.15em; background: var(--mist-14); transform: skewX(-18deg); border-radius: .12em; transition: background-color .25s, box-shadow .25s; }
.qr-root .segs i.on { background: var(--coral); box-shadow: 0 0 .6em rgba(255,77,106,.6); }
.qr-root .heat.bump .segs { animation: qr-shake .3s linear 2; }
.qr-root .heat .hlabel { font-size: .92em; color: var(--mist-70); display: flex; align-items: center; gap: var(--g); }
.qr-root .heat .hbar { width: 5em; height: .35em; border-radius: .2em; background: var(--slate); overflow: hidden; }
.qr-root .heat .hbar i { display: block; height: 100%; width: 0; background: var(--teal); }
.qr-root .heat .hbar.bust i { background: var(--coral); }
.qr-root .hud .icon-btn { background: rgba(15,18,32,.78); }

.qr-root .hud-bl { position: absolute; left: calc(var(--g) * 2); bottom: calc(var(--g) * 2); display: flex; flex-direction: column; gap: var(--g); }
.qr-root .minimap { width: 10.5em; height: 10.5em; border-radius: 12px; box-shadow: 0 .4em 1em rgba(15,18,32,.55); background: var(--ink); }
.qr-root .carhp { display: flex; align-items: center; gap: var(--g); font-size: .92em; color: var(--mist-70); }
.qr-root .carhp .bar { flex: 1; height: .45em; border-radius: .25em; background: var(--slate); overflow: hidden; }
.qr-root .carhp .bar i { display: block; height: 100%; background: var(--amber); transition: width .2s; }
.qr-root .carhp.low .bar i { background: var(--coral); }
.qr-root .hud-br { position: absolute; right: calc(var(--g) * 2); bottom: calc(var(--g) * 2); text-align: right; padding: .4em .9em .5em; border-radius: var(--r); background: linear-gradient(180deg, rgba(15,18,32,.0), rgba(15,18,32,.7)); }
.qr-root .speed { font-family: 'QR Display', sans-serif; font-weight: 800; font-size: 3em; line-height: .9; font-variant-numeric: tabular-nums; text-shadow: .04em .06em 0 var(--ink); }
.qr-root .speed small { font-family: 'QR Text', sans-serif; font-weight: 700; font-size: .3em; color: var(--mist-70); margin-left: .35em; letter-spacing: .12em; }

.qr-root .prompt { position: absolute; left: 50%; bottom: 18%; transform: translateX(-50%) translateY(.5em); display: flex; align-items: center; gap: var(--g); padding: var(--g) calc(var(--g) * 2) var(--g) var(--g); opacity: 0; transition: opacity .2s, transform .2s var(--ease); }
.qr-root .prompt.is-on { opacity: 1; transform: translateX(-50%); }
.qr-root .kbd { display: inline-grid; place-items: center; min-width: 2em; height: 2em; padding: 0 .55em; border-radius: .3em; background: var(--mist); color: var(--ink); font-family: 'QR Display', sans-serif; font-weight: 800; letter-spacing: .04em; box-shadow: .08em .18em 0 var(--mist-lo); font-size: 1em; }
.qr-root .kbd.dark { background: var(--slate); color: var(--mist); box-shadow: .08em .18em 0 var(--slate-dk); }

.qr-root .toasts { position: absolute; left: 50%; top: 22%; transform: translateX(-50%); display: flex; flex-direction: column; align-items: center; gap: var(--g); }
.qr-root .toast { font-family: 'QR Display', sans-serif; font-weight: 800; text-transform: uppercase; letter-spacing: .06em; font-size: 1.5em; padding: .25em 1em; border-radius: .3em; background: rgba(15,18,32,.88); border: 1px solid var(--mist-14); white-space: nowrap; animation: qr-in .25s var(--ease) both; transition: opacity .3s, transform .3s; clip-path: polygon(.5em 0, 100% 0, 100% calc(100% - .5em), calc(100% - .5em) 100%, 0 100%, 0 .5em); }
.qr-root .toast.good { color: var(--teal); border-color: rgba(58,209,195,.4); }
.qr-root .toast.danger { color: var(--coral); border-color: rgba(255,77,106,.45); }
.qr-root .toast.warn { color: var(--amber); border-color: rgba(255,181,71,.4); }
.qr-root .toast.out { opacity: 0; transform: translateY(-.5em); }

.qr-root .hint { position: absolute; left: 50%; bottom: calc(var(--g) * 3); transform: translateX(-50%); padding: calc(var(--g) * 1.5) calc(var(--g) * 2); display: flex; align-items: center; gap: calc(var(--g) * 2.5); opacity: 0; transition: opacity .35s; }
.qr-root .hint.is-on { opacity: 1; }
.qr-root .hint .hk { display: flex; align-items: center; gap: var(--g); font-size: .92em; color: var(--mist-70); white-space: nowrap; }
.qr-root .hint .icon-btn { width: 36px; height: 36px; }

/* ---------------------------------------------------------------- touch controls */
.qr-root .touch-ui { position: absolute; inset: 0; z-index: 11; pointer-events: none; display: none; }
.qr-root.touch .touch-ui.is-on { display: block; }
.qr-root .stick-zone { position: absolute; left: 0; bottom: 0; width: 50%; height: 62%; pointer-events: auto; }
.qr-root .stick { position: absolute; width: 8.5em; height: 8.5em; margin: -4.25em 0 0 -4.25em; border-radius: 50%; border: 2px solid var(--mist-14); background: rgba(15,18,32,.35); opacity: .55; transition: opacity .2s; left: 7em; bottom: 2.5em; top: auto; }
.qr-root .stick.is-active { opacity: 1; }
.qr-root .stick .knob { position: absolute; left: 50%; top: 50%; width: 3.75em; height: 3.75em; margin: -1.875em 0 0 -1.875em; border-radius: 50%; background: var(--mist); box-shadow: 0 .3em .6em rgba(15,18,32,.55); }
.qr-root .tbtns { position: absolute; right: calc(var(--g) * 2); bottom: calc(var(--g) * 2); display: grid; grid-template-columns: auto auto; grid-template-areas: 'radio .' 'horn car' 'brake drift'; gap: calc(var(--g) * 1.5); align-items: end; pointer-events: none; }
.qr-root .tbtn { pointer-events: auto; width: 4.75em; height: 4.75em; min-width: 56px; min-height: 56px; border-radius: 50%; display: grid; place-items: center; border: 2px solid var(--mist-14); background: rgba(15,18,32,.55); color: var(--mist); transition: transform .1s, background-color .1s; position: relative; }
.qr-root .tbtn .ico { width: 1.8em; height: 1.8em; }
.qr-root .tbtn span { position: absolute; bottom: -1.5em; font-size: .92em; color: var(--mist-70); white-space: nowrap; }
.qr-root .tbtn.is-down { transform: scale(.92); background: rgba(232,236,246,.2); }
.qr-root .tbtn.big { width: 6em; height: 6em; border-color: rgba(255,181,71,.6); color: var(--amber); }
.qr-root .tbtn.car { border-color: rgba(58,209,195,.6); color: var(--teal); }
.qr-root .tbtn.car.is-hot { background: rgba(58,209,195,.2); animation: qr-pop 1.2s var(--ease) infinite; }
.qr-root .tbtn.small { width: 3.75em; height: 3.75em; }
.qr-root .tbtn[data-t="radio"] { grid-area: radio; justify-self: center; width: 3.25em; height: 3.25em; min-width: 48px; min-height: 48px; color: var(--mist-70); }
.qr-root .tbtn[data-t="horn"] { grid-area: horn; justify-self: center; }
.qr-root .tbtn[data-t="enter"] { grid-area: car; }
.qr-root .tbtn[data-t="brake"] { grid-area: brake; justify-self: center; }
.qr-root .tbtn[data-t="drift"] { grid-area: drift; }
.qr-root.touch .hud-br { display: none; }
.qr-root.touch .hud-bl { left: auto; right: calc(var(--g) * 2); bottom: auto; top: 7.5em; }
.qr-root.touch .minimap { width: 8em; height: 8em; }
.qr-root .prompt { cursor: pointer; }
.qr-root.touch .prompt { display: none; }
.qr-root.touch .prompt.recover { display: flex; bottom: 42%; }
.qr-root.touch .hint .kb { display: none; }
.qr-root:not(.touch) .hint .tc { display: none; }
.qr-root.touch .hint { bottom: auto; top: 56%; flex-wrap: wrap; justify-content: center; gap: var(--g) calc(var(--g) * 2); width: max-content; max-width: calc(100% - 2em); }

/* ---------------------------------------------------------------- results */
.qr-root .result-head { display: flex; flex-direction: column; align-items: center; gap: var(--g); text-align: center; }

.qr-root .lines { display: flex; flex-direction: column; gap: var(--g); padding: calc(var(--g) * 2); border-radius: var(--r); background: rgba(15,18,32,.5); }
.qr-root .line { display: flex; justify-content: space-between; gap: calc(var(--g) * 2); opacity: 0; transform: translateY(.4em); transition: opacity .25s, transform .25s var(--ease); }
.qr-root .line.is-on { opacity: 1; transform: none; }
.qr-root .line b { font-family: 'QR Display', sans-serif; font-weight: 800; text-transform: uppercase; letter-spacing: .03em; font-variant-numeric: tabular-nums; }
.qr-root .line.total { border-top: 1px solid var(--mist-14); padding-top: var(--g); margin-top: .25em; font-size: 1.25em; }
.qr-root .line.total b { color: var(--amber); }
.qr-root .rankup { align-self: center; display: inline-flex; align-items: center; gap: var(--g); padding: .4em 1em; border-radius: 2em; background: rgba(58,209,195,.15); color: var(--teal); font-family: 'QR Display', sans-serif; font-weight: 800; letter-spacing: .03em; }

/* ---------------------------------------------------------------- settings */
.qr-root .setting { display: flex; align-items: center; justify-content: space-between; gap: calc(var(--g) * 2); padding: calc(var(--g) * 1.25) 0; border-bottom: 1px solid var(--mist-08); }
.qr-root .setting .lab { display: flex; align-items: center; gap: calc(var(--g) * 1.5); }
.qr-root .setting .lab .ico { color: var(--mist-70); }
.qr-root .switch { position: relative; width: 3.5em; height: 2em; min-height: 32px; border-radius: 1em; background: var(--slate); border: 1px solid var(--mist-14); cursor: pointer; transition: background-color .2s; outline: none; padding: 0; }
.qr-root .switch::after { content: ''; position: absolute; top: 50%; left: .2em; width: 1.5em; height: 1.5em; margin-top: -.75em; border-radius: 50%; background: var(--mist); transition: transform .22s var(--ease); box-shadow: 0 .15em .3em rgba(15,18,32,.5); }
.qr-root .switch[aria-checked="true"] { background: var(--teal); }
.qr-root .switch[aria-checked="true"]::after { transform: translateX(1.5em); }
.qr-root .switch:hover { filter: brightness(1.1); }
.qr-root .switch:focus-visible { box-shadow: 0 0 0 3px var(--ink), 0 0 0 5px var(--teal); }
.qr-root .seg { display: inline-flex; padding: .2em; border-radius: .7em; background: var(--slate); border: 1px solid var(--mist-14); }
.qr-root .seg button { min-height: 36px; padding: 0 1em; border: 0; border-radius: .55em; background: transparent; color: var(--mist-70); font: inherit; font-weight: 600; cursor: pointer; outline: none; transition: background-color .15s, color .15s; }
.qr-root .seg button:hover { color: var(--mist); }
.qr-root .seg button[aria-pressed="true"] { background: var(--mist); color: var(--ink); }
.qr-root .seg button:focus-visible { box-shadow: 0 0 0 2px var(--teal); }

/* ---------------------------------------------------------------- how to play */
.qr-root .steps { display: grid; grid-template-columns: 1fr 1fr; gap: calc(var(--g) * 1.5); }
.qr-root .step { display: flex; gap: calc(var(--g) * 1.5); padding: calc(var(--g) * 1.75); border-radius: var(--r); background: rgba(15,18,32,.45); border: 1px solid var(--mist-08); }

.qr-root .step h3 { margin: 0 0 .25em; font-family: 'QR Display', sans-serif; font-weight: 800; text-transform: uppercase; letter-spacing: .03em; font-size: 1.05em; }
.qr-root .step p { margin: 0; font-size: .95em; color: var(--mist-70); }
.qr-root .controls { display: grid; grid-template-columns: max-content 1fr; gap: calc(var(--g) * .75) calc(var(--g) * 1.5); align-items: center; }
.qr-root .controls .kbd { font-size: .85em; min-width: 1.9em; height: 1.9em; }
.qr-root .controls .keys { flex-wrap: nowrap; }
.qr-root .controls .keys .ico { width: 1.2em; height: 1.2em; }
.qr-root .controls > span { font-size: .95em; }
.qr-root .howto .dialog { gap: calc(var(--g) * 1.75); padding: calc(var(--g) * 3); }
.qr-root .howto .step { padding: calc(var(--g) * 1.25) calc(var(--g) * 1.5); }
.qr-root .howto .step p { font-size: .9em; line-height: 1.3; }
.qr-root .howto .dialog-title { font-size: 2.1em; }
.qr-root .controls .keys { display: flex; gap: .3em; flex-wrap: wrap; }
.qr-root .ctl-tabs { display: flex; justify-content: space-between; align-items: center; gap: var(--g); }
.qr-root h4 { margin: 0; font-family: 'QR Display', sans-serif; font-weight: 800; text-transform: uppercase; letter-spacing: .03em; font-size: 1.05em; }

/* ---------------------------------------------------------------- workshop */
.qr-root .shop { display: grid; grid-template-columns: 1fr 1fr; gap: calc(var(--g) * 1.5); }
.qr-root .up { display: flex; flex-direction: column; gap: var(--g); padding: calc(var(--g) * 1.75); border-radius: var(--r); background: rgba(15,18,32,.45); border: 1px solid var(--mist-08); }
.qr-root .up-head { display: flex; gap: calc(var(--g) * 1.5); align-items: center; }

.qr-root .up h3 { margin: 0; font-family: 'QR Display', sans-serif; font-weight: 800; text-transform: uppercase; letter-spacing: .03em; font-size: 1.05em; }
.qr-root .up p { margin: 0; font-size: .95em; color: var(--mist-70); }
.qr-root .pips { display: flex; gap: .3em; }
.qr-root .pips i { flex: 1; height: .4em; border-radius: .2em; background: var(--slate); }
.qr-root .pips i.on { background: var(--teal); }
.qr-root .up .btn { min-height: max(44px, 2.75em); font-size: .95em; }
.qr-root .up.just .pips i.on:last-of-type { animation: qr-pop .4s var(--ease); }

/* ---------------------------------------------------------------- responsive */
@media (max-aspect-ratio: 1/1) {
  .qr-root .menu { background: linear-gradient(180deg, rgba(15,18,32,.9) 0%, rgba(15,18,32,.75) 55%, rgba(15,18,32,.2) 100%); }
  .qr-root .menu-col { width: 100%; padding: calc(var(--g) * 4) calc(var(--g) * 3); justify-content: flex-start; padding-top: 12%; }
  .qr-root .menu-stats { left: calc(var(--g) * 3); right: calc(var(--g) * 3); bottom: calc(var(--g) * 3); min-width: 0; }
  .qr-root .jobcard { top: auto; bottom: auto; top: 5.2em; min-width: 0; max-width: calc(100% - 2em); width: calc(100% - 2em); }
  .qr-root .hud-tl { max-width: 62%; }
  .qr-root .rankchip { font-size: .92em; color: var(--mist-70); display: inline-flex; align-items: center; gap: .5em; padding: .35em .9em; border-radius: 2em; background: rgba(15,18,32,.72); border: 1px solid var(--mist-08); }
  .qr-root .juno { position: absolute; top: 10.5em; left: 0; width: 18em; max-width: none; }
  .qr-root.touch .hud-bl { top: 10.5em; }
  .qr-root .steps, .qr-root .shop { grid-template-columns: 1fr; }
  .qr-root .toasts { top: 30%; }
}
@media (max-height: 520px) and (min-aspect-ratio: 1/1) {
  .qr-root .menu-col { gap: calc(var(--g) * 2.5); padding-top: calc(var(--g) * 3); padding-bottom: calc(var(--g) * 3); }
  .qr-root .menu-col .logo { font-size: .78em; }
  .qr-root .hint { font-size: .82em; left: calc(50% + 2em); gap: calc(var(--g) * 1.75); }
  .qr-root .dialog { padding: calc(var(--g) * 2.5); gap: calc(var(--g) * 1.5); }
  .qr-root .menu-stats { padding: calc(var(--g) * 2); }
  .qr-root .dialog-title { font-size: 2.1em; }
  .qr-root .shop { gap: var(--g); }
  .qr-root .up { padding: calc(var(--g) * 1.25); gap: calc(var(--g) * .75); }
  .qr-root .up .btn { min-height: 40px; }
  /* short landscape: keep the primary result button and settings footer on screen */
  .qr-root .result-head { display: grid; grid-template-columns: auto 1fr; grid-template-rows: auto auto; column-gap: calc(var(--g) * 1.75); row-gap: .2em; text-align: left; align-items: center; }
  .qr-root .result-head > :first-child { grid-row: 1 / 3; font-size: .8em; }
  .qr-root .result-head .dialog-title { align-self: end; }
  .qr-root .result-head .dialog-sub { align-self: start; }
  .qr-root .lines { padding: calc(var(--g) * 1.25) calc(var(--g) * 2); gap: calc(var(--g) * .6); }
  .qr-root .setting { padding: calc(var(--g) * .6) 0; }
  .qr-root .seg button { min-height: 34px; }
  .qr-root .settings-dlg { width: min(50em, 100%); }
  .qr-root .setlist { display: grid; grid-template-columns: 1fr 1fr; column-gap: calc(var(--g) * 3); }
  .qr-root .setlist .setting:last-child { grid-column: 1 / -1; }
}
`;var St=r=>String(r).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);function Ci(r){let t=document.createElement("template");return t.innerHTML=r.trim(),t.content.firstElementChild}var Lf='<div class="logo" aria-label="Quayside Rush"><span class="l1">QUAYSIDE</span><span class="l2">RUSH</span><span class="route"><i></i><b></b></span></div>',Hl=class{constructor(t,e){if(this.g=t,this.container=e,this.stack=[],this.hudCache={},this.toastTimers=[],this.isTouch=!1,!document.getElementById("qr-style")){let n=document.createElement("style");n.id="qr-style",n.textContent=kf,document.head.appendChild(n)}let i=Ci('<div class="qr-root" role="application"></div>');this.root=i,e.appendChild(i),i.addEventListener("contextmenu",n=>n.preventDefault()),this.canvas=Ci('<canvas class="qr-view"></canvas>'),i.appendChild(this.canvas),this.buildLoading(),this.resizeObs=new ResizeObserver(()=>this.resize()),this.resizeObs.observe(e),window.addEventListener("resize",()=>this.resize()),i.addEventListener("pointerdown",n=>{n.pointerType==="touch"?this.setTouch(!0):n.pointerType==="mouse"&&this.setTouch(!1)}),window.addEventListener("keydown",n=>this.onKey(n)),window.matchMedia&&window.matchMedia("(pointer: coarse)").matches&&this.setTouch(!0)}async loadFonts(){if(!document.fonts||!document.fonts.load)return;let t="QUAYSIDE RUSH $0123 \u041F\u0440\u043E\u0433\u0440\u0435\u0432",e=[document.fonts.load('800 1em "QR Display"',t),document.fonts.load('900 1em "QR Display"',t),document.fonts.load('400 1em "QR Text"',t),document.fonts.load('700 1em "QR Text"',t)];await Promise.race([Promise.all(e).catch(()=>{}),new Promise(i=>setTimeout(i,2500))])}buildLoading(){let t=J(`tip${Math.floor(Math.random()*4)}`);this.loading=Ci(`<div class="screen loading is-open" aria-live="polite">
      ${Lf}
      <div class="load-box">
        <div class="load-bar"><div class="load-fill"></div></div>
        <div class="load-meta xs"><span class="load-label">${St(J("loading"))}</span><span class="load-pct">0%</span></div>
      </div>
      <div class="load-tip xs">${St(t)}</div>
    </div>`),this.root.appendChild(this.loading)}setLoading(t){let e=Math.round(wt(t,0,100));this.loading.querySelector(".load-fill").style.width=e+"%",this.loading.querySelector(".load-pct").textContent=e+"%"}applyLanguage(){this.loading.querySelector(".load-label").textContent=J("loading"),this.loading.querySelector(".load-tip").textContent=J(`tip${Math.floor(Math.random()*4)}`),this.buildAll()}buildAll(){this.built||(this.built=!0,this.buildHud(),this.buildTouch(),this.buildMenu(),this.dialogs={},this.root.appendChild(this.dialogs.pause=this.buildPause()),this.root.appendChild(this.dialogs.settings=this.buildSettings()),this.root.appendChild(this.dialogs.howto=this.buildHowTo()),this.root.appendChild(this.dialogs.workshop=this.buildWorkshop()),this.root.appendChild(this.dialogs.result=Ci('<div class="screen modal" role="dialog" aria-modal="true"><div class="panel dialog"></div></div>')),this.root.appendChild(this.dialogs.confirm=Ci('<div class="screen modal" role="alertdialog" aria-modal="true"><div class="panel dialog"></div></div>')),this.root.appendChild(this.loading),this.wireSounds(this.root))}wireSounds(t){t.addEventListener("pointerenter",e=>{if(e.pointerType!=="mouse")return;let i=e.target.closest&&e.target.closest(".btn, .switch, .seg button");i&&!i.disabled&&this.g.audio.hover()},!0)}btn(t,e,i="",n=""){return`<button type="button" class="btn ${i}" ${n}>${e?he(e):""}<span>${St(t)}</span></button>`}bind(t,e,i,n="click"){let s=t.querySelector(e);s&&s.addEventListener("click",o=>{s.disabled||s.classList.contains("is-loading")||(this.g.audio.unlock(),n==="click"?this.g.audio.click():n==="back"&&this.g.audio.back(),i(o),this.g.state==="playing"&&!this.stack.length&&this.blurFocus())})}buildMenu(){this.menu=Ci(`<div class="screen menu">
      <div class="menu-col">
        ${Lf}
        <p class="menu-tag">${St(J("tagline"))}</p>
        <div class="menu-actions">
          ${this.btn(J("play"),"play","btn-primary btn-lg pulse",'data-a="play"')}
          <div class="sub">
            ${this.btn(J("workshop"),"wrench","",'data-a="workshop"')}
            ${this.btn(J("howToPlay"),"help","",'data-a="howto"')}
            ${this.btn(J("settings"),"gear","",'data-a="settings"')}
          </div>
        </div>
      </div>
      <div class="panel menu-stats">
        <div class="stat"><span class="lbl">${St(J("cash"))}</span><b class="amber" data-s="cash"></b></div>
        <div class="stat"><span class="lbl">${St(J("jobs"))}</span><b data-s="jobs"></b></div>
        <div class="stat wide"><span class="lbl">${St(J("rank"))}</span><b class="teal" data-s="rank"></b><div class="rankbar"><i data-s="rankbar"></i></div></div>
        <div class="stat wide"><span class="lbl">${St(J("bestRun"))}</span><b data-s="best"></b></div>
      </div>
    </div>`),this.root.appendChild(this.menu),this.bind(this.menu,'[data-a="play"]',()=>this.g.play()),this.bind(this.menu,'[data-a="workshop"]',()=>this.showWorkshop()),this.bind(this.menu,'[data-a="howto"]',()=>this.open("howto")),this.bind(this.menu,'[data-a="settings"]',()=>this.open("settings"))}showMenu(){this.closeAll(),this.hideResult();let t=this.g.save.data,e=this.menu.querySelector('[data-a="play"] span');e.textContent=t.jobs>0?J("continue"):J("play"),this.menu.querySelector('[data-s="cash"]').textContent=Li(t.cash),this.menu.querySelector('[data-s="jobs"]').textContent=String(t.jobs);let i=this.g.rank();this.menu.querySelector('[data-s="rank"]').textContent=`${i+1} \xB7 ${J("rank"+i)}`,this.menu.querySelector('[data-s="rankbar"]').style.width=Math.round(this.g.rankProgress()*100)+"%",this.menu.querySelector('[data-s="best"]').textContent=Li(t.best),this.showHud(!1),this.loading.classList.contains("is-open")?(this.loading.classList.remove("is-open"),setTimeout(()=>this.menu.classList.add("is-open"),300)):this.menu.classList.add("is-open")}hideMenu(){this.menu.classList.remove("is-open")}buildHud(){this.hud=Ci(`<div class="hud" aria-hidden="true">
      <div class="hud-tl">
        <div class="pill cash">${he("cash")}<span data-h="cash">$0</span></div>
        <div class="rankchip">${he("rank")}<span>${St(J("rank"))}</span><b data-h="rank"></b></div>
        <div class="panel juno">${Un("phone","solid")}<p data-h="juno"></p></div>
      </div>
      <div class="panel jobcard" data-h="jobcard">
        <div class="jico" data-h="jico"></div>
        <div class="jtxt">
          <div class="jtitle" data-h="jtitle"></div>
          <div class="jobj" data-h="jobj"></div>
          <div class="comfort" data-h="comfort" hidden><span>${St(J("comfort"))}</span><div class="bar"><i data-h="comfortbar"></i></div></div>
        </div>
        <div class="timer" data-h="timer">0:00</div>
      </div>
      <div class="hud-tr">
        <div class="pill heat" data-h="heat">
          <div class="heatbar" data-h="stars" aria-label="${St(J("heat"))}">${he("beacon")}<div class="segs">${"<i></i>".repeat(5)}</div></div>
          <div class="hlabel" data-h="hlabel" hidden><span data-h="htext"></span><div class="hbar" data-h="hbar"><i data-h="hfill"></i></div></div>
        </div>
        <button type="button" class="btn icon-btn pe" data-a="pause" aria-label="${St(J("paused"))}">${he("pause")}</button>
      </div>
      <div class="hud-bl">
        <canvas class="minimap" data-h="minimap"></canvas>
        <div class="carhp" data-h="carhp">${he("car")}<div class="bar"><i data-h="hpbar"></i></div></div>
      </div>
      <div class="hud-br"><div class="speed"><span data-h="speed">0</span><small>KM/H</small></div></div>
      <div class="panel prompt pe" data-h="prompt" role="button" tabindex="-1"><span class="kbd" data-h="pkey">E</span><span data-h="ptext"></span></div>
      <div class="toasts" data-h="toasts"></div>
      <div class="panel hint" data-h="hint">
        <div class="hk kb"><span class="kbd dark">W</span><span class="kbd dark">A</span><span class="kbd dark">S</span><span class="kbd dark">D</span>${St(J("ctlDrive"))}</div>
        <div class="hk kb"><span class="kbd dark">Space</span>${St(J("ctlHandbrake"))}</div>
        <div class="hk kb"><span class="kbd dark">E</span>${St(J("ctlEnter"))}</div>
        <div class="hk tc">${he("touch")}${St(J("ctlStick"))}</div>
        <div class="hk tc">${he("drift")}${St(J("ctlPedals"))}</div>
        <button type="button" class="btn icon-btn pe" data-a="hint-x" aria-label="${St(J("gotIt"))}">${he("close")}</button>
      </div>
    </div>`),this.root.appendChild(this.hud);let t=e=>this.hud.querySelector(`[data-h="${e}"]`);this.h={};for(let e of["cash","rank","juno","jobcard","jico","jtitle","jobj","comfort","comfortbar","timer","heat","stars","hlabel","htext","hbar","hfill","minimap","carhp","hpbar","speed","prompt","pkey","ptext","toasts","hint"])this.h[e]=t(e);this.h.starIcons=Array.from(this.h.stars.querySelectorAll(".segs i")),this.h.junoCard=this.hud.querySelector(".juno"),this.h.cashPill=this.hud.querySelector(".cash"),this.mctx=this.h.minimap.getContext("2d"),this.bind(this.hud,'[data-a="pause"]',()=>this.openPause()),this.bind(this.hud,'[data-a="hint-x"]',()=>this.hideQuickHint()),this.h.prompt.addEventListener("pointerdown",e=>{this.interactKind&&(e.preventDefault(),this.g.input.press(this.interactKind==="recoverCar"?"recover":"enter"))})}showHud(t){this.hud.classList.toggle("is-on",t),this.touchUi.classList.toggle("is-on",t),t||(this.hideQuickHint(),this.h.junoCard.classList.remove("is-on"),this.toast(null))}onJobStart(t){this.blurFocus(),this.h.jtitle.textContent=t.title,this.h.jico.innerHTML=Un(t.icon,t.type==="hot"?"coral":""),this.h.comfort.hidden=t.type!=="fare",this.hudCache={}}onFreeRoam(){this.blurFocus(),this.h.jtitle.textContent=J("freeRoamTitle"),this.h.jico.innerHTML=Un("roam",""),this.h.comfort.hidden=!0,this.hudCache={},this.h.timer.textContent="",this.h.timer.classList.remove("low")}setObjective(t,e){this.hudCache.obj!==t&&(this.hudCache.obj=t,this.h.jobj.textContent=t,this.h.jobj.classList.toggle("coral",e==="#ff4d6a"))}junoMessage(t){this.h.juno.textContent=t,this.h.junoCard.classList.add("is-on"),clearTimeout(this.junoTimer),this.junoTimer=setTimeout(()=>this.h.junoCard.classList.remove("is-on"),6e3)}bumpCash(){let t=this.h.cashPill;t.classList.remove("bump"),t.offsetWidth,t.classList.add("bump")}bumpHeat(){let t=this.h.heat;t.classList.remove("bump"),t.offsetWidth,t.classList.add("bump")}toast(t,e="",i=1.8){let n=this.h.toasts;if(t===null){n.innerHTML="";return}for(;n.children.length>=2;)n.firstElementChild.remove();let s=Ci(`<div class="toast ${e}"></div>`);s.textContent=t,n.appendChild(s),setTimeout(()=>s.classList.add("out"),i*1e3),setTimeout(()=>s.remove(),i*1e3+350)}setInteract(t){let e=!!t;this.interactKind=t,this.h.prompt.classList.toggle("is-on",e),this.h.prompt.classList.toggle("recover",t==="recoverCar"),e&&(this.h.ptext.textContent=J(t),this.h.pkey.textContent=t==="recoverCar"?"R":"E"),this.carBtn&&(this.carBtn.classList.toggle("is-hot",t==="enterCar"||t==="stealCar"),this.carBtn.style.opacity=e?"1":".35")}showQuickHint(){this.h.hint.classList.add("is-on"),clearTimeout(this.hintTimer),this.hintTimer=setTimeout(()=>this.hideQuickHint(),14e3)}hideQuickHint(){this.h.hint.classList.remove("is-on")}onAnyInput(){}update(t){if(!this.built)return;let e=this.g,i=this.hudCache,n=(s,o,a)=>{i[s]!==o&&(i[s]=o,a(o))};if(e.state==="playing"||e.state==="result"){let s=e.save.data;n("cash",s.cash,p=>this.h.cash.textContent=Li(p));let o=e.rank();n("rank",o,p=>this.h.rank.textContent=`${p+1} \xB7 ${J("rank"+p)}`);let a=e.jobs.current();if(a){let p=Math.ceil(a.time);n("timer",p,v=>{this.h.timer.textContent=Jh(v),this.h.timer.classList.toggle("low",v<=10)}),a.type==="fare"&&n("comfort",Math.round(a.comfort*100),v=>{this.h.comfortbar.style.width=v+"%",this.h.comfortbar.style.backgroundColor=v<35?"#ff4d6a":v<65?"#ffb547":"#3ad1c3"})}let c=e.heat;n("stars",c.stars,p=>{this.h.starIcons.forEach((v,m)=>v.classList.toggle("on",m<p)),this.h.stars.classList.toggle("on",p>0)});let l="",h=0,u=!1;c.stars>0&&(c.bust>.05?(l=J("busting"),h=c.bust,u=!0):c.seen||(l=J("evading"),h=wt(c.evade/c.evadeNeeded,0,1))),n("hlabel",l,p=>{this.h.hlabel.hidden=!p,this.h.htext.textContent=p}),n("hbust",u,p=>this.h.hbar.classList.toggle("bust",p)),n("hfrac",Math.round(h*50),p=>this.h.hfill.style.width=p*2+"%");let d=e.player.car,f=d?Math.round(d.healthFrac*100):-1;n("hp",f,p=>{this.h.carhp.style.visibility=p<0?"hidden":"visible",this.h.hpbar.style.width=Math.max(0,p)+"%",this.h.carhp.classList.toggle("low",p>=0&&p<30)}),n("speed",d?Math.round(d.speed*.36):0,p=>this.h.speed.textContent=String(p)),e.frameCount%2===0&&this.drawMinimap()}}drawMinimap(){let t=this.h.minimap,e=t.clientWidth||140,i=Math.min(2,window.devicePixelRatio||1);t.width!==Math.round(e*i)&&(t.width=Math.round(e*i),t.height=Math.round(e*i)),this.g.renderer.drawMinimap(this.mctx,e,this.g)}buildTouch(){this.touchUi=Ci(`<div class="touch-ui">
      <div class="stick-zone"><div class="stick"><div class="knob"></div></div></div>
      <div class="tbtns">
        <button type="button" class="tbtn small" data-t="horn" aria-label="${St(J("ctlHorn"))}">${he("horn")}</button>
        <button type="button" class="tbtn small radio" data-t="radio" aria-label="${St(J("ctlRadio"))}">${he("radio")}</button>
        <button type="button" class="tbtn car" data-t="enter" aria-label="${St(J("ctlEnter"))}">${he("car")}</button>
        <button type="button" class="tbtn" data-t="brake" aria-label="brake">${he("brake")}</button>
        <button type="button" class="tbtn big" data-t="drift" aria-label="${St(J("ctlHandbrake"))}">${he("drift")}</button>
      </div>
    </div>`),this.root.appendChild(this.touchUi),this.carBtn=this.touchUi.querySelector('[data-t="enter"]');let t=()=>this.g.input,e=this.touchUi.querySelector(".stick-zone"),i=e.querySelector(".stick"),n=i.querySelector(".knob"),s=null,o=0,a=0,c=()=>i.clientWidth/2,l=()=>{i.style.left="",i.style.top="",i.style.bottom=""};e.addEventListener("pointerdown",d=>{if(s!==null)return;s=d.pointerId,e.setPointerCapture(s);let f=this.root.getBoundingClientRect();o=d.clientX-f.left,a=d.clientY-f.top,i.style.left=o+"px",i.style.top=a+"px",i.style.bottom="auto",i.classList.add("is-active");let p=t().touch;p.active=!0,p.stickX=p.stickY=p.mag=0,n.style.transform="",d.preventDefault()});let h=d=>{if(d.pointerId!==s)return;let f=this.root.getBoundingClientRect(),p=d.clientX-f.left-o,v=d.clientY-f.top-a,m=c(),g=Math.hypot(p,v);g>m&&(p=p/g*m,v=v/g*m),n.style.transform=`translate(${p}px, ${v}px)`;let _=t().touch;_.stickX=p/m,_.stickY=v/m,_.mag=Math.min(1,g/m),t().lastDevice="touch"},u=d=>{if(d.pointerId!==s)return;s=null,n.style.transform="",i.classList.remove("is-active"),l();let f=t().touch;f.stickX=f.stickY=f.mag=0};e.addEventListener("pointermove",h),e.addEventListener("pointerup",u),e.addEventListener("pointercancel",u);for(let d of this.touchUi.querySelectorAll(".tbtn")){let f=d.dataset.t,p=m=>{m.preventDefault(),d.setPointerCapture&&d.setPointerCapture(m.pointerId),d.classList.add("is-down");let g=t().touch;g.active=!0,f==="brake"?g.brake=!0:f==="drift"?g.drift=!0:t().press(f),this.g.audio.unlock()},v=()=>{d.classList.remove("is-down");let m=t().touch;f==="brake"&&(m.brake=!1),f==="drift"&&(m.drift=!1)};d.addEventListener("pointerdown",p),d.addEventListener("pointerup",v),d.addEventListener("pointercancel",v),d.addEventListener("lostpointercapture",v)}}setTouch(t){this.detectedTouch=t;let e=this.g.save?this.g.save.data.settings.touch:"auto",i=e==="on"?!0:e==="off"?!1:t;this.isTouch=i,this.root.classList.toggle("touch",i),this.g.input&&(this.g.input.touch.active=i)}open(t){let e=this.dialogs[t];t==="settings"&&this.refreshSettings(),this.stack.includes(t)||this.stack.push(t),e.classList.add("is-open"),setTimeout(()=>{if(this.isTouch)return;let i=e.querySelector(".btn-primary, .btn, .switch");i&&i.focus({preventScroll:!0})},30)}close(t){this.dialogs[t].classList.remove("is-open"),this.stack=this.stack.filter(i=>i!==t)}closeAll(){for(let t of[...this.stack])t!=="result"&&this.close(t)}back(){let t=this.stack[this.stack.length-1];return!t||t==="result"?!1:(this.g.audio.back(),t==="pause"?this.closePause():t==="workshop"?this.closeWorkshop():this.close(t),!0)}onKey(t){t.code!=="Escape"&&t.code!=="KeyP"||this.stack.length&&(t.code==="Escape"&&this.back(),t.preventDefault())}buildPause(){let t=Ci(`<div class="screen modal" role="dialog" aria-modal="true"><div class="panel dialog" style="width:min(24em,100%)">
      <div class="dialog-head"><h2 class="dialog-title">${St(J("paused"))}</h2></div>
      <div class="stack">
        ${this.btn(J("resume"),"play","btn-primary btn-lg",'data-a="resume"')}
        ${this.btn(J("settings"),"gear","",'data-a="settings"')}
        ${this.btn(J("howToPlay"),"help","",'data-a="howto"')}
        ${this.btn(J("mainMenu"),"home","",'data-a="menu"')}
      </div>
    </div></div>`);return this.bind(t,'[data-a="resume"]',()=>this.closePause()),this.bind(t,'[data-a="settings"]',()=>this.open("settings")),this.bind(t,'[data-a="howto"]',()=>this.open("howto")),this.bind(t,'[data-a="menu"]',()=>this.confirm(J("quitConfirmTitle"),J("quitConfirmBody"),J("leave"),()=>{this.close("pause"),this.g.toMenu()})),t}openPause(){this.g.state!=="playing"||this.stack.includes("pause")||(this.g.openPause(),this.open("pause"))}closePause(){this.closeAll(),this.blurFocus(),this.g.closePause()}blurFocus(){let t=document.activeElement;t&&t!==document.body&&this.root.contains(t)&&t.blur&&t.blur()}buildSettings(){let t=Ci(`<div class="screen modal" role="dialog" aria-modal="true"><div class="panel dialog settings-dlg">
      <div class="dialog-head"><h2 class="dialog-title">${St(J("settings"))}</h2>
        <button type="button" class="btn icon-btn" data-a="close" aria-label="${St(J("back"))}">${he("close")}</button></div>
      <div class="setlist">
        <div class="setting"><div class="lab">${he("music")}<span>${St(J("music"))}</span></div><button type="button" class="switch" role="switch" data-s="music" aria-label="${St(J("music"))}"></button></div>
        <div class="setting"><div class="lab">${he("speaker")}<span>${St(J("sfx"))}</span></div><button type="button" class="switch" role="switch" data-s="sfx" aria-label="${St(J("sfx"))}"></button></div>
        <div class="setting"><div class="lab">${he("touch")}<span>${St(J("touchControls"))}</span></div>
          <div class="seg" data-s="touch">
            <button type="button" data-v="auto">${St(J("auto"))}</button><button type="button" data-v="on">${St(J("on"))}</button><button type="button" data-v="off">${St(J("off"))}</button>
          </div></div>
        <div class="setting"><div class="lab">${he("map")}<span>${St(J("minimap"))}</span></div>
          <div class="seg" data-s="map">
            <button type="button" data-v="rotate">${St(J("mapRotate"))}</button><button type="button" data-v="north">${St(J("mapNorth"))}</button>
          </div></div>
        <div class="setting"><div class="lab">${he("radio")}<span>${St(J("radio"))}</span></div>
          <div class="seg" data-s="radio">
            <button type="button" data-v="0">Quay 97.1</button><button type="button" data-v="1">Lowtide 88.4</button><button type="button" data-v="2">${St(J("off"))}</button>
          </div></div>
      </div>
      <div class="row">
        ${this.btn(J("controls"),"key","",'data-a="controls"')}
        ${this.btn(J("resetProgress"),"reset","btn-danger",'data-a="reset"')}
      </div>
      ${this.btn(J("back"),"back","btn-primary",'data-a="back"')}
    </div></div>`);this.bind(t,'[data-a="close"]',()=>this.close("settings"),"back"),this.bind(t,'[data-a="back"]',()=>this.close("settings"),"back"),this.bind(t,'[data-a="controls"]',()=>this.open("howto")),this.bind(t,'[data-a="reset"]',()=>this.confirm(J("resetConfirmTitle"),J("resetConfirmBody"),J("reset"),()=>{this.closeAll(),this.g.resetProgress()}));for(let e of["music","sfx"]){let i=t.querySelector(`[data-s="${e}"]`);i.addEventListener("click",()=>{let n=i.getAttribute("aria-checked")!=="true";this.g.audio.unlock(),this.g.setSetting(e,n),this.refreshSettings(),this.g.audio.click()})}for(let e of t.querySelectorAll('[data-s="map"] button'))e.addEventListener("click",()=>{this.g.setSetting("map",e.dataset.v),this.g.audio.click(),this.refreshSettings()});for(let e of t.querySelectorAll('[data-s="radio"] button'))e.addEventListener("click",()=>{this.g.audio.unlock(),this.g.setSetting("radio",Number(e.dataset.v)),this.g.audio.click(),this.refreshSettings()});for(let e of t.querySelectorAll('[data-s="touch"] button'))e.addEventListener("click",()=>{this.g.setSetting("touch",e.dataset.v),this.g.audio.click(),this.setTouch(!!this.detectedTouch),this.refreshSettings()});return t}refreshSettings(){let t=this.g.save.data.settings,e=this.dialogs.settings;e.querySelector('[data-s="music"]').setAttribute("aria-checked",String(!!t.music)),e.querySelector('[data-s="sfx"]').setAttribute("aria-checked",String(!!t.sfx));for(let i of e.querySelectorAll('[data-s="touch"] button'))i.setAttribute("aria-pressed",String(i.dataset.v===t.touch));for(let i of e.querySelectorAll('[data-s="map"] button'))i.setAttribute("aria-pressed",String(i.dataset.v===t.map));for(let i of e.querySelectorAll('[data-s="radio"] button'))i.setAttribute("aria-pressed",String(Number(i.dataset.v)===t.radio))}buildHowTo(){let t=(n,s,o)=>`<div class="step">${Un(n,"amber")}<div><h3>${St(s)}</h3><p>${St(o)}</p></div></div>`,e=n=>`<span class="kbd dark">${St(n)}</span>`,i=Ci(`<div class="screen modal howto" role="dialog" aria-modal="true"><div class="panel dialog wide">
      <div class="dialog-head"><h2 class="dialog-title">${St(J("howToPlay"))}</h2>
        <button type="button" class="btn icon-btn" data-a="close" aria-label="${St(J("back"))}">${he("close")}</button></div>
      <div class="steps">
        ${t("phone",J("howTo1Title"),J("howTo1"))}
        ${t("clock",J("howTo2Title"),J("howTo2"))}
        ${t("beacon",J("howTo3Title"),J("howTo3"))}
        ${t("drift",J("howTo4Title"),J("howTo4"))}
      </div>
      <div class="steps">
        <div class="stack">
          <h4>${St(J("keyboard"))}</h4>
          <div class="controls">
            <div class="keys">${e("W")}${e("A")}${e("S")}${e("D")}</div><span>${St(J("ctlDrive"))}</span>
            <div class="keys">${e("Space")}</div><span>${St(J("ctlHandbrake"))}</span>
            <div class="keys">${e("E")}</div><span>${St(J("ctlEnter"))}</span>
            <div class="keys">${e("H")}</div><span>${St(J("ctlHorn"))}</span>
            <div class="keys">${e("T")}</div><span>${St(J("ctlRadio"))}</span>
            <div class="keys">${e("R")}</div><span>${St(J("ctlRecover"))}</span>
            <div class="keys">${e("Esc")}</div><span>${St(J("ctlPause"))}</span>
          </div>
        </div>
        <div class="stack">
          <h4>${St(J("touch"))}</h4>
          <div class="controls">
            <div class="keys">${he("touch")}</div><span>${St(J("ctlStick"))}</span>
            <div class="keys">${he("drift")}${he("brake")}</div><span>${St(J("ctlPedals"))}</span>
            <div class="keys">${he("car")}</div><span>${St(J("ctlCarBtn"))}</span>
          </div>
        </div>
      </div>
      ${this.btn(J("gotIt"),"check","btn-primary",'data-a="ok"')}
    </div></div>`);return this.bind(i,'[data-a="close"]',()=>this.close("howto"),"back"),this.bind(i,'[data-a="ok"]',()=>this.close("howto")),i}buildWorkshop(){let t=Ci(`<div class="screen modal" role="dialog" aria-modal="true"><div class="panel dialog wide">
      <div class="dialog-head"><div><h2 class="dialog-title">${St(J("workshop"))}</h2><p class="dialog-sub">${St(J("workshopSub"))}</p></div>
        <div class="pill cash">${he("cash")}<span data-w="cash"></span></div></div>
      <div class="shop" data-w="list"></div>
      ${this.btn(J("back"),"back","",'data-a="back"')}
    </div></div>`);return this.bind(t,'[data-a="back"]',()=>this.closeWorkshop(),"back"),t}showWorkshop(t){this.workshopClose=t||null,this.renderWorkshop(),this.open("workshop")}closeWorkshop(){this.close("workshop");let t=this.workshopClose;this.workshopClose=null,t&&t()}renderWorkshop(t){let e=this.dialogs.workshop,i=this.g.save.data;e.querySelector('[data-w="cash"]').textContent=Li(i.cash);let n={engine:["engine","upEngine","upEngineDesc"],grip:["tire","upGrip","upGripDesc"],armor:["shield","upArmor","upArmorDesc"],cool:["snow","upCool","upCoolDesc"]},s=e.querySelector('[data-w="list"]');s.innerHTML=Object.keys(Zn).map(o=>{let a=Zn[o],c=i.upgrades[o],l=c>=a.max,h=l?0:Vl(o,c),u=i.cash>=h,[d,f,p]=n[o],v=Array.from({length:a.max},(g,_)=>`<i class="${_<c?"on":""}"></i>`).join(""),m=l?J("maxed"):`${J("buy")} \xB7 ${Li(h)}`;return`<div class="up ${t===o?"just":""}">
          <div class="up-head">${Un(d)}<div><h3>${St(J(f))}</h3><p>${St(J(p))}</p></div></div>
          <div class="pips">${v}</div>
          <button type="button" class="btn ${l?"":u?"btn-buy":""}" data-u="${o}" ${l||!u?'aria-disabled="true"':""}>${he(l?"check":"wrench")}<span>${St(m)}</span></button>
        </div>`}).join("");for(let o of s.querySelectorAll("[data-u]"))o.addEventListener("click",()=>{let a=o.dataset.u;if(o.getAttribute("aria-disabled")==="true"){this.g.audio.denied(),o.animate([{transform:"translateX(-3px)"},{transform:"translateX(3px)"},{transform:"none"}],{duration:180});return}if(this.g.buyUpgrade(a)){this.renderWorkshop(a);let c=s.querySelector(`[data-u="${a}"]`);c&&!this.isTouch&&c.focus({preventScroll:!0})}})}confirm(t,e,i,n){let o=this.dialogs.confirm.querySelector(".dialog");o.style.width="min(26em,100%)",o.innerHTML=`<h2 class="dialog-title">${St(t)}</h2><p class="dialog-sub">${St(e)}</p>
      <div class="row">${this.btn(J("cancel"),"back","",'data-a="no"')}${this.btn(i,"check","btn-danger",'data-a="yes"')}</div>`,this.bind(o,'[data-a="no"]',()=>this.close("confirm"),"back"),this.bind(o,'[data-a="yes"]',()=>{this.close("confirm"),n()}),this.open("confirm")}showResult(t){if(!t)return;let e=this.dialogs.result,i=e.querySelector(".dialog");i.style.width="min(28em,100%)",this.hideQuickHint(),this.toast(null);let n=this.g.isRewardedAvailable();if(t.kind==="complete"){let s=t.pay,o=[[J("pay"),s.pay],[J("timeBonus"),s.timeBonus]];t.job.type==="fare"&&o.push([J("tip"),s.tip]),s.style>0&&o.push([J("styleBonus"),s.style]),i.innerHTML=`<div class="result-head">${Un("check","solid lg")}
          <h2 class="dialog-title">${St(J("jobComplete"))}</h2><p class="dialog-sub">${St(t.job.title)}</p></div>
        <div class="lines">
          ${o.map(([a,c])=>`<div class="line"><span>${St(a)}</span><b data-v="${c}">$0</b></div>`).join("")}
          <div class="line total"><span>${St(J("total"))}</span><b data-v="${s.total}">$0</b></div>
        </div>
        ${t.rankUp?`<div class="rankup">${he("rank")}<span>${St(J("rankUp"))} ${St(J("rank"+t.rank))}</span></div>`:""}
        <div class="row">${this.btn(J("workshop"),"wrench","",'data-a="shop"')}${this.btn(J("freeRoam"),"roam","",'data-a="roam"')}</div>
        ${this.btn(J("nextJob"),"next","btn-primary pulse btn-block",'data-a="next"')}`,this.countUp(i),this.bind(i,'[data-a="next"]',()=>{this.hideResult(),this.g.continueFromResult("next")}),this.bind(i,'[data-a="shop"]',()=>{this.hideResult(),this.g.continueFromResult("workshop")}),this.bind(i,'[data-a="roam"]',()=>{this.hideResult(),this.g.continueFromResult("roam")})}else{let s={busted:[J("busted"),J("bustedBody",{cost:Li(t.bail)}),"shield"],timeup:[J("timeUp"),J("timeUpBody"),"clock"],fareleft:[J("fareLeft"),J("fareLeftBody"),"person"]},[o,a,c]=s[t.kind],l="";n&&t.kind==="busted"&&t.bail>0&&(l=this.btn(J("watchAdLawyer"),"video","btn-reward btn-block",'data-a="reward" data-r="lawyer"')),n&&t.kind==="timeup"&&t.canExtend&&(l=this.btn(J("watchAdTime"),"video","btn-reward btn-block",'data-a="reward" data-r="extend"')),i.innerHTML=`<div class="result-head">${Un(c,"coral lg")}
          <h2 class="dialog-title">${St(o)}</h2><p class="dialog-sub">${St(a)}</p></div>
        ${l}
        <div class="row">${this.btn(J("mainMenu"),"home","",'data-a="menu"')}${this.btn(t.kind==="busted"&&t.bail>0?J("payBail",{cost:Li(t.bail)}):J("retry"),"next",l?"":"btn-primary pulse",'data-a="next"')}</div>`,this.bind(i,'[data-a="next"]',()=>{this.hideResult(),this.g.continueFromResult("next")}),this.bind(i,'[data-a="menu"]',()=>{t.kind==="busted"&&(this.g.save.data.cash-=t.bail||0,this.g.respawnAfterBust()),this.g.lastResult=null,this.hideResult(),this.g.toMenu()});let h=i.querySelector('[data-a="reward"]');h&&this.bind(i,'[data-a="reward"]',()=>this.g.rewardedFor(h.dataset.r,h))}this.stack.includes("result")||this.stack.push("result"),e.classList.add("is-open"),setTimeout(()=>{if(this.isTouch)return;let s=i.querySelector(".btn-primary, .btn-reward");s&&s.focus({preventScroll:!0})},60)}countUp(t){Array.from(t.querySelectorAll(".line")).forEach((i,n)=>{setTimeout(()=>{i.classList.add("is-on");let s=i.querySelector("b"),o=+s.dataset.v,a=performance.now(),c=420,l=h=>{let u=Math.min(1,(h-a)/c);s.textContent=Li(o*(1-Math.pow(1-u,3))),u<1&&requestAnimationFrame(l)};requestAnimationFrame(l),this.g.audio.tick(!1),i.classList.contains("total")&&this.g.audio.cash(2)},260+n*220)})}hideResult(){this.dialogs.result.classList.remove("is-open"),this.stack=this.stack.filter(t=>t!=="result")}refreshAdButtons(){this.stack.includes("result")&&this.g.lastResult&&this.showResult(this.g.lastResult)}setButtonLoading(t,e){t.classList.toggle("is-loading",e);let i=t.querySelector("span");e?(t.dataset.label=i.textContent,i.textContent=J("adLoading"),t.querySelector(".ico").outerHTML=he("reset")):t.dataset.label&&(i.textContent=t.dataset.label,t.querySelector(".ico").outerHTML=he("video"))}resize(){let t=this.container.getBoundingClientRect(),e=Math.max(1,Math.round(t.width)),i=Math.max(1,Math.round(t.height)),n=wt(Math.min(e/860,i/500)*16,12,18);if(this.root.style.fontSize=n.toFixed(2)+"px",this.g.renderer){let s=Math.min(2,window.devicePixelRatio||1);this.g.renderer.resize(e,i,s)}}get lang(){return ru()}};var Wl=1/60,Df=5,Nf={preroll:r=>r(),interstitial:r=>r(),rewarded:(r,t)=>t&&t("unavailable"),isRewardedAvailable:()=>!1},Nh=class{constructor(t){this.g=t,this.ped=new bn(0,0,y.amber,ys[1]),this.ped.isPlayer=!0,this.car=null,this.ownCar=null,this.down=0,this.ejectTimer=0}pos(){return this.car||this.ped}vel(){let t=this.car||this.ped;return{x:t.vx,y:t.vy}}speed(){return this.car?this.car.speed:this.ped.speed}heading(){return this.car?this.car.angle:this.ped.angle}},Uh=class{constructor(t){this.g=t,this.reset()}reset(){this.value=0,this.stars=0,this.evade=0,this.seen=!1,this.bust=0,this.minLock=0,this.known=null,this.ping=0,this.hide=0}report(){let t=this.g.player.pos();this.known={x:t.x,y:t.y}}clear(){let t=this.stars>0;this.value=0,this.stars=0,this.evade=0,this.bust=0,this.seen=!1,this.known=null,this.hide=0,t&&this.g.ui.bumpHeat()}get evadeNeeded(){return 6.5-this.g.save.data.upgrades.cool*1.1}add(t,e){let i=this.stars;this.value=wt(this.value+t,0,5),e&&(this.value=Math.max(this.value,2)),this.stars=Math.floor(this.value+1e-6),this.stars>0&&this.report(),this.stars>i&&(this.evade=0,this.g.audio.heatUp(),this.g.ui.toast(J("heatUp"),"danger",1.4),this.g.ui.bumpHeat())}update(t){let e=this.g;if(this.stars===0)return this.value=Math.max(0,this.value-t*.04),this.bust=Math.max(0,this.bust-t),this.seen=!1,null;let i=e.player.pos(),n=!1,s=1/0;for(let c of e.traffic.cars){if(!c.isPolice||c.wrecked||c.ai.leaving)continue;let l=Math.hypot(c.x-i.x,c.y-i.y);s=Math.min(s,l),!n&&l<560&&e.world.lineOfSight(c.x,c.y,i.x,i.y)&&(n=!0)}this.seen=n,n&&this.report(),this.ping-=t,!n&&this.stars>=4&&this.ping<=0&&(this.ping=6-this.stars*.6,this.report()),n?this.evade=Math.max(0,this.evade-t*3):(this.evade+=t,this.evade>=this.evadeNeeded&&(this.value=this.stars-1,this.stars=Math.max(0,this.stars-1),this.evade=this.stars>0?this.evadeNeeded*.45:0,this.stars===0&&(this.value=0,this.known=null,e.audio.heatLost(),e.ui.toast(J("heatLost"),"good"),e.emit("happyMoment",{reason:"heat_lost"})),e.ui.bumpHeat()));let o=!e.player.car,a=e.player.speed()<(o?90:55);return s<(o?70:80)&&a?this.bust+=t/(o?1.3:2.2):this.bust=Math.max(0,this.bust-t*.9),this.bust>=1?(this.bust=1,"busted"):null}},ql=class{constructor(t,e={}){this.container=t,this.options=e,this.handlers={},this.state="boot",this.pauseReasons=new Set,this.time=0,this.simTime=0,this.acc=0,this.ads={...Nf},this.gameplayActive=!1,this.sessionStarted=!1,this.route=null,this.target=null,this.markers=[],this.raf=0,this.last=0,this.saveTimer=0,this.lastResult=null,this.interact=null,this.drift={t:0,off:0},this.frameCount=0,this.destroyed=!1}on(t,e){(this.handlers[t]||(this.handlers[t]=[])).push(e)}emit(t,e){let i=this.handlers[t];if(i)for(let n of i)try{n(e)}catch{}}setAdProvider(t){this.ads={...Nf,...t},this.ui&&this.ui.refreshAdButtons()}async load(){this.emit("loadStart"),this.ui=new Hl(this,this.container);let t=e=>{this.ui.setLoading(e),this.emit("loadProgress",e)};t(2),await this.ui.loadFonts(),t(30),this.save=new Gl(this.options.storage),await this.save.load(),su(this.options.language||navigator.language||"en"),this.ui.applyLanguage(),t(45),await Dh(),this.world=new yo,t(65),await Dh(),this.renderer=this.makeRenderer(),this.fx=new Ol,this.audio=new Fl,this.audio.musicOn=this.save.data.settings.music,this.audio.sfxOn=this.save.data.settings.sfx,this.audio.station=this.save.data.settings.radio,this.options.muted&&(this.audio.externalMute=!0),this.input=new Nl(this.container),this.input.onAnyInput=()=>this.ui.onAnyInput(),this.traffic=new vo(this),this.jobs=new Bl(this),this.heat=new Uh(this),this.player=new Nh(this),this.camera={x:0,y:0,zoom:1,view:{x0:0,y0:0,x1:1,y1:1},attract:0,shakeX:0,shakeY:0},t(80),await Dh();for(let e of Object.keys(_s))for(let i of e==="police"?[y.mist]:go){let n=_s[e];bs(e,n.len,n.wid,i,{}),bs(e,n.len,n.wid,i,{wrecked:!0})}bs("coupe",_s.coupe.len,_s.coupe.wid,y.amber,{player:!0}),t(95),this.spawnAtGarage(),this.camera.x=this.world.garage.x,this.camera.y=this.world.garage.y,this.traffic.prime(),this.ui.resize(),this.bindLifecycle(),t(100),await new Promise(e=>setTimeout(e,250)),this.state="menu",this.ui.showMenu(),this.last=performance.now(),this.raf=requestAnimationFrame(e=>this.frame(e)),this.emit("loadComplete")}bindLifecycle(){let t=()=>{document.hidden?(this.pause("hidden"),this.state==="playing"&&!this.pauseReasons.has("user")&&this.ui.openPause(),this.save.flush()):(this.resume("hidden"),this.last=performance.now())};document.addEventListener("visibilitychange",t),window.addEventListener("pagehide",()=>this.save.flush());let e=()=>this.audio.unlock();this.container.addEventListener("pointerdown",e,{passive:!0}),window.addEventListener("keydown",e),this._unbind=()=>{document.removeEventListener("visibilitychange",t),this.container.removeEventListener("pointerdown",e),window.removeEventListener("keydown",e)}}pause(t){this.pauseReasons.add(t),this.syncPause()}resume(t){this.pauseReasons.delete(t),this.syncPause()}syncPause(){let t=this.pauseReasons.has("ad")||this.pauseReasons.has("platform")||this.pauseReasons.has("hidden");this.audio&&(this.audio.setSuspended(t),this.pauseReasons.size&&this.audio.silenceLoops()),this.input&&this.pauseReasons.size&&this.input.clear(),this.updateGameplayFlag()}updateGameplayFlag(){let t=this.state==="playing"&&this.pauseReasons.size===0;if(t===this.gameplayActive)return;this.gameplayActive=t;let e={state:this.state,reasons:[...this.pauseReasons],midLevel:this.state==="playing"};t?this.sessionStarted?this.emit("gameplayResume",e):(this.sessionStarted=!0,this.emit("gameplayStart",e)):this.emit("gameplayPause",e)}setState(t){this.state=t,this.updateGameplayFlag()}setExternalMute(t){this.audio?this.audio.setExternalMute(t):this.options.muted=t}rank(){return If(this.save.data.jobs)}rankProgress(){let t=this.save.data.jobs,e=this.rank();return e>=Kn.length-1?1:(t-Kn[e])/(Kn[e+1]-Kn[e])}focusPoint(){return this.state==="menu"||this.state==="boot"?this.camera:this.player.pos()}applyMods(t){let e=this.save.data.upgrades;t.mods={power:1+.07*e.engine,grip:1+.07*e.grip,armor:1+.18*e.armor}}spawnAtGarage(){let t=this.world.garage,e=this.player;if(e.ownCar){let n=this.traffic.cars.indexOf(e.ownCar);n>=0&&this.traffic.cars.splice(n,1)}this.traffic.cars=this.traffic.cars.filter(n=>Ge(n.x,n.y,t.carX,t.carY)>90);let i=new Wi("coupe",t.carX,t.carY,t.carAngle,y.amber);i.driver="player",i.keep=!0,i.ai=null,this.applyMods(i),this.traffic.cars.push(i),e.ownCar=i,e.car=i,e.down=0,e.ejectTimer=0,e.ped.x=i.x,e.ped.y=i.y}give(t,e,i,n){if(t<=0)return;let s=this.save.data;s.cash+=t,s.totalEarned+=t;let o=this.jobs.current();o&&!o.done&&(o.style+=t),this.fx.floater(e,i-26,`${n} +${Li(t)}`,y.amber,17),this.audio.cash(),this.ui.bumpCash(),this.dirty=!0}play(){this.state==="menu"&&(this.audio.unlock(),this.ui.hideMenu(),this.ads.preroll(()=>this.beginSession()))}beginSession(){this.heat.reset(),this.fx.reset(),this.ui.showHud(!0),this.startJob(),this.save.data.seenHowTo||(this.ui.showQuickHint(),this.save.data.seenHowTo=!0,this.save.save())}enterFreeRoam(){this.jobs.clear(),this.freeRoam=!0,this.setState("playing"),this.audio.intensity=.5,this.offers=this.jobs.makeOffers(3),this.refreshRoute(!0),this.ui.onFreeRoam(),this.ui.junoMessage(J("junoRoam"))}updateFreeRoam(t){let e=this.player.pos();for(let i of this.offers)if(Ge(e.x,e.y,i.x,i.y)<46&&this.player.speed()<260){this.freeRoam=!1,this.offers=[],this.startJob({type:i.type,at:i});return}this.routeTimer=(this.routeTimer||0)-t,this.routeTimer<=0&&this.refreshRoute(!1),this.updateInteract()}bustInFreeRoam(){let t=this.save.data,e=Math.min(t.cash,Math.round((150+t.cash*.12)/10)*10);t.cash-=e,this.save.save(),this.audio.bustedHit(),this.fx.doFlash(y.coral,.35),this.respawnAfterBust(),this.ui.toast(J("bustedRoam",{cost:Li(e)}),"danger",2.6),this.offers=this.jobs.makeOffers(3),this.refreshRoute(!0)}startJob(t){this._jobStartAt=this.simTime,this.freeRoam=!1,this.offers=[];let e=this.jobs.create(t);this.setState("playing"),this.audio.intensity=.5,this.refreshRoute(!0),this.ui.junoMessage(e.message),this.ui.onJobStart(e),this.emit("levelStart",{level:this.save.data.jobs+1,type:e.type})}toMenu(){this.jobs.clear(),this.freeRoam=!1,this.offers=[],this.heat.reset();for(let t of this.traffic.cars)t.isPolice&&(t.ai.leaving=!0);this.route=null,this.target=null,this.markers=[],this.pauseReasons.delete("user"),this.setState("menu"),this.syncPause(),this.audio.intensity=0,this.ui.showHud(!1),this.ui.showMenu(),this.save.flush()}openPause(){this.state==="playing"&&this.pause("user")}closePause(){this.resume("user")}completeJob(){let t=this.jobs.current(),e=this.jobs.payout(),i=this.save.data,n=this.rank();i.cash+=e.pay+e.timeBonus+e.tip,i.totalEarned+=e.pay+e.timeBonus+e.tip,i.jobs+=1,i.storyStep<4&&(i.storyStep+=1);let s=e.total>i.best;s&&(i.best=e.total);let o=this.rank()>n;this.save.save(),this.audio.success(),o&&this.audio.rankUp();let a=this.player.pos();this.fx.confetti(a.x,a.y,50),this.fx.shake(.25),this.lastResult={kind:"complete",job:t,pay:e,rankUp:o,newBest:s,rank:this.rank()},this.emit("levelComplete",{level:i.jobs,type:t.type,payout:e.total,rankUp:o}),this.endJobCommon(),this.ui.showResult(this.lastResult),(o||s)&&this.emit("happyMoment",{reason:o?"rank_up":"best_payout"})}failJob(t){let e=this.jobs.current(),i=this.save.data,n=0;t==="busted"?(n=Math.min(i.cash,Math.round((150+i.cash*.12)/10)*10),this.audio.bustedHit(),this.fx.doFlash(y.coral,.35)):this.audio.fail(),this.lastResult={kind:t,job:e,bail:n,canExtend:t==="timeup"&&!e.extendUsed},this.emit("gameOver",{reason:t,level:i.jobs+1,type:e.type}),this.endJobCommon(),this.ui.showResult(this.lastResult)}endJobCommon(){this.setState("result"),this.audio.intensity=.2,this.audio.silenceLoops(),this.markers=[],this.route=null,this.target=null,this.input.clear()}continueFromResult(t){let e=this.lastResult;if(!e)return;let i=()=>{if(e.kind==="busted"&&(this.save.data.cash-=e.bail||0,this.respawnAfterBust()),this.jobs.clear(),this.save.save(),this.lastResult=null,t==="workshop"){this.ui.showWorkshop(()=>this.startJob());return}if(t==="roam"){this.enterFreeRoam();return}this.startJob()};this.save.data.jobs>2||e.kind!=="complete"?this.adBreak(e.kind==="complete"?"levelComplete":"gameOver",i):i()}respawnAfterBust(){this.heat.reset(),this.traffic.cars=this.traffic.cars.filter(e=>!e.isPolice),this.spawnAtGarage();let t=this.world.garage;this.camera.x=t.carX,this.camera.y=t.carY,this.fx.reset()}rewardedFor(t,e){let i=this.lastResult;i&&this.requestRewardedAd(()=>{if(t==="lawyer")i.bail=0,this.ui.toast(J("watchAdLawyer"),"good"),this.continueAfterReward();else if(t==="extend"){let n=this.jobs.current();n.extendUsed=!0,n.time=30,n.lowTimeWarned=!1,this.lastResult=null,this.ui.hideResult(),this.setState("playing"),this.audio.intensity=.5,this.refreshRoute(!0)}},()=>{this.ui.toast(J("adUnavailable"),"warn"),e&&this.ui.setButtonLoading(e,!1)},e)}continueAfterReward(){let t=this.lastResult;this.ui.hideResult(),t.kind==="busted"&&this.respawnAfterBust(),this.jobs.clear(),this.lastResult=null,this.save.save(),this.startJob()}adBreak(t,e){let i=!1,n=()=>{i||(i=!0,clearTimeout(s),this.resume("ad"),e())},s=setTimeout(n,45e3);this.pause("ad");try{this.ads.interstitial(n,t)}catch{n()}}isRewardedAvailable(){try{return!!this.ads.isRewardedAvailable()}catch{return!1}}requestRewardedAd(t,e,i){if(!this.isRewardedAvailable()){e&&e("unavailable");return}let n=!1;i&&this.ui.setButtonLoading(i,!0);let s=(a,c)=>{n||(n=!0,clearTimeout(o),this.resume("ad"),i&&this.ui.setButtonLoading(i,!1),a?t&&t():e&&e(c))},o=setTimeout(()=>s(!1,"timeout"),6e4);this.pause("ad");try{this.ads.rewarded(()=>s(!0),a=>s(!1,a))}catch(a){s(!1,a)}}buyUpgrade(t){let e=this.save.data,i=e.upgrades[t];if(i>=Zn[t].max)return!1;let n=Vl(t,i);return e.cash<n?(this.audio.denied(),!1):(e.cash-=n,e.upgrades[t]=i+1,this.save.save(),this.player.car&&this.applyMods(this.player.car),this.audio.cash(2),!0)}setSetting(t,e){let i=this.save.data.settings;i[t]=e,t==="music"&&this.audio.setMusic(e),t==="sfx"&&this.audio.setSfx(e),t==="radio"&&this.audio.setStation(e),this.save.save()}resetProgress(){this.save.reset(),this.audio.setMusic(this.save.data.settings.music),this.audio.setSfx(this.save.data.settings.sfx),this.ui.showMenu()}makeRenderer(){if((this.options.renderer||(typeof location!="undefined"&&/[?&]renderer=2d/.test(location.search)?"2d":"3d"))!=="2d")try{let i=typeof matchMedia=="function"&&matchMedia("(pointer: coarse)").matches||(navigator.hardwareConcurrency||8)<=4;return new Dl(this.ui.canvas,this.world,{lowPower:i})}catch(e){let i=this.ui.canvas.cloneNode(!1);this.ui.canvas.replaceWith(i),this.ui.canvas=i,this.rendererError=String(e&&e.message||e)}return new Ms(this.ui.canvas,this.world)}frame(t){if(this.destroyed)return;this.raf=requestAnimationFrame(l=>this.frame(l));let e=(t-this.last)/1e3;this.last=t,e>0||(e=0),e=Math.min(e,.1);let i=this.pauseReasons.has("hidden")||this.pauseReasons.has("ad")||this.pauseReasons.has("platform");i||(this.time+=e);let n=(this.state==="playing"||this.state==="menu")&&this.pauseReasons.size===0;if(n){this.acc+=e;let l=0;for(;this.acc>=Wl&&l<Df;)this.savePrev(),this.step(Wl),this.acc-=Wl,l++;l===Df&&(this.acc=0)}else i||(this.fx.flash.a*=Math.exp(-6*e),this.fx.trauma=Math.max(0,this.fx.trauma-e*1.6));let s=n?this.acc/Wl:1;this.updateCamera(e,s),this.renderer.draw(this,s),this.frameCount++,this.ui.update(e);let a=this.player.car;this.audio.listener.x=this.camera.x,this.audio.listener.y=this.camera.y;let c=this.gameplayActive;this.audio.update(e,{inCar:c&&!!a&&!a.wrecked,throttle:a?Math.abs(a.throttle):0,speedFrac:a?wt(a.speed/a.spec.maxSpeed,0,1):0,slip:a&&c&&a.slip>0?a.slip:0,sirenDist:c||this.state==="menu"?this.traffic.nearestSirenDist(this.camera.x,this.camera.y):1/0}),c&&(this.audio.intensity=this.heat.stars>0?1:.5,this.saveTimer+=e,this.saveTimer>30&&this.dirty&&(this.saveTimer=0,this.dirty=!1,this.save.save())),this.input.endFrame()}savePrev(){for(let t of this.traffic.cars)t.savePrev();for(let t of this.traffic.peds)t.savePrev();this.player.ped.savePrev()}step(t){this.simTime+=t;let e=this.state==="playing";if(e&&this.controlPlayer(t),this.traffic.update(t),this.physics(t),this.fx.update(t),!e||this.state!=="playing")return;if(this.heat.update(t)==="busted"){this.freeRoam?this.bustInFreeRoam():this.failJob("busted");return}if(this.styleChecks(t),this.garageService(t),this.state!=="playing")return;if(this.freeRoam){this.updateFreeRoam(t);return}let n=this.jobs.update(t);n==="complete"?this.completeJob():n==="timeup"&&this.failJob("timeup"),this.state==="playing"&&(this.routeTimer=(this.routeTimer||0)-t,this.routeTimer<=0&&this.refreshRoute(!1),this.updateInteract())}controlPlayer(t){let e=this.player,i=this.input.read();if(this.input.consume("pause")){this.ui.openPause();return}this.input.consume("horn")&&e.car&&(this.audio.playerHorn(),this.traffic.alarm(e.car.x,e.car.y,160));let n=this.input.consume("enter");this.input.consume("radio")&&this.cycleRadio();let s=this.input.consume("recover");if(e.car){let o=e.car;if(!o.wrecked&&Math.abs(o.throttle)>.3&&o.speed<14?e.stuck=(e.stuck||0)+t:e.stuck=Math.max(0,(e.stuck||0)-t*2),s&&!o.wrecked&&o.speed<60){this.recoverCar(o);return}if(o.wrecked){o.throttle=0,o.steer=0,e.ejectTimer+=t,e.ejectTimer>.7&&this.exitCar(!0);return}if(n&&o.speed<120){this.exitCar(!1);return}if(i.absolute){let a=sn(i.absolute.angle-o.angle),c=o.fwdSpeed<-5;o.steer=wt((c?-a:a)*2.2,-1,1),o.throttle=i.throttle<0?-1:wt(i.absolute.mag*1.15,0,1)*(Math.abs(a)>2.4&&o.speed>120?.3:1)}else o.steer=i.steer,o.throttle=i.throttle;o.handbrake=i.handbrake}else{let o=e.ped;e.down>0?(e.down-=t,o.move(0,0,t,4)):(o.move(i.mx*140,i.my*140,t,14),n&&this.tryEnterCar())}}recoverCar(t){let e=this.traffic,i=this.world.nearestNode(t.x,t.y),n=null,s=1/0,o=[i,...i.links.map(a=>this.world.nodes[a])];for(let a of o)for(let c of a.links){let l=e.laneAt(a.id,c,0);for(let h=60;h<l.len-60;h+=30){let u=e.laneAt(a.id,c,h),d=Ge(u.x,u.y,t.x,t.y);d>=s||this.world.isFree(u.x,u.y,16)&&(e.cars.some(f=>f!==t&&Ge(f.x,f.y,u.x,u.y)<56)||(s=d,n={x:u.x,y:u.y,angle:Math.atan2(u.dy,u.dx)}))}}return n?(t.x=t.px=n.x,t.y=t.py=n.y,t.angle=t.pangle=n.angle,t.vx=t.vy=t.angVel=0,this.player.stuck=0,this.fx.ring(n.x,n.y,y.amber,50),this.audio.pickup(),this.camera.x=n.x,this.camera.y=n.y,!0):!1}cycleRadio(){let t=this.audio.nextStation();this.save.data.settings.radio=this.audio.station,this.save.save(),this.ui.toast(t?`${J("radio")}: ${t}`:`${J("radio")}: ${J("off")}`,"",1.4)}nearestEnterable(){let t=this.player.ped,e=null,i=1/0;for(let n of this.traffic.cars){if(n.isPolice||n.wrecked)continue;let s=Ge(n.x,n.y,t.x,t.y);s<n.len/2+22&&s<i&&n.speed<140&&(i=s,e=n)}return e}tryEnterCar(){let t=this.nearestEnterable();if(!t)return;let e=this.player;if(t.driver==="ai"){let i={x:-Math.sin(t.angle),y:Math.cos(t.angle)},n=this.traffic.addPed(t.x-i.x*24,t.y-i.y*24,0,0);n.state="flee",n.timer=2.5,n.fleeX=t.x,n.fleeY=t.y,this.heat.add(this.traffic.policeWitness(t.x,t.y)?1.2:.4)}t.parkedSpot&&(t.parkedSpot.car=null,t.parkedSpot=null),t.driver="player",t.ai=null,t.keep=!0,this.applyMods(t),e.car=t,this.audio.door(),this.ui.toast(null)}exitCar(t){let e=this.player,i=e.car;if(!i)return;let n={x:-Math.sin(i.angle),y:Math.cos(i.angle)},s=e.ped,o=[[i.x-n.x*(i.wid/2+12),i.y-n.y*(i.wid/2+12)],[i.x+n.x*(i.wid/2+12),i.y+n.y*(i.wid/2+12)],[i.x-Math.cos(i.angle)*(i.len/2+12),i.y-Math.sin(i.angle)*(i.len/2+12)],[i.x+Math.cos(i.angle)*(i.len/2+12),i.y+Math.sin(i.angle)*(i.len/2+12)]],a=o.find(([c,l])=>this.world.isFree(c,l,8));if(a||(a=o[0]),s.x=s.px=a[0],s.y=s.py=a[1],s.vx=i.vx*.3,s.vy=i.vy*.3,s.angle=i.angle,i.driver=null,i.throttle=0,i.steer=0,i.keep=i===e.ownCar,e.car=null,e.ejectTimer=0,this.audio.door(),t){this.ui.toast(J("carWrecked"),"danger",2.4);let c=this.jobs.current();c&&c.type==="fare"&&c.carried&&!c.done&&this.jobs.onImpact(1)==="fareleft"&&this.failJob("fareleft")}}updateInteract(){let t=this.player,e=null;if(t.car)!t.car.wrecked&&(t.stuck||0)>2.2?e="recoverCar":t.car.speed<25&&!t.car.wrecked&&this.simTime-(this._jobStartAt||0)>6&&(e="exitCar");else{let i=this.nearestEnterable();i&&(e=i.driver==="ai"?"stealCar":"enterCar")}e!==this.interact&&(this.interact=e,this.ui.setInteract(e))}physics(t){let e=this.traffic.cars,i=this.player,n=this.state==="playing";for(let a of e){if(a.step(t),a.wrecked)a.wreckTime+=t,a.wreckTime<6&&this.traffic.inView(a.x,a.y)&&Math.random()<.3&&this.fx.smoke(a.x,a.y,0,-10,Q(y.slate,.6),8);else if(a.healthFrac<.4&&Math.random()<(.4-a.healthFrac)*.9&&this.traffic.inView(a.x,a.y)){let l=a.x+Math.cos(a.angle)*a.len*.3,h=a.y+Math.sin(a.angle)*a.len*.3;this.fx.smoke(l,h,a.vx*.2,a.vy*.2,Q(a.healthFrac<.2?y.ink:y.mist,.45),5)}let c=Kh(a,this.world);c>110&&this.onCarImpact(a,null,c,a._hitNx,a._hitNy),Number.isFinite(a.x)&&Number.isFinite(a.y)||(a.x=a.px,a.y=a.py,a.vx=a.vy=0)}for(let a=0;a<e.length;a++)for(let c=a+1;c<e.length;c++){let l=e[a],h=e[c],u=Qh(l,h);u>90&&this.onCarImpact(l,h,u)}let s=this.traffic.peds,o=i.car?s:s.concat([i.ped]);for(let a of o)if(a.state!=="board")for(let c of e){let l=tu(a,c);if(!(l<0)){if(a.isPlayer){l>150&&i.down<=0&&(i.down=1.1,a.vx=c.vx*.5,a.vy=c.vy*.5,this.fx.shake(.4),this.audio.thud(a.x,a.y));continue}if(l>100&&a.state!=="down"&&(a.state="down",a.timer=2.2,a.vx=c.vx*.7,a.vy=c.vy*.7,a.angle=Math.atan2(c.vy,c.vx),this.audio.thud(a.x,a.y),c===i.car&&n&&(a._hitByPlayer||this.heat.add(this.traffic.policeWitness(a.x,a.y)?1.05:.5),a._hitByPlayer=!0,this.fx.shake(.15),this.jobs.onImpact(.15)==="fareleft"))){this.failJob("fareleft");return}}}if(i.car)i.ped.x=i.car.x,i.ped.y=i.car.y;else{let a=this.world.resolveCircle(i.ped,i.ped.r)}}onCarImpact(t,e,i,n,s){let o=this.player,a=this.state==="playing",c=!!o.car&&(t===o.car||e===o.car),l=Math.max(0,(i-90)*.1),h=t.damage(l*(e?e.mass/t.mass:1)),u=e?e.damage(l*(t.mass/e.mass)):!1,d=e?(t.x+e.x)/2:t.x,f=e?(t.y+e.y)/2:t.y;if(this.traffic.inView(d,f,100)&&(i>160&&this.fx.sparks(d,f,n||(e?t.x-e.x:0),s||(e?t.y-e.y:0),Math.min(14,Math.round(i/40))),i>300&&this.fx.debris(d,f,t.color,5),this.audio.crash(i/600,d,f),i>200&&this.traffic.alarm(d,f,180)),!!a&&c){this.fx.shake(Math.min(.55,i/900)),i>380&&this.fx.doFlash(y.coral,.12),this.drift.t=0;let p=t===o.car?e:t;p&&p.isPolice&&o.car.speed>140&&o.car.speed>=p.speed*.8&&(p._ramCool||0)<this.simTime&&(p._ramCool=this.simTime+1,this.heat.add(.55)),p&&p.isPolice&&(t===o.car?u:h)&&(this.heat.add(1),this.traffic.requestBackup()),this.jobs.onImpact(i/2200)==="fareleft"&&this.failJob("fareleft")}}styleChecks(t){let i=this.player.car,n=this.drift;if(!i||i.wrecked){n.t=0;return}let s=i.speed>170&&i.slip>105;if(i.slip>95||i.braking&&i.speed>220){let o=Math.cos(i.angle),a=Math.sin(i.angle),c=i.x-o*i.len*.32,l=i.y-a*i.len*.32,h=-a*i.wid*.38,u=o*i.wid*.38;i._skid&&(this.fx.skid(i._skid[0],i._skid[1],c+h,l+u),this.fx.skid(i._skid[2],i._skid[3],c-h,l-u)),i._skid=[c+h,l+u,c-h,l-u],Math.random()<.5&&this.fx.smoke(c,l,-i.vx*.1,-i.vy*.1)}else i._skid=null;if(s)n.t+=t,n.off=0;else if(n.t>0&&(n.off+=t,n.off>.3)){if(n.t>.8){let o=Math.min(300,Math.round(n.t*30/5)*5);this.give(o,i.x,i.y,J("drift")),this.emit("happyMoment",{reason:"drift"})}n.t=0,n.off=0}if(i.speed>240)for(let o of this.traffic.cars){if(o===i||o.wrecked||(o._nm||0)>this.simTime)continue;let a=o.x-i.x,c=o.y-i.y,l=(o.len+i.len)/2+14;if(a*a+c*c>l*l)continue;let h=Math.hypot(a,c)-(o.wid+i.wid)/2,u=Math.hypot(o.vx-i.vx,o.vy-i.vy);h>2&&h<14&&u>230&&(o._nm=this.simTime+4,o._nmPending=this.simTime+.3,o._nmHp=o.health,o._nmMine=i.health)}for(let o of this.traffic.cars)!o._nmPending||o._nmPending>this.simTime||(o._nmPending=0,o.health===o._nmHp&&i.health===o._nmMine&&(this.give(25,i.x,i.y,J("nearMiss")),this.audio.whoosh()))}garageService(t){let e=this.world.garage,i=this.player,n=(a,c)=>Math.abs(a-e.carX)<60&&c>e.doorY&&c<e.y+60,s=i.pos(),o=this.heat;if(o.stars>0&&n(s.x,s.y)&&!o.seen&&i.speed()<60){if(o.hide+=t,o.hide>1.6){o.clear();for(let a of this.traffic.cars)a.isPolice&&a.ai&&(a.ai.leaving=!0);this.audio.heatLost(),this.ui.toast(J("safehouse"),"good",2),this.emit("happyMoment",{reason:"heat_lost"})}}else o.hide=Math.max(0,o.hide-t*2);if(i.car&&!i.car.wrecked&&n(i.car.x,i.car.y)&&i.car.speed<90&&i.car.health<i.car.maxHealth?(i.car.health=Math.min(i.car.maxHealth,i.car.health+i.car.maxHealth*.6*t),this._repairToast||(this._repairToast=!0,this.audio.pickup(),this.ui.toast("\u2714","good",.8))):this._repairToast=!1,!i.car&&n(i.ped.x,i.ped.y)){let a=i.ownCar;if((!a||a.wrecked||Ge(a.x,a.y,e.carX,e.carY)>500)&&!this.traffic.cars.some(l=>l!==a&&Ge(l.x,l.y,e.carX,e.carY)<50)&&Ge(i.ped.x,i.ped.y,e.carX,e.carY)>40){if(a){let h=this.traffic.cars.indexOf(a);h>=0&&(a.wrecked||!this.traffic.inView(a.x,a.y))?this.traffic.cars.splice(h,1):a.keep=!1}let l=new Wi("coupe",e.carX,e.carY,e.carAngle,y.amber);l.driver=null,l.keep=!0,this.traffic.cars.push(l),i.ownCar=l,this.fx.ring(e.carX,e.carY,y.amber,60)}}}refreshRoamRoute(t){let e=this.player.pos(),i=this.offers||[];this.markers=i.map(a=>({x:a.x,y:a.y,r:46,color:a.color,icon:a.icon}));let n=null,s=1/0;for(let a of i){let c=Ge(e.x,e.y,a.x,a.y);c<s&&(s=c,n=a)}if(this.ui.setObjective(J("roamObjective"),y.teal),!n){this.route=null,this.target=null;return}this.target={x:n.x,y:n.y,color:n.color};let o=`roam|${Math.round(n.x)}|${Math.round(n.y)}`;(t||o!==this._fieldKey)&&(this._fieldKey=o,this.routeField=this.world.flowField(n.x,n.y,this.routeField)),this.route=this.simplifyRoute(this.world.tracePath(this.routeField,e.x,e.y,260),e,n.x,n.y)}simplifyRoute(t,e,i,n){let s=[{x:e.x,y:e.y}];for(let o=1;o<t.length-1;o++){let a=t[o-1],c=t[o],l=t[o+1];(c.x-a.x)*(l.y-c.y)-(c.y-a.y)*(l.x-c.x)!==0&&s.push(c)}return t.length&&s.push(t[t.length-1]),s.push({x:i,y:n}),s.length>1&&Ge(s[0].x,s[0].y,s[1].x,s[1].y)<30&&s.splice(1,1),s}refreshRoute(t){if(this.routeTimer=.3,this.freeRoam){this.refreshRoamRoute(t);return}let e=this.jobs.stageInfo();if(!e){this.route=null,this.target=null,this.markers=[];return}let i=this.jobs.current(),n=e.x,s=e.y;e.kind==="board"&&i.passenger&&(n=i.passenger.x,s=i.passenger.y),this.target={x:n,y:s,color:e.color},this.markers=[{x:n,y:s,r:e.kind==="board"?40:46,color:e.color,icon:e.icon}];let o=`${i.stage}|${Math.round(n)}|${Math.round(s)}`;(t||o!==this._fieldKey)&&(this._fieldKey=o,this.routeField=this.world.flowField(n,s,this.routeField));let a=this.player.pos(),c=this.world.tracePath(this.routeField,a.x,a.y,260),l=[{x:a.x,y:a.y}];for(let h=1;h<c.length-1;h++){let u=c[h-1],d=c[h],f=c[h+1];(d.x-u.x)*(f.y-d.y)-(d.y-u.y)*(f.x-d.x)!==0&&l.push(d)}c.length&&l.push(c[c.length-1]),l.push({x:n,y:s}),l.length>1&&Ge(l[0].x,l[0].y,l[1].x,l[1].y)<30&&l.splice(1,1),this.route=l,this.ui.setObjective(e.text,e.color)}updateCamera(t,e){let i=this.camera,n=this.renderer.w,s=this.renderer.h,o=wt(Math.min(n,s)/680,.5,1.8);if(this.state==="menu"||this.state==="boot"){let h=this.world.landmarks;i.attract+=t*.045;let u=Math.floor(i.attract)%h.length,d=h[u],f=h[(u+1)%h.length],p=i.attract%1,v=p*p*(3-2*p),m=ne(d.x,f.x,v),g=ne(d.y,f.y,v),_=bi(.8,t);i.x+=(m-i.x)*_,i.y+=(g-i.y)*_,i.zoom+=(o*.82-i.zoom)*bi(2,t)}else{let h=this.player,u=h.car||h.ped,d=ne(u.px,u.x,e),f=ne(u.py,u.y,e),p=h.car?.42:.2,v=u.vx*p,m=u.vy*p,g=Math.hypot(v,m);g>190&&(v*=190/g,m*=190/g),i.lx=(i.lx||0)+(v-(i.lx||0))*bi(2.5,t),i.ly=(i.ly||0)+(m-(i.ly||0))*bi(2.5,t);let _=d+i.lx,M=f+i.ly,b=bi(9,t);i.x+=(_-i.x)*b,i.y+=(M-i.y)*b;let w=h.car?wt(h.car.speed/480,0,1):0,S=o*(1-.2*w)*(h.car?1:1.12);i.zoom+=(S-i.zoom)*bi(1.6,t)}let a=this.fx.shakeOffset(this.time);i.shakeX=a.x,i.shakeY=a.y;let c=n/2/i.zoom,l=s/2/i.zoom;i.view.x0=i.x-c,i.view.x1=i.x+c,i.view.y0=i.y-l,i.view.y1=i.y+l}destroy(){this.destroyed=!0,cancelAnimationFrame(this.raf),this._unbind&&this._unbind(),this.input&&this.input.destroy()}};function Dh(){return new Promise(r=>{let t=!1,e=()=>{t||(t=!0,r())};requestAnimationFrame(e),setTimeout(e,60)})}var Xt=null,Xl={},Fh={value:null};function _n(r){return t=>{typeof t=="function"&&(Xt?Xt.on(r,t):(Xl[r]||(Xl[r]=[])).push(t))}}var Uf={version:"1.0.0",init(r,t={}){if(Xt)return Promise.resolve();let e=typeof r=="string"?document.querySelector(r):r;if(!e)return Promise.reject(new Error("Game container not found"));Xt=new ql(e,t);for(let i in Xl)for(let n of Xl[i])Xt.on(i,n);return Fh.value&&Xt.setAdProvider(Fh.value),Xt.load()},onLoadStart:_n("loadStart"),onLoadProgress:_n("loadProgress"),onLoadComplete:_n("loadComplete"),onGameplayStart:_n("gameplayStart"),onGameplayPause:_n("gameplayPause"),onGameplayResume:_n("gameplayResume"),onLevelStart:_n("levelStart"),onLevelComplete:_n("levelComplete"),onGameOver:_n("gameOver"),onHappyMoment:_n("happyMoment"),setAdProvider(r){Xt?Xt.setAdProvider(r):Fh.value=r},requestRewardedAd(r,t){if(!Xt){t&&t("not_ready");return}Xt.requestRewardedAd(r,t)},pause(r="platform"){Xt&&Xt.pause(r)},resume(r="platform"){Xt&&Xt.resume(r)},setMuted(r){Xt&&Xt.setExternalMute(!!r)},isGameplayActive(){return!!(Xt&&Xt.gameplayActive)}};typeof window!="undefined"&&(window.QuaysideRush=Uf);function Xx(){let r={},t=(e,i)=>{try{let n=i();r[e]={pass:!!n.pass,detail:n.detail}}catch(n){r[e]={pass:!1,detail:String(n&&n.message||n)}}};return t("booted",()=>({pass:!!Xt&&!!Xt.world&&!!Xt.renderer,detail:Xt?Xt.state:"no core"})),t("renderer",()=>{let e=Xt.renderer;return{pass:e.kind==="3d"?e.stats().triangles>0||Xt.frameCount<2:!0,detail:e.kind||"2d"+(Xt.rendererError?` (${Xt.rendererError})`:"")}}),t("cameraFinite",()=>{let e=Xt.camera;return{pass:[e.x,e.y,e.zoom,e.view.x0,e.view.x1,e.view.y0,e.view.y1].every(Number.isFinite)&&e.view.x1>e.view.x0&&e.view.y1>e.view.y0,detail:`${Math.round(e.x)},${Math.round(e.y)} z${e.zoom.toFixed(2)}`}}),t("playerFinite",()=>{let e=Xt.player.pos();return{pass:Number.isFinite(e.x)&&Number.isFinite(e.y),detail:`${Math.round(e.x)},${Math.round(e.y)}`}}),t("trafficFinite",()=>({pass:Xt.traffic.cars.filter(i=>!Number.isFinite(i.x)||!Number.isFinite(i.y)||!Number.isFinite(i.angle)).length===0,detail:`${Xt.traffic.cars.length} cars, ${Xt.traffic.peds.length} people`})),t("cityBuilt",()=>({pass:Xt.world.buildings.length>100&&Xt.world.buildings.every(e=>e.parts&&e.parts.length),detail:`${Xt.world.buildings.length} buildings`})),t("stateKnown",()=>({pass:["boot","menu","playing","paused","result"].includes(Xt.state)||typeof Xt.state=="string",detail:Xt.state})),r}typeof window!="undefined"&&(window.__omGame={getState:()=>Xt?{state:Xt.state,renderer:Xt.renderer?Xt.renderer.kind||"2d":null,frames:Xt.frameCount,stats:Xt.renderer&&Xt.renderer.stats?Xt.renderer.stats():null}:{state:"none"},runSelfTests:()=>Xt?Xx():{booted:{pass:!1,detail:"init() not called"}}});var iS=Uf;})();
