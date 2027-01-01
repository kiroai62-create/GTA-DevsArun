/* Quayside Rush v1.0.0 */
(()=>{var kt=Math.PI*2,St=(r,t,e)=>r<t?t:r>e?e:r,ne=(r,t,e)=>r+(t-r)*e;var Ke=(r,t,e,i)=>{let n=r-e,s=t-i;return n*n+s*s},ri=(r,t,e,i)=>Math.sqrt(Ke(r,t,e,i));function Qi(r){return r=(r+Math.PI)%kt,r<0&&(r+=kt),r-Math.PI}var _i=(r,t)=>1-Math.exp(-r*t);function Gi(r){let t=r>>>0,e=()=>{t=t+1831565813>>>0;let i=t;return i=Math.imul(i^i>>>15,i|1),i^=i+Math.imul(i^i>>>7,i|61),((i^i>>>14)>>>0)/4294967296};return e.range=(i,n)=>i+(n-i)*e(),e.int=(i,n)=>Math.floor(i+(n-i+1)*e()),e.pick=i=>i[Math.floor(e()*i.length)],e.chance=i=>e()<i,e}var Ut=Gi((Date.now()^2654435769)>>>0);function ms(r){if(r[0]!=="#"){let e=r.match(/\d+/g);return[+e[0],+e[1],+e[2]]}let t=parseInt(r.slice(1),16);return[t>>16&255,t>>8&255,t&255]}function H(r,t,e){let i=ms(r),n=ms(t),s=Math.round(ne(i[0],n[0],e)),a=Math.round(ne(i[1],n[1],e)),o=Math.round(ne(i[2],n[2],e));return`rgb(${s},${a},${o})`}function tt(r,t){let e=ms(r);return`rgba(${e[0]},${e[1]},${e[2]},${t})`}function Vi(r){return"$"+Math.max(0,Math.round(r)).toString().replace(/\B(?=(\d{3})+(?!\d))/g,",")}function qh(r){let t=Math.max(0,Math.ceil(r)),e=Math.floor(t/60),i=t%60;return`${e}:${i<10?"0":""}${i}`}var v={ink:"#0f1220",slate:"#2a3048",mist:"#e8ecf6",amber:"#ffb547",teal:"#3ad1c3",coral:"#ff4d6a"},Qt={water:H(v.ink,v.teal,.18),waterLight:H(v.ink,v.teal,.32),quay:H(v.slate,v.mist,.28),quayEdge:H(v.slate,v.mist,.45),asphalt:H(v.ink,v.slate,.78),asphaltDark:H(v.ink,v.slate,.55),sidewalk:H(v.slate,v.mist,.22),curb:H(v.slate,v.mist,.38),lot:H(v.ink,v.slate,.92),grass:H(v.ink,v.teal,.3),grassLight:H(v.ink,v.teal,.4),tree:H(v.ink,v.teal,.42),treeLight:H(v.ink,v.teal,.58),marking:"rgba(232,236,246,0.42)",markingAmber:"rgba(255,181,71,0.55)",shadow:"rgba(15,18,32,0.5)",wallLit:H(v.slate,v.mist,.18),wallDark:H(v.ink,v.slate,.7),window:"rgba(255,181,71,0.75)",windowCool:"rgba(58,209,195,0.55)",container:[H(v.coral,v.ink,.45),H(v.teal,v.ink,.45),H(v.amber,v.ink,.5),H(v.slate,v.mist,.3)]},fa={downtown:[H(v.slate,v.mist,.2),H(v.slate,v.mist,.3),H(v.slate,v.teal,.25),H(v.slate,v.ink,.25)],oldtown:[H(v.coral,v.slate,.62),H(v.amber,v.slate,.68),H(v.coral,v.ink,.6),H(v.slate,v.mist,.12)],hillside:[H(v.amber,v.slate,.55),H(v.coral,v.slate,.55),H(v.teal,v.slate,.6),H(v.mist,v.slate,.55)],docks:[H(v.slate,v.mist,.35),H(v.teal,v.slate,.7),H(v.slate,v.ink,.1)],mixed:[H(v.slate,v.mist,.25),H(v.amber,v.slate,.72),H(v.teal,v.slate,.72),H(v.slate,v.ink,.2)]},gs=[H(v.mist,v.slate,.25),H(v.slate,v.mist,.15),H(v.teal,v.ink,.45),H(v.coral,v.ink,.5),H(v.amber,v.ink,.55),H(v.mist,v.teal,.25),H(v.slate,v.ink,.3)],ys=[H(v.amber,v.mist,.55),H(v.amber,v.mist,.25),H(v.amber,v.coral,.25),H(v.amber,v.ink,.45),H(v.coral,v.ink,.62)],dr=[H(v.teal,v.slate,.35),H(v.coral,v.slate,.35),H(v.amber,v.slate,.4),H(v.mist,v.slate,.4),H(v.slate,v.ink,.1)];var jt=40,ki=2,$l=8,Di=9,Ce=80,Jl=20,fr=20,fe=70,Ln=78,be=fe*jt,fi=Ln*jt,vs=68*jt,Pe=70*jt,Yl=r=>(ki+r*$l)*jt,xs=r=>Yl(r)+Ce/2,Xh=[{t:"v",c:4,r:1},{t:"h",c:4,r:4},{t:"v",c:6,r:7}],Xl=(r,t,e)=>Xh.some(i=>i.t===r&&i.c===t&&i.r===e);function Nf(r,t){return t<=1?"hillside":t>=6&&r>=4?"docks":r<=2?"oldtown":r>=3&&r<=6&&t>=2&&t<=5?"downtown":"midtown"}var pa=class{constructor(){this.rng=Gi(334462),this.buildings=[],this.boxes=[],this.circles=[],this.trees=[],this.ground=[],this.lamps=[],this.blocks=[],this.parkingSpots=[],this.spots=[],this.cranes=[],this.nodes=[],this.segments=[],this.garage=null,this.landmarks=[],this.build()}build(){this.buildRoadGraph(),this.buildBlocks(),this.buildBoundaries(),this.buildLamps(),this.buildSpots(),this.buildCollisionGrid(),this.buildNavGrid()}buildRoadGraph(){for(let e=0;e<Di;e++)for(let i=0;i<Di;i++)this.nodes.push({id:e*Di+i,c:i,r:e,x:xs(i),y:xs(e),links:[]});let t=(e,i)=>this.nodes[i*Di+e];for(let e=0;e<Di;e++)for(let i=0;i<Di;i++)i<Di-1&&!Xl("h",i,e)&&this.link(t(i,e),t(i+1,e)),e<Di-1&&!Xl("v",i,e)&&this.link(t(i,e),t(i,e+1));this.node=t}link(t,e){let i={id:this.segments.length,a:t.id,b:e.id};this.segments.push(i),t.links.push(e.id),e.links.push(t.id)}hasSegment(t,e,i){return!Xl(t,e,i)}buildBlocks(){let t=new Set,e=(s,a)=>({x:Yl(s)+Ce,y:Yl(a)+Ce,w:$l*jt-Ce,h:$l*jt-Ce}),i=[];for(let s of Xh)if(s.t==="v"){let a=e(s.c-1,s.r),o=e(s.c,s.r);t.add(`${s.c-1},${s.r}`).add(`${s.c},${s.r}`),i.push({i:s.c-1,j:s.r,x:a.x,y:a.y,w:o.x+o.w-a.x,h:a.h,merged:!0})}else{let a=e(s.c,s.r-1),o=e(s.c,s.r);t.add(`${s.c},${s.r-1}`).add(`${s.c},${s.r}`),i.push({i:s.c,j:s.r-1,x:a.x,y:a.y,w:a.w,h:o.y+o.h-a.y,merged:!0})}for(let s=0;s<Di-1;s++)for(let a=0;a<Di-1;a++)t.has(`${a},${s}`)||i.push({i:a,j:s,...e(a,s),merged:!1});for(let s of i){let a=Nf(s.i,s.j),o={...s,district:a,type:"buildings"};this.blocks.push(o)}let n=(s,a)=>this.blocks.find(o=>o.i===s&&o.j===a);n(3,1).type="park",n(4,3).type="plaza",n(5,7).type="yard",n(2,6).type="garage";for(let s of this.blocks){if(s.type!=="buildings")continue;let a=Gi(s.i*131+s.j*977+7);s.district==="hillside"?s.type=a()<.18?"park":"houses":s.district==="docks"?s.type=a()<.3?"lot":"docks":s.district==="downtown"?s.type=a()<.2?"lot":"towers":s.district==="oldtown"?s.type=a()<.16?"lot":"rows":s.type=a()<.25?"lot":a()<.5?"towers":"rows"}for(let s of this.blocks)this.fillBlock(s)}addBuilding(t,e,i,n,s,a,o="building",l){let c=this.rng,h=fa[a]||fa.mixed,d={x:t,y:e,w:i,h:n,height:s,roof:l||c.pick(h),district:a,kind:o,detail:Math.floor(c()*1e3)};return this.buildings.push(d),this.boxes.push({x:t,y:e,w:i,h:n,kind:o}),d}addTree(t,e,i,n=!0){this.trees.push({x:t,y:e,r:i,shade:this.rng()}),n&&this.circles.push({x:t,y:e,r:Math.max(6,i*.42),kind:"tree"})}fillBlock(t){let e=Gi(t.i*7919+t.j*104729+3),i=t.x+fr,n=t.y+fr,s=t.w-fr*2,a=t.h-fr*2;switch(this.ground.push({kind:"sidewalk",x:t.x,y:t.y,w:t.w,h:t.h}),t.type){case"park":{this.ground.push({kind:"grass",x:i,y:n,w:s,h:a});let o=i+s/2,l=n+a/2;if(this.ground.push({kind:"path",x:i,y:l-10,w:s,h:20}),this.ground.push({kind:"path",x:o-10,y:n,w:20,h:a}),t.merged){let u=i+s*.25-75,f=n+a*.3-90/2;this.ground.push({kind:"pond",x:u,y:f,w:150,h:90}),this.boxes.push({x:u+8,y:f+8,w:134,h:74,kind:"pond"}),this.landmarks.push({name:"park",x:o,y:l})}this.ground.push({kind:"fountain",x:o,y:l,r:26}),this.circles.push({x:o,y:l,r:24,kind:"fountain"});let c=Math.round(s*a/5200);for(let h=0;h<c;h++){let d=e.range(i+16,i+s-16),u=e.range(n+16,n+a-16);Math.abs(d-o)<34||Math.abs(u-l)<34||this.boxes.some(f=>f.kind==="pond"&&d>f.x-30&&d<f.x+f.w+30&&u>f.y-30&&u<f.y+f.h+30)||this.trees.some(f=>(f.x-d)**2+(f.y-u)**2<900)||this.addTree(d,u,e.range(15,22))}break}case"plaza":{this.ground.push({kind:"plaza",x:i,y:n,w:s,h:a});let o=i+s/2,l=n+a/2;this.ground.push({kind:"fountain",x:o,y:l,r:40}),this.circles.push({x:o,y:l,r:38,kind:"fountain"}),this.addBuilding(i+30,n+10,s-60,80,120,"downtown","hall"),this.addBuilding(i+40,n+a-100,s-80,90,260,"downtown","tower");for(let[c,h]of[[-80,0],[80,0]])this.addTree(o+c,l+h,16);this.landmarks.push({name:"plaza",x:o,y:l});break}case"yard":{this.ground.push({kind:"concrete",x:i,y:n,w:s,h:a}),this.fillContainers(i+10,n+10,s-20,a-20,e,!0),this.landmarks.push({name:"yard",x:i+s/2,y:n+a/2});break}case"garage":{this.ground.push({kind:"lot",x:i,y:n,w:s,h:a});let o=this.addBuilding(i+20,n+10,s-40,92,60,"oldtown","garage");o.roof=fa.oldtown[1],this.addBuilding(i,n+120,46,a-120,70,"oldtown"),this.addBuilding(i+s-46,n+120,46,a-120,70,"oldtown"),this.ground.push({kind:"garagePad",x:i+56,y:n+108,w:s-112,h:a-108}),this.garage={x:i+s/2,y:n+a-50,carX:i+s/2,carY:n+150,carAngle:Math.PI/2,doorX:i+s/2,doorY:n+104},this.landmarks.push({name:"garage",x:this.garage.x,y:this.garage.y});break}case"houses":{this.ground.push({kind:"grass",x:i,y:n,w:s,h:a});let o=2,l=2,c=s/o,h=a/l;for(let d=0;d<o;d++)for(let u=0;u<l;u++){let f=i+d*c,p=n+u*h,x=e.range(48,62),m=e.range(46,60),g=f+(c-x)/2+e.range(-6,6),_=p+(h-m)/2+e.range(-6,6);this.addBuilding(g,_,x,m,e.range(26,40),"hillside","house"),e()<.35?this.ground.push({kind:"pool",x:f+8,y:p+8,w:26,h:18}):this.addTree(f+e.range(10,22),p+e.range(10,22),e.range(12,16)),e()<.6&&this.addTree(f+c-e.range(10,20),p+h-e.range(10,20),e.range(11,15))}break}case"lot":{this.ground.push({kind:"lot",x:i,y:n,w:s,h:a});let o=30,l=Math.floor((s-20)/o),c=i+(s-l*o)/2;for(let h=0;h<l;h++){let d=c+h*o+o/2;this.ground.push({kind:"stall",x:c+h*o,y:n+6,w:o,h:52}),this.ground.push({kind:"stall",x:c+h*o,y:n+a-58,w:o,h:52}),this.parkingSpots.push({x:d,y:n+32,angle:Math.PI/2}),this.parkingSpots.push({x:d,y:n+a-32,angle:-Math.PI/2})}this.addBuilding(i+s/2-16,n+a/2-12,32,24,26,t.district,"booth");break}case"docks":{this.ground.push({kind:"concrete",x:i,y:n,w:s,h:a}),e()<.5?(this.addBuilding(i+10,n+10,s-20,a*.48,e.range(58,72),"docks","warehouse"),this.fillContainers(i+10,n+a*.55+6,s-20,a*.45-16,e,!1)):this.fillContainers(i+10,n+10,s-20,a-20,e,!1);break}case"towers":{this.ground.push({kind:"plaza",x:i,y:n,w:s,h:a});let o=e();if(o<.4)this.addBuilding(i+18,n+18,s-18*2,a-18*2,e.range(200,320),t.district,"tower");else if(o<.75){let l=e.range(.42,.58);this.addBuilding(i+8,n+8,s*l-20,a-16,e.range(150,280),t.district,"tower"),this.addBuilding(i+s*l+12,n+8,s*(1-l)-20,a-16,e.range(120,240),t.district,"tower")}else{let l=(s-36)/2,c=(a-36)/2;for(let h=0;h<2;h++)for(let d=0;d<2;d++){if(e()<.2){this.addTree(i+12+h*(l+12)+l/2,n+12+d*(c+12)+c/2,18);continue}this.addBuilding(i+12+h*(l+12),n+12+d*(c+12),l,c,e.range(110,230),t.district,"tower")}}break}case"rows":default:{this.ground.push({kind:"lot",x:i,y:n,w:s,h:a});let o=30,l=e()<.5,c=t.district==="oldtown"?[44,96]:[70,150],h=l?[{x:i,y:n,w:(s-o)/2,h:a},{x:i+(s+o)/2,y:n,w:(s-o)/2,h:a}]:[{x:i,y:n,w:s,h:(a-o)/2},{x:i,y:n+(a+o)/2,w:s,h:(a-o)/2}];for(let d of h){let u=e.int(1,3),f=l?d.h:d.w,p=4,x=0;for(let m=0;m<u;m++){let g=m===u-1?f-x:Math.round(f/u+e.range(-14,14)),_=l?d.x:d.x+x,S=l?d.y+x:d.y,b=l?d.w:g-(m===u-1?0:p),w=l?g-(m===u-1?0:p):d.h;this.addBuilding(_,S,b,w,e.range(c[0],c[1]),t.district,"row"),x+=g}}break}}}fillContainers(t,e,i,n,s,a){let c=Math.floor(i/86),h=Math.floor(n/32),d=t+(i-c*86+22)/2;for(let u=0;u<c;u++)for(let f=0;f<h;f++){if(f%3===2||s()<.22)continue;let p=s()<.4?2:1,x=d+u*86,m=e+f*32,g=this.addBuilding(x,m,64,24,22*p,"docks","container",null);g.container=s.int(0,3)}a&&this.cranes.push({x:t+i/2,y:e+n/2,w:i*.9,span:n+40,phase:s()*6})}buildBoundaries(){this.boxes.push({x:-200,y:-200,w:be+400,h:200+ki*jt,kind:"edge"}),this.boxes.push({x:-200,y:-200,w:200+ki*jt,h:fi+400,kind:"edge"}),this.boxes.push({x:be-ki*jt,y:-200,w:200+ki*jt,h:fi+400,kind:"edge"});let t=Gi(99),e=ki*jt;for(let n=10;n<be;n+=34)this.trees.push({x:n+t.range(-6,6),y:e-22+t.range(-6,6),r:t.range(18,24),shade:t()}),this.trees.push({x:n+t.range(-6,6),y:e-60+t.range(-6,6),r:t.range(18,24),shade:t()});for(let n=e-40;n<Pe+20;n+=34)for(let s of[e-22,e-60,be-e+22,be-e+60])this.trees.push({x:s+t.range(-6,6),y:n+t.range(-6,6),r:t.range(18,24),shade:t()});this.piers=[{x:xs(2)-50,y:Pe,w:100,h:150},{x:xs(6)-70,y:Pe,w:140,h:210}];let i=[ki*jt,...this.piers.flatMap(n=>[n.x,n.x+n.w]),be-ki*jt];for(let n=0;n<i.length;n+=2)this.boxes.push({x:i[n],y:Pe,w:i[n+1]-i[n],h:fi-Pe+200,kind:"water"});for(let n of this.piers){this.boxes.push({x:n.x,y:n.y+n.h,w:n.w,h:fi-n.y-n.h+200,kind:"water"});for(let s=n.y+30;s<n.y+n.h-10;s+=50)this.ground.push({kind:"bollard",x:n.x+6,y:s}),this.ground.push({kind:"bollard",x:n.x+n.w-6,y:s})}for(let n=ki*jt+30;n<be-ki*jt;n+=70)this.piers.some(s=>n>s.x-10&&n<s.x+s.w+10)||this.ground.push({kind:"bollard",x:n,y:Pe-6});this.landmarks.push({name:"pier",x:this.piers[1].x+this.piers[1].w/2,y:this.piers[1].y+120})}buildLamps(){for(let t of this.segments){let e=this.nodes[t.a],i=this.nodes[t.b],n=e.r===i.r,s=n?i.x-e.x:i.y-e.y;for(let a=100;a<s-60;a+=160)n?(this.lamps.push({x:e.x+a,y:e.y-Ce/2-8}),this.lamps.push({x:e.x+a+80,y:e.y+Ce/2+8})):(this.lamps.push({x:e.x-Ce/2-8,y:e.y+a+80}),this.lamps.push({x:e.x+Ce/2+8,y:e.y+a}))}for(let t=ki*jt+60;t<be-ki*jt;t+=180)this.lamps.push({x:t,y:Pe-20})}buildSpots(){for(let t of this.segments){let e=this.nodes[t.a],i=this.nodes[t.b],n=Math.sign(i.x-e.x),s=Math.sign(i.y-e.y),a=Math.abs(i.x-e.x)+Math.abs(i.y-e.y);for(let o of[.35,.65])for(let l of[1,-1]){let c=n*l,h=s*l,d=-h,u=c,f=l===1?o:1-o,p=e.x+(i.x-e.x)*f+d*30,x=e.y+(i.y-e.y)*f+u*30,m=this.districtAt(p+d*60,x+u*60);this.spots.push({x:p,y:x,angle:Math.atan2(h,c),district:m,seg:t.id})}}}districtAt(t,e){if(e>vs-40)return"docks";for(let i of this.blocks)if(t>=i.x-40&&t<=i.x+i.w+40&&e>=i.y-40&&e<=i.y+i.h+40)return i.district;return"midtown"}buildCollisionGrid(){this.cell=160,this.gcols=Math.ceil((be+400)/this.cell),this.grows=Math.ceil((fi+400)/this.cell),this.grid=Array.from({length:this.gcols*this.grows},()=>({boxes:[],circles:[]}));let t=(e,i,n,s,a)=>{let o=St(Math.floor((e+200)/this.cell),0,this.gcols-1),l=St(Math.floor((n+200)/this.cell),0,this.gcols-1),c=St(Math.floor((i+200)/this.cell),0,this.grows-1),h=St(Math.floor((s+200)/this.cell),0,this.grows-1);for(let d=c;d<=h;d++)for(let u=o;u<=l;u++)a(this.grid[d*this.gcols+u])};for(let e of this.boxes)t(e.x,e.y,e.x+e.w,e.y+e.h,i=>i.boxes.push(e));for(let e of this.circles)t(e.x-e.r,e.y-e.r,e.x+e.r,e.y+e.r,i=>i.circles.push(e));this._stamp=0;for(let e of this.boxes)e._s=0;for(let e of this.circles)e._s=0}query(t,e,i,n,s){let a=++this._stamp,o=St(Math.floor((t-i+200)/this.cell),0,this.gcols-1),l=St(Math.floor((t+i+200)/this.cell),0,this.gcols-1),c=St(Math.floor((e-i+200)/this.cell),0,this.grows-1),h=St(Math.floor((e+i+200)/this.cell),0,this.grows-1);for(let d=c;d<=h;d++)for(let u=o;u<=l;u++){let f=this.grid[d*this.gcols+u];for(let p of f.boxes)p._s!==a&&(p._s=a,n(p));if(s)for(let p of f.circles)p._s!==a&&(p._s=a,s(p))}}resolveCircle(t,e){let i=null;for(let n=0;n<3;n++){let s=!1;if(this.query(t.x,t.y,e,a=>{let o=St(t.x,a.x,a.x+a.w),l=St(t.y,a.y,a.y+a.h),c=t.x-o,h=t.y-l,d=c*c+h*h;if(d>=e*e)return;let u,f,p;if(d>1e-6){let x=Math.sqrt(d);u=c/x,f=h/x,p=e-x}else{let x=t.x-a.x,m=a.x+a.w-t.x,g=t.y-a.y,_=a.y+a.h-t.y,S=Math.min(x,m,g,_);S===x?(u=-1,f=0,p=x+e):S===m?(u=1,f=0,p=m+e):S===g?(u=0,f=-1,p=g+e):(u=0,f=1,p=_+e)}t.x+=u*p,t.y+=f*p,s=!0,(!i||p>i.depth)&&(i={nx:u,ny:f,depth:p,kind:a.kind})},a=>{let o=t.x-a.x,l=t.y-a.y,c=e+a.r,h=o*o+l*l;if(h>=c*c||h<1e-6)return;let d=Math.sqrt(h),u=o/d,f=l/d,p=c-d;t.x+=u*p,t.y+=f*p,s=!0,(!i||p>i.depth)&&(i={nx:u,ny:f,depth:p,kind:a.kind})}),!s)break}return i}isFree(t,e,i=0){let n=!0;return this.query(t,e,i+1,s=>{t>s.x-i&&t<s.x+s.w+i&&e>s.y-i&&e<s.y+s.h+i&&(n=!1)},s=>{(t-s.x)**2+(e-s.y)**2<(s.r+i)**2&&(n=!1)}),n}lineOfSight(t,e,i,n){let s=Math.hypot(i-t,n-e),a=Math.ceil(s/24);for(let o=1;o<a;o++){let l=o/a,c=t+(i-t)*l,h=e+(n-e)*l,d=!1;if(this.query(c,h,1,u=>{u.kind==="water"||u.kind==="pond"||u.kind==="container"||c>u.x&&c<u.x+u.w&&h>u.y&&h<u.y+u.h&&(d=!0)}),d)return!1}return!0}buildNavGrid(){this.ncols=fe,this.nrows=Ln;let t=fe*Ln;this.walk=new Uint8Array(t),this.roadCell=new Uint8Array(t);for(let e=0;e<Ln;e++)for(let i=0;i<fe;i++){let n=i*jt+jt/2,s=e*jt+jt/2;this.walk[e*fe+i]=this.isFree(n,s,10)?1:0}for(let e of this.segments){let i=this.nodes[e.a],n=this.nodes[e.b],s=Math.min(i.x,n.x)-Ce/2,a=Math.max(i.x,n.x)+Ce/2,o=Math.min(i.y,n.y)-Ce/2,l=Math.max(i.y,n.y)+Ce/2;for(let c=o+jt/2;c<l;c+=jt)for(let h=s+jt/2;h<a;h+=jt){let d=Math.floor(h/jt),u=Math.floor(c/jt);this.roadCell[u*fe+d]=1}}this._queue=new Int32Array(t)}cellOf(t,e){let i=St(Math.floor(t/jt),0,fe-1);return St(Math.floor(e/jt),0,Ln-1)*fe+i}nearestWalkCell(t,e){let i=St(Math.floor(t/jt),0,fe-1),n=St(Math.floor(e/jt),0,Ln-1);for(let s=0;s<6;s++)for(let a=-s;a<=s;a++)for(let o=-s;o<=s;o++){if(Math.max(Math.abs(a),Math.abs(o))!==s)continue;let l=n+a,c=i+o;if(!(l<0||c<0||l>=Ln||c>=fe)&&this.walk[l*fe+c])return l*fe+c}return n*fe+i}flowField(t,e,i){let n=fe*Ln,s=i||new Float32Array(n);s.fill(1e9);let a=this.nearestWalkCell(t,e),o=[[a]];s[a]=0;let l=0,c=[1,-1,fe,-fe];for(;l<o.length;){let h=o[l];if(!h||h.length===0){l++;continue}let d=h.pop();if(s[d]<l)continue;let u=d%fe;for(let f of c){let p=d+f;if(p<0||p>=n||f===1&&u===fe-1||f===-1&&u===0||!this.walk[p])continue;let x=this.roadCell[p]?2:5,m=l+x;m<s[p]&&(s[p]=m,(o[m]||(o[m]=[])).push(p))}}return s}tracePath(t,e,i,n=400){let s=[],a=this.nearestWalkCell(e,i),o=[1,-1,fe,-fe,fe+1,fe-1,-fe+1,-fe-1];for(let l=0;l<n&&(s.push({x:a%fe*jt+jt/2,y:Math.floor(a/fe)*jt+jt/2}),t[a]!==0);l++){let c=a,h=t[a],d=a%fe;for(let u of o){let f=a+u;if(f<0||f>=t.length)continue;let p=f%fe;if(!(Math.abs(p-d)>1)){if(Math.abs(u)!==1&&Math.abs(u)!==fe){let x=a+(p-d),m=a+(u-(p-d));if(!this.walk[x]||!this.walk[m])continue}t[f]<h&&(h=t[f],c=f)}}if(c===a)break;a=c}return s}nearestNode(t,e){let i=null,n=1/0;for(let s of this.nodes){if(s.links.length===0)continue;let a=(s.x-t)**2+(s.y-e)**2;a<n&&(n=a,i=s)}return i}onRoad(t,e){return this.roadCell[this.cellOf(t,e)]===1}};var _s={coupe:{len:46,wid:22,maxSpeed:500,accel:520,brake:980,reverse:190,grip:13,steer:3.3,mass:1,health:100},sedan:{len:48,wid:23,maxSpeed:430,accel:420,brake:900,reverse:170,grip:12,steer:3,mass:1.1,health:110},hatch:{len:40,wid:21,maxSpeed:400,accel:450,brake:900,reverse:170,grip:12.5,steer:3.4,mass:.9,health:90},van:{len:56,wid:26,maxSpeed:360,accel:330,brake:800,reverse:150,grip:11,steer:2.5,mass:1.6,health:150},police:{len:50,wid:23,maxSpeed:470,accel:500,brake:980,reverse:190,grip:13,steer:3.1,mass:1.25,health:140}},$h=1,tn=class{constructor(t,e,i,n,s){let a=_s[t];this.id=$h++,this.type=t,this.spec=a,this.len=a.len,this.wid=a.wid,this.r=a.wid/2,this.mass=a.mass,this.x=e,this.y=i,this.px=e,this.py=i,this.angle=n,this.pangle=n,this.vx=0,this.vy=0,this.angVel=0,this.color=s,this.health=a.health,this.maxHealth=a.health,this.wrecked=!1,this.wreckTime=0,this.driver="ai",this.ai=null,this.throttle=0,this.steer=0,this.handbrake=!1,this.braking=!1,this.slip=0,this.speed=0,this.fwdSpeed=0,this.lastImpact=0,this.hitCooldown=0,this.siren=t==="police",this.sirenPhase=Math.random()*10,this.mods={power:1,grip:1,armor:1},this.smoke=0,this.sprite=null}get isPolice(){return this.type==="police"}get healthFrac(){return St(this.health/this.maxHealth,0,1)}circles(t){let e=this.len/2-this.r,i=Math.cos(this.angle),n=Math.sin(this.angle);return t[0]=this.x+i*e,t[1]=this.y+n*e,t[2]=this.x-i*e,t[3]=this.y-n*e,t}savePrev(){this.px=this.x,this.py=this.y,this.pangle=this.angle}step(t){let e=this.spec,i=Math.cos(this.angle),n=Math.sin(this.angle),s=this.vx*i+this.vy*n,a=-this.vx*n+this.vy*i,o=e.maxSpeed*this.mods.power,l=e.accel*this.mods.power,c=this.wrecked?0:.65+.35*Math.min(1,this.healthFrac*2.5),h=this.wrecked?0:this.throttle;if(this.braking=!1,h>0)if(s<-8)s=Math.min(0,s+e.brake*h*t),this.braking=!0;else{let S=1-St(s/(o*c),0,1)**2;s+=l*h*S*t}else if(h<0)if(s>8)s=Math.max(0,s+e.brake*h*t),this.braking=!0;else{let S=1-St(-s/e.reverse,0,1)**2;s+=l*.6*h*S*t}else{let S=140*t;s=Math.abs(s)<=S?0:s-Math.sign(s)*S}if(s-=s*.15*t,this.handbrake&&!this.wrecked){let S=380*t;s=Math.abs(s)<=S?0:s-Math.sign(s)*S,this.braking=!0}let d=(this.handbrake?2.2:e.grip*this.mods.grip)*(this.wrecked?.6:1);a*=Math.exp(-d*t);let u=Math.abs(s),f=St(u/110,0,1)*(1-.32*St(u/o,0,1)),p=s>=0?1:-1,x=e.steer*(this.handbrake?1.25:1)*(.9+.1*this.mods.grip),m=(this.wrecked?0:this.steer)*x*f*p;this.angVel+=(m-this.angVel)*_i(10,t),this.angle=Qi(this.angle+this.angVel*t);let g=Math.cos(this.angle),_=Math.sin(this.angle);this.vx=g*s-_*a,this.vy=_*s+g*a,this.x+=this.vx*t,this.y+=this.vy*t,this.fwdSpeed=s,this.slip=Math.abs(a),this.speed=Math.hypot(this.vx,this.vy),this.hitCooldown>0&&(this.hitCooldown-=t),this.sirenPhase+=t}damage(t){return this.wrecked?!1:(this.health-=t/this.mods.armor,this.health<=0?(this.health=0,this.wrecked=!0,this.wreckTime=0,this.throttle=0,this.steer=0,!0):!1)}},xn=class{constructor(t,e,i,n){this.id=$h++,this.x=t,this.y=e,this.px=t,this.py=e,this.angle=0,this.pangle=0,this.vx=0,this.vy=0,this.r=7,this.color=i,this.skin=n,this.walkPhase=Math.random()*kt,this.speed=0,this.state="walk",this.timer=0,this.ai=null,this.isPlayer=!1}savePrev(){this.px=this.x,this.py=this.y,this.pangle=this.angle}move(t,e,i,n=12){let s=_i(n,i);if(this.vx+=(t-this.vx)*s,this.vy+=(e-this.vy)*s,this.x+=this.vx*i,this.y+=this.vy*i,this.speed=Math.hypot(this.vx,this.vy),this.speed>8){let a=Math.atan2(this.vy,this.vx);this.angle=Qi(this.angle+Qi(a-this.angle)*_i(14,i))}this.walkPhase+=this.speed*i*.11}},kn=new Float32Array(4),Zl=new Float32Array(4),ts={x:0,y:0};function Yh(r,t){let e=0,i=0,n=0;r.circles(kn);for(let s=0;s<2;s++){ts.x=kn[s*2],ts.y=kn[s*2+1];let a=ts.x,o=ts.y,l=t.resolveCircle(ts,r.r);if(!l)continue;let c=ts.x-a,h=ts.y-o;r.x+=c,r.y+=h,s===0&&(kn[2]+=c,kn[3]+=h);let d=r.vx*l.nx+r.vy*l.ny;if(d<0){r.vx-=(1+.3)*d*l.nx,r.vy-=(1+.3)*d*l.ny;let f=-l.ny,p=l.nx,x=r.vx*f+r.vy*p;r.vx-=x*.12*f,r.vy-=x*.12*p;let m=s===0?1:-1,g=Math.cos(r.angle),_=Math.sin(r.angle),S=g*l.ny-_*l.nx;r.angVel+=S*m*Math.min(-d,400)*.004,-d>e&&(e=-d,i=l.nx,n=l.ny)}}return r._hitNx=i,r._hitNy=n,e}function Jh(r,t){let e=(r.len+t.len)/2,i=r.x-t.x,n=r.y-t.y;if(i*i+n*n>e*e)return 0;r.circles(kn),t.circles(Zl);let s=0,a=0,o=0,l=0;for(let x=0;x<2;x++)for(let m=0;m<2;m++){let g=kn[x*2]-Zl[m*2],_=kn[x*2+1]-Zl[m*2+1],S=r.r+t.r,b=g*g+_*_;if(b>=S*S)continue;let w=Math.sqrt(b)||.001,M=S-w;M>l&&(l=M,a=g/w,o=_/w)}if(l<=0)return 0;let c=r.wrecked?r.mass*1.5:r.mass,h=t.wrecked?t.mass*1.5:t.mass,d=1/(c+h);r.x+=a*l*h*d,r.y+=o*l*h*d,t.x-=a*l*c*d,t.y-=o*l*c*d;let u=r.vx-t.vx,f=r.vy-t.vy,p=u*a+f*o;if(p<0){let m=-1.35*p/(1/c+1/h);r.vx+=m/c*a,r.vy+=m/c*o,t.vx-=m/h*a,t.vy-=m/h*o;let g=St(-p,0,400)*.003;r.angVel+=(Math.random()-.5)*g,t.angVel+=(Math.random()-.5)*g,s=-p}return s}function Zh(r,t){let e=r.x-t.x,i=r.y-t.y,n=t.len/2+r.r;if(e*e+i*i>n*n)return-1;let s=Math.cos(t.angle),a=Math.sin(t.angle),o=e*s+i*a,l=-e*a+i*s,c=t.len/2,h=t.wid/2,d=St(o,-c,c),u=St(l,-h,h),f=o-d,p=l-u,x=f*f+p*p;if(x>=r.r*r.r)return-1;let m,g,_;if(x>1e-6){let w=Math.sqrt(x);m=f/w,g=p/w,_=r.r-w}else{let w=c-Math.abs(o),M=h-Math.abs(l);w<M?(m=Math.sign(o)||1,g=0,_=w+r.r):(m=0,g=Math.sign(l)||1,_=M+r.r)}let S=m*s-g*a,b=m*a+g*s;return r.x+=S*_,r.y+=b*_,t.speed}var jl=["sedan","sedan","hatch","hatch","coupe","van"],ma=class{constructor(t){this.g=t,this.world=t.world,this.cars=[],this.peds=[],this.civTarget=16,this.pedTarget=26,this.spawnTimer=0,this.policeTimer=0,this.flowTimer=0,this.flow=new Float32Array(this.world.ncols*this.world.nrows),this.flowValid=!1,this.rings=this.world.blocks.map(e=>{let i=e.x+12,n=e.y+12,s=e.w-24,a=e.h-24;return{x:i,y:n,w:s,h:a,per:2*(s+a)}})}reset(){this.cars.length=0,this.peds.length=0;for(let t of this.world.parkingSpots)t.car=null;this.flowValid=!1}viewRect(t){let e=this.g.camera.view;return{x0:e.x0-t,y0:e.y0-t,x1:e.x1+t,y1:e.y1+t}}inView(t,e,i=60){let n=this.g.camera.view;return t>n.x0-i&&t<n.x1+i&&e>n.y0-i&&e<n.y1+i}focus(){return this.g.focusPoint()}ringPoint(t,e){return e=(e%t.per+t.per)%t.per,e<t.w?{x:t.x+e,y:t.y}:(e-=t.w,e<t.h?{x:t.x+t.w,y:t.y+e}:(e-=t.h,e<t.w?{x:t.x+t.w-e,y:t.y+t.h}:(e-=t.w,{x:t.x,y:t.y+t.h-e})))}ringNearest(t,e,i){let n=St(e,t.x,t.x+t.w),s=St(i,t.y,t.y+t.h),a=Math.abs(n-t.x),o=Math.abs(t.x+t.w-n),l=Math.abs(s-t.y),c=Math.abs(t.y+t.h-s),h=Math.min(a,o,l,c);return h===l?n-t.x:h===o?t.w+(s-t.y):h===c?t.w+t.h+(t.x+t.w-n):2*t.w+t.h+(t.y+t.h-s)}laneAt(t,e,i){let n=this.world.nodes[t],s=this.world.nodes[e],a=Math.abs(s.x-n.x)+Math.abs(s.y-n.y),o=(s.x-n.x)/a,l=(s.y-n.y)/a;return{x:n.x+o*i-l*Jl,y:n.y+l*i+o*Jl,dx:o,dy:l,len:a}}chooseNext(t,e){let i=this.world.nodes[e],n=i.links.filter(d=>d!==t);if(n.length===0)return t;let s=this.world.nodes[t],a=Math.sign(i.x-s.x),o=Math.sign(i.y-s.y),l=n.map(d=>{let u=this.world.nodes[d];return Math.sign(u.x-i.x)===a&&Math.sign(u.y-i.y)===o?2.2:1}),c=l.reduce((d,u)=>d+u,0),h=Ut()*c;for(let d=0;d<n.length;d++)if(h-=l[d],h<=0)return n[d];return n[0]}spawnCivilian(t=!1){let e=this.focus(),i=this.world.segments;for(let n=0;n<12;n++){let s=i[Math.floor(Ut()*i.length)],a=Ut()<.5,o=a?s.a:s.b,l=a?s.b:s.a,c=this.laneAt(o,l,0),h=Ut.range(60,c.len-60),d=this.laneAt(o,l,h),u=Ke(d.x,d.y,e.x,e.y);if(u<600*600||u>1350*1350||!t&&this.inView(d.x,d.y,120)||this.cars.some(x=>Ke(x.x,x.y,d.x,d.y)<90*90))continue;let f=new tn(Ut.pick(jl),d.x,d.y,Math.atan2(d.dy,d.dx),Ut.pick(gs)),p=Ut.range(165,230);return f.vx=d.dx*p*.6,f.vy=d.dy*p*.6,f.ai={kind:"civ",from:o,to:l,next:this.chooseNext(o,l),cruise:p,wait:0,stuck:0,spook:0,honk:0,ignore:0,reverse:0},f.driver="ai",this.cars.push(f),f}return null}spawnPolice(){let t=this.focus(),e=this.world.segments,i=null;for(let l=0;l<24;l++){let c=e[Math.floor(Ut()*e.length)],h=Ut()<.5,d=h?c.a:c.b,u=h?c.b:c.a,f=this.laneAt(d,u,this.laneAt(d,u,0).len*.5),p=Ke(f.x,f.y,t.x,t.y);if(!(p<650*650||p>1150*1150)&&!this.inView(f.x,f.y,80)&&!this.cars.some(x=>Ke(x.x,x.y,f.x,f.y)<100*100)){i={p:f,from:d,to:u};break}}if(!i)return null;let{p:n,from:s,to:a}=i,o=new tn("police",n.x,n.y,Math.atan2(n.dy,n.dx),v.mist);return o.ai={kind:"police",from:s,to:a,next:this.chooseNext(s,a),cruise:200,wait:0,stuck:0,reverse:0,revSteer:0,leaving:!1,lost:0},o.driver="ai",this.cars.push(o),o}spawnPeds(){let t=this.focus(),e=this.peds.length,i=0;for(;e<this.pedTarget&&i++<20;){let n=Math.floor(Ut()*this.rings.length),s=this.rings[n],a=this.world.blocks[n],o=Ut()*s.per,l=this.ringPoint(s,o),c=Ke(l.x,l.y,t.x,t.y);c>1e3*1e3||c<300*300||this.inView(l.x,l.y,30)&&this.g.time>1||a.type!=="yard"&&(this.addPed(l.x,l.y,n,o),e++)}}addPed(t,e,i,n){let s=new xn(t,e,Ut.pick(dr),Ut.pick(ys));return s.ai={ring:i,s:n,dir:Ut()<.5?1:-1,speed:Ut.range(34,50),returning:!1},this.peds.push(s),s}prime(){for(let n=0;n<this.civTarget;n++)this.spawnCivilian(!0);let t=this.focus(),e=this.world.segments,i=0;for(let n=0;n<200&&i<5;n++){let s=e[Math.floor(Ut()*e.length)],a=Ut()<.5,o=a?s.a:s.b,l=a?s.b:s.a,c=this.laneAt(o,l,0).len,h=this.laneAt(o,l,Ut.range(60,c-60)),d=Math.sqrt(Ke(h.x,h.y,t.x,t.y));if(d<260||d>650||this.cars.some(f=>Ke(f.x,f.y,h.x,h.y)<100*100))continue;let u=new tn(Ut.pick(jl),h.x,h.y,Math.atan2(h.dy,h.dx),Ut.pick(gs));u.ai={kind:"civ",from:o,to:l,next:this.chooseNext(o,l),cruise:Ut.range(165,230),wait:0,stuck:0,spook:0,honk:0,ignore:0,reverse:0},this.cars.push(u),i++}this.pedTarget=26;for(let n=0;n<40;n++)this.spawnPeds()}updateParked(){let t=this.focus();for(let e of this.world.parkingSpots){let i=Ke(e.x,e.y,t.x,t.y);if(!e.car&&i<950*950&&!this.inView(e.x,e.y,40)){if(e.roll===void 0&&(e.roll=Ut()),e.roll<.5){let n=new tn(Ut.pick(jl),e.x,e.y,e.angle+(Ut()<.5?0:Math.PI),Ut.pick(gs));n.driver=null,n.parkedSpot=e,e.car=n,this.cars.push(n)}}else e.car&&i>1500*1500&&(e.roll=void 0)}}update(t){let e=this.g,i=this.focus(),n=e.heat.stars;if(this.spawnTimer-=t,this.spawnTimer<=0){this.spawnTimer=.35,this.cars.filter(l=>l.ai&&l.ai.kind==="civ").length<this.civTarget&&this.spawnCivilian(),this.spawnPeds(),this.updateParked();for(let l=this.cars.length-1;l>=0;l--){let c=this.cars[l];if(c===e.player.car||c.keep)continue;let h=Ke(c.x,c.y,i.x,i.y),d=c.isPolice?1700:1500;h>d*d&&!this.inView(c.x,c.y,100)&&(c.parkedSpot&&(c.parkedSpot.car=null),this.cars.splice(l,1))}for(let l=this.peds.length-1;l>=0;l--){let c=this.peds[l];c.keep||Ke(c.x,c.y,i.x,i.y)>1300*1300&&!this.inView(c.x,c.y,60)&&this.peds.splice(l,1)}}let s=n>0?Math.min(6,1+n):0,a=this.cars.filter(o=>o.isPolice&&!o.wrecked&&!o.ai.leaving);if(this.policeTimer-=t,a.length<s&&this.policeTimer<=0&&(this.spawnPolice()?this.policeTimer=Math.max(1.2,4.5-n*.7):this.policeTimer=.5),n===0)for(let o of a)o.ai.leaving=!0;else a.length>s+1&&(a[a.length-1].ai.leaving=!0);this.flowTimer-=t,n>0&&this.flowTimer<=0&&(this.flowTimer=.5,this.world.flowField(i.x,i.y,this.flow),this.flowValid=!0);for(let o of this.cars){if(o===e.player.car||!o.ai||o.driver!=="ai"){o.driver===null&&o!==e.player.car&&(o.throttle=0,o.steer=0,o.handbrake=o.speed<20);continue}if(o.wrecked){o.throttle=0,o.steer=0;continue}o.ai.kind==="police"?this.drivePolice(o,t):this.driveCivilian(o,t)}for(let o of this.peds)this.updatePed(o,t)}blockingAhead(t,e){let i=Math.cos(t.angle),n=Math.sin(t.angle),s=1/0,a=null,o=(c,h,d,u)=>{let f=c-t.x,p=h-t.y,x=f*i+p*n;if(x<=0||x>e)return;let m=-f*n+p*i;Math.abs(m)>t.wid/2+d+4||x<s&&(s=x,a=u)};for(let c of this.cars)c!==t&&(Math.abs(c.x-t.x)>e+40||Math.abs(c.y-t.y)>e+40||o(c.x,c.y,c.wid/2,c));for(let c of this.peds)c.state!=="board"&&(Math.abs(c.x-t.x)>e||Math.abs(c.y-t.y)>e||o(c.x,c.y,c.r+4,c));let l=this.g.player;return l.car||o(l.ped.x,l.ped.y,l.ped.r+6,l.ped),{dist:s,who:a}}followLane(t,e){let i=t.ai,n=this.laneAt(i.from,i.to,0),s=this.world.nodes[i.from],a=(t.x-s.x)*n.dx+(t.y-s.y)*n.dy,o=46+t.speed*.26,l;if(a+o<n.len-28)l=this.laneAt(i.from,i.to,a+o);else{let f=a+o-(n.len-28);l=this.laneAt(i.to,i.next,28+f*.9)}a>n.len-18&&(i.from=i.to,i.to=i.next,i.next=this.chooseNext(i.from,i.to));let c=this.world.nodes[i.next],h=this.world.nodes[i.to],d=((c.x-h.x)*n.dx+(c.y-h.y)*n.dy)/(Math.abs(c.x-h.x)+Math.abs(c.y-h.y)||1),u=n.len-a;return{target:l,remain:u,turning:d<.5}}steerToward(t,e,i,n,s){let a=Math.atan2(i-t.y,e-t.x),o=Qi(a-t.angle);t.steer=St(o*2.4,-1,1);let l=t.fwdSpeed;l<n-10?t.throttle=St((n-l)/80,.25,1):l>n+25?t.throttle=-St((l-n)/160,.2,1):t.throttle=0}driveCivilian(t,e){let i=t.ai;if(i.reverse>0){i.reverse-=e,t.throttle=-.7,t.steer=i.revSteer||0,t.handbrake=!1;return}let{target:n,remain:s,turning:a}=this.followLane(t,e),o=i.cruise*(i.spook>0?1.5:1);i.spook>0&&(i.spook-=e),a&&s<140&&(o=Math.min(o,105)),i.ignore>0&&(i.ignore-=e);let l=this.blockingAhead(t,34+t.speed*.5);if(l.who&&i.ignore<=0){let c=l.dist-t.len/2-14,h=l.who.fwdSpeed!==void 0?Math.max(0,l.who.fwdSpeed):0;o=Math.min(o,c<=0?0:Math.max(0,Math.min(h,c*2.2))),t.speed<15&&(i.wait+=e,(l.who===this.g.player.car||l.who===this.g.player.ped)&&(i.honk-=e,i.honk<=0&&i.wait>1.4&&(i.honk=Ut.range(2.5,4.5),this.g.audio.horn(t.x,t.y,.5))),i.wait>3&&!(l.who instanceof xn)&&(i.ignore=1.6,i.wait=0))}else i.wait=Math.max(0,i.wait-e);t.handbrake=!1,this.steerToward(t,n.x,n.y,o,e),t.throttle>.2&&t.speed<8?(i.stuck+=e,i.stuck>2.2&&(i.stuck=0,i.reverse=.9,i.revSteer=-t.steer)):i.stuck=Math.max(0,i.stuck-e)}drivePolice(t,e){let i=t.ai,n=this.g,s=n.player;if(t.siren=!i.leaving,i.reverse>0){i.reverse-=e,t.throttle=-.8,t.steer=i.revSteer,t.handbrake=!1;return}if(i.leaving){i.anchored||this.anchorToRoad(t);let{target:g}=this.followLane(t,e);t.handbrake=!1,this.steerToward(t,g.x,g.y,200,e);return}let a=s.pos(),o=s.vel(),l=Math.hypot(a.x-t.x,a.y-t.y),c=St(l/500,0,.8),h=a.x+o.x*c,d=a.y+o.y*c,u=l<520&&this.world.lineOfSight(t.x,t.y,a.x,a.y);if(!u&&this.flowValid){let g=this.world.tracePath(this.flow,t.x,t.y,4),_=g[g.length-1];_&&(h=_.x,d=_.y)}let f=n.heat.stars,x=t.spec.maxSpeed*(.8+.05*f);u&&l<140&&(x=Math.max(140,s.speed()+60)),!s.car&&l<120&&(x=0);let m=Math.abs(Qi(Math.atan2(d-t.y,h-t.x)-t.angle));m>1.1&&!u&&(x=Math.min(x,160)),t.handbrake=m>1.4&&t.speed>200,this.steerToward(t,h,d,x,e),t.throttle>.2&&t.speed<12?(i.stuck+=e,i.stuck>1.1&&(i.stuck=0,i.reverse=.85,i.revSteer=-Math.sign(Qi(Math.atan2(d-t.y,h-t.x)-t.angle))||1)):i.stuck=Math.max(0,i.stuck-e*.5),l>1200&&!this.inView(t.x,t.y,120)?(i.lost+=e,i.lost>3&&(t.ai.leaving=!0)):i.lost=0}anchorToRoad(t){let e=this.world.nearestNode(t.x,t.y),i=Math.cos(t.angle),n=Math.sin(t.angle),s=e.links[0],a=-1/0;for(let o of e.links){let l=this.world.nodes[o],c=Math.hypot(l.x-e.x,l.y-e.y)||1,h=((l.x-e.x)*i+(l.y-e.y)*n)/c;h>a&&(a=h,s=o)}t.ai.from=e.id,t.ai.to=s,t.ai.next=this.chooseNext(e.id,s),t.ai.anchored=!0}updatePed(t,e){let i=t.ai;if(!i)return;if(t.timer-=e,t.state==="down"){if(t.move(0,0,e,3),this.world.resolveCircle(t,t.r),t.timer<=0&&t.keep){t.state="wait";return}t.timer<=0&&(t.state="flee",t.timer=2.5,t.fleeX=t.x-t.vx,t.fleeY=t.y-t.vy);return}if(t.state==="board"||t.state==="wait"||t.state==="boarding")return;let n=this.g.player,s=n.car&&n.car.speed>160?n.car:null;if(s&&Ke(s.x,s.y,t.x,t.y)<90*90&&t.state!=="flee"&&(t.state="flee",t.timer=1.8,t.fleeX=s.x,t.fleeY=s.y),t.state==="flee"){let d=t.x-t.fleeX,u=t.y-t.fleeY,f=Math.hypot(d,u)||1;if(t.move(d/f*130,u/f*130,e,8),this.world.resolveCircle(t,t.r),t.timer<=0){t.state="walk",i.returning=!0;let p=i.ring,x=1/0;for(let m=0;m<this.rings.length;m++){let g=this.rings[m],_=St(t.x,g.x,g.x+g.w),S=St(t.y,g.y,g.y+g.h),b=Ke(_,S,t.x,t.y);b<x&&(x=b,p=m)}i.ring=p,i.s=this.ringNearest(this.rings[p],t.x,t.y)}return}let a=this.rings[i.ring];if(i.returning){let d=this.ringPoint(a,i.s),u=d.x-t.x,f=d.y-t.y,p=Math.hypot(u,f);p<6?i.returning=!1:t.move(u/p*i.speed*1.4,f/p*i.speed*1.4,e),this.world.resolveCircle(t,t.r);return}i.s+=i.dir*i.speed*e;let o=this.ringPoint(a,i.s+i.dir*10),l=o.x-t.x,c=o.y-t.y,h=Math.hypot(l,c)||1;h>40&&(i.returning=!0,i.s=this.ringNearest(a,t.x,t.y)),t.move(l/h*i.speed,c/h*i.speed,e,6)}alarm(t,e,i){for(let n of this.peds)n.state==="walk"&&Ke(n.x,n.y,t,e)<i*i&&(n.state="flee",n.timer=1.6+Ut()*.8,n.fleeX=t,n.fleeY=e);for(let n of this.cars)n.ai&&n.ai.kind==="civ"&&Ke(n.x,n.y,t,e)<i*i&&(n.ai.spook=3)}nearestPoliceDist(t,e){let i=1/0;for(let n of this.cars)!n.isPolice||n.wrecked||n.ai.leaving||(i=Math.min(i,Math.hypot(n.x-t,n.y-e)));return i}};var Uf=3,vn=new Map;function ai(r,t,e,i,n,s){r.beginPath(),r.moveTo(t+s,e),r.lineTo(t+i-s,e),r.quadraticCurveTo(t+i,e,t+i,e+s),r.lineTo(t+i,e+n-s),r.quadraticCurveTo(t+i,e+n,t+i-s,e+n),r.lineTo(t+s,e+n),r.quadraticCurveTo(t,e+n,t,e+n-s),r.lineTo(t,e+s),r.quadraticCurveTo(t,e,t+s,e),r.closePath()}function Kl(r,t){let e=document.createElement("canvas");return e.width=Math.ceil(r),e.height=Math.ceil(t),e}function bs(r,t,e,i,n={}){let s=`${r}|${t}|${e}|${i}|${n.player?1:0}|${n.wrecked?1:0}`;if(vn.has(s))return vn.get(s);let a=Uf,o=6,l=Kl((t+o*2)*a,(e+o*2)*a),c=l.getContext("2d");c.scale(a,a),c.translate(o+t/2,o+e/2);let h=t/2,d=e/2,u=n.wrecked?H(v.ink,v.slate,.6):i,f=v.ink,p=n.wrecked?H(v.ink,v.slate,.3):H(v.ink,v.teal,.22),x=tt(v.mist,.22);c.fillStyle=v.ink;let m=h*.62;for(let D of[-1,1])for(let C of[-1,1])ai(c,D*m-4.5,C*d-(C>0?2.5:.5),9,3,1.2),c.fill();let g=r==="van"?4:6;ai(c,-h,-d,t,e,g),c.fillStyle=u,c.fill(),c.lineWidth=1.2,c.strokeStyle=f,c.stroke(),c.save(),ai(c,-h,-d,t,e,g),c.clip();let _=c.createLinearGradient(0,-d,0,d);_.addColorStop(0,tt(v.mist,.2)),_.addColorStop(.5,tt(v.mist,0)),_.addColorStop(1,tt(v.ink,.3)),c.fillStyle=_,c.fillRect(-h,-d,t,e),c.restore();let S,b,w,M;r==="van"?(S=h*.86,w=h*.58,M=-h*.92,b=-h*.95):r==="hatch"?(S=h*.5,w=h*.2,M=-h*.62,b=-h*.86):r==="coupe"?(S=h*.38,w=h*.02,M=-h*.42,b=-h*.7):(S=h*.44,w=h*.12,M=-h*.45,b=-h*.72);let y=d-3;c.beginPath(),c.moveTo(S,-y+2.5),c.lineTo(S,y-2.5),c.lineTo(w,y),c.lineTo(w,-y),c.closePath(),c.fillStyle=p,c.fill(),r!=="van"&&(c.beginPath(),c.moveTo(M,-y),c.lineTo(M,y),c.lineTo(b,y-2.5),c.lineTo(b,-y+2.5),c.closePath(),c.fillStyle=p,c.fill()),c.fillStyle=p,c.fillRect(M,-d+1.2,w-M,1.8),c.fillRect(M,d-3,w-M,1.8),ai(c,M,-y,w-M,y*2,2.5),c.fillStyle=u,c.fill(),c.fillStyle=tt(v.mist,.1),c.fillRect(M+1,-y+1,w-M-2,y*.8),c.fillStyle=x,c.beginPath(),c.moveTo(S-1,-y+4),c.lineTo(S-3.5,-y+4),c.lineTo(w+1,-1),c.lineTo(w+3,-1),c.closePath(),c.fill(),c.fillStyle=n.wrecked?H(v.slate,v.ink,.4):H(v.mist,v.amber,.2),ai(c,h-3.2,-d+2.2,2.6,4.2,1),c.fill(),ai(c,h-3.2,d-6.4,2.6,4.2,1),c.fill(),c.fillStyle=n.wrecked?H(v.slate,v.ink,.4):H(v.coral,v.ink,.15),c.fillRect(-h+.6,-d+2.2,2,4),c.fillRect(-h+.6,d-6.2,2,4),c.fillStyle=u,c.fillRect(w+2,-d-1.6,3,2),c.fillRect(w+2,d-.4,3,2),n.player&&!n.wrecked&&(c.fillStyle=tt(v.ink,.55),c.fillRect(w+1,-3.2,h-w-2,2),c.fillRect(w+1,1.2,h-w-2,2),c.fillRect(M,-3.2,w-M,2),c.fillRect(M,1.2,w-M,2)),r==="police"&&!n.wrecked&&(c.fillStyle=v.ink,c.fillRect(-h*.35,-d,h*.7,2.2),c.fillRect(-h*.35,d-2.2,h*.7,2.2),ai(c,-2.5,-y+1,5,y*2-2,1.5),c.fillStyle=H(v.ink,v.slate,.4),c.fill()),n.wrecked&&(c.fillStyle=tt(v.ink,.45),c.beginPath(),c.ellipse(h*.5,0,h*.35,d*.7,0,0,Math.PI*2),c.fill());let E={canvas:l,ox:o+t/2,oy:o+e/2,scale:a};return vn.set(s,E),E}function ga(r,t,e=1){let i=`light|${r}|${t}|${e}`;if(vn.has(i))return vn.get(i);let n=1,s=Kl(t*2*n,t*2*n),a=s.getContext("2d"),o=a.createRadialGradient(t,t,0,t,t,t);o.addColorStop(0,tt(r,.32*e)),o.addColorStop(.4,tt(r,.14*e)),o.addColorStop(1,tt(r,0)),a.fillStyle=o,a.fillRect(0,0,t*2,t*2);let l={canvas:s,r:t};return vn.set(i,l),l}function jh(){let r="headlight";if(vn.has(r))return vn.get(r);let t=170,e=70,i=Kl(t,e*2),n=i.getContext("2d"),s=n.createLinearGradient(0,0,t,0);s.addColorStop(0,tt(v.mist,.26)),s.addColorStop(1,tt(v.mist,0)),n.fillStyle=s,n.beginPath(),n.moveTo(0,e-9),n.lineTo(t,0),n.lineTo(t,e*2),n.lineTo(0,e+9),n.closePath(),n.fill();let a={canvas:i,oy:e};return vn.set(r,a),a}var ge=r=>`<path class="d" d="${r}"/>`,Jt=r=>`<path d="${r}"/>`,Ff={play:ge("M7 4.5 19.5 12 7 19.5z")+Jt("M7 4.5 19.5 12 7 19.5z"),pause:ge("M6 5h4v14H6zM14 5h4v14h-4z")+Jt("M6 5h4v14H6zM14 5h4v14h-4z"),wrench:ge("M15.5 3.5l4.9 2.8v3.4l-2.6 1.5-2.3-1.3-1.2 1.2-8.1 8.1-2.2-2.2 8.1-8.1 1.2-1.2-1.3-2.3z")+Jt("M15.5 3.5l4.9 2.8v3.4l-2.6 1.5-2.3-1.3-9.3 9.3-2.2-2.2 9.3-9.3-1.3-2.3z"),gear:ge("M9 3h6l1 2.6 2.6 1L21 9v6l-2.4 1.4-1 2.6L15 21H9l-1-2.6-2.6-1L3 15V9l2.4-1.4 1-2.6z")+Jt("M9 3h6l1 2.6 2.6 1L21 9v6l-2.4 1.4-1 2.6L15 21H9l-1-2.6-2.6-1L3 15V9l2.4-1.4 1-2.6z")+Jt("M10.5 9h3l1.5 1.5v3L13.5 15h-3L9 13.5v-3z"),help:ge("M6 4h12l2 2v9l-2 2h-7l-4 3.5V17H6l-2-2V6z")+Jt("M6 4h12l2 2v9l-2 2h-7l-4 3.5V17H6l-2-2V6z")+Jt("M10 8.6c.4-1 1.1-1.4 2-1.4 1.2 0 2 .7 2 1.7 0 1.5-2 1.6-2 3.1M12 14v.01"),music:ge("M9 6l10-2.5v3L9 9z")+Jt("M9 17.5V6l10-2.5v11.5M9 9l10-2.5")+ge("M4 15.5h5v4H4zM14 13.5h5v4h-5z")+Jt("M4 15.5h5v4H4zM14 13.5h5v4h-5z"),speaker:ge("M3.5 9h4L13 4.5v15L7.5 15h-4z")+Jt("M3.5 9h4L13 4.5v15L7.5 15h-4z")+Jt("M16 9.5l1.5 2.5-1.5 2.5M19 7l2.5 5-2.5 5"),touch:ge("M8.5 11V4.5h3V11l5.5 1 1.5 1.5-1 6.5-1.5 1.5H11l-5-5.5 1.5-1.5 1 .9")+Jt("M8.5 13.4V4.5h3V11l5.5 1 1.5 1.5-1 6.5-1.5 1.5H11l-5-5.5 1.5-1.5z"),beacon:ge("M7 11a5 5 0 0 1 10 0v5H7z")+Jt("M7 16v-5a5 5 0 0 1 10 0v5M4.5 16h15v3.5h-15zM12 2v2M4.2 5.2l1.4 1.4M19.8 5.2l-1.4 1.4"),cash:ge("M2.5 6.5h19v11h-19z")+Jt("M4.5 6.5h15l2 2v7l-2 2h-15l-2-2v-7z")+Jt("M10 9.5h4l1 1v3l-1 1h-4l-1-1v-3z"),rank:ge("M5 10l7-5 7 5v3l-7-5-7 5z")+Jt("M5 10l7-5 7 5v3l-7-5-7 5zM5 18l7-5 7 5"),clock:ge("M8 3.5h8L20.5 8v8L16 20.5H8L3.5 16V8z")+Jt("M8 3.5h8L20.5 8v8L16 20.5H8L3.5 16V8z")+Jt("M12 7.5V12l3 2"),box:ge("M3.5 7.5h17v12h-17z")+Jt("M5.5 4.5h13l2 3v12h-17v-12z")+Jt("M3.5 7.5h17M10 11.5h4"),person:ge("M9.5 3.5h5l1 1v4l-1 1h-5l-1-1v-4z")+Jt("M9.5 3.5h5l1 1v4l-1 1h-5l-1-1v-4zM4.5 20.5v-4l3-3h9l3 3v4"),bolt:ge("M13.5 2.5 5 13.5h6l-1.5 8 9-11.5h-6z")+Jt("M13.5 2.5 5 13.5h6l-1.5 8 9-11.5h-6z"),flag:ge("M6.5 4h12l-3 4.5 3 4.5h-12z")+Jt("M6.5 21.5V3M6.5 4h12l-3 4.5 3 4.5h-12"),car:ge("M4.5 12l2-5.5h11l2 5.5z")+Jt("M3.5 17.5V12l2.5-6h12l2.5 6v5.5zM3.5 12h17")+Jt("M6.5 17.5v2.5h3v-2.5M14.5 17.5v2.5h3v-2.5M6.5 14.5h2M15.5 14.5h2"),video:ge("M3 6h11l2 2v8l-2 2H3z")+Jt("M3 6h11l2 2v8l-2 2H3zM16 10.5l5-3v9l-5-3"),close:Jt("M6 6l12 12M18 6 6 18"),back:Jt("M14.5 5l-7 7 7 7"),next:Jt("M9.5 5l7 7-7 7"),check:Jt("M4.5 12.5l5 5L19.5 7"),home:ge("M4 11l8-6.5 8 6.5v9H4z")+Jt("M2.5 12 12 4.5l9.5 7.5M4.5 10.5V20h15v-9.5M10 20v-5h4v5"),shield:ge("M12 3l7.5 2.5v6c0 4.5-3 7.8-7.5 9.5-4.5-1.7-7.5-5-7.5-9.5v-6z")+Jt("M12 3l7.5 2.5v6c0 4.5-3 7.8-7.5 9.5-4.5-1.7-7.5-5-7.5-9.5v-6z")+Jt("M9 12l2 2 4-4"),tire:ge("M8.5 3h7L21 8.5v7L15.5 21h-7L3 15.5v-7z")+Jt("M8.5 3h7L21 8.5v7L15.5 21h-7L3 15.5v-7z")+Jt("M10.5 9h3L15 10.5v3L13.5 15h-3L9 13.5v-3zM12 3v3M12 18v3M3 12h3M18 12h3"),engine:ge("M6 9h10l2 2h2.5v5H18l-2 2.5H6z")+Jt("M6 9h10l2 2h2.5v5H18l-2 2.5H6zM6 12H3.5v3H6M9 9V6.5h5V9M9.5 4.5h4"),snow:Jt("M12 2.5v19M3.8 7.2l16.4 9.6M3.8 16.8l16.4-9.6M9.5 4l2.5 2.5L14.5 4M9.5 20l2.5-2.5 2.5 2.5M4 10.5l3.3.9-.9 3.3M20 13.5l-3.3-.9.9-3.3"),phone:ge("M7.5 2.5h9v19h-9z")+Jt("M9 2.5h6l1.5 1.5v16l-1.5 1.5H9L7.5 20V4zM7.5 6.5h9M7.5 16.5h9M11 19h2"),horn:ge("M3.5 9.5h3.5l8-5v15l-8-5H3.5z")+Jt("M3.5 9.5h3.5l8-5v15l-8-5H3.5zM18 9l2 3-2 3"),brake:Jt("M6.5 6l5.5 5.5L17.5 6M6.5 12.5 12 18l5.5-5.5"),drift:Jt("M4 17c2.5 0 4-3.5 7.5-3.5S16 17 20 15.5M4.5 10c2.5 0 3.5-3 6.5-3s4 2.7 7.5 2")+ge("M18 4.5h3v3.5h-3z"),reset:Jt("M5 12a7 7 0 1 0 2.1-5L4.5 9.5M4.5 4.5v5h5"),key:ge("M3 7h18v10H3z")+Jt("M5 7h14l2 2v6l-2 2H5l-2-2V9z")+Jt("M7 12h10"),pin:ge("M6 3h12l2 2v10l-8 6.5L4 15V5z")+Jt("M6 3h12l2 2v10l-8 6.5L4 15V5z")};function pe(r,t=""){let e=Ff[r]||"";return`<svg class="ico ${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" stroke-linejoin="miter" stroke-miterlimit="4" aria-hidden="true">${e}</svg>`}function es(r,t=""){return`<span class="tag ${t}"><svg class="tag-bg" viewBox="0 0 48 48" aria-hidden="true">
    <path class="tag-shape" d="M10 3h30l5 5v32l-5 5H10L3 38V10z"/>
    <path class="tag-edge" d="M10 3h30l5 5v32l-5 5H10L3 38V10z" fill="none"/>
    <circle class="tag-hole" cx="10.5" cy="10.5" r="2.6"/>
  </svg>${r?pe(r):""}</span>`}var Kh={box:["M5.5 4.5h13l2 3v12h-17v-12z","M3.5 7.5h17M10 11.5h4"],person:["M9.5 3.5h5l1 1v4l-1 1h-5l-1-1v-4z","M4.5 20.5v-4l3-3h9l3 3v4"],bolt:["M13.5 2.5 5 13.5h6l-1.5 8 9-11.5h-6z"],flag:["M6.5 21.5V3","M6.5 4h12l-3 4.5 3 4.5h-12"]};var pr=900,Ie=2*jt;function Dn(r,t,e){let i=ms(r),n=ms(t);return`rgb(${Math.round(ne(i[0],n[0],e))},${Math.round(ne(i[1],n[1],e))},${Math.round(ne(i[2],n[2],e))})`}var Ms=class{constructor(t,e){this.canvas=t,this.ctx=t.getContext("2d",{alpha:!1}),this.world=e,this.w=1,this.h=1,this.dpr=1,this.time=0,this.buildArchitecture(),this.buildSurfaces(),this.lampSprite=ga(v.amber,92,1),this.tealSprite=ga(v.teal,70,1.2),this.coralSprite=ga(v.coral,70,1.2),this.head=jh(),this.buildMinimap()}resize(t,e,i){this.w=t,this.h=e,this.dpr=i,this.canvas.width=Math.round(t*i),this.canvas.height=Math.round(e*i)}buildMinimap(){let e=document.createElement("canvas");e.width=Math.ceil(be*.1*2),e.height=Math.ceil(fi*.1*2);let i=e.getContext("2d");i.scale(.1*2,.1*2),i.fillStyle=Qt.grass,i.fillRect(0,0,be,fi),i.fillStyle=H(v.slate,v.mist,.35),i.fillRect(Ie,Ie,be-Ie*2,Pe-Ie),i.fillStyle=Qt.water,i.fillRect(Ie,Pe,be-Ie*2,fi-Pe);for(let s of this.world.piers)i.fillStyle=Qt.quay,i.fillRect(s.x,s.y,s.w,s.h);for(let s of this.world.blocks)i.fillStyle=s.type==="park"||s.type==="houses"?Qt.grass:H(v.ink,v.slate,.7),i.fillRect(s.x,s.y,s.w,s.h);i.fillStyle=H(v.ink,v.slate,.35);for(let s of this.world.buildings)i.fillRect(s.x,s.y,s.w,s.h);let n=this.world.garage;i.fillStyle=v.amber,i.fillRect(n.x-40,n.y-40,80,80),this.minimap={canvas:e,scale:.1*2}}draw(t,e){let i=this.ctx,n=t.camera,s=n.zoom,a=this.dpr;this.time=t.time,i.setTransform(1,0,0,1,0,0),i.fillStyle=Qt.grass,i.fillRect(0,0,this.canvas.width,this.canvas.height);let o=n.shakeX||0,l=n.shakeY||0;i.setTransform(s*a,0,0,s*a,(this.w/2-n.x*s+o)*a,(this.h/2-n.y*s+l)*a);let c=n.view;this.drawGround(i,c,t),this.drawSkids(i,t),this.drawMarkers(i,t,"ground"),this.drawRoute(i,t),this.drawBuildingShadows(i,c),this.drawEntities(i,t,e,c),this.drawLights(i,t,e,c),this.drawLampPosts(i,c,n),this.drawTrees(i,c,n),this.drawBuildings(i,c,n),this.drawCranes(i,c,n),this.drawParticles(i,t),this.drawMarkers(i,t,"top"),this.drawFloaters(i,t),i.setTransform(a,0,0,a,0,0),this.drawVignette(i,t),this.drawOffscreenArrow(i,t)}buildSurfaces(){let t=(n,s)=>{let a=document.createElement("canvas");return a.width=a.height=n,s(a.getContext("2d"),n),this.ctx.createPattern(a,"repeat")},e=Gi(4242);this.asphaltPat=t(256,(n,s)=>{n.fillStyle=Qt.asphalt,n.fillRect(0,0,s,s);for(let a=0;a<10;a++)n.fillStyle=tt(a%2?v.ink:v.slate,.12),n.beginPath(),n.arc(e()*s,e()*s,20+e()*40,0,kt),n.fill();for(let a=0;a<2600;a++){n.fillStyle=e()<.5?tt(v.mist,.03+e()*.05):tt(v.ink,.12+e()*.12);let o=e()<.85?1:2;n.fillRect(Math.floor(e()*s),Math.floor(e()*s),o,o)}}),this.grainPat=t(128,(n,s)=>{for(let a=0;a<900;a++)n.fillStyle=e()<.5?tt(v.mist,.025):tt(v.ink,.06),n.fillRect(Math.floor(e()*s),Math.floor(e()*s),1,1)});let i=this.world;this.wear=[];for(let n of i.segments){let s=i.nodes[n.a],a=i.nodes[n.b],o=s.y===a.y,l=Math.abs(o?a.x-s.x:a.y-s.y),c=Gi(n.id*977+13),h=(f,p)=>o?{x:Math.min(s.x,a.x)+f,y:s.y+p}:{x:s.x+p,y:Math.min(s.y,a.y)+f},d={horiz:o,x0:Math.min(s.x,a.x)-Ce/2,y0:Math.min(s.y,a.y)-Ce/2,x1:Math.max(s.x,a.x)+Ce/2,y1:Math.max(s.y,a.y)+Ce/2,dashes:[],cracks:[],patches:[],holes:[],oil:[],a:h(0,0),L:l,at:h},u=Ce/2+30;for(let f=u;f<l-u;f+=34){let p=16+c()*4,x=.22+c()*.3,m=c()<.22?.3+c()*.4:-1;d.dashes.push({t:f,len:p,alpha:x,chip:m})}for(let f=0,p=Math.floor(c()*3);f<p;f++){let x=60+c()*(l-120),m=(c()-.5)*60,g=[],_=0,S=m;for(let b=0;b<6;b++)g.push([x+_,S]),_+=6+c()*10,S+=(c()-.5)*10;d.cracks.push(g)}c()<.45&&d.patches.push({t:50+c()*(l-140),off:-30+c()*20,len:30+c()*50,wid:18+c()*22,tone:c()<.5}),c()<.6&&d.holes.push({t:70+c()*(l-140),off:(c()<.5?-1:1)*20});for(let f of[0,1])c()<.6&&d.oil.push({t:f?l-62-c()*20:62+c()*20,off:(f?1:-1)*20*(o?1:-1),rx:6+c()*6,ry:4+c()*3});this.wear.push(d)}}drawRoadWear(t,e){for(let i of this.wear)if(!(i.x0>e.x1||i.x1<e.x0||i.y0>e.y1||i.y1<e.y0)){t.fillStyle=tt(v.ink,.07);for(let n of[-27,-13,13,27]){let s=i.at(Ce/2,n);i.horiz?t.fillRect(s.x,s.y-3,i.L-Ce,6):t.fillRect(s.x-3,s.y,6,i.L-Ce)}for(let n of i.patches){let s=i.at(n.t,n.off),a=i.horiz?n.len:n.wid,o=i.horiz?n.wid:n.len;t.fillStyle=n.tone?tt(v.ink,.16):tt(v.slate,.35),t.fillRect(s.x,s.y,a,o),t.strokeStyle=tt(v.ink,.3),t.lineWidth=1,t.strokeRect(s.x+.5,s.y+.5,a-1,o-1)}t.strokeStyle=tt(v.ink,.45),t.lineWidth=1,t.beginPath();for(let n of i.cracks)n.forEach(([s,a],o)=>{let l=i.at(s,a);o?t.lineTo(l.x,l.y):t.moveTo(l.x,l.y)});t.stroke();for(let n of i.oil){let s=i.at(n.t,n.off);t.fillStyle=tt(v.ink,.22),t.beginPath(),t.ellipse(s.x,s.y,i.horiz?n.rx:n.ry,i.horiz?n.ry:n.rx,0,0,kt),t.fill(),t.fillStyle=tt(v.teal,.05),t.beginPath(),t.ellipse(s.x-1,s.y-1,(i.horiz?n.rx:n.ry)*.5,(i.horiz?n.ry:n.rx)*.5,0,0,kt),t.fill()}for(let n of i.holes){let s=i.at(n.t,n.off);t.fillStyle=tt(v.mist,.08),t.beginPath(),t.arc(s.x-.8,s.y-.8,7,0,kt),t.fill(),t.fillStyle=H(v.ink,v.slate,.55),t.beginPath(),t.arc(s.x,s.y,6.5,0,kt),t.fill(),t.strokeStyle=tt(v.ink,.5),t.beginPath(),t.moveTo(s.x-4,s.y-2),t.lineTo(s.x+4,s.y-2),t.moveTo(s.x-4,s.y+1.5),t.lineTo(s.x+4,s.y+1.5),t.stroke()}for(let n of i.dashes){t.fillStyle=tt(v.mist,n.alpha);let s=i.at(n.t,0);if(n.chip<0)i.horiz?t.fillRect(s.x,s.y-1,n.len,2):t.fillRect(s.x-1,s.y,2,n.len);else{let a=n.len*n.chip,o=n.len-a-3;i.horiz?(t.fillRect(s.x,s.y-1,a,2),t.fillRect(s.x+a+3,s.y-1,o,2)):(t.fillRect(s.x-1,s.y,2,a),t.fillRect(s.x-1,s.y+a+3,2,o))}}}}drawWater(t,e){let i=this.time,n=Pe,s=t.createLinearGradient(0,n,0,n+400);s.addColorStop(0,Qt.waterLight),s.addColorStop(.35,Qt.water),s.addColorStop(1,H(v.ink,v.teal,.1)),t.fillStyle=s,t.fillRect(Ie,n,be-Ie*2,fi-n+400),t.lineCap="round";for(let[a,o,l,c,h]of[[.5,.1,34,26,0],[.9,.06,22,14,2]]){t.strokeStyle=tt(v.teal,o*1.8),t.lineWidth=2,t.beginPath();let d=Math.max(n+14,Math.floor(e.y0/l)*l);for(let u=d;u<e.y1;u+=l)for(let f=Math.floor(e.x0/90)*90-90;f<e.x1+90;f+=90){let p=f*73856093^u*19349663,x=(p&63)+Math.sin(i*a+f*.013+u*.05+h)*16+i*a*10,m=f+x%90,g=Math.sin(i*a*2+p)*1.5;t.moveTo(m,u+g),t.quadraticCurveTo(m+c/2,u-3+g,m+c,u+g)}t.stroke()}t.globalCompositeOperation="lighter";for(let a of this.world.lamps)if(!(a.y<Pe-40||a.x<e.x0-40||a.x>e.x1+40))for(let o=0;o<7;o++){let l=Pe+10+o*11,c=(10-o)*1.6*(.7+.3*Math.sin(i*3+o*1.7+a.x));t.fillStyle=tt(v.amber,.16-o*.018),t.fillRect(a.x-c/2+Math.sin(i*2+o)*2,l,c,3)}t.globalCompositeOperation="source-over",t.strokeStyle=tt(v.mist,.22),t.lineWidth=1.5,t.beginPath();for(let a=Math.max(Ie,Math.floor(e.x0/18)*18);a<Math.min(be-Ie,e.x1);a+=18){let o=Pe+4+Math.sin(i*1.6+a*.09)*1.8;t.moveTo(a,o),t.lineTo(a+10,o+Math.sin(i*1.6+a*.09+1)*1.2)}t.stroke(),t.fillStyle=tt(v.ink,.35),t.fillRect(Ie,Pe,be-Ie*2,6),t.lineCap="butt"}drawLampPosts(t,e,i){for(let n of this.world.lamps){if(n.x<e.x0-40||n.x>e.x1+40||n.y<e.y0-40||n.y>e.y1+40)continue;let s=this.pz(n.x,n.y,30,i);t.fillStyle=tt(v.ink,.4),t.beginPath(),t.ellipse(s[0]+9,s[1]+9,5,3.5,Math.PI/4,0,kt),t.fill(),t.fillStyle=H(v.ink,v.slate,.55),t.beginPath(),t.ellipse(s[0],s[1],5.5,4,0,0,kt),t.fill(),t.fillStyle=H(v.amber,v.mist,.45),t.beginPath(),t.ellipse(s[0]+.5,s[1]+.8,3,2,0,0,kt),t.fill(),t.fillStyle=tt(v.mist,.35),t.fillRect(s[0]-3.5,s[1]-2.5,3,1)}}drawGround(t,e,i){let n=this.time;t.fillStyle=this.asphaltPat,t.fillRect(Math.max(Ie,e.x0-10),Math.max(Ie,e.y0-10),Math.min(be-Ie,e.x1+10)-Math.max(Ie,e.x0-10),Math.min(vs,e.y1+10)-Math.max(Ie,e.y0-10)),t.fillStyle=Qt.quay,t.fillRect(Ie,vs,be-Ie*2,Pe-vs),e.y1>Pe&&this.drawWater(t,e);for(let s of this.world.piers)if(!(s.x>e.x1||s.x+s.w<e.x0||s.y>e.y1)){t.fillStyle=Qt.quay,t.fillRect(s.x,s.y,s.w,s.h),t.strokeStyle=Qt.quayEdge,t.lineWidth=3,t.strokeRect(s.x+1.5,s.y-2,s.w-3,s.h+.5),t.strokeStyle=tt(v.ink,.25),t.lineWidth=1,t.beginPath();for(let a=s.y+16;a<s.y+s.h;a+=16)t.moveTo(s.x+4,a),t.lineTo(s.x+s.w-4,a);t.stroke()}t.fillStyle=Qt.quayEdge,t.fillRect(Ie,Pe-4,be-Ie*2,4);for(let s of this.world.ground)s.kind==="bollard"||s.kind==="fountain"||s.x>e.x1||s.x+s.w<e.x0||s.y>e.y1||s.y+s.h<e.y0||this.drawFeature(t,s);for(let s of this.world.ground)s.kind!=="bollard"&&s.kind!=="fountain"||s.x<e.x0-50||s.x>e.x1+50||s.y<e.y0-50||s.y>e.y1+50||this.drawFeature(t,s);this.drawRoadWear(t,e),t.fillStyle=this.grainPat,t.fillRect(e.x0,e.y0,e.x1-e.x0,e.y1-e.y0),this.drawMarkings(t,e)}drawFeature(t,e){switch(e.kind){case"sidewalk":{t.fillStyle=Qt.sidewalk,t.fillRect(e.x,e.y,e.w,e.h),t.strokeStyle=Qt.curb,t.lineWidth=2.5,t.strokeRect(e.x+1.25,e.y+1.25,e.w-2.5,e.h-2.5),t.strokeStyle=tt(v.ink,.12),t.lineWidth=1,t.beginPath();for(let i=e.x+20;i<e.x+e.w;i+=20)t.moveTo(i,e.y),t.lineTo(i,e.y+20),t.moveTo(i,e.y+e.h-20),t.lineTo(i,e.y+e.h);for(let i=e.y+20;i<e.y+e.h;i+=20)t.moveTo(e.x,i),t.lineTo(e.x+20,i),t.moveTo(e.x+e.w-20,i),t.lineTo(e.x+e.w,i);t.stroke();break}case"grass":t.fillStyle=Qt.grass,t.fillRect(e.x,e.y,e.w,e.h),t.fillStyle=tt(v.teal,.05);for(let i=e.y;i<e.y+e.h;i+=24)t.fillRect(e.x,i,e.w,12);break;case"path":t.fillStyle=H(v.slate,v.mist,.3),t.fillRect(e.x,e.y,e.w,e.h);break;case"pond":t.fillStyle=Qt.waterLight,ai(t,e.x,e.y,e.w,e.h,30),t.fill(),t.strokeStyle=Qt.curb,t.lineWidth=3,t.stroke();break;case"plaza":t.fillStyle=H(v.slate,v.mist,.17),t.fillRect(e.x,e.y,e.w,e.h),t.strokeStyle=tt(v.ink,.14),t.lineWidth=1,t.beginPath();for(let i=e.x+30;i<e.x+e.w;i+=30)t.moveTo(i,e.y),t.lineTo(i,e.y+e.h);for(let i=e.y+30;i<e.y+e.h;i+=30)t.moveTo(e.x,i),t.lineTo(e.x+e.w,i);t.stroke();break;case"concrete":t.fillStyle=H(v.slate,v.mist,.12),t.fillRect(e.x,e.y,e.w,e.h),t.strokeStyle=tt(v.ink,.18),t.lineWidth=1,t.beginPath();for(let i=e.x+80;i<e.x+e.w;i+=80)t.moveTo(i,e.y),t.lineTo(i,e.y+e.h);t.stroke();break;case"lot":t.fillStyle=Qt.lot,t.fillRect(e.x,e.y,e.w,e.h);break;case"stall":t.strokeStyle=Qt.marking,t.lineWidth=1.5,t.beginPath(),t.moveTo(e.x,e.y),t.lineTo(e.x,e.y+e.h),t.moveTo(e.x+e.w,e.y),t.lineTo(e.x+e.w,e.y+e.h),t.stroke();break;case"garagePad":{t.fillStyle=H(v.ink,v.amber,.12),t.fillRect(e.x,e.y,e.w,e.h),t.save(),t.beginPath(),t.rect(e.x,e.y,e.w,e.h),t.clip(),t.strokeStyle=tt(v.amber,.28),t.lineWidth=6,t.beginPath();for(let i=e.x-e.h;i<e.x+e.w;i+=22)t.moveTo(i,e.y+e.h),t.lineTo(i+e.h,e.y);t.stroke(),t.restore(),t.strokeStyle=v.amber,t.lineWidth=3,t.strokeRect(e.x+1.5,e.y+1.5,e.w-3,e.h-3);break}case"pool":t.fillStyle=H(v.teal,v.mist,.2),ai(t,e.x,e.y,e.w,e.h,4),t.fill(),t.strokeStyle=v.mist,t.lineWidth=1.5,t.stroke();break;case"fountain":{t.fillStyle=Qt.curb,t.beginPath(),t.arc(e.x,e.y,e.r,0,kt),t.fill(),t.fillStyle=Qt.waterLight,t.beginPath(),t.arc(e.x,e.y,e.r-5,0,kt),t.fill();let i=this.time*.8%1;t.strokeStyle=tt(v.mist,.35*(1-i)),t.lineWidth=2,t.beginPath(),t.arc(e.x,e.y,6+i*(e.r-10),0,kt),t.stroke(),t.fillStyle=tt(v.mist,.7),t.beginPath(),t.arc(e.x,e.y,4,0,kt),t.fill();break}case"bollard":t.fillStyle=tt(v.ink,.4),t.beginPath(),t.arc(e.x+2.5,e.y+2.5,3.5,0,kt),t.fill(),t.fillStyle=H(v.amber,v.ink,.35),t.beginPath(),t.arc(e.x,e.y,3.5,0,kt),t.fill();break;default:break}}drawMarkings(t,e){let i=this.world;t.fillStyle=tt(v.mist,.28);for(let n of i.nodes)if(!(n.x<e.x0-80||n.x>e.x1+80||n.y<e.y0-80||n.y>e.y1+80)&&!(n.links.length<3))for(let s of n.links){let a=i.nodes[s],o=Math.sign(a.x-n.x),l=Math.sign(a.y-n.y),c=n.x+o*(Ce/2+12),h=n.y+l*(Ce/2+12);for(let d=-3;d<=3;d++){let u=(n.id*31+s*17+d*7)%10/10;t.fillStyle=tt(v.mist,.14+u*.18);let f=u<.25?5:0;o!==0?t.fillRect(c-7,h+d*11-3,14-f,6):t.fillRect(c+d*11-3,h-7,6,14-f)}}t.fillStyle=Qt.markingAmber;for(let n=Math.max(Ie,Math.floor(e.x0/40)*40);n<Math.min(be-Ie,e.x1);n+=40)t.fillRect(n,vs+2,20,4)}drawSkids(t,e){let i=e.fx.skids;if(i.length){t.lineCap="round",t.lineWidth=3.2,t.strokeStyle=tt(v.ink,.32),t.beginPath();for(let n of i)t.moveTo(n.x0,n.y0),t.lineTo(n.x1,n.y1);t.stroke(),t.lineCap="butt"}}drawRoute(t,e){let i=e.route;if(!(!i||i.length<2)){t.lineJoin="round",t.lineCap="round",t.strokeStyle=tt(v.teal,.22),t.lineWidth=16,t.beginPath(),t.moveTo(i[0].x,i[0].y);for(let n=1;n<i.length;n++)t.lineTo(i[n].x,i[n].y);t.stroke(),t.strokeStyle=tt(v.teal,.75),t.lineWidth=4,t.setLineDash([2,16]),t.lineDashOffset=-this.time*40,t.stroke(),t.setLineDash([]),t.lineCap="butt"}}drawMarkers(t,e,i){let n=this.time;for(let s of e.markers){let a=s.color||v.teal;if(i==="ground"){let o=n*1.2%1;t.fillStyle=tt(a,.14),t.beginPath(),t.arc(s.x,s.y,s.r,0,kt),t.fill(),t.strokeStyle=tt(a,.9),t.lineWidth=3,t.setLineDash([10,8]),t.lineDashOffset=-n*20,t.beginPath(),t.arc(s.x,s.y,s.r,0,kt),t.stroke(),t.setLineDash([]),t.strokeStyle=tt(a,.5*(1-o)),t.lineWidth=2,t.beginPath(),t.arc(s.x,s.y,s.r*(.4+o*.6),0,kt),t.stroke()}else s.icon&&this.drawTagPin(t,s.x,s.y,a,s.icon,Math.sin(n*2.6)*3)}}tagPath(t,e){let i=e/48,n=(a,o)=>[(a-24)*i,(o-24)*i],s=[[10,3],[40,3],[45,8],[45,40],[40,45],[10,45],[3,38],[3,10]];t.beginPath(),s.forEach(([a,o],l)=>{let[c,h]=n(a,o);l?t.lineTo(c,h):t.moveTo(c,h)}),t.closePath()}drawTagPin(t,e,i,n,s,a){let l=52+a;t.strokeStyle=tt(v.ink,.45),t.lineWidth=3,t.beginPath(),t.moveTo(e,i),t.lineTo(e+16,i+10),t.stroke(),t.fillStyle=tt(v.ink,.45),t.save(),t.translate(e+22,i+14),this.tagPath(t,38*.9),t.fill(),t.restore(),t.strokeStyle=H(v.mist,v.slate,.4),t.lineWidth=2,t.beginPath(),t.moveTo(e,i),t.lineTo(e,i-l+38/2),t.stroke(),t.save(),t.translate(e,i-l),t.rotate(Math.sin(this.time*1.8)*.06),this.tagPath(t,38),t.fillStyle=n,t.fill(),t.lineWidth=2,t.strokeStyle=v.ink,t.stroke(),t.save(),t.clip(),t.fillStyle=tt(v.mist,.22),t.fillRect(-38/2,-38/2,38,38*.22),t.restore();let c=38/48;t.fillStyle=v.ink,t.beginPath(),t.arc((10.5-24)*c,(10.5-24)*c,2.6*c+.6,0,kt),t.fill(),this.drawPinIcon(t,s,1.5,1.5,.72),t.restore()}drawPinIcon(t,e,i,n,s=.7){let a=Kh[e];if(a){this._pinPaths||(this._pinPaths={}),this._pinPaths[e]||(this._pinPaths[e]=a.map(o=>new Path2D(o))),t.save(),t.translate(i,n),t.scale(s,s),t.translate(-12,-12),t.strokeStyle=v.ink,t.lineWidth=2.4,t.lineCap="square",t.lineJoin="miter";for(let o of this._pinPaths[e])t.stroke(o);t.restore()}}drawBuildingShadows(t,e){t.fillStyle=Qt.shadow,t.beginPath();for(let i of this.world.buildings){let n=Math.min(70,i.height*.28);i.x>e.x1+20||i.x+i.w+n<e.x0-20||i.y>e.y1+20||i.y+i.h+n<e.y0-20||(t.moveTo(i.x,i.y),t.lineTo(i.x+i.w,i.y),t.lineTo(i.x+i.w+n,i.y+n),t.lineTo(i.x+i.w+n,i.y+i.h+n),t.lineTo(i.x+n,i.y+i.h+n),t.lineTo(i.x,i.y+i.h),t.closePath())}t.fill()}drawEntities(t,e,i,n){let s=e.player;for(let a of e.traffic.peds)a.x<n.x0-20||a.x>n.x1+20||a.y<n.y0-20||a.y>n.y1+20||this.drawPed(t,a,i);!s.car&&s.ped&&this.drawPed(t,s.ped,i,!0);for(let a of e.traffic.cars)a.x<n.x0-60||a.x>n.x1+60||a.y<n.y0-60||a.y>n.y1+60||this.drawCar(t,a,i,a===s.car||a===s.ownCar)}drawCar(t,e,i,n){let s=ne(e.px,e.x,i),a=ne(e.py,e.y,i),o=e.angle-e.pangle;o>Math.PI&&(o-=kt),o<-Math.PI&&(o+=kt);let l=e.pangle+o*i,c=bs(e.type,e.len,e.wid,e.color,{player:n&&e.type!=="police",wrecked:e.wrecked});if(t.save(),t.translate(s,a),t.rotate(l),t.fillStyle=Qt.shadow,ai(t,-e.len/2+3,-e.wid/2+3,e.len,e.wid,6),t.fill(),t.drawImage(c.canvas,-c.ox,-c.oy,c.canvas.width/c.scale,c.canvas.height/c.scale),e.braking&&!e.wrecked&&(t.fillStyle=v.coral,t.fillRect(-e.len/2-1,-e.wid/2+2,3,4.5),t.fillRect(-e.len/2-1,e.wid/2-6.5,3,4.5)),!e.wrecked&&e.healthFrac<.6&&(t.fillStyle=`rgba(15,18,32,${(.6-e.healthFrac)*.6})`,t.beginPath(),t.ellipse(e.len*.3,0,e.len*.18,e.wid*.35,0,0,kt),t.fill()),e.isPolice&&!e.wrecked&&e.siren){let h=Math.floor(e.sirenPhase*6)%2===0;t.fillStyle=h?v.coral:tt(v.coral,.25),t.fillRect(-2.5,-e.wid/2+3,5,e.wid/2-3),t.fillStyle=h?tt(v.teal,.25):v.teal,t.fillRect(-2.5,0,5,e.wid/2-3)}t.restore()}drawPed(t,e,i,n){let s=ne(e.px,e.x,i),a=ne(e.py,e.y,i);if(t.save(),t.translate(s,a),e.state==="down"){t.rotate(e.angle),t.fillStyle=Qt.shadow,t.beginPath(),t.ellipse(2,2,10,6,0,0,kt),t.fill(),t.fillStyle=e.color,t.beginPath(),t.ellipse(0,0,9,5.5,0,0,kt),t.fill(),t.fillStyle=e.skin,t.beginPath(),t.arc(9,0,3.5,0,kt),t.fill(),t.restore();return}t.rotate(e.angle);let o=Math.sin(e.walkPhase)*Math.min(1,e.speed/40)*4;t.fillStyle=Qt.shadow,t.beginPath(),t.arc(2,2,7.5,0,kt),t.fill(),t.fillStyle=H(v.ink,v.slate,.3),t.beginPath(),t.ellipse(o,-3,3,2,0,0,kt),t.ellipse(-o,3,3,2,0,0,kt),t.fill(),t.fillStyle=n?v.amber:e.color,t.beginPath(),t.ellipse(0,0,4.5,7.5,0,0,kt),t.fill(),t.strokeStyle=tt(v.ink,.6),t.lineWidth=1,t.stroke(),t.fillStyle=e.skin,t.beginPath(),t.arc(.5,0,3.6,0,kt),t.fill(),t.fillStyle=H(v.ink,v.slate,.2),t.beginPath(),t.arc(-.4,0,3.6,Math.PI*.5,Math.PI*1.5),t.fill(),t.restore(),n&&(t.strokeStyle=tt(v.amber,.8),t.lineWidth=2,t.beginPath(),t.arc(s,a,13+Math.sin(this.time*5)*1.5,0,kt),t.stroke())}drawLights(t,e,i,n){t.globalCompositeOperation="lighter";let s=this.lampSprite;for(let o of this.world.lamps)o.x<n.x0-s.r||o.x>n.x1+s.r||o.y<n.y0-s.r||o.y>n.y1+s.r||t.drawImage(s.canvas,o.x-s.r,o.y-s.r);let a=this.head;for(let o of e.traffic.cars){if(o.x<n.x0-200||o.x>n.x1+200||o.y<n.y0-200||o.y>n.y1+200||o.wrecked)continue;let l=ne(o.px,o.x,i),c=ne(o.py,o.y,i);if((o.driver!==null||o===e.player.car)&&(t.save(),t.translate(l,c),t.rotate(o.angle),t.globalAlpha=o===e.player.car?1:.7,t.drawImage(a.canvas,o.len/2-2,-a.oy),t.restore(),t.globalAlpha=1),o.isPolice&&o.siren){let d=Math.floor(o.sirenPhase*6)%2===0?this.coralSprite:this.tealSprite;t.drawImage(d.canvas,l-d.r,c-d.r)}}t.globalCompositeOperation="source-over"}drawTrees(t,e,i){for(let n of this.world.trees){if(n.x<e.x0-40||n.x>e.x1+40||n.y<e.y0-40||n.y>e.y1+40)continue;let s=34/(pr-34),a=(n.x-i.x)*s,o=(n.y-i.y)*s;t.fillStyle=Qt.shadow,t.beginPath(),t.arc(n.x+6,n.y+6,n.r,0,kt),t.fill(),t.fillStyle=Qt.tree,t.beginPath(),t.arc(n.x+a,n.y+o,n.r,0,kt),t.fill(),t.fillStyle=Qt.treeLight,t.beginPath(),t.arc(n.x+a-n.r*.25,n.y+o-n.r*.25,n.r*.62,0,kt),t.fill(),t.fillStyle=tt(v.mist,.08+n.shade*.05),t.beginPath(),t.arc(n.x+a-n.r*.38,n.y+o-n.r*.38,n.r*.28,0,kt),t.fill()}}buildArchitecture(){let t=[v.amber,v.teal,v.coral];for(let e of this.world.buildings){let i=(e.detail+1)*7919,n=()=>(i=i*16807%2147483647,(i-1)/2147483646),s=x=>({roof:x,lit:Dn(x,v.ink,.3),dark:Dn(x,v.ink,.56),rim:Dn(x,v.mist,.2),well:Dn(x,v.ink,.14)}),a={x:e.x,y:e.y,w:e.w,h:e.h,z0:0,z1:e.height,...s(e.roof),windows:!0,parapet:e.kind!=="container"&&e.kind!=="house"};if(e.parts=[a],e.props=[],e.awning=null,e.kind==="container"){a.windows=!1,a.roof=Qt.container[e.container||0],Object.assign(a,s(a.roof));continue}e.kind==="house"&&(a.windows=!0,e.chimney=n()<.7);let o=a;if(e.kind==="tower"&&e.height>170&&e.w>70&&e.h>70){let x=e.height>250?2:1,m=e.height*(x===2?.55:.68);a.z1=m;let g={x:e.x,y:e.y,w:e.w,h:e.h};for(let _=0;_<x;_++){let S=g.w*(.1+n()*.08),b=g.h*(.1+n()*.08);g={x:g.x+S,y:g.y+b,w:g.w-S*2,h:g.h-b*2};let w=_===x-1?e.height:m+(e.height-m)*.55,M=_===0?Dn(e.roof,v.mist,.06):Dn(e.roof,v.ink,.06),y={...g,z0:m,z1:w,...s(M),windows:!0,parapet:!0};e.parts.push(y),o=y,m=w}}let l=o,c=l.w*l.h,h=l.z1;e.helipad=e.kind==="tower"&&e.parts.length>1&&e.detail%2===0&&l.w>50&&l.h>50;let d=e.helipad?{x:l.x+l.w*.15,y:l.y+l.h*.15,w:l.w*.7,h:l.h*.7}:null,u=(x,m)=>{for(let g=0;g<8;g++){let _={x:l.x+6+n()*Math.max(1,l.w-x-12),y:l.y+6+n()*Math.max(1,l.h-m-12)},S=d&&_.x<d.x+d.w&&_.x+x>d.x&&_.y<d.y+d.h&&_.y+m>d.y,b=e.props.some(w=>w.w&&_.x<w.x+w.w+3&&_.x+x>w.x-3&&_.y<w.y+w.h+3&&_.y+m>w.y-3);if(!S&&!b)return _}return null},f=(x,m)=>x&&e.props.push({...m,x:x.x,y:x.y});if(e.roofMarks=[],e.kind==="row"||e.kind==="hall"||e.kind==="tower"){let x=1+Math.floor(n()*3);for(let m=0;m<x;m++){let g=n()<.45?"sky":n()<.6?"patch":"hatch",_=g==="hatch"?7:10+n()*16,S=g==="hatch"?7:8+n()*12,b=u(_,S);b&&e.roofMarks.push({kind:g,x:b.x,y:b.y,w:_,h:S,z:l.z1})}}if(e.kind!=="house"&&e.kind!=="booth"&&e.kind!=="garage"&&e.kind!=="hall"&&c>1800){if(n()<.85){let m=16+n()*10,g=12+n()*8;f(u(m,g),{type:"box",w:m,h:g,z0:h,z1:h+12+n()*6,...s(Dn(l.roof,v.mist,.12))})}if((e.kind==="row"||e.kind==="tower")&&n()<.45){let m=u(16,16);m&&e.props.push({type:"tank",x:m.x+8,y:m.y+8,w:16,h:16,r:7+n()*2,z0:h,z1:h+16})}let x=Math.min(4,Math.floor(c/2200));for(let m=0;m<x;m++)f(u(13,10),{type:"ac",w:13,h:10,z0:h,z1:h+5,...s(H(v.slate,v.mist,.42))});if(e.kind==="row"&&l.w>60&&n()<.3){let m=l.w>=l.h,g=Math.min(70,(m?l.w:l.h)*.7),_=t[Math.floor(n()*3)];e.props.push({type:"board",x:m?l.x+(l.w-g)/2:l.x+l.w*.5,y:m?l.y+l.h*.5:l.y+(l.h-g)/2,w:m?g:3,h:m?3:g,z0:h+8,z1:h+30,roof:H(v.slate,v.ink,.3),lit:_,dark:_,face:_})}if(e.kind==="warehouse")for(let m=l.x+20;m<l.x+l.w-24;m+=46)e.props.push({type:"vent",x:m,y:l.y+l.h*.5-5,w:18,h:10,z0:h,z1:h+4,...s(H(v.slate,v.mist,.35))})}let p=this.world.blocks.find(x=>e.x>=x.x&&e.x<=x.x+x.w&&e.y>=x.y&&e.y<=x.y+x.h);if(p&&e.kind!=="booth"&&e.kind!=="garage"){let x=e.y-p.y,m=p.y+p.h-(e.y+e.h),g=e.x-p.x,_=p.x+p.w-(e.x+e.w),S=Math.min(x,m,g,_),b=S===m?"s":S===x?"n":S===g?"w":"e",w=b==="n"||b==="s"?e.w:e.h;if(w>34){let M=Math.min(w-12,e.kind==="house"?14:22+n()*14),y=6+n()*(w-M-12),E=e.kind==="house"?H(v.slate,v.mist,.3):t[Math.floor(n()*3)];e.awning={side:b,t0:y,len:M,depth:e.kind==="house"?5:8,color:E,stripe:Dn(E,v.ink,.35)}}}}}drawBuildings(t,e,i){let n=[];for(let s of this.world.buildings){let a=Math.min(.45,s.height/(pr-s.height)),o=Math.max(Math.abs(s.x-i.x),Math.abs(s.x+s.w-i.x))*a+40,l=Math.max(Math.abs(s.y-i.y),Math.abs(s.y+s.h-i.y))*a+40;s.x-o>e.x1||s.x+s.w+o<e.x0||s.y-l>e.y1||s.y+s.h+l<e.y0||n.push(s)}n.sort((s,a)=>s.height-a.height);for(let s of n){s.awning&&this.drawAwning(t,s,i);for(let a=0;a<s.parts.length;a++)this.drawPrism(t,s,s.parts[a],i,a===0);this.drawRoofDetail(t,s,i)}}pz(t,e,i,n){let s=Math.min(.45,i/(pr-i));return[t+(t-n.x)*s,e+(e-n.y)*s]}drawPrism(t,e,i,n,s){let a=(g,_,S)=>this.pz(g,_,S,n),o=i.x,l=i.y,c=i.x+i.w,h=i.y+i.h,d=(g,_,S,b)=>{t.beginPath(),t.moveTo(g[0],g[1]),t.lineTo(_[0],_[1]),t.lineTo(S[0],S[1]),t.lineTo(b[0],b[1]),t.closePath(),t.fill()},u=[];n.y<l&&u.push(["n",c,l,o,l,!0]),n.y>h&&u.push(["s",o,h,c,h,!1]),n.x<o&&u.push(["w",o,l,o,h,!0]),n.x>c&&u.push(["e",c,h,c,l,!1]);for(let g of u){let _=a(g[1],g[2],i.z0),S=a(g[3],g[4],i.z0),b=a(g[1],g[2],i.z1),w=a(g[3],g[4],i.z1);if(t.fillStyle=g[5]?i.lit:i.dark,d(_,S,w,b),i.face){this.drawBillboardFace(t,_,S,w,b,i.face);continue}i.windows&&i.z1-i.z0>20&&this.drawFacade(t,e,i,g,_,S,w,b,s),t.strokeStyle=g[5]?tt(v.mist,.1):tt(v.ink,.25),t.lineWidth=1,t.beginPath(),t.moveTo(b[0],b[1]),t.lineTo(w[0],w[1]),t.stroke()}let f=a(o,l,i.z1),p=a(c,h,i.z1),x=p[0]-f[0],m=p[1]-f[1];if(t.fillStyle=i.roof,t.fillRect(f[0],f[1],x,m),i.parapet&&x>14&&m>14){t.fillStyle=i.well,t.fillRect(f[0]+3,f[1]+3,x-3*2,m-3*2),t.fillStyle=tt(v.ink,.22),t.fillRect(f[0]+3,f[1]+3,x-3*2,3),t.fillRect(f[0]+3,f[1]+3+3,3,m-3*2-3),t.strokeStyle=tt(v.ink,.1),t.lineWidth=1,t.beginPath();let _=14;if(x>m)for(let S=f[0]+3+_;S<p[0]-3;S+=_)t.moveTo(S,f[1]+3),t.lineTo(S,p[1]-3);else for(let S=f[1]+3+_;S<p[1]-3;S+=_)t.moveTo(f[0]+3,S),t.lineTo(p[0]-3,S);t.stroke()}if(i.parapet&&x>30&&m>30){t.fillStyle=tt(v.ink,.16);for(let g=f[0]+8;g<p[0]-4;g+=8)t.fillRect(g,f[1],1,3),t.fillRect(g,p[1]-3,1,3)}t.lineWidth=1.5,t.strokeStyle=i.rim,t.beginPath(),t.moveTo(f[0]+.75,p[1]),t.lineTo(f[0]+.75,f[1]+.75),t.lineTo(p[0],f[1]+.75),t.stroke(),t.strokeStyle=tt(v.ink,.4),t.beginPath(),t.moveTo(p[0]-.75,f[1]),t.lineTo(p[0]-.75,p[1]-.75),t.lineTo(f[0],p[1]-.75),t.stroke()}drawFacade(t,e,i,n,s,a,o,l,c){let h=Math.hypot(n[3]-n[1],n[4]-n[2]),d=e.kind==="house",u=d?15:e.kind==="warehouse"?30:13,f=Math.floor((i.z1-i.z0)/u),p=d?16:e.kind==="warehouse"?22:11,x=Math.floor(h/p);if(f<1||x<1)return;let m=(I,U)=>{let R=s[0]+(a[0]-s[0])*I,z=s[1]+(a[1]-s[1])*I,O=l[0]+(o[0]-l[0])*I,J=l[1]+(o[1]-l[1])*I;return[R+(O-R)*U,z+(J-z)*U]},g=(I,U,R,z)=>{let O=m(I,R),J=m(U,R),G=m(U,z),W=m(I,z);t.moveTo(O[0],O[1]),t.lineTo(J[0],J[1]),t.lineTo(G[0],G[1]),t.lineTo(W[0],W[1]),t.closePath()},_=e.detail*9301+n[0].charCodeAt(0)*49297+Math.round(i.z0),S=()=>(_=(_*9301+49297)%233280,_/233280),b=i.z1-i.z0,w=e.kind==="warehouse"?.15:e.district==="downtown"?.38:.28,M=e.district==="downtown"&&e.detail%3===0,y=H(v.ink,v.slate,.45),E=c&&e.awning&&e.awning.side===n[0]&&!d&&e.kind!=="warehouse",D=E?1:0;t.strokeStyle=tt(v.ink,.18),t.lineWidth=1,t.beginPath();for(let I=1;I<f;I++){let U=I*u/b,R=m(0,U),z=m(1,U);t.moveTo(R[0],R[1]),t.lineTo(z[0],z[1])}t.stroke();let C=new Path2D,k=new Path2D,N=t;for(let I=D;I<f;I++){let U=(I*u+u*.28)/b,R=(I*u+u*.78)/b,z=0,O=!1;for(let J=0;J<x;J++){z<=0&&(O=S()<w,z=1+Math.floor(S()*3)),z--;let G=(J+.2)/x,W=(J+.8)/x,K=O?C:k,st=m(G,U),Tt=m(W,U),$=m(W,R),lt=m(G,R);K.moveTo(st[0],st[1]),K.lineTo(Tt[0],Tt[1]),K.lineTo($[0],$[1]),K.lineTo(lt[0],lt[1]),K.closePath()}}if(N.fillStyle=y,N.fill(k),N.fillStyle=M?Qt.windowCool:Qt.window,N.fill(C),E){let I=e.awning,U=2/b,R=(u-2)/b;t.fillStyle=tt(v.amber,.55),t.beginPath(),g(.06,.94,U,R),t.fill(),t.fillStyle=tt(v.mist,.75),t.beginPath();let z=this.awningU(e,n,I.t0+I.len*.35,h),O=this.awningU(e,n,I.t0+I.len*.65,h);g(Math.min(z,O),Math.max(z,O),0,R),t.fill()}else if(c&&e.awning&&e.awning.side===n[0]){let I=e.awning,U=this.awningU(e,n,I.t0+I.len*.3,h),R=this.awningU(e,n,I.t0+I.len*.7,h);t.fillStyle=tt(v.amber,.7),t.beginPath(),g(Math.min(U,R),Math.max(U,R),0,Math.min(.9,11/b)),t.fill()}}awningU(t,e,i,n){let s=e[0]==="n"||e[0]==="e",a=i/n;return s?1-a:a}drawBillboardFace(t,e,i,n,s,a){let o=(c,h)=>[e[0]+(i[0]-e[0])*c+(s[0]-e[0])*h,e[1]+(i[1]-e[1])*c+(s[1]-e[1])*h];t.fillStyle=v.ink,t.beginPath();let l=[o(0,0),o(1,0),o(1,1),o(0,1)];t.moveTo(l[0][0],l[0][1]);for(let c of l)t.lineTo(c[0],c[1]);t.fill(),t.fillStyle=a,t.globalAlpha=.85,t.beginPath(),l=[o(.06,.15),o(.94,.15),o(.94,.85),o(.06,.85)],t.moveTo(l[0][0],l[0][1]);for(let c of l)t.lineTo(c[0],c[1]);t.fill(),t.globalAlpha=1,t.fillStyle=v.ink;for(let[c,h]of[[.14,.42],[.5,.6],[.66,.86]]){t.beginPath(),l=[o(c,.4),o(h,.4),o(h,.62),o(c,.62)],t.moveTo(l[0][0],l[0][1]);for(let d of l)t.lineTo(d[0],d[1]);t.fill()}}drawAwning(t,e,i){let n=e.awning,s=9,a,o,l,c;n.side==="s"?(a=e.x+n.t0,o=e.y+e.h,l=n.len,c=n.depth):n.side==="n"?(a=e.x+n.t0,o=e.y-n.depth,l=n.len,c=n.depth):n.side==="w"?(a=e.x-n.depth,o=e.y+n.t0,l=n.depth,c=n.len):(a=e.x+e.w,o=e.y+n.t0,l=n.depth,c=n.len),t.fillStyle=Qt.shadow,t.fillRect(a+4,o+4,l,c);let h=this.pz(a,o,s,i),d=this.pz(a+l,o+c,s,i);t.fillStyle=n.color,t.fillRect(h[0],h[1],d[0]-h[0],d[1]-h[1]),t.fillStyle=n.stripe;let u=n.side==="n"||n.side==="s",f=Math.max(2,Math.round((u?l:c)/6));for(let p=0;p<f;p+=2)u?t.fillRect(h[0]+(d[0]-h[0])*p/f,h[1],(d[0]-h[0])/f,d[1]-h[1]):t.fillRect(h[0],h[1]+(d[1]-h[1])*p/f,d[0]-h[0],(d[1]-h[1])/f);t.strokeStyle=tt(v.ink,.45),t.lineWidth=1,t.strokeRect(h[0]+.5,h[1]+.5,d[0]-h[0]-1,d[1]-h[1]-1)}drawProps(t,e,i){for(let n of e.props){let a=(n.z1-n.z0)*.45;if(n.type==="tank"){let d=this.pz(n.x,n.y,n.z0,i),u=this.pz(n.x,n.y,n.z1,i),f=Math.min(.45,n.z0/(pr-n.z0)),p=n.r*(1+f);t.fillStyle=tt(v.ink,.35),t.beginPath(),t.arc(d[0]+a,d[1]+a,p,0,kt),t.fill(),t.strokeStyle=H(v.ink,v.slate,.5),t.lineWidth=1.5,t.beginPath();for(let[m,g]of[[-.7,-.7],[.7,-.7],[-.7,.7],[.7,.7]])t.moveTo(d[0]+m*p,d[1]+g*p),t.lineTo(d[0]+(u[0]-d[0])*.5+m*p,d[1]+(u[1]-d[1])*.5+g*p);t.stroke();let x=[d[0]+(u[0]-d[0])*.45,d[1]+(u[1]-d[1])*.45];t.strokeStyle=H(v.amber,v.ink,.62),t.lineWidth=p*2,t.lineCap="round",t.beginPath(),t.moveTo(x[0],x[1]),t.lineTo(u[0],u[1]),t.stroke(),t.lineCap="butt",t.fillStyle=H(v.amber,v.ink,.45),t.beginPath(),t.arc(u[0],u[1],p,0,kt),t.fill(),t.strokeStyle=tt(v.ink,.35),t.lineWidth=1,t.beginPath(),t.arc(u[0],u[1],p*.6,0,kt),t.stroke(),t.fillStyle=tt(v.mist,.16),t.beginPath(),t.arc(u[0]-p*.3,u[1]-p*.3,p*.4,0,kt),t.fill();continue}let o=this.pz(n.x,n.y,n.z0,i),l=this.pz(n.x+n.w,n.y+n.h,n.z0,i);t.fillStyle=tt(v.ink,.35),t.beginPath(),t.moveTo(o[0],o[1]),t.lineTo(l[0],o[1]),t.lineTo(l[0]+a,o[1]+a),t.lineTo(l[0]+a,l[1]+a),t.lineTo(o[0]+a,l[1]+a),t.lineTo(o[0],l[1]),t.closePath(),t.fill(),this.drawPrism(t,e,{...n,windows:!1,parapet:!1,well:n.roof,rim:n.rim||tt(v.mist,.3)},i,!1);let c=this.pz(n.x,n.y,n.z1,i),h=this.pz(n.x+n.w,n.y+n.h,n.z1,i);if(n.type==="ac")t.strokeStyle=tt(v.ink,.5),t.lineWidth=1,t.beginPath(),t.arc((c[0]+h[0])/2,(c[1]+h[1])/2,Math.min(h[0]-c[0],h[1]-c[1])*.34,0,kt),t.stroke();else if(n.type==="box")t.fillStyle=tt(v.ink,.3),t.fillRect(c[0]+3,c[1]+3,(h[0]-c[0])*.35,h[1]-c[1]-6);else if(n.type==="vent"){t.fillStyle=tt(v.ink,.35);for(let d=1;d<4;d++)t.fillRect(c[0]+(h[0]-c[0])*d/4-.5,c[1]+1,1,h[1]-c[1]-2)}}}drawRoofDetail(t,e,i){let n=e.parts[e.parts.length-1],s=this.pz(n.x,n.y,n.z1,i),a=this.pz(n.x+n.w,n.y+n.h,n.z1,i),o=s[0],l=s[1],c=a[0]-s[0],h=a[1]-s[1],d=e.detail;switch(e.kind){case"container":{t.strokeStyle=tt(v.ink,.3),t.lineWidth=1,t.beginPath();for(let u=o+4;u<o+c-2;u+=4)t.moveTo(u,l+1.5),t.lineTo(u,l+h-1.5);t.stroke(),t.fillStyle=tt(v.mist,.12),t.fillRect(o+1,l+1,c-2,2),t.fillStyle=tt(v.ink,.45);for(let[u,f]of[[o,l],[o+c-3,l],[o,l+h-3],[o+c-3,l+h-3]])t.fillRect(u,f,3,3);break}case"tower":{if(e.helipad){let f=o+c/2,p=l+h/2,x=Math.min(c,h)*.32;t.fillStyle=H(v.slate,v.ink,.35),t.beginPath(),t.arc(f,p,x,0,kt),t.fill(),t.strokeStyle=tt(v.amber,.85),t.lineWidth=2,t.setLineDash([5,4]),t.stroke(),t.setLineDash([]),t.strokeStyle=tt(v.mist,.75),t.lineWidth=2.5,t.beginPath();let m=x*.38;t.moveTo(f-m,p-m),t.lineTo(f-m,p+m),t.moveTo(f+m,p-m),t.lineTo(f+m,p+m),t.moveTo(f-m,p),t.lineTo(f+m,p),t.stroke()}let u=Math.sin(this.time*2.4+d)>.55;t.fillStyle=u?v.coral:tt(v.coral,.25),t.beginPath(),t.arc(o+5,l+5,2.2,0,kt),t.arc(o+c-5,l+h-5,2.2,0,kt),t.fill();break}case"hall":{t.fillStyle=tt(v.teal,.18);for(let u=o+12;u<o+c-18;u+=24)t.fillRect(u,l+10,12,h-20);t.strokeStyle=tt(v.ink,.3),t.lineWidth=1;for(let u=o+12;u<o+c-18;u+=24)t.strokeRect(u+.5,l+10.5,11,h-21);break}case"garage":{t.fillStyle=tt(v.ink,.2);for(let f=l+8;f<l+h-6;f+=9)t.fillRect(o+6,f,c-12,3);let u=Math.min(150,c-16);t.fillStyle=tt(v.ink,.55),t.fillRect(o+c/2-u/2+4,l+h/2-15,u,34),t.fillStyle=v.ink,t.fillRect(o+c/2-u/2,l+h/2-19,u,34),t.strokeStyle=v.amber,t.lineWidth=2,t.strokeRect(o+c/2-u/2+3,l+h/2-16,u-6,28),t.fillStyle=v.amber,t.font='800 20px "QR Display", sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText("JUNO'S GARAGE",o+c/2,l+h/2-1);break}case"warehouse":{t.strokeStyle=tt(v.ink,.2),t.lineWidth=1.5,t.beginPath();for(let u=o+8;u<o+c;u+=8)t.moveTo(u,l+3),t.lineTo(u,l+h-3);t.stroke(),t.fillStyle=tt(v.teal,.14),t.fillRect(o+6,l+h*.22,c-12,h*.1);break}case"house":{let u=c>h;if(t.fillStyle=tt(v.ink,.18),u?t.fillRect(o,l+h/2,c,h/2):t.fillRect(o+c/2,l,c/2,h),t.strokeStyle=tt(v.ink,.12),t.lineWidth=1,t.beginPath(),u)for(let f=l+4;f<l+h;f+=4)t.moveTo(o+2,f),t.lineTo(o+c-2,f);else for(let f=o+4;f<o+c;f+=4)t.moveTo(f,l+2),t.lineTo(f,l+h-2);if(t.stroke(),t.strokeStyle=tt(v.mist,.25),t.lineWidth=2,t.beginPath(),u?(t.moveTo(o+h/2,l+h/2),t.lineTo(o+c-h/2,l+h/2)):(t.moveTo(o+c/2,l+c/2),t.lineTo(o+c/2,l+h-c/2)),t.stroke(),e.chimney){let f=o+c*.72,p=l+h*.25;t.fillStyle=tt(v.ink,.35),t.fillRect(f+3,p+3,7,7),t.fillStyle=H(v.coral,v.ink,.5),t.fillRect(f,p,7,7),t.fillStyle=v.ink,t.fillRect(f+2,p+2,3,3)}break}case"booth":t.fillStyle=tt(v.amber,.6),t.fillRect(o+3,l+3,c-6,3);break;default:break}if(e.roofMarks&&e.roofMarks.length)for(let u of e.roofMarks){let f=this.pz(u.x,u.y,u.z,i),p=this.pz(u.x+u.w,u.y+u.h,u.z,i),x=p[0]-f[0],m=p[1]-f[1];u.kind==="sky"?(t.fillStyle=tt(v.ink,.35),t.fillRect(f[0]+2,f[1]+2,x,m),t.fillStyle=H(v.teal,v.ink,.55),t.fillRect(f[0],f[1],x,m),t.fillStyle=tt(v.mist,.18),t.fillRect(f[0]+1,f[1]+1,x*.4,m-2),t.strokeStyle=H(v.slate,v.mist,.35),t.lineWidth=1,t.strokeRect(f[0]+.5,f[1]+.5,x-1,m-1),t.beginPath(),t.moveTo(f[0]+x/2,f[1]),t.lineTo(f[0]+x/2,f[1]+m),t.stroke()):u.kind==="patch"?(t.fillStyle=tt(v.ink,.12),t.fillRect(f[0],f[1],x,m),t.strokeStyle=tt(v.ink,.18),t.lineWidth=1,t.strokeRect(f[0]+.5,f[1]+.5,x-1,m-1)):(t.fillStyle=tt(v.ink,.3),t.fillRect(f[0]+1.5,f[1]+1.5,x,m),t.fillStyle=H(v.slate,v.mist,.3),t.fillRect(f[0],f[1],x,m),t.fillStyle=tt(v.ink,.35),t.fillRect(f[0]+2,f[1]+2,x-4,m-4))}e.props.length&&this.drawProps(t,e,i)}drawCranes(t,e,i){for(let n of this.world.cranes){let a=150/(pr-150),o=n.x-n.w/2,l=n.x+n.w/2,c=n.y-n.span/2,h=n.y+n.span/2;if(o>e.x1+200||l<e.x0-200||c>e.y1+200||h<e.y0-200)continue;let d=(M,y)=>[M+(M-i.x)*a,y+(y-i.y)*a],u=[[o,c],[o,h],[l,c],[l,h]];t.strokeStyle=H(v.amber,v.ink,.25),t.lineWidth=6,t.beginPath();for(let[M,y]of u){let[E,D]=d(M,y);t.moveTo(M,y),t.lineTo(E,D)}t.stroke();let f=d(o,c),p=d(o,h),x=d(l,c),m=d(l,h);t.strokeStyle=v.amber,t.lineWidth=9,t.beginPath(),t.moveTo(f[0],f[1]),t.lineTo(x[0],x[1]),t.moveTo(p[0],p[1]),t.lineTo(m[0],m[1]),t.stroke();let g=(Math.sin(this.time*.25+n.phase)+1)/2,_=ne(f[0],x[0],g),S=ne(f[1],x[1],g),b=ne(p[0],m[0],g),w=ne(p[1],m[1],g);t.strokeStyle=H(v.amber,v.ink,.1),t.lineWidth=12,t.beginPath(),t.moveTo(_,S),t.lineTo(b,w),t.stroke(),t.fillStyle=v.ink,t.fillRect((_+b)/2-10,(S+w)/2-8,20,16)}}drawParticles(t,e){for(let i of e.fx.parts){let n=i.t/i.life;t.globalAlpha=St(1-n,0,1)*(i.alpha||1),t.fillStyle=i.color,i.kind==="smoke"?(t.beginPath(),t.arc(i.x,i.y,i.size*(.6+n*1.6),0,kt),t.fill()):i.kind==="spark"?(t.strokeStyle=i.color,t.lineWidth=2,t.beginPath(),t.moveTo(i.x,i.y),t.lineTo(i.x-i.vx*.03,i.y-i.vy*.03),t.stroke()):i.kind==="ring"?(t.strokeStyle=i.color,t.lineWidth=3*(1-n),t.beginPath(),t.arc(i.x,i.y,i.size*(.3+n),0,kt),t.stroke()):(t.save(),t.translate(i.x,i.y),t.rotate(i.rot||0),t.fillRect(-i.size/2,-i.size/4,i.size,i.size/2),t.restore())}t.globalAlpha=1}drawFloaters(t,e){t.textAlign="center",t.textBaseline="middle";let i=e.camera.zoom;for(let n of e.fx.floaters){let s=n.t/n.life,a=s<.15?.6+s/.15*.4:1;t.globalAlpha=St((1-s)*2,0,1);let o=(n.size||18)/Math.max(.7,i)*a;t.font=`800 ${o*1.2}px "QR Display", sans-serif`,t.lineWidth=o*.22,t.strokeStyle=v.ink,t.lineJoin="round";let l=n.y-s*40;t.strokeText(n.text,n.x,l),t.fillStyle=n.color,t.fillText(n.text,n.x,l)}t.globalAlpha=1}drawVignette(t,e){let i=this.w,n=this.h;if(!this.vig||this.vig.w!==i||this.vig.h!==n){let a=t.createRadialGradient(i/2,n/2,Math.min(i,n)*.35,i/2,n/2,Math.max(i,n)*.75);a.addColorStop(0,"rgba(15,18,32,0)"),a.addColorStop(1,"rgba(15,18,32,0.55)"),this.vig={w:i,h:n,g:a}}t.fillStyle=this.vig.g,t.fillRect(0,0,i,n);let s=e.fx.flash;if(s.a>.01&&(t.fillStyle=tt(s.color,s.a),t.fillRect(0,0,i,n)),e.heat.stars>0&&e.state==="playing"){let a=.08+.06*Math.sin(this.time*6),o=t.createLinearGradient(0,0,0,n);o.addColorStop(0,tt(v.coral,a)),o.addColorStop(.12,tt(v.coral,0)),o.addColorStop(.88,tt(v.coral,0)),o.addColorStop(1,tt(v.coral,a)),t.fillStyle=o,t.fillRect(0,0,i,n)}}drawOffscreenArrow(t,e,i){let n=e.target;if(!n||e.state!=="playing")return;let s=e.camera,a=(n.x-s.x)*s.zoom+this.w/2,o=(n.y-s.y)*s.zoom+this.h/2;i&&([a,o]=i(n.x,n.y));let l=56,c=Math.min(this.h*.3,120),h=Math.max(96,this.h*.2);if(a>l&&a<this.w-l&&o>c&&o<this.h-h)return;let d=this.w/2,u=(c+this.h-h)/2,f=Math.atan2(o-u,a-d),p=this.w/2-l,x=(this.h-h-c)/2,m=Math.min(p/Math.abs(Math.cos(f)||1e-6),x/Math.abs(Math.sin(f)||1e-6)),g=d+Math.cos(f)*m,_=u+Math.sin(f)*m,S=n.color||v.teal;t.save(),t.translate(g,_),t.save(),t.translate(3,4),this.tagPath(t,40),t.fillStyle=tt(v.ink,.5),t.fill(),t.restore(),this.tagPath(t,40),t.fillStyle=H(v.ink,v.slate,.55),t.fill(),t.strokeStyle=S,t.lineWidth=2,t.stroke(),t.rotate(f),t.fillStyle=S,t.beginPath(),t.moveTo(11,0),t.lineTo(-3,-9),t.lineTo(-3,-4),t.lineTo(-9,-4),t.lineTo(-9,4),t.lineTo(-3,4),t.lineTo(-3,9),t.closePath(),t.fill(),t.restore();let b=Math.hypot(n.x-e.player.pos().x,n.y-e.player.pos().y),w=b>=1e3?`${(b/1e3).toFixed(1)} KM`:`${Math.round(b/10)*10} M`;t.font='800 15px "QR Display", sans-serif',t.textAlign="center",t.textBaseline="middle";let M=g-Math.cos(f)*44,y=_-Math.sin(f)*36,E=t.measureText(w).width+14;t.fillStyle=tt(v.ink,.82),ai(t,M-E/2,y-10,E,20,4),t.fill(),t.fillStyle=v.mist,t.fillText(w,M,y+1)}drawMinimap(t,e,i){let n=this.minimap,s=n.scale,a=i.player.pos(),o=900,l=e/o;t.setTransform(1,0,0,1,0,0),t.clearRect(0,0,t.canvas.width,t.canvas.height);let c=t.canvas.width/e;t.setTransform(c,0,0,c,0,0),t.save(),ai(t,0,0,e,e,12),t.clip(),t.fillStyle=Qt.grass,t.fillRect(0,0,e,e);let h=(a.x-o/2)*s,d=(a.y-o/2)*s;t.imageSmoothingEnabled=!0,t.drawImage(n.canvas,h,d,o*s,o*s,0,0,e,e);let u=(p,x)=>[(p-a.x)*l+e/2,(x-a.y)*l+e/2];if(i.route&&i.route.length>1){t.strokeStyle=v.teal,t.lineWidth=3,t.lineJoin="round",t.beginPath();let[p,x]=u(i.route[0].x,i.route[0].y);t.moveTo(p,x);for(let m=1;m<i.route.length;m++){let[g,_]=u(i.route[m].x,i.route[m].y);t.lineTo(g,_)}t.stroke()}for(let p of i.traffic.cars){if(!p.isPolice||p.wrecked)continue;let[x,m]=u(p.x,p.y);if(x<-4||m<-4||x>e+4||m>e+4)continue;let g=Math.floor(p.sirenPhase*6)%2===0;t.fillStyle=g?v.coral:v.mist,t.beginPath(),t.arc(x,m,3.5,0,kt),t.fill()}{let p=this.world.garage,[x,m]=u(p.x,p.y);x=St(x,8,e-8),m=St(m,8,e-8),t.fillStyle=v.ink,ai(t,x-7,m-7,14,14,3),t.fill(),t.strokeStyle=v.amber,t.lineWidth=1.5,t.stroke(),t.strokeStyle=v.amber,t.beginPath(),t.moveTo(x-3,m+3),t.lineTo(x+2,m-2),t.stroke()}if(i.target){let[p,x]=u(i.target.x,i.target.y),m=p>8&&x>8&&p<e-8&&x<e-8;p=St(p,8,e-8),x=St(x,8,e-8),t.fillStyle=i.target.color||v.teal,t.strokeStyle=v.ink,t.lineWidth=2,t.beginPath(),t.arc(p,x,m?6:5,0,kt),t.fill(),t.stroke()}let f=i.player.heading();t.save(),t.translate(e/2,e/2),t.rotate(f),t.fillStyle=v.amber,t.strokeStyle=v.ink,t.lineWidth=2,t.beginPath(),t.moveTo(8,0),t.lineTo(-6,-6),t.lineTo(-3,0),t.lineTo(-6,6),t.closePath(),t.fill(),t.stroke(),t.restore(),t.restore(),t.strokeStyle=tt(v.mist,.18),t.lineWidth=1.5,ai(t,.75,.75,e-1.5,e-1.5,12),t.stroke()}};var Ro="188";var Du=0,kc=1,Nu=2;var Kr=1,Uu=2,ir=3,Wn=0,Ye=1,ui=2,ls=0,nr=1,$i=2,Dc=3,Nc=4,Fu=5;var cs=100,Ou=101,Bu=102,zu=103,Gu=104,Vu=200,Hu=201,Wu=202,qu=203,Uc=204,Fc=205,Xu=206,$u=207,Yu=208,Ju=209,Zu=210,ju=211,Ku=212,Qu=213,td=214,Za=0,ja=1,Ka=2,Vs=3,Qa=4,to=5,Hs=6,eo=7,Co=0,ed=1,id=2,Oi=0,Oc=1,Bc=2,zc=3,Gc=4,Vc=5,Hc=6,Wc=7;var qc=300,Cn=301,qn=302,Qr=303,ta=304,Ws=1e3,sn=1001,io=1002,Le=1003,Po=1004;var Xc=1005;var $e=1006,nd=1007;var Yi=1008;var gi=1009,$c=1010,Yc=1011,sr=1012,Io=1013,Ji=1014,Ei=1015,Zi=1016,Lo=1017,ko=1018,hs=1020,Jc=35902,Zc=35899,jc=1021,Kc=1022,ji=1023,an=1026,un=1027,Do=1028,No=1029,Xn=1030,Uo=1031;var Fo=1033,ea=33776,ia=33777,na=33778,sa=33779,Oo=35840,Bo=35841,zo=35842,Go=35843,Vo=36196,Ho=37492,Wo=37496,qo=37488,Xo=37489,ra=37490,$o=37491,Yo=37808,Jo=37809,Zo=37810,jo=37811,Ko=37812,Qo=37813,tl=37814,el=37815,il=37816,nl=37817,sl=37818,rl=37819,al=37820,ol=37821,ll=36492,cl=36494,hl=36495,ul=36283,dl=36284,aa=36285,fl=36286;var wr=2300,no=2301,Ya=2302,wc=2303,Tc=2400,Ac=2401,Ec=2402;var sd=3200;var pl=0,rd=1,Pn="",Ge="srgb",Tr="srgb-linear",Ar="linear",ue="srgb";var Ja=7680;var ad=519,od=512,ld=513,cd=514,Qc=515,hd=516,ud=517,th=518,eh=519,ih=35044,oa=35048;var nh="300 es",Ui=2e3,qs=2001;function Of(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}var Bf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array!="undefined"&&(Bf.Float16Array=Float16Array);function zf(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function Er(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function dd(){let r=Er("canvas");return r.style.display="block",r}var Qh={},Xs=null;function Rr(...r){let t="THREE."+r.shift();Xs&&Xs("log",t,...r)}function fd(r){let t=r[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=r[1];e&&e.isStackTrace?r[0]+=" "+e.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function Ht(...r){r=fd(r);let t="THREE."+r.shift();if(Xs)Xs("warn",t,...r);else{let e=r[0];e&&e.isStackTrace}}function Ot(...r){r=fd(r);let t="THREE."+r.shift();if(Xs)Xs("error",t,...r);else{let e=r[0];e&&e.isStackTrace}}function rn(...r){let t=r.join(" ");t in Qh||(Qh[t]=!0,Ht(...r))}function pd(r,t,e){return new Promise(function(i,n){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:n();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}var md={[Za]:Za,[Ka]:Hs,[Qa]:Qa,[Vs]:to,[ja]:ja,[Hs]:Ka,[eo]:eo,[to]:Vs},on=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let s=n.indexOf(e);s!==-1&&n.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let s=0,a=n.length;s<a;s++)n[s].call(this,t);t.target=null}}},Qe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ql=Math.PI/180,so=180/Math.PI;function us(){let r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Qe[r&255]+Qe[r>>8&255]+Qe[r>>16&255]+Qe[r>>24&255]+"-"+Qe[t&255]+Qe[t>>8&255]+"-"+Qe[t>>16&15|64]+Qe[t>>24&255]+"-"+Qe[e&63|128]+Qe[e>>8&255]+"-"+Qe[e>>16&255]+Qe[e>>24&255]+Qe[i&255]+Qe[i>>8&255]+Qe[i>>16&255]+Qe[i>>24&255]).toLowerCase()}function ae(r,t,e){return Math.max(t,Math.min(e,r))}function Gf(r,t){return(r%t+t)%t}function tc(r,t,e){return(1-e)*r+e*t}function ml(r){return Math.pow(2,Math.floor(Math.log2(r)))}function gl(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function gd(r,t){if(t.constructor===Float32Array||typeof Float16Array!="undefined"&&t.constructor===Float16Array)return r;let e=gl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/e,-1)}function yd(r,t){if(t.constructor===Float32Array||typeof Float16Array!="undefined"&&t.constructor===Float16Array)return r;let e=gl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*e)}var lh=class lh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ae(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*i-a*n+t.x,this.y=s*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};lh.prototype.isVector2=!0;var Bt=lh,ln=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,s,a,o){let l=i[n+0],c=i[n+1],h=i[n+2],d=i[n+3],u=s[a+0],f=s[a+1],p=s[a+2],x=s[a+3];if(d!==x||l!==u||c!==f||h!==p){let m=l*u+c*f+h*p+d*x;m<0&&(u=-u,f=-f,p=-p,x=-x,m=-m);let g=1-o;if(m<.9995){let _=Math.acos(m),S=Math.sin(_);g=Math.sin(g*_)/S,o=Math.sin(o*_)/S,l=l*g+u*o,c=c*g+f*o,h=h*g+p*o,d=d*g+x*o}else{l=l*g+u*o,c=c*g+f*o,h=h*g+p*o,d=d*g+x*o;let _=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=_,c*=_,h*=_,d*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,n,s,a){let o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],d=s[a],u=s[a+1],f=s[a+2],p=s[a+3];return t[e]=o*p+h*d+l*f-c*u,t[e+1]=l*p+h*u+c*d-o*f,t[e+2]=c*p+h*f+o*u-l*d,t[e+3]=h*p-o*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,s=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),d=o(s/2),u=l(i/2),f=l(n/2),p=l(s/2);switch(a){case"XYZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"YZX":this._x=u*h*d+c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d-u*f*p;break;case"XZY":this._x=u*h*d-c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d+u*f*p;break;default:Ht("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],s=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=i+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(a-n)*f}else if(i>o&&i>d){let f=2*Math.sqrt(1+i-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(n+a)/f,this._z=(s+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-i-d);this._w=(s-c)/f,this._x=(n+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-i-o);this._w=(a-n)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ae(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,s=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+n*c-s*l,this._y=n*h+a*l+s*o-i*c,this._z=s*h+a*c+i*l-n*o,this._w=a*h-i*o-n*l-s*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,s=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,n=-n,s=-s,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ch=class ch{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(tu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(tu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*n,this.y=s[1]*e+s[4]*i+s[7]*n,this.z=s[2]*e+s[5]*i+s[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,s=t.elements,a=1/(s[3]*e+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*n+s[12])*a,this.y=(s[1]*e+s[5]*i+s[9]*n+s[13])*a,this.z=(s[2]*e+s[6]*i+s[10]*n+s[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,s=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*n-o*i),h=2*(o*e-s*n),d=2*(s*i-a*e);return this.x=e+l*c+a*d-o*h,this.y=i+l*h+o*c-s*d,this.z=n+l*d+s*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*n,this.y=s[1]*e+s[5]*i+s[9]*n,this.z=s[2]*e+s[6]*i+s[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,s=t.z,a=e.x,o=e.y,l=e.z;return this.x=n*l-s*o,this.y=s*a-i*l,this.z=i*o-n*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ec.copy(this).projectOnVector(t),this.sub(ec)}reflect(t){return this.sub(ec.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ae(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};ch.prototype.isVector3=!0;var V=ch,ec=new V,tu=new ln,hh=class hh{constructor(t,e,i,n,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,a,o,l,c)}set(t,e,i,n,s,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=n,h[2]=o,h[3]=e,h[4]=s,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],f=i[5],p=i[8],x=n[0],m=n[3],g=n[6],_=n[1],S=n[4],b=n[7],w=n[2],M=n[5],y=n[8];return s[0]=a*x+o*_+l*w,s[3]=a*m+o*S+l*M,s[6]=a*g+o*b+l*y,s[1]=c*x+h*_+d*w,s[4]=c*m+h*S+d*M,s[7]=c*g+h*b+d*y,s[2]=u*x+f*_+p*w,s[5]=u*m+f*S+p*M,s[8]=u*g+f*b+p*y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*s*h+i*o*l+n*s*c-n*a*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*s,f=c*s-a*l,p=e*d+i*u+n*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=d*x,t[1]=(n*c-h*i)*x,t[2]=(o*i-n*a)*x,t[3]=u*x,t[4]=(h*e-n*l)*x,t[5]=(n*s-o*e)*x,t[6]=f*x,t[7]=(i*l-c*e)*x,t[8]=(a*e-i*s)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-n*c,n*l,-n*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return rn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ic.makeScale(t,e)),this}rotate(t){return rn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ic.makeRotation(-t)),this}translate(t,e){return rn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ic.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};hh.prototype.isMatrix3=!0;var qt=hh,ic=new qt,eu=new qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),iu=new qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Vf(){let r={enabled:!0,workingColorSpace:Tr,spaces:{},convert:function(n,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===ue&&(n.r=Tn(n.r),n.g=Tn(n.g),n.b=Tn(n.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[s].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ue&&(n.r=Gs(n.r),n.g=Gs(n.g),n.b=Gs(n.b))),n},workingToColorSpace:function(n,s){return this.convert(n,this.workingColorSpace,s)},colorSpaceToWorking:function(n,s){return this.convert(n,s,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Pn?Ar:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,s=this.workingColorSpace){return n.fromArray(this.spaces[s].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,s,a){return n.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return r.define({[Tr]:{primaries:t,whitePoint:i,transfer:Ar,toXYZ:eu,fromXYZ:iu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ge},outputColorSpaceConfig:{drawingBufferColorSpace:Ge}},[Ge]:{primaries:t,whitePoint:i,transfer:ue,toXYZ:eu,fromXYZ:iu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ge}}}),r}var re=Vf();function Tn(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Gs(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var Ss,ro=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Ss===void 0&&(Ss=Er("canvas")),Ss.width=t.width,Ss.height=t.height;let n=Ss.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=Ss}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=Er("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),s=n.data;for(let a=0;a<s.length;a++)s[a]=Tn(s[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Tn(e[i]/255)*255):e[i]=Tn(e[i]);return{data:e,width:t.width,height:t.height}}else return Ht("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Hf=0,$s=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Hf++}),this.uuid=us(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement!="undefined"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame!="undefined"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?s.push(nc(n[a].image)):s.push(nc(n[a]))}else s=nc(n);i.url=s}return e||(t.images[this.uuid]=i),i}};function nc(r){return typeof HTMLImageElement!="undefined"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&r instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&r instanceof ImageBitmap?ro.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(Ht("Texture: Unable to serialize Texture."),{})}var Wf=0,sc=new V,ci=class r extends on{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,i=sn,n=sn,s=$e,a=Yi,o=ji,l=gi,c=r.DEFAULT_ANISOTROPY,h=Pn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wf++}),this.uuid=us(),this.name="",this.source=new $s(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Bt(0,0),this.repeat=new Bt(1,1),this.center=new Bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(sc).x}get height(){return this.source.getSize(sc).y}get depth(){return this.source.getSize(sc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Ht(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Ht(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==qc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ws:t.x=t.x-Math.floor(t.x);break;case sn:t.x=t.x<0?0:1;break;case io:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ws:t.y=t.y-Math.floor(t.y);break;case sn:t.y=t.y<0?0:1;break;case io:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ci.DEFAULT_IMAGE=null;ci.DEFAULT_MAPPING=qc;ci.DEFAULT_ANISOTROPY=1;var uh=class uh{constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*s,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*s,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*s,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ae(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,n,s,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,b=(f+1)/2,w=(g+1)/2,M=(h+u)/4,y=(d+x)/4,E=(p+m)/4;return S>b&&S>w?S<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(S),n=M/i,s=y/i):b>w?b<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(b),i=M/n,s=E/n):w<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(w),i=y/s,n=E/s),this.set(i,n,s,e),this}let _=Math.sqrt((m-p)*(m-p)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(m-p)/_,this.y=(d-x)/_,this.z=(u-h)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this.w=ae(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this.w=ae(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};uh.prototype.isVector4=!0;var Se=uh,ao=class extends on{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$e,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Se(0,0,t,e),this.scissorTest=!1,this.viewport=new Se(0,0,t,e),this.textures=[];let n=i.count;for(let s=0;s<n;s++)this.textures[s]=new ci({width:t,height:e,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:$e,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++){let o=this.textures[s],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let n=this._depthTexture;this.textures.length===0&&n!==null&&n.renderTarget===this&&(n.image.width=t,n.image.height=e,n.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new $s(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},wi=class extends ao{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Cr=class extends ci{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Le,this.minFilter=Le,this.wrapR=sn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var oo=class extends ci{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Le,this.minFilter=Le,this.wrapR=sn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Eo=class Eo{constructor(t,e,i,n,s,a,o,l,c,h,d,u,f,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,a,o,l,c,h,d,u,f,p,x,m)}set(t,e,i,n,s,a,o,l,c,h,d,u,f,p,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=n,g[1]=s,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=u,g[3]=f,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Eo().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,n=1/ws.setFromMatrixColumn(t,0).length(),s=1/ws.setFromMatrixColumn(t,1).length(),a=1/ws.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,s=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(s),d=Math.sin(s);if(t.order==="XYZ"){let u=a*h,f=a*d,p=o*h,x=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+p*c,e[5]=u-x*c,e[9]=-o*l,e[2]=x-u*c,e[6]=p+f*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,p=c*h,x=c*d;e[0]=u+x*o,e[4]=p*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-p,e[6]=x+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,p=c*h,x=c*d;e[0]=u-x*o,e[4]=-a*d,e[8]=p+f*o,e[1]=f+p*o,e[5]=a*h,e[9]=x-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,f=a*d,p=o*h,x=o*d;e[0]=l*h,e[4]=p*c-f,e[8]=u*c+x,e[1]=l*d,e[5]=x*c+u,e[9]=f*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,f=a*c,p=o*l,x=o*c;e[0]=l*h,e[4]=x-u*d,e[8]=p*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*d+p,e[10]=u-x*d}else if(t.order==="XZY"){let u=a*l,f=a*c,p=o*l,x=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+x,e[5]=a*h,e[9]=f*d-p,e[2]=p*d-f,e[6]=o*h,e[10]=x*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(qf,t,Xf)}lookAt(t,e,i){let n=this.elements;return bi.subVectors(t,e),bi.lengthSq()===0&&(bi.z=1),bi.normalize(),Nn.crossVectors(i,bi),Nn.lengthSq()===0&&(Math.abs(i.z)===1?bi.x+=1e-4:bi.z+=1e-4,bi.normalize(),Nn.crossVectors(i,bi)),Nn.normalize(),ya.crossVectors(bi,Nn),n[0]=Nn.x,n[4]=ya.x,n[8]=bi.x,n[1]=Nn.y,n[5]=ya.y,n[9]=bi.y,n[2]=Nn.z,n[6]=ya.z,n[10]=bi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],f=i[13],p=i[2],x=i[6],m=i[10],g=i[14],_=i[3],S=i[7],b=i[11],w=i[15],M=n[0],y=n[4],E=n[8],D=n[12],C=n[1],k=n[5],N=n[9],I=n[13],U=n[2],R=n[6],z=n[10],O=n[14],J=n[3],G=n[7],W=n[11],K=n[15];return s[0]=a*M+o*C+l*U+c*J,s[4]=a*y+o*k+l*R+c*G,s[8]=a*E+o*N+l*z+c*W,s[12]=a*D+o*I+l*O+c*K,s[1]=h*M+d*C+u*U+f*J,s[5]=h*y+d*k+u*R+f*G,s[9]=h*E+d*N+u*z+f*W,s[13]=h*D+d*I+u*O+f*K,s[2]=p*M+x*C+m*U+g*J,s[6]=p*y+x*k+m*R+g*G,s[10]=p*E+x*N+m*z+g*W,s[14]=p*D+x*I+m*O+g*K,s[3]=_*M+S*C+b*U+w*J,s[7]=_*y+S*k+b*R+w*G,s[11]=_*E+S*N+b*z+w*W,s[15]=_*D+S*I+b*O+w*K,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],s=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],p=t[3],x=t[7],m=t[11],g=t[15],_=l*f-c*u,S=o*f-c*d,b=o*u-l*d,w=a*f-c*h,M=a*u-l*h,y=a*d-o*h;return e*(x*_-m*S+g*b)-i*(p*_-m*w+g*M)+n*(p*S-x*w+g*y)-s*(p*b-x*M+m*y)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],n=t[8],s=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(s*h-o*l)+n*(s*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],p=t[12],x=t[13],m=t[14],g=t[15],_=e*o-i*a,S=e*l-n*a,b=e*c-s*a,w=i*l-n*o,M=i*c-s*o,y=n*c-s*l,E=h*x-d*p,D=h*m-u*p,C=h*g-f*p,k=d*m-u*x,N=d*g-f*x,I=u*g-f*m,U=_*I-S*N+b*k+w*C-M*D+y*E;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/U;return t[0]=(o*I-l*N+c*k)*R,t[1]=(n*N-i*I-s*k)*R,t[2]=(x*y-m*M+g*w)*R,t[3]=(u*M-d*y-f*w)*R,t[4]=(l*C-a*I-c*D)*R,t[5]=(e*I-n*C+s*D)*R,t[6]=(m*b-p*y-g*S)*R,t[7]=(h*y-u*b+f*S)*R,t[8]=(a*N-o*C+c*E)*R,t[9]=(i*C-e*N-s*E)*R,t[10]=(p*M-x*b+g*_)*R,t[11]=(d*b-h*M-f*_)*R,t[12]=(o*D-a*k-l*E)*R,t[13]=(e*k-i*D+n*E)*R,t[14]=(x*S-p*w-m*_)*R,t[15]=(h*w-d*S+u*_)*R,this}scale(t){let e=this.elements,i=t.x,n=t.y,s=t.z;return e[0]*=i,e[4]*=n,e[8]*=s,e[1]*=i,e[5]*=n,e[9]*=s,e[2]*=i,e[6]*=n,e[10]*=s,e[3]*=i,e[7]*=n,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),s=1-i,a=t.x,o=t.y,l=t.z,c=s*a,h=s*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*a,0,c*l-n*o,h*l+n*a,s*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,s,a){return this.set(1,i,s,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,s=e._x,a=e._y,o=e._z,l=e._w,c=s+s,h=a+a,d=o+o,u=s*c,f=s*h,p=s*d,x=a*h,m=a*d,g=o*d,_=l*c,S=l*h,b=l*d,w=i.x,M=i.y,y=i.z;return n[0]=(1-(x+g))*w,n[1]=(f+b)*w,n[2]=(p-S)*w,n[3]=0,n[4]=(f-b)*M,n[5]=(1-(u+g))*M,n[6]=(m+_)*M,n[7]=0,n[8]=(p+S)*y,n[9]=(m-_)*y,n[10]=(1-(u+x))*y,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),e.identity(),this;let a=ws.set(n[0],n[1],n[2]).length(),o=ws.set(n[4],n[5],n[6]).length(),l=ws.set(n[8],n[9],n[10]).length();s<0&&(a=-a),Hi.copy(this);let c=1/a,h=1/o,d=1/l;return Hi.elements[0]*=c,Hi.elements[1]*=c,Hi.elements[2]*=c,Hi.elements[4]*=h,Hi.elements[5]*=h,Hi.elements[6]*=h,Hi.elements[8]*=d,Hi.elements[9]*=d,Hi.elements[10]*=d,e.setFromRotationMatrix(Hi),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,n,s,a,o=Ui,l=!1){let c=this.elements,h=2*s/(e-t),d=2*s/(i-n),u=(e+t)/(e-t),f=(i+n)/(i-n),p,x;if(l)p=s/(a-s),x=a*s/(a-s);else if(o===Ui)p=-(a+s)/(a-s),x=-2*a*s/(a-s);else if(o===qs)p=-a/(a-s),x=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,n,s,a,o=Ui,l=!1){let c=this.elements,h=2/(e-t),d=2/(i-n),u=-(e+t)/(e-t),f=-(i+n)/(i-n),p,x;if(l)p=1/(a-s),x=a/(a-s);else if(o===Ui)p=-2/(a-s),x=-(a+s)/(a-s);else if(o===qs)p=-1/(a-s),x=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Eo.prototype.isMatrix4=!0;var de=Eo,ws=new V,Hi=new de,qf=new V(0,0,0),Xf=new V(1,1,1),Nn=new V,ya=new V,bi=new V,nu=new de,su=new ln,An=class r{constructor(t=0,e=0,i=0,n=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,s=n[0],a=n[4],o=n[8],l=n[1],c=n[5],h=n[9],d=n[2],u=n[6],f=n[10];switch(e){case"XYZ":this._y=Math.asin(ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ae(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(ae(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ae(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ae(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ht("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return nu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(nu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return su.setFromEuler(this),this.setFromQuaternion(su,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};An.DEFAULT_ORDER="XYZ";var Ys=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},$f=0,ru=new V,Ts=new ln,_n=new de,xa=new V,mr=new V,Yf=new V,Jf=new ln,au=new V(1,0,0),ou=new V(0,1,0),lu=new V(0,0,1),cu={type:"added"},Zf={type:"removed"},As={type:"childadded",child:null},rc={type:"childremoved",child:null},ac=!0,oc=!0,Ve=class r extends on{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$f++}),this.uuid=us(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new V,e=new An,i=new ln,n=new V(1,1,1);function s(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new de},normalMatrix:{value:new qt}}),this.matrix=new de,this.matrixWorld=new de,this.matrixAutoUpdate=ac,this.matrixWorldAutoUpdate=oc,this.matrixWorldNeedsUpdate=!1,this.layers=new Ys,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ts.setFromAxisAngle(t,e),this.quaternion.multiply(Ts),this}rotateOnWorldAxis(t,e){return Ts.setFromAxisAngle(t,e),this.quaternion.premultiply(Ts),this}rotateX(t){return this.rotateOnAxis(au,t)}rotateY(t){return this.rotateOnAxis(ou,t)}rotateZ(t){return this.rotateOnAxis(lu,t)}translateOnAxis(t,e){return ru.copy(t).applyQuaternion(this.quaternion),this.position.add(ru.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(au,t)}translateY(t){return this.translateOnAxis(ou,t)}translateZ(t){return this.translateOnAxis(lu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(_n.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?xa.copy(t):xa.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),mr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_n.lookAt(mr,xa,this.up):_n.lookAt(xa,mr,this.up),this.quaternion.setFromRotationMatrix(_n),n&&(_n.extractRotation(n.matrixWorld),Ts.setFromRotationMatrix(_n),this.quaternion.premultiply(Ts.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ot("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(cu),As.child=t,this.dispatchEvent(As),As.child=null):Ot("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Zf),rc.child=t,this.dispatchEvent(rc),rc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),_n.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),_n.multiply(t.parent.matrixWorld)),t.applyMatrix4(_n),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(cu),As.child=t,this.dispatchEvent(As),As.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let s=0,a=n.length;s<a;s++)n[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mr,t,Yf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mr,Jf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*i-s[8]*n,s[13]+=i-s[1]*e-s[5]*i-s[9]*n,s[14]+=n-s[2]*e-s[6]*i-s[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,n.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(n.count=this.count),this.isInstancedMesh&&(n.type="InstancedMesh",n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(n.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];s(t.shapes,d)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));n.material=o}else n.material=s(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(s(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=n,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return rn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ac}static set DEFAULT_MATRIX_AUTO_UPDATE(t){rn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ac=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return rn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),oc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){rn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),oc=t}};Ve.DEFAULT_UP=new V(0,1,0);var pi=class extends Ve{constructor(){super(),this.isGroup=!0,this.type="Group"}},jf={type:"move"},Js=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&u>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(jf)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new pi;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},xd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wi={h:0,s:0,l:0},is={h:0,s:0,l:0};function lc(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}var yt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ge){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,re.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=re.workingColorSpace){return this.r=t,this.g=e,this.b=i,re.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=re.workingColorSpace){if(t=Gf(t,1),e=ae(e,0,1),i=ae(i,0,1),e===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+e):i+e-i*e,a=2*i-s;this.r=lc(a,s,t+1/3),this.g=lc(a,s,t),this.b=lc(a,s,t-1/3)}return re.colorSpaceToWorking(this,n),this}setStyle(t,e=Ge){function i(s){s!==void 0&&parseFloat(s)<1&&Ht("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:Ht("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=n[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);Ht("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ge){let i=xd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Ht("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Tn(t.r),this.g=Tn(t.g),this.b=Tn(t.b),this}copyLinearToSRGB(t){return this.r=Gs(t.r),this.g=Gs(t.g),this.b=Gs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ge){return re.workingToColorSpace(ti.copy(this),t),Math.round(ae(ti.r*255,0,255))*65536+Math.round(ae(ti.g*255,0,255))*256+Math.round(ae(ti.b*255,0,255))}getHexString(t=Ge){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=re.workingColorSpace){re.workingToColorSpace(ti.copy(this),e);let i=ti.r,n=ti.g,s=ti.b,a=Math.max(i,n,s),o=Math.min(i,n,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case i:l=(n-s)/d+(n<s?6:0);break;case n:l=(s-i)/d+2;break;case s:l=(i-n)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=re.workingColorSpace){return re.workingToColorSpace(ti.copy(this),e),t.r=ti.r,t.g=ti.g,t.b=ti.b,t}getStyle(t=Ge){re.workingToColorSpace(ti.copy(this),t);let e=ti.r,i=ti.g,n=ti.b;return t!==Ge?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Wi),this.setHSL(Wi.h+t,Wi.s+e,Wi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Wi),t.getHSL(is),Wi.s===0&&(Wi.h=is.h),is.s===0&&(is.h=Wi.h);let i=tc(Wi.h,is.h,e),n=tc(Wi.s,is.s,e),s=tc(Wi.l,is.l,e);return this.setHSL(i,n,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*n,this.g=s[1]*e+s[4]*i+s[7]*n,this.b=s[2]*e+s[5]*i+s[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ti=new yt;yt.NAMES=xd;var Pr=class r{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new yt(t),this.near=e,this.far=i}clone(){return new r(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ir=class extends Ve{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new An,this.environmentIntensity=1,this.environmentRotation=new An,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},qi=new V,bn=new V,cc=new V,Mn=new V,Es=new V,Rs=new V,hu=new V,hc=new V,uc=new V,dc=new V,fc=new Se,pc=new Se,mc=new Se,Zs=class r{constructor(t=new V,e=new V,i=new V){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),qi.subVectors(t,e),n.cross(qi);let s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(t,e,i,n,s){qi.subVectors(n,e),bn.subVectors(i,e),cc.subVectors(t,e);let a=qi.dot(qi),o=qi.dot(bn),l=qi.dot(cc),c=bn.dot(bn),h=bn.dot(cc),d=a*c-o*o;if(d===0)return s.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,p=(a*h-o*l)*u;return s.set(1-f-p,p,f)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,Mn)===null?!1:Mn.x>=0&&Mn.y>=0&&Mn.x+Mn.y<=1}static getInterpolation(t,e,i,n,s,a,o,l){return this.getBarycoord(t,e,i,n,Mn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Mn.x),l.addScaledVector(a,Mn.y),l.addScaledVector(o,Mn.z),l)}static getInterpolatedAttribute(t,e,i,n,s,a){return fc.setScalar(0),pc.setScalar(0),mc.setScalar(0),fc.fromBufferAttribute(t,e),pc.fromBufferAttribute(t,i),mc.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(fc,s.x),a.addScaledVector(pc,s.y),a.addScaledVector(mc,s.z),a}static isFrontFacing(t,e,i,n){return qi.subVectors(i,e),bn.subVectors(t,e),qi.cross(bn).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return qi.subVectors(this.c,this.b),bn.subVectors(this.a,this.b),qi.cross(bn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return r.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,s){return r.getInterpolation(t,this.a,this.b,this.c,e,i,n,s)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,s=this.c,a,o;Es.subVectors(n,i),Rs.subVectors(s,i),hc.subVectors(t,i);let l=Es.dot(hc),c=Rs.dot(hc);if(l<=0&&c<=0)return e.copy(i);uc.subVectors(t,n);let h=Es.dot(uc),d=Rs.dot(uc);if(h>=0&&d<=h)return e.copy(n);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(Es,a);dc.subVectors(t,s);let f=Es.dot(dc),p=Rs.dot(dc);if(p>=0&&f<=p)return e.copy(s);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(i).addScaledVector(Rs,o);let m=h*p-f*d;if(m<=0&&d-h>=0&&f-p>=0)return hu.subVectors(s,n),o=(d-h)/(d-h+(f-p)),e.copy(n).addScaledVector(hu,o);let g=1/(m+x+u);return a=x*g,o=u*g,e.copy(i).addScaledVector(Es,a).addScaledVector(Rs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},cn=class{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Xi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Xi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Xi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Xi):Xi.fromBufferAttribute(s,a),Xi.applyMatrix4(t.matrixWorld),this.expandByPoint(Xi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),va.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),va.copy(i.boundingBox)),va.applyMatrix4(t.matrixWorld),this.union(va)}let n=t.children;for(let s=0,a=n.length;s<a;s++)this.expandByObject(n[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Xi),Xi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(gr),_a.subVectors(this.max,gr),Cs.subVectors(t.a,gr),Ps.subVectors(t.b,gr),Is.subVectors(t.c,gr),!gc(Kf,Cs,Ps,Is,_a)))return!1;Un.subVectors(Ps,Cs),Fn.subVectors(Is,Ps),ns.subVectors(Cs,Is);let e=[0,-Un.z,Un.y,0,-Fn.z,Fn.y,0,-ns.z,ns.y,Un.z,0,-Un.x,Fn.z,0,-Fn.x,ns.z,0,-ns.x,-Un.y,Un.x,0,-Fn.y,Fn.x,0,-ns.y,ns.x,0];return gc(e,Cs,Ps,Is,_a)?(ba.crossVectors(Un,Fn),e=[ba.x,ba.y,ba.z],gc(e,Cs,Ps,Is,_a)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Xi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Xi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Sn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Sn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Sn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Sn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Sn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Sn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Sn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Sn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Sn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Sn=[new V,new V,new V,new V,new V,new V,new V,new V],Xi=new V,va=new cn,Cs=new V,Ps=new V,Is=new V,Un=new V,Fn=new V,ns=new V,gr=new V,_a=new V,ba=new V,ss=new V,Kf=[1,0,0,0,1,0,0,0,1];function gc(r,t,e,i,n){for(let s=0,a=r.length-3;s<=a;s+=3){ss.fromArray(r,s);let o=n.x*Math.abs(ss.x)+n.y*Math.abs(ss.y)+n.z*Math.abs(ss.z),l=t.dot(ss),c=e.dot(ss),h=i.dot(ss);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Fe=new V,Ma=new Bt,Qf=0,ei=class extends on{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Qf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=ih,this.updateRanges=[],this.gpuType=Ei,this.version=0,this._normalizationScale=t!==void 0?gl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ma.fromBufferAttribute(this,e),Ma.applyMatrix3(t),this.setXY(e,Ma.x,Ma.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix3(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix4(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Fe.fromBufferAttribute(this,e),Fe.applyNormalMatrix(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Fe.fromBufferAttribute(this,e),Fe.transformDirection(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):gd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):yd(t,this.array)}};var Lr=class extends ei{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var kr=class extends ei{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ye=class extends ei{constructor(t,e,i){super(new Float32Array(t),e,i)}},tp=new cn,yr=new V,yc=new V,En=class{constructor(t=new V,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):tp.setFromPoints(t).getCenter(i);let n=0;for(let s=0,a=t.length;s<a;s++)n=Math.max(n,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;yr.subVectors(t,this.center);let e=yr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(yr,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(yc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(yr.copy(t.center).add(yc)),this.expandByPoint(yr.copy(t.center).sub(yc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ep=0,Ni=new de,xc=new Ve,Ls=new V,Mi=new cn,xr=new cn,en=new V,Sa=new V,wa=new V,Oe=class r extends on{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ep++}),this.uuid=us(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Of(t)?kr:Lr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new qt().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ni.makeRotationFromQuaternion(t),this.applyMatrix4(Ni),this}rotateX(t){return Ni.makeRotationX(t),this.applyMatrix4(Ni),this}rotateY(t){return Ni.makeRotationY(t),this.applyMatrix4(Ni),this}rotateZ(t){return Ni.makeRotationZ(t),this.applyMatrix4(Ni),this}translate(t,e,i){return Ni.makeTranslation(t,e,i),this.applyMatrix4(Ni),this}scale(t,e,i){return Ni.makeScale(t,e,i),this.applyMatrix4(Ni),this}lookAt(t){return xc.lookAt(t),xc.updateMatrix(),this.applyMatrix4(xc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ls).negate(),this.translate(Ls.x,Ls.y,Ls.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,s=t.length;n<s;n++){let a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ye(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let s=t[n];e.setXYZ(n,s.x,s.y,s.z||0)}t.length>e.count&&Ht("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new cn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ot("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let s=e[i];Mi.setFromBufferAttribute(s),this.morphTargetsRelative?(Sa.addVectors(this.boundingBox.min,Mi.min),wa.addVectors(this.boundingBox.max,Mi.max),this.boundingBox.expandByPoint(Sa),this.boundingBox.expandByPoint(wa)):(this.boundingBox.expandByPoint(Mi.min),this.boundingBox.expandByPoint(Mi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ot('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new En);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ot("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){let i=this.boundingSphere.center;if(Mi.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){let o=e[s];xr.setFromBufferAttribute(o),this.morphTargetsRelative?(Sa.addVectors(Mi.min,xr.min),wa.addVectors(Mi.max,xr.max),Mi.expandByPoint(Sa),Mi.expandByPoint(wa)):(Mi.expandByPoint(xr.min),Mi.expandByPoint(xr.max))}Mi.getCenter(i);let n=0;for(let s=0,a=t.count;s<a;s++)en.fromBufferAttribute(t,s),n=Math.max(n,i.distanceToSquared(en));if(e)for(let s=0,a=e.length;s<a;s++){let o=e[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)en.fromBufferAttribute(o,c),l&&(Ls.fromBufferAttribute(t,c),en.add(Ls)),n=Math.max(n,i.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Ot('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ot("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,s=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new ei(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let D=0;D<i.count;D++)o[D]=new V,l[D]=new V;let h=new V,d=new V,u=new V,f=new Bt,p=new Bt,x=new Bt,m=new V,g=new V;function _(D,C,k){c[D]=c[C]=c[k]=1,h.fromBufferAttribute(i,D),d.fromBufferAttribute(i,C),u.fromBufferAttribute(i,k),f.fromBufferAttribute(s,D),p.fromBufferAttribute(s,C),x.fromBufferAttribute(s,k),d.sub(h),u.sub(h),p.sub(f),x.sub(f);let N=1/(p.x*x.y-x.x*p.y);isFinite(N)&&(m.copy(d).multiplyScalar(x.y).addScaledVector(u,-p.y).multiplyScalar(N),g.copy(u).multiplyScalar(p.x).addScaledVector(d,-x.x).multiplyScalar(N),o[D].add(m),o[C].add(m),o[k].add(m),l[D].add(g),l[C].add(g),l[k].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let D=0,C=S.length;D<C;++D){let k=S[D],N=k.start,I=k.count;for(let U=N,R=Math.min(t.count,N+I);U<R;U+=3)_(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let b=new V,w=new V,M=new V,y=new V;function E(D){M.fromBufferAttribute(n,D),y.copy(M);let C=o[D];b.copy(C),b.sub(M.multiplyScalar(M.dot(C))).normalize(),b.lengthSq()===0&&(Math.abs(y.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(y,b).normalize()),w.crossVectors(y,C);let N=w.dot(l[D])<0?-1:1;a.setXYZW(D,b.x,b.y,b.z,N)}for(let D=0,C=i.count;D<C;++D)c[D]&&E(D);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new ei(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let n=new V,s=new V,a=new V,o=new V,l=new V,c=new V,h=new V,d=new V;if(t)for(let u=0,f=t.count;u<f;u+=3){let p=t.getX(u+0),x=t.getX(u+1),m=t.getX(u+2);n.fromBufferAttribute(e,p),s.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,s),d.subVectors(n,s),h.cross(d),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)n.fromBufferAttribute(e,u+0),s.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,s),d.subVectors(n,s),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)en.fromBufferAttribute(t,e),en.normalize(),t.setXYZ(e,en.x,en.y,en.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,p=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let g=0;g<h;g++)u[p++]=c[f++]}return new ei(u,h,d)}if(this.index===null)return Ht("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,i=this.index.array,n=this.attributes;for(let o in n){let l=n[o],c=t(l,i);e.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let n={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(n[l]=h,s=!0)}s&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(e))}let s=t.morphAttributes;for(let c in s){let h=[],d=s[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},lo=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ih,this.updateRanges=[],this.version=0,this.uuid=us()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let n=0,s=this.stride;n<s;n++)this.array[t+n]=e.array[i+n];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=uu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),n=new this.constructor(i,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=uu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function uu(r){return r.buffer._uuid===void 0&&(r.buffer._uuid=us()),r.byteOffset===0&&r.byteLength===r.buffer.byteLength?r.buffer._uuid:r.buffer._uuid+":"+r.byteOffset+":"+r.byteLength}var oi=new V,Dr=class r{constructor(t,e,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=n,this._normalizationScale=t!==void 0?gl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)oi.fromBufferAttribute(this,e),oi.applyMatrix4(t),this.setXYZ(e,oi.x,oi.y,oi.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)oi.fromBufferAttribute(this,e),oi.applyNormalMatrix(t),this.setXYZ(e,oi.x,oi.y,oi.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)oi.fromBufferAttribute(this,e),oi.transformDirection(t),this.setXYZ(e,oi.x,oi.y,oi.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this}setXYZW(t,e,i,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this.data.array[t+3]=s,this}clone(t){if(t===void 0){Rr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[n+s])}return new ei(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new r(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Rr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[n+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):gd(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):yd(t,this.data.array)}},vc=new V,ip=new V,np=new qt,Si=class{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=vc.subVectors(i,e).cross(ip.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(vc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||np.getNormalMatrix(t),n=this.coplanarPoint(vc).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},sp=0,hn=class extends on{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sp++}),this.uuid=us(),this.name="",this.type="Material",this.blending=nr,this.side=Wn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Uc,this.blendDst=Fc,this.blendEquation=cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new yt(0,0,0),this.blendAlpha=0,this.depthFunc=Vs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ad,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ja,this.stencilZFail=Ja,this.stencilZPass=Ja,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Ht(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Ht(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(e){let s=n(t.textures),a=n(t.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new yt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Si().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Bt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Bt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},js=class extends hn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new yt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ks,vr=new V,Ds=new V,Ns=new V,Us=new Bt,_r=new Bt,vd=new de,Ta=new V,br=new V,Aa=new V,du=new Bt,_c=new Bt,fu=new Bt,Nr=class extends Ve{constructor(t=new js){if(super(),this.isSprite=!0,this.type="Sprite",ks===void 0){ks=new Oe;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new lo(e,5);ks.setIndex([0,1,2,0,2,3]),ks.setAttribute("position",new Dr(i,3,0,!1)),ks.setAttribute("uv",new Dr(i,2,3,!1))}this.geometry=ks,this.material=t,this.center=new Bt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Ot('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ds.setFromMatrixScale(this.matrixWorld),vd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ns.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ds.multiplyScalar(-Ns.z);let i=this.material.rotation,n,s;i!==0&&(s=Math.cos(i),n=Math.sin(i));let a=this.center;Ea(Ta.set(-.5,-.5,0),Ns,a,Ds,n,s),Ea(br.set(.5,-.5,0),Ns,a,Ds,n,s),Ea(Aa.set(.5,.5,0),Ns,a,Ds,n,s),du.set(0,0),_c.set(1,0),fu.set(1,1);let o=t.ray.intersectTriangle(Ta,br,Aa,!1,vr);if(o===null&&(Ea(br.set(-.5,.5,0),Ns,a,Ds,n,s),_c.set(0,1),o=t.ray.intersectTriangle(Ta,Aa,br,!1,vr),o===null))return;let l=t.ray.origin.distanceTo(vr);l<t.near||l>t.far||e.push({distance:l,point:vr.clone(),uv:Zs.getInterpolation(vr,Ta,br,Aa,du,_c,fu,new Bt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function Ea(r,t,e,i,n,s){Us.subVectors(r,e).addScalar(.5).multiply(i),n!==void 0?(_r.x=s*Us.x-n*Us.y,_r.y=n*Us.x+s*Us.y):_r.copy(Us),r.copy(t),r.x+=_r.x,r.y+=_r.y,r.applyMatrix4(vd)}var wn=new V,bc=new V,Ra=new V,Ca=new V,Ks=class{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,wn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=wn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(wn.copy(this.origin).addScaledVector(this.direction,e),wn.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){bc.copy(t).add(e).multiplyScalar(.5),Ra.copy(e).sub(t).normalize(),Ca.copy(this.origin).sub(bc);let s=t.distanceTo(e)*.5,a=-this.direction.dot(Ra),o=Ca.dot(this.direction),l=-Ca.dot(Ra),c=Ca.lengthSq(),h=Math.abs(1-a*a),d,u,f,p;if(h>0)if(d=a*l-o,u=a*o-l,p=s*h,d>=0)if(u>=-p)if(u<=p){let x=1/h;d*=x,u*=x,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=s,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-s,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-p?(d=Math.max(0,-(-a*s+o)),u=d>0?-s:Math.min(Math.max(-s,-l),s),f=-d*d+u*(u+2*l)+c):u<=p?(d=0,u=Math.min(Math.max(-s,-l),s),f=u*(u+2*l)+c):(d=Math.max(0,-(a*s+o)),u=d>0?s:Math.min(Math.max(-s,-l),s),f=-d*d+u*(u+2*l)+c);else u=a>0?-s:s,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),n&&n.copy(bc).addScaledVector(Ra,u),f}intersectSphere(t,e){if(t.radius<0)return null;wn.subVectors(t.center,this.origin);let i=wn.dot(this.direction),n=wn.dot(wn)-i*i,s=t.radius*t.radius;if(n>s)return null;let a=Math.sqrt(s-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,n=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,n=(t.min.x-u.x)*c),h>=0?(s=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(s=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),i>a||s>n||((s>i||isNaN(i))&&(i=s),(a<n||isNaN(n))&&(n=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,wn)!==null}intersectTriangle(t,e,i,n,s){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,u=t.y-a.y,f=t.z-a.z,p=e.x-a.x,x=e.y-a.y,m=e.z-a.z,g=i.x-a.x,_=i.y-a.y,S=i.z-a.z,b=Math.abs(l),w=Math.abs(c),M=Math.abs(h),y,E,D,C,k,N,I,U,R,z,O,J;if(b>=w&&b>=M?(D=l,N=d,R=p,J=g,l>=0?(y=c,E=h,C=u,k=f,I=x,U=m,z=_,O=S):(y=h,E=c,C=f,k=u,I=m,U=x,z=S,O=_)):w>=M?(D=c,N=u,R=x,J=_,c>=0?(y=h,E=l,C=f,k=d,I=m,U=p,z=S,O=g):(y=l,E=h,C=d,k=f,I=p,U=m,z=g,O=S)):(D=h,N=f,R=m,J=S,h>=0?(y=l,E=c,C=d,k=u,I=p,U=x,z=g,O=_):(y=c,E=l,C=u,k=d,I=x,U=p,z=_,O=g)),D===0)return null;let G=y/D,W=E/D,K=1/D,st=C-G*N,Tt=k-W*N,$=I-G*R,lt=U-W*R,wt=z-G*J,Nt=O-W*J,ut=wt*lt-Nt*$,Pt=st*Nt-Tt*wt,ce=$*Tt-lt*st;if(n){if(ut<0||Pt<0||ce<0)return null}else if((ut<0||Pt<0||ce<0)&&(ut>0||Pt>0||ce>0))return null;let Ft=ut+Pt+ce;if(Ft===0)return null;let le=K*(ut*N+Pt*R+ce*J);return(Ft>0?le<0:le>0)?null:this.at(le/Ft,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},me=class extends hn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=Co,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},pu=new de,rs=new Ks,Pa=new En,mu=new V,Ia=new V,La=new V,ka=new V,gu=new V,yu=new V,xu=new V,Da=new Bt,Na=new Bt,Ua=new Bt,Mc=new Se,Fa=new Se,vu=new V,Oa=new V,Xt=class extends Ve{constructor(t=new Oe,e=new me){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=n.length;s<a;s++){let o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let n=this.geometry,s=n.attributes[t],a=n.morphAttributes[t],o=n.morphTargetsRelative;i.fromBufferAttribute(s,e);let l=this.morphTargetInfluences;if(a&&l){Fa.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(Mc.fromBufferAttribute(a[c],e),o?Fa.addScaledVector(Mc,d):Fa.addScaledVector(Mc.sub(i),d))}i.add(Fa)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.material,s=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Pa.copy(i.boundingSphere),Pa.applyMatrix4(s),rs.copy(t.ray).recast(t.near),!(Pa.containsPoint(rs.origin)===!1&&(rs.intersectSphere(Pa,mu)===null||rs.origin.distanceToSquared(mu)>(t.far-t.near)**2))&&(pu.copy(s).invert(),rs.copy(t.ray).applyMatrix4(pu),!(i.boundingBox!==null&&rs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,rs)))}_computeIntersections(t,e,i){let n,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,u=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=u.length;p<x;p++){let m=u[p],g=a[m.materialIndex],_=Math.max(m.start,f.start),S=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let b=_,w=S;b<w;b+=3){let M=o.getX(b),y=o.getX(b+1),E=o.getX(b+2);n=Ba(this,g,t,i,c,h,d,M,y,E),n&&(n.faceIndex=Math.floor(b/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let p=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let _=o.getX(m),S=o.getX(m+1),b=o.getX(m+2);n=Ba(this,a,t,i,c,h,d,_,S,b),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=u.length;p<x;p++){let m=u[p],g=a[m.materialIndex],_=Math.max(m.start,f.start),S=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let b=_,w=S;b<w;b+=3){let M=b,y=b+1,E=b+2;n=Ba(this,g,t,i,c,h,d,M,y,E),n&&(n.faceIndex=Math.floor(b/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let _=m,S=m+1,b=m+2;n=Ba(this,a,t,i,c,h,d,_,S,b),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}}};function rp(r,t,e,i,n,s,a,o){let l;if(t.side===Ye?l=i.intersectTriangle(a,s,n,!0,o):l=i.intersectTriangle(n,s,a,t.side===Wn,o),l===null)return null;Oa.copy(o),Oa.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(Oa);return c<e.near||c>e.far?null:{distance:c,point:Oa.clone(),object:r}}function Ba(r,t,e,i,n,s,a,o,l,c){r.getVertexAttribute("position",o,Ia),r.getVertexAttribute("position",l,La),r.getVertexAttribute("position",c,ka);let h=rp(r,t,e,i,Ia,La,ka,vu);if(h){let d=new V;Zs.getBarycoord(vu,Ia,La,ka,d),n&&(r.getVertexAttribute("uv",o,Da),r.getVertexAttribute("uv",l,Na),r.getVertexAttribute("uv",c,Ua),h.uv=new Bt().addScaledVector(Da,d.x).addScaledVector(Na,d.y).addScaledVector(Ua,d.z)),s&&(r.getVertexAttribute("uv1",o,Da),r.getVertexAttribute("uv1",l,Na),r.getVertexAttribute("uv1",c,Ua),h.uv1=new Bt().addScaledVector(Da,d.x).addScaledVector(Na,d.y).addScaledVector(Ua,d.z)),a&&(r.getVertexAttribute("normal",o,gu),r.getVertexAttribute("normal",l,yu),r.getVertexAttribute("normal",c,xu),h.normal=new V().addScaledVector(gu,d.x).addScaledVector(yu,d.y).addScaledVector(xu,d.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new V,materialIndex:0};Zs.getNormal(Ia,La,ka,u.normal),h.face=u,h.barycoord=d}return h}var Ur=class extends ci{constructor(t=null,e=1,i=1,n,s,a,o,l,c=Le,h=Le,d,u){super(null,a,o,l,c,h,n,s,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Fr=class extends ei{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Fs=new de,_u=new de,za=[],bu=new cn,ap=new de,Mr=new Xt,Sr=new En,Bn=class extends Xt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Fr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,ap)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new cn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Fs),bu.copy(t.boundingBox).applyMatrix4(Fs),this.boundingBox.union(bu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new En),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Fs),Sr.copy(t.boundingSphere).applyMatrix4(Fs),this.boundingSphere.union(Sr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,s=i.length+1,a=t*s+1;for(let o=0;o<i.length;o++)i[o]=n[a+o]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(Mr.geometry=this.geometry,Mr.material=this.material,Mr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Sr.copy(this.boundingSphere),Sr.applyMatrix4(i),t.ray.intersectsSphere(Sr)!==!1))for(let s=0;s<n;s++){this.getMatrixAt(s,Fs),_u.multiplyMatrices(i,Fs),Mr.matrixWorld=_u,Mr.raycast(t,za);for(let a=0,o=za.length;a<o;a++){let l=za[a];l.instanceId=s,l.object=this,e.push(l)}za.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Fr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ur(new Float32Array(n*this.count),n,this.count,Do,Ei));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=n*t;return s[l]=o,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},as=new En,op=new Bt(.5,.5),Ga=new V,zn=class{constructor(t=new Si,e=new Si,i=new Si,n=new Si,s=new Si,a=new Si){this.planes=[t,e,i,n,s,a]}set(t,e,i,n,s,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(s),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ui,i=!1){let n=this.planes,s=t.elements,a=s[0],o=s[1],l=s[2],c=s[3],h=s[4],d=s[5],u=s[6],f=s[7],p=s[8],x=s[9],m=s[10],g=s[11],_=s[12],S=s[13],b=s[14],w=s[15];if(n[0].setComponents(c-a,f-h,g-p,w-_).normalize(),n[1].setComponents(c+a,f+h,g+p,w+_).normalize(),n[2].setComponents(c+o,f+d,g+x,w+S).normalize(),n[3].setComponents(c-o,f-d,g-x,w-S).normalize(),i)n[4].setComponents(l,u,m,b).normalize(),n[5].setComponents(c-l,f-u,g-m,w-b).normalize();else if(n[4].setComponents(c-l,f-u,g-m,w-b).normalize(),e===Ui)n[5].setComponents(c+l,f+u,g+m,w+b).normalize();else if(e===qs)n[5].setComponents(l,u,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),as.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),as.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(as)}intersectsSprite(t){as.center.set(0,0,0);let e=op.distanceTo(t.center);return as.radius=.7071067811865476+e,as.applyMatrix4(t.matrixWorld),this.intersectsSphere(as)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(Ga.x=n.normal.x>0?t.max.x:t.min.x,Ga.y=n.normal.y>0?t.max.y:t.min.y,Ga.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(Ga)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Mu=new de,co=class r{constructor(){this.coordinateSystem=Ui,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){let s=e[n];Mu.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[n]===void 0&&(i[n]=new zn),i[n].setFromProjectionMatrix(Mu,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new zn),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new r().copy(this)}};var Qs=class extends hn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new yt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Su=new de,Rc=new Ks,Va=new En,Ha=new V,Or=class extends Ve{constructor(t=new Oe,e=new Qs){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.matrixWorld,s=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Va.copy(i.boundingSphere),Va.applyMatrix4(n),Va.radius+=s,t.ray.intersectsSphere(Va)===!1)return;Su.copy(n).invert(),Rc.copy(t.ray).applyMatrix4(Su);let o=s/n.getMaxScaleOnAxis(),l=o*o,c=i.index,d=i.attributes.position;if(c!==null){let u=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=u,x=f;p<x;p++){let m=c.getX(p);Ha.fromBufferAttribute(d,m),wu(Ha,m,l,n,t,e,this)}}else{let u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let p=u,x=f;p<x;p++)Ha.fromBufferAttribute(d,p),wu(Ha,p,l,n,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=n.length;s<a;s++){let o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function wu(r,t,e,i,n,s,a){let o=Rc.distanceSqToPoint(r);if(o<e){let l=new V;Rc.closestPointToPoint(r,l),l.applyMatrix4(i);let c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Br=class extends ci{constructor(t=[],e=Cn,i,n,s,a,o,l,c,h){super(t,e,i,n,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},os=class extends ci{constructor(t,e,i,n,s,a,o,l,c){super(t,e,i,n,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Rn=class extends ci{constructor(t,e,i=Ji,n,s,a,o=Le,l=Le,c,h=an,d=1){if(h!==an&&h!==un)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,n,s,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new $s(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},zr=class extends Rn{constructor(t,e=Ji,i=Cn,n,s,a=Le,o=Le,l,c=an){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,i,n,s,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Gr=class extends ci{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ti=class r extends Oe{constructor(t=1,e=1,i=1,n=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:s,depthSegments:a};let o=this;n=Math.floor(n),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;p("z","y","x",-1,-1,i,e,t,a,s,0),p("z","y","x",1,-1,i,e,-t,a,s,1),p("x","z","y",1,1,t,i,e,n,a,2),p("x","z","y",1,-1,t,i,-e,n,a,3),p("x","y","z",1,-1,t,e,i,n,s,4),p("x","y","z",-1,-1,t,e,-i,n,s,5),this.setIndex(l),this.setAttribute("position",new ye(c,3)),this.setAttribute("normal",new ye(h,3)),this.setAttribute("uv",new ye(d,2));function p(x,m,g,_,S,b,w,M,y,E,D){let C=b/y,k=w/E,N=b/2,I=w/2,U=M/2,R=y+1,z=E+1,O=0,J=0,G=new V;for(let W=0;W<z;W++){let K=W*k-I;for(let st=0;st<R;st++){let Tt=st*C-N;G[x]=Tt*_,G[m]=K*S,G[g]=U,c.push(G.x,G.y,G.z),G[x]=0,G[m]=0,G[g]=M>0?1:-1,h.push(G.x,G.y,G.z),d.push(st/y),d.push(1-W/E),O+=1}}for(let W=0;W<E;W++)for(let K=0;K<y;K++){let st=u+K+R*W,Tt=u+K+R*(W+1),$=u+(K+1)+R*(W+1),lt=u+(K+1)+R*W;l.push(st,Tt,lt),l.push(Tt,$,lt),J+=6}o.addGroup(f,J,D),f+=J,u+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Vr=class r extends Oe{constructor(t=1,e=1,i=1,n=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;n=Math.floor(n),s=Math.floor(s);let h=[],d=[],u=[],f=[],p=0,x=[],m=i/2,g=0;_(),a===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new ye(d,3)),this.setAttribute("normal",new ye(u,3)),this.setAttribute("uv",new ye(f,2));function _(){let b=new V,w=new V,M=0,y=(e-t)/i;for(let E=0;E<=s;E++){let D=[],C=E/s,k=C*(e-t)+t;for(let N=0;N<=n;N++){let I=N/n,U=I*l+o,R=Math.sin(U),z=Math.cos(U);w.x=k*R,w.y=-C*i+m,w.z=k*z,d.push(w.x,w.y,w.z),b.set(R,y,z).normalize(),u.push(b.x,b.y,b.z),f.push(I,1-C),D.push(p++)}x.push(D)}for(let E=0;E<n;E++)for(let D=0;D<s;D++){let C=x[D][E],k=x[D+1][E],N=x[D+1][E+1],I=x[D][E+1];(t>0||D!==0)&&(h.push(C,k,I),M+=3),(e>0||D!==s-1)&&(h.push(k,N,I),M+=3)}c.addGroup(g,M,0),g+=M}function S(b){let w=p,M=new Bt,y=new V,E=0,D=b===!0?t:e,C=b===!0?1:-1;for(let N=1;N<=n;N++)d.push(0,m*C,0),u.push(0,C,0),f.push(.5,.5),p++;let k=p;for(let N=0;N<=n;N++){let U=N/n*l+o,R=Math.cos(U),z=Math.sin(U);y.x=D*z,y.y=m*C,y.z=D*R,d.push(y.x,y.y,y.z),u.push(0,C,0),M.x=R*.5+.5,M.y=z*.5*C+.5,f.push(M.x,M.y),p++}for(let N=0;N<n;N++){let I=w+N,U=k+N;b===!0?h.push(U,U+1,I):h.push(U+1,U,I),E+=3}c.addGroup(g,E,b===!0?1:2),g+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ho=class r extends Oe{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};let s=[],a=[];o(n),c(i),h(),this.setAttribute("position",new ye(s,3)),this.setAttribute("normal",new ye(s.slice(),3)),this.setAttribute("uv",new ye(a,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let S=new V,b=new V,w=new V;for(let M=0;M<e.length;M+=3)f(e[M+0],S),f(e[M+1],b),f(e[M+2],w),l(S,b,w,_)}function l(_,S,b,w){let M=w+1,y=[];for(let E=0;E<=M;E++){y[E]=[];let D=_.clone().lerp(b,E/M),C=S.clone().lerp(b,E/M),k=M-E;for(let N=0;N<=k;N++)N===0&&E===M?y[E][N]=D:y[E][N]=D.clone().lerp(C,N/k)}for(let E=0;E<M;E++)for(let D=0;D<2*(M-E)-1;D++){let C=Math.floor(D/2);D%2===0?(u(y[E][C+1]),u(y[E+1][C]),u(y[E][C])):(u(y[E][C+1]),u(y[E+1][C+1]),u(y[E+1][C]))}}function c(_){let S=new V;for(let b=0;b<s.length;b+=3)S.x=s[b+0],S.y=s[b+1],S.z=s[b+2],S.normalize().multiplyScalar(_),s[b+0]=S.x,s[b+1]=S.y,s[b+2]=S.z}function h(){let _=new V;for(let S=0;S<s.length;S+=3){_.x=s[S+0],_.y=s[S+1],_.z=s[S+2];let b=m(_)/2/Math.PI+.5,w=g(_)/Math.PI+.5;a.push(b,1-w)}p(),d()}function d(){for(let _=0;_<a.length;_+=6){let S=a[_+0],b=a[_+2],w=a[_+4],M=Math.max(S,b,w),y=Math.min(S,b,w);M>.9&&y<.1&&(S<.2&&(a[_+0]+=1),b<.2&&(a[_+2]+=1),w<.2&&(a[_+4]+=1))}}function u(_){s.push(_.x,_.y,_.z)}function f(_,S){let b=_*3;S.x=t[b+0],S.y=t[b+1],S.z=t[b+2]}function p(){let _=new V,S=new V,b=new V,w=new V,M=new Bt,y=new Bt,E=new Bt;for(let D=0,C=0;D<s.length;D+=9,C+=6){_.set(s[D+0],s[D+1],s[D+2]),S.set(s[D+3],s[D+4],s[D+5]),b.set(s[D+6],s[D+7],s[D+8]),M.set(a[C+0],a[C+1]),y.set(a[C+2],a[C+3]),E.set(a[C+4],a[C+5]),w.copy(_).add(S).add(b).divideScalar(3);let k=m(w);x(M,C+0,_,k),x(y,C+2,S,k),x(E,C+4,b,k)}}function x(_,S,b,w){w<0&&_.x===1&&(a[S]=_.x-1),b.x===0&&b.z===0&&(a[S]=w/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.vertices,t.indices,t.radius,t.detail)}};var Hr=class r extends ho{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new r(t.radius,t.detail)}};var Fi=class r extends Oe{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let s=t/2,a=e/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,d=t/o,u=e/l,f=[],p=[],x=[],m=[];for(let g=0;g<h;g++){let _=g*u-a;for(let S=0;S<c;S++){let b=S*d-s;p.push(b,-_,0),x.push(0,0,1),m.push(S/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<o;_++){let S=_+c*g,b=_+c*(g+1),w=_+1+c*(g+1),M=_+1+c*g;f.push(S,b,M),f.push(b,w,M)}this.setIndex(f),this.setAttribute("position",new ye(p,3)),this.setAttribute("normal",new ye(x,3)),this.setAttribute("uv",new ye(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.widthSegments,t.heightSegments)}};var Wr=class r extends Oe{constructor(t=1,e=32,i=16,n=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:s,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new V,u=new V,f=[],p=[],x=[],m=[];for(let g=0;g<=i;g++){let _=[],S=g/i,b=a+S*o,w=t*Math.cos(b),M=Math.sqrt(t*t-w*w),y=0;g===0&&a===0?y=.5/e:g===i&&l===Math.PI&&(y=-.5/e);for(let E=0;E<=e;E++){let D=E/e,C=n+D*s;d.x=-M*Math.cos(C),d.y=w,d.z=M*Math.sin(C),p.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),m.push(D+y,1-S),_.push(c++)}h.push(_)}for(let g=0;g<i;g++)for(let _=0;_<e;_++){let S=h[g][_+1],b=h[g][_],w=h[g+1][_],M=h[g+1][_+1];(g!==0||a>0)&&f.push(S,b,M),(g!==i-1||l<Math.PI)&&f.push(b,w,M)}this.setIndex(f),this.setAttribute("position",new ye(p,3)),this.setAttribute("normal",new ye(x,3)),this.setAttribute("uv",new ye(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function ds(r){let t={};for(let e in r){t[e]={};for(let i in r[e]){let n=r[e][i];if(Tu(n))n.isRenderTargetTexture?(Ht("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(Tu(n[0])){let s=[];for(let a=0,o=n.length;a<o;a++)s[a]=n[a].clone();t[e][i]=s}else t[e][i]=n.slice();else t[e][i]=n}}return t}function ii(r){let t={};for(let e=0;e<r.length;e++){let i=ds(r[e]);for(let n in i)t[n]=i[n]}return t}function Tu(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function lp(r){let t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function sh(r){let t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:re.workingColorSpace}var yl={clone:ds,merge:ii},cp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,hi=class extends hn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cp,this.fragmentShader=hp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ds(t.uniforms),this.uniformsGroups=lp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new yt().setHex(n.value);break;case"v2":this.uniforms[i].value=new Bt().fromArray(n.value);break;case"v3":this.uniforms[i].value=new V().fromArray(n.value);break;case"v4":this.uniforms[i].value=new Se().fromArray(n.value);break;case"m3":this.uniforms[i].value=new qt().fromArray(n.value);break;case"m4":this.uniforms[i].value=new de().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},uo=class extends hi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var mi=class extends hn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pl,this.normalScale=new Bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=Co,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},fo=class extends hn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=sd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},po=class extends hn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Os(r,t){return!r||r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function Wa(r){return r!==void 0&&r.inTangents!==void 0&&r.outTangents!==void 0}var Gn=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],s=e[i-1];i:{t:{let a;e:{n:if(!(t<n)){for(let o=i+2;;){if(n===void 0){if(t<s)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=n,n=e[++i],t<n)break t}a=e.length;break e}if(!(t>=s)){let o=e[1];t<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=s,s=e[--i-1],t>=s)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(n=e[i],s=e[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,n)}return this.interpolate_(i,s,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,s=t*n;for(let a=0;a!==n;++a)e[a]=i[s+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},mo=class extends Gn{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Tc,endingEnd:Tc}}intervalChanged_(t,e,i){let n=this.parameterPositions,s=t-2,a=t+1,o=n[s],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ac:s=t,o=2*e-i;break;case Ec:s=n.length-2,o=e+n[s]-n[s+1];break;default:s=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Ac:a=t,l=2*i-e;break;case Ec:a=1,l=i+n[1]-n[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(t,e,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,p=(i-e)/(n-e),x=p*p,m=x*p,g=-u*m+2*u*x-u*p,_=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*p+1,S=(-1-f)*m+(1.5+f)*x+.5*p,b=f*m-f*x;for(let w=0;w!==o;++w)s[w]=g*a[h+w]+_*a[c+w]+S*a[l+w]+b*a[d+w];return s}},go=class extends Gn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(n-e),d=1-h;for(let u=0;u!==o;++u)s[u]=a[c+u]*d+a[l+u]*h;return s}},yo=class extends Gn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},xo=class extends Gn{interpolate_(t,e,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let p=(i-e)/(n-e),x=1-p;for(let m=0;m!==o;++m)s[m]=a[c+m]*x+a[l+m]*p;return s}let u=o*2,f=t-1;for(let p=0;p!==o;++p){let x=a[c+p],m=a[l+p],g=f*u+p*2,_=d[g],S=d[g+1],b=t*u+p*2,w=h[b],M=h[b+1],y=dp(i,e,_,w,n);s[p]=_d(y,x,S,M,m)}return s}};function _d(r,t,e,i,n){let s=1-r;return s*s*s*t+3*s*s*r*e+3*s*r*r*i+r*r*r*n}function up(r,t,e,i,n){let s=1-r;return 3*s*s*(e-t)+6*s*r*(i-e)+3*r*r*(n-i)}function dp(r,t,e,i,n){let s=(r-t)/(n-t);for(let a=0;a<8;a++){let o=_d(s,t,e,i,n)-r;if(Math.abs(o)<1e-10)break;let l=up(s,t,e,i,n);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var Ai=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Os(e,this.TimeBufferType),this.values=Os(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Os(t.times,Array),values:Os(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n),Wa(t.settings)&&(i.settings={inTangents:Os(t.settings.inTangents,Array),outTangents:Os(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new yo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new go(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new mo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new xo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case wr:e=this.InterpolantFactoryMethodDiscrete;break;case no:e=this.InterpolantFactoryMethodLinear;break;case Ya:e=this.InterpolantFactoryMethodSmooth;break;case wc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ht("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return wr;case this.InterpolantFactoryMethodLinear:return no;case this.InterpolantFactoryMethodSmooth:return Ya;case this.InterpolantFactoryMethodBezier:return wc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t;Wa(this.settings)&&(Au(this.settings.inTangents,t),Au(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t;Wa(this.settings)&&(Eu(this.settings.inTangents,t),Eu(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,n=i.length,s=0,a=n-1;for(;s!==n&&i[s]<t;)++s;for(;a!==-1&&i[a]>e;)--a;if(++a,s!==0||a!==n){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ot("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,s=i.length;s===0&&(Ot("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==s;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Ot("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Ot("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(n!==void 0&&zf(n))for(let o=0,l=n.length;o!==l;++o){let c=n[o];if(isNaN(c)){Ot("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===Ya,s=t.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(n)l=!0;else{let d=o*i,u=d-i,f=d+i;for(let p=0;p!==i;++p){let x=e[d+p];if(x!==e[u+p]||x!==e[f+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*i,u=a*i;for(let f=0;f!==i;++f)e[u+f]=e[d+f]}++a}}if(s>0){t[a]=t[s];for(let o=s*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,Wa(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Au(r,t){for(let e=0,i=r.length;e!==i;e+=2)r[e]+=t}function Eu(r,t){for(let e=0,i=r.length;e!==i;e+=2)r[e]*=t}Ai.prototype.ValueTypeName="";Ai.prototype.TimeBufferType=Float32Array;Ai.prototype.ValueBufferType=Float32Array;Ai.prototype.DefaultInterpolation=no;var Vn=class extends Ai{constructor(t,e,i){super(t,e,i)}};Vn.prototype.ValueTypeName="bool";Vn.prototype.ValueBufferType=Array;Vn.prototype.DefaultInterpolation=wr;Vn.prototype.InterpolantFactoryMethodLinear=void 0;Vn.prototype.InterpolantFactoryMethodSmooth=void 0;var vo=class extends Ai{constructor(t,e,i,n){super(t,e,i,n)}};vo.prototype.ValueTypeName="color";var _o=class extends Ai{constructor(t,e,i,n){super(t,e,i,n)}};_o.prototype.ValueTypeName="number";var bo=class extends Gn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(n-e),c=t*o;for(let h=c+o;c!==h;c+=4)ln.slerpFlat(s,0,a,c-o,a,c,l);return s}},qr=class extends Ai{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new bo(this.times,this.values,this.getValueSize(),t)}};qr.prototype.ValueTypeName="quaternion";qr.prototype.InterpolantFactoryMethodSmooth=void 0;var Hn=class extends Ai{constructor(t,e,i){super(t,e,i)}};Hn.prototype.ValueTypeName="string";Hn.prototype.ValueBufferType=Array;Hn.prototype.DefaultInterpolation=wr;Hn.prototype.InterpolantFactoryMethodLinear=void 0;Hn.prototype.InterpolantFactoryMethodSmooth=void 0;var Mo=class extends Ai{constructor(t,e,i,n){super(t,e,i,n)}};Mo.prototype.ValueTypeName="vector";var So=class{constructor(t,e,i){let n=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,s===!1&&n.onStart!==void 0&&n.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,n.onProgress!==void 0&&n.onProgress(h,a,o),a===o&&(s=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},bd=new So,wo=class{constructor(t){this.manager=t!==void 0?t:bd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,s){i.load(t,n,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};wo.DEFAULT_MATERIAL_NAME="__DEFAULT";var tr=class extends Ve{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new yt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Xr=class extends tr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ve.DEFAULT_UP),this.updateMatrix(),this.groundColor=new yt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Sc=new de,Ru=new V,Cu=new V,To=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Bt(512,512),this.mapType=gi,this.map=null,this.mapPass=null,this.matrix=new de,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zn,this._frameExtents=new Bt(1,1),this._viewportCount=1,this._viewports=[new Se(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Ru.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ru),Cu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Cu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,n){Sc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Sc,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,a=n?n.z/s.x:1,o=n?n.w/s.y:1,l=n?n.x/s.x:0,c=n?n.y/s.y:0;t.coordinateSystem===qs||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Sc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},qa=new V,Xa=new ln,nn=new V,$r=class extends Ve{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new de,this.projectionMatrix=new de,this.projectionMatrixInverse=new de,this.coordinateSystem=Ui,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(qa,Xa,nn),nn.x===1&&nn.y===1&&nn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(qa,Xa,nn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let n=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(qa,Xa,nn),nn.x===1&&nn.y===1&&nn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(qa,Xa,nn.set(1,1,1)).invert(),n}clone(){return new this.constructor().copy(this)}},On=new V,Pu=new Bt,Iu=new Bt,li=class extends $r{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=so*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ql*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return so*2*Math.atan(Math.tan(Ql*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){On.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(On.x,On.y).multiplyScalar(-t/On.z),On.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(On.x,On.y).multiplyScalar(-t/On.z)}getViewSize(t,e){return this.getViewBounds(t,Pu,Iu),e.subVectors(Iu,Pu)}setViewOffset(t,e,i,n,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ql*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,s=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*n/l,e-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Yr=class extends $r{constructor(t=-1,e=1,i=1,n=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,s=i-t,a=i+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Cc=class extends To{constructor(){super(new Yr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Jr=class extends tr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ve.DEFAULT_UP),this.updateMatrix(),this.target=new Ve,this.shadow=new Cc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},Zr=class extends tr{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var Bs=-90,zs=1,er=class extends Ve{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new li(Bs,zs,t,e);n.layers=this.layers,this.add(n);let s=new li(Bs,zs,t,e);s.layers=this.layers,this.add(s);let a=new li(Bs,zs,t,e);a.layers=this.layers,this.add(a);let o=new li(Bs,zs,t,e);o.layers=this.layers,this.add(o);let l=new li(Bs,zs,t,e);l.layers=this.layers,this.add(l);let c=new li(Bs,zs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,s,a,o,l]=e;for(let c of e)this.remove(c);if(t===Ui)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===qs)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(i,1,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Ao=class extends li{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var rh="\\[\\]\\.:\\/",fp=new RegExp("["+rh+"]","g"),ah="[^"+rh+"]",pp="[^"+rh.replace("\\.","")+"]",mp=/((?:WC+[\/:])*)/.source.replace("WC",ah),gp=/(WCOD+)?/.source.replace("WCOD",pp),yp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ah),xp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ah),vp=new RegExp("^"+mp+gp+yp+xp+"$"),_p=["material","materials","bones","map"],$a=["__proto__","constructor","prototype"],Pc=class{constructor(t,e,i){let n=i||Te.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,s=i.length;n!==s;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Te=class r{constructor(t,e,i){this.path=e,this.parsedPath=i||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,i):new r(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(fp,"")}static parseTrackName(t){let e=vp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let s=i.nodeName.substring(n+1);_p.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ht("PropertyBinding: No target node found for track: "+this.path+".");return}if($a.includes(i)||$a.includes(e.objectIndex)||$a.includes(n)||$a.includes(s)){Ot("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ot("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ot("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ot("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Ot("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Ot("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[n];if(a===void 0){let c=e.nodeName;Ot("PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){Ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}if(a[s]===void 0){Ot("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Te.Composite=Pc;Te.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Te.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Te.prototype.GetterByBindingType=[Te.prototype._getValue_direct,Te.prototype._getValue_array,Te.prototype._getValue_arrayElement,Te.prototype._getValue_toArray];Te.prototype.SetterByBindingTypeAndVersioning=[[Te.prototype._setValue_direct,Te.prototype._setValue_direct_setNeedsUpdate,Te.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_array,Te.prototype._setValue_array_setNeedsUpdate,Te.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_arrayElement,Te.prototype._setValue_arrayElement_setNeedsUpdate,Te.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_fromArray,Te.prototype._setValue_fromArray_setNeedsUpdate,Te.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var rv=new Float32Array(1);var Lu=new de,jr=class{constructor(t,e,i=0,n=1/0){this.ray=new Ks(t,e),this.near=i,this.far=n,this.camera=null,this.layers=new Ys,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Ot("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Lu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Lu),this}intersectObject(t,e=!0,i=[]){return Ic(t,this,i,e),i.sort(ku),i}intersectObjects(t,e=!0,i=[]){for(let n=0,s=t.length;n<s;n++)Ic(t[n],this,i,e);return i.sort(ku),i}};function ku(r,t){return r.distance-t.distance}function Ic(r,t,e,i){let n=!0;if(r.layers.test(t.layers)&&r.raycast(t,e)===!1&&(n=!1),n===!0&&i===!0){let s=r.children;for(let a=0,o=s.length;a<o;a++)Ic(s[a],t,e,!0)}}var dh=class dh{constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let s=this.elements;return s[0]=t,s[2]=e,s[1]=i,s[3]=n,this}};dh.prototype.isMatrix2=!0;var Lc=dh;function oh(r,t,e,i){let n=bp(i);switch(e){case jc:return r*t;case Do:return r*t/n.components*n.byteLength;case No:return r*t/n.components*n.byteLength;case Xn:return r*t*2/n.components*n.byteLength;case Uo:return r*t*2/n.components*n.byteLength;case Kc:return r*t*3/n.components*n.byteLength;case ji:return r*t*4/n.components*n.byteLength;case Fo:return r*t*4/n.components*n.byteLength;case ea:case ia:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case na:case sa:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Bo:case Go:return Math.max(r,16)*Math.max(t,8)/4;case Oo:case zo:return Math.max(r,8)*Math.max(t,8)/2;case Vo:case Ho:case qo:case Xo:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Wo:case ra:case $o:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Yo:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Jo:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case Zo:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case jo:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case Ko:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case Qo:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case tl:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case el:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case il:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case nl:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case sl:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case rl:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case al:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case ol:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case ll:case cl:case hl:return Math.ceil(r/4)*Math.ceil(t/4)*16;case ul:case dl:return Math.ceil(r/4)*Math.ceil(t/4)*8;case aa:case fl:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function bp(r){switch(r){case gi:case $c:return{byteLength:1,components:1};case sr:case Yc:case Zi:return{byteLength:2,components:1};case Lo:case ko:return{byteLength:2,components:4};case Ji:case Io:case Ei:return{byteLength:4,components:1};case Jc:case Zc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ro}}));typeof window!="undefined"&&(window.__THREE__?Ht("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ro);function Hd(){let r=null,t=!1,e=null,i=null;function n(s,a){i=r.requestAnimationFrame(n),e(s,a)}return{start:function(){t!==!0&&e!==null&&r!==null&&(i=r.requestAnimationFrame(n),t=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function Mp(r){let t=new WeakMap;function e(l,c){let h=l.array,d=l.usage,u=h.byteLength,f=r.createBuffer();r.bindBuffer(c,f),r.bufferData(c,h,d),l.onUploadCallback();let p;if(h instanceof Float32Array)p=r.FLOAT;else if(typeof Float16Array!="undefined"&&h instanceof Float16Array)p=r.HALF_FLOAT;else if(h instanceof Uint16Array)p=r.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=r.SHORT;else if(h instanceof Uint32Array)p=r.UNSIGNED_INT;else if(h instanceof Int32Array)p=r.INT;else if(h instanceof Int8Array)p=r.BYTE;else if(h instanceof Uint8Array)p=r.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,h){let d=c.array,u=c.updateRanges;if(r.bindBuffer(h,l),u.length===0)r.bufferSubData(h,0,d);else{u.sort(n);let f=0;for(let p=1;p<u.length;p++){let x=u[f],m=u[p];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++f,u[f]=m)}u.length=f+1;for(let p=0,x=u.length;p<x;p++){let m=u[p];r.bufferSubData(h,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(l,c){return l.start-c.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(r.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:s,remove:a,update:o}}var Sp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,wp=`#ifdef USE_ALPHAHASH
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
#endif`,Tp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ap=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ep=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Rp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Cp=`#ifdef USE_AOMAP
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
#endif`,Pp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ip=`#ifdef USE_BATCHING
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
#endif`,Lp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,kp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Dp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Np=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Up=`#ifdef USE_IRIDESCENCE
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
#endif`,Fp=`#ifdef USE_BUMPMAP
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
#endif`,Op=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Bp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Hp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Wp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,qp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Xp=`#define PI 3.141592653589793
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
} // validated`,$p=`vec3 transformedNormal = objectNormal;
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
#endif`,Yp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Jp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Zp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,jp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Kp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Qp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,tm=`#ifdef USE_ENVMAP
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
#endif`,em=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,im=`#ifdef USE_ENVMAP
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
#endif`,nm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,sm=`#ifdef USE_ENVMAP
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
#endif`,rm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,am=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,om=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,lm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,cm=`#ifdef USE_GRADIENTMAP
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
}`,hm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,um=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,dm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,fm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,pm=`#ifdef USE_ANISOTROPY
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
#endif`,mm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,gm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ym=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,xm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vm=`PhysicalMaterial material;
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
#endif`,_m=`uniform sampler2D dfgLUT;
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
}`,bm=`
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
#endif`,Mm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Sm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,wm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Tm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Am=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Em=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Cm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Pm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Im=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Lm=`#if defined( USE_POINTS_UV )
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
#endif`,km=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Dm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Nm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Um=`#if defined( USE_MORPHCOLORS )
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
#endif`,Fm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Om=`#ifdef USE_MORPHTARGETS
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
#endif`,Bm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Gm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Vm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,qm=`#ifdef USE_NORMALMAP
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
#endif`,Xm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$m=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ym=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Jm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Zm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Km=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Qm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,t0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,e0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,i0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,n0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,s0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,r0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,a0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,o0=`float getShadowMask() {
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
}`,l0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,c0=`#ifdef USE_SKINNING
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
#endif`,h0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,u0=`#ifdef USE_SKINNING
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
#endif`,d0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,f0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,p0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,m0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,g0=`#ifdef USE_TRANSMISSION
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
#endif`,y0=`#ifdef USE_TRANSMISSION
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
#endif`,x0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,v0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,b0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,M0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,S0=`uniform sampler2D t2D;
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
}`,w0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,T0=`uniform float backgroundBlurriness;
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
}`,A0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,E0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,R0=`#include <common>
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
}`,C0=`#if DEPTH_PACKING == 3200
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
}`,P0=`#define DISTANCE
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
}`,I0=`#define DISTANCE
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
}`,L0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,k0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,D0=`uniform float scale;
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
}`,N0=`uniform vec3 diffuse;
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
}`,U0=`#include <common>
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
}`,F0=`uniform vec3 diffuse;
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
}`,O0=`#define LAMBERT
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
}`,B0=`#define LAMBERT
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
}`,z0=`#define MATCAP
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
}`,G0=`#define MATCAP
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
}`,V0=`#define NORMAL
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
}`,H0=`#define NORMAL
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
}`,W0=`#define PHONG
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
}`,q0=`#define PHONG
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
}`,X0=`#define STANDARD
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
}`,$0=`#define STANDARD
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
}`,Y0=`#define TOON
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
}`,J0=`#define TOON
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
}`,Z0=`uniform float size;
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
}`,j0=`uniform vec3 diffuse;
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
}`,K0=`#include <common>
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
}`,Q0=`uniform vec3 color;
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
}`,tg=`uniform float rotation;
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
}`,eg=`uniform vec3 diffuse;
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
}`,te={alphahash_fragment:Sp,alphahash_pars_fragment:wp,alphamap_fragment:Tp,alphamap_pars_fragment:Ap,alphatest_fragment:Ep,alphatest_pars_fragment:Rp,aomap_fragment:Cp,aomap_pars_fragment:Pp,batching_pars_vertex:Ip,batching_vertex:Lp,begin_vertex:kp,beginnormal_vertex:Dp,bsdfs:Np,iridescence_fragment:Up,bumpmap_pars_fragment:Fp,clipping_planes_fragment:Op,clipping_planes_pars_fragment:Bp,clipping_planes_pars_vertex:zp,clipping_planes_vertex:Gp,color_fragment:Vp,color_pars_fragment:Hp,color_pars_vertex:Wp,color_vertex:qp,common:Xp,defaultnormal_vertex:$p,displacementmap_pars_vertex:Yp,displacementmap_vertex:Jp,emissivemap_fragment:Zp,emissivemap_pars_fragment:jp,colorspace_fragment:Kp,colorspace_pars_fragment:Qp,envmap_fragment:tm,envmap_common_pars_fragment:em,envmap_pars_fragment:im,envmap_pars_vertex:nm,envmap_physical_pars_fragment:pm,envmap_vertex:sm,fog_vertex:rm,fog_pars_vertex:am,fog_fragment:om,fog_pars_fragment:lm,gradientmap_pars_fragment:cm,lightmap_pars_fragment:hm,lights_lambert_fragment:um,lights_lambert_pars_fragment:dm,lights_pars_begin:fm,lights_toon_fragment:mm,lights_toon_pars_fragment:gm,lights_phong_fragment:ym,lights_phong_pars_fragment:xm,lights_physical_fragment:vm,lights_physical_pars_fragment:_m,lights_fragment_begin:bm,lights_fragment_maps:Mm,lights_fragment_end:Sm,lightprobes_pars_fragment:wm,logdepthbuf_fragment:Tm,logdepthbuf_pars_fragment:Am,logdepthbuf_pars_vertex:Em,logdepthbuf_vertex:Rm,map_fragment:Cm,map_pars_fragment:Pm,map_particle_fragment:Im,map_particle_pars_fragment:Lm,metalnessmap_fragment:km,metalnessmap_pars_fragment:Dm,morphinstance_vertex:Nm,morphcolor_vertex:Um,morphnormal_vertex:Fm,morphtarget_pars_vertex:Om,morphtarget_vertex:Bm,normal_fragment_begin:zm,normal_fragment_maps:Gm,normal_pars_fragment:Vm,normal_pars_vertex:Hm,normal_vertex:Wm,normalmap_pars_fragment:qm,clearcoat_normal_fragment_begin:Xm,clearcoat_normal_fragment_maps:$m,clearcoat_pars_fragment:Ym,iridescence_pars_fragment:Jm,opaque_fragment:Zm,packing:jm,premultiplied_alpha_fragment:Km,project_vertex:Qm,dithering_fragment:t0,dithering_pars_fragment:e0,roughnessmap_fragment:i0,roughnessmap_pars_fragment:n0,shadowmap_pars_fragment:s0,shadowmap_pars_vertex:r0,shadowmap_vertex:a0,shadowmask_pars_fragment:o0,skinbase_vertex:l0,skinning_pars_vertex:c0,skinning_vertex:h0,skinnormal_vertex:u0,specularmap_fragment:d0,specularmap_pars_fragment:f0,tonemapping_fragment:p0,tonemapping_pars_fragment:m0,transmission_fragment:g0,transmission_pars_fragment:y0,uv_pars_fragment:x0,uv_pars_vertex:v0,uv_vertex:_0,worldpos_vertex:b0,background_vert:M0,background_frag:S0,backgroundCube_vert:w0,backgroundCube_frag:T0,cube_vert:A0,cube_frag:E0,depth_vert:R0,depth_frag:C0,distance_vert:P0,distance_frag:I0,equirect_vert:L0,equirect_frag:k0,linedashed_vert:D0,linedashed_frag:N0,meshbasic_vert:U0,meshbasic_frag:F0,meshlambert_vert:O0,meshlambert_frag:B0,meshmatcap_vert:z0,meshmatcap_frag:G0,meshnormal_vert:V0,meshnormal_frag:H0,meshphong_vert:W0,meshphong_frag:q0,meshphysical_vert:X0,meshphysical_frag:$0,meshtoon_vert:Y0,meshtoon_frag:J0,points_vert:Z0,points_frag:j0,shadow_vert:K0,shadow_frag:Q0,sprite_vert:tg,sprite_frag:eg},ha=class extends wi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new Br(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Ti(5,5,5),s=new hi({name:"CubemapFromEquirect",uniforms:ds(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ye,blending:ls});s.uniforms.tEquirect.value=e;let a=new Xt(n,s),o=e.minFilter;return e.minFilter===Yi&&(e.minFilter=$e),new er(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(s)}},_l=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new er(1,10,null),this._boxMesh=new Xt(new Ti(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Cn||t.mapping===qn?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sd(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Md(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let n=this._boxMesh,s=this._cubeCamera;n.material=i,s.renderTarget=t,s.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),s.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Md(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function bl(r,t,e){return new ha(r,{minFilter:Yi,generateMipmaps:t,type:Zi,colorSpace:Tr,depthBuffer:e})}function ar(r,t,e){return new hi({name:r,uniforms:t,vertexShader:te.cube_vert,fragmentShader:e,side:Ye,blending:ls,depthTest:!1,depthWrite:!1})}function Md(r){return ar(r+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Sd(r){return ar(r+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var ig=256,wd=256,ng=512,mh=class{constructor(t){this._cubeMapGenerator=new _l(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let n=e*9-1,s=(n<0?Math.max(n+1,0):Math.pow(2,n))/64,a=Math.min(Math.max(ml(6/s),16),ig),o=Math.min(2*a,wd),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(s*s-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=bl(a,!1,!1),i.texture.minFilter=$e);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=sg());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,n=t.mapping===Cn||t.mapping===qn?e[0].width||e[0].image.width:e.width/8,s=Math.min(Math.max(ml(n),wd),ng);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=bl(s,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function sg(){return ar("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var vt={common:{diffuse:{value:new yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qt}},envmap:{envMap:{value:null},envMapRotation:{value:new qt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qt},normalScale:{value:new Bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new yt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0},uvTransform:{value:new qt}},sprite:{diffuse:{value:new yt(16777215)},opacity:{value:1},center:{value:new Bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}}},fn={basic:{uniforms:ii([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:ii([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new yt(0)},envMapIntensity:{value:1}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:ii([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new yt(0)},specular:{value:new yt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:ii([vt.common,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.roughnessmap,vt.metalnessmap,vt.fog,vt.lights,{emissive:{value:new yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:ii([vt.common,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.gradientmap,vt.fog,vt.lights,{emissive:{value:new yt(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:ii([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:ii([vt.points,vt.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:ii([vt.common,vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:ii([vt.common,vt.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:ii([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:ii([vt.sprite,vt.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qt}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distance:{uniforms:ii([vt.common,vt.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distance_vert,fragmentShader:te.distance_frag},shadow:{uniforms:ii([vt.lights,vt.fog,{color:{value:new yt(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};fn.physical={uniforms:ii([fn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qt},clearcoatNormalScale:{value:new Bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new qt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qt},sheen:{value:0},sheenColor:{value:new yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qt},transmissionSamplerSize:{value:new Bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qt},attenuationDistance:{value:0},attenuationColor:{value:new yt(0)},specularColor:{value:new yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qt},anisotropyVector:{value:new Bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qt}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};var xl={r:0,b:0,g:0},rg=new de,Wd=new qt;Wd.set(-1,0,0,0,1,0,0,0,1);function ag(r,t,e,i,n,s){let a=new yt(0),o=n===!0?0:1,l,c,h=null,d=0,u=null,f=new WeakMap,p=null;function x(w){let M=w.isScene===!0?w.background:null;if(M&&M.isTexture){let y=M.mapping;(y===Cn||y===qn||y===Qr||y===ta)&&w.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=m(w):M=t.get(M)}return M}function m(w){let M=w.background,y=f.get(w);y===void 0&&(y={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){y.texture.removeEventListener("dispose",y.onTextureDispose),y.texture=null,y.renderTarget.dispose(),y.renderTarget=null}},f.set(w,y));let E=w.backgroundBlurriness;if(y.texture!==M||y.version!==M.pmremVersion||y.blurriness!==E){let D=M.image;if(!(D&&(M.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;p===null&&(p=new mh(r)),y.renderTarget=p.fromTexture(M,E,y.renderTarget),y.texture!==M&&(y.texture!==null&&y.texture.removeEventListener("dispose",y.onTextureDispose),M.addEventListener("dispose",y.onTextureDispose),y.texture=M),y.version=M.pmremVersion,y.blurriness=E}return y.renderTarget.texture}function g(w){let M=!1,y=x(w);y===null?S(a,o):y&&y.isColor&&(S(y,1),M=!0);let E=r.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,s):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(r.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function _(w,M){let y=x(M);y&&y.isCubeTexture?(c===void 0&&(c=new Xt(new Ti(1,1,1),new hi({name:"BackgroundCubeMaterial",uniforms:ds(fn.backgroundCube.uniforms),vertexShader:fn.backgroundCube.vertexShader,fragmentShader:fn.backgroundCube.fragmentShader,side:Ye,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,D,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(rg.makeRotationFromEuler(M.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Wd),c.material.toneMapped=re.getTransfer(y.colorSpace)!==ue,(h!==y||d!==y.version||u!==r.toneMapping)&&(c.material.needsUpdate=!0,h=y,d=y.version,u=r.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Xt(new Fi(2,2),new hi({name:"BackgroundMaterial",uniforms:ds(fn.background.uniforms),vertexShader:fn.background.vertexShader,fragmentShader:fn.background.fragmentShader,side:Wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=re.getTransfer(y.colorSpace)!==ue,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||d!==y.version||u!==r.toneMapping)&&(l.material.needsUpdate=!0,h=y,d=y.version,u=r.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function S(w,M){w.getRGB(xl,sh(r)),e.buffers.color.setClear(xl.r,xl.g,xl.b,M,s)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(w,M=1){a.set(w),o=M,S(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,S(a,o)},render:g,addToRenderList:_,dispose:b}}function og(r,t){let e=r.getParameter(r.MAX_VERTEX_ATTRIBS),i={},n=u(null),s=n,a=!1;function o(k,N,I,U,R){let z=!1,O=d(k,U,I,N);s!==O&&(s=O,c(s.object)),z=f(k,U,I,R),z&&p(k,U,I,R),R!==null&&t.update(R,r.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,b(k,N,I,U),R!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(R).buffer))}function l(){return r.createVertexArray()}function c(k){return r.bindVertexArray(k)}function h(k){return r.deleteVertexArray(k)}function d(k,N,I,U){let R=U.wireframe===!0,z=i[N.id];z===void 0&&(z={},i[N.id]=z);let O=k.isInstancedMesh===!0?k.id:0,J=z[O];J===void 0&&(J={},z[O]=J);let G=J[I.id];G===void 0&&(G={},J[I.id]=G);let W=G[R];return W===void 0&&(W=u(l()),G[R]=W),W}function u(k){let N=[],I=[],U=[];for(let R=0;R<e;R++)N[R]=0,I[R]=0,U[R]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:I,attributeDivisors:U,object:k,attributes:{},index:null}}function f(k,N,I,U){let R=s.attributes,z=N.attributes,O=0,J=I.getAttributes();for(let G in J)if(J[G].location>=0){let K=R[G],st=z[G];if(st===void 0&&(G==="instanceMatrix"&&k.instanceMatrix&&(st=k.instanceMatrix),G==="instanceColor"&&k.instanceColor&&(st=k.instanceColor)),K===void 0||K.attribute!==st||st&&K.data!==st.data)return!0;O++}return s.attributesNum!==O||s.index!==U}function p(k,N,I,U){let R={},z=N.attributes,O=0,J=I.getAttributes();for(let G in J)if(J[G].location>=0){let K=z[G];K===void 0&&(G==="instanceMatrix"&&k.instanceMatrix&&(K=k.instanceMatrix),G==="instanceColor"&&k.instanceColor&&(K=k.instanceColor));let st={};st.attribute=K,K&&K.data&&(st.data=K.data),R[G]=st,O++}s.attributes=R,s.attributesNum=O,s.index=U}function x(){let k=s.newAttributes;for(let N=0,I=k.length;N<I;N++)k[N]=0}function m(k){g(k,0)}function g(k,N){let I=s.newAttributes,U=s.enabledAttributes,R=s.attributeDivisors;I[k]=1,U[k]===0&&(r.enableVertexAttribArray(k),U[k]=1),R[k]!==N&&(r.vertexAttribDivisor(k,N),R[k]=N)}function _(){let k=s.newAttributes,N=s.enabledAttributes;for(let I=0,U=N.length;I<U;I++)N[I]!==k[I]&&(r.disableVertexAttribArray(I),N[I]=0)}function S(k,N,I,U,R,z,O){O===!0?r.vertexAttribIPointer(k,N,I,R,z):r.vertexAttribPointer(k,N,I,U,R,z)}function b(k,N,I,U){x();let R=U.attributes,z=I.getAttributes(),O=N.defaultAttributeValues;for(let J in z){let G=z[J];if(G.location>=0){let W=R[J];if(W===void 0&&(J==="instanceMatrix"&&k.instanceMatrix&&(W=k.instanceMatrix),J==="instanceColor"&&k.instanceColor&&(W=k.instanceColor)),W!==void 0){let K=W.normalized,st=W.itemSize,Tt=t.get(W);if(Tt===void 0)continue;let $=Tt.buffer,lt=Tt.type,wt=Tt.bytesPerElement,Nt=lt===r.INT||lt===r.UNSIGNED_INT||W.gpuType===Io;if(W.isInterleavedBufferAttribute){let ut=W.data,Pt=ut.isInterleavedBuffer===!0?ut.stride:ut.itemSize,ce=W.offset;if(ut.isInstancedInterleavedBuffer||ut.isInstancedBufferAttribute){for(let Ft=0;Ft<G.locationSize;Ft++)g(G.location+Ft,ut.meshPerAttribute);k.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let Ft=0;Ft<G.locationSize;Ft++)m(G.location+Ft);r.bindBuffer(r.ARRAY_BUFFER,$);for(let Ft=0;Ft<G.locationSize;Ft++)S(G.location+Ft,st/G.locationSize,lt,K,Pt*wt,(ce+st/G.locationSize*Ft)*wt,Nt)}else{if(W.isInstancedBufferAttribute){for(let ut=0;ut<G.locationSize;ut++)g(G.location+ut,W.meshPerAttribute);k.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let ut=0;ut<G.locationSize;ut++)m(G.location+ut);r.bindBuffer(r.ARRAY_BUFFER,$);for(let ut=0;ut<G.locationSize;ut++)S(G.location+ut,st/G.locationSize,lt,K,st*wt,st/G.locationSize*ut*wt,Nt)}}else if(O!==void 0){let K=O[J];if(K!==void 0)switch(K.length){case 2:r.vertexAttrib2fv(G.location,K);break;case 3:r.vertexAttrib3fv(G.location,K);break;case 4:r.vertexAttrib4fv(G.location,K);break;default:r.vertexAttrib1fv(G.location,K)}}}}_()}function w(){D();for(let k in i){let N=i[k];for(let I in N){let U=N[I];for(let R in U){let z=U[R];for(let O in z)h(z[O].object),delete z[O];delete U[R]}}delete i[k]}}function M(k){if(i[k.id]===void 0)return;let N=i[k.id];for(let I in N){let U=N[I];for(let R in U){let z=U[R];for(let O in z)h(z[O].object),delete z[O];delete U[R]}}delete i[k.id]}function y(k){for(let N in i){let I=i[N];for(let U in I){let R=I[U];if(R[k.id]===void 0)continue;let z=R[k.id];for(let O in z)h(z[O].object),delete z[O];delete R[k.id]}}}function E(k){for(let N in i){let I=i[N],U=k.isInstancedMesh===!0?k.id:0,R=I[U];if(R!==void 0){for(let z in R){let O=R[z];for(let J in O)h(O[J].object),delete O[J];delete R[z]}delete I[U],Object.keys(I).length===0&&delete i[N]}}}function D(){C(),a=!0,s!==n&&(s=n,c(s.object))}function C(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:D,resetDefaultState:C,dispose:w,releaseStatesOfGeometry:M,releaseStatesOfObject:E,releaseStatesOfProgram:y,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function lg(r,t,e){let i;function n(l){i=l}function s(l,c){r.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(r.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,i,1)}this.setMode=n,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function cg(r,t,e,i){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");n=r.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(y){return!(y!==ji&&i.convert(y)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let E=y===Zi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==gi&&y!==Ei&&!E&&i.convert(y)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Ht("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Ht("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Ht("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),p=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),g=r.getParameter(r.MAX_VERTEX_ATTRIBS),_=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),S=r.getParameter(r.MAX_VARYING_VECTORS),b=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),w=r.getParameter(r.MAX_SAMPLES),M=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:S,maxFragmentUniforms:b,maxSamples:w,samples:M}}function hg(r){let t=this,e=null,i=0,n=!1,s=!1,a=new Si,o=new qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||i!==0||n;return n=u,i=d.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let p=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,g=r.get(d);if(!n||p===null||p.length===0||s&&!m)s?h(null):c();else{let _=s?0:i,S=_*4,b=g.clippingState||null;l.value=b,b=h(p,u,S,f);for(let w=0;w!==S;++w)b[w]=e[w];g.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,u,f,p){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=f+x*4,_=u.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let S=0,b=f;S!==x;++S,b+=4)a.copy(d[S]).applyMatrix4(_,o),a.normal.toArray(m,b),m[b+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var Td=256,ug=3,dg=20,qd=256,Xd=16,fg=3,pg=new V,mg=new yt,Ml=class r{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new _l(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,s={}){let{size:a=256,position:o=pg}=s,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(mg));let m=new er(i,n,h);return m.position.copy(o),m.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=p,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Td,ml(t))}_fromTexture(t,e){t.mapping===Cn||t.mapping===qn?this._setSize(t.image.length===0?Td:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=bl(t,!1,!1),i=Math.log2(t)-ug;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=bl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=gg(),this._integrationMaterial=yg());let e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/Xd);for(let a=0;a<=i;a++){let o=r.lodToRoughness(a,i);if(a>i-fg)s.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(qd*Math.pow(o,4)))+.5:0;n.roughness.value=o,n.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=xg());let i=this._blurMaterial,n=i.uniforms,s=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=s.texture,this._cubeMapGenerator.render(t,0,i),n.envMap.value=t.texture,this._cubeMapGenerator.render(s,0,i)}};function gg(){return ar("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${qd}u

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
	`)}function yg(){return ar("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Xd}},`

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
	`)}function xg(){return ar("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${dg}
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
	`)}function vg(r){let t=new WeakMap,e=new WeakMap,i=null;function n(u,f=!1){return u==null?null:f?a(u):s(u)}function s(u){if(u&&u.isTexture){let f=u.mapping;if(f===Qr||f===ta)if(t.has(u)){let p=t.get(u).texture;return o(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let x=new ha(p.height);return x.fromEquirectangularTexture(r,u),t.set(u,x),u.addEventListener("dispose",c),o(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,p=f===Qr||f===ta,x=f===Cn||f===qn;if(p||x){let m=e.get(u),g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return i===null&&(i=new Ml(r)),m=p?i.fromEquirectangular(u,m):i.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let _=u.image;return p&&_&&_.height>0||x&&_&&l(_)?(i===null&&(i=new Ml(r)),m=p?i.fromEquirectangular(u):i.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,f){return f===Qr?u.mapping=Cn:f===ta&&(u.mapping=qn),u}function l(u){let f=0,p=6;for(let x=0;x<p;x++)u[x]!==void 0&&f++;return f===p}function c(u){let f=u.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:d}}function _g(r){let t={};function e(i){if(t[i]!==void 0)return t[i];let n=r.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&rn("WebGLRenderer: "+i+" extension not supported."),n}}}function bg(r,t,e,i){let n={},s=new WeakMap,a=new FinalizationRegistry(p=>delete n[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete n[p.id],a.unregister(p);let x=s.get(p);x&&(t.remove(x),s.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,x){return n[x.id]!==void 0||(x.addEventListener("dispose",o),n[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(p){let x=p.attributes;for(let m in x)t.update(x[m],r.ARRAY_BUFFER)}function d(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let _=x!==null?x.count:m.count-1,S=m.count>=65535?kr:Lr,b=new S(Math.ceil(_/3)*6,1),w=b.array;if(x!==null){let y=x.array;g=x.version;for(let E=0,D=0;E<_;E+=3){let C=y[E+0],k=y[E+1],N=y[E+2];w[D++]=C,w[D++]=k,w[D++]=k,w[D++]=N,w[D++]=N,w[D++]=C}}else{g=m.version;for(let y=0,E=0;y<_;y+=3){let D=y+0,C=y+1,k=y+2;w[E++]=D,w[E++]=C,w[E++]=C,w[E++]=k,w[E++]=k,w[E++]=D}}b.version=g;let M=s.get(p);M&&t.remove(M),s.set(p,b)}function u(p){let x=s.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&d(p)}else d(p);return s.get(p)}function f(){for(let p in n){let x=n[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function Mg(r,t,e){let i;function n(d){i=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function l(d,u){r.drawElements(i,u,s,d*a),e.update(u,i,1)}function c(d,u,f){f!==0&&(r.drawElementsInstanced(i,u,s,d*a,f),e.update(u,i,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,s,d,0,f);let x=0;for(let m=0;m<f;m++)x+=u[m];e.update(x,i,1)}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Sg(r){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(e.calls++,a){case r.TRIANGLES:e.triangles+=o*(s/3);break;case r.LINES:e.lines+=o*(s/2);break;case r.LINE_STRIP:e.lines+=o*(s-1);break;case r.LINE_LOOP:e.lines+=o*s;break;case r.POINTS:e.points+=o*s;break;default:Ot("WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function wg(r,t,e){let i=new WeakMap,n=new Se;function s(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==d){let D=function(){y.dispose(),i.delete(o),o.removeEventListener("dispose",D)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],S=0;f===!0&&(S=1),p===!0&&(S=2),x===!0&&(S=3);let b=o.attributes.position.count*S,w=1;b>t.maxTextureSize&&(w=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let M=new Float32Array(b*w*4*d),y=new Cr(M,b,w,d);y.type=Ei,y.needsUpdate=!0;let E=S*4;for(let C=0;C<d;C++){let k=m[C],N=g[C],I=_[C],U=b*w*4*C;for(let R=0;R<k.count;R++){let z=R*E;f===!0&&(n.fromBufferAttribute(k,R),M[U+z+0]=n.x,M[U+z+1]=n.y,M[U+z+2]=n.z,M[U+z+3]=0),p===!0&&(n.fromBufferAttribute(N,R),M[U+z+4]=n.x,M[U+z+5]=n.y,M[U+z+6]=n.z,M[U+z+7]=0),x===!0&&(n.fromBufferAttribute(I,R),M[U+z+8]=n.x,M[U+z+9]=n.y,M[U+z+10]=n.z,M[U+z+11]=I.itemSize===4?n.w:1)}}u={count:d,texture:y,size:new Bt(b,w)},i.set(o,u),o.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",a.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(r,"morphTargetBaseInfluence",p),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",u.size)}return{update:s}}function Tg(r,t,e,i,n){let s=new WeakMap;function a(c){let h=n.render.frame,d=c.geometry,u=t.get(c,d);if(s.get(u)!==h&&(t.update(u),s.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==h&&(e.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,r.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==h&&(f.update(),s.set(f,h))}return u}function o(){s=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Ag={[Oc]:"LINEAR_TONE_MAPPING",[Bc]:"REINHARD_TONE_MAPPING",[zc]:"CINEON_TONE_MAPPING",[Gc]:"ACES_FILMIC_TONE_MAPPING",[Hc]:"AGX_TONE_MAPPING",[Wc]:"NEUTRAL_TONE_MAPPING",[Vc]:"CUSTOM_TONE_MAPPING"};function Eg(r,t,e,i,n,s){let a=new wi(t,e,{type:r,depthBuffer:n,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Oe;h.setAttribute("position",new ye([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ye([0,2,0,0,2,0],2));let d=new uo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Xt(h,d),f=new Yr(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,_=null,S=[],b=!1,w=performance.now();this.setSize=function(M,y){a.setSize(M,y),o!==null&&o.setSize(M,y),l!==null&&l.setSize(M,y);for(let E=0;E<S.length;E++){let D=S[E];D.setSize&&D.setSize(M,y)}},this.setEffects=function(M){S=M,b=S.length>0&&S[0].isRenderPass===!0;let y=a.width,E=a.height;S.length>0&&o===null&&(o=new wi(y,E,{type:Zi,depthBuffer:!1,stencilBuffer:!1}),l=new wi(y,E,{type:Zi,depthBuffer:!1,stencilBuffer:!1}));let D=n===!0&&S.some(C=>C.needsDepthTexture===!0);D!==(a.depthTexture!==null)&&(D===!0&&c===null&&(c=new Rn(y,E),s===!0&&(c.format=un,c.type=hs)),a.dispose(),a.depthTexture=D?c:null,a.resolveDepthBuffer=D,a.storeMultisampledDepthBuffer=D);for(let C=0;C<S.length;C++){let k=S[C];k.setSize&&k.setSize(y,E),D&&k.needsDepthTexture===!0&&k.setDepthTexture&&k.setDepthTexture(c)}},this.begin=function(M,y){if(m||M.toneMapping===Oi&&S.length===0)return!1;if(_=y,y!==null){let E=y.width,D=y.height;(a.width!==E||a.height!==D)&&this.setSize(E,D)}return b===!1&&M.setRenderTarget(a),g=M.toneMapping,M.toneMapping=Oi,!0},this.hasRenderPass=function(){return b},this.end=function(M){M.toneMapping=g,m=!0;let y=performance.now(),E=(y-w)/1e3;w=y;let D=a,C=o;for(let k=0;k<S.length;k++){let N=S[k];N.enabled!==!1&&(N.render(M,C,D,E),N.needsSwap!==!1&&(D=C,C=C===o?l:o))}if(p!==M.outputColorSpace||x!==M.toneMapping){p=M.outputColorSpace,x=M.toneMapping,d.defines={},re.getTransfer(p)===ue&&(d.defines.SRGB_TRANSFER="");let k=Ag[x];k&&(d.defines[k]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=D.texture,M.setRenderTarget(_),M.render(u,f),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var $d=new ci,Yd=new Rn(1,1),Jd=new zr(1),Zd=new Cr,jd=new oo,Kd=new Br,Ad=[],Ed=[],Rd=new Float32Array(16),Cd=new Float32Array(9),Pd=new Float32Array(4);function or(r,t,e){let i=r[0];if(i<=0||i>0)return r;let n=t*e,s=Ad[n];if(s===void 0&&(s=new Float32Array(n),Ad[n]=s),t!==0){i.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,r[a].toArray(s,o)}return s}function He(r,t){if(r.length!==t.length)return!1;for(let e=0,i=r.length;e<i;e++)if(r[e]!==t[e])return!1;return!0}function We(r,t){for(let e=0,i=t.length;e<i;e++)r[e]=t[e]}function wl(r,t){let e=Ed[t];e===void 0&&(e=new Int32Array(t),Ed[t]=e);for(let i=0;i!==t;++i)e[i]=r.allocateTextureUnit();return e}function Rg(r,t){let e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function Cg(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;r.uniform2fv(this.addr,t),We(e,t)}}function Pg(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(He(e,t))return;r.uniform3fv(this.addr,t),We(e,t)}}function Ig(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;r.uniform4fv(this.addr,t),We(e,t)}}function Lg(r,t){let e=this.cache,i=t.elements;if(i===void 0){if(He(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),We(e,t)}else{if(He(e,i))return;Pd.set(i),r.uniformMatrix2fv(this.addr,!1,Pd),We(e,i)}}function kg(r,t){let e=this.cache,i=t.elements;if(i===void 0){if(He(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),We(e,t)}else{if(He(e,i))return;Cd.set(i),r.uniformMatrix3fv(this.addr,!1,Cd),We(e,i)}}function Dg(r,t){let e=this.cache,i=t.elements;if(i===void 0){if(He(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),We(e,t)}else{if(He(e,i))return;Rd.set(i),r.uniformMatrix4fv(this.addr,!1,Rd),We(e,i)}}function Ng(r,t){let e=this.cache;t=Number(t),e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function Ug(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;r.uniform2iv(this.addr,t),We(e,t)}}function Fg(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;r.uniform3iv(this.addr,t),We(e,t)}}function Og(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;r.uniform4iv(this.addr,t),We(e,t)}}function Bg(r,t){let e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function zg(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;r.uniform2uiv(this.addr,t),We(e,t)}}function Gg(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;r.uniform3uiv(this.addr,t),We(e,t)}}function Vg(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;r.uniform4uiv(this.addr,t),We(e,t)}}function Tl(r){return r.version===0&&(r.compareFunction=eh,r.needsUpdate=!0),r}function Hg(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let s;this.type===r.SAMPLER_2D_SHADOW?s=Tl(Yd):s=$d,e.setTexture2D(t||s,n)}function Wg(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||jd,n)}function qg(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let s;this.type===r.SAMPLER_CUBE_SHADOW?s=Tl(Jd):s=Kd,e.setTextureCube(t||s,n)}function Xg(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Zd,n)}function $g(r){switch(r){case 5126:return Rg;case 35664:return Cg;case 35665:return Pg;case 35666:return Ig;case 35674:return Lg;case 35675:return kg;case 35676:return Dg;case 5124:case 35670:return Ng;case 35667:case 35671:return Ug;case 35668:case 35672:return Fg;case 35669:case 35673:return Og;case 5125:return Bg;case 36294:return zg;case 36295:return Gg;case 36296:return Vg;case 35678:case 36198:case 36298:case 36306:case 35682:return Hg;case 35679:case 36299:case 36307:return Wg;case 35680:case 36300:case 36308:case 36293:return qg;case 36289:case 36303:case 36311:case 36292:return Xg}}function Yg(r,t){r.uniform1fv(this.addr,t)}function Jg(r,t){let e=or(t,this.size,2);r.uniform2fv(this.addr,e)}function Zg(r,t){let e=or(t,this.size,3);r.uniform3fv(this.addr,e)}function jg(r,t){let e=or(t,this.size,4);r.uniform4fv(this.addr,e)}function Kg(r,t){let e=or(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function Qg(r,t){let e=or(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function ty(r,t){let e=or(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function ey(r,t){r.uniform1iv(this.addr,t)}function iy(r,t){r.uniform2iv(this.addr,t)}function ny(r,t){r.uniform3iv(this.addr,t)}function sy(r,t){r.uniform4iv(this.addr,t)}function ry(r,t){r.uniform1uiv(this.addr,t)}function ay(r,t){r.uniform2uiv(this.addr,t)}function oy(r,t){r.uniform3uiv(this.addr,t)}function ly(r,t){r.uniform4uiv(this.addr,t)}function cy(r,t,e){let i=this.cache,n=t.length,s=wl(e,n);He(i,s)||(r.uniform1iv(this.addr,s),We(i,s));let a;this.type===r.SAMPLER_2D_SHADOW?a=Tl(Yd):a=$d;for(let o=0;o!==n;++o)e.setTexture2D(t[o]||a,s[o])}function hy(r,t,e){let i=this.cache,n=t.length,s=wl(e,n);He(i,s)||(r.uniform1iv(this.addr,s),We(i,s));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||jd,s[a])}function uy(r,t,e){let i=this.cache,n=t.length,s=wl(e,n);He(i,s)||(r.uniform1iv(this.addr,s),We(i,s));let a;this.type===r.SAMPLER_CUBE_SHADOW?a=Tl(Jd):a=Kd;for(let o=0;o!==n;++o)e.setTextureCube(t[o]||a,s[o])}function dy(r,t,e){let i=this.cache,n=t.length,s=wl(e,n);He(i,s)||(r.uniform1iv(this.addr,s),We(i,s));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||Zd,s[a])}function fy(r){switch(r){case 5126:return Yg;case 35664:return Jg;case 35665:return Zg;case 35666:return jg;case 35674:return Kg;case 35675:return Qg;case 35676:return ty;case 5124:case 35670:return ey;case 35667:case 35671:return iy;case 35668:case 35672:return ny;case 35669:case 35673:return sy;case 5125:return ry;case 36294:return ay;case 36295:return oy;case 36296:return ly;case 35678:case 36198:case 36298:case 36306:case 35682:return cy;case 35679:case 36299:case 36307:return hy;case 35680:case 36300:case 36308:case 36293:return uy;case 36289:case 36303:case 36311:case 36292:return dy}}var gh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=$g(e.type)}},yh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=fy(e.type)}},xh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let s=0,a=n.length;s!==a;++s){let o=n[s];o.setValue(t,e[o.id],i)}}},fh=/(\w+)(\])?(\[|\.)?/g;function Id(r,t){r.seq.push(t),r.map[t.id]=t}function py(r,t,e){let i=r.name,n=i.length;for(fh.lastIndex=0;;){let s=fh.exec(i),a=fh.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===n){Id(e,c===void 0?new gh(o,r,t):new yh(o,r,t));break}else{let d=e.map[o];d===void 0&&(d=new xh(o),Id(e,d)),e=d}}}var rr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);py(o,l,this)}let n=[],s=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(a):s.push(a);n.length>0&&(this.seq=n.concat(s))}setValue(t,e,i,n){let s=this.map[e];s!==void 0&&s.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let s=0,a=e.length;s!==a;++s){let o=e[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,s=t.length;n!==s;++n){let a=t[n];a.id in e&&i.push(a)}return i}};function Ld(r,t,e){let i=r.createShader(t);return r.shaderSource(i,e),r.compileShader(i),i}var my=37297,gy=0;function yy(r,t){let e=r.split(`
`),i=[],n=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=n;a<s;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var kd=new qt;function xy(r){re._getMatrix(kd,re.workingColorSpace,r);let t=`mat3( ${kd.elements.map(e=>e.toFixed(4))} )`;switch(re.getTransfer(r)){case Ar:return[t,"LinearTransferOETF"];case ue:return[t,"sRGBTransferOETF"];default:return Ht("WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function Dd(r,t,e){let i=r.getShaderParameter(t,r.COMPILE_STATUS),s=(r.getShaderInfoLog(t)||"").trim();if(i&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+s+`

`+yy(r.getShaderSource(t),o)}else return s}function vy(r,t){let e=xy(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var _y={[Oc]:"Linear",[Bc]:"Reinhard",[zc]:"Cineon",[Gc]:"ACESFilmic",[Hc]:"AgX",[Wc]:"Neutral",[Vc]:"Custom"};function by(r,t){let e=_y[t];return e===void 0?(Ht("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var vl=new V;function My(){re.getLuminanceCoefficients(vl);let r=vl.x.toFixed(4),t=vl.y.toFixed(4),e=vl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Sy(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ca).join(`
`)}function wy(r){let t=[];for(let e in r){let i=r[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Ty(r,t){let e={},i=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let s=r.getActiveAttrib(t,n),a=s.name,o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:r.getAttribLocation(t,a),locationSize:o}}return e}function ca(r){return r!==""}function Nd(r,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ud(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ay=/^[ \t]*#include +<([\w\d./]+)>/gm;function vh(r){return r.replace(Ay,Ey)}function Ey(r,t){let e=te[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return vh(e)}var Ry=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fd(r){return r.replace(Ry,Cy)}function Cy(r,t,e,i){let n="";for(let s=parseInt(t);s<parseInt(e);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function Od(r){let t=`precision ${r.precision} float;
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
#define LOW_PRECISION`),t}var Py={[Kr]:"SHADOWMAP_TYPE_PCF",[ir]:"SHADOWMAP_TYPE_VSM"};function Iy(r){return Py[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Ly={[qn]:"ENVMAP_MODE_REFRACTION"};function ky(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":Ly[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Dy={[Co]:"ENVMAP_BLENDING_MULTIPLY",[ed]:"ENVMAP_BLENDING_MIX",[id]:"ENVMAP_BLENDING_ADD"};function Ny(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":Dy[r.combine]||"ENVMAP_BLENDING_NONE"}function Uy(r,t,e,i){let n=r.getContext(),s=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Iy(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=ky(e),d=Ny(e),u=Sy(e),f=wy(s),p=n.createProgram(),x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(ca).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(ca).join(`
`),m.length>0&&(m+=`
`)):(x=[Od(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ca).join(`
`),m=[Od(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Oi?"#define TONE_MAPPING":"",e.toneMapping!==Oi?te.tonemapping_pars_fragment:"",e.toneMapping!==Oi?by("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,vy("linearToOutputTexel",e.outputColorSpace),My(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ca).join(`
`)),a=vh(a),a=Nd(a,e),a=Ud(a,e),o=vh(o),o=Nd(o,e),o=Ud(o,e),a=Fd(a),o=Fd(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===nh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===nh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=g+x+a,S=g+m+o,b=Ld(n,n.VERTEX_SHADER,_),w=Ld(n,n.FRAGMENT_SHADER,S);n.attachShader(p,b),n.attachShader(p,w),e.index0AttributeName!==void 0?n.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(p,0,"position"),n.linkProgram(p);function M(C){if(r.debug.checkShaderErrors){let k=n.getProgramInfoLog(p)||"",N=n.getShaderInfoLog(b)||"",I=n.getShaderInfoLog(w)||"",U=k.trim(),R=N.trim(),z=I.trim(),O=!0,J=!0;if(n.getProgramParameter(p,n.LINK_STATUS)===!1)if(O=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(n,p,b,w);else{let G=Dd(n,b,"vertex"),W=Dd(n,w,"fragment");Ot("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(p,n.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+U+`
`+G+`
`+W)}else U!==""?Ht("WebGLProgram: Program Info Log:",U):(R===""||z==="")&&(J=!1);J&&(C.diagnostics={runnable:O,programLog:U,vertexShader:{log:R,prefix:x},fragmentShader:{log:z,prefix:m}})}n.deleteShader(b),n.deleteShader(w),y=new rr(n,p),E=Ty(n,p)}let y;this.getUniforms=function(){return y===void 0&&M(this),y};let E;this.getAttributes=function(){return E===void 0&&M(this),E};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=n.getProgramParameter(p,my)),D},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=gy++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=b,this.fragmentShader=w,this}var Fy=0,_h=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new bh(t),e.set(t,i)),i}},bh=class{constructor(t){this.id=Fy++,this.code=t,this.usedTimes=0}};function Oy(r){return r===Xn||r===ra||r===aa}function By(r,t,e,i,n,s){let a=new Ys,o=new _h,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(y){return l.add(y),y===0?"uv":`uv${y}`}function p(y,E,D,C,k,N){let I=C.fog,U=k.geometry,R=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?C.environment:null,z=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,O=t.get(y.envMap||R,z),J=u[y.type],G=i.precision;y.precision!==null&&(G=i.getMaxPrecision(y.precision),G!==y.precision&&Ht("WebGLProgram.getParameters:",y.precision,"not supported, using",G,"instead."));let W=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,K=W!==void 0?W.length:0,st=0;U.morphAttributes.position!==void 0&&(st=1),U.morphAttributes.normal!==void 0&&(st=2),U.morphAttributes.color!==void 0&&(st=3);let Tt,$,lt,wt;if(J){let bt=fn[J];Tt=bt.vertexShader,$=bt.fragmentShader}else{Tt=y.vertexShader,$=y.fragmentShader;let bt=o.getVertexShaderStage(y),Kt=o.getFragmentShaderStage(y);o.update(y,bt,Kt),lt=bt.id,wt=Kt.id}let Nt=r.getRenderTarget(),ut=r.state.buffers.depth.getReversed(),Pt=k.isInstancedMesh===!0,ce=k.isBatchedMesh===!0,Ft=!!y.map,le=!!y.matcap,xe=!!O,ee=xe&&O.isPMREMTexture===!0,De=!!y.aoMap,Ae=!!y.lightMap,Je=!!y.bumpMap&&y.wireframe===!1,ve=!!y.normalMap,di=!!y.displacementMap,Ne=!!y.emissiveMap,vi=!!y.metalnessMap,Pi=!!y.roughnessMap,Ii=y.anisotropy>0,B=y.clearcoat>0,Li=y.diffuseRoughness>0,Ee=y.dispersion>0,Re=y.retroreflectivity>0,ft=y.iridescence>0,Be=y.sheen>0,zt=y.transmission>0,Yt=Ii&&!!y.anisotropyMap,P=B&&!!y.clearcoatMap,T=B&&!!y.clearcoatNormalMap,q=B&&!!y.clearcoatRoughnessMap,rt=Li&&!!y.diffuseRoughnessMap,nt=ft&&!!y.iridescenceMap,ht=ft&&!!y.iridescenceThicknessMap,pt=Be&&!!y.sheenColorMap,et=Be&&!!y.sheenRoughnessMap,it=!!y.specularMap,dt=!!y.specularColorMap,At=!!y.specularIntensityMap,L=zt&&!!y.transmissionMap,Q=zt&&!!y.thicknessMap,at=!!y.gradientMap,ct=!!y.alphaMap,xt=y.alphaTest>0,_t=!!y.alphaHash,Gt=!!y.extensions,ot=Oi;y.toneMapped&&(Nt===null||Nt.isXRRenderTarget===!0)&&(ot=r.toneMapping);let Zt=ee?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,Lt={shaderID:J,shaderType:y.type,shaderName:y.name,vertexShader:Tt,fragmentShader:$,defines:y.defines,customVertexShaderID:lt,customFragmentShaderID:wt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:G,batching:ce,batchingColor:ce&&k._colorsTexture!==null,instancing:Pt,instancingColor:Pt&&k.instanceColor!==null,instancingMorph:Pt&&k.morphTexture!==null,outputColorSpace:Nt===null?r.outputColorSpace:Nt.isXRRenderTarget===!0?Nt.texture.colorSpace:re.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Ft,matcap:le,envMap:xe,envMapMode:xe&&O.mapping,envMapPMREM:ee,envMapMaxLod:ee?Zt.length-1:null,envMapSize:ee?Zt[0].width:null,aoMap:De,lightMap:Ae,bumpMap:Je,normalMap:ve,displacementMap:di,emissiveMap:Ne,normalMapObjectSpace:ve&&y.normalMapType===rd,normalMapTangentSpace:ve&&y.normalMapType===pl,packedNormalMap:ve&&y.normalMapType===pl&&Oy(y.normalMap.format),metalnessMap:vi,roughnessMap:Pi,anisotropy:Ii,anisotropyMap:Yt,clearcoat:B,clearcoatMap:P,clearcoatNormalMap:T,clearcoatRoughnessMap:q,diffuseRoughness:Li,diffuseRoughnessMap:rt,dispersion:Ee,retroreflection:Re,iridescence:ft,iridescenceMap:nt,iridescenceThicknessMap:ht,sheen:Be,sheenColorMap:pt,sheenRoughnessMap:et,specularMap:it,specularColorMap:dt,specularIntensityMap:At,transmission:zt,transmissionMap:L,thicknessMap:Q,gradientMap:at,opaque:y.transparent===!1&&y.blending===nr&&y.alphaToCoverage===!1,alphaMap:ct,alphaTest:xt,alphaHash:_t,combine:y.combine,mapUv:Ft&&f(y.map.channel),aoMapUv:De&&f(y.aoMap.channel),lightMapUv:Ae&&f(y.lightMap.channel),bumpMapUv:Je&&f(y.bumpMap.channel),normalMapUv:ve&&f(y.normalMap.channel),displacementMapUv:di&&f(y.displacementMap.channel),emissiveMapUv:Ne&&f(y.emissiveMap.channel),metalnessMapUv:vi&&f(y.metalnessMap.channel),roughnessMapUv:Pi&&f(y.roughnessMap.channel),anisotropyMapUv:Yt&&f(y.anisotropyMap.channel),clearcoatMapUv:P&&f(y.clearcoatMap.channel),clearcoatNormalMapUv:T&&f(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&f(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:rt&&f(y.diffuseRoughnessMap.channel),iridescenceMapUv:nt&&f(y.iridescenceMap.channel),iridescenceThicknessMapUv:ht&&f(y.iridescenceThicknessMap.channel),sheenColorMapUv:pt&&f(y.sheenColorMap.channel),sheenRoughnessMapUv:et&&f(y.sheenRoughnessMap.channel),specularMapUv:it&&f(y.specularMap.channel),specularColorMapUv:dt&&f(y.specularColorMap.channel),specularIntensityMapUv:At&&f(y.specularIntensityMap.channel),transmissionMapUv:L&&f(y.transmissionMap.channel),thicknessMapUv:Q&&f(y.thicknessMap.channel),alphaMapUv:ct&&f(y.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(ve||Ii),vertexNormals:!!U.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!U.attributes.uv&&(Ft||ct),fog:!!I,useFog:y.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||U.attributes.normal===void 0&&ve===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ut,skinning:k.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:st,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(bt=>bt.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:y.dithering,shadowMapEnabled:r.shadowMap.enabled&&D.length>0,shadowMapType:r.shadowMap.type,toneMapping:ot,decodeVideoTexture:Ft&&y.map.isVideoTexture===!0&&re.getTransfer(y.map.colorSpace)===ue,decodeVideoTextureEmissive:Ne&&y.emissiveMap.isVideoTexture===!0&&re.getTransfer(y.emissiveMap.colorSpace)===ue,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===ui,flipSided:y.side===Ye,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Gt&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Gt&&y.extensions.multiDraw===!0||ce)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Lt.vertexUv1s=l.has(1),Lt.vertexUv2s=l.has(2),Lt.vertexUv3s=l.has(3),l.clear(),Lt}function x(y){let E=[];if(y.shaderID?E.push(y.shaderID):(E.push(y.customVertexShaderID),E.push(y.customFragmentShaderID)),y.defines!==void 0)for(let D in y.defines)E.push(D),E.push(y.defines[D]);return y.isRawShaderMaterial===!1&&(m(E,y),g(E,y)),E.push(y.customProgramCacheKey),E.join()}function m(y,E){y.push(E.precision),y.push(E.outputColorSpace),y.push(E.envMapMode),y.push(E.envMapPMREM),y.push(E.envMapMaxLod),y.push(E.envMapSize),y.push(E.mapUv),y.push(E.alphaMapUv),y.push(E.lightMapUv),y.push(E.aoMapUv),y.push(E.bumpMapUv),y.push(E.normalMapUv),y.push(E.displacementMapUv),y.push(E.emissiveMapUv),y.push(E.metalnessMapUv),y.push(E.roughnessMapUv),y.push(E.anisotropyMapUv),y.push(E.clearcoatMapUv),y.push(E.clearcoatNormalMapUv),y.push(E.clearcoatRoughnessMapUv),y.push(E.diffuseRoughnessMapUv),y.push(E.iridescenceMapUv),y.push(E.iridescenceThicknessMapUv),y.push(E.sheenColorMapUv),y.push(E.sheenRoughnessMapUv),y.push(E.specularMapUv),y.push(E.specularColorMapUv),y.push(E.specularIntensityMapUv),y.push(E.transmissionMapUv),y.push(E.thicknessMapUv),y.push(E.combine),y.push(E.fogExp2),y.push(E.sizeAttenuation),y.push(E.morphTargetsCount),y.push(E.numSunLights),y.push(E.numDirLights),y.push(E.numPointLights),y.push(E.numSpotLights),y.push(E.numSpotLightMaps),y.push(E.numHemiLights),y.push(E.numRectAreaLights),y.push(E.numSunLightShadows),y.push(E.numDirLightShadows),y.push(E.numPointLightShadows),y.push(E.numSpotLightShadows),y.push(E.numSpotLightShadowsWithMaps),y.push(E.numLightProbeGrids),y.push(E.shadowMapType),y.push(E.toneMapping),y.push(E.numClippingPlanes),y.push(E.numClipIntersection),y.push(E.depthPacking)}function g(y,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function _(y){let E=u[y.type],D;if(E){let C=fn[E];D=yl.clone(C.uniforms)}else D=y.uniforms;return D}function S(y,E){let D=h.get(E);return D!==void 0?++D.usedTimes:(D=new Uy(r,E,y,n),c.push(D),h.set(E,D)),D}function b(y){if(--y.usedTimes===0){let E=c.indexOf(y);c[E]=c[c.length-1],c.pop(),h.delete(y.cacheKey),y.destroy()}}function w(y){o.remove(y)}function M(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:_,acquireProgram:S,releaseProgram:b,releaseShaderCache:w,programs:c,dispose:M}}function zy(){let r=new WeakMap;function t(a){return r.has(a)}function e(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function i(a){r.delete(a)}function n(a,o,l){r.get(a)[o]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:s}}function Gy(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.materialVariant!==t.materialVariant?r.materialVariant-t.materialVariant:r.z!==t.z?r.z-t.z:r.id-t.id}function Bd(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function zd(){let r=[],t=0,e=[],i=[],n=[];function s(){t=0,e.length=0,i.length=0,n.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,p,x,m,g){let _=r[t];return _===void 0?(_={id:u.id,object:u,geometry:f,material:p,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:m,group:g},r[t]=_):(_.id=u.id,_.object=u,_.geometry=f,_.material=p,_.materialVariant=a(u),_.groupOrder=x,_.renderOrder=u.renderOrder,_.z=m,_.group=g),t++,_}function l(u,f,p,x,m,g,_){_.reversedDepth===!0&&(m=-m);let S=o(u,f,p,x,m,g);p.transmission>0?i.push(S):p.transparent===!0?n.push(S):e.push(S)}function c(u,f,p,x,m,g){let _=o(u,f,p,x,m,g);p.transmission>0?i.unshift(_):p.transparent===!0?n.unshift(_):e.unshift(_)}function h(u,f){e.length>1&&e.sort(u||Gy),i.length>1&&i.sort(f||Bd),n.length>1&&n.sort(f||Bd)}function d(){for(let u=t,f=r.length;u<f;u++){let p=r[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:n,init:s,push:l,unshift:c,finish:d,sort:h}}function Vy(){let r=new WeakMap;function t(i,n){let s=r.get(i),a;return s===void 0?(a=new zd,r.set(i,[a])):n>=s.length?(a=new zd,s.push(a)):a=s[n],a}function e(){r=new WeakMap}return{get:t,dispose:e}}function Hy(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new V,color:new yt};break;case"SpotLight":e={position:new V,direction:new V,color:new yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new yt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new yt,groundColor:new yt};break;case"RectAreaLight":e={color:new yt,position:new V,halfWidth:new V,halfHeight:new V};break}return r[t.id]=e,e}}}function Wy(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}var qy=0;function Xy(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function $y(r){let t=new Hy,e=Wy(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},n=new V,s=new de,a=new de;function o(c){let h=0,d=0,u=0,f=0,p=0,x=0,m=0,g=0,_=0,S=0,b=0,w=0,M=0,y=0,E=0,D=0;c.sort(Xy);for(let k=0,N=c.length;k<N;k++){let I=c[k],U=I.color,R=I.intensity,z=I.distance,O=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Xn?O=I.shadow.map.texture:O=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=U.r*R,d+=U.g*R,u+=U.b*R;else if(I.isSunLight){let J=t.get(I);if(J.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let G=I.shadow,W=e.get(I);W.shadowIntensity=G.intensity,W.shadowBias=G.bias,W.shadowNormalBias=G.normalBias,W.shadowRadius=G.radius,W.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),i.sunShadow[p]=W,i.sunShadowMap[p]=O;let K=G.getViewportCount();for(let st=0;st<K;st++)i.sunShadowMatrix[x+st]=G.getMatrix(st),i.sunShadowCascade[x+st]=G._cascadeData[st];x+=K,p++}i.sun[f]=J,f++}else if(I.isDirectionalLight){let J=t.get(I);if(J.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let G=I.shadow,W=e.get(I);W.shadowIntensity=G.intensity,W.shadowBias=G.bias,W.shadowNormalBias=G.normalBias,W.shadowRadius=G.radius,W.shadowMapSize=G.mapSize,i.directionalShadow[m]=W,i.directionalShadowMap[m]=O,i.directionalShadowMatrix[m]=I.shadow.matrix,w++}i.directional[m]=J,m++}else if(I.isSpotLight){let J=t.get(I);J.position.setFromMatrixPosition(I.matrixWorld),J.color.copy(U).multiplyScalar(R),J.distance=z,J.coneCos=Math.cos(I.angle),J.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),J.decay=I.decay,i.spot[_]=J;let G=I.shadow;if(I.map&&(i.spotLightMap[E]=I.map,E++,G.updateMatrices(I),I.castShadow&&D++),i.spotLightMatrix[_]=G.matrix,I.castShadow){let W=e.get(I);W.shadowIntensity=G.intensity,W.shadowBias=G.bias,W.shadowNormalBias=G.normalBias,W.shadowRadius=G.radius,W.shadowMapSize=G.mapSize,i.spotShadow[_]=W,i.spotShadowMap[_]=O,y++}_++}else if(I.isRectAreaLight){let J=t.get(I);J.color.copy(U).multiplyScalar(R),J.halfWidth.set(I.width*.5,0,0),J.halfHeight.set(0,I.height*.5,0),i.rectArea[S]=J,S++}else if(I.isPointLight){let J=t.get(I);if(J.color.copy(I.color).multiplyScalar(I.intensity),J.distance=I.distance,J.decay=I.decay,I.castShadow){let G=I.shadow,W=e.get(I);W.shadowIntensity=G.intensity,W.shadowBias=G.bias,W.shadowNormalBias=G.normalBias,W.shadowRadius=G.radius,W.shadowMapSize=G.mapSize,W.shadowCameraNear=G.camera.near,W.shadowCameraFar=G.camera.far,i.pointShadow[g]=W,i.pointShadowMap[g]=O,i.pointShadowMatrix[g]=I.shadow.matrix,M++}i.point[g]=J,g++}else if(I.isHemisphereLight){let J=t.get(I);J.skyColor.copy(I.color).multiplyScalar(R),J.groundColor.copy(I.groundColor).multiplyScalar(R),i.hemi[b]=J,b++}}S>0&&(r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=vt.LTC_FLOAT_1,i.rectAreaLTC2=vt.LTC_FLOAT_2):(i.rectAreaLTC1=vt.LTC_HALF_1,i.rectAreaLTC2=vt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let C=i.hash;(C.sunLength!==f||C.directionalLength!==m||C.pointLength!==g||C.spotLength!==_||C.rectAreaLength!==S||C.hemiLength!==b||C.numSunShadows!==p||C.numDirectionalShadows!==w||C.numPointShadows!==M||C.numSpotShadows!==y||C.numSpotMaps!==E)&&(i.sun.length=f,i.directional.length=m,i.spot.length=_,i.rectArea.length=S,i.point.length=g,i.hemi.length=b,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+E-D,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=D,C.sunLength=f,C.directionalLength=m,C.pointLength=g,C.spotLength=_,C.rectAreaLength=S,C.hemiLength=b,C.numSunShadows=p,C.numDirectionalShadows=w,C.numPointShadows=M,C.numSpotShadows=y,C.numSpotMaps=E,i.version=qy++)}function l(c,h){let d=0,u=0,f=0,p=0,x=0,m=0,g=h.matrixWorldInverse;for(let _=0,S=c.length;_<S;_++){let b=c[_];if(b.isSunLight){let w=i.sun[d];w.direction.setFromMatrixPosition(b.matrixWorld),w.direction.transformDirection(g),d++}else if(b.isDirectionalLight){let w=i.directional[u];w.direction.setFromMatrixPosition(b.matrixWorld),n.setFromMatrixPosition(b.target.matrixWorld),w.direction.sub(n),w.direction.transformDirection(g),u++}else if(b.isSpotLight){let w=i.spot[p];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(b.matrixWorld),n.setFromMatrixPosition(b.target.matrixWorld),w.direction.sub(n),w.direction.transformDirection(g),p++}else if(b.isRectAreaLight){let w=i.rectArea[x];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(g),a.identity(),s.copy(b.matrixWorld),s.premultiply(g),a.extractRotation(s),w.halfWidth.set(b.width*.5,0,0),w.halfHeight.set(0,b.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),x++}else if(b.isPointLight){let w=i.point[f];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(g),f++}else if(b.isHemisphereLight){let w=i.hemi[m];w.direction.setFromMatrixPosition(b.matrixWorld),w.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:i}}function Gd(r){let t=new $y(r),e=[],i=[],n=[];function s(d){h.camera=d,e.length=0,i.length=0,n.length=0}function a(d){d.isLightProbeGrid?n.push(d):e.push(d)}function o(d){i.push(d)}function l(){t.setup(e),n.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Yy(r){let t=new WeakMap;function e(n,s=0){let a=t.get(n),o;return a===void 0?(o=new Gd(r),t.set(n,[o])):s>=a.length?(o=new Gd(r),a.push(o)):o=a[s],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Jy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Zy=`uniform sampler2D shadow_pass;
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
}`,jy=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],Ky=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],Vd=new de,la=new V,ph=new V;function Qy(r,t,e){let i=new zn,n=new Bt,s=new Bt,a=new Se,o=new fo,l=new po,c={},h=e.maxTextureSize,d={[Wn]:Ye,[Ye]:Wn,[ui]:ui},u=new hi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Bt},radius:{value:4}},vertexShader:Jy,fragmentShader:Zy}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let p=new Oe;p.setAttribute("position",new ei(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Xt(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Kr;let g=this.type;this.render=function(M,y,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===Uu&&(Ht("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Kr);let D=r.getRenderTarget(),C=r.getActiveCubeFace(),k=r.getActiveMipmapLevel(),N=r.state;N.setBlending(ls),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let I=g!==this.type;I&&y.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(R=>R.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,R=M.length;U<R;U++){let z=M[U],O=z.shadow;if(O===void 0){Ht("WebGLShadowMap:",z,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;n.copy(O.mapSize);let J=O.getFrameExtents();n.multiply(J),s.copy(O.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(s.x=Math.floor(h/J.x),n.x=s.x*J.x,O.mapSize.x=s.x),n.y>h&&(s.y=Math.floor(h/J.y),n.y=s.y*J.y,O.mapSize.y=s.y));let G=r.state.buffers.depth.getReversed();if(O.camera._reversedDepth=G,O.map===null||I===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===ir){if(z.isPointLight){Ht("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new wi(n.x,n.y,{format:Xn,type:Zi,minFilter:$e,magFilter:$e,generateMipmaps:!1}),O.map.texture.name=z.name+".shadowMap",O.map.depthTexture=new Rn(n.x,n.y,Ei),O.map.depthTexture.name=z.name+".shadowMapDepth",O.map.depthTexture.format=an,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Le,O.map.depthTexture.magFilter=Le}else z.isPointLight?(O.map=new ha(n.x),O.map.depthTexture=new zr(n.x,Ji)):(O.map=new wi(n.x,n.y),O.map.depthTexture=new Rn(n.x,n.y,Ji)),O.map.depthTexture.name=z.name+".shadowMap",O.map.depthTexture.format=an,this.type===Kr?(O.map.depthTexture.compareFunction=G?th:Qc,O.map.depthTexture.minFilter=$e,O.map.depthTexture.magFilter=$e):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Le,O.map.depthTexture.magFilter=Le);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==n.x||O.map.height!==n.y)&&O.map.setSize(n.x,n.y);let W=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();z.isPointLight!==!0&&O.updateMatrices(z,E);let K=O.camera.layers.mask&4294967294?O.camera.layers:E.layers;for(let st=0;st<W;st++){let Tt=O.getCamera(st);if(z.isPointLight){let $=O.camera,lt=O.matrix,wt=z.distance||$.far;wt!==$.far&&($.far=wt,$.updateProjectionMatrix()),la.setFromMatrixPosition(z.matrixWorld),$.position.copy(la),ph.copy($.position),ph.add(jy[st]),$.up.copy(Ky[st]),$.lookAt(ph),$.updateMatrixWorld(),lt.makeTranslation(-la.x,-la.y,-la.z),Vd.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),O._frustum.setFromProjectionMatrix(Vd,$.coordinateSystem,$.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)r.setRenderTarget(O.map,st),r.clear();else{st===0&&(r.setRenderTarget(O.map),r.clear());let $=O.getViewport(st);a.set(s.x*$.x,s.y*$.y,s.x*$.z,s.y*$.w),N.viewport(a)}i=O.getFrustum(st),b(y,E,Tt,z,K,this.type)}O.isPointLightShadow!==!0&&this.type===ir&&_(O,E),O.needsUpdate=!1}g=this.type,m.needsUpdate=!1,r.setRenderTarget(D,C,k)};function _(M,y){let E=t.update(x);u.defines.VSM_SAMPLES!==M.blurSamples&&(u.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null?M.mapPass=new wi(n.x,n.y,{format:Xn,type:Zi}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),u.uniforms.shadow_pass.value=M.map.depthTexture,u.uniforms.resolution.value.set(M.map.width,M.map.height),u.uniforms.radius.value=M.radius,r.setRenderTarget(M.mapPass),r.clear(),r.renderBufferDirect(y,null,E,u,x,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,r.setRenderTarget(M.map),r.clear(),r.renderBufferDirect(y,null,E,f,x,null)}function S(M,y,E,D){let C=null,k=E.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(k!==void 0)C=k;else if(C=E.isPointLight===!0?l:o,r.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let N=C.uuid,I=y.uuid,U=c[N];U===void 0&&(U={},c[N]=U);let R=U[I];R===void 0&&(R=C.clone(),U[I]=R,y.addEventListener("dispose",w)),C=R}if(C.visible=y.visible,C.wireframe=y.wireframe,D===ir?C.side=y.shadowSide!==null?y.shadowSide:y.side:C.side=y.shadowSide!==null?y.shadowSide:d[y.side],C.alphaMap=y.alphaMap,C.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,C.map=y.map,C.clipShadows=y.clipShadows,C.clippingPlanes=y.clippingPlanes,C.clipIntersection=y.clipIntersection,C.displacementMap=y.displacementMap,C.displacementScale=y.displacementScale,C.displacementBias=y.displacementBias,C.wireframeLinewidth=y.wireframeLinewidth,C.linewidth=y.linewidth,E.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let N=r.properties.get(C);N.light=E}return C}function b(M,y,E,D,C,k){if(M.visible===!1)return;if(M.layers.test(C)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&k===ir)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,M.matrixWorld);let U=t.update(M),R=M.material;if(Array.isArray(R)){let z=U.groups;for(let O=0,J=z.length;O<J;O++){let G=z[O],W=R[G.materialIndex];if(W&&W.visible){let K=S(M,W,D,k);M.onBeforeShadow(r,M,y,E,U,K,G),r.renderBufferDirect(E,null,U,K,M,G),M.onAfterShadow(r,M,y,E,U,K,G)}}}else if(R.visible){let z=S(M,R,D,k);M.onBeforeShadow(r,M,y,E,U,z,null),r.renderBufferDirect(E,null,U,z,M,null),M.onAfterShadow(r,M,y,E,U,z,null)}}let I=M.children;for(let U=0,R=I.length;U<R;U++)b(I[U],y,E,D,C,k)}function w(M){M.target.removeEventListener("dispose",w);for(let E in c){let D=c[E],C=M.target.uuid;C in D&&(D[C].dispose(),delete D[C])}}}function tx(r,t){function e(){let L=!1,Q=new Se,at=null,ct=new Se(0,0,0,0);return{setMask:function(xt){at!==xt&&!L&&(r.colorMask(xt,xt,xt,xt),at=xt)},setLocked:function(xt){L=xt},setClear:function(xt,_t,Gt,ot,Zt){Zt===!0&&(xt*=ot,_t*=ot,Gt*=ot),Q.set(xt,_t,Gt,ot),ct.equals(Q)===!1&&(r.clearColor(xt,_t,Gt,ot),ct.copy(Q))},reset:function(){L=!1,at=null,ct.set(-1,0,0,0)}}}function i(){let L=!1,Q=!1,at=null,ct=null,xt=null;return{setReversed:function(_t){if(Q!==_t){let Gt=t.get("EXT_clip_control");_t?Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.ZERO_TO_ONE_EXT):Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.NEGATIVE_ONE_TO_ONE_EXT),Q=_t;let ot=xt;xt=null,this.setClear(ot)}},getReversed:function(){return Q},setTest:function(_t){_t?ut(r.DEPTH_TEST):Pt(r.DEPTH_TEST)},setMask:function(_t){at!==_t&&!L&&(r.depthMask(_t),at=_t)},setFunc:function(_t){if(Q&&(_t=md[_t]),ct!==_t){switch(_t){case Za:r.depthFunc(r.NEVER);break;case ja:r.depthFunc(r.ALWAYS);break;case Ka:r.depthFunc(r.LESS);break;case Vs:r.depthFunc(r.LEQUAL);break;case Qa:r.depthFunc(r.EQUAL);break;case to:r.depthFunc(r.GEQUAL);break;case Hs:r.depthFunc(r.GREATER);break;case eo:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}ct=_t}},setLocked:function(_t){L=_t},setClear:function(_t){xt!==_t&&(xt=_t,Q&&(_t=1-_t),r.clearDepth(_t))},reset:function(){L=!1,at=null,ct=null,xt=null,Q=!1}}}function n(){let L=!1,Q=null,at=null,ct=null,xt=null,_t=null,Gt=null,ot=null,Zt=null;return{setTest:function(Lt){L||(Lt?ut(r.STENCIL_TEST):Pt(r.STENCIL_TEST))},setMask:function(Lt){Q!==Lt&&!L&&(r.stencilMask(Lt),Q=Lt)},setFunc:function(Lt,bt,Kt){(at!==Lt||ct!==bt||xt!==Kt)&&(r.stencilFunc(Lt,bt,Kt),at=Lt,ct=bt,xt=Kt)},setOp:function(Lt,bt,Kt){(_t!==Lt||Gt!==bt||ot!==Kt)&&(r.stencilOp(Lt,bt,Kt),_t=Lt,Gt=bt,ot=Kt)},setLocked:function(Lt){L=Lt},setClear:function(Lt){Zt!==Lt&&(r.clearStencil(Lt),Zt=Lt)},reset:function(){L=!1,Q=null,at=null,ct=null,xt=null,_t=null,Gt=null,ot=null,Zt=null}}}let s=new e,a=new i,o=new n,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,p=[],x=null,m=!1,g=null,_=null,S=null,b=null,w=null,M=null,y=null,E=new yt(0,0,0),D=0,C=!1,k=null,N=null,I=null,U=null,R=null,z=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,J=0,G=r.getParameter(r.VERSION);G.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(G)[1]),O=J>=1):G.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),O=J>=2);let W=null,K={},st=r.getParameter(r.SCISSOR_BOX),Tt=r.getParameter(r.VIEWPORT),$=new Se().fromArray(st),lt=new Se().fromArray(Tt);function wt(L,Q,at,ct){let xt=new Uint8Array(4),_t=r.createTexture();r.bindTexture(L,_t),r.texParameteri(L,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(L,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Gt=0;Gt<at;Gt++)L===r.TEXTURE_3D||L===r.TEXTURE_2D_ARRAY?r.texImage3D(Q,0,r.RGBA,1,1,ct,0,r.RGBA,r.UNSIGNED_BYTE,xt):r.texImage2D(Q+Gt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,xt);return _t}let Nt={};Nt[r.TEXTURE_2D]=wt(r.TEXTURE_2D,r.TEXTURE_2D,1),Nt[r.TEXTURE_CUBE_MAP]=wt(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Nt[r.TEXTURE_2D_ARRAY]=wt(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Nt[r.TEXTURE_3D]=wt(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ut(r.DEPTH_TEST),a.setFunc(Vs),ve(!1),di(kc),ut(r.CULL_FACE),Ae(ls);function ut(L){h[L]!==!0&&(r.enable(L),h[L]=!0)}function Pt(L){h[L]!==!1&&(r.disable(L),h[L]=!1)}function ce(L,Q){return L===r.FRAMEBUFFER?u[r.DRAW_FRAMEBUFFER]===Q&&u[r.READ_FRAMEBUFFER]===Q?!1:(r.bindFramebuffer(r.FRAMEBUFFER,Q),u[r.DRAW_FRAMEBUFFER]=Q,u[r.READ_FRAMEBUFFER]=Q,!0):u[L]===Q?!1:(r.bindFramebuffer(L,Q),u[L]=Q,!0)}function Ft(L){return L===r.FRAMEBUFFER&&(L=r.DRAW_FRAMEBUFFER),u[L]||null}function le(L,Q){let at=p,ct=!1;if(L){at=f.get(Q),at===void 0&&(at=[],f.set(Q,at));let xt=L.textures;if(at.length!==xt.length||at[0]!==r.COLOR_ATTACHMENT0){for(let _t=0,Gt=xt.length;_t<Gt;_t++)at[_t]=r.COLOR_ATTACHMENT0+_t;at.length=xt.length,ct=!0}}else at[0]!==r.BACK&&(at[0]=r.BACK,ct=!0);ct&&r.drawBuffers(at)}function xe(L){return x!==L?(r.useProgram(L),x=L,!0):!1}let ee={[cs]:r.FUNC_ADD,[Ou]:r.FUNC_SUBTRACT,[Bu]:r.FUNC_REVERSE_SUBTRACT};ee[zu]=r.MIN,ee[Gu]=r.MAX;let De={[Vu]:r.ZERO,[Hu]:r.ONE,[Wu]:r.SRC_COLOR,[Uc]:r.SRC_ALPHA,[Zu]:r.SRC_ALPHA_SATURATE,[Yu]:r.DST_COLOR,[Xu]:r.DST_ALPHA,[qu]:r.ONE_MINUS_SRC_COLOR,[Fc]:r.ONE_MINUS_SRC_ALPHA,[Ju]:r.ONE_MINUS_DST_COLOR,[$u]:r.ONE_MINUS_DST_ALPHA,[ju]:r.CONSTANT_COLOR,[Ku]:r.ONE_MINUS_CONSTANT_COLOR,[Qu]:r.CONSTANT_ALPHA,[td]:r.ONE_MINUS_CONSTANT_ALPHA};function Ae(L,Q,at,ct,xt,_t,Gt,ot,Zt,Lt){if(L===ls){m===!0&&(Pt(r.BLEND),m=!1);return}if(m===!1&&(ut(r.BLEND),m=!0),L!==Fu){if(L!==g||Lt!==C){if((_!==cs||w!==cs)&&(r.blendEquation(r.FUNC_ADD),_=cs,w=cs),Lt)switch(L){case nr:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case $i:r.blendFunc(r.ONE,r.ONE);break;case Dc:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Nc:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:Ot("WebGLState: Invalid blending: ",L);break}else switch(L){case nr:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case $i:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case Dc:Ot("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Nc:Ot("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ot("WebGLState: Invalid blending: ",L);break}S=null,b=null,M=null,y=null,E.set(0,0,0),D=0,g=L,C=Lt}return}xt=xt||Q,_t=_t||at,Gt=Gt||ct,(Q!==_||xt!==w)&&(r.blendEquationSeparate(ee[Q],ee[xt]),_=Q,w=xt),(at!==S||ct!==b||_t!==M||Gt!==y)&&(r.blendFuncSeparate(De[at],De[ct],De[_t],De[Gt]),S=at,b=ct,M=_t,y=Gt),(ot.equals(E)===!1||Zt!==D)&&(r.blendColor(ot.r,ot.g,ot.b,Zt),E.copy(ot),D=Zt),g=L,C=!1}function Je(L,Q){L.side===ui?Pt(r.CULL_FACE):ut(r.CULL_FACE);let at=L.side===Ye;Q&&(at=!at),ve(at),L.blending===nr&&L.transparent===!1?Ae(ls):Ae(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),s.setMask(L.colorWrite);let ct=L.stencilWrite;o.setTest(ct),ct&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),vi(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?ut(r.SAMPLE_ALPHA_TO_COVERAGE):Pt(r.SAMPLE_ALPHA_TO_COVERAGE)}function ve(L){k!==L&&(L?r.frontFace(r.CW):r.frontFace(r.CCW),k=L)}function di(L){L!==Du?(ut(r.CULL_FACE),L!==N&&(L===kc?r.cullFace(r.BACK):L===Nu?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Pt(r.CULL_FACE),N=L}function Ne(L){L!==I&&(O&&r.lineWidth(L),I=L)}function vi(L,Q,at){L?(ut(r.POLYGON_OFFSET_FILL),(U!==Q||R!==at)&&(U=Q,R=at,a.getReversed()&&(Q=-Q,at=-at),r.polygonOffset(Q,at))):Pt(r.POLYGON_OFFSET_FILL)}function Pi(L){L?ut(r.SCISSOR_TEST):Pt(r.SCISSOR_TEST)}function Ii(L){L===void 0&&(L=r.TEXTURE0+z-1),W!==L&&(r.activeTexture(L),W=L)}function B(L,Q,at){at===void 0&&(W===null?at=r.TEXTURE0+z-1:at=W);let ct=K[at];ct===void 0&&(ct={type:void 0,texture:void 0},K[at]=ct),(ct.type!==L||ct.texture!==Q)&&(W!==at&&(r.activeTexture(at),W=at),r.bindTexture(L,Q||Nt[L]),ct.type=L,ct.texture=Q)}function Li(){let L=K[W];L!==void 0&&L.type!==void 0&&(r.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Ee(){try{r.compressedTexImage2D(...arguments)}catch(L){Ot("WebGLState:",L)}}function Re(){try{r.compressedTexImage3D(...arguments)}catch(L){Ot("WebGLState:",L)}}function ft(){try{r.texSubImage2D(...arguments)}catch(L){Ot("WebGLState:",L)}}function Be(){try{r.texSubImage3D(...arguments)}catch(L){Ot("WebGLState:",L)}}function zt(){try{r.compressedTexSubImage2D(...arguments)}catch(L){Ot("WebGLState:",L)}}function Yt(){try{r.compressedTexSubImage3D(...arguments)}catch(L){Ot("WebGLState:",L)}}function P(){try{r.texStorage2D(...arguments)}catch(L){Ot("WebGLState:",L)}}function T(){try{r.texStorage3D(...arguments)}catch(L){Ot("WebGLState:",L)}}function q(){try{r.texImage2D(...arguments)}catch(L){Ot("WebGLState:",L)}}function rt(){try{r.texImage3D(...arguments)}catch(L){Ot("WebGLState:",L)}}function nt(L){return d[L]!==void 0?d[L]:r.getParameter(L)}function ht(L,Q){d[L]!==Q&&(r.pixelStorei(L,Q),d[L]=Q)}function pt(L){$.equals(L)===!1&&(r.scissor(L.x,L.y,L.z,L.w),$.copy(L))}function et(L){lt.equals(L)===!1&&(r.viewport(L.x,L.y,L.z,L.w),lt.copy(L))}function it(L,Q){let at=c.get(Q);at===void 0&&(at=new WeakMap,c.set(Q,at));let ct=at.get(L);ct===void 0&&(ct=r.getUniformBlockIndex(Q,L.name),r.uniformBlockBinding(Q,ct,ct),at.set(L,ct))}function dt(L,Q,at){let xt=c.get(Q).get(L);l[xt]!==at&&(r.bindBufferBase(r.UNIFORM_BUFFER,xt,at),l[xt]=at)}function At(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),h={},d={},W=null,K={},u={},l={},f=new WeakMap,p=[],x=null,m=!1,g=null,_=null,S=null,b=null,w=null,M=null,y=null,E=new yt(0,0,0),D=0,C=!1,k=null,N=null,I=null,U=null,R=null,$.set(0,0,r.canvas.width,r.canvas.height),lt.set(0,0,r.canvas.width,r.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:ut,disable:Pt,bindFramebuffer:ce,getBoundFramebuffer:Ft,drawBuffers:le,useProgram:xe,setBlending:Ae,setMaterial:Je,setFlipSided:ve,setCullFace:di,setLineWidth:Ne,setPolygonOffset:vi,setScissorTest:Pi,activeTexture:Ii,bindTexture:B,unbindTexture:Li,compressedTexImage2D:Ee,compressedTexImage3D:Re,texImage2D:q,texImage3D:rt,pixelStorei:ht,getParameter:nt,updateUBOMapping:it,uniformBlockBinding:dt,texStorage2D:P,texStorage3D:T,texSubImage2D:ft,texSubImage3D:Be,compressedTexSubImage2D:zt,compressedTexSubImage3D:Yt,scissor:pt,viewport:et,reset:At}}function ex(r,t,e,i,n,s,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Bt,h=new WeakMap,d=new Set,u,f=new WeakMap,p=new Set,x=new FinalizationRegistry(P=>p.delete(P)),m=!1;try{m=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,T){return m?new OffscreenCanvas(P,T):Er("canvas")}function _(P,T,q){let rt=1,nt=Yt(P);if((nt.width>q||nt.height>q)&&(rt=q/Math.max(nt.width,nt.height)),rt<1)if(typeof HTMLImageElement!="undefined"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&P instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&P instanceof ImageBitmap||typeof VideoFrame!="undefined"&&P instanceof VideoFrame){let ht=Math.floor(rt*nt.width),pt=Math.floor(rt*nt.height);u===void 0&&(u=g(ht,pt));let et=T?g(ht,pt):u;return et.width=ht,et.height=pt,et.getContext("2d").drawImage(P,0,0,ht,pt),Ht("WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+ht+"x"+pt+")."),et}else return"data"in P&&Ht("WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),P;return P}function S(P){return P.type===Ei&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function b(P){r.generateMipmap(P)}function w(P){return P.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?r.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function M(P,T,q,rt,nt,ht=!1){if(P!==null){if(r[P]!==void 0)return r[P];Ht("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let pt;rt&&(pt=t.get("EXT_texture_norm16"),pt||Ht("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let et=T;if(T===r.RED&&(q===r.FLOAT&&(et=r.R32F),q===r.HALF_FLOAT&&(et=r.R16F),q===r.UNSIGNED_BYTE&&(et=r.R8),q===r.UNSIGNED_SHORT&&pt&&(et=pt.R16_EXT),q===r.SHORT&&pt&&(et=pt.R16_SNORM_EXT)),T===r.RED_INTEGER&&(q===r.UNSIGNED_BYTE&&(et=r.R8UI),q===r.UNSIGNED_SHORT&&(et=r.R16UI),q===r.UNSIGNED_INT&&(et=r.R32UI),q===r.BYTE&&(et=r.R8I),q===r.SHORT&&(et=r.R16I),q===r.INT&&(et=r.R32I)),T===r.RG&&(q===r.FLOAT&&(et=r.RG32F),q===r.HALF_FLOAT&&(et=r.RG16F),q===r.UNSIGNED_BYTE&&(et=r.RG8),q===r.UNSIGNED_SHORT&&pt&&(et=pt.RG16_EXT),q===r.SHORT&&pt&&(et=pt.RG16_SNORM_EXT)),T===r.RG_INTEGER&&(q===r.UNSIGNED_BYTE&&(et=r.RG8UI),q===r.UNSIGNED_SHORT&&(et=r.RG16UI),q===r.UNSIGNED_INT&&(et=r.RG32UI),q===r.BYTE&&(et=r.RG8I),q===r.SHORT&&(et=r.RG16I),q===r.INT&&(et=r.RG32I)),T===r.RGB_INTEGER&&(q===r.UNSIGNED_BYTE&&(et=r.RGB8UI),q===r.UNSIGNED_SHORT&&(et=r.RGB16UI),q===r.UNSIGNED_INT&&(et=r.RGB32UI),q===r.BYTE&&(et=r.RGB8I),q===r.SHORT&&(et=r.RGB16I),q===r.INT&&(et=r.RGB32I)),T===r.RGBA_INTEGER&&(q===r.UNSIGNED_BYTE&&(et=r.RGBA8UI),q===r.UNSIGNED_SHORT&&(et=r.RGBA16UI),q===r.UNSIGNED_INT&&(et=r.RGBA32UI),q===r.BYTE&&(et=r.RGBA8I),q===r.SHORT&&(et=r.RGBA16I),q===r.INT&&(et=r.RGBA32I)),T===r.RGB&&(q===r.UNSIGNED_SHORT&&pt&&(et=pt.RGB16_EXT),q===r.SHORT&&pt&&(et=pt.RGB16_SNORM_EXT),q===r.UNSIGNED_INT_5_9_9_9_REV&&(et=r.RGB9_E5),q===r.UNSIGNED_INT_10F_11F_11F_REV&&(et=r.R11F_G11F_B10F)),T===r.RGBA){let it=ht?Ar:re.getTransfer(nt);q===r.FLOAT&&(et=r.RGBA32F),q===r.HALF_FLOAT&&(et=r.RGBA16F),q===r.UNSIGNED_BYTE&&(et=it===ue?r.SRGB8_ALPHA8:r.RGBA8),q===r.UNSIGNED_SHORT&&pt&&(et=pt.RGBA16_EXT),q===r.SHORT&&pt&&(et=pt.RGBA16_SNORM_EXT),q===r.UNSIGNED_SHORT_4_4_4_4&&(et=r.RGBA4),q===r.UNSIGNED_SHORT_5_5_5_1&&(et=r.RGB5_A1)}return(et===r.R16F||et===r.R32F||et===r.RG16F||et===r.RG32F||et===r.RGBA16F||et===r.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function y(P,T){let q;return P?T===null||T===Ji||T===hs?q=r.DEPTH24_STENCIL8:T===Ei?q=r.DEPTH32F_STENCIL8:T===sr&&(q=r.DEPTH24_STENCIL8,Ht("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Ji||T===hs?q=r.DEPTH_COMPONENT24:T===Ei?q=r.DEPTH_COMPONENT32F:T===sr&&(q=r.DEPTH_COMPONENT16),q}function E(P,T){return S(P)===!0||P.isFramebufferTexture&&P.minFilter!==Le&&P.minFilter!==$e?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function D(P){let T=new WeakRef(P);i.get(P).__ref=T,p.add(T),x.register(P,T,T)}function C(P){let T=i.get(P).__ref;T!==void 0&&(p.delete(T),x.unregister(T))}function k(P){I(P.target)}function N(P){U(P.target)}function I(P){P.removeEventListener("dispose",k),C(P),z(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&d.delete(P)}function U(P){P.removeEventListener("dispose",N),C(P),J(P)}function R(){for(let P of p){let T=P.deref();T!==void 0&&(T.isRenderTarget===!0?U(T):I(T))}p.clear(),d.clear()}function z(P){let T=i.get(P);if(T.__webglInit===void 0)return;let q=P.source,rt=f.get(q);if(rt){let nt=rt[T.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&O(P),Object.keys(rt).length===0&&f.delete(q)}i.remove(P)}function O(P){let T=i.get(P);r.deleteTexture(T.__webglTexture);let q=P.source,rt=f.get(q);delete rt[T.__cacheKey],a.memory.textures--}function J(P){let T=i.get(P);T.__depthDisposeCallback&&T.__depthDisposeCallback();let q=P.depthTexture;if(q&&q.renderTarget===P&&I(q),P.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(T.__webglFramebuffer[nt]))for(let ht=0;ht<T.__webglFramebuffer[nt].length;ht++)r.deleteFramebuffer(T.__webglFramebuffer[nt][ht]);else r.deleteFramebuffer(T.__webglFramebuffer[nt]);T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer[nt])}else{if(Array.isArray(T.__webglFramebuffer))for(let nt=0;nt<T.__webglFramebuffer.length;nt++)r.deleteFramebuffer(T.__webglFramebuffer[nt]);else r.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&r.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let nt=0;nt<T.__webglColorRenderbuffer.length;nt++)T.__webglColorRenderbuffer[nt]&&r.deleteRenderbuffer(T.__webglColorRenderbuffer[nt]);T.__webglDepthRenderbuffer&&r.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let rt=P.textures;for(let nt=0,ht=rt.length;nt<ht;nt++){let pt=i.get(rt[nt]);pt.__webglTexture&&(r.deleteTexture(pt.__webglTexture),a.memory.textures--),i.remove(rt[nt])}i.remove(P)}let G=0;function W(){G=0}function K(){return G}function st(P){G=P}function Tt(){let P=G;return P>=n.maxTextures&&Ht("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+n.maxTextures),G+=1,P}function $(P){let T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.mipmapsAutoUpdate),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function lt(P,T){let q=i.get(P);if(P.isVideoTexture&&Be(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&q.__version!==P.version){let rt=P.image;if(rt===null)Ht("WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)Ht("WebGLRenderer: Texture marked for update but image is incomplete");else{Ae(q,P,T);return}}else P.isExternalTexture&&(q.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(r.TEXTURE_2D,q.__webglTexture,r.TEXTURE0+T)}function wt(P,T){let q=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&q.__version!==P.version){Ae(q,P,T);return}else P.isExternalTexture&&(q.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(r.TEXTURE_2D_ARRAY,q.__webglTexture,r.TEXTURE0+T)}function Nt(P,T){let q=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&q.__version!==P.version){Ae(q,P,T);return}e.bindTexture(r.TEXTURE_3D,q.__webglTexture,r.TEXTURE0+T)}function ut(P,T){let q=i.get(P);if(P.version>0&&q.__version!==P.version){Je(q,P,T);return}e.bindTexture(r.TEXTURE_CUBE_MAP,q.__webglTexture,r.TEXTURE0+T)}let Pt={[Ws]:r.REPEAT,[sn]:r.CLAMP_TO_EDGE,[io]:r.MIRRORED_REPEAT},ce={[Le]:r.NEAREST,[Po]:r.NEAREST_MIPMAP_NEAREST,[Xc]:r.NEAREST_MIPMAP_LINEAR,[$e]:r.LINEAR,[nd]:r.LINEAR_MIPMAP_NEAREST,[Yi]:r.LINEAR_MIPMAP_LINEAR},Ft={[od]:r.NEVER,[eh]:r.ALWAYS,[ld]:r.LESS,[Qc]:r.LEQUAL,[cd]:r.EQUAL,[th]:r.GEQUAL,[hd]:r.GREATER,[ud]:r.NOTEQUAL};function le(P,T){let q=T.magFilter,rt=T.minFilter;if(T.type===Ei&&T.format!==an&&T.format!==un&&t.has("OES_texture_float_linear")===!1&&((q!==Le||rt!==Le&&rt!==Po)&&rn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),q=Le,rt=rt!==Le&&rt!==$e&&T.mipmaps.length>0?Po:Le),r.texParameteri(P,r.TEXTURE_WRAP_S,Pt[T.wrapS]),r.texParameteri(P,r.TEXTURE_WRAP_T,Pt[T.wrapT]),(P===r.TEXTURE_3D||P===r.TEXTURE_2D_ARRAY)&&r.texParameteri(P,r.TEXTURE_WRAP_R,Pt[T.wrapR]),r.texParameteri(P,r.TEXTURE_MAG_FILTER,ce[q]),r.texParameteri(P,r.TEXTURE_MIN_FILTER,ce[rt]),T.compareFunction&&(r.texParameteri(P,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(P,r.TEXTURE_COMPARE_FUNC,Ft[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Le||T.minFilter!==Xc&&T.minFilter!==Yi||T.type===Ei&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let nt=t.get("EXT_texture_filter_anisotropic");r.texParameterf(P,nt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,n.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function xe(P,T){let q=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",k),D(T));let rt=T.source,nt=f.get(rt);nt===void 0&&(nt={},f.set(rt,nt));let ht=$(T);if(ht!==P.__cacheKey){nt[ht]===void 0&&(nt[ht]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,q=!0),nt[ht].usedTimes++;let pt=nt[P.__cacheKey];pt!==void 0&&(nt[P.__cacheKey].usedTimes--,pt.usedTimes===0&&O(T)),P.__cacheKey=ht,P.__webglTexture=nt[ht].texture}return q}function ee(P,T,q){return Math.floor(Math.floor(P/q)/T)}function De(P,T,q,rt){let ht=P.updateRanges;if(ht.length===0)e.texSubImage2D(r.TEXTURE_2D,0,0,0,T.width,T.height,q,rt,T.data);else{ht.sort((At,L)=>At.start-L.start);let pt=0;for(let At=1;At<ht.length;At++){let L=ht[pt],Q=ht[At],at=L.start+L.count,ct=ee(Q.start,T.width,4),xt=ee(L.start,T.width,4);Q.start<=at+1&&ct===xt&&ee(Q.start+Q.count-1,T.width,4)===ct?L.count=Math.max(L.count,Q.start+Q.count-L.start):(++pt,ht[pt]=Q)}ht.length=pt+1;let et=e.getParameter(r.UNPACK_ROW_LENGTH),it=e.getParameter(r.UNPACK_SKIP_PIXELS),dt=e.getParameter(r.UNPACK_SKIP_ROWS);e.pixelStorei(r.UNPACK_ROW_LENGTH,T.width);for(let At=0,L=ht.length;At<L;At++){let Q=ht[At],at=Math.floor(Q.start/4),ct=Math.ceil(Q.count/4),xt=at%T.width,_t=Math.floor(at/T.width),Gt=ct,ot=1;e.pixelStorei(r.UNPACK_SKIP_PIXELS,xt),e.pixelStorei(r.UNPACK_SKIP_ROWS,_t),e.texSubImage2D(r.TEXTURE_2D,0,xt,_t,Gt,ot,q,rt,T.data)}P.clearUpdateRanges(),e.pixelStorei(r.UNPACK_ROW_LENGTH,et),e.pixelStorei(r.UNPACK_SKIP_PIXELS,it),e.pixelStorei(r.UNPACK_SKIP_ROWS,dt)}}function Ae(P,T,q){let rt=r.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(rt=r.TEXTURE_2D_ARRAY),T.isData3DTexture&&(rt=r.TEXTURE_3D);let nt=xe(P,T),ht=T.source;e.bindTexture(rt,P.__webglTexture,r.TEXTURE0+q);let pt=i.get(ht);if(ht.version!==pt.__version||nt===!0){if(e.activeTexture(r.TEXTURE0+q),(typeof ImageBitmap!="undefined"&&T.image instanceof ImageBitmap)===!1){let ot=re.getPrimaries(re.workingColorSpace),Zt=T.colorSpace===Pn?null:re.getPrimaries(T.colorSpace),Lt=T.colorSpace===Pn||ot===Zt?r.NONE:r.BROWSER_DEFAULT_WEBGL;e.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt)}e.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment);let it=_(T.image,!1,n.maxTextureSize);it=zt(T,it);let dt=s.convert(T.format,T.colorSpace),At=s.convert(T.type),L=M(T.internalFormat,dt,At,T.normalized,T.colorSpace,T.isVideoTexture);le(rt,T);let Q,at=T.mipmaps,ct=T.isVideoTexture!==!0,xt=pt.__version===void 0||nt===!0,_t=ht.dataReady,Gt=E(T,it);if(T.isDepthTexture)L=y(T.format===un,T.type),xt&&(ct?e.texStorage2D(r.TEXTURE_2D,1,L,it.width,it.height):e.texImage2D(r.TEXTURE_2D,0,L,it.width,it.height,0,dt,At,null));else if(T.isDataTexture)if(at.length>0){ct&&xt&&e.texStorage2D(r.TEXTURE_2D,Gt,L,at[0].width,at[0].height);for(let ot=0,Zt=at.length;ot<Zt;ot++)Q=at[ot],ct?_t&&e.texSubImage2D(r.TEXTURE_2D,ot,0,0,Q.width,Q.height,dt,At,Q.data):e.texImage2D(r.TEXTURE_2D,ot,L,Q.width,Q.height,0,dt,At,Q.data);T.generateMipmaps=!1}else ct?(xt&&e.texStorage2D(r.TEXTURE_2D,Gt,L,it.width,it.height),_t&&De(T,it,dt,At)):e.texImage2D(r.TEXTURE_2D,0,L,it.width,it.height,0,dt,At,it.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ct&&xt&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Gt,L,at[0].width,at[0].height,it.depth);for(let ot=0,Zt=at.length;ot<Zt;ot++)if(Q=at[ot],T.format!==ji)if(dt!==null)if(ct){if(_t)if(T.layerUpdates.size>0){let Lt=oh(Q.width,Q.height,T.format,T.type);for(let bt of T.layerUpdates){let Kt=Q.data.subarray(bt*Lt/Q.data.BYTES_PER_ELEMENT,(bt+1)*Lt/Q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ot,0,0,bt,Q.width,Q.height,1,dt,Kt)}}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ot,0,0,0,Q.width,Q.height,it.depth,dt,Q.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,ot,L,Q.width,Q.height,it.depth,0,Q.data,0,0);else Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ct?_t&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,ot,0,0,0,Q.width,Q.height,it.depth,dt,At,Q.data):e.texImage3D(r.TEXTURE_2D_ARRAY,ot,L,Q.width,Q.height,it.depth,0,dt,At,Q.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{ct&&xt&&e.texStorage2D(r.TEXTURE_2D,Gt,L,at[0].width,at[0].height);for(let ot=0,Zt=at.length;ot<Zt;ot++)Q=at[ot],T.format!==ji?dt!==null?ct?_t&&e.compressedTexSubImage2D(r.TEXTURE_2D,ot,0,0,Q.width,Q.height,dt,Q.data):e.compressedTexImage2D(r.TEXTURE_2D,ot,L,Q.width,Q.height,0,Q.data):Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ct?_t&&e.texSubImage2D(r.TEXTURE_2D,ot,0,0,Q.width,Q.height,dt,At,Q.data):e.texImage2D(r.TEXTURE_2D,ot,L,Q.width,Q.height,0,dt,At,Q.data)}else if(T.isDataArrayTexture)if(ct){if(xt&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Gt,L,it.width,it.height,it.depth),_t)if(T.layerUpdates.size>0){let ot=oh(it.width,it.height,T.format,T.type);for(let Zt of T.layerUpdates){let Lt=it.data.subarray(Zt*ot/it.data.BYTES_PER_ELEMENT,(Zt+1)*ot/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,Zt,it.width,it.height,1,dt,At,Lt)}T.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,dt,At,it.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,L,it.width,it.height,it.depth,0,dt,At,it.data);else if(T.isData3DTexture)ct?(xt&&e.texStorage3D(r.TEXTURE_3D,Gt,L,it.width,it.height,it.depth),_t&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,dt,At,it.data)):e.texImage3D(r.TEXTURE_3D,0,L,it.width,it.height,it.depth,0,dt,At,it.data);else if(T.isFramebufferTexture){if(xt)if(ct)e.texStorage2D(r.TEXTURE_2D,Gt,L,it.width,it.height);else{let ot=it.width,Zt=it.height;for(let Lt=0;Lt<Gt;Lt++)e.texImage2D(r.TEXTURE_2D,Lt,L,ot,Zt,0,dt,At,null),ot>>=1,Zt>>=1}}else if(T.isHTMLTexture){if(typeof r.texElementSubImage2D=="function"){let ot=r.canvas;if(ot.getAttribute("content")!=="drawable"&&ot.setAttribute("content","drawable"),it.hasAttribute("drawable")||it.setAttribute("drawable",""),it.parentNode!==ot){ot.appendChild(it),d.add(T),ot.onpaint=Kt=>{let Ue=Kt.changedElements;for(let Bi of d)Ue.includes(Bi.image)&&(Bi.needsUpdate=!0)},ot.requestPaint();return}let Zt;try{Zt=ot.getElementImageDefaultSize(it)}catch(Kt){if(Kt.name!=="InvalidStateError")throw Kt;ot.requestPaint();return}let Lt=Math.ceil(Zt.width),bt=Math.ceil(Zt.height);if(Lt===0||bt===0)return;(xt||P.__width!==Lt||P.__height!==bt)&&(e.texImage2D(r.TEXTURE_2D,0,r.RGBA8,Lt,bt,0,r.RGBA,r.UNSIGNED_BYTE,null),P.__width=Lt,P.__height=bt),r.texElementSubImage2D(r.TEXTURE_2D,0,0,0,it,{width:Lt,height:bt}),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(at.length>0){if(ct&&xt){let ot=Yt(at[0]);e.texStorage2D(r.TEXTURE_2D,Gt,L,ot.width,ot.height)}for(let ot=0,Zt=at.length;ot<Zt;ot++)Q=at[ot],ct?_t&&e.texSubImage2D(r.TEXTURE_2D,ot,0,0,dt,At,Q):e.texImage2D(r.TEXTURE_2D,ot,L,dt,At,Q);T.generateMipmaps=!1}else if(ct){if(xt){let ot=Yt(it);e.texStorage2D(r.TEXTURE_2D,Gt,L,ot.width,ot.height)}_t&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,dt,At,it)}else e.texImage2D(r.TEXTURE_2D,0,L,dt,At,it);S(T)&&T.mipmapsAutoUpdate===!0&&b(rt),pt.__version=ht.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function Je(P,T,q){if(T.image.length!==6)return;let rt=xe(P,T),nt=T.source;e.bindTexture(r.TEXTURE_CUBE_MAP,P.__webglTexture,r.TEXTURE0+q);let ht=i.get(nt);if(nt.version!==ht.__version||rt===!0){e.activeTexture(r.TEXTURE0+q);let pt=re.getPrimaries(re.workingColorSpace),et=T.colorSpace===Pn?null:re.getPrimaries(T.colorSpace),it=T.colorSpace===Pn||pt===et?r.NONE:r.BROWSER_DEFAULT_WEBGL;e.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);let dt=T.isCompressedTexture||T.image[0].isCompressedTexture,At=T.image[0]&&T.image[0].isDataTexture,L=[];for(let bt=0;bt<6;bt++)!dt&&!At?L[bt]=_(T.image[bt],!0,n.maxCubemapSize):L[bt]=At?T.image[bt].image:T.image[bt],L[bt]=zt(T,L[bt]);let Q=L[0],at=s.convert(T.format,T.colorSpace),ct=s.convert(T.type),xt=M(T.internalFormat,at,ct,T.normalized,T.colorSpace),_t=T.isVideoTexture!==!0,Gt=ht.__version===void 0||rt===!0,ot=nt.dataReady,Zt=E(T,Q);le(r.TEXTURE_CUBE_MAP,T);let Lt;if(T.isDepthTexture){if(xt=y(T.format===un,T.type),Gt)if(_t)e.texStorage2D(r.TEXTURE_CUBE_MAP,1,xt,Q.width,Q.height);else for(let bt=0;bt<6;bt++)e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,xt,Q.width,Q.height,0,at,ct,null)}else if(dt){_t&&Gt&&e.texStorage2D(r.TEXTURE_CUBE_MAP,Zt,xt,Q.width,Q.height);for(let bt=0;bt<6;bt++){Lt=L[bt].mipmaps;for(let Kt=0;Kt<Lt.length;Kt++){let Ue=Lt[Kt];T.format!==ji?at!==null?_t?ot&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Kt,0,0,Ue.width,Ue.height,at,Ue.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Kt,xt,Ue.width,Ue.height,0,Ue.data):Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):_t?ot&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Kt,0,0,Ue.width,Ue.height,at,ct,Ue.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Kt,xt,Ue.width,Ue.height,0,at,ct,Ue.data)}}}else{if(Lt=T.mipmaps,_t&&Gt){Lt.length>0&&Zt++;let bt=Yt(L[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,Zt,xt,bt.width,bt.height)}for(let bt=0;bt<6;bt++)if(At){_t?ot&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,L[bt].width,L[bt].height,at,ct,L[bt].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,xt,L[bt].width,L[bt].height,0,at,ct,L[bt].data);for(let Kt=0;Kt<Lt.length;Kt++){let Bi=Lt[Kt].image[bt].image;_t?ot&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Kt+1,0,0,Bi.width,Bi.height,at,ct,Bi.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Kt+1,xt,Bi.width,Bi.height,0,at,ct,Bi.data)}}else{_t?ot&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,at,ct,L[bt]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,xt,at,ct,L[bt]);for(let Kt=0;Kt<Lt.length;Kt++){let Ue=Lt[Kt];_t?ot&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Kt+1,0,0,at,ct,Ue.image[bt]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Kt+1,xt,at,ct,Ue.image[bt])}}}S(T)&&T.mipmapsAutoUpdate===!0&&b(r.TEXTURE_CUBE_MAP),ht.__version=nt.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function ve(P,T,q,rt,nt,ht){let pt=s.convert(q.format,q.colorSpace),et=s.convert(q.type),it=M(q.internalFormat,pt,et,q.normalized,q.colorSpace),dt=i.get(T),At=i.get(q);if(At.__renderTarget=T,!dt.__hasExternalTextures){let L=Math.max(1,T.width>>ht),Q=Math.max(1,T.height>>ht);nt===r.TEXTURE_3D||nt===r.TEXTURE_2D_ARRAY?e.texImage3D(nt,ht,it,L,Q,T.depth,0,pt,et,null):e.texImage2D(nt,ht,it,L,Q,0,pt,et,null)}e.bindFramebuffer(r.FRAMEBUFFER,P),ft(T)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,rt,nt,At.__webglTexture,0,Re(T)):(nt===r.TEXTURE_2D||nt>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,rt,nt,At.__webglTexture,ht),e.bindFramebuffer(r.FRAMEBUFFER,null)}function di(P,T,q){if(r.bindRenderbuffer(r.RENDERBUFFER,P),T.depthBuffer){let rt=T.depthTexture,nt=rt&&rt.isDepthTexture?rt.type:null,ht=y(T.stencilBuffer,nt),pt=T.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;ft(T)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Re(T),ht,T.width,T.height):q?r.renderbufferStorageMultisample(r.RENDERBUFFER,Re(T),ht,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,ht,T.width,T.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,pt,r.RENDERBUFFER,P)}else{let rt=T.textures;for(let nt=0;nt<rt.length;nt++){let ht=rt[nt],pt=s.convert(ht.format,ht.colorSpace),et=s.convert(ht.type),it=M(ht.internalFormat,pt,et,ht.normalized,ht.colorSpace);ft(T)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Re(T),it,T.width,T.height):q?r.renderbufferStorageMultisample(r.RENDERBUFFER,Re(T),it,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,it,T.width,T.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Ne(P,T,q){let rt=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(r.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let nt=i.get(T.depthTexture);nt.__renderTarget=T;let ht=rt?T.depthTexture.image[0]:T.depthTexture.image;(!nt.__webglTexture||ht.width!==T.width||ht.height!==T.height)&&(ht.width=T.width,ht.height=T.height,T.depthTexture.needsUpdate=!0),rt?ut(T.depthTexture,0):lt(T.depthTexture,0);let pt=nt.__webglTexture,et=Re(T),it=rt?r.TEXTURE_CUBE_MAP_POSITIVE_X+q:r.TEXTURE_2D,dt=T.depthTexture.format===un?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(T.depthTexture.format===an)ft(T)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,dt,it,pt,0,et):r.framebufferTexture2D(r.FRAMEBUFFER,dt,it,pt,0);else if(T.depthTexture.format===un)ft(T)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,dt,it,pt,0,et):r.framebufferTexture2D(r.FRAMEBUFFER,dt,it,pt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function vi(P){let T=i.get(P),q=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){let rt=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),rt){let nt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,rt.removeEventListener("dispose",nt)};rt.addEventListener("dispose",nt),T.__depthDisposeCallback=nt}T.__boundDepthTexture=rt}if(P.depthTexture&&!T.__autoAllocateDepthBuffer)if(q)for(let rt=0;rt<6;rt++)Ne(T.__webglFramebuffer[rt],P,rt);else P.texture.mipmaps.length>0?Ne(T.__webglFramebuffer[0],P,0):Ne(T.__webglFramebuffer,P,0);else if(q){T.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(e.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer[rt]),T.__webglDepthbuffer[rt]===void 0)T.__webglDepthbuffer[rt]=r.createRenderbuffer(),di(T.__webglDepthbuffer[rt],P,!1);else{let nt=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ht=T.__webglDepthbuffer[rt];r.bindRenderbuffer(r.RENDERBUFFER,ht),r.framebufferRenderbuffer(r.FRAMEBUFFER,nt,r.RENDERBUFFER,ht)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=r.createRenderbuffer(),di(T.__webglDepthbuffer,P,!1);else{let nt=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ht=T.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,ht),r.framebufferRenderbuffer(r.FRAMEBUFFER,nt,r.RENDERBUFFER,ht)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function Pi(P,T,q){let rt=i.get(P);T!==void 0&&ve(rt.__webglFramebuffer,P,P.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),q!==void 0&&vi(P)}function Ii(P){let T=P.texture,q=i.get(P),rt=i.get(T);P.addEventListener("dispose",N),D(P);let nt=P.textures,ht=P.isWebGLCubeRenderTarget===!0,pt=nt.length>1;if(pt||(rt.__webglTexture===void 0&&(rt.__webglTexture=r.createTexture()),rt.__version=T.version,a.memory.textures++),ht){q.__webglFramebuffer=[];for(let et=0;et<6;et++)if(T.mipmaps.length>0){q.__webglFramebuffer[et]=[];for(let it=0;it<T.mipmaps.length;it++)q.__webglFramebuffer[et][it]=r.createFramebuffer()}else q.__webglFramebuffer[et]=r.createFramebuffer()}else{if(T.mipmaps.length>0){q.__webglFramebuffer=[];for(let et=0;et<T.mipmaps.length;et++)q.__webglFramebuffer[et]=r.createFramebuffer()}else q.__webglFramebuffer=r.createFramebuffer();if(pt)for(let et=0,it=nt.length;et<it;et++){let dt=i.get(nt[et]);dt.__webglTexture===void 0&&(dt.__webglTexture=r.createTexture(),a.memory.textures++)}if(P.samples>0&&ft(P)===!1){q.__webglMultisampledFramebuffer=r.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let et=0;et<nt.length;et++){let it=nt[et];q.__webglColorRenderbuffer[et]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,q.__webglColorRenderbuffer[et]);let dt=s.convert(it.format,it.colorSpace),At=s.convert(it.type),L=M(it.internalFormat,dt,At,it.normalized,it.colorSpace,P.isXRRenderTarget===!0),Q=Re(P);r.renderbufferStorageMultisample(r.RENDERBUFFER,Q,L,P.width,P.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+et,r.RENDERBUFFER,q.__webglColorRenderbuffer[et])}r.bindRenderbuffer(r.RENDERBUFFER,null),P.depthBuffer&&(q.__webglDepthRenderbuffer=r.createRenderbuffer(),di(q.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(ht){e.bindTexture(r.TEXTURE_CUBE_MAP,rt.__webglTexture),le(r.TEXTURE_CUBE_MAP,T);for(let et=0;et<6;et++)if(T.mipmaps.length>0)for(let it=0;it<T.mipmaps.length;it++)ve(q.__webglFramebuffer[et][it],P,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+et,it);else ve(q.__webglFramebuffer[et],P,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+et,0);S(T)?b(r.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(pt){for(let et=0,it=nt.length;et<it;et++){let dt=nt[et],At=i.get(dt),L=r.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(L=P.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(L,At.__webglTexture),le(L,dt),ve(q.__webglFramebuffer,P,dt,r.COLOR_ATTACHMENT0+et,L,0),S(dt)&&b(L)}e.unbindTexture()}else{let et=r.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(et=P.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(et,rt.__webglTexture),le(et,T),T.mipmaps.length>0)for(let it=0;it<T.mipmaps.length;it++)ve(q.__webglFramebuffer[it],P,T,r.COLOR_ATTACHMENT0,et,it);else ve(q.__webglFramebuffer,P,T,r.COLOR_ATTACHMENT0,et,0);S(T)?b(et):T.mipmaps.length>0&&r.texParameteri(et,r.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&vi(P)}function B(P){let T=P.textures;for(let q=0,rt=T.length;q<rt;q++){let nt=T[q];if(S(nt)&&nt.mipmapsAutoUpdate===!0){let ht=w(P),pt=i.get(nt).__webglTexture;e.bindTexture(ht,pt),b(ht),e.unbindTexture()}}}let Li=[];function Ee(P){if(P.samples>0){if(ft(P)===!1){let T=P.textures,q=P.width,rt=P.height,nt=r.COLOR_BUFFER_BIT,ht=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,pt=i.get(P),et=T.length>1;if(et)for(let dt=0;dt<T.length;dt++)e.bindFramebuffer(r.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+dt,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,pt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+dt,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,pt.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(r.DRAW_FRAMEBUFFER,pt.__webglFramebuffer[0]):e.bindFramebuffer(r.DRAW_FRAMEBUFFER,pt.__webglFramebuffer);for(let dt=0;dt<T.length;dt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(nt|=r.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(nt|=r.STENCIL_BUFFER_BIT)),et){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,pt.__webglColorRenderbuffer[dt]);let At=i.get(T[dt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,At,0)}r.blitFramebuffer(0,0,q,rt,0,0,q,rt,nt,r.NEAREST),l===!0&&(Li.length=0,Li.push(r.COLOR_ATTACHMENT0+dt),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&Li.push(ht),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Li))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),et)for(let dt=0;dt<T.length;dt++){e.bindFramebuffer(r.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+dt,r.RENDERBUFFER,pt.__webglColorRenderbuffer[dt]);let At=i.get(T[dt]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,pt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+dt,r.TEXTURE_2D,At,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,pt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let T=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[T])}}}function Re(P){return Math.min(n.maxSamples,P.samples)}function ft(P){let T=i.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Be(P){let T=a.render.frame;h.get(P)!==T&&(h.set(P,T),P.update())}function zt(P,T){let q=P.colorSpace,rt=P.format,nt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||q!==Tr&&q!==Pn&&(re.getTransfer(q)===ue?(rt!==ji||nt!==gi)&&Ht("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ot("WebGLTextures: Unsupported texture color space:",q)),T}function Yt(P){return typeof HTMLImageElement!="undefined"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame!="undefined"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=Tt,this.resetTextureUnits=W,this.getTextureUnits=K,this.setTextureUnits=st,this.setTexture2D=lt,this.setTexture2DArray=wt,this.setTexture3D=Nt,this.setTextureCube=ut,this.rebindTextures=Pi,this.setupRenderTarget=Ii,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=Ee,this.setupDepthRenderbuffer=vi,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=ft,this.dispose=R}function ix(r,t){function e(i,n=Pn){let s,a=re.getTransfer(n);if(i===gi)return r.UNSIGNED_BYTE;if(i===Lo)return r.UNSIGNED_SHORT_4_4_4_4;if(i===ko)return r.UNSIGNED_SHORT_5_5_5_1;if(i===Jc)return r.UNSIGNED_INT_5_9_9_9_REV;if(i===Zc)return r.UNSIGNED_INT_10F_11F_11F_REV;if(i===$c)return r.BYTE;if(i===Yc)return r.SHORT;if(i===sr)return r.UNSIGNED_SHORT;if(i===Io)return r.INT;if(i===Ji)return r.UNSIGNED_INT;if(i===Ei)return r.FLOAT;if(i===Zi)return r.HALF_FLOAT;if(i===jc)return r.ALPHA;if(i===Kc)return r.RGB;if(i===ji)return r.RGBA;if(i===an)return r.DEPTH_COMPONENT;if(i===un)return r.DEPTH_STENCIL;if(i===Do)return r.RED;if(i===No)return r.RED_INTEGER;if(i===Xn)return r.RG;if(i===Uo)return r.RG_INTEGER;if(i===Fo)return r.RGBA_INTEGER;if(i===ea||i===ia||i===na||i===sa)if(a===ue)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===ea)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ia)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===na)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===sa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===ea)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ia)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===na)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===sa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Oo||i===Bo||i===zo||i===Go)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Oo)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Bo)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===zo)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Go)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Vo||i===Ho||i===Wo||i===qo||i===Xo||i===ra||i===$o)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Vo||i===Ho)return a===ue?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Wo)return a===ue?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===qo)return s.COMPRESSED_R11_EAC;if(i===Xo)return s.COMPRESSED_SIGNED_R11_EAC;if(i===ra)return s.COMPRESSED_RG11_EAC;if(i===$o)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Yo||i===Jo||i===Zo||i===jo||i===Ko||i===Qo||i===tl||i===el||i===il||i===nl||i===sl||i===rl||i===al||i===ol)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Yo)return a===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Jo)return a===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Zo)return a===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===jo)return a===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ko)return a===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Qo)return a===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===tl)return a===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===el)return a===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===il)return a===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===nl)return a===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===sl)return a===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===rl)return a===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===al)return a===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ol)return a===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ll||i===cl||i===hl)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===ll)return a===ue?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===cl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===hl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ul||i===dl||i===aa||i===fl)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===ul)return s.COMPRESSED_RED_RGTC1_EXT;if(i===dl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===aa)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===fl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===hs?r.UNSIGNED_INT_24_8:r[i]!==void 0?r[i]:null}return{convert:e}}var nx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,sx=`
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

}`,Mh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Gr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new hi({vertexShader:nx,fragmentShader:sx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Xt(new Fi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Sh=class extends on{constructor(t,e){super();let i=this,n=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,p=null,x=typeof XRWebGLBinding!="undefined",m=new Mh,g={},_=e.getContextAttributes(),S=null,b=null,w=[],M=[],y=new Bt,E=null,D=null,C=new li;C.viewport=new Se;let k=new li;k.viewport=new Se;let N=[C,k],I=new Ao,U=null,R=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let lt=w[$];return lt===void 0&&(lt=new Js,w[$]=lt),lt.getTargetRaySpace()},this.getControllerGrip=function($){let lt=w[$];return lt===void 0&&(lt=new Js,w[$]=lt),lt.getGripSpace()},this.getHand=function($){let lt=w[$];return lt===void 0&&(lt=new Js,w[$]=lt),lt.getHandSpace()};function z($){let lt=M.indexOf($.inputSource);if(lt===-1)return;let wt=w[lt];wt!==void 0&&(wt.update($.inputSource,$.frame,c||a),wt.dispatchEvent({type:$.type,data:$.inputSource}))}function O(){n.removeEventListener("select",z),n.removeEventListener("selectstart",z),n.removeEventListener("selectend",z),n.removeEventListener("squeeze",z),n.removeEventListener("squeezestart",z),n.removeEventListener("squeezeend",z),n.removeEventListener("end",O),n.removeEventListener("inputsourceschange",J);for(let $=0;$<w.length;$++){let lt=M[$];lt!==null&&(M[$]=null,w[$].disconnect(lt))}U=null,R=null,m.reset();for(let $ in g)delete g[$];if(t.setRenderTarget(S),f=null,u=null,d=null,n=null,b=null,Tt.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(y.width,y.height,!1),D!==null){let $=D.camera;$.fov=D.fov,$.zoom=D.zoom,$.updateProjectionMatrix(),D=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){s=$,i.isPresenting===!0&&Ht("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,i.isPresenting===!0&&Ht("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(n,e)),d},this.getFrame=function(){return p},this.getSession=function(){return n},this.setSession=async function($){if(n=$,n!==null){if(S=t.getRenderTarget(),n.addEventListener("select",z),n.addEventListener("selectstart",z),n.addEventListener("selectend",z),n.addEventListener("squeeze",z),n.addEventListener("squeezestart",z),n.addEventListener("squeezeend",z),n.addEventListener("end",O),n.addEventListener("inputsourceschange",J),_.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(y),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let wt=null,Nt=null,ut=null;_.depth&&(ut=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,wt=_.stencil?un:an,Nt=_.stencil?hs:Ji);let Pt={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:s};d=this.getBinding(),u=d.createProjectionLayer(Pt),n.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),b=new wi(u.textureWidth,u.textureHeight,{format:ji,type:gi,depthTexture:new Rn(u.textureWidth,u.textureHeight,Nt,void 0,void 0,void 0,void 0,void 0,void 0,wt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let wt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(n,e,wt),n.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new wi(f.framebufferWidth,f.framebufferHeight,{format:ji,type:gi,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),Tt.setContext(n),Tt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function J($){for(let lt=0;lt<$.removed.length;lt++){let wt=$.removed[lt],Nt=M.indexOf(wt);Nt>=0&&(M[Nt]=null,w[Nt].disconnect(wt))}for(let lt=0;lt<$.added.length;lt++){let wt=$.added[lt],Nt=M.indexOf(wt);if(Nt===-1){for(let Pt=0;Pt<w.length;Pt++)if(Pt>=M.length){M.push(wt),Nt=Pt;break}else if(M[Pt]===null){M[Pt]=wt,Nt=Pt;break}if(Nt===-1)break}let ut=w[Nt];ut&&ut.connect(wt)}}function G($,lt){lt===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(lt.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(n===null)return;let lt=$.near,wt=$.far;m.texture!==null&&(m.depthNear>0&&(lt=m.depthNear),m.depthFar>0&&(wt=m.depthFar)),I.near=k.near=C.near=lt,I.far=k.far=C.far=wt,(U!==I.near||R!==I.far)&&(n.updateRenderState({depthNear:I.near,depthFar:I.far}),U=I.near,R=I.far),I.layers.mask=$.layers.mask|6,C.layers.mask=I.layers.mask&-5,k.layers.mask=I.layers.mask&-3;let Nt=$.parent,ut=I.cameras;G(I,Nt);for(let Pt=0;Pt<ut.length;Pt++)G(ut[Pt],Nt);I.projectionMatrix.copy(C.projectionMatrix),I.projectionMatrixInverse.copy(C.projectionMatrixInverse),D===null&&$.isPerspectiveCamera&&(D={camera:$,fov:$.fov,zoom:$.zoom}),W($,I,Nt)};function W($,lt,wt){wt===null?$.matrix.copy(lt.matrixWorld):($.matrix.copy(wt.matrixWorld),$.matrix.invert(),$.matrix.multiply(lt.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(lt.projectionMatrix),$.projectionMatrixInverse.copy(lt.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=so*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function($){l=$,u!==null&&(u.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function($){return g[$]};let K=null;function st($,lt){if(h=lt.getViewerPose(c||a),p=lt,h!==null){let wt=h.views;f!==null&&(t.setRenderTargetFramebuffer(b,f.framebuffer),t.setRenderTarget(b));let Nt=!1;wt.length!==I.cameras.length&&(I.cameras.length=0,Nt=!0);for(let Ft=0;Ft<wt.length;Ft++){let le=wt[Ft],xe=null;if(f!==null)xe=f.getViewport(le);else{let De=d.getViewSubImage(u,le);xe=De.viewport,Ft===0&&(t.setRenderTargetTextures(b,De.colorTexture,De.depthStencilTexture),t.setRenderTarget(b))}let ee=N[Ft];ee===void 0&&(ee=new li,ee.layers.enable(Ft),ee.viewport=new Se,N[Ft]=ee),ee.matrix.fromArray(le.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(le.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(xe.x,xe.y,xe.width,xe.height),Ft===0&&(I.matrix.copy(ee.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Nt===!0&&I.cameras.push(ee)}let ut=n.enabledFeatures;if(ut&&ut.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&x){d=i.getBinding();let Ft=d.getDepthInformation(wt[0]);Ft&&Ft.isValid&&Ft.texture&&m.init(Ft,n.renderState)}if(ut&&ut.includes("camera-access")&&x){t.state.unbindTexture(),d=i.getBinding();for(let Ft=0;Ft<wt.length;Ft++){let le=wt[Ft].camera;if(le){let xe=g[le];xe||(xe=new Gr,g[le]=xe);let ee=d.getCameraImage(le);xe.sourceTexture=ee}}}}for(let wt=0;wt<w.length;wt++){let Nt=M[wt],ut=w[wt];Nt!==null&&ut!==void 0&&ut.update(Nt,lt,c||a)}K&&K($,lt),lt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:lt}),p=null}let Tt=new Hd;Tt.setAnimationLoop(st),this.setAnimationLoop=function($){K=$},this.dispose=function(){}}},rx=new de,Qd=new qt;Qd.set(-1,0,0,0,1,0,0,0,1);function ax(r,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,sh(r)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function n(m,g,_,S,b){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?s(m,g):g.isMeshLambertMaterial?(s(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(s(m,g),d(m,g)):g.isMeshPhongMaterial?(s(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(s(m,g),u(m,g),g.isMeshPhysicalMaterial&&f(m,g,b)):g.isMeshMatcapMaterial?(s(m,g),p(m,g)):g.isMeshDepthMaterial?s(m,g):g.isMeshDistanceMaterial?(s(m,g),x(m,g)):g.isMeshNormalMaterial?s(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,_,S):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Ye&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Ye&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let _=t.get(g),S=_.envMap,b=_.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(rx.makeRotationFromEuler(b)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Qd),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,_,S){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=S*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,_){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Ye&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let _=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function ox(r,t,e,i){let n={},s={};function a(_,S){let b=S.program;i.uniformBlockBinding(_,b,n[_.id])}function o(_,S){let b=n[_.id];b===void 0&&(p(_),b=l(_),n[_.id]=b,_.addEventListener("dispose",m));let w=S.program;i.updateUBOMapping(_,w);let M=t.render.frame;s[_.id]!==M&&(c(_),s[_.id]=M)}function l(_){let S=r.createBuffer(),b=_.__size,w=_.usage;return r.bindBuffer(r.UNIFORM_BUFFER,S),r.bufferData(r.UNIFORM_BUFFER,b,w),r.bindBuffer(r.UNIFORM_BUFFER,null),S}function c(_){let S=n[_.id],b=_.uniforms,w=_.__cache;r.bindBuffer(r.UNIFORM_BUFFER,S);for(let M=0,y=b.length;M<y;M++){let E=b[M];if(Array.isArray(E))for(let D=0,C=E.length;D<C;D++)h(E[D],M,D,w);else h(E,M,0,w)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function h(_,S,b,w){if(u(_,S,b,w)===!0){let M=_.__offset,y=_.value;if(Array.isArray(y)){let E=0;for(let D=0;D<y.length;D++){let C=y[D],k=x(C,!0);d(C,_.__data,E),E+=k.storage/Float32Array.BYTES_PER_ELEMENT}}else d(y,_.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,M,_.__data)}}function d(_,S,b){typeof _=="number"||typeof _=="boolean"?S[b]=_:_.isMatrix3?(S[b]=_.elements[0],S[b+1]=_.elements[1],S[b+2]=_.elements[2],S[b+3]=0,S[b+4]=_.elements[3],S[b+5]=_.elements[4],S[b+6]=_.elements[5],S[b+7]=0,S[b+8]=_.elements[6],S[b+9]=_.elements[7],S[b+10]=_.elements[8],S[b+11]=0):ArrayBuffer.isView(_)?S.set(_.subarray(0,S.length-b),b):_.toArray(S,b)}function u(_,S,b,w){let M=_.value,y=S+"_"+b;if(Array.isArray(M)){w[y]===void 0&&(w[y]=[]);let E=w[y],D=!1;for(let C=0;C<M.length;C++)f(M[C],E,C)===!0&&(D=!0);return D}return f(M,w,y)}function f(_,S,b){if(S[b]===void 0)return typeof _=="number"||typeof _=="boolean"?S[b]=_:ArrayBuffer.isView(_)?S[b]=_.slice():S[b]=_.clone(),!0;{let w=S[b];if(typeof _=="number"||typeof _=="boolean"){if(w!==_)return S[b]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(w.equals(_)===!1)return w.copy(_),!0}}return!1}function p(_){let S=_.uniforms,b=0,w=16;for(let y=0,E=S.length;y<E;y++){let D=Array.isArray(S[y])?S[y]:[S[y]];for(let C=0,k=D.length;C<k;C++){let N=D[C],I=Array.isArray(N.value)?N.value:[N.value],U=Array.isArray(S[y])||Array.isArray(N.value),R=b;for(let O=0,J=I.length;O<J;O++){let G=I[O],W=x(G,U),K=b%w,st=K%W.boundary,Tt=K+st;b+=st,Tt!==0&&w-Tt<W.storage&&(b+=w-Tt),O===0&&(R=b),b+=W.storage}let z=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new z((b-R)/Float32Array.BYTES_PER_ELEMENT),N.__offset=R}}let M=b%w;return M>0&&(b+=w-M),_.__size=b,_.__cache={},this}function x(_,S){let b={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(b.boundary=4,b.storage=4):_.isVector2?(b.boundary=8,b.storage=8):_.isVector3||_.isColor?(b.boundary=16,b.storage=12):_.isVector4?(b.boundary=16,b.storage=16):_.isMatrix3?(b.boundary=16,b.storage=48):_.isMatrix4?(b.boundary=16,b.storage=64):_.isTexture?Ht("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(b.boundary=16,b.storage=_.byteLength):Ht("WebGLRenderer: Unsupported uniform value type.",_),S===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(_){let S=_.target;S.removeEventListener("dispose",m),r.deleteBuffer(n[S.id]),delete n[S.id],delete s[S.id]}function g(){for(let _ in n)r.deleteBuffer(n[_]);n={},s={}}return{bind:a,update:o,dispose:g}}var lx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),dn=null;function cx(){return dn===null&&(dn=new Ur(lx,16,16,Xn,Zi),dn.name="DFG_LUT",dn.minFilter=$e,dn.magFilter=$e,dn.wrapS=sn,dn.wrapT=sn,dn.generateMipmaps=!1,dn.needsUpdate=!0),dn}var Sl=class{constructor(t={}){let{canvas:e=dd(),context:i=null,depth:n=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=gi}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext!="undefined"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let x=f,m=new Set([Fo,Uo,No]),g=new Set([gi,Ji,sr,hs,Lo,ko]),_=new Uint32Array(4),S=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,M=null,y=[],E=[],D=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Oi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,k=!1,N=null,I=null,U=null,R=null;this._outputColorSpace=Ge;let z=0,O=0,J=null,G=-1,W=null,K=new Se,st=new Se,Tt=null,$=new yt(0),lt=0,wt=e.width,Nt=e.height,ut=1,Pt=null,ce=null,Ft=new Se(0,0,wt,Nt),le=new Se(0,0,wt,Nt),xe=!1,ee=new zn,De=new co,Ae=!1,Je=!1,ve=new de,di=new V,Ne=new Se,vi={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Pi=!1;function Ii(){return J===null?ut:1}let B=i;function Li(A,F){return e.getContext(A,F)}let Ee,Re,ft,Be,zt,Yt,P,T,q,rt,nt,ht,pt,et,it,dt,At,L,Q,at,ct,xt,_t;try{let A={alpha:!0,depth:n,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ro}`),e.addEventListener("webglcontextlost",Zt,!1),e.addEventListener("webglcontextrestored",Lt,!1),e.addEventListener("webglcontextcreationerror",bt,!1),B===null){let F="webgl2";if(B=Li(F,A),B===null)throw Li(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Gt()}catch(A){throw e.removeEventListener("webglcontextlost",Zt,!1),e.removeEventListener("webglcontextrestored",Lt,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),Ot("WebGLRenderer: "+A.message),A}function Gt(){Ee=new _g(B),Ee.init(),ct=new ix(B,Ee),Re=new cg(B,Ee,t,ct),ft=new tx(B,Ee),Re.reversedDepthBuffer&&u&&ft.buffers.depth.setReversed(!0),I=B.createFramebuffer(),U=B.createFramebuffer(),R=B.createFramebuffer(),Be=new Sg(B),zt=new zy,Yt=new ex(B,Ee,ft,zt,Re,ct,Be),P=new vg(C),T=new Mp(B),xt=new og(B,T),q=new bg(B,T,Be,xt),rt=new Tg(B,q,T,xt,Be),L=new wg(B,Re,Yt),it=new hg(zt),nt=new By(C,P,Ee,Re,xt,it),ht=new ax(C,zt),pt=new Vy,et=new Yy(Ee),At=new ag(C,P,ft,rt,p,l),dt=new Qy(C,rt,Re),_t=new ox(B,Be,Re,ft),Q=new lg(B,Ee,Be),at=new Mg(B,Ee,Be),Be.programs=nt.programs,C.capabilities=Re,C.extensions=Ee,C.properties=zt,C.renderLists=pt,C.shadowMap=dt,C.state=ft,C.info=Be}x!==gi&&(D=new Eg(x,e.width,e.height,o,n,s));let ot=new Sh(C,B);this.xr=ot,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let A=Ee.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Ee.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return ut},this.setPixelRatio=function(A){A===void 0||A===ut||(ut=A,this.setSize(wt,Nt,!1))},this.getSize=function(A){return A.set(wt,Nt)},this.setSize=function(A,F,Z=!0){if(ot.isPresenting){Ht("WebGLRenderer: Can't change size while VR device is presenting.");return}wt=A,Nt=F,e.width=Math.floor(A*ut),e.height=Math.floor(F*ut),Z===!0&&(e.style.width=A+"px",e.style.height=F+"px"),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,A,F)},this.getDrawingBufferSize=function(A){return A.set(wt*ut,Nt*ut).floor()},this.setDrawingBufferSize=function(A,F,Z){wt=A,Nt=F,ut=Z,e.width=Math.floor(A*Z),e.height=Math.floor(F*Z),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,A,F)},this.setEffects=function(A){if(x===gi){Ot("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let F=0;F<A.length;F++)if(A[F].isOutputPass===!0){Ht("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(K)},this.getViewport=function(A){return A.copy(Ft)},this.setViewport=function(A,F,Z,X){A.isVector4?Ft.set(A.x,A.y,A.z,A.w):Ft.set(A,F,Z,X),ft.viewport(K.copy(Ft).multiplyScalar(Ii()).round())},this.getScissor=function(A){return A.copy(le)},this.setScissor=function(A,F,Z,X){A.isVector4?le.set(A.x,A.y,A.z,A.w):le.set(A,F,Z,X),ft.scissor(st.copy(le).multiplyScalar(Ii()).round())},this.getScissorTest=function(){return xe},this.setScissorTest=function(A){ft.setScissorTest(xe=A)},this.setOpaqueSort=function(A){Pt=A},this.setTransparentSort=function(A){ce=A},this.getClearColor=function(A){return A.copy(At.getClearColor())},this.setClearColor=function(){At.setClearColor(...arguments)},this.getClearAlpha=function(){return At.getClearAlpha()},this.setClearAlpha=function(){At.setClearAlpha(...arguments)},this.clear=function(A=!0,F=!0,Z=!0){let X=0;if(A){let Y=!1;if(J!==null){let mt=J.texture.format;Y=m.has(mt)}if(Y){let mt=J.texture.type,Et=g.has(mt),gt=At.getClearColor(),Mt=At.getClearAlpha(),Dt=gt.r,Vt=gt.g,se=gt.b;Et?(_[0]=Dt,_[1]=Vt,_[2]=se,_[3]=Mt,B.clearBufferuiv(B.COLOR,0,_)):(S[0]=Dt,S[1]=Vt,S[2]=se,S[3]=Mt,B.clearBufferiv(B.COLOR,0,S))}else X|=B.COLOR_BUFFER_BIT}F&&(X|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(X|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&B.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),N=A},this.dispose=function(){e.removeEventListener("webglcontextlost",Zt,!1),e.removeEventListener("webglcontextrestored",Lt,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),D!==null&&D.dispose(),At.dispose(),pt.dispose(),et.dispose(),Yt.dispose(),zt.dispose(),P.dispose(),rt.dispose(),q.dispose(),xt.dispose(),_t.dispose(),nt.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",Nh),ot.removeEventListener("sessionend",Uh),jn.stop()};function Zt(A){A.preventDefault(),Rr("WebGLRenderer: Context Lost."),k=!0}function Lt(){Rr("WebGLRenderer: Context Restored."),k=!1;let A=Be.autoReset,F=dt.enabled,Z=dt.autoUpdate,X=dt.needsUpdate,Y=dt.type;Gt(),Be.autoReset=A,dt.enabled=F,dt.autoUpdate=Z,dt.needsUpdate=X,dt.type=Y}function bt(A){Ot("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Kt(A){let F=A.target;F.removeEventListener("dispose",Kt),Ue(F)}function Ue(A){Bi(A),zt.remove(A)}function Bi(A){let F=zt.get(A).programs;F!==void 0&&(F.forEach(function(Z){nt.releaseProgram(Z)}),(A.isShaderMaterial||A.isNodeMaterial)&&nt.releaseShaderCache(A))}this.renderBufferDirect=function(A,F,Z,X,Y,mt){F===null&&(F=vi);let Et=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,gt=Lf(A,F,Z,X,Y);ft.setMaterial(X,Et);let Mt=Z.index,Dt=1;if(X.wireframe===!0){if(Mt=q.getWireframeAttribute(Z),Mt===void 0)return;Dt=2}let Vt=Z.drawRange,se=Z.attributes.position,It=Vt.start*Dt,ie=(Vt.start+Vt.count)*Dt;mt!==null&&(It=Math.max(It,mt.start*Dt),ie=Math.min(ie,(mt.start+mt.count)*Dt)),Mt!==null?(It=Math.max(It,0),ie=Math.min(ie,Mt.count)):se!=null&&(It=Math.max(It,0),ie=Math.min(ie,se.count));let ke=ie-It;if(ke<0||ke===1/0)return;xt.setup(Y,X,gt,Z,Mt);let Me,_e=Q;if(Mt!==null&&(Me=T.get(Mt),_e=at,_e.setIndex(Me)),Y.isMesh)X.wireframe===!0?(ft.setLineWidth(X.wireframeLinewidth*Ii()),_e.setMode(B.LINES)):_e.setMode(B.TRIANGLES);else if(Y.isLine){let Ze=X.linewidth;Ze===void 0&&(Ze=1),ft.setLineWidth(Ze*Ii()),Y.isLineSegments?_e.setMode(B.LINES):Y.isLineLoop?_e.setMode(B.LINE_LOOP):_e.setMode(B.LINE_STRIP)}else Y.isPoints?_e.setMode(B.POINTS):Y.isSprite&&_e.setMode(B.TRIANGLES);if(Y.isBatchedMesh)if(Ee.get("WEBGL_multi_draw"))_e.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let Ze=Y._multiDrawStarts,Rt=Y._multiDrawCounts,si=Y._multiDrawCount,he=Mt?T.get(Mt).bytesPerElement:1,Kn=zt.get(X).currentProgram.getUniforms();for(let je=0;je<si;je++)Kn.setValue(B,"_gl_DrawID",je),_e.render(Ze[je]/he,Rt[je])}else if(Y.isInstancedMesh)_e.renderInstances(It,ke,Y.count);else if(Z.isInstancedBufferGeometry){let Ze=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Rt=Math.min(Z.instanceCount,Ze);_e.renderInstances(It,ke,Rt)}else _e.render(It,ke)};function Dh(A,F,Z,X){N!==null&&A.isNodeMaterial&&N.setObject(X,A),Ae===!0&&it.setState(A,Z,!1),A.transparent===!0&&A.side===ui&&A.forceSinglePass===!1?(A.side=Ye,A.needsUpdate=!0,ur(A,F,X),A.side=Wn,A.needsUpdate=!0,ur(A,F,X),A.side=ui):ur(A,F,X)}this.compile=function(A,F,Z=null){Z===null&&(Z=A),N!==null&&N.renderStart(A,F,Z),M=et.get(Z),M.init(F),E.push(M),Z.traverseVisible(function(Y){Y.isLight&&Y.layers.test(F.layers)&&(M.pushLight(Y),Y.castShadow&&M.pushShadow(Y))}),A!==Z&&A.traverseVisible(function(Y){Y.isLight&&Y.layers.test(F.layers)&&(M.pushLight(Y),Y.castShadow&&M.pushShadow(Y))}),M.setupLights(),N!==null&&N.updateLights(M.state.lightsArray),Je=this.localClippingEnabled,Ae=it.init(this.clippingPlanes,Je),Ae===!0&&it.setGlobalState(this.clippingPlanes,F),N!==null&&dt.render(M.state.shadowsArray,Z,F);let X=new Set;return A.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let mt=Y.material;if(mt)if(Array.isArray(mt))for(let Et=0;Et<mt.length;Et++){let gt=mt[Et];Dh(gt,Z,F,Y),X.add(gt)}else Dh(mt,Z,F,Y),X.add(mt)}),M=E.pop(),N!==null&&N.renderEnd(),X},this.compileAsync=function(A,F,Z=null){let X=this.compile(A,F,Z);return new Promise(Y=>{function mt(){if(X.forEach(function(Et){let Mt=zt.get(Et).currentProgram;(Mt===void 0||Mt.isReady())&&X.delete(Et)}),X.size===0){Y(A);return}setTimeout(mt,10)}Ee.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let Wl=null;function Pf(A){Wl&&Wl(A)}function Nh(){jn.stop()}function Uh(){jn.start()}let jn=new Hd;jn.setAnimationLoop(Pf),typeof self!="undefined"&&jn.setContext(self),this.setAnimationLoop=function(A){Wl=A,ot.setAnimationLoop(A),A===null?jn.stop():jn.start()},ot.addEventListener("sessionstart",Nh),ot.addEventListener("sessionend",Uh),this.render=function(A,F){if(F!==void 0&&F.isCamera!==!0){Ot("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;N!==null&&N.renderStart(A,F);let Z=ot.enabled===!0&&ot.isPresenting===!0,X=D!==null&&(J===null||Z)&&D.begin(C,J);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(F),F=ot.getCamera()),A.isScene===!0&&A.onBeforeRender(C,A,F,J),M=et.get(A,E.length),M.init(F),M.state.textureUnits=Yt.getTextureUnits(),E.push(M),ve.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?De.setFromArrayCamera(F):ee.setFromProjectionMatrix(ve,Ui,F.reversedDepth),Je=this.localClippingEnabled,Ae=it.init(this.clippingPlanes,Je),w=pt.get(A,y.length),w.init(),y.push(w),this.info.render.frame++,ot.enabled===!0&&ot.isPresenting===!0){let Et=C.xr.getDepthSensingMesh();Et!==null&&ql(Et,F,-1/0,C.sortObjects)}ql(A,F,0,C.sortObjects),w.finish(),N!==null&&N.updateLights(M.state.lightsArray),C.sortObjects===!0&&w.sort(Pt,ce),Pi=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,Pi&&At.addToRenderList(w,A),this.info.autoReset===!0&&this.info.reset(),Ae===!0&&it.beginShadows();let Y=M.state.shadowsArray;if(dt.render(Y,A,F),Ae===!0&&it.endShadows(),(X&&D.hasRenderPass())===!1){let Et=w.opaque,gt=w.transmissive;if(M.setupLights(),F.isArrayCamera){let Mt=F.cameras;if(gt.length>0)for(let Dt=0,Vt=Mt.length;Dt<Vt;Dt++){let se=Mt[Dt];Oh(Et,gt,A,se)}Pi&&At.render(A);for(let Dt=0,Vt=Mt.length;Dt<Vt;Dt++){let se=Mt[Dt];Fh(w,A,se,se.viewport)}}else gt.length>0&&Oh(Et,gt,A,F),Pi&&At.render(A),Fh(w,A,F)}J!==null&&O===0&&(Yt.updateMultisampleRenderTarget(J),Yt.updateRenderTargetMipmap(J)),X&&D.end(C),A.isScene===!0&&A.onAfterRender(C,A,F),xt.resetDefaultState(),G=-1,W=null,E.pop(),E.length>0?(M=E[E.length-1],Yt.setTextureUnits(M.state.textureUnits),Ae===!0&&it.setGlobalState(C.clippingPlanes,M.state.camera)):M=null,y.pop(),y.length>0?w=y[y.length-1]:w=null,N!==null&&N.renderEnd()};function ql(A,F,Z,X){if(A.visible===!1)return;if(A.layers.test(F.layers)){if(A.isGroup)Z=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(F);else if(A.isLight)M.pushLight(A),A.castShadow&&M.pushShadow(A);else if(A.isSprite){let Et=F.isArrayCamera?De:ee;if(!A.frustumCulled||A.intersectsFrustum(Et)){X&&Ne.setFromMatrixPosition(A.matrixWorld).applyMatrix4(ve);let gt=rt.update(A),Mt=A.material;Mt.visible&&w.push(A,gt,Mt,Z,Ne.z,null,F)}}else if(A.isMesh||A.isLine||A.isPoints){let Et=F.isArrayCamera?De:ee;if(!A.frustumCulled||A.intersectsFrustum(Et)){let gt=rt.update(A),Mt=A.material;if(X&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ne.copy(A.boundingSphere.center)):(gt.boundingSphere===null&&gt.computeBoundingSphere(),Ne.copy(gt.boundingSphere.center)),Ne.applyMatrix4(A.matrixWorld).applyMatrix4(ve)),Array.isArray(Mt)){let Dt=gt.groups;for(let Vt=0,se=Dt.length;Vt<se;Vt++){let It=Dt[Vt],ie=Mt[It.materialIndex];ie&&ie.visible&&w.push(A,gt,ie,Z,Ne.z,It,F)}}else Mt.visible&&w.push(A,gt,Mt,Z,Ne.z,null,F)}}}let mt=A.children;for(let Et=0,gt=mt.length;Et<gt;Et++)ql(mt[Et],F,Z,X)}function Fh(A,F,Z,X){let{opaque:Y,transmissive:mt,transparent:Et}=A;M.setupLightsView(Z),Ae===!0&&it.setGlobalState(C.clippingPlanes,Z),X&&ft.viewport(K.copy(X)),Y.length>0&&ua(Y,F,Z),mt.length>0&&ua(mt,F,Z),Et.length>0&&ua(Et,F,Z),ft.buffers.depth.setTest(!0),ft.buffers.depth.setMask(!0),ft.buffers.color.setMask(!0),ft.setPolygonOffset(!1)}function Oh(A,F,Z,X){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[X.id]===void 0){let It=Ee.has("EXT_color_buffer_half_float")||Ee.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[X.id]=new wi(1,1,{generateMipmaps:!0,type:It?Zi:gi,minFilter:Yi,samples:Math.max(4,Re.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:re.workingColorSpace})}let mt=M.state.transmissionRenderTarget[X.id],Et=X.viewport||K;mt.setSize(Et.z*C.transmissionResolutionScale,Et.w*C.transmissionResolutionScale);let gt=C.getRenderTarget(),Mt=C.getActiveCubeFace(),Dt=C.getActiveMipmapLevel();C.setRenderTarget(mt),C.getClearColor($),lt=C.getClearAlpha(),lt<1&&C.setClearColor(16777215,.5),C.clear(),Pi&&At.render(Z);let Vt=C.toneMapping;C.toneMapping=Oi;let se=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),M.setupLightsView(X),Ae===!0&&it.setGlobalState(C.clippingPlanes,X),ua(A,Z,X),Yt.updateMultisampleRenderTarget(mt),Yt.updateRenderTargetMipmap(mt),Ee.has("WEBGL_multisampled_render_to_texture")===!1){let It=!1;for(let ie=0,ke=F.length;ie<ke;ie++){let Me=F[ie],{object:_e,geometry:Ze,material:Rt,group:si}=Me;if(Rt.side===ui&&_e.layers.test(X.layers)){let he=Rt.side;Rt.side=Ye,Rt.needsUpdate=!0,Bh(_e,Z,X,Ze,Rt,si),Rt.side=he,Rt.needsUpdate=!0,It=!0}}It===!0&&(Yt.updateMultisampleRenderTarget(mt),Yt.updateRenderTargetMipmap(mt))}C.setRenderTarget(gt,Mt,Dt),C.setClearColor($,lt),se!==void 0&&(X.viewport=se),C.toneMapping=Vt}function ua(A,F,Z){let X=F.isScene===!0?F.overrideMaterial:null;for(let Y=0,mt=A.length;Y<mt;Y++){let Et=A[Y],{object:gt,geometry:Mt,group:Dt}=Et,Vt=Et.material;Vt.allowOverride===!0&&X!==null&&(Vt=X),gt.layers.test(Z.layers)&&Bh(gt,F,Z,Mt,Vt,Dt)}}function Bh(A,F,Z,X,Y,mt){N!==null&&Y.isNodeMaterial&&N.setObject(A,Y),A.onBeforeRender(C,F,Z,X,Y,mt),A.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),Y.onBeforeRender(C,F,Z,X,A,mt),Y.transparent===!0&&Y.side===ui&&Y.forceSinglePass===!1?(Y.side=Ye,Y.needsUpdate=!0,C.renderBufferDirect(Z,F,X,Y,A,mt),Y.side=Wn,Y.needsUpdate=!0,C.renderBufferDirect(Z,F,X,Y,A,mt),Y.side=ui):C.renderBufferDirect(Z,F,X,Y,A,mt),A.onAfterRender(C,F,Z,X,Y,mt)}function zh(A){let F=0;for(let Z of A)Z.texture!==null&&F++;return F}function ur(A,F,Z){F.isScene!==!0&&(F=vi);let X=zt.get(A),Y=M.state.lights,mt=M.state.shadowsArray,Et=Y.state.version,gt=nt.getParameters(A,Y.state,mt,F,Z,M.state.lightProbeGridArray),Mt=nt.getProgramCacheKey(gt),Dt=X.programs;X.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?F.environment:null,X.fog=F.fog;let Vt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;X.envMap=P.get(A.envMap||X.environment,Vt),X.envMapRotation=X.environment!==null&&A.envMap===null?F.environmentRotation:A.envMapRotation,Dt===void 0&&(A.addEventListener("dispose",Kt),Dt=new Map,X.programs=Dt,X.programVariants=new Map);let se=Dt.get(Mt);if(se!==void 0){if(X.currentProgram===se&&X.lightsStateVersion===Et)return Vh(A,gt),se}else gt.uniforms=nt.getUniforms(A),N!==null&&A.isNodeMaterial&&N.build(A,Z,gt),A.onBeforeCompile(gt,C),se=nt.acquireProgram(gt,Mt),Dt.set(Mt,se),X.uniforms=gt.uniforms;let It=X.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(It.clippingPlanes=it.uniform),Vh(A,gt),X.needsLights=Df(A),X.lightsStateVersion=Et,X.needsLights&&(It.ambientLightColor.value=Y.state.ambient,It.sunLights.value=Y.state.sun,It.sunLightShadows.value=Y.state.sunShadow,It.directionalLights.value=Y.state.directional,It.directionalLightShadows.value=Y.state.directionalShadow,It.spotLights.value=Y.state.spot,It.spotLightShadows.value=Y.state.spotShadow,It.rectAreaLights.value=Y.state.rectArea,It.ltc_1.value=Y.state.rectAreaLTC1,It.ltc_2.value=Y.state.rectAreaLTC2,It.pointLights.value=Y.state.point,It.pointLightShadows.value=Y.state.pointShadow,It.hemisphereLights.value=Y.state.hemi,It.sunShadowMatrix.value=Y.state.sunShadowMatrix,It.sunShadowCascade.value=Y.state.sunShadowCascade,It.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,It.spotLightMatrix.value=Y.state.spotLightMatrix,It.spotLightMap.value=Y.state.spotLightMap,It.pointShadowMatrix.value=Y.state.pointShadowMatrix),X.numLightProbeGrids=zh(M.state.lightProbeGridArray),X.currentProgram=se,X.uniformsList=null,se}function If(A,F,Z,X,Y){let mt=zt.get(A),Et=mt.currentProgram.id+","+X+","+Y,gt=mt.programVariants.get(Et);return gt===void 0?(gt=ur(A,F,Z),mt.programVariants.set(Et,gt)):(mt.currentProgram=gt,mt.uniformsList=null,mt.outputColorSpace=X,mt.toneMapping=Y),gt}function Gh(A){if(A.uniformsList===null){let F=A.currentProgram.getUniforms();A.uniformsList=rr.seqWithValue(F.seq,A.uniforms)}return A.uniformsList}function Vh(A,F){let Z=zt.get(A);Z.outputColorSpace=F.outputColorSpace,Z.batching=F.batching,Z.batchingColor=F.batchingColor,Z.instancing=F.instancing,Z.instancingColor=F.instancingColor,Z.instancingMorph=F.instancingMorph,Z.skinning=F.skinning,Z.morphTargets=F.morphTargets,Z.morphNormals=F.morphNormals,Z.morphColors=F.morphColors,Z.morphTargetsCount=F.morphTargetsCount,Z.numClippingPlanes=F.numClippingPlanes,Z.numIntersection=F.numClipIntersection,Z.vertexAlphas=F.vertexAlphas,Z.vertexTangents=F.vertexTangents,Z.toneMapping=F.toneMapping}function Lf(A,F,Z,X,Y){F.isScene!==!0&&(F=vi),Yt.resetTextureUnits();let mt=F.fog,Et=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?F.environment:null,gt=J===null?C.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:re.workingColorSpace,Mt=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,Dt=P.get(X.envMap||Et,Mt),Vt=X.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,se=!!Z.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),It=!!Z.morphAttributes.position,ie=!!Z.morphAttributes.normal,ke=!!Z.morphAttributes.color,Me=Oi;X.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Me=C.toneMapping);let _e=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Ze=_e!==void 0?_e.length:0,Rt=zt.get(X),si=M.state.lights;if(Ae===!0&&(Je===!0||A!==W)){let we=A===W&&X.id===G;it.setState(X,A,we)}let he=!1,Kn=!1;X.version===Rt.__version?Rt.needsLights&&Rt.lightsStateVersion!==si.state.version||Y.isBatchedMesh&&Rt.batching===!1||!Y.isBatchedMesh&&Rt.batching===!0||Y.isBatchedMesh&&Rt.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Rt.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Rt.instancing===!1||!Y.isInstancedMesh&&Rt.instancing===!0||Y.isSkinnedMesh&&Rt.skinning===!1||!Y.isSkinnedMesh&&Rt.skinning===!0||Y.isInstancedMesh&&Rt.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Rt.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Rt.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Rt.instancingMorph===!1&&Y.morphTexture!==null||Rt.envMap!==Dt||X.fog===!0&&Rt.fog!==mt||Rt.numClippingPlanes!==void 0&&(Rt.numClippingPlanes!==it.numPlanes||Rt.numIntersection!==it.numIntersection)||Rt.vertexAlphas!==Vt||Rt.vertexTangents!==se||Rt.morphTargets!==It||Rt.morphNormals!==ie||Rt.morphColors!==ke||Rt.morphTargetsCount!==Ze||Rt.numLightProbeGrids!==zh(M.state.lightProbeGridArray)?he=!0:(Rt.outputColorSpace!==gt||Rt.toneMapping!==Me)&&(Kn=!0):(he=!0,Rt.__version=X.version);let je=Rt.currentProgram;(he===!0||Kn===!0)&&(je=Kn===!0?If(X,F,Y,gt,Me):ur(X,F,Y),N&&X.isNodeMaterial&&N.onUpdateProgram(X,je,Rt));let da=!1,In=!1,Qn=!1,oe=je.getUniforms(),Xe=Rt.uniforms;if(ft.useProgram(je.program)&&(da=!0,In=!0,Qn=!0),X.id!==G&&(G=X.id,In=!0),da||W!==A){ft.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),oe.setValue(B,"projectionMatrix",A.projectionMatrix),oe.setValue(B,"viewMatrix",A.matrixWorldInverse);let ze=oe.map.cameraPosition;ze!==void 0&&ze.setValue(B,di.setFromMatrixPosition(A.matrixWorld)),Re.logarithmicDepthBuffer&&oe.setValue(B,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&oe.setValue(B,"isOrthographic",A.isOrthographicCamera===!0),W!==A&&(W=A,In=!0,Qn=!0)}if(Rt.needsLights&&(si.state.sunShadowMap.length>0&&oe.setValue(B,"sunShadowMap",si.state.sunShadowMap,Yt),si.state.directionalShadowMap.length>0&&oe.setValue(B,"directionalShadowMap",si.state.directionalShadowMap,Yt),si.state.spotShadowMap.length>0&&oe.setValue(B,"spotShadowMap",si.state.spotShadowMap,Yt),si.state.pointShadowMap.length>0&&oe.setValue(B,"pointShadowMap",si.state.pointShadowMap,Yt)),Y.isSkinnedMesh){oe.setOptional(B,Y,"bindMatrix"),oe.setOptional(B,Y,"bindMatrixInverse");let we=Y.skeleton;we&&(we.boneTexture===null&&we.computeBoneTexture(),oe.setValue(B,"boneTexture",we.boneTexture,Yt))}Y.isBatchedMesh&&(oe.setOptional(B,Y,"batchingTexture"),oe.setValue(B,"batchingTexture",Y._matricesTexture,Yt),oe.setOptional(B,Y,"batchingIdTexture"),oe.setValue(B,"batchingIdTexture",Y._indirectTexture,Yt),oe.setOptional(B,Y,"batchingColorTexture"),Y._colorsTexture!==null&&oe.setValue(B,"batchingColorTexture",Y._colorsTexture,Yt));let zi=Z.morphAttributes;if((zi.position!==void 0||zi.normal!==void 0||zi.color!==void 0)&&L.update(Y,Z,je),(In||Rt.receiveShadow!==Y.receiveShadow)&&(Rt.receiveShadow=Y.receiveShadow,oe.setValue(B,"receiveShadow",Y.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&F.environment!==null&&(Xe.envMapIntensity.value=F.environmentIntensity),Xe.dfgLUT!==void 0&&(Xe.dfgLUT.value=cx()),In){if(oe.setValue(B,"toneMappingExposure",C.toneMappingExposure),Rt.needsLights&&kf(Xe,Qn),mt&&X.fog===!0&&ht.refreshFogUniforms(Xe,mt),ht.refreshMaterialUniforms(Xe,X,ut,Nt,M.state.transmissionRenderTarget[A.id]),Rt.needsLights&&Rt.numLightProbeGrids>0){let we=b,ze=0;for(let Ki of M.state.lightProbeGridArray)Ki.texture!==null&&(we.textures[ze]=Ki.texture,we.min[ze]=Ki.boundingBox.min,we.max[ze]=Ki.boundingBox.max,we.resolution[ze]=Ki.resolution,we.intensity[ze]=Ki.intensity,ze++);for(let Ki in we)we[Ki].length=ze;Xe.probesSH.value=we.textures,Xe.probesMin.value=we.min,Xe.probesMax.value=we.max,Xe.probesResolution.value=we.resolution,Xe.probesIntensity.value=we.intensity}rr.upload(B,Gh(Rt),Xe,Yt)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(rr.upload(B,Gh(Rt),Xe,Yt),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&oe.setValue(B,"center",Y.center),oe.setValue(B,"modelViewMatrix",Y.modelViewMatrix),oe.setValue(B,"normalMatrix",Y.normalMatrix),oe.setValue(B,"modelMatrix",Y.matrixWorld),X.uniformsGroups!==void 0){let we=X.uniformsGroups;for(let ze=0,Ki=we.length;ze<Ki;ze++){let Wh=we[ze];_t.update(Wh,je),_t.bind(Wh,je)}}return je}function kf(A,F){A.ambientLightColor.needsUpdate=F,A.sunLights.needsUpdate=F,A.sunLightShadows.needsUpdate=F,A.directionalLights.needsUpdate=F,A.directionalLightShadows.needsUpdate=F,A.pointLights.needsUpdate=F,A.pointLightShadows.needsUpdate=F,A.spotLights.needsUpdate=F,A.spotLightShadows.needsUpdate=F,A.rectAreaLights.needsUpdate=F,A.hemisphereLights.needsUpdate=F}function Df(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(A,F,Z){let X=zt.get(A);X.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),zt.get(A.texture).__webglTexture=F,zt.get(A.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:Z,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,F){let Z=zt.get(A);Z.__webglFramebuffer=F,Z.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(A,F=0,Z=0){J=A,z=F,O=Z;let X=null,Y=!1,mt=!1;if(A){let gt=zt.get(A);if(gt.__useDefaultFramebuffer!==void 0){ft.bindFramebuffer(B.FRAMEBUFFER,gt.__webglFramebuffer),K.copy(A.viewport),st.copy(A.scissor),Tt=A.scissorTest,ft.viewport(K),ft.scissor(st),ft.setScissorTest(Tt),G=-1;return}else if(gt.__webglFramebuffer===void 0)Yt.setupRenderTarget(A);else if(gt.__hasExternalTextures)Yt.rebindTextures(A,zt.get(A.texture).__webglTexture,zt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Vt=A.depthTexture;if(gt.__boundDepthTexture!==Vt){if(Vt!==null&&zt.has(Vt)&&(A.width!==Vt.image.width||A.height!==Vt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Yt.setupDepthRenderbuffer(A)}}let Mt=A.texture;(Mt.isData3DTexture||Mt.isDataArrayTexture||Mt.isCompressedArrayTexture)&&(mt=!0);let Dt=zt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Dt[F])?X=Dt[F][Z]:X=Dt[F],Y=!0):A.samples>0&&Yt.useMultisampledRTT(A)===!1?X=zt.get(A).__webglMultisampledFramebuffer:Array.isArray(Dt)?X=Dt[Z]:X=Dt,K.copy(A.viewport),st.copy(A.scissor),Tt=A.scissorTest}else K.copy(Ft).multiplyScalar(ut).round(),st.copy(le).multiplyScalar(ut).round(),Tt=xe;if(Z!==0&&(X=I),ft.bindFramebuffer(B.FRAMEBUFFER,X)&&ft.drawBuffers(A,X),ft.viewport(K),ft.scissor(st),ft.setScissorTest(Tt),Y){let gt=zt.get(A.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+F,gt.__webglTexture,Z)}else if(mt){let gt=F;for(let Mt=0;Mt<A.textures.length;Mt++){let Dt=zt.get(A.textures[Mt]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Mt,Dt.__webglTexture,Z,gt)}}else if(A!==null&&Z!==0){let gt=zt.get(A.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,gt.__webglTexture,Z)}G=-1};function Hh(A){let F=zt.get(A);return(F.__readFormat!==A.format||F.__readType!==A.type)&&(F.__readFormat=A.format,F.__readType=A.type,F.__formatReadable=Re.textureFormatReadable(A.format),F.__typeReadable=Re.textureTypeReadable(A.type)),F}this.readRenderTargetPixels=function(A,F,Z,X,Y,mt,Et,gt=0){if(!(A&&A.isWebGLRenderTarget)){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=zt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Et!==void 0&&(Mt=Mt[Et]),Array.isArray(Mt)&&(Mt=Mt[0]),Mt){let Dt=ft.getBoundFramebuffer(B.READ_FRAMEBUFFER);ft.bindFramebuffer(B.READ_FRAMEBUFFER,Mt);try{let Vt=A.textures[gt],se=Vt.format,It=Vt.type;A.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+gt);let ie=Hh(Vt);if(ie.__formatReadable===!1){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ie.__typeReadable===!1){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=A.width-X&&Z>=0&&Z<=A.height-Y&&B.readPixels(F,Z,X,Y,ct.convert(se),ct.convert(It),mt)}finally{ft.bindFramebuffer(B.READ_FRAMEBUFFER,Dt)}}},this.readRenderTargetPixelsAsync=async function(A,F,Z,X,Y,mt,Et,gt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=zt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Et!==void 0&&(Mt=Mt[Et]),Array.isArray(Mt)&&(Mt=Mt[0]),Mt)if(F>=0&&F<=A.width-X&&Z>=0&&Z<=A.height-Y){let Dt=ft.getBoundFramebuffer(B.READ_FRAMEBUFFER);ft.bindFramebuffer(B.READ_FRAMEBUFFER,Mt);let Vt=A.textures[gt],se=Vt.format,It=Vt.type;A.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+gt);let ie=Hh(Vt);if(ie.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ie.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ke=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,ke),B.bufferData(B.PIXEL_PACK_BUFFER,mt.byteLength,B.STREAM_READ),B.readPixels(F,Z,X,Y,ct.convert(se),ct.convert(It),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),ft.bindFramebuffer(B.READ_FRAMEBUFFER,Dt);let Me=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await pd(B,Me,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,ke),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,mt),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(ke),B.deleteSync(Me),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,F=null,Z=0){let X=Math.pow(2,-Z),Y=Math.floor(A.image.width*X),mt=Math.floor(A.image.height*X),Et=F!==null?F.x:0,gt=F!==null?F.y:0;Yt.setTexture2D(A,0),ft.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,Z,0,0,Et,gt,Y,mt),ft.unbindTexture()},this.copyTextureToTexture=function(A,F,Z=null,X=null,Y=0,mt=0){let Et,gt,Mt,Dt,Vt,se,It,ie,ke,Me=A.isCompressedTexture?A.mipmaps[mt]:A.image;if(Z!==null)Et=Z.max.x-Z.min.x,gt=Z.max.y-Z.min.y,Mt=Z.isBox3?Z.max.z-Z.min.z:1,Dt=Z.min.x,Vt=Z.min.y,se=Z.isBox3?Z.min.z:0;else{let oe=Math.pow(2,-Y);Et=Math.floor(A.width*oe),gt=Math.floor(A.height*oe),A.isDataArrayTexture?Mt=Me.depth:A.isData3DTexture?Mt=Math.floor(Me.depth*oe):Mt=1,Dt=0,Vt=0,se=0}X!==null?(It=X.x,ie=X.y,ke=X.z):(It=0,ie=0,ke=0);let _e=ct.convert(F.format),Ze=ct.convert(F.type),Rt;F.isData3DTexture?(Yt.setTexture3D(F,0),Rt=B.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Yt.setTexture2DArray(F,0),Rt=B.TEXTURE_2D_ARRAY):(Yt.setTexture2D(F,0),Rt=B.TEXTURE_2D),ft.activeTexture(B.TEXTURE0),ft.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,F.flipY),ft.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),ft.pixelStorei(B.UNPACK_ALIGNMENT,F.unpackAlignment);let si=ft.getParameter(B.UNPACK_ROW_LENGTH),he=ft.getParameter(B.UNPACK_IMAGE_HEIGHT),Kn=ft.getParameter(B.UNPACK_SKIP_PIXELS),je=ft.getParameter(B.UNPACK_SKIP_ROWS),da=ft.getParameter(B.UNPACK_SKIP_IMAGES);ft.pixelStorei(B.UNPACK_ROW_LENGTH,Me.width),ft.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Me.height),ft.pixelStorei(B.UNPACK_SKIP_PIXELS,Dt),ft.pixelStorei(B.UNPACK_SKIP_ROWS,Vt),ft.pixelStorei(B.UNPACK_SKIP_IMAGES,se);let In=A.isDataArrayTexture||A.isData3DTexture,Qn=F.isDataArrayTexture||F.isData3DTexture;if(A.isDepthTexture){let oe=zt.get(A),Xe=zt.get(F),zi=zt.get(oe.__renderTarget),we=zt.get(Xe.__renderTarget);ft.bindFramebuffer(B.READ_FRAMEBUFFER,zi.__webglFramebuffer),ft.bindFramebuffer(B.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let ze=0;ze<Mt;ze++)In&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,zt.get(A).__webglTexture,Y,se+ze),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,zt.get(F).__webglTexture,mt,ke+ze)),B.blitFramebuffer(Dt,Vt,Dt+Et,Vt+gt,It,ie,It+Et,ie+gt,B.DEPTH_BUFFER_BIT,B.NEAREST);ft.bindFramebuffer(B.READ_FRAMEBUFFER,null),ft.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(Y!==0||A.isRenderTargetTexture||zt.has(A)){let oe=zt.get(A),Xe=zt.get(F);ft.bindFramebuffer(B.READ_FRAMEBUFFER,U),ft.bindFramebuffer(B.DRAW_FRAMEBUFFER,R);for(let zi=0;zi<Mt;zi++)In?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,oe.__webglTexture,Y,se+zi):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,oe.__webglTexture,Y),Qn?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Xe.__webglTexture,mt,ke+zi):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Xe.__webglTexture,mt),Y!==0?B.blitFramebuffer(Dt,Vt,Dt+Et,Vt+gt,It,ie,It+Et,ie+gt,B.COLOR_BUFFER_BIT,B.NEAREST):Qn?B.copyTexSubImage3D(Rt,mt,It,ie,ke+zi,Dt,Vt,Et,gt):B.copyTexSubImage2D(Rt,mt,It,ie,Dt,Vt,Et,gt);ft.bindFramebuffer(B.READ_FRAMEBUFFER,null),ft.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Qn?A.isDataTexture||A.isData3DTexture?B.texSubImage3D(Rt,mt,It,ie,ke,Et,gt,Mt,_e,Ze,Me.data):F.isCompressedArrayTexture?B.compressedTexSubImage3D(Rt,mt,It,ie,ke,Me.width,Me.height,Mt,_e,Me.data):B.texSubImage3D(Rt,mt,It,ie,ke,Et,gt,Mt,_e,Ze,Me):A.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,mt,It,ie,Et,gt,_e,Ze,Me.data):A.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,mt,It,ie,Me.width,Me.height,_e,Me.data):B.texSubImage2D(B.TEXTURE_2D,mt,It,ie,Et,gt,_e,Ze,Me);ft.pixelStorei(B.UNPACK_ROW_LENGTH,si),ft.pixelStorei(B.UNPACK_IMAGE_HEIGHT,he),ft.pixelStorei(B.UNPACK_SKIP_PIXELS,Kn),ft.pixelStorei(B.UNPACK_SKIP_ROWS,je),ft.pixelStorei(B.UNPACK_SKIP_IMAGES,da),mt===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&B.generateMipmap(Rt),ft.unbindTexture()},this.initRenderTarget=function(A){zt.get(A).__webglFramebuffer===void 0&&Yt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Yt.setTextureCube(A,0):A.isData3DTexture?Yt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Yt.setTexture2DArray(A,0):Yt.setTexture2D(A,0),ft.unbindTexture()},this.resetState=function(){z=0,O=0,J=null,ft.reset(),xt.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=re._getDrawingBufferColorSpace(t),e.unpackColorSpace=re._getUnpackColorSpace()}};var Al=new yt;function $t(r){return Al.set(r),[Al.r,Al.g,Al.b]}function qe(r,t){return[r[0]*t,r[1]*t,r[2]*t]}function tf(r,t,e){return[r[0]+(t[0]-r[0])*e,r[1]+(t[1]-r[1])*e,r[2]+(t[2]-r[2])*e]}var ni=class{constructor(){this.p=[],this.n=[],this.c=[],this.u=[]}get empty(){return this.p.length===0}tri(t,e,i,n,s,a,o,l){this.p.push(t[0],t[1],t[2],e[0],e[1],e[2],i[0],i[1],i[2]);for(let c=0;c<3;c++)this.n.push(n[0],n[1],n[2]),this.c.push(s[0],s[1],s[2]);this.u.push(a[0],a[1],o[0],o[1],l[0],l[1])}quad(t,e,i,n,s,a,o){let l=e[0]-t[0],c=e[1]-t[1],h=e[2]-t[2],d=i[0]-t[0],u=i[1]-t[1],f=i[2]-t[2],p=c*f-h*u,x=h*d-l*f,m=l*u-c*d,g=o||hx;p*s[0]+x*s[1]+m*s[2]>=0?(this.tri(t,e,i,s,a,g[0],g[1],g[2]),this.tri(t,i,n,s,a,g[0],g[2],g[3])):(this.tri(t,i,e,s,a,g[0],g[2],g[1]),this.tri(t,n,i,s,a,g[0],g[3],g[2]))}box(t,e,i,n,s,a,o,l=null,c=!0){let h=d=>l&&l[d]||o;this.quad([t,a,e],[i,a,e],[i,a,n],[t,a,n],$n,h("top")),this.quad([t,s,e],[i,s,e],[i,a,e],[t,a,e],Yn,h("n")),this.quad([t,s,n],[i,s,n],[i,a,n],[t,a,n],yi,h("s")),this.quad([t,s,e],[t,s,n],[t,a,n],[t,a,e],lr,h("w")),this.quad([i,s,e],[i,s,n],[i,a,n],[i,a,e],fs,h("e")),c||this.quad([t,s,e],[i,s,e],[i,s,n],[t,s,n],ux,h("top"))}cylinder(t,e,i,n,s,a,o=a,l=10){for(let c=0;c<l;c++){let h=c/l*Math.PI*2,d=(c+1)/l*Math.PI*2,u=(h+d)/2,f=[t+Math.cos(h)*i,e+Math.sin(h)*i],p=[t+Math.cos(d)*i,e+Math.sin(d)*i];this.quad([f[0],n,f[1]],[p[0],n,p[1]],[p[0],s,p[1]],[f[0],s,f[1]],[Math.cos(u),0,Math.sin(u)],a),this.tri([t,s,e],[p[0],s,p[1]],[f[0],s,f[1]],$n,o,pn,pn,pn)}}wheel(t,e,i,n,s,a,o,l=8){for(let c=0;c<l;c++){let h=c/l*Math.PI*2,d=(c+1)/l*Math.PI*2,u=(h+d)/2,f=[t+Math.cos(h)*s,e+Math.sin(h)*s],p=[t+Math.cos(d)*s,e+Math.sin(d)*s];this.quad([f[0],f[1],i],[p[0],p[1],i],[p[0],p[1],n],[f[0],f[1],n],[Math.cos(u),Math.sin(u),0],a);let x=n>i?n:i;this.tri([t,e,x],[f[0],f[1],x],[p[0],p[1],x],[0,0,Math.sign(x)||1],o,pn,pn,pn)}}build(){let t=new Oe;return t.setAttribute("position",new ye(this.p,3)),t.setAttribute("normal",new ye(this.n,3)),t.setAttribute("color",new ye(this.c,3)),t.setAttribute("uv",new ye(this.u,2)),t.computeBoundingSphere(),t.computeBoundingBox(),t}},pn=[0,0],hx=[pn,pn,pn,pn],$n=[0,1,0],ux=[0,-1,0],Yn=[0,0,-1],yi=[0,0,1],lr=[-1,0,0],fs=[1,0,0];function Ri(r,t){let e=document.createElement("canvas");return e.width=Math.ceil(r),e.height=Math.ceil(t),e}var gn=16;function mn(r,{repeat:t=!1,srgb:e=!0,mip:i=!0}={}){let n=new os(r);return e&&(n.colorSpace=Ge),t&&(n.wrapS=n.wrapT=Ws),n.minFilter=i?Yi:$e,n.generateMipmaps=i,n}function El(r,t){let i=gn,n=32*i,s=Ri(n,n),a=Ri(n,n),o=s.getContext("2d"),l=a.getContext("2d"),c=Gi(t);o.fillStyle="#ffffff",o.fillRect(0,0,n,n),l.fillStyle="#000000",l.fillRect(0,0,n,n);let h=[H(v.amber,v.mist,.35),v.amber,H(v.amber,v.coral,.2),H(v.amber,v.mist,.6)],d=[H(v.teal,v.mist,.45),H(v.mist,v.teal,.2),v.mist];for(let u=0;u<i;u++){let f=r==="office"?c()<.45?.85:.12:.34,p=r==="office"&&c()<.55?d:h;for(let x=0;x<i;x++){let m=x*32,g=u*32;o.fillStyle="rgba(15,18,32,0.22)",o.fillRect(m,g+32-3,32,3);let _,S,b,w;r==="office"?(_=m+2,S=g+5,b=28,w=21,o.fillStyle="rgba(15,18,32,0.35)",o.fillRect(m+32-2,g,2,32)):r==="shed"?(_=m+4,S=g+8,b=24,w=8):(_=m+8,S=g+6,b=16,w=19);let M=c()<f;if(o.fillStyle=M?H(v.amber,v.mist,.5):H(v.ink,v.slate,.55),o.fillRect(_,S,b,w),r!=="office"&&(o.fillStyle="rgba(232,236,246,0.35)",o.fillRect(_-1,S+w,b+2,2)),M){let y=p[Math.floor(c()*p.length)],E=l.createLinearGradient(0,S,0,S+w);E.addColorStop(0,y),E.addColorStop(1,H(y,v.ink,.35)),l.fillStyle=E,l.globalAlpha=.55+c()*.45,l.fillRect(_,S,b,w),l.globalAlpha=1,c()<.3&&(l.fillStyle="rgba(0,0,0,0.6)",l.fillRect(_,S,b,w*(.25+c()*.4)))}else c()<.15&&(l.fillStyle=tt(v.teal,.25),l.fillRect(_+b*.3,S+w*.4,b*.35,w*.4))}}return{map:mn(s,{repeat:!0}),emissive:mn(a,{repeat:!0})}}function ps(r,t=.32){let i=Ri(128,128),n=i.getContext("2d"),s=n.createRadialGradient(128/2,128/2,0,128/2,128/2,128/2);return s.addColorStop(0,tt(r,1)),s.addColorStop(t,tt(r,.35)),s.addColorStop(1,tt(r,0)),n.fillStyle=s,n.fillRect(0,0,128,128),mn(i)}function ef(){let e=Ri(256,128),i=e.getContext("2d"),n=i.createLinearGradient(0,0,256,0);n.addColorStop(0,tt(v.mist,.55)),n.addColorStop(.35,tt(v.mist,.22)),n.addColorStop(1,tt(v.mist,0)),i.fillStyle=n,i.beginPath(),i.moveTo(0,128/2-12),i.lineTo(256,0),i.lineTo(256,128),i.lineTo(0,128/2+12),i.closePath(),i.fill(),i.globalCompositeOperation="destination-in";let s=i.createLinearGradient(0,0,0,128);return s.addColorStop(0,"rgba(0,0,0,0)"),s.addColorStop(.3,"rgba(0,0,0,1)"),s.addColorStop(.7,"rgba(0,0,0,1)"),s.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=s,i.fillRect(0,0,256,128),mn(e)}function nf(){let t=Ri(64,64),e=t.getContext("2d");return e.filter="blur(6px)",e.fillStyle="rgba(15,18,32,0.9)",e.fillRect(12,12,40,40),e.filter="none",mn(t)}function sf(){let t=Ri(256,256),e=t.getContext("2d");return e.fillStyle=H(v.ink,v.slate,.6),e.beginPath(),e.arc(256/2,256/2,256*.46,0,Math.PI*2),e.fill(),e.strokeStyle=v.amber,e.lineWidth=8,e.setLineDash([18,12]),e.beginPath(),e.arc(256/2,256/2,256*.42,0,Math.PI*2),e.stroke(),e.setLineDash([]),e.strokeStyle=v.mist,e.lineWidth=14,e.lineCap="square",e.beginPath(),e.moveTo(256*.36,256*.32),e.lineTo(256*.36,256*.68),e.moveTo(256*.64,256*.32),e.lineTo(256*.64,256*.68),e.moveTo(256*.36,256*.5),e.lineTo(256*.64,256*.5),e.stroke(),mn(t)}function rf(r,t=v.amber,e=v.ink){let s=Ri(512,112),a=()=>{let l=s.getContext("2d");l.clearRect(0,0,512,112),l.fillStyle=e,l.fillRect(0,0,512,112),l.strokeStyle=t,l.lineWidth=6,l.strokeRect(9,9,494,94),l.fillStyle=t,l.font='900 62px "QR Display", "Arial Narrow", sans-serif',l.textAlign="center",l.textBaseline="middle",l.fillText(r,512/2,112/2+3)};a();let o=mn(s);return typeof document!="undefined"&&document.fonts&&document.fonts.ready&&document.fonts.ready.then(()=>{a(),o.needsUpdate=!0}),o}function af(r){let e=Ri(256,256),i=e.getContext("2d"),n=256*.44;return i.fillStyle=tt(r,.16),i.beginPath(),i.arc(256/2,256/2,n,0,Math.PI*2),i.fill(),i.strokeStyle=r,i.lineWidth=10,i.setLineDash([26,18]),i.beginPath(),i.arc(256/2,256/2,n,0,Math.PI*2),i.stroke(),mn(e)}function of(){let t=Ri(128,128),e=t.getContext("2d");return e.strokeStyle="#ffffff",e.lineWidth=7,e.beginPath(),e.arc(128/2,128/2,128*.44,0,Math.PI*2),e.stroke(),mn(t)}function lf(r,t,e){let n=Ri(128,128),s=n.getContext("2d"),a=96;s.translate(128/2,128/2),s.save(),s.translate(5,6),r.tagPath(s,a),s.fillStyle=tt(v.ink,.45),s.fill(),s.restore(),r.tagPath(s,a),s.fillStyle=t,s.fill(),s.lineWidth=5,s.strokeStyle=v.ink,s.stroke(),s.save(),s.clip(),s.fillStyle=tt(v.mist,.22),s.fillRect(-a/2,-a/2,a,a*.22),s.restore();let o=a/48;return s.fillStyle=v.ink,s.beginPath(),s.arc((10.5-24)*o,(10.5-24)*o,2.6*o+1.2,0,Math.PI*2),s.fill(),r.drawPinIcon(s,e,3,3,1.8),mn(n,{mip:!1})}function cf(){return{zenith:H(v.ink,v.slate,.15),horizon:H(v.slate,v.coral,.12),glow:H(v.slate,v.amber,.22)}}var hf=4,uf=4,dx={tower:{atlas:"office",bay:10,floor:12},hall:{atlas:"res",bay:14,floor:18},row:{atlas:"res",bay:12,floor:14},building:{atlas:"res",bay:12,floor:14},house:{atlas:"res",bay:16,floor:15},warehouse:{atlas:"shed",bay:24,floor:30},garage:{atlas:"shed",bay:20,floor:30},booth:{atlas:"res",bay:12,floor:13}};function df(r,t,e){let i=new pi,n=e.maxAniso||1,s=[],a=C=>(s.push(C),C),o=e.groundScale||1.2,l=be/hf,c=fi/uf,h=[];for(let C=0;C<uf;C++)for(let k=0;k<hf;k++){let N=k*l,I=C*c,U=Math.round(l*o),R=Math.round(c*o),z=Ri(U,R),O=z.getContext("2d");O.fillStyle=Qt.grass,O.fillRect(0,0,U,R),O.setTransform(o,0,0,o,-N*o,-I*o);let J={x0:N-4,y0:I-4,x1:N+l+4,y1:I+c+4};r.drawGround(O,J,{camera:{x:0,y:0,zoom:1}}),xx(O,r,t,J),vx(O,r,t,J);let G=new os(z);G.colorSpace=Ge,G.anisotropy=n,G.minFilter=Yi;let W=a(new me({map:G}));a(G),h.push(W);let K=a(new Fi(l,c)),st=new Xt(K,W);st.rotation.x=-Math.PI/2,st.position.set(N+l/2,0,I+c/2),st.matrixAutoUpdate=!1,st.updateMatrix(),i.add(st)}{let C=a(new me({color:new yt(H(v.ink,v.teal,.2))})),k=a(new Fi(14e3,14e3)),N=new Xt(k,C);N.rotation.x=-Math.PI/2,N.position.set(be/2,-1.5,fi/2-4e3),i.add(N)}let d={office:El("office",11),res:El("res",23),shed:El("shed",37)},u={office:new ni,res:new ni,shed:new ni},f=new ni,p=new ni,x=[],m=a(sf()),g=null;for(let C of t.buildings){let k=dx[C.kind],N=(C.detail+7)*31,I=N%gn/gn,U=Math.floor(N/gn)%gn/gn;C.parts.forEach((R,z)=>{let O=$t(R.roof),J=$t(C.kind==="container"?R.roof:fx(R.roof)),G=R.x,W=R.y,K=R.x+R.w,st=R.y+R.h,Tt=R.z0,$=R.z1,lt=C.kind==="house"&&z===0;lt||f.quad([G,$,W],[K,$,W],[K,$,st],[G,$,st],$n,R.parapet?qe(O,.86):O);let wt=k&&R.windows&&$-Tt>16,Nt=[[[G,W],[K,W],Yn,R.w],[[K,st],[G,st],yi,R.w],[[G,st],[G,W],lr,R.h],[[K,W],[K,st],fs,R.h]];for(let[ut,Pt,ce,Ft]of Nt){let le=[ut[0],Tt,ut[1]],xe=[Pt[0],Tt,Pt[1]],ee=[Pt[0],$,Pt[1]],De=[ut[0],$,ut[1]];if(wt){let Ae=Math.max(1,Math.round(Ft/k.bay)),Je=I+(ce===yi||ce===fs?.5:0),ve=Je+Ae/gn,di=U+Tt/k.floor/gn,Ne=U+$/k.floor/gn;u[k.atlas].quad(le,xe,ee,De,ce,J,[[Je,di],[ve,di],[ve,Ne],[Je,Ne]])}else f.quad(le,xe,ee,De,ce,C.kind==="container"?px(J,ce):J)}if(R.parapet&&R.w>14&&R.h>14){let ce=$t(R.rim||R.roof);f.box(G,W,K,W+2.2,$,$+3.2,ce),f.box(G,st-2.2,K,st,$,$+3.2,ce),f.box(G,W+2.2,G+2.2,st-2.2,$,$+3.2,ce),f.box(K-2.2,W+2.2,K,st-2.2,$,$+3.2,ce)}if(C.kind==="container"){let ut=qe(J,.7);for(let Pt=G+4;Pt<K-2;Pt+=5)f.quad([Pt,Tt,W-.3],[Pt+1.4,Tt,W-.3],[Pt+1.4,$,W-.3],[Pt,$,W-.3],Yn,ut),f.quad([Pt,Tt,st+.3],[Pt+1.4,Tt,st+.3],[Pt+1.4,$,st+.3],[Pt,$,st+.3],yi,ut)}lt&&mx(f,C,R,O,J)});for(let R of C.props||[])if(R.type==="tank"){let z=$t(H(v.ink,v.slate,.6)),O=$t(H(v.slate,v.mist,.32));f.box(R.x-R.r*.7,R.y-1,R.x-R.r*.7+2,R.y+1,R.z0,R.z0+6,z),f.box(R.x+R.r*.7-2,R.y-1,R.x+R.r*.7,R.y+1,R.z0,R.z0+6,z),f.cylinder(R.x,R.y,R.r,R.z0+6,R.z1+6,O,qe(O,1.1),10),f.cylinder(R.x,R.y,R.r*.55,R.z1+6,R.z1+9,qe(O,.8),qe(O,.9),8)}else if(R.type==="board"){let z=$t(H(v.ink,v.slate,.4)),O=R.w>R.h;f.box(R.x,R.y,R.x+R.w,R.y+R.h,R.z0-8,R.z1,z);let J=$t(H(R.face,v.mist,.15)),G=qe(J,.55),{x:W,y:K,w:st,h:Tt,z0:$,z1:lt}=R;O?(p.quad([W+1,$+1,K-.2],[W+st-1,$+1,K-.2],[W+st-1,lt-1,K-.2],[W+1,lt-1,K-.2],Yn,G),p.quad([W+1,$+1,K+Tt+.2],[W+st-1,$+1,K+Tt+.2],[W+st-1,lt-1,K+Tt+.2],[W+1,lt-1,K+Tt+.2],yi,J)):(p.quad([W-.2,$+1,K+1],[W-.2,$+1,K+Tt-1],[W-.2,lt-1,K+Tt-1],[W-.2,lt-1,K+1],lr,J),p.quad([W+st+.2,$+1,K+1],[W+st+.2,$+1,K+Tt-1],[W+st+.2,lt-1,K+Tt-1],[W+st+.2,lt-1,K+1],fs,G))}else{let z=$t(R.roof||H(v.slate,v.mist,.4));if(f.box(R.x,R.y,R.x+R.w,R.y+R.h,R.z0,R.z1,z,{top:qe(z,1.12)}),R.type==="ac"){let O=$t(H(v.ink,v.slate,.4));f.cylinder(R.x+R.w*.5,R.y+R.h*.5,Math.min(R.w,R.h)*.32,R.z1,R.z1+.4,O,O,8)}else if(R.type==="box"){let O=$t(H(v.ink,v.slate,.5));f.quad([R.x+R.w*.35,R.z0,R.y+R.h+.2],[R.x+R.w*.65,R.z0,R.y+R.h+.2],[R.x+R.w*.65,R.z0+9,R.y+R.h+.2],[R.x+R.w*.35,R.z0+9,R.y+R.h+.2],yi,O)}}for(let R of C.roofMarks||[]){let z=R.z+.25;R.kind==="sky"?p.quad([R.x,z,R.y],[R.x+R.w,z,R.y],[R.x+R.w,z,R.y+R.h],[R.x,z,R.y+R.h],$n,$t(H(v.teal,v.ink,.55))):R.kind==="patch"?f.quad([R.x,z,R.y],[R.x+R.w,z,R.y],[R.x+R.w,z,R.y+R.h],[R.x,z,R.y+R.h],$n,$t(H(v.ink,v.slate,.45))):f.box(R.x,R.y,R.x+R.w,R.y+R.h,R.z,R.z+1.6,$t(H(v.slate,v.mist,.3)))}if(C.chimney){let R=C.parts[0],z=R.x+R.w*.72,O=R.y+R.h*.3;f.box(z-3,O-3,z+3,O+3,R.z1,R.z1+Math.min(R.w,R.h)*.3+8,$t(H(v.coral,v.ink,.55)))}if(C.helipad){let R=C.parts[C.parts.length-1],z=Math.min(R.w,R.h)*.7;x.push({x:R.x+R.w/2,z:R.y+R.h/2,y:R.z1+.35,s:z,tex:m})}C.awning&&gx(f,p,C),C.kind==="garage"&&(g=yx(f,p,C))}let _={};for(let C of Object.keys(u)){if(u[C].empty)continue;let k=a(new mi({vertexColors:!0,map:d[C].map,emissiveMap:d[C].emissive,emissive:new yt(16777215),emissiveIntensity:1.15}));_[C]=k;let N=new Xt(a(u[C].build()),k);N.matrixAutoUpdate=!1,i.add(N)}let S=a(new mi({vertexColors:!0}));i.add(Rl(new Xt(a(f.build()),S)));let b=a(new me({vertexColors:!0}));p.empty||i.add(Rl(new Xt(a(p.build()),b)));for(let C of x){let k=a(new me({map:C.tex,transparent:!0})),N=new Xt(a(new Fi(C.s,C.s)),k);N.rotation.x=-Math.PI/2,N.position.set(C.x,C.y,C.z),i.add(Rl(N))}g&&i.add(g);{let C=a(new Hr(1,1)),k=a(new mi({flatShading:!0})),N=t.trees,I=new Bn(C,k,N.length*2),U=new Ve,R=new yt(Qt.tree),z=new yt(Qt.treeLight),O=new yt,J=0;for(let K of N){let st=K.r*.9+8;U.position.set(K.x,st,K.y),U.rotation.set(0,K.shade*6,0),U.scale.set(K.r,K.r*.82,K.r),U.updateMatrix(),I.setMatrixAt(J,U.matrix),O.copy(R).lerp(z,.1+K.shade*.3),I.setColorAt(J++,O),U.position.set(K.x-K.r*.22,st+K.r*.45,K.y-K.r*.22),U.scale.set(K.r*.6,K.r*.5,K.r*.6),U.updateMatrix(),I.setMatrixAt(J,U.matrix),O.copy(z).lerp(new yt(v.teal),.08+K.shade*.1),I.setColorAt(J++,O)}I.instanceMatrix.needsUpdate=!0,I.computeBoundingSphere(),i.add(I);let G=a(new Vr(1.6,2.2,1,6));G.translate(0,.5,0);let W=new Bn(G,a(new mi({color:new yt(H(v.ink,v.amber,.18))})),N.length);N.forEach((K,st)=>{U.position.set(K.x,0,K.y),U.rotation.set(0,0,0),U.scale.set(1,K.r*.9+2,1),U.updateMatrix(),W.setMatrixAt(st,U.matrix)}),W.instanceMatrix.needsUpdate=!0,W.computeBoundingSphere(),i.add(W)}let w=30;{let C=t.lamps,k=a(new Ti(1.6,w,1.6));k.translate(0,w/2,0);let N=new Bn(k,a(new mi({color:new yt(H(v.ink,v.slate,.7))})),C.length),I=a(new Ti(7,2.2,4));I.translate(0,w+.5,0);let U=new Bn(I,a(new me({color:new yt(H(v.amber,v.mist,.5))})),C.length),R=new Ve,z=[];C.forEach((G,W)=>{R.position.set(G.x,0,G.y),R.updateMatrix(),N.setMatrixAt(W,R.matrix),U.setMatrixAt(W,R.matrix),z.push(G.x,w-1,G.y)}),N.computeBoundingSphere(),U.computeBoundingSphere(),i.add(N,U);let O=a(new Oe);O.setAttribute("position",new ye(z,3));let J=a(new Qs({map:a(ps(v.amber,.18)),size:34,transparent:!0,depthWrite:!1,blending:$i,color:new yt(H(v.amber,v.mist,.3))}));i.add(new Or(O,J))}let M=[];{let C=a(new mi({vertexColors:!0}));for(let k of t.cranes){let I=new ni,U=$t(v.amber),R=$t(H(v.amber,v.ink,.35)),z=k.x-k.w/2,O=k.x+k.w/2,J=k.y-k.span/2,G=k.y+k.span/2;for(let[Tt,$]of[[z,J],[z,G],[O,J],[O,G]])I.box(Tt-4,$-4,Tt+4,$+4,0,150,R);I.box(z-6,J-5,O+6,J+5,150,160,U),I.box(z-6,G-5,O+6,G+5,150,160,U);for(let Tt of[z,O])I.box(Tt-2,J,Tt+2,G,150*.45,150*.45+5,R);i.add(Rl(new Xt(a(I.build()),C)));let W=new ni;W.box(-9,J-2,9,G+2,160,168,$t(H(v.amber,v.mist,.15))),W.box(-1,k.y-1,1,k.y+1,60,160,$t(v.ink)),W.box(-14,k.y-30,14,k.y+30,52,60,$t(H(v.ink,v.slate,.6)));let K=new Xt(a(W.build()),C);i.add(K);let st=new Xt(a(new Ti(3,3,3)),a(new me({color:new yt(v.coral)})));st.position.set(O+4,162,J),i.add(st),M.push({cr:k,x0:z,x1:O,trolley:K,beacon:st})}}let y=_x(t,a);i.add(y.mesh);let E=cf(),D=new Xt(a(new Wr(9e3,24,12)),a(new hi({side:Ye,depthWrite:!1,fog:!1,uniforms:{uZenith:{value:new yt(E.zenith)},uHorizon:{value:new yt(E.horizon)},uGlow:{value:new yt(E.glow)}},vertexShader:"varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`uniform vec3 uZenith; uniform vec3 uHorizon; uniform vec3 uGlow; varying vec3 vDir;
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
        }`})));return D.renderOrder=-10,D.frustumCulled=!1,{root:i,sky:D,water:y,wallMats:_,update(C){y.uniforms.uTime.value=C;for(let k of M){let N=(Math.sin(C*.25+k.cr.phase)+1)/2;k.trolley.position.x=k.x0+(k.x1-k.x0)*N,k.beacon.visible=Math.floor(C*1.2)%2===0}},dispose(){for(let C of s)C&&C.dispose&&C.dispose()}}}function Rl(r){return r.matrixAutoUpdate=!1,r.updateMatrix(),r}function fx(r){return H(r,v.mist,.08)}function px(r,t){return t===Yn||t===yi?r:qe(r,.82)}function mx(r,t,e,i,n){let s=e.x-2,a=e.y-2,o=e.x+e.w+2,l=e.y+e.h+2,c=e.z1,h=e.w>=e.h,d=Math.min(e.w,e.h)*.36+4,u=i,f=qe(i,.8);if(h){let p=(a+l)/2,x=cr([0,d,-(p-a)]),m=cr([0,d,l-p]);r.quad([s,c,a],[o,c,a],[o,c+d,p],[s,c+d,p],x,u),r.quad([s,c,l],[o,c,l],[o,c+d,p],[s,c+d,p],m,f),r.tri([s+2,c,a+2],[s+2,c,l-2],[s+2,c+d-1,p],lr,n,[0,0],[0,0],[0,0]),r.tri([o-2,c,a+2],[o-2,c+d-1,p],[o-2,c,l-2],fs,n,[0,0],[0,0],[0,0]),r.box(s,p-.8,o,p+.8,c+d-.5,c+d+.8,qe(i,.65))}else{let p=(s+o)/2,x=cr([-(p-s),d,0]),m=cr([o-p,d,0]);r.quad([s,c,a],[s,c,l],[p,c+d,l],[p,c+d,a],x,u),r.quad([o,c,a],[o,c,l],[p,c+d,l],[p,c+d,a],m,f),r.tri([s+2,c,a+2],[p,c+d-1,a+2],[o-2,c,a+2],Yn,n,[0,0],[0,0],[0,0]),r.tri([s+2,c,l-2],[o-2,c,l-2],[p,c+d-1,l-2],yi,n,[0,0],[0,0],[0,0]),r.box(p-.8,a,p+.8,l,c+d-.5,c+d+.8,qe(i,.65))}}function cr(r){let t=Math.hypot(r[0],r[1],r[2])||1;return[r[0]/t,r[1]/t,r[2]/t]}function gx(r,t,e){let i=e.awning,n=e.kind!=="house",s=1,a=n?9:10,o=n?11:12,l=i.depth,c=$t(i.color),h=$t(i.stripe),d=$t(H(v.amber,v.mist,.35)),u=$t(H(v.amber,v.ink,.25)),f=(g,_,S)=>{let b=Math.max(1,Math.round((_-g)/4));for(let w=0;w<b;w++)S(g+(_-g)*w/b,g+(_-g)*(w+1)/b,w)},{t0:p,len:x,side:m}=i;if(m==="s"||m==="n"){let g=m==="s"?e.y+e.h:e.y,_=m==="s"?1:-1,S=m==="s"?yi:Yn,b=e.x+p,w=e.x+p+x;t.quad([b,s,g+_*.3],[w,s,g+_*.3],[w,a,g+_*.3],[b,a,g+_*.3],S,n?d:u),f(b-1,w+1,(M,y,E)=>r.quad([M,o,g],[y,o,g],[y,o-3,g+_*l],[M,o-3,g+_*l],cr([0,l,_*3]),E%2?h:c))}else{let g=m==="e"?e.x+e.w:e.x,_=m==="e"?1:-1,S=m==="e"?fs:lr,b=e.y+p,w=e.y+p+x;t.quad([g+_*.3,s,b],[g+_*.3,s,w],[g+_*.3,a,w],[g+_*.3,a,b],S,n?d:u),f(b-1,w+1,(M,y,E)=>r.quad([g,o,M],[g,o,y],[g+_*l,o-3,y],[g+_*l,o-3,M],cr([_*3,l,0]),E%2?h:c))}}function yx(r,t,e){let i=e.y+e.h,n=e.x+e.w*.3,s=e.x+e.w*.7,a=$t(H(v.slate,v.mist,.25));for(let p=1;p<24;p+=3)r.quad([n,p,i+.3],[s,p,i+.3],[s,p+2.2,i+.3],[n,p+2.2,i+.3],yi,a);t.quad([n-2,24,i+.4],[s+2,24,i+.4],[s+2,27,i+.4],[n-2,27,i+.4],yi,$t(v.amber)),t.quad([n,.2,i+.2],[s,.2,i+.2],[s,1,i+.2],[n,1,i+.2],yi,$t(H(v.amber,v.mist,.4)));let o=rf("JUNO'S GARAGE"),l=Math.min(e.w*.62,150),c=l*(112/512),h=new Xt(new Fi(l,c),new me({map:o,side:ui}));h.position.set(e.x+e.w/2,e.height+c/2+6,i-8),h.rotation.x=-.18;let d=new ni,u=$t(H(v.ink,v.slate,.6));d.box(-l*.35-1.5,-1.5,-l*.35+1.5,1.5,-c/2-6,-c/2,u),d.box(l*.35-1.5,-1.5,l*.35+1.5,1.5,-c/2-6,-c/2,u);let f=new Xt(d.build(),new mi({vertexColors:!0}));return h.add(f),h}function xx(r,t,e,i){t.drawBuildingShadows(r,i),r.fillStyle=Qt.shadow,r.beginPath();for(let n of e.trees)n.x<i.x0-40||n.x>i.x1+40||n.y<i.y0-40||n.y>i.y1+40||(r.moveTo(n.x+10+n.r,n.y+10),r.arc(n.x+10,n.y+10,n.r,0,Math.PI*2));r.fill(),r.strokeStyle=tt(v.ink,.35),r.lineWidth=2,r.beginPath();for(let n of e.lamps)n.x<i.x0-40||n.x>i.x1+40||n.y<i.y0-40||n.y>i.y1+40||(r.moveTo(n.x,n.y),r.lineTo(n.x+16,n.y+16));r.stroke()}function vx(r,t,e,i){let n=t.lampSprite;r.globalCompositeOperation="lighter";for(let s of e.lamps)s.x<i.x0-n.r||s.x>i.x1+n.r||s.y<i.y0-n.r||s.y>i.y1+n.r||(r.drawImage(n.canvas,s.x-n.r,s.y-n.r),r.drawImage(n.canvas,s.x-n.r*.6,s.y-n.r*.6,n.r*1.2,n.r*1.2));r.globalCompositeOperation="source-over"}function _x(r,t){let e=new ni,i=[],n=fi+6e3,s=r.piers.slice().sort((u,f)=>u.x-f.x),a=-6e3;for(let u of s)i.push([a,Pe,u.x,n]),i.push([u.x,u.y+u.h,u.x+u.w,n]),a=u.x+u.w;i.push([a,Pe,be+6e3,n]);let o=[1,1,1];for(let[u,f,p,x]of i)e.quad([u,.4,f],[p,.4,f],[p,.4,x],[u,.4,x],$n,o);let l=[];for(let u=2*jt+60;u<be-2*jt;u+=180)l.push(u);let c=yl.merge([vt.fog,{uTime:{value:0},uNear:{value:new yt(H(v.ink,v.teal,.26))},uFar:{value:new yt(H(v.ink,v.teal,.1))},uSwell:{value:new yt(H(v.teal,v.mist,.35))},uLamp:{value:new yt(H(v.amber,v.mist,.25))},uFoam:{value:new yt(v.mist)},uQuay:{value:Pe},uLampX0:{value:l[0]||140},uLampX1:{value:l[l.length-1]||be}}]),h=t(new hi({uniforms:c,fog:!0,vertexShader:`varying vec3 vW;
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
      }`})),d=new Xt(t(e.build()),h);return d.frustumCulled=!1,{mesh:d,uniforms:c}}var wh={coupe:11,sedan:12.5,hatch:13.5,van:18,police:13},Cl=class{constructor(t,e){this.painter=t,this.root=e,this.bodyMat=new mi({vertexColors:!0}),this.lightMat=new me({vertexColors:!0}),this.carGeo=new Map,this.lightGeo=new Map,this.pool=new Map,this.live=new Map,this.seen=new Set;let i=()=>{let n=new Fi(1,1);return n.rotateX(-Math.PI/2),n};this.plane=i(),this.beamGeo=i(),this.beamGeo.translate(.5,0,0),this.beamMat=new me({map:ef(),transparent:!0,depthWrite:!1,blending:$i}),this.beamMatDim=this.beamMat.clone(),this.beamMatDim.opacity=.55,this.shadowMat=new me({map:nf(),transparent:!0,depthWrite:!1,opacity:.75}),this.coralGlow=new me({map:ps(v.coral),transparent:!0,depthWrite:!1,blending:$i}),this.tealGlow=new me({map:ps(v.teal),transparent:!0,depthWrite:!1,blending:$i}),this.brakeGlow=new me({map:ps(v.coral,.2),transparent:!0,depthWrite:!1,blending:$i,opacity:.8}),this.sirenOn={coral:new me({color:new yt(H(v.coral,v.mist,.25))}),teal:new me({color:new yt(H(v.teal,v.mist,.25))})},this.sirenOff={coral:new me({color:new yt(H(v.coral,v.ink,.55))}),teal:new me({color:new yt(H(v.teal,v.ink,.55))})},this.sirenBox=new Ti(1,1,1),this.xrayMat=new me({color:new yt(v.amber),transparent:!0,opacity:.55,depthWrite:!1,depthFunc:Hs}),this.ringTex=of(),this.playerRing=new Xt(this.plane,new me({map:this.ringTex,transparent:!0,depthWrite:!1,color:new yt(v.amber)})),this.playerRing.visible=!1,e.add(this.playerRing),this.markers=new pi,e.add(this.markers),this.markerCache=new Map,this.buildRoute(),this.buildSkids()}carGeometry(t,e,i,n,s,a){let o=`${t}|${n}|${s?1:0}|${a?1:0}`;if(this.carGeo.has(o))return this.carGeo.get(o);let l=new ni,c=wh[t]||12,h=e/2,d=i/2,u=$t(n);s&&(u=tf(qe(u,.35),$t(v.ink),.3));let f=qe(u,.7),p=s?$t(v.ink):$t(H(v.ink,v.slate,.55)),x=$t(H(v.slate,v.teal,.22)),m=$t(H(v.ink,v.slate,.15)),g=$t(H(v.slate,v.mist,.45)),_=$t(H(v.ink,v.slate,.35)),S=c*.5;l.box(-h+1,-d+.6,h-1,d-.6,2.2,4,_),l.box(-h,-d,h,d,3.5,S,u,{s:f,e:u,n:u,w:f});let b=-h*.5,w=h*.28,M=d*.86;t==="van"&&(b=-h*.92,w=h*.52,M=d*.96),t==="hatch"&&(b=-h*.72,w=h*.26),t==="coupe"&&(b=-h*.38,w=h*.22,M=d*.8);let y=c,E=t==="van"?2:7,D=t==="van"||t==="hatch"?1.5:5,C=(R,z,O,J,G,W)=>l.quad(R,z,O,J,G,W);C([w+E,S,-M],[w+E,S,M],[w,y,M],[w,y,-M],ff([y-S,E,0]),x),C([b-D,S,-M],[b-D,S,M],[b,y,M],[b,y,-M],ff([-(y-S),D,0]),p),C([b-D,S,-M],[w+E,S,-M],[w,y,-M],[b,y,-M],[0,0,-1],p),C([b-D,S,M],[w+E,S,M],[w,y,M],[b,y,M],[0,0,1],p),l.box(b,-M,w,M,y-.3,y+.5,qe(u,1.08));let k=t==="van"?u:_;if(l.box((b+w)/2-.8,-M-.1,(b+w)/2+.8,M+.1,S,y,k),a&&!s){let R=$t(v.ink);l.box(w+E,-2.6,h-.4,-1,S,S+.25,R),l.box(w+E,1,h-.4,2.6,S,S+.25,R),l.box(b,-2.6,w,-1,y+.5,y+.75,R),l.box(b,1,w,2.6,y+.5,y+.75,R),l.box(-h-.5,-d+1,-h+3,d-1,S-1,S+1.2,f)}if(t==="police"&&!s){let R=$t(H(v.ink,v.slate,.3));l.box(-h*.45,-d-.05,h*.3,-d+.2,3.6,S-.5,R),l.box(-h*.45,d-.2,h*.3,d+.05,3.6,S-.5,R),l.box(b+2,-M+1,w-2,M-1,y+.5,y+1.4,R)}if(t==="van"&&!s){let R=$t(H(v.ink,v.slate,.5));for(let z of[b+4,(b+w)/2,w-4])l.box(z-.6,-M,z+.6,M,y+.5,y+2,R)}let N=t==="van"?4.2:3.6,I=h*.62;for(let R of[-I,I])l.wheel(R,N,-d-.8,-d+2.4,N,m,g),l.wheel(R,N,d+.8,d-2.4,N,m,g);let U=l.build();return this.carGeo.set(o,U),U}lightGeometry(t,e,i){let n=`${t}|${e}|${i}`;if(this.lightGeo.has(n))return this.lightGeo.get(n);let s=new ni,a=e/2,o=i/2,l=wh[t]||12,c=l*.3,h=l*.46,d=$t(H(v.mist,v.amber,.12)),u=$t(H(v.coral,v.ink,.35));s.box(a-.2,-o+1.2,a+.5,-o+5,c,h,d),s.box(a-.2,o-5,a+.5,o-1.2,c,h,d),s.box(-a-.5,-o+1,-a+.2,-o+5.5,c,h,u),s.box(-a-.5,o-5.5,-a+.2,o-1,c,h,u);let f=s.build();return this.lightGeo.set(n,f),f}makeCar(t,e){let i=new pi,n=new Xt(this.plane,this.shadowMat);n.scale.set(t.len+10,1,t.wid+10),n.position.set(3,.3,3),n.renderOrder=1,i.add(n);let s=new Xt(this.carGeometry(t.type,t.len,t.wid,t.color,!1,e),this.bodyMat);i.add(s);let a=new Xt(this.lightGeometry(t.type,t.len,t.wid),this.lightMat);i.add(a);let o=new Xt(this.beamGeo,e?this.beamMat:this.beamMatDim);o.scale.set(e?190:150,1,e?120:96),o.position.set(t.len/2,.5,0),o.renderOrder=2,i.add(o);let l=new Xt(this.plane,this.brakeGlow);l.scale.set(18,1,t.wid+10),l.position.set(-t.len/2-5,.6,0),l.renderOrder=2,i.add(l);let c={body:s,lights:a,beam:o,brake:l,shadow:n,sirens:null,key:"",xray:null};if(e){let h=new Xt(s.geometry,this.xrayMat);h.renderOrder=40,i.add(h),c.xray=h}if(t.type==="police"){let h=wh.police,d=new Xt(this.sirenBox,this.sirenOn.coral),u=new Xt(this.sirenBox,this.sirenOn.teal);d.scale.set(3.4,2,t.wid*.36),u.scale.set(3.4,2,t.wid*.36),d.position.set(-2,h+2.2,-t.wid*.2),u.position.set(-2,h+2.2,t.wid*.2);let f=new Xt(this.plane,this.coralGlow);f.scale.set(150,1,150),f.position.y=.7,f.renderOrder=2,i.add(d,u,f),c.sirens={a:d,b:u,pool:f}}return i.userData=c,this.root.add(i),i}syncCar(t,e,i){let n=t===i.player.car||t===i.player.ownCar,s=this.live.get(t),a=`${t.type}|${t.color}|${n?1:0}`;if(!s){let x=this.pool.get(a);s=x&&x.length?x.pop():this.makeCar(t,n),s.visible=!0,s.userData.poolKey=a,this.live.set(t,s)}let o=s.userData,l=t.wrecked?"w":"ok";o.key!==l&&(o.key=l,o.body.geometry=this.carGeometry(t.type,t.len,t.wid,t.color,t.wrecked,n),o.lights.visible=!t.wrecked,o.xray&&(o.xray.geometry=o.body.geometry)),o.xray&&(o.xray.visible=t===i.player.car);let c=ne(t.px,t.x,e),h=ne(t.py,t.y,e),d=t.angle-t.pangle;d>Math.PI&&(d-=kt),d<-Math.PI&&(d+=kt);let u=t.pangle+d*e;s.position.set(c,0,h),s.rotation.y=-u;let f=t.wrecked?0:Math.max(-.08,Math.min(.08,(t.slip||0)*7e-4*Math.sign(t.steer||0)));o.body.rotation.x=f,o.body.rotation.z=t.braking&&t.speed>60?-.025:t.throttle>.5&&t.speed<200?.02:0;let p=!t.wrecked&&(t.driver!==null||t===i.player.car);if(o.beam.visible=p,o.brake.visible=p&&!!t.braking&&t.speed>8,o.sirens){let x=t.siren&&!t.wrecked,m=Math.floor(t.sirenPhase*6)%2===0;o.sirens.a.material=x&&m?this.sirenOn.coral:this.sirenOff.coral,o.sirens.b.material=x&&!m?this.sirenOn.teal:this.sirenOff.teal,o.sirens.pool.visible=x,o.sirens.pool.material=m?this.coralGlow:this.tealGlow}this.seen.add(t)}pedGeometry(t,e){let i=`ped|${t}|${e}`;if(this.carGeo.has(i))return this.carGeo.get(i);let n=new ni,s=$t(t),a=$t(H(v.ink,v.slate,.45)),o=$t(e),l=$t(H(v.ink,v.slate,.2));n.box(-1.6,-3.4,1.6,-.6,0,8,a),n.box(-1.6,.6,1.6,3.4,0,8,a),n.box(-2.4,-4.4,2.4,4.4,8,14.5,s,{top:qe(s,1.1)}),n.box(-1.2,-5.4,1.2,-4.2,8.5,14,qe(s,.85)),n.box(-1.2,4.2,1.2,5.4,8.5,14,qe(s,.85)),n.box(-2,-2,2,2,14.5,18.4,o),n.box(-2.2,-2.2,1,2.2,17.4,19,l);let c=n.build();return this.carGeo.set(i,c),c}syncPed(t,e,i){let n=this.live.get(t),s=i?v.amber:t.color,a=`ped|${s}|${t.skin}`;if(!n){let h=this.pool.get(a);if(h&&h.length)n=h.pop();else{n=new pi;let d=new Xt(this.plane,this.shadowMat);d.scale.set(14,1,14),d.position.set(3,.3,3);let u=new Xt(this.pedGeometry(s,t.skin),this.bodyMat);if(n.add(d,u),i){let f=new Xt(u.geometry,this.xrayMat);f.renderOrder=40,u.add(f)}n.userData={body:u,shadow:d},this.root.add(n)}n.visible=!0,n.userData.poolKey=a,this.live.set(t,n)}let o=ne(t.px,t.x,e),l=ne(t.py,t.y,e);n.position.set(o,0,l),n.rotation.y=-t.angle;let c=n.userData.body;if(t.state==="down")c.rotation.set(Math.PI/2,0,0),c.position.set(0,2,0);else{let h=Math.min(1,(t.speed||0)/40),d=Math.sin(t.walkPhase||0);c.rotation.set(d*.12*h,0,-.08*h),c.position.set(0,Math.abs(d)*1.2*h,0)}this.seen.add(t)}sync(t,e,i){this.seen.clear();let n=t.camera.view;for(let a of t.traffic.cars)a.x<n.x0-120||a.x>n.x1+120||a.y<n.y0-120||a.y>n.y1+120||this.syncCar(a,e,t);for(let a of t.traffic.peds)a.x<n.x0-40||a.x>n.x1+40||a.y<n.y0-40||a.y>n.y1+40||this.syncPed(a,e,!1);let s=t.player;if(!s.car&&s.ped){this.syncPed(s.ped,e,!0);let a=this.playerRing;a.visible=!0;let o=30+Math.sin(i*5)*3;a.scale.set(o,1,o),a.position.set(ne(s.ped.px,s.ped.x,e),.8,ne(s.ped.py,s.ped.y,e))}else this.playerRing.visible=!1;for(let[a,o]of this.live){if(this.seen.has(a))continue;o.visible=!1,this.live.delete(a);let l=o.userData.poolKey;this.pool.has(l)||this.pool.set(l,[]),this.pool.get(l).push(o)}this.syncMarkers(t,i),this.syncRoute(t,i),this.syncSkids(t)}markerParts(t,e){let i=`${t}|${e}`;if(this.markerCache.has(i))return this.markerCache.get(i);let n=new pi,s=new Xt(this.plane,new me({map:af(t),transparent:!0,depthWrite:!1}));s.position.y=.9;let a=new Xt(this.plane,new me({map:this.ringTex,transparent:!0,depthWrite:!1,color:new yt(t)}));a.position.y=1;let o=new Xt(this.plane,new me({map:ps(t,.25),transparent:!0,depthWrite:!1,blending:$i}));o.position.y=1.1;let l=new Xt(new Ti(1.4,1,1.4),new mi({color:new yt(H(v.mist,v.slate,.4))})),c=new Nr(new js({map:lf(this.painter,t,e||"parcel"),depthTest:!1,transparent:!0}));c.renderOrder=20,n.add(s,a,o,l,c);let h={g:n,ring:s,pulse:a,beacon:o,stake:l,pin:c,hasIcon:!!e};return this.markers.add(n),this.markerCache.set(i,h),h}syncMarkers(t,e){for(let i of this.markerCache.values())i.g.visible=!1;for(let i of t.markers||[]){let n=this.markerParts(i.color||v.teal,i.icon);n.g.visible=!0,n.g.position.set(i.x,0,i.y);let s=i.r*2.15;n.ring.scale.set(s,1,s),n.ring.rotation.y=e*.35;let a=e*1.2%1,o=i.r*2*(.4+a*.6);n.pulse.scale.set(o,1,o),n.pulse.material.opacity=.6*(1-a),n.beacon.scale.set(i.r*3.2,1,i.r*3.2);let c=58+Math.sin(e*2.6)*3;n.stake.visible=n.hasIcon,n.pin.visible=n.hasIcon,n.stake.scale.set(1,c-14,1),n.stake.position.y=(c-14)/2,n.pin.position.y=c,n.pin.scale.set(44,44,1),n.pin.material.rotation=Math.sin(e*1.8)*.06}}buildRoute(){let t=new Oe;this.routeCap=512,this.routePos=new Float32Array(this.routeCap*12),this.routeUv=new Float32Array(this.routeCap*8);let e=[];for(let i=0;i<this.routeCap;i++){let n=i*4;e.push(n,n+2,n+1,n+1,n+2,n+3)}t.setIndex(e),t.setAttribute("position",new ei(this.routePos,3).setUsage(oa)),t.setAttribute("uv",new ei(this.routeUv,2).setUsage(oa)),t.setDrawRange(0,0),this.routeMat=new hi({side:ui,transparent:!0,depthWrite:!1,uniforms:{uTime:{value:0},uColor:{value:new yt(v.teal)}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uTime; uniform vec3 uColor; varying vec2 vUv;
        void main(){
          float across = abs(vUv.y - 0.5) * 2.0;
          float band = (1.0 - smoothstep(0.7, 1.0, across)) * 0.24;
          float cell = fract((vUv.x + uTime * 40.0) / 18.0);
          float dot = (1.0 - smoothstep(0.12, 0.26, abs(cell - 0.5) * 2.0 * 0.5 + across * 0.55)) * 0.95;
          float a = max(band, dot);
          gl_FragColor = vec4(uColor * (1.0 + dot * 0.4), a);
          #include <colorspace_fragment>
        }`}),this.routeMesh=new Xt(t,this.routeMat),this.routeMesh.frustumCulled=!1,this.routeMesh.renderOrder=3,this.root.add(this.routeMesh),this.routeRef=null}syncRoute(t,e){this.routeMat.uniforms.uTime.value=e;let i=t.route;if(i===this.routeRef)return;this.routeRef=i;let n=this.routeMesh.geometry;if(!i||i.length<2){n.setDrawRange(0,0);return}let s=8,a=0,o=0,l=this.routePos,c=this.routeUv;for(let h=0;h<i.length-1&&o<this.routeCap;h++){let d=i[h],u=i[h+1],f=u.x-d.x,p=u.y-d.y,x=Math.hypot(f,p);if(x<.01)continue;let m=-p/x*s,g=f/x*s,_=f/x*s*.5,S=p/x*s*.5,b=d.x-(h?_:0),w=d.y-(h?S:0),M=u.x+_,y=u.y+S,E=o*12;l.set([b+m,.7,w+g,b-m,.7,w-g,M+m,.7,y+g,M-m,.7,y-g],E);let D=a-(h?s*.5:0),C=a+x+s*.5;c.set([-D,0,-D,1,-C,0,-C,1],o*8),a+=x,o++}n.attributes.position.needsUpdate=!0,n.attributes.uv.needsUpdate=!0,n.setDrawRange(0,o*6)}buildSkids(){this.skidCap=900;let t=new Oe;this.skidPos=new Float32Array(this.skidCap*12);let e=[];for(let i=0;i<this.skidCap;i++){let n=i*4;e.push(n,n+2,n+1,n+1,n+2,n+3)}t.setIndex(e),t.setAttribute("position",new ei(this.skidPos,3).setUsage(oa)),t.setDrawRange(0,0),this.skidMesh=new Xt(t,new me({color:new yt(v.ink),transparent:!0,opacity:.38,depthWrite:!1,side:ui})),this.skidMesh.frustumCulled=!1,this.skidMesh.renderOrder=1,this.root.add(this.skidMesh),this.skidSig=""}syncSkids(t){let e=t.fx.skids,i=e[e.length-1],n=`${e.length}|${i?i.x1:0}|${i?i.y1:0}`;if(n===this.skidSig)return;this.skidSig=n;let s=this.skidPos,a=Math.min(e.length,this.skidCap);for(let l=0;l<a;l++){let c=e[l],h=c.x1-c.x0,d=c.y1-c.y0,u=Math.hypot(h,d)||1,f=-d/u*1.6,p=h/u*1.6;s.set([c.x0+f,.35,c.y0+p,c.x0-f,.35,c.y0-p,c.x1+f,.35,c.y1+p,c.x1-f,.35,c.y1-p],l*12)}let o=this.skidMesh.geometry;o.attributes.position.needsUpdate=!0,o.setDrawRange(0,a*6)}get liveCount(){return this.live.size}};function ff(r){let t=Math.hypot(r[0],r[1],r[2])||1;return[r[0]/t,r[1]/t,r[2]/t]}var Th=38,bx=64*Math.PI/180,Mx=27*Math.PI/180,Pl=class{constructor(t,e,i={}){if(this.kind="3d",this.canvas=t,this.world=e,this.w=1,this.h=1,this.dpr=1,this.time=0,this.lowPower=!!i.lowPower,this.gl=new Sl({canvas:t,antialias:!this.lowPower,alpha:!1,powerPreference:"high-performance",stencil:!1}),!this.gl.capabilities.isWebGL2)throw new Error("WebGL2 unavailable");this.gl.outputColorSpace=Ge,this.gl.toneMapping=Oi,this.gl.setClearColor(new yt(H(v.ink,v.slate,.2)),1),this.painter=new Ms(document.createElement("canvas"),e),this.scene=new Ir;let n=new yt(H(v.ink,v.slate,.3));this.scene.fog=new Pr(n,900,2400),this.camera=new li(Th,1,5,12e3);let s=new Xr(new yt(H(v.slate,v.teal,.25)),new yt(H(v.ink,v.amber,.2)),1.5),a=new Zr(new yt(H(v.slate,v.mist,.2)),.45),o=new Jr(new yt(H(v.mist,v.teal,.12)),2.1);o.position.set(-.62,1,-.5),this.scene.add(s,a,o),this.city=df(this.painter,e,{maxAniso:Math.min(8,this.gl.capabilities.getMaxAnisotropy()),groundScale:this.lowPower?.9:1.25}),this.scene.add(this.city.root,this.city.sky),this.actors=new Cl(this.painter,this.scene),this.overlay=document.createElement("canvas"),this.overlay.className="qr-view qr-overlay",this.overlay.style.pointerEvents="none",t.insertAdjacentElement("afterend",this.overlay),this.octx=this.overlay.getContext("2d"),this.blend=0,this.perf={acc:0,n:0,scale:1,cool:0},this.tmp=new V,this.fwd=new V,this.ray=new jr,this.groundPlane=new Si(new V(0,1,0),0),this.lost=!1,t.addEventListener("webglcontextlost",l=>{l.preventDefault(),this.lost=!0}),t.addEventListener("webglcontextrestored",()=>{this.lost=!1}),this.gl.compile(this.scene,this.camera)}get minimap(){return this.painter.minimap}resize(t,e,i){this.w=t,this.h=e,this.dpr=i,this.applySize(),this.overlay.width=Math.round(t*i),this.overlay.height=Math.round(e*i),this.painter.w=t,this.painter.h=e,this.painter.dpr=i,this.camera.aspect=t/e,this.camera.updateProjectionMatrix()}applySize(){let t=Math.max(.5,this.dpr*this.perf.scale);this.gl.setPixelRatio(t),this.gl.setSize(this.w,this.h,!1)}placeCamera(t,e){let i=t.camera,n=t.state!=="menu"&&t.state!=="boot";this.blend+=((n?1:0)-this.blend)*_i(n?2.6:1.4,e),Math.abs(this.blend-(n?1:0))<.002&&(this.blend=n?1:0);let s=this.blend,a=s*s*(3-2*s),o=Math.tan(Th/2*Math.PI/180),l=this.h/(2*o*Math.max(.3,i.zoom))*1.02,h=ne(620,l,a),d=ne(Mx,bx,a),u=ne(Math.sin(this.time*.05)*.9+.35,0,a),f=1/Math.max(.3,i.zoom),p=i.x+(i.shakeX||0)*f,x=i.y+(i.shakeY||0)*f+ne(-60,0,a),m=Math.cos(d)*h;this.camera.position.set(p+Math.sin(u)*m,Math.sin(d)*h,x+Math.cos(u)*m),this.camera.lookAt(p,ne(30,0,a),x),this.camera.updateMatrixWorld(),this.D=h;let g=this.scene.fog;g.near=ne(700,h*.95,a),g.far=ne(2600,h*2.3,a),this.city.sky.position.copy(this.camera.position),this.updateView(i,p,x)}updateView(t,e,i){let n=this.blend>.5?1500:1100,s=e,a=e,o=i,l=i,c=new Bt;for(let[d,u]of[[-1,-1],[1,-1],[1,1],[-1,1],[0,1],[0,-1]]){c.set(d,u),this.ray.setFromCamera(c,this.camera);let f=this.ray.ray.intersectPlane(this.groundPlane,this.tmp),p,x;if(f&&f.distanceTo(this.camera.position)<6e3)p=f.x,x=f.z;else{let m=this.ray.ray.direction;p=this.camera.position.x+m.x*n*2,x=this.camera.position.z+m.z*n*2}s=Math.min(s,p),a=Math.max(a,p),o=Math.min(o,x),l=Math.max(l,x)}let h=t.view;h.x0=Math.max(s,e-n),h.x1=Math.min(a,e+n),h.y0=Math.max(o,i-n),h.y1=Math.min(l,i+n)}project(t,e,i=0){let n=this.tmp.set(t,i,e),s=this.fwd.copy(n).sub(this.camera.position).dot(this.camera.getWorldDirection(new V));n.project(this.camera);let a=Math.tan(Th/2*Math.PI/180),o=this.h/(2*a*Math.max(1,Math.abs(s)));return[(n.x+1)*.5*this.w,(1-n.y)*.5*this.h,o,s>0]}draw(t,e){let i=St(t.time-this.time,0,.1)||.016666666666666666;if(this.time=t.time,this.painter.time=t.time,this.lost)return;let n=performance.now();this.placeCamera(t,i),this.city.update(this.time),this.actors.sync(t,e,this.time),this.gl.render(this.scene,this.camera),this.drawOverlay(t),this.adapt(performance.now()-n,i)}adapt(t,e){let i=this.perf;if(i.acc+=e,i.n++,i.cool-=e,i.acc<1.5||i.cool>0)return;let n=i.acc/i.n;i.acc=0,i.n=0;let s=i.scale;n>1/40?s=Math.max(.55,s-.15):n<1/57&&s<1&&(s=Math.min(1,s+.1)),s!==i.scale&&(i.scale=s,i.cool=2,this.applySize())}drawOverlay(t){let e=this.octx,i=this.dpr;e.setTransform(1,0,0,1,0,0),e.clearRect(0,0,this.overlay.width,this.overlay.height),e.setTransform(i,0,0,i,0,0),this.drawParticles(e,t),this.drawFloaters(e,t),this.painter.drawVignette(e,t),this.painter.drawOffscreenArrow(e,t,(n,s)=>{let[a,o,,l]=this.project(n,s,0);return l?[a,o]:[this.w/2+(this.w/2-a)*100,this.h/2+(this.h/2-o)*100]})}drawParticles(t,e){for(let i of e.fx.parts){let[n,s,a,o]=this.project(i.x,i.y,i.kind==="smoke"?6:3);if(!o||n<-60||s<-60||n>this.w+60||s>this.h+60)continue;let l=i.t/i.life;if(t.globalAlpha=St(1-l,0,1)*(i.alpha||1),t.fillStyle=i.color,i.kind==="smoke")t.beginPath(),t.arc(n,s-l*14*a,i.size*(.6+l*1.6)*a,0,kt),t.fill();else if(i.kind==="spark")t.strokeStyle=i.color,t.lineWidth=Math.max(1,2*a),t.beginPath(),t.moveTo(n,s),t.lineTo(n-i.vx*.03*a,s-i.vy*.03*a*.85),t.stroke();else if(i.kind==="ring")t.strokeStyle=i.color,t.lineWidth=3*(1-l)*a+.5,t.beginPath(),t.ellipse(n,s,i.size*(.3+l)*a,i.size*(.3+l)*a*.86,0,0,kt),t.stroke();else{t.save(),t.translate(n,s-(1-l)*10*a),t.rotate(i.rot||0);let c=i.size*a;t.fillRect(-c/2,-c/4,c,c/2),t.restore()}}t.globalAlpha=1}drawFloaters(t,e){t.textAlign="center",t.textBaseline="middle";for(let i of e.fx.floaters){let n=i.t/i.life,[s,a,,o]=this.project(i.x,i.y,26+n*40);if(!o)continue;let l=n<.15?.6+n/.15*.4:1;t.globalAlpha=St((1-n)*2,0,1);let c=(i.size||18)*1.25*l;t.font=`800 ${c}px "QR Display", sans-serif`,t.lineWidth=c*.2,t.strokeStyle=v.ink,t.lineJoin="round",t.strokeText(i.text,s,a),t.fillStyle=i.color,t.fillText(i.text,s,a)}t.globalAlpha=1}drawMinimap(t,e,i){this.painter.drawMinimap(t,e,i)}stats(){let t=this.gl.info;return{kind:this.kind,calls:t.render.calls,triangles:t.render.triangles,actors:this.actors.liveCount,scale:this.perf.scale,blend:this.blend,cam:[this.camera.position.x,this.camera.position.y,this.camera.position.z]}}destroy(){this.city.dispose(),this.gl.dispose(),this.overlay.parentNode&&this.overlay.parentNode.removeChild(this.overlay)}};var pf={KeyW:"up",ArrowUp:"up",KeyS:"down",ArrowDown:"down",KeyA:"left",ArrowLeft:"left",KeyD:"right",ArrowRight:"right",Space:"handbrake",ShiftLeft:"handbrake",ShiftRight:"handbrake",KeyE:"enter",KeyF:"enter",KeyH:"horn",KeyQ:"horn",Escape:"pause",KeyP:"pause"},Il=class{constructor(t){this.root=t,this.keys=new Set,this.pressed=new Set,this.touch={active:!1,stickX:0,stickY:0,mag:0,gas:!1,brake:!1,drift:!1},this.lastDevice="keyboard",this.enabled=!0,this.listeners=[],this.pad={prev:{}},this.onAnyInput=null,this.on(window,"keydown",e=>{let i=pf[e.code];!i||e.defaultPrevented||((e.code.startsWith("Arrow")||e.code==="Space")&&e.preventDefault(),this.enabled&&(e.repeat||this.pressed.add(i),this.keys.add(i),this.lastDevice="keyboard",this.onAnyInput&&this.onAnyInput("keyboard")))}),this.on(window,"keyup",e=>{let i=pf[e.code];i&&this.keys.delete(i)}),this.on(window,"blur",()=>this.clear())}on(t,e,i,n){t.addEventListener(e,i,n),this.listeners.push(()=>t.removeEventListener(e,i,n))}clear(){this.keys.clear(),this.pressed.clear(),this.touch.gas=this.touch.brake=this.touch.drift=!1,this.touch.stickX=this.touch.stickY=this.touch.mag=0}press(t){this.enabled&&(this.pressed.add(t),this.lastDevice="touch")}consume(t){return this.pressed.has(t)?(this.pressed.delete(t),!0):!1}endFrame(){this.pressed.clear()}pollGamepad(){let t=navigator.getGamepads?navigator.getGamepads():[],e=null;for(let l of t)if(l&&l.connected){e=l;break}if(!e)return null;let i=l=>Math.abs(l)<.18?0:l,n=l=>!!(e.buttons[l]&&e.buttons[l].pressed),s=l=>e.buttons[l]?e.buttons[l].value:0,a={x:i(e.axes[0]||0),y:i(e.axes[1]||0),gas:Math.max(s(7),n(0)?1:0),brake:Math.max(s(6),n(2)?1:0),handbrake:n(1)||n(5)},o={enter:n(3),horn:n(4),pause:n(9)};for(let l in o)o[l]&&!this.pad.prev[l]&&this.pressed.add(l),this.pad.prev[l]=o[l];return(a.x||a.y||a.gas||a.brake||a.handbrake)&&(this.lastDevice="gamepad"),a}read(){let t=this.keys,e=this.pollGamepad(),i=(t.has("right")?1:0)-(t.has("left")?1:0),n=(t.has("down")?1:0)-(t.has("up")?1:0),s=(t.has("up")?1:0)-(t.has("down")?1:0),a=i,o=t.has("handbrake"),l=null;e&&(e.x&&(i=e.x,a=e.x),e.y&&(n=e.y),(e.gas||e.brake)&&(s=e.gas-e.brake),o=o||e.handbrake);let c=this.touch;c.active&&(c.mag>.12&&(i=c.stickX,n=c.stickY,l={angle:Math.atan2(c.stickY,c.stickX),mag:c.mag}),c.gas&&(s=1),c.brake&&(s=-1),o=o||c.drift);let h=Math.hypot(i,n);return h>1&&(i/=h,n/=h),{mx:i,my:n,throttle:St(s,-1,1),steer:St(a,-1,1),handbrake:o,absolute:l}}destroy(){for(let t of this.listeners)t();this.listeners.length=0}};var Sx=96,xi=60/Sx,gf=8,Ll=gf*4*xi,mf=[[57,60,64],[53,57,60],[48,52,55],[55,59,62]],Ah=[45,41,36,43],kl=r=>440*Math.pow(2,(r-69)/12),Dl=class{constructor(){this.ctx=null,this.ready=!1,this.musicOn=!0,this.sfxOn=!0,this.externalMute=!1,this.suspended=!1,this.intensity=0,this.engine=null,this.listener={x:0,y:0},this.lastPlay={}}unlock(){if(!this.ctx){let t=window.AudioContext||window.webkitAudioContext;if(!t)return;try{this.ctx=new t({latencyHint:"interactive"})}catch{return}this.build()}this.applySuspend()}build(){let t=this.ctx;this.out=t.createDynamicsCompressor(),this.out.threshold.value=-10,this.out.knee.value=8,this.out.ratio.value=4,this.out.attack.value=.003,this.out.release.value=.2,this.master=t.createGain(),this.master.gain.value=.9,this.master.connect(this.out),this.out.connect(t.destination),this.musicBus=t.createGain(),this.musicBus.gain.value=this.musicOn?.5:0,this.musicBus.connect(this.master),this.sfxBus=t.createGain(),this.sfxBus.gain.value=this.sfxOn?.85:0,this.sfxBus.connect(this.master);let e=t.sampleRate*2;this.noise=t.createBuffer(1,e,t.sampleRate);let i=this.noise.getChannelData(0);for(let n=0;n<e;n++)i[n]=Math.random()*2-1;this.buildLoops(),this.renderMusic(),this.ready=!0,this.applyMute(!0)}setMusic(t){this.musicOn=t,this.applyMute()}setSfx(t){this.sfxOn=t,this.applyMute()}setExternalMute(t){this.externalMute=!!t,this.applyMute()}applyMute(t){if(!this.ctx)return;let e=this.ctx.currentTime,i=this.externalMute,n=i||!this.musicOn?0:.5,s=i||!this.sfxOn?0:.85,a=t?.001:.015;for(let[o,l]of[[this.musicBus,n],[this.sfxBus,s]])o.gain.cancelScheduledValues(e),o.gain.setValueAtTime(o.gain.value,e),o.gain.linearRampToValueAtTime(l,e+a)}setSuspended(t){this.suspended=t,this.applySuspend()}applySuspend(){this.ctx&&(this.suspended?this.ctx.state==="running"&&this.ctx.suspend().catch(()=>{}):this.ctx.state!=="running"&&this.ctx.resume().catch(()=>{}))}buildLoops(){let t=this.ctx,e=t.createGain();e.gain.value=0;let i=t.createBiquadFilter();i.type="lowpass",i.frequency.value=600,i.Q.value=2;let n=t.createOscillator();n.type="sawtooth";let s=t.createOscillator();s.type="square";let a=t.createGain();a.gain.value=.35;let o=t.createGain();o.gain.value=.18,n.connect(a).connect(i),s.connect(o).connect(i),i.connect(e).connect(this.sfxBus),n.frequency.value=40,s.frequency.value=20,n.start(),s.start(),this.engine={gain:e,lp:i,o1:n,o2:s,rpm:0};let l=t.createBufferSource();l.buffer=this.noise,l.loop=!0;let c=t.createBiquadFilter();c.type="bandpass",c.frequency.value=1700,c.Q.value=6;let h=t.createGain();h.gain.value=0,l.connect(c).connect(h).connect(this.sfxBus),l.start(),this.screech={gain:h,bp:c};let d=t.createOscillator();d.type="triangle",d.frequency.value=700;let u=t.createBiquadFilter();u.type="lowpass",u.frequency.value=2400;let f=t.createGain();f.gain.value=0,d.connect(u).connect(f).connect(this.sfxBus),d.start(),this.siren={gain:f,osc:d,phase:0}}update(t,e){if(!this.ready)return;let i=this.ctx.currentTime,n=this.engine,s=e.inCar?St(e.throttle,0,1)*.4+e.speedFrac*.75:0;n.rpm+=(s-n.rpm)*Math.min(1,t*6);let a=[.25,.5,.75,1.01],o=0;for(;o<a.length-1&&e.speedFrac>a[o];)o++;let l=o===0?0:a[o-1],c=(e.speedFrac-l)/(a[o]-l),h=.25+.75*St(c*.7+e.throttle*.15,0,1),d=32+h*70+o*6;n.o1.frequency.setTargetAtTime(d,i,.05),n.o2.frequency.setTargetAtTime(d*.5,i,.05),n.lp.frequency.setTargetAtTime(320+h*900+e.throttle*300,i,.05),n.gain.gain.setTargetAtTime(e.inCar?.06+h*.07:0,i,.08),this.screech.gain.gain.setTargetAtTime(e.inCar?St((e.slip-120)/300,0,1)*.09:0,i,.05),this.screech.bp.frequency.setTargetAtTime(1400+e.speedFrac*800,i,.1);let u=e.sirenDist,f=u<1100?St(1-u/1100,0,1)**1.5*.085:0;this.siren.phase+=t;let p=Math.sin(this.siren.phase*Math.PI*1.3)>0?960:720;this.siren.osc.frequency.setTargetAtTime(p,i,.03),this.siren.gain.gain.setTargetAtTime(f,i,.15),this.beatGain&&(this.beatGain.gain.setTargetAtTime(this.intensity>.2?.75+.25*this.intensity:0,i,.6),this.padGain.gain.setTargetAtTime(this.intensity>.8?.6:.85,i,.6))}silenceLoops(){if(!this.ready)return;let t=this.ctx.currentTime;this.engine.gain.gain.setTargetAtTime(0,t,.03),this.screech.gain.gain.setTargetAtTime(0,t,.03),this.siren.gain.gain.setTargetAtTime(0,t,.03)}renderMusic(){let e=window.OfflineAudioContext||window.webkitOfflineAudioContext;if(!e)return;let i=Math.ceil(Ll*2*44100),n=o=>{let l=new e(2,i,44100),c=l.createGain();c.gain.value=1,c.connect(l.destination);let h=l.createBuffer(1,44100,44100),d=h.getChannelData(0);for(let u=0;u<44100;u++)d[u]=Math.random()*2-1;for(let u=0;u<2;u++)o(l,c,u*Ll,h);return l.startRendering().then(u=>{let f=Math.floor(Ll*44100),p=Math.floor(Ll*44100),x=this.ctx.createBuffer(2,p,(this.ctx.sampleRate===44100,44100));for(let m=0;m<2;m++)x.copyToChannel(u.getChannelData(m).subarray(f,f+p),m);return x})},s=n((o,l,c)=>this.writePad(o,l,c)),a=n((o,l,c,h)=>this.writeBeat(o,l,c,h));Promise.all([s,a]).then(([o,l])=>{let c=this.ctx.currentTime+.05;this.padGain=this.ctx.createGain(),this.padGain.gain.value=.85,this.beatGain=this.ctx.createGain(),this.beatGain.gain.value=0,this.padGain.connect(this.musicBus),this.beatGain.connect(this.musicBus);for(let[h,d]of[[o,this.padGain],[l,this.beatGain]]){let u=this.ctx.createBufferSource();u.buffer=h,u.loop=!0,u.connect(d),u.start(c)}}).catch(()=>{})}writePad(t,e,i){let n=t.createGain();n.gain.value=.16;let s=t.createBiquadFilter();s.type="lowpass",s.frequency.value=1100,s.Q.value=.7,n.connect(s).connect(e);for(let a=0;a<4;a++){let o=i+a*8*xi,l=8*xi;for(let c of mf[a])for(let h of[-7,7]){let d=t.createOscillator();d.type="sawtooth",d.frequency.value=kl(c),d.detune.value=h;let u=t.createGain();u.gain.setValueAtTime(0,o),u.gain.linearRampToValueAtTime(.22,o+.6),u.gain.setValueAtTime(.22,o+l-.5),u.gain.linearRampToValueAtTime(0,o+l+.25),d.connect(u).connect(n),d.start(o),d.stop(o+l+.3)}for(let c=0;c<8;c++){let h=o+c*xi,d=c%4===3?Ah[a]+12:Ah[a],u=t.createOscillator();u.type="triangle",u.frequency.value=kl(d);let f=t.createGain();f.gain.setValueAtTime(0,h),f.gain.linearRampToValueAtTime(.32,h+.015),f.gain.exponentialRampToValueAtTime(.001,h+xi*.9),u.connect(f).connect(e),u.start(h),u.stop(h+xi)}for(let c=0;c<16;c++){let h=o+c*xi*.5,u=mf[a][c%3]+12+(c%6===5?12:0),f=t.createOscillator();f.type="square",f.frequency.value=kl(u);let p=t.createBiquadFilter();p.type="lowpass",p.frequency.value=1800;let x=t.createGain();x.gain.setValueAtTime(0,h),x.gain.linearRampToValueAtTime(.035,h+.01),x.gain.exponentialRampToValueAtTime(.001,h+xi*.45),f.connect(p).connect(x).connect(e),f.start(h),f.stop(h+xi*.5)}}}writeBeat(t,e,i,n){let s=gf*4;for(let a=0;a<s;a++){let o=i+a*xi;{let c=t.createOscillator();c.type="sine",c.frequency.setValueAtTime(140,o),c.frequency.exponentialRampToValueAtTime(42,o+.12);let h=t.createGain();h.gain.setValueAtTime(1e-4,o),h.gain.linearRampToValueAtTime(.55,o+.004),h.gain.exponentialRampToValueAtTime(.001,o+.32),c.connect(h).connect(e),c.start(o),c.stop(o+.35)}if(a%2===1){let c=t.createBufferSource();c.buffer=n;let h=t.createBiquadFilter();h.type="bandpass",h.frequency.value=1900,h.Q.value=.8;let d=t.createGain();d.gain.setValueAtTime(1e-4,o),d.gain.linearRampToValueAtTime(.32,o+.003),d.gain.exponentialRampToValueAtTime(.001,o+.2),c.connect(h).connect(d).connect(e),c.start(o,a*.013%.5),c.stop(o+.22)}for(let c=0;c<2;c++){let h=o+c*xi*.5,d=t.createBufferSource();d.buffer=n;let u=t.createBiquadFilter();u.type="highpass",u.frequency.value=7e3;let f=t.createGain(),p=c===1?.11:.06;f.gain.setValueAtTime(1e-4,h),f.gain.linearRampToValueAtTime(p,h+.002),f.gain.exponentialRampToValueAtTime(.001,h+.05),d.connect(u).connect(f).connect(e),d.start(h,(a*2+c)*.021%.5),d.stop(h+.06)}let l=Math.floor(a/8)%4;for(let c=0;c<4;c++){if(c===0)continue;let h=o+c*xi*.25,d=t.createOscillator();d.type="sawtooth",d.frequency.value=kl(Ah[l]+12);let u=t.createBiquadFilter();u.type="lowpass",u.frequency.value=520,u.Q.value=3;let f=t.createGain();f.gain.setValueAtTime(1e-4,h),f.gain.linearRampToValueAtTime(.12,h+.005),f.gain.exponentialRampToValueAtTime(.001,h+xi*.22),d.connect(u).connect(f).connect(e),d.start(h),d.stop(h+xi*.25)}}}canPlay(t,e){let i=performance.now();return this.lastPlay[t]&&i-this.lastPlay[t]<e?!1:(this.lastPlay[t]=i,!0)}attenuation(t,e){if(t===void 0)return 1;let i=Math.hypot(t-this.listener.x,e-this.listener.y);return St(1-i/900,0,1)}tone(t,e,i,n,s,a=0,o){if(!this.ready||this.suspended)return;let l=this.ctx,c=l.currentTime+a,h=l.createOscillator();h.type=t,h.frequency.setValueAtTime(e,c),i!==e&&h.frequency.exponentialRampToValueAtTime(i,c+n);let d=l.createGain();d.gain.setValueAtTime(1e-4,c),d.gain.linearRampToValueAtTime(s,c+.006),d.gain.exponentialRampToValueAtTime(1e-4,c+n);let u=h;if(o){let f=l.createBiquadFilter();f.type="lowpass",f.frequency.value=o,u=h.connect(f)}u.connect(d).connect(this.sfxBus),h.start(c),h.stop(c+n+.02)}noiseHit(t,e,i,n,s="bandpass",a=0){if(!this.ready||this.suspended)return;let o=this.ctx,l=o.currentTime+a,c=o.createBufferSource();c.buffer=this.noise;let h=o.createBiquadFilter();h.type=s,h.frequency.value=t,h.Q.value=e;let d=o.createGain();d.gain.setValueAtTime(1e-4,l),d.gain.linearRampToValueAtTime(n,l+.004),d.gain.exponentialRampToValueAtTime(1e-4,l+i),c.connect(h).connect(d).connect(this.sfxBus),c.start(l,Math.random()*1.5),c.stop(l+i+.02)}hover(){this.canPlay("hover",60)&&this.tone("sine",1300,1500,.05,.05)}click(){this.canPlay("click",40)&&(this.tone("triangle",720,980,.07,.16),this.noiseHit(4200,1,.03,.05))}back(){this.canPlay("back",40)&&this.tone("triangle",820,560,.08,.14)}denied(){this.canPlay("denied",120)&&(this.tone("square",220,180,.12,.08,0,1200),this.tone("square",180,150,.14,.08,.1,1200))}cash(t=1){if(!this.canPlay("cash",70))return;(t>1?[1046,1318,1568,2093]:[1318,1760]).forEach((i,n)=>this.tone("square",i,i,.11,.06,n*.055,3200))}pickup(){this.canPlay("pickup",100)&&[659,880,1174].forEach((t,e)=>this.tone("triangle",t,t,.16,.14,e*.07))}success(){[523,659,784,1046,1318].forEach((t,e)=>this.tone("triangle",t,t,.32,.13,e*.08)),this.tone("sine",262,262,.7,.12,.05)}rankUp(){[784,988,1175,1568].forEach((t,e)=>this.tone("square",t,t,.22,.07,.5+e*.09,2600))}fail(){[392,330,262].forEach((t,e)=>this.tone("triangle",t,t*.97,.3,.14,e*.16)),this.tone("sine",98,70,.8,.14,.3)}crash(t,e,i){let n=this.attenuation(e,i);if(n<=.02||!this.canPlay("crash",90))return;let s=St(t,.15,1)*n;this.noiseHit(900,.6,.18+s*.25,.34*s,"lowpass"),this.tone("sine",120,45,.25,.32*s),s>.5&&this.noiseHit(3500,2,.25,.1*s,"bandpass",.02)}thud(t,e){let i=this.attenuation(t,e);i<=.02||!this.canPlay("thud",120)||(this.tone("sine",180,70,.16,.22*i),this.noiseHit(500,1,.1,.12*i,"lowpass"))}horn(t,e,i=1){let n=this.attenuation(t,e)*i;n<=.02||!this.canPlay("horn"+Math.round(t||0),300)||(this.tone("square",392,392,.32,.05*n,0,1500),this.tone("square",494,494,.32,.045*n,0,1500))}playerHorn(){this.canPlay("phorn",250)&&(this.tone("sawtooth",349,349,.36,.06,0,1400),this.tone("sawtooth",440,440,.36,.055,0,1400))}door(){this.canPlay("door",150)&&(this.noiseHit(1200,1.5,.05,.16),this.tone("sine",160,90,.12,.2,.03))}whoosh(){this.canPlay("whoosh",200)&&(this.noiseHit(1800,1.2,.3,.12,"bandpass"),this.tone("sine",900,1400,.12,.05,.02))}tick(t){this.canPlay("tick",200)&&this.tone("square",t?1760:1320,t?1760:1320,.05,.05,0,3e3)}heatUp(){this.canPlay("heatup",400)&&(this.tone("sawtooth",523,523,.12,.06,0,2e3),this.tone("sawtooth",659,659,.16,.06,.11,2e3))}heatLost(){this.canPlay("heatlost",400)&&[880,740,587].forEach((t,e)=>this.tone("triangle",t,t,.2,.1,e*.08))}bustedHit(){this.tone("square",196,196,.25,.08,0,900),this.tone("square",147,147,.5,.08,.22,900)}};var wx=360,Tx=900,Nl=class{constructor(){this.parts=[],this.skids=[],this.floaters=[],this.flash={a:0,color:v.mist},this.trauma=0}reset(){this.parts.length=0,this.skids.length=0,this.floaters.length=0,this.flash.a=0,this.trauma=0}add(t){this.parts.length>=wx&&this.parts.shift(),t.t=0,this.parts.push(t)}smoke(t,e,i=0,n=0,s=tt(v.mist,.5),a=6){this.add({kind:"smoke",x:t,y:e,vx:i+Ut.range(-14,14),vy:n+Ut.range(-14,14),life:Ut.range(.6,1.1),size:a,color:s,alpha:.55,drag:2})}sparks(t,e,i,n,s=8){for(let a=0;a<s;a++){let o=Math.atan2(n,i)+Ut.range(-1.1,1.1),l=Ut.range(160,420);this.add({kind:"spark",x:t,y:e,vx:Math.cos(o)*l,vy:Math.sin(o)*l,life:Ut.range(.18,.4),color:a%3?v.amber:v.mist,drag:4})}}debris(t,e,i,n=6){for(let s=0;s<n;s++){let a=Ut()*Math.PI*2,o=Ut.range(60,200);this.add({kind:"chip",x:t,y:e,vx:Math.cos(a)*o,vy:Math.sin(a)*o,life:Ut.range(.5,.9),size:Ut.range(3,6),color:i,rot:Ut()*6,spin:Ut.range(-12,12),drag:3})}}ring(t,e,i,n=60){this.add({kind:"ring",x:t,y:e,vx:0,vy:0,life:.6,size:n,color:i})}confetti(t,e,i=40){let n=[v.amber,v.teal,v.coral,v.mist];for(let s=0;s<i;s++){let a=Ut()*Math.PI*2,o=Ut.range(80,300);this.add({kind:"chip",x:t,y:e,vx:Math.cos(a)*o,vy:Math.sin(a)*o,life:Ut.range(.8,1.4),size:Ut.range(4,8),color:n[s%4],rot:Ut()*6,spin:Ut.range(-10,10),drag:2.2})}}skid(t,e,i,n){this.skids.length>=Tx&&this.skids.shift(),this.skids.push({x0:t,y0:e,x1:i,y1:n})}floater(t,e,i,n=v.amber,s=18){this.floaters.length>14&&this.floaters.shift(),this.floaters.push({x:t,y:e,text:i,color:n,size:s,t:0,life:1.3})}doFlash(t,e){this.flash.color=t,this.flash.a=Math.max(this.flash.a,e)}shake(t){this.trauma=St(this.trauma+t,0,1)}update(t){for(let e=this.parts.length-1;e>=0;e--){let i=this.parts[e];if(i.t+=t,i.t>=i.life){this.parts.splice(e,1);continue}let n=Math.exp(-(i.drag||0)*t);i.vx*=n,i.vy*=n,i.x+=i.vx*t,i.y+=i.vy*t,i.spin&&(i.rot+=i.spin*t)}for(let e=this.floaters.length-1;e>=0;e--){let i=this.floaters[e];i.t+=t,i.t>=i.life&&this.floaters.splice(e,1)}this.flash.a*=Math.exp(-6*t),this.trauma=Math.max(0,this.trauma-t*1.6)}shakeOffset(t){let e=this.trauma*this.trauma*14;return{x:e*(Math.sin(t*71.3)*.6+Math.sin(t*37.1)*.4),y:e*(Math.cos(t*63.7)*.6+Math.sin(t*29.3)*.4)}}};var Eh={title:"Quayside Rush",tagline:"Drive the jobs. Lose the heat. Own the harbor.",loading:"Warming up the engine",tip0:"Tip: tap the handbrake mid-corner to drift and earn style cash.",tip1:"Tip: break line of sight with the police to cool your heat.",tip2:"Tip: passengers tip more when you avoid crashes.",tip3:"Tip: near misses with traffic pay out instantly.",play:"Play",continue:"Continue",workshop:"Workshop",settings:"Settings",howToPlay:"How to play",resume:"Resume",mainMenu:"Main menu",back:"Back",paused:"Paused",music:"Music",sfx:"Sound effects",on:"On",off:"Off",touchControls:"Touch controls",auto:"Auto",resetProgress:"Reset progress",resetConfirmTitle:"Reset all progress?",resetConfirmBody:"Cash, rank and upgrades will be wiped. This cannot be undone.",quitConfirmTitle:"Leave this job?",quitConfirmBody:"The current job will be abandoned. Your cash and upgrades are kept.",confirm:"Confirm",cancel:"Cancel",reset:"Reset",leave:"Leave",controls:"Controls",keyboard:"Keyboard",touch:"Touch",ctlDrive:"Drive / walk",ctlHandbrake:"Handbrake drift",ctlEnter:"Enter / exit car",ctlHorn:"Horn",ctlPause:"Pause",ctlStick:"Steer with the stick",ctlPedals:"Gas, brake and drift pedals",ctlCarBtn:"Car button: enter / exit",gotIt:"Got it",howTo1Title:"Take the job",howTo1:"Juno texts you work: parcels, passengers and hot cargo. Follow the teal GPS line to each marker.",howTo2Title:"Beat the clock",howTo2:"Deliver before the timer runs out. Leftover seconds become bonus cash.",howTo3Title:"Mind the heat",howTo3:"Ramming cops, knocking over pedestrians and grabbing occupied cars raises your heat. Stay out of sight to cool off; stop next to a cruiser for too long and you are busted.",howTo4Title:"Drive with style",howTo4:"Drifts and near misses pay instantly. Spend cash in the Workshop on tuning.",rank:"Rank",jobs:"Jobs",heat:"Heat",evading:"Evading",busting:"Pulling you over",carHealth:"Car",enterCar:"Enter car",exitCar:"Exit car",stealCar:"Take car",pressKey:"Press",jobParcel:"Parcel Run",jobFare:"Passenger",jobHot:"Hot Cargo",jobChain:"Express Route",objPickParcel:"Pick up the parcel",objDropParcel:"Deliver the parcel",objPickFare:"Pick up the passenger",objDropFare:"Drop off the passenger",objStopForFare:"Stop next to the passenger",objBoarding:"Passenger boarding",objPickHot:"Collect the cargo",objDropHot:"Bring the cargo to the drop",objLoseHeat:"Lose the heat to open the drop",objChain:"Deliver to stop {n} of {total}",objGetCar:"Get in a car",juno1:"Juno: Easy one to start. Grab the parcel, run it across town.",juno2:"Juno: Client needs a ride. Smooth driving, big tips.",juno3:"Juno: This cargo is hot. Cops will be on you. Shake them before the drop.",juno4:"Juno: Three stops, one clock. Every stop adds time.",junoParcel:"Juno: Parcel waiting. Do not keep the client waiting.",junoFare:"Juno: Fare waiting at the curb. Be nice.",junoHot:"Juno: Something warm needs moving. You know the drill.",junoChain:"Juno: Multi-drop. Keep it tight.",comfort:"Comfort",timeLeft:"Time",nearMiss:"Near miss",drift:"Drift",airtime:"Air",wanted:"Wanted",heatLost:"Heat lost",heatUp:"Heat rising",pickedUp:"Picked up",stopReached:"Stop reached",carWrecked:"Car wrecked. Find another ride!",passengerHurt:"Your passenger did not enjoy that",hurryUp:"Hurry up!",jobComplete:"Job complete",pay:"Job pay",timeBonus:"Time bonus",styleBonus:"Style bonus",tip:"Passenger tip",total:"Total",rankUp:"Rank up!",nextJob:"Next job",busted:"Busted",bustedBody:"The police took you in. Your bail is {cost}.",timeUp:"Out of time",timeUpBody:"The client walked. No pay for this one.",fareLeft:"Passenger bailed",fareLeftBody:"Too many bumps. They got out and walked.",watchAdLawyer:"Call a lawyer: pay no bail",watchAdTime:"Extra 30 seconds",watchAdRetry:"Second chance: keep driving",adUnavailable:"No ad available right now. Try again later.",adLoading:"Loading ad\u2026",retry:"New job",payBail:"Pay {cost} bail",bestRun:"Best payout",workshopSub:"Juno\u2019s crew tunes whatever you drive.",upEngine:"Engine tune",upEngineDesc:"Faster acceleration and top speed.",upGrip:"Street tires",upGripDesc:"Sharper turns, less sliding.",upArmor:"Roll cage",upArmorDesc:"Your car takes less damage.",upCool:"Cool head",upCoolDesc:"Heat fades faster when out of sight.",level:"Level",maxed:"Maxed",buy:"Upgrade",cash:"Cash",rank0:"Rookie",rank1:"Runner",rank2:"Wheelman",rank3:"Fixer\u2019s pick",rank4:"Night ace",rank5:"Harbor legend"},Ax={title:"Quayside Rush",tagline:"\u0412\u044B\u043F\u043E\u043B\u043D\u044F\u0439 \u0437\u0430\u043A\u0430\u0437\u044B. \u0423\u0445\u043E\u0434\u0438 \u043E\u0442 \u043F\u043E\u0433\u043E\u043D\u0438. \u041F\u043E\u043A\u043E\u0440\u0438 \u0433\u0430\u0432\u0430\u043D\u044C.",loading:"\u041F\u0440\u043E\u0433\u0440\u0435\u0432\u0430\u0435\u043C \u043C\u043E\u0442\u043E\u0440",tip0:"\u0421\u043E\u0432\u0435\u0442: \u0440\u0443\u0447\u043D\u0438\u043A \u0432 \u043F\u043E\u0432\u043E\u0440\u043E\u0442\u0435 \u0437\u0430\u043F\u0443\u0441\u043A\u0430\u0435\u0442 \u0434\u0440\u0438\u0444\u0442 \u0438 \u043F\u0440\u0438\u043D\u043E\u0441\u0438\u0442 \u0431\u043E\u043D\u0443\u0441.",tip1:"\u0421\u043E\u0432\u0435\u0442: \u0441\u043A\u0440\u043E\u0439\u0441\u044F \u0438\u0437 \u043F\u043E\u043B\u044F \u0437\u0440\u0435\u043D\u0438\u044F \u043F\u043E\u043B\u0438\u0446\u0438\u0438, \u0447\u0442\u043E\u0431\u044B \u0441\u0431\u0440\u043E\u0441\u0438\u0442\u044C \u0440\u043E\u0437\u044B\u0441\u043A.",tip2:"\u0421\u043E\u0432\u0435\u0442: \u043F\u0430\u0441\u0441\u0430\u0436\u0438\u0440\u044B \u043E\u0441\u0442\u0430\u0432\u043B\u044F\u044E\u0442 \u0431\u043E\u043B\u044C\u0448\u0435 \u0447\u0430\u0435\u0432\u044B\u0445, \u0435\u0441\u043B\u0438 \u0442\u044B \u043D\u0435 \u0432\u0440\u0435\u0437\u0430\u0435\u0448\u044C\u0441\u044F.",tip3:"\u0421\u043E\u0432\u0435\u0442: \u043E\u043F\u0430\u0441\u043D\u044B\u0435 \u043E\u0431\u0433\u043E\u043D\u044B \u043E\u043F\u043B\u0430\u0447\u0438\u0432\u0430\u044E\u0442\u0441\u044F \u0441\u0440\u0430\u0437\u0443.",play:"\u0418\u0433\u0440\u0430\u0442\u044C",continue:"\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C",workshop:"\u041C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u0430\u044F",settings:"\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438",howToPlay:"\u041A\u0430\u043A \u0438\u0433\u0440\u0430\u0442\u044C",resume:"\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C",mainMenu:"\u0413\u043B\u0430\u0432\u043D\u043E\u0435 \u043C\u0435\u043D\u044E",back:"\u041D\u0430\u0437\u0430\u0434",paused:"\u041F\u0430\u0443\u0437\u0430",music:"\u041C\u0443\u0437\u044B\u043A\u0430",sfx:"\u0417\u0432\u0443\u043A\u0438",on:"\u0412\u043A\u043B",off:"\u0412\u044B\u043A\u043B",touchControls:"\u0421\u0435\u043D\u0441\u043E\u0440\u043D\u043E\u0435 \u0443\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435",auto:"\u0410\u0432\u0442\u043E",resetProgress:"\u0421\u0431\u0440\u043E\u0441\u0438\u0442\u044C \u043F\u0440\u043E\u0433\u0440\u0435\u0441\u0441",resetConfirmTitle:"\u0421\u0431\u0440\u043E\u0441\u0438\u0442\u044C \u0432\u0435\u0441\u044C \u043F\u0440\u043E\u0433\u0440\u0435\u0441\u0441?",resetConfirmBody:"\u0414\u0435\u043D\u044C\u0433\u0438, \u0440\u0430\u043D\u0433 \u0438 \u0443\u043B\u0443\u0447\u0448\u0435\u043D\u0438\u044F \u0431\u0443\u0434\u0443\u0442 \u0443\u0434\u0430\u043B\u0435\u043D\u044B. \u041E\u0442\u043C\u0435\u043D\u0438\u0442\u044C \u043D\u0435\u043B\u044C\u0437\u044F.",quitConfirmTitle:"\u0411\u0440\u043E\u0441\u0438\u0442\u044C \u0437\u0430\u043A\u0430\u0437?",quitConfirmBody:"\u0422\u0435\u043A\u0443\u0449\u0438\u0439 \u0437\u0430\u043A\u0430\u0437 \u0431\u0443\u0434\u0435\u0442 \u043E\u0442\u043C\u0435\u043D\u0451\u043D. \u0414\u0435\u043D\u044C\u0433\u0438 \u0438 \u0443\u043B\u0443\u0447\u0448\u0435\u043D\u0438\u044F \u0441\u043E\u0445\u0440\u0430\u043D\u044F\u0442\u0441\u044F.",confirm:"\u041F\u043E\u0434\u0442\u0432\u0435\u0440\u0434\u0438\u0442\u044C",cancel:"\u041E\u0442\u043C\u0435\u043D\u0430",reset:"\u0421\u0431\u0440\u043E\u0441\u0438\u0442\u044C",leave:"\u0412\u044B\u0439\u0442\u0438",controls:"\u0423\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435",keyboard:"\u041A\u043B\u0430\u0432\u0438\u0430\u0442\u0443\u0440\u0430",touch:"\u0421\u0435\u043D\u0441\u043E\u0440",ctlDrive:"\u0415\u0445\u0430\u0442\u044C / \u0438\u0434\u0442\u0438",ctlHandbrake:"\u0420\u0443\u0447\u043D\u0438\u043A, \u0434\u0440\u0438\u0444\u0442",ctlEnter:"\u0421\u0435\u0441\u0442\u044C / \u0432\u044B\u0439\u0442\u0438",ctlHorn:"\u0413\u0443\u0434\u043E\u043A",ctlPause:"\u041F\u0430\u0443\u0437\u0430",ctlStick:"\u0420\u0443\u043B\u044C: \u0434\u0436\u043E\u0439\u0441\u0442\u0438\u043A",ctlPedals:"\u0413\u0430\u0437, \u0442\u043E\u0440\u043C\u043E\u0437 \u0438 \u0434\u0440\u0438\u0444\u0442",ctlCarBtn:"\u041A\u043D\u043E\u043F\u043A\u0430 \u043C\u0430\u0448\u0438\u043D\u044B: \u0441\u0435\u0441\u0442\u044C / \u0432\u044B\u0439\u0442\u0438",gotIt:"\u041F\u043E\u043D\u044F\u0442\u043D\u043E",howTo1Title:"\u0411\u0435\u0440\u0438 \u0437\u0430\u043A\u0430\u0437",howTo1:"\u0414\u0436\u0443\u043D\u043E \u043F\u0440\u0438\u0441\u044B\u043B\u0430\u0435\u0442 \u0440\u0430\u0431\u043E\u0442\u0443: \u043F\u043E\u0441\u044B\u043B\u043A\u0438, \u043F\u0430\u0441\u0441\u0430\u0436\u0438\u0440\u044B \u0438 \u0433\u043E\u0440\u044F\u0447\u0438\u0439 \u0433\u0440\u0443\u0437. \u0421\u043B\u0435\u0434\u0443\u0439 \u0431\u0438\u0440\u044E\u0437\u043E\u0432\u043E\u0439 \u043B\u0438\u043D\u0438\u0438 GPS.",howTo2Title:"\u0423\u0441\u043F\u0435\u0439 \u0432\u043E\u0432\u0440\u0435\u043C\u044F",howTo2:"\u0414\u043E\u0441\u0442\u0430\u0432\u044C \u0434\u043E \u043A\u043E\u043D\u0446\u0430 \u0442\u0430\u0439\u043C\u0435\u0440\u0430. \u041E\u0441\u0442\u0430\u0432\u0448\u0438\u0435\u0441\u044F \u0441\u0435\u043A\u0443\u043D\u0434\u044B \u043F\u0440\u0435\u0432\u0440\u0430\u0449\u0430\u044E\u0442\u0441\u044F \u0432 \u0431\u043E\u043D\u0443\u0441.",howTo3Title:"\u0421\u043B\u0435\u0434\u0438 \u0437\u0430 \u0440\u043E\u0437\u044B\u0441\u043A\u043E\u043C",howTo3:"\u0422\u0430\u0440\u0430\u043D\u044B \u043F\u043E\u043B\u0438\u0446\u0438\u0438, \u0441\u0431\u0438\u0442\u044B\u0435 \u043F\u0435\u0448\u0435\u0445\u043E\u0434\u044B \u0438 \u0443\u0433\u043E\u043D \u0437\u0430\u043D\u044F\u0442\u044B\u0445 \u043C\u0430\u0448\u0438\u043D \u043F\u043E\u0432\u044B\u0448\u0430\u044E\u0442 \u0440\u043E\u0437\u044B\u0441\u043A. \u0421\u043A\u0440\u043E\u0439\u0441\u044F \u0438\u0437 \u0432\u0438\u0434\u0443, \u0447\u0442\u043E\u0431\u044B \u0435\u0433\u043E \u0441\u0431\u0440\u043E\u0441\u0438\u0442\u044C. \u0421\u0442\u043E\u0438\u0448\u044C \u0440\u044F\u0434\u043E\u043C \u0441 \u043F\u0430\u0442\u0440\u0443\u043B\u0451\u043C \u0441\u043B\u0438\u0448\u043A\u043E\u043C \u0434\u043E\u043B\u0433\u043E \u2014 \u0430\u0440\u0435\u0441\u0442.",howTo4Title:"\u0415\u0437\u0434\u0438 \u043A\u0440\u0430\u0441\u0438\u0432\u043E",howTo4:"\u0414\u0440\u0438\u0444\u0442 \u0438 \u043E\u043F\u0430\u0441\u043D\u044B\u0435 \u043E\u0431\u0433\u043E\u043D\u044B \u0441\u0440\u0430\u0437\u0443 \u043F\u0440\u0438\u043D\u043E\u0441\u044F\u0442 \u0434\u0435\u043D\u044C\u0433\u0438. \u0422\u0440\u0430\u0442\u044C \u0438\u0445 \u0432 \u041C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u043E\u0439.",rank:"\u0420\u0430\u043D\u0433",jobs:"\u0417\u0430\u043A\u0430\u0437\u044B",heat:"\u0420\u043E\u0437\u044B\u0441\u043A",evading:"\u0423\u0445\u043E\u0434\u0438\u043C",busting:"\u0422\u0435\u0431\u044F \u043F\u0440\u0438\u0436\u0438\u043C\u0430\u044E\u0442",carHealth:"\u041C\u0430\u0448\u0438\u043D\u0430",enterCar:"\u0421\u0435\u0441\u0442\u044C",exitCar:"\u0412\u044B\u0439\u0442\u0438",stealCar:"\u0417\u0430\u0431\u0440\u0430\u0442\u044C \u043C\u0430\u0448\u0438\u043D\u0443",pressKey:"\u041D\u0430\u0436\u043C\u0438",jobParcel:"\u041F\u043E\u0441\u044B\u043B\u043A\u0430",jobFare:"\u041F\u0430\u0441\u0441\u0430\u0436\u0438\u0440",jobHot:"\u0413\u043E\u0440\u044F\u0447\u0438\u0439 \u0433\u0440\u0443\u0437",jobChain:"\u042D\u043A\u0441\u043F\u0440\u0435\u0441\u0441-\u043C\u0430\u0440\u0448\u0440\u0443\u0442",objPickParcel:"\u0417\u0430\u0431\u0435\u0440\u0438 \u043F\u043E\u0441\u044B\u043B\u043A\u0443",objDropParcel:"\u0414\u043E\u0441\u0442\u0430\u0432\u044C \u043F\u043E\u0441\u044B\u043B\u043A\u0443",objPickFare:"\u0417\u0430\u0431\u0435\u0440\u0438 \u043F\u0430\u0441\u0441\u0430\u0436\u0438\u0440\u0430",objDropFare:"\u0414\u043E\u0432\u0435\u0437\u0438 \u043F\u0430\u0441\u0441\u0430\u0436\u0438\u0440\u0430",objStopForFare:"\u041E\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0441\u044C \u0443 \u043F\u0430\u0441\u0441\u0430\u0436\u0438\u0440\u0430",objBoarding:"\u041F\u0430\u0441\u0441\u0430\u0436\u0438\u0440 \u0441\u0430\u0434\u0438\u0442\u0441\u044F",objPickHot:"\u0417\u0430\u0431\u0435\u0440\u0438 \u0433\u0440\u0443\u0437",objDropHot:"\u0414\u043E\u0441\u0442\u0430\u0432\u044C \u0433\u0440\u0443\u0437",objLoseHeat:"\u0421\u0431\u0440\u043E\u0441\u044C \u0440\u043E\u0437\u044B\u0441\u043A, \u0447\u0442\u043E\u0431\u044B \u043E\u0442\u043A\u0440\u044B\u0442\u044C \u0442\u043E\u0447\u043A\u0443",objChain:"\u0422\u043E\u0447\u043A\u0430 {n} \u0438\u0437 {total}",objGetCar:"\u041D\u0430\u0439\u0434\u0438 \u043C\u0430\u0448\u0438\u043D\u0443",juno1:"\u0414\u0436\u0443\u043D\u043E: \u041D\u0430\u0447\u043D\u0451\u043C \u0441 \u043F\u0440\u043E\u0441\u0442\u043E\u0433\u043E. \u0417\u0430\u0431\u0435\u0440\u0438 \u043F\u043E\u0441\u044B\u043B\u043A\u0443 \u0438 \u043E\u0442\u0432\u0435\u0437\u0438 \u0447\u0435\u0440\u0435\u0437 \u0433\u043E\u0440\u043E\u0434.",juno2:"\u0414\u0436\u0443\u043D\u043E: \u041A\u043B\u0438\u0435\u043D\u0442\u0443 \u043D\u0443\u0436\u043D\u0430 \u043F\u043E\u0435\u0437\u0434\u043A\u0430. \u0410\u043A\u043A\u0443\u0440\u0430\u0442\u043D\u043E \u2014 \u0438 \u0447\u0430\u0435\u0432\u044B\u0435 \u0442\u0432\u043E\u0438.",juno3:"\u0414\u0436\u0443\u043D\u043E: \u0413\u0440\u0443\u0437 \u0433\u043E\u0440\u044F\u0447\u0438\u0439. \u041F\u043E\u043B\u0438\u0446\u0438\u044F \u0441\u044F\u0434\u0435\u0442 \u043D\u0430 \u0445\u0432\u043E\u0441\u0442. \u041E\u0442\u043E\u0440\u0432\u0438\u0441\u044C \u0434\u043E \u0441\u0434\u0430\u0447\u0438.",juno4:"\u0414\u0436\u0443\u043D\u043E: \u0422\u0440\u0438 \u0442\u043E\u0447\u043A\u0438, \u043E\u0434\u0438\u043D \u0442\u0430\u0439\u043C\u0435\u0440. \u041A\u0430\u0436\u0434\u0430\u044F \u0442\u043E\u0447\u043A\u0430 \u0434\u043E\u0431\u0430\u0432\u043B\u044F\u0435\u0442 \u0432\u0440\u0435\u043C\u044F.",junoParcel:"\u0414\u0436\u0443\u043D\u043E: \u041F\u043E\u0441\u044B\u043B\u043A\u0430 \u0436\u0434\u0451\u0442. \u041A\u043B\u0438\u0435\u043D\u0442 \u043D\u0435 \u043B\u044E\u0431\u0438\u0442 \u0436\u0434\u0430\u0442\u044C.",junoFare:"\u0414\u0436\u0443\u043D\u043E: \u041F\u0430\u0441\u0441\u0430\u0436\u0438\u0440 \u0443 \u0442\u0440\u043E\u0442\u0443\u0430\u0440\u0430. \u0411\u0443\u0434\u044C \u0432\u0435\u0436\u043B\u0438\u0432.",junoHot:"\u0414\u0436\u0443\u043D\u043E: \u0415\u0441\u0442\u044C \u0433\u043E\u0440\u044F\u0447\u0438\u0439 \u0433\u0440\u0443\u0437. \u0422\u044B \u0437\u043D\u0430\u0435\u0448\u044C, \u0447\u0442\u043E \u0434\u0435\u043B\u0430\u0442\u044C.",junoChain:"\u0414\u0436\u0443\u043D\u043E: \u041D\u0435\u0441\u043A\u043E\u043B\u044C\u043A\u043E \u0442\u043E\u0447\u0435\u043A. \u041D\u0435 \u0442\u0435\u0440\u044F\u0439 \u0442\u0435\u043C\u043F.",comfort:"\u041A\u043E\u043C\u0444\u043E\u0440\u0442",timeLeft:"\u0412\u0440\u0435\u043C\u044F",nearMiss:"\u041D\u0430 \u0432\u043E\u043B\u043E\u0441\u043A\u0435",drift:"\u0414\u0440\u0438\u0444\u0442",airtime:"\u041F\u0440\u044B\u0436\u043E\u043A",wanted:"\u0420\u043E\u0437\u044B\u0441\u043A",heatLost:"\u0420\u043E\u0437\u044B\u0441\u043A \u0441\u0431\u0440\u043E\u0448\u0435\u043D",heatUp:"\u0420\u043E\u0437\u044B\u0441\u043A \u0440\u0430\u0441\u0442\u0451\u0442",pickedUp:"\u0417\u0430\u0431\u0440\u0430\u043D\u043E",stopReached:"\u0422\u043E\u0447\u043A\u0430 \u043F\u0440\u043E\u0439\u0434\u0435\u043D\u0430",carWrecked:"\u041C\u0430\u0448\u0438\u043D\u0430 \u0440\u0430\u0437\u0431\u0438\u0442\u0430. \u041D\u0430\u0439\u0434\u0438 \u0434\u0440\u0443\u0433\u0443\u044E!",passengerHurt:"\u041F\u0430\u0441\u0441\u0430\u0436\u0438\u0440\u0443 \u044D\u0442\u043E \u043D\u0435 \u043F\u043E\u043D\u0440\u0430\u0432\u0438\u043B\u043E\u0441\u044C",hurryUp:"\u041F\u043E\u0442\u043E\u0440\u043E\u043F\u0438\u0441\u044C!",jobComplete:"\u0417\u0430\u043A\u0430\u0437 \u0432\u044B\u043F\u043E\u043B\u043D\u0435\u043D",pay:"\u041E\u043F\u043B\u0430\u0442\u0430",timeBonus:"\u0411\u043E\u043D\u0443\u0441 \u0437\u0430 \u0432\u0440\u0435\u043C\u044F",styleBonus:"\u0411\u043E\u043D\u0443\u0441 \u0437\u0430 \u0441\u0442\u0438\u043B\u044C",tip:"\u0427\u0430\u0435\u0432\u044B\u0435",total:"\u0418\u0442\u043E\u0433\u043E",rankUp:"\u041D\u043E\u0432\u044B\u0439 \u0440\u0430\u043D\u0433!",nextJob:"\u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0439 \u0437\u0430\u043A\u0430\u0437",busted:"\u0410\u0440\u0435\u0441\u0442",bustedBody:"\u041F\u043E\u043B\u0438\u0446\u0438\u044F \u0442\u0435\u0431\u044F \u0437\u0430\u0434\u0435\u0440\u0436\u0430\u043B\u0430. \u0417\u0430\u043B\u043E\u0433: {cost}.",timeUp:"\u0412\u0440\u0435\u043C\u044F \u0432\u044B\u0448\u043B\u043E",timeUpBody:"\u041A\u043B\u0438\u0435\u043D\u0442 \u0443\u0448\u0451\u043B. \u0417\u0430 \u044D\u0442\u043E\u0442 \u0437\u0430\u043A\u0430\u0437 \u043D\u0435 \u0437\u0430\u043F\u043B\u0430\u0442\u044F\u0442.",fareLeft:"\u041F\u0430\u0441\u0441\u0430\u0436\u0438\u0440 \u0443\u0448\u0451\u043B",fareLeftBody:"\u0421\u043B\u0438\u0448\u043A\u043E\u043C \u043C\u043D\u043E\u0433\u043E \u0443\u0434\u0430\u0440\u043E\u0432. \u041F\u0430\u0441\u0441\u0430\u0436\u0438\u0440 \u0432\u044B\u0448\u0435\u043B.",watchAdLawyer:"\u041F\u043E\u0437\u0432\u043E\u043D\u0438\u0442\u044C \u0430\u0434\u0432\u043E\u043A\u0430\u0442\u0443: \u0431\u0435\u0437 \u0437\u0430\u043B\u043E\u0433\u0430",watchAdTime:"\u0415\u0449\u0451 30 \u0441\u0435\u043A\u0443\u043D\u0434",watchAdRetry:"\u0412\u0442\u043E\u0440\u043E\u0439 \u0448\u0430\u043D\u0441: \u043F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C",adUnavailable:"\u0420\u0435\u043A\u043B\u0430\u043C\u0430 \u0441\u0435\u0439\u0447\u0430\u0441 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0430. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439 \u043F\u043E\u0437\u0436\u0435.",adLoading:"\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \u0440\u0435\u043A\u043B\u0430\u043C\u044B\u2026",retry:"\u041D\u043E\u0432\u044B\u0439 \u0437\u0430\u043A\u0430\u0437",payBail:"\u0417\u0430\u043B\u043E\u0433 {cost}",bestRun:"\u041B\u0443\u0447\u0448\u0430\u044F \u043E\u043F\u043B\u0430\u0442\u0430",workshopSub:"\u041A\u043E\u043C\u0430\u043D\u0434\u0430 \u0414\u0436\u0443\u043D\u043E \u043D\u0430\u0441\u0442\u0440\u043E\u0438\u0442 \u043B\u044E\u0431\u0443\u044E \u0442\u0432\u043E\u044E \u043C\u0430\u0448\u0438\u043D\u0443.",upEngine:"\u0422\u044E\u043D\u0438\u043D\u0433 \u043C\u043E\u0442\u043E\u0440\u0430",upEngineDesc:"\u0411\u044B\u0441\u0442\u0440\u0435\u0435 \u0440\u0430\u0437\u0433\u043E\u043D \u0438 \u0432\u044B\u0448\u0435 \u0441\u043A\u043E\u0440\u043E\u0441\u0442\u044C.",upGrip:"\u0423\u043B\u0438\u0447\u043D\u044B\u0435 \u0448\u0438\u043D\u044B",upGripDesc:"\u0422\u043E\u0447\u043D\u0435\u0435 \u043F\u043E\u0432\u043E\u0440\u043E\u0442\u044B, \u043C\u0435\u043D\u044C\u0448\u0435 \u0437\u0430\u043D\u043E\u0441\u043E\u0432.",upArmor:"\u041A\u0430\u0440\u043A\u0430\u0441",upArmorDesc:"\u041C\u0430\u0448\u0438\u043D\u0430 \u043F\u043E\u043B\u0443\u0447\u0430\u0435\u0442 \u043C\u0435\u043D\u044C\u0448\u0435 \u0443\u0440\u043E\u043D\u0430.",upCool:"\u0425\u043E\u043B\u043E\u0434\u043D\u0430\u044F \u0433\u043E\u043B\u043E\u0432\u0430",upCoolDesc:"\u0420\u043E\u0437\u044B\u0441\u043A \u0441\u043F\u0430\u0434\u0430\u0435\u0442 \u0431\u044B\u0441\u0442\u0440\u0435\u0435 \u0432\u043D\u0435 \u043F\u043E\u043B\u044F \u0437\u0440\u0435\u043D\u0438\u044F.",level:"\u0423\u0440\u043E\u0432\u0435\u043D\u044C",maxed:"\u041C\u0430\u043A\u0441\u0438\u043C\u0443\u043C",buy:"\u0423\u043B\u0443\u0447\u0448\u0438\u0442\u044C",cash:"\u0414\u0435\u043D\u044C\u0433\u0438",rank0:"\u041D\u043E\u0432\u0438\u0447\u043E\u043A",rank1:"\u041A\u0443\u0440\u044C\u0435\u0440",rank2:"\u0412\u043E\u0434\u0438\u043B\u0430",rank3:"\u041B\u044E\u0431\u0438\u043C\u0447\u0438\u043A \u0414\u0436\u0443\u043D\u043E",rank4:"\u041D\u043E\u0447\u043D\u043E\u0439 \u0430\u0441",rank5:"\u041B\u0435\u0433\u0435\u043D\u0434\u0430 \u0433\u0430\u0432\u0430\u043D\u0438"},yf={en:Eh,ru:Ax},xf=Eh,vf="en";function _f(r){let t=String(r||"en").toLowerCase().slice(0,2),e=["ru","be","kk","uk","uz"].includes(t)?"ru":yf[t]?t:"en";return xf=yf[e],vf=e,typeof document!="undefined"&&(document.documentElement.lang=e),e}var bf=()=>vf;function j(r,t){var i,n;let e=(n=(i=xf[r])!=null?i:Eh[r])!=null?n:r;if(t)for(let s in t)e=e.replace(`{${s}}`,t[s]);return e}var Rh=["parcel","fare","hot","chain"],Ex={parcel:180,fare:220,hot:460,chain:520},Rx={parcel:"jobParcel",fare:"jobFare",hot:"jobHot",chain:"jobChain"},Cx={parcel:"box",fare:"person",hot:"bolt",chain:"flag"},Px=["juno1","juno2","juno3","juno4"],Ix={parcel:"junoParcel",fare:"junoFare",hot:"junoHot",chain:"junoChain"},Ul=class{constructor(t){this.g=t,this.world=t.world,this.job=null,this.field=new Float32Array(this.world.ncols*this.world.nrows)}routeLength(t,e,i,n){this.world.flowField(i,n,this.field);let s=this.world.nearestWalkCell(t,e),a=this.field[s];return a>=1e8?ri(t,e,i,n)*1.5:a*20}pickSpot(t,e,i,n,s=[]){let a=this.world.spots,o=null;for(let l=0;l<60;l++){let c=a[Math.floor(Ut()*a.length)],h=ri(c.x,c.y,t,e);if(!(h<i||h>n)&&!s.some(d=>ri(d.x,d.y,c.x,c.y)<500)){o=c;break}}if(!o){let l=-1;for(let c of a){let h=ri(c.x,c.y,t,e);h<=n&&h>l&&!s.some(d=>ri(d.x,d.y,c.x,c.y)<300)&&(l=h,o=c)}}return o||a[0]}chooseType(){let t=this.g.save.data;if(t.storyStep<Rh.length)return Rh[t.storyStep];let e=this.g.rank(),i=["parcel","parcel","fare","fare","fare"];e>=1&&i.push("hot","hot"),e>=2&&i.push("chain","chain");let n=i[Math.floor(Ut()*i.length)];return this.last2&&this.last2[0]===n&&this.last2[1]===n&&(n=i.find(s=>s!==n)||n),n}difficulty(){return St(this.g.save.data.jobs/24,0,1)}create(){let t=this.g,e=t.save.data,i=e.storyStep<Rh.length,n=this.chooseType();this.last2=[this.last2?this.last2[1]:null,n];let s=this.difficulty(),a=t.player.pos(),o=215+s*75,l=i?22:16-s*6,c=[],h=this.pickSpot(a.x,a.y,350,i&&e.storyStep===0?700:900);c.push({kind:n==="fare"?"board":"pickup",x:h.x,y:h.y,angle:h.angle});let u=[this.routeLength(a.x,a.y,h.x,h.y)],f=i?700:800+s*300,p=i?1200:1500+s*700;if(n==="chain"){let S=h,b=[h];for(let w=0;w<3;w++){let M=this.pickSpot(S.x,S.y,520,1e3,b);b.push(M),c.push({kind:"drop",x:M.x,y:M.y,angle:M.angle,chain:w+1}),u.push(this.routeLength(S.x,S.y,M.x,M.y)),S=M}}else{let S=this.pickSpot(h.x,h.y,f,p,[h]);c.push({kind:"drop",x:S.x,y:S.y,angle:S.angle}),u.push(this.routeLength(h.x,h.y,S.x,S.y))}let x=u.reduce((S,b)=>S+b,0),m;n==="chain"?m=u[0]/o+u[1]/o+l:m=x/o+l+(n==="hot"?45:0)+(n==="fare"?6:0);let g=t.rank(),_=Math.round((Ex[n]+x*.1)*(1+.12*g)/10)*10;return this.job={type:n,title:j(Rx[n]),icon:Cx[n],message:j(i?Px[e.storyStep]:Ix[n]),story:i,stages:c,legs:u,refSpeed:o,stage:0,time:Math.ceil(m),timeMax:Math.ceil(m),pay:_,style:0,comfort:1,passenger:null,carried:!1,extendUsed:!1,boardTimer:0,done:!1,lowTimeWarned:!1},n==="fare"&&this.spawnPassenger(),this.job}spawnPassenger(){let t=this.job,e=t.stages[0],i=-Math.sin(e.angle),n=Math.cos(e.angle),s=new xn(e.x+i*20,e.y+n*20,dr[Math.floor(Ut()*dr.length)],ys[1]);s.state="wait",s.keep=!0,s.ai={ring:0,s:0,dir:1,speed:40,returning:!1},s.angle=Math.atan2(-n,-i),this.g.traffic.peds.push(s),t.passenger=s}current(){return this.job}stageInfo(){let t=this.job;if(!t)return null;let e=t.stages[t.stage];if(!e)return null;let i,n=v.teal,s=t.icon;return t.type==="parcel"?i=e.kind==="pickup"?j("objPickParcel"):j("objDropParcel"):t.type==="fare"?e.kind==="board"?i=t.boardTimer>0?j("objBoarding"):this.g.player.car?j("objStopForFare"):j("objGetCar"):i=j("objDropFare"):t.type==="hot"?e.kind==="pickup"?i=j("objPickHot"):this.g.heat.stars>0?(i=j("objLoseHeat"),n=v.coral):i=j("objDropHot"):t.type==="chain"&&(i=e.kind==="pickup"?j("objPickParcel"):j("objChain",{n:e.chain,total:3})),e.kind==="drop"&&(s="flag"),{x:e.x,y:e.y,text:i,color:n,icon:s,kind:e.kind}}update(t){let e=this.job;if(!e||e.done)return null;let i=this.g;if(e.time-=t,e.time<=10&&!e.lowTimeWarned&&(e.lowTimeWarned=!0,i.ui.toast(j("hurryUp"),"danger")),e.time<=10&&e.time>0){let h=Math.ceil(e.time);h!==e._lastTick&&(e._lastTick=h,i.audio.tick(h<=5))}if(e.time<=0)return e.time=0,"timeup";let n=e.stages[e.stage],s=i.player.pos(),a=i.player.car,o=i.player.speed(),l=ri(s.x,s.y,n.x,n.y);if(n.kind==="board"){let h=e.passenger;if(e.boardTimer>0){if(e.boardTimer-=t,!a||a.speed>60)return e.boardTimer=0,h.state="wait",null;let d=a.x-h.x,u=a.y-h.y,f=Math.hypot(d,u)||1;if(h.move(d/f*70,u/f*70,t,10),f<26||e.boardTimer<=0){h.state="board",h.hidden=!0;let p=i.traffic.peds.indexOf(h);p>=0&&i.traffic.peds.splice(p,1),e.carried=!0,e.boardTimer=0,i.ui.hideQuickHint(),i.audio.door(),this.advance()}return null}return a&&!a.wrecked&&ri(a.x,a.y,h.x,h.y)<90&&a.speed<45&&(e.boardTimer=2.2,h.state="boarding"),null}if(l<46){if(n.kind==="drop"&&e.type==="hot"&&i.heat.stars>0)return null;let h=n.kind==="pickup"?260:150;if(o>h)return(!e._slowWarn||i.time-e._slowWarn>2)&&(e._slowWarn=i.time,i.fx.floater(s.x,s.y-30,"\u25BC",v.mist,22)),null;if(e.type==="fare"&&n.kind==="drop"){if(!a)return null;if(o>60)return(!e._stopWarn||i.time-e._stopWarn>2)&&(e._stopWarn=i.time,i.fx.floater(s.x,s.y-30,"\u25BC",v.mist,22)),null;this.dropPassenger()}if(n.kind==="pickup")e.carried=!0,i.audio.pickup(),i.fx.ring(n.x,n.y,v.teal,70),i.ui.toast(j("pickedUp"),"good"),i.ui.hideQuickHint(),e.type==="hot"&&i.heat.add(2.2,!0);else if(e.type==="chain"&&e.stage<e.stages.length-1){i.audio.pickup(),i.fx.ring(n.x,n.y,v.teal,70);let d=Math.ceil(e.legs[e.stage+1]/e.refSpeed+6);e.time+=d,i.ui.toast(`${j("stopReached")}  +${d}s`,"good")}return this.advance()}return null}dropPassenger(){let t=this.job,e=this.g.player.car,i=t.passenger;if(!i||!e)return;let n=-Math.sin(e.angle),s=Math.cos(e.angle);i.x=e.x+n*22,i.y=e.y+s*22,i.px=i.x,i.py=i.y,i.state="flee",i.fleeX=e.x,i.fleeY=e.y,i.timer=1.2,i.keep=!1,i.hidden=!1,this.g.traffic.peds.push(i),this.g.audio.door()}advance(){let t=this.job;return t.stage++,t.stage>=t.stages.length?(t.done=!0,"complete"):(this.g.refreshRoute(!0),null)}onImpact(t){let e=this.job;return!e||e.type!=="fare"||!e.carried||e.done?null:(e.comfort=Math.max(0,e.comfort-t),t>.04&&this.g.ui.toast(j("passengerHurt"),"warn",1.2),e.comfort<=0?"fareleft":null)}payout(){let t=this.job,e=Math.round(Math.max(0,t.time)*6),i=t.type==="fare"?Math.round(t.pay*.45*t.comfort):0;return{pay:t.pay,timeBonus:e,tip:i,style:t.style,total:t.pay+e+i+t.style}}clear(){let t=this.job;t&&t.passenger&&this.g.traffic.peds.indexOf(t.passenger)>=0&&(t.passenger.keep=!1,(t.passenger.state==="wait"||t.passenger.state==="boarding")&&(t.passenger.state="flee",t.passenger.timer=.05,t.passenger.fleeX=t.passenger.x+1,t.passenger.fleeY=t.passenger.y)),this.job=null}};var Mf="quayside-rush.save.v1",Jn={engine:{max:5,base:400,mult:1.75},grip:{max:5,base:350,mult:1.75},armor:{max:5,base:300,mult:1.75},cool:{max:3,base:600,mult:2}};function Bl(r,t){let e=Jn[r];return Math.round(e.base*Math.pow(e.mult,t)/50)*50}var Zn=[0,3,7,12,18,26];function wf(r){let t=0;for(let e=0;e<Zn.length;e++)r>=Zn[e]&&(t=e);return t}function Fl(){return{v:1,cash:0,jobs:0,best:0,totalEarned:0,upgrades:{engine:0,grip:0,armor:0,cool:0},settings:{music:!0,sfx:!0,touch:"auto"},seenHowTo:!1,storyStep:0}}var hr=(r,t,e=0,i=1e12)=>typeof r=="number"&&Number.isFinite(r)?Math.min(i,Math.max(e,r)):t,Ch=(r,t)=>typeof r=="boolean"?r:t;function Sf(r){let t=Fl();if(!r||typeof r!="object")return t;t.cash=Math.floor(hr(r.cash,0)),t.jobs=Math.floor(hr(r.jobs,0,0,1e6)),t.best=Math.floor(hr(r.best,0)),t.totalEarned=Math.floor(hr(r.totalEarned,0)),t.storyStep=Math.floor(hr(r.storyStep,0,0,10)),t.seenHowTo=Ch(r.seenHowTo,!1);let e=r.upgrades&&typeof r.upgrades=="object"?r.upgrades:{};for(let n of Object.keys(Jn))t.upgrades[n]=Math.floor(hr(e[n],0,0,Jn[n].max));let i=r.settings&&typeof r.settings=="object"?r.settings:{};return t.settings.music=Ch(i.music,!0),t.settings.sfx=Ch(i.sfx,!0),t.settings.touch=["auto","on","off"].includes(i.touch)?i.touch:"auto",t}function Lx(){let r=null,t=!0;try{let e="__qr_probe__";window.localStorage.setItem(e,"1"),window.localStorage.removeItem(e)}catch{t=!1}return{load(){if(!t)return Promise.resolve(r);try{return Promise.resolve(window.localStorage.getItem(Mf))}catch{return Promise.resolve(r)}},save(e){if(r=e,!t)return Promise.resolve();try{window.localStorage.setItem(Mf,e)}catch{}return Promise.resolve()}}}var Ol=class{constructor(t){this.adapter=t||Lx(),this.data=Fl(),this.pending=null}async load(){try{let t=await this.adapter.load();typeof t=="string"&&t.length?this.data=Sf(JSON.parse(t)):t&&typeof t=="object"&&(this.data=Sf(t))}catch{this.data=Fl()}return this.data}save(){this.pending||(this.pending=setTimeout(()=>{this.pending=null,this.flush()},120))}flush(){this.pending&&(clearTimeout(this.pending),this.pending=null);try{let t=this.adapter.save(JSON.stringify(this.data));t&&t.catch&&t.catch(()=>{})}catch{}}reset(){let t=this.data.settings;this.data=Fl(),this.data.settings=t,this.data.seenHowTo=!0,this.flush()}};var Tf=`/* Type: Sofia Sans Extra Condensed (display: tall harbor-signage letterforms) + Sofia Sans (body). One superfamily, Latin + Cyrillic, SIL OFL. */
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
.qr-root .tbtns { position: absolute; right: calc(var(--g) * 2); bottom: calc(var(--g) * 2); display: grid; grid-template-columns: auto auto; grid-template-rows: auto auto; gap: calc(var(--g) * 1.5); align-items: end; pointer-events: none; }
.qr-root .tbtn { pointer-events: auto; width: 4.75em; height: 4.75em; min-width: 56px; min-height: 56px; border-radius: 50%; display: grid; place-items: center; border: 2px solid var(--mist-14); background: rgba(15,18,32,.55); color: var(--mist); transition: transform .1s, background-color .1s; position: relative; }
.qr-root .tbtn .ico { width: 1.8em; height: 1.8em; }
.qr-root .tbtn span { position: absolute; bottom: -1.5em; font-size: .92em; color: var(--mist-70); white-space: nowrap; }
.qr-root .tbtn.is-down { transform: scale(.92); background: rgba(232,236,246,.2); }
.qr-root .tbtn.big { width: 6em; height: 6em; border-color: rgba(255,181,71,.6); color: var(--amber); }
.qr-root .tbtn.car { border-color: rgba(58,209,195,.6); color: var(--teal); }
.qr-root .tbtn.car.is-hot { background: rgba(58,209,195,.2); animation: qr-pop 1.2s var(--ease) infinite; }
.qr-root .tbtn.small { width: 3.75em; height: 3.75em; }
.qr-root.touch .hud-br { display: none; }
.qr-root.touch .hud-bl { left: auto; right: calc(var(--g) * 2); bottom: auto; top: 7.5em; }
.qr-root.touch .minimap { width: 8em; height: 8em; }
.qr-root.touch .prompt { display: none; }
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
}
`;var Ct=r=>String(r).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);function Ci(r){let t=document.createElement("template");return t.innerHTML=r.trim(),t.content.firstElementChild}var Af='<div class="logo" aria-label="Quayside Rush"><span class="l1">QUAYSIDE</span><span class="l2">RUSH</span><span class="route"><i></i><b></b></span></div>',zl=class{constructor(t,e){if(this.g=t,this.container=e,this.stack=[],this.hudCache={},this.toastTimers=[],this.isTouch=!1,!document.getElementById("qr-style")){let n=document.createElement("style");n.id="qr-style",n.textContent=Tf,document.head.appendChild(n)}let i=Ci('<div class="qr-root" role="application"></div>');this.root=i,e.appendChild(i),i.addEventListener("contextmenu",n=>n.preventDefault()),this.canvas=Ci('<canvas class="qr-view"></canvas>'),i.appendChild(this.canvas),this.buildLoading(),this.resizeObs=new ResizeObserver(()=>this.resize()),this.resizeObs.observe(e),window.addEventListener("resize",()=>this.resize()),i.addEventListener("pointerdown",n=>{n.pointerType==="touch"?this.setTouch(!0):n.pointerType==="mouse"&&this.setTouch(!1)}),window.addEventListener("keydown",n=>this.onKey(n)),window.matchMedia&&window.matchMedia("(pointer: coarse)").matches&&this.setTouch(!0)}async loadFonts(){if(!document.fonts||!document.fonts.load)return;let t="QUAYSIDE RUSH $0123 \u041F\u0440\u043E\u0433\u0440\u0435\u0432",e=[document.fonts.load('800 1em "QR Display"',t),document.fonts.load('900 1em "QR Display"',t),document.fonts.load('400 1em "QR Text"',t),document.fonts.load('700 1em "QR Text"',t)];await Promise.race([Promise.all(e).catch(()=>{}),new Promise(i=>setTimeout(i,2500))])}buildLoading(){let t=j(`tip${Math.floor(Math.random()*4)}`);this.loading=Ci(`<div class="screen loading is-open" aria-live="polite">
      ${Af}
      <div class="load-box">
        <div class="load-bar"><div class="load-fill"></div></div>
        <div class="load-meta xs"><span class="load-label">${Ct(j("loading"))}</span><span class="load-pct">0%</span></div>
      </div>
      <div class="load-tip xs">${Ct(t)}</div>
    </div>`),this.root.appendChild(this.loading)}setLoading(t){let e=Math.round(St(t,0,100));this.loading.querySelector(".load-fill").style.width=e+"%",this.loading.querySelector(".load-pct").textContent=e+"%"}applyLanguage(){this.loading.querySelector(".load-label").textContent=j("loading"),this.loading.querySelector(".load-tip").textContent=j(`tip${Math.floor(Math.random()*4)}`),this.buildAll()}buildAll(){this.built||(this.built=!0,this.buildHud(),this.buildTouch(),this.buildMenu(),this.dialogs={},this.root.appendChild(this.dialogs.pause=this.buildPause()),this.root.appendChild(this.dialogs.settings=this.buildSettings()),this.root.appendChild(this.dialogs.howto=this.buildHowTo()),this.root.appendChild(this.dialogs.workshop=this.buildWorkshop()),this.root.appendChild(this.dialogs.result=Ci('<div class="screen modal" role="dialog" aria-modal="true"><div class="panel dialog"></div></div>')),this.root.appendChild(this.dialogs.confirm=Ci('<div class="screen modal" role="alertdialog" aria-modal="true"><div class="panel dialog"></div></div>')),this.root.appendChild(this.loading),this.wireSounds(this.root))}wireSounds(t){t.addEventListener("pointerenter",e=>{if(e.pointerType!=="mouse")return;let i=e.target.closest&&e.target.closest(".btn, .switch, .seg button");i&&!i.disabled&&this.g.audio.hover()},!0)}btn(t,e,i="",n=""){return`<button type="button" class="btn ${i}" ${n}>${e?pe(e):""}<span>${Ct(t)}</span></button>`}bind(t,e,i,n="click"){let s=t.querySelector(e);s&&s.addEventListener("click",a=>{s.disabled||s.classList.contains("is-loading")||(this.g.audio.unlock(),n==="click"?this.g.audio.click():n==="back"&&this.g.audio.back(),i(a),this.g.state==="playing"&&!this.stack.length&&this.blurFocus())})}buildMenu(){this.menu=Ci(`<div class="screen menu">
      <div class="menu-col">
        ${Af}
        <p class="menu-tag">${Ct(j("tagline"))}</p>
        <div class="menu-actions">
          ${this.btn(j("play"),"play","btn-primary btn-lg pulse",'data-a="play"')}
          <div class="sub">
            ${this.btn(j("workshop"),"wrench","",'data-a="workshop"')}
            ${this.btn(j("howToPlay"),"help","",'data-a="howto"')}
            ${this.btn(j("settings"),"gear","",'data-a="settings"')}
          </div>
        </div>
      </div>
      <div class="panel menu-stats">
        <div class="stat"><span class="lbl">${Ct(j("cash"))}</span><b class="amber" data-s="cash"></b></div>
        <div class="stat"><span class="lbl">${Ct(j("jobs"))}</span><b data-s="jobs"></b></div>
        <div class="stat wide"><span class="lbl">${Ct(j("rank"))}</span><b class="teal" data-s="rank"></b><div class="rankbar"><i data-s="rankbar"></i></div></div>
        <div class="stat wide"><span class="lbl">${Ct(j("bestRun"))}</span><b data-s="best"></b></div>
      </div>
    </div>`),this.root.appendChild(this.menu),this.bind(this.menu,'[data-a="play"]',()=>this.g.play()),this.bind(this.menu,'[data-a="workshop"]',()=>this.showWorkshop()),this.bind(this.menu,'[data-a="howto"]',()=>this.open("howto")),this.bind(this.menu,'[data-a="settings"]',()=>this.open("settings"))}showMenu(){this.closeAll(),this.hideResult();let t=this.g.save.data,e=this.menu.querySelector('[data-a="play"] span');e.textContent=t.jobs>0?j("continue"):j("play"),this.menu.querySelector('[data-s="cash"]').textContent=Vi(t.cash),this.menu.querySelector('[data-s="jobs"]').textContent=String(t.jobs);let i=this.g.rank();this.menu.querySelector('[data-s="rank"]').textContent=`${i+1} \xB7 ${j("rank"+i)}`,this.menu.querySelector('[data-s="rankbar"]').style.width=Math.round(this.g.rankProgress()*100)+"%",this.menu.querySelector('[data-s="best"]').textContent=Vi(t.best),this.showHud(!1),this.loading.classList.contains("is-open")?(this.loading.classList.remove("is-open"),setTimeout(()=>this.menu.classList.add("is-open"),300)):this.menu.classList.add("is-open")}hideMenu(){this.menu.classList.remove("is-open")}buildHud(){this.hud=Ci(`<div class="hud" aria-hidden="true">
      <div class="hud-tl">
        <div class="pill cash">${pe("cash")}<span data-h="cash">$0</span></div>
        <div class="rankchip">${pe("rank")}<span>${Ct(j("rank"))}</span><b data-h="rank"></b></div>
        <div class="panel juno">${es("phone","solid")}<p data-h="juno"></p></div>
      </div>
      <div class="panel jobcard" data-h="jobcard">
        <div class="jico" data-h="jico"></div>
        <div class="jtxt">
          <div class="jtitle" data-h="jtitle"></div>
          <div class="jobj" data-h="jobj"></div>
          <div class="comfort" data-h="comfort" hidden><span>${Ct(j("comfort"))}</span><div class="bar"><i data-h="comfortbar"></i></div></div>
        </div>
        <div class="timer" data-h="timer">0:00</div>
      </div>
      <div class="hud-tr">
        <div class="pill heat" data-h="heat">
          <div class="heatbar" data-h="stars" aria-label="${Ct(j("heat"))}">${pe("beacon")}<div class="segs">${"<i></i>".repeat(5)}</div></div>
          <div class="hlabel" data-h="hlabel" hidden><span data-h="htext"></span><div class="hbar" data-h="hbar"><i data-h="hfill"></i></div></div>
        </div>
        <button type="button" class="btn icon-btn pe" data-a="pause" aria-label="${Ct(j("paused"))}">${pe("pause")}</button>
      </div>
      <div class="hud-bl">
        <canvas class="minimap" data-h="minimap"></canvas>
        <div class="carhp" data-h="carhp">${pe("car")}<div class="bar"><i data-h="hpbar"></i></div></div>
      </div>
      <div class="hud-br"><div class="speed"><span data-h="speed">0</span><small>KM/H</small></div></div>
      <div class="panel prompt" data-h="prompt"><span class="kbd">E</span><span data-h="ptext"></span></div>
      <div class="toasts" data-h="toasts"></div>
      <div class="panel hint" data-h="hint">
        <div class="hk kb"><span class="kbd dark">W</span><span class="kbd dark">A</span><span class="kbd dark">S</span><span class="kbd dark">D</span>${Ct(j("ctlDrive"))}</div>
        <div class="hk kb"><span class="kbd dark">Space</span>${Ct(j("ctlHandbrake"))}</div>
        <div class="hk kb"><span class="kbd dark">E</span>${Ct(j("ctlEnter"))}</div>
        <div class="hk tc">${pe("touch")}${Ct(j("ctlStick"))}</div>
        <div class="hk tc">${pe("drift")}${Ct(j("ctlPedals"))}</div>
        <button type="button" class="btn icon-btn pe" data-a="hint-x" aria-label="${Ct(j("gotIt"))}">${pe("close")}</button>
      </div>
    </div>`),this.root.appendChild(this.hud);let t=e=>this.hud.querySelector(`[data-h="${e}"]`);this.h={};for(let e of["cash","rank","juno","jobcard","jico","jtitle","jobj","comfort","comfortbar","timer","heat","stars","hlabel","htext","hbar","hfill","minimap","carhp","hpbar","speed","prompt","ptext","toasts","hint"])this.h[e]=t(e);this.h.starIcons=Array.from(this.h.stars.querySelectorAll(".segs i")),this.h.junoCard=this.hud.querySelector(".juno"),this.h.cashPill=this.hud.querySelector(".cash"),this.mctx=this.h.minimap.getContext("2d"),this.bind(this.hud,'[data-a="pause"]',()=>this.openPause()),this.bind(this.hud,'[data-a="hint-x"]',()=>this.hideQuickHint())}showHud(t){this.hud.classList.toggle("is-on",t),this.touchUi.classList.toggle("is-on",t),t||(this.hideQuickHint(),this.h.junoCard.classList.remove("is-on"),this.toast(null))}onJobStart(t){this.blurFocus(),this.h.jtitle.textContent=t.title,this.h.jico.innerHTML=es(t.icon,t.type==="hot"?"coral":""),this.h.comfort.hidden=t.type!=="fare",this.hudCache={}}setObjective(t,e){this.hudCache.obj!==t&&(this.hudCache.obj=t,this.h.jobj.textContent=t,this.h.jobj.classList.toggle("coral",e==="#ff4d6a"))}junoMessage(t){this.h.juno.textContent=t,this.h.junoCard.classList.add("is-on"),clearTimeout(this.junoTimer),this.junoTimer=setTimeout(()=>this.h.junoCard.classList.remove("is-on"),6e3)}bumpCash(){let t=this.h.cashPill;t.classList.remove("bump"),t.offsetWidth,t.classList.add("bump")}bumpHeat(){let t=this.h.heat;t.classList.remove("bump"),t.offsetWidth,t.classList.add("bump")}toast(t,e="",i=1.8){let n=this.h.toasts;if(t===null){n.innerHTML="";return}for(;n.children.length>=2;)n.firstElementChild.remove();let s=Ci(`<div class="toast ${e}"></div>`);s.textContent=t,n.appendChild(s),setTimeout(()=>s.classList.add("out"),i*1e3),setTimeout(()=>s.remove(),i*1e3+350)}setInteract(t){let e=!!t;this.h.prompt.classList.toggle("is-on",e),e&&(this.h.ptext.textContent=j(t)),this.carBtn&&(this.carBtn.classList.toggle("is-hot",t==="enterCar"||t==="stealCar"),this.carBtn.style.opacity=e?"1":".35")}showQuickHint(){this.h.hint.classList.add("is-on"),clearTimeout(this.hintTimer),this.hintTimer=setTimeout(()=>this.hideQuickHint(),14e3)}hideQuickHint(){this.h.hint.classList.remove("is-on")}onAnyInput(){}update(t){if(!this.built)return;let e=this.g,i=this.hudCache,n=(s,a,o)=>{i[s]!==a&&(i[s]=a,o(a))};if(e.state==="playing"||e.state==="result"){let s=e.save.data;n("cash",s.cash,p=>this.h.cash.textContent=Vi(p));let a=e.rank();n("rank",a,p=>this.h.rank.textContent=`${p+1} \xB7 ${j("rank"+p)}`);let o=e.jobs.current();if(o){let p=Math.ceil(o.time);n("timer",p,x=>{this.h.timer.textContent=qh(x),this.h.timer.classList.toggle("low",x<=10)}),o.type==="fare"&&n("comfort",Math.round(o.comfort*100),x=>{this.h.comfortbar.style.width=x+"%",this.h.comfortbar.style.backgroundColor=x<35?"#ff4d6a":x<65?"#ffb547":"#3ad1c3"})}let l=e.heat;n("stars",l.stars,p=>{this.h.starIcons.forEach((x,m)=>x.classList.toggle("on",m<p)),this.h.stars.classList.toggle("on",p>0)});let c="",h=0,d=!1;l.stars>0&&(l.bust>.05?(c=j("busting"),h=l.bust,d=!0):l.seen||(c=j("evading"),h=St(l.evade/l.evadeNeeded,0,1))),n("hlabel",c,p=>{this.h.hlabel.hidden=!p,this.h.htext.textContent=p}),n("hbust",d,p=>this.h.hbar.classList.toggle("bust",p)),n("hfrac",Math.round(h*50),p=>this.h.hfill.style.width=p*2+"%");let u=e.player.car,f=u?Math.round(u.healthFrac*100):-1;n("hp",f,p=>{this.h.carhp.style.visibility=p<0?"hidden":"visible",this.h.hpbar.style.width=Math.max(0,p)+"%",this.h.carhp.classList.toggle("low",p>=0&&p<30)}),n("speed",u?Math.round(u.speed*.36):0,p=>this.h.speed.textContent=String(p)),e.frameCount%2===0&&this.drawMinimap()}}drawMinimap(){let t=this.h.minimap,e=t.clientWidth||140,i=Math.min(2,window.devicePixelRatio||1);t.width!==Math.round(e*i)&&(t.width=Math.round(e*i),t.height=Math.round(e*i)),this.g.renderer.drawMinimap(this.mctx,e,this.g)}buildTouch(){this.touchUi=Ci(`<div class="touch-ui">
      <div class="stick-zone"><div class="stick"><div class="knob"></div></div></div>
      <div class="tbtns">
        <button type="button" class="tbtn small" data-t="horn" aria-label="${Ct(j("ctlHorn"))}">${pe("horn")}</button>
        <button type="button" class="tbtn car" data-t="enter" aria-label="${Ct(j("ctlEnter"))}">${pe("car")}</button>
        <button type="button" class="tbtn" data-t="brake" aria-label="brake">${pe("brake")}</button>
        <button type="button" class="tbtn big" data-t="drift" aria-label="${Ct(j("ctlHandbrake"))}">${pe("drift")}</button>
      </div>
    </div>`),this.root.appendChild(this.touchUi),this.carBtn=this.touchUi.querySelector('[data-t="enter"]');let t=()=>this.g.input,e=this.touchUi.querySelector(".stick-zone"),i=e.querySelector(".stick"),n=i.querySelector(".knob"),s=null,a=0,o=0,l=()=>i.clientWidth/2,c=()=>{i.style.left="",i.style.top="",i.style.bottom=""};e.addEventListener("pointerdown",u=>{if(s!==null)return;s=u.pointerId,e.setPointerCapture(s);let f=this.root.getBoundingClientRect();a=u.clientX-f.left,o=u.clientY-f.top,i.style.left=a+"px",i.style.top=o+"px",i.style.bottom="auto",i.classList.add("is-active");let p=t().touch;p.active=!0,p.stickX=p.stickY=p.mag=0,n.style.transform="",u.preventDefault()});let h=u=>{if(u.pointerId!==s)return;let f=this.root.getBoundingClientRect(),p=u.clientX-f.left-a,x=u.clientY-f.top-o,m=l(),g=Math.hypot(p,x);g>m&&(p=p/g*m,x=x/g*m),n.style.transform=`translate(${p}px, ${x}px)`;let _=t().touch;_.stickX=p/m,_.stickY=x/m,_.mag=Math.min(1,g/m),t().lastDevice="touch"},d=u=>{if(u.pointerId!==s)return;s=null,n.style.transform="",i.classList.remove("is-active"),c();let f=t().touch;f.stickX=f.stickY=f.mag=0};e.addEventListener("pointermove",h),e.addEventListener("pointerup",d),e.addEventListener("pointercancel",d);for(let u of this.touchUi.querySelectorAll(".tbtn")){let f=u.dataset.t,p=m=>{m.preventDefault(),u.setPointerCapture&&u.setPointerCapture(m.pointerId),u.classList.add("is-down");let g=t().touch;g.active=!0,f==="brake"?g.brake=!0:f==="drift"?g.drift=!0:t().press(f),this.g.audio.unlock()},x=()=>{u.classList.remove("is-down");let m=t().touch;f==="brake"&&(m.brake=!1),f==="drift"&&(m.drift=!1)};u.addEventListener("pointerdown",p),u.addEventListener("pointerup",x),u.addEventListener("pointercancel",x),u.addEventListener("lostpointercapture",x)}}setTouch(t){this.detectedTouch=t;let e=this.g.save?this.g.save.data.settings.touch:"auto",i=e==="on"?!0:e==="off"?!1:t;this.isTouch=i,this.root.classList.toggle("touch",i),this.g.input&&(this.g.input.touch.active=i)}open(t){let e=this.dialogs[t];t==="settings"&&this.refreshSettings(),this.stack.includes(t)||this.stack.push(t),e.classList.add("is-open"),setTimeout(()=>{if(this.isTouch)return;let i=e.querySelector(".btn-primary, .btn, .switch");i&&i.focus({preventScroll:!0})},30)}close(t){this.dialogs[t].classList.remove("is-open"),this.stack=this.stack.filter(i=>i!==t)}closeAll(){for(let t of[...this.stack])t!=="result"&&this.close(t)}back(){let t=this.stack[this.stack.length-1];return!t||t==="result"?!1:(this.g.audio.back(),t==="pause"?this.closePause():t==="workshop"?this.closeWorkshop():this.close(t),!0)}onKey(t){t.code!=="Escape"&&t.code!=="KeyP"||this.stack.length&&(t.code==="Escape"&&this.back(),t.preventDefault())}buildPause(){let t=Ci(`<div class="screen modal" role="dialog" aria-modal="true"><div class="panel dialog" style="width:min(24em,100%)">
      <div class="dialog-head"><h2 class="dialog-title">${Ct(j("paused"))}</h2></div>
      <div class="stack">
        ${this.btn(j("resume"),"play","btn-primary btn-lg",'data-a="resume"')}
        ${this.btn(j("settings"),"gear","",'data-a="settings"')}
        ${this.btn(j("howToPlay"),"help","",'data-a="howto"')}
        ${this.btn(j("mainMenu"),"home","",'data-a="menu"')}
      </div>
    </div></div>`);return this.bind(t,'[data-a="resume"]',()=>this.closePause()),this.bind(t,'[data-a="settings"]',()=>this.open("settings")),this.bind(t,'[data-a="howto"]',()=>this.open("howto")),this.bind(t,'[data-a="menu"]',()=>this.confirm(j("quitConfirmTitle"),j("quitConfirmBody"),j("leave"),()=>{this.close("pause"),this.g.toMenu()})),t}openPause(){this.g.state!=="playing"||this.stack.includes("pause")||(this.g.openPause(),this.open("pause"))}closePause(){this.closeAll(),this.blurFocus(),this.g.closePause()}blurFocus(){let t=document.activeElement;t&&t!==document.body&&this.root.contains(t)&&t.blur&&t.blur()}buildSettings(){let t=Ci(`<div class="screen modal" role="dialog" aria-modal="true"><div class="panel dialog">
      <div class="dialog-head"><h2 class="dialog-title">${Ct(j("settings"))}</h2>
        <button type="button" class="btn icon-btn" data-a="close" aria-label="${Ct(j("back"))}">${pe("close")}</button></div>
      <div>
        <div class="setting"><div class="lab">${pe("music")}<span>${Ct(j("music"))}</span></div><button type="button" class="switch" role="switch" data-s="music" aria-label="${Ct(j("music"))}"></button></div>
        <div class="setting"><div class="lab">${pe("speaker")}<span>${Ct(j("sfx"))}</span></div><button type="button" class="switch" role="switch" data-s="sfx" aria-label="${Ct(j("sfx"))}"></button></div>
        <div class="setting"><div class="lab">${pe("touch")}<span>${Ct(j("touchControls"))}</span></div>
          <div class="seg" data-s="touch">
            <button type="button" data-v="auto">${Ct(j("auto"))}</button><button type="button" data-v="on">${Ct(j("on"))}</button><button type="button" data-v="off">${Ct(j("off"))}</button>
          </div></div>
      </div>
      <div class="row">
        ${this.btn(j("controls"),"key","",'data-a="controls"')}
        ${this.btn(j("resetProgress"),"reset","btn-danger",'data-a="reset"')}
      </div>
      ${this.btn(j("back"),"back","btn-primary",'data-a="back"')}
    </div></div>`);this.bind(t,'[data-a="close"]',()=>this.close("settings"),"back"),this.bind(t,'[data-a="back"]',()=>this.close("settings"),"back"),this.bind(t,'[data-a="controls"]',()=>this.open("howto")),this.bind(t,'[data-a="reset"]',()=>this.confirm(j("resetConfirmTitle"),j("resetConfirmBody"),j("reset"),()=>{this.closeAll(),this.g.resetProgress()}));for(let e of["music","sfx"]){let i=t.querySelector(`[data-s="${e}"]`);i.addEventListener("click",()=>{let n=i.getAttribute("aria-checked")!=="true";this.g.audio.unlock(),this.g.setSetting(e,n),this.refreshSettings(),this.g.audio.click()})}for(let e of t.querySelectorAll('[data-s="touch"] button'))e.addEventListener("click",()=>{this.g.setSetting("touch",e.dataset.v),this.g.audio.click(),this.setTouch(!!this.detectedTouch),this.refreshSettings()});return t}refreshSettings(){let t=this.g.save.data.settings,e=this.dialogs.settings;e.querySelector('[data-s="music"]').setAttribute("aria-checked",String(!!t.music)),e.querySelector('[data-s="sfx"]').setAttribute("aria-checked",String(!!t.sfx));for(let i of e.querySelectorAll('[data-s="touch"] button'))i.setAttribute("aria-pressed",String(i.dataset.v===t.touch))}buildHowTo(){let t=(n,s,a)=>`<div class="step">${es(n,"amber")}<div><h3>${Ct(s)}</h3><p>${Ct(a)}</p></div></div>`,e=n=>`<span class="kbd dark">${Ct(n)}</span>`,i=Ci(`<div class="screen modal howto" role="dialog" aria-modal="true"><div class="panel dialog wide">
      <div class="dialog-head"><h2 class="dialog-title">${Ct(j("howToPlay"))}</h2>
        <button type="button" class="btn icon-btn" data-a="close" aria-label="${Ct(j("back"))}">${pe("close")}</button></div>
      <div class="steps">
        ${t("phone",j("howTo1Title"),j("howTo1"))}
        ${t("clock",j("howTo2Title"),j("howTo2"))}
        ${t("beacon",j("howTo3Title"),j("howTo3"))}
        ${t("drift",j("howTo4Title"),j("howTo4"))}
      </div>
      <div class="steps">
        <div class="stack">
          <h4>${Ct(j("keyboard"))}</h4>
          <div class="controls">
            <div class="keys">${e("W")}${e("A")}${e("S")}${e("D")}</div><span>${Ct(j("ctlDrive"))}</span>
            <div class="keys">${e("Space")}</div><span>${Ct(j("ctlHandbrake"))}</span>
            <div class="keys">${e("E")}</div><span>${Ct(j("ctlEnter"))}</span>
            <div class="keys">${e("H")}</div><span>${Ct(j("ctlHorn"))}</span>
            <div class="keys">${e("Esc")}</div><span>${Ct(j("ctlPause"))}</span>
          </div>
        </div>
        <div class="stack">
          <h4>${Ct(j("touch"))}</h4>
          <div class="controls">
            <div class="keys">${pe("touch")}</div><span>${Ct(j("ctlStick"))}</span>
            <div class="keys">${pe("drift")}${pe("brake")}</div><span>${Ct(j("ctlPedals"))}</span>
            <div class="keys">${pe("car")}</div><span>${Ct(j("ctlCarBtn"))}</span>
          </div>
        </div>
      </div>
      ${this.btn(j("gotIt"),"check","btn-primary",'data-a="ok"')}
    </div></div>`);return this.bind(i,'[data-a="close"]',()=>this.close("howto"),"back"),this.bind(i,'[data-a="ok"]',()=>this.close("howto")),i}buildWorkshop(){let t=Ci(`<div class="screen modal" role="dialog" aria-modal="true"><div class="panel dialog wide">
      <div class="dialog-head"><div><h2 class="dialog-title">${Ct(j("workshop"))}</h2><p class="dialog-sub">${Ct(j("workshopSub"))}</p></div>
        <div class="pill cash">${pe("cash")}<span data-w="cash"></span></div></div>
      <div class="shop" data-w="list"></div>
      ${this.btn(j("back"),"back","",'data-a="back"')}
    </div></div>`);return this.bind(t,'[data-a="back"]',()=>this.closeWorkshop(),"back"),t}showWorkshop(t){this.workshopClose=t||null,this.renderWorkshop(),this.open("workshop")}closeWorkshop(){this.close("workshop");let t=this.workshopClose;this.workshopClose=null,t&&t()}renderWorkshop(t){let e=this.dialogs.workshop,i=this.g.save.data;e.querySelector('[data-w="cash"]').textContent=Vi(i.cash);let n={engine:["engine","upEngine","upEngineDesc"],grip:["tire","upGrip","upGripDesc"],armor:["shield","upArmor","upArmorDesc"],cool:["snow","upCool","upCoolDesc"]},s=e.querySelector('[data-w="list"]');s.innerHTML=Object.keys(Jn).map(a=>{let o=Jn[a],l=i.upgrades[a],c=l>=o.max,h=c?0:Bl(a,l),d=i.cash>=h,[u,f,p]=n[a],x=Array.from({length:o.max},(g,_)=>`<i class="${_<l?"on":""}"></i>`).join(""),m=c?j("maxed"):`${j("buy")} \xB7 ${Vi(h)}`;return`<div class="up ${t===a?"just":""}">
          <div class="up-head">${es(u)}<div><h3>${Ct(j(f))}</h3><p>${Ct(j(p))}</p></div></div>
          <div class="pips">${x}</div>
          <button type="button" class="btn ${c?"":d?"btn-buy":""}" data-u="${a}" ${c||!d?'aria-disabled="true"':""}>${pe(c?"check":"wrench")}<span>${Ct(m)}</span></button>
        </div>`}).join("");for(let a of s.querySelectorAll("[data-u]"))a.addEventListener("click",()=>{let o=a.dataset.u;if(a.getAttribute("aria-disabled")==="true"){this.g.audio.denied(),a.animate([{transform:"translateX(-3px)"},{transform:"translateX(3px)"},{transform:"none"}],{duration:180});return}if(this.g.buyUpgrade(o)){this.renderWorkshop(o);let l=s.querySelector(`[data-u="${o}"]`);l&&!this.isTouch&&l.focus({preventScroll:!0})}})}confirm(t,e,i,n){let a=this.dialogs.confirm.querySelector(".dialog");a.style.width="min(26em,100%)",a.innerHTML=`<h2 class="dialog-title">${Ct(t)}</h2><p class="dialog-sub">${Ct(e)}</p>
      <div class="row">${this.btn(j("cancel"),"back","",'data-a="no"')}${this.btn(i,"check","btn-danger",'data-a="yes"')}</div>`,this.bind(a,'[data-a="no"]',()=>this.close("confirm"),"back"),this.bind(a,'[data-a="yes"]',()=>{this.close("confirm"),n()}),this.open("confirm")}showResult(t){if(!t)return;let e=this.dialogs.result,i=e.querySelector(".dialog");i.style.width="min(28em,100%)",this.hideQuickHint(),this.toast(null);let n=this.g.isRewardedAvailable();if(t.kind==="complete"){let s=t.pay,a=[[j("pay"),s.pay],[j("timeBonus"),s.timeBonus]];t.job.type==="fare"&&a.push([j("tip"),s.tip]),s.style>0&&a.push([j("styleBonus"),s.style]),i.innerHTML=`<div class="result-head">${es("check","solid lg")}
          <h2 class="dialog-title">${Ct(j("jobComplete"))}</h2><p class="dialog-sub">${Ct(t.job.title)}</p></div>
        <div class="lines">
          ${a.map(([o,l])=>`<div class="line"><span>${Ct(o)}</span><b data-v="${l}">$0</b></div>`).join("")}
          <div class="line total"><span>${Ct(j("total"))}</span><b data-v="${s.total}">$0</b></div>
        </div>
        ${t.rankUp?`<div class="rankup">${pe("rank")}<span>${Ct(j("rankUp"))} ${Ct(j("rank"+t.rank))}</span></div>`:""}
        <div class="row">${this.btn(j("workshop"),"wrench","",'data-a="shop"')}${this.btn(j("nextJob"),"next","btn-primary pulse",'data-a="next"')}</div>`,this.countUp(i),this.bind(i,'[data-a="next"]',()=>{this.hideResult(),this.g.continueFromResult("next")}),this.bind(i,'[data-a="shop"]',()=>{this.hideResult(),this.g.continueFromResult("workshop")})}else{let s={busted:[j("busted"),j("bustedBody",{cost:Vi(t.bail)}),"shield"],timeup:[j("timeUp"),j("timeUpBody"),"clock"],fareleft:[j("fareLeft"),j("fareLeftBody"),"person"]},[a,o,l]=s[t.kind],c="";n&&t.kind==="busted"&&t.bail>0&&(c=this.btn(j("watchAdLawyer"),"video","btn-reward btn-block",'data-a="reward" data-r="lawyer"')),n&&t.kind==="timeup"&&t.canExtend&&(c=this.btn(j("watchAdTime"),"video","btn-reward btn-block",'data-a="reward" data-r="extend"')),i.innerHTML=`<div class="result-head">${es(l,"coral lg")}
          <h2 class="dialog-title">${Ct(a)}</h2><p class="dialog-sub">${Ct(o)}</p></div>
        ${c}
        <div class="row">${this.btn(j("mainMenu"),"home","",'data-a="menu"')}${this.btn(t.kind==="busted"&&t.bail>0?j("payBail",{cost:Vi(t.bail)}):j("retry"),"next",c?"":"btn-primary pulse",'data-a="next"')}</div>`,this.bind(i,'[data-a="next"]',()=>{this.hideResult(),this.g.continueFromResult("next")}),this.bind(i,'[data-a="menu"]',()=>{t.kind==="busted"&&(this.g.save.data.cash-=t.bail||0,this.g.respawnAfterBust()),this.g.lastResult=null,this.hideResult(),this.g.toMenu()});let h=i.querySelector('[data-a="reward"]');h&&this.bind(i,'[data-a="reward"]',()=>this.g.rewardedFor(h.dataset.r,h))}this.stack.includes("result")||this.stack.push("result"),e.classList.add("is-open"),setTimeout(()=>{if(this.isTouch)return;let s=i.querySelector(".btn-primary, .btn-reward");s&&s.focus({preventScroll:!0})},60)}countUp(t){Array.from(t.querySelectorAll(".line")).forEach((i,n)=>{setTimeout(()=>{i.classList.add("is-on");let s=i.querySelector("b"),a=+s.dataset.v,o=performance.now(),l=420,c=h=>{let d=Math.min(1,(h-o)/l);s.textContent=Vi(a*(1-Math.pow(1-d,3))),d<1&&requestAnimationFrame(c)};requestAnimationFrame(c),this.g.audio.tick(!1),i.classList.contains("total")&&this.g.audio.cash(2)},260+n*220)})}hideResult(){this.dialogs.result.classList.remove("is-open"),this.stack=this.stack.filter(t=>t!=="result")}refreshAdButtons(){this.stack.includes("result")&&this.g.lastResult&&this.showResult(this.g.lastResult)}setButtonLoading(t,e){t.classList.toggle("is-loading",e);let i=t.querySelector("span");e?(t.dataset.label=i.textContent,i.textContent=j("adLoading"),t.querySelector(".ico").outerHTML=pe("reset")):t.dataset.label&&(i.textContent=t.dataset.label,t.querySelector(".ico").outerHTML=pe("video"))}resize(){let t=this.container.getBoundingClientRect(),e=Math.max(1,Math.round(t.width)),i=Math.max(1,Math.round(t.height)),n=St(Math.min(e/860,i/500)*16,12,18);if(this.root.style.fontSize=n.toFixed(2)+"px",this.g.renderer){let s=Math.min(2,window.devicePixelRatio||1);this.g.renderer.resize(e,i,s)}}get lang(){return bf()}};var Gl=1/60,Ef=5,Rf={preroll:r=>r(),interstitial:r=>r(),rewarded:(r,t)=>t&&t("unavailable"),isRewardedAvailable:()=>!1},Ih=class{constructor(t){this.g=t,this.ped=new xn(0,0,v.amber,ys[1]),this.ped.isPlayer=!0,this.car=null,this.ownCar=null,this.down=0,this.ejectTimer=0}pos(){return this.car||this.ped}vel(){let t=this.car||this.ped;return{x:t.vx,y:t.vy}}speed(){return this.car?this.car.speed:this.ped.speed}heading(){return this.car?this.car.angle:this.ped.angle}},Lh=class{constructor(t){this.g=t,this.reset()}reset(){this.value=0,this.stars=0,this.evade=0,this.seen=!1,this.bust=0,this.minLock=0}get evadeNeeded(){return 6.5-this.g.save.data.upgrades.cool*1.1}add(t,e){let i=this.stars;this.value=St(this.value+t,0,5),e&&(this.value=Math.max(this.value,2)),this.stars=Math.floor(this.value+1e-6),this.stars>i&&(this.evade=0,this.g.audio.heatUp(),this.g.ui.toast(j("heatUp"),"danger",1.4),this.g.ui.bumpHeat())}update(t){let e=this.g;if(this.stars===0)return this.value=Math.max(0,this.value-t*.04),this.bust=Math.max(0,this.bust-t),this.seen=!1,null;let i=e.player.pos(),n=!1,s=1/0;for(let l of e.traffic.cars){if(!l.isPolice||l.wrecked||l.ai.leaving)continue;let c=Math.hypot(l.x-i.x,l.y-i.y);s=Math.min(s,c),!n&&c<560&&e.world.lineOfSight(l.x,l.y,i.x,i.y)&&(n=!0)}this.seen=n,n?this.evade=Math.max(0,this.evade-t*3):(this.evade+=t,this.evade>=this.evadeNeeded&&(this.value=this.stars-1,this.stars=Math.max(0,this.stars-1),this.evade=this.stars>0?this.evadeNeeded*.45:0,this.stars===0&&(this.value=0,e.audio.heatLost(),e.ui.toast(j("heatLost"),"good"),e.emit("happyMoment",{reason:"heat_lost"})),e.ui.bumpHeat()));let a=!e.player.car,o=e.player.speed()<(a?90:55);return s<(a?70:80)&&o?this.bust+=t/(a?1.3:2.2):this.bust=Math.max(0,this.bust-t*.9),this.bust>=1?(this.bust=1,"busted"):null}},Vl=class{constructor(t,e={}){this.container=t,this.options=e,this.handlers={},this.state="boot",this.pauseReasons=new Set,this.time=0,this.simTime=0,this.acc=0,this.ads={...Rf},this.gameplayActive=!1,this.sessionStarted=!1,this.route=null,this.target=null,this.markers=[],this.raf=0,this.last=0,this.saveTimer=0,this.lastResult=null,this.interact=null,this.drift={t:0,off:0},this.frameCount=0,this.destroyed=!1}on(t,e){(this.handlers[t]||(this.handlers[t]=[])).push(e)}emit(t,e){let i=this.handlers[t];if(i)for(let n of i)try{n(e)}catch{}}setAdProvider(t){this.ads={...Rf,...t},this.ui&&this.ui.refreshAdButtons()}async load(){this.emit("loadStart"),this.ui=new zl(this,this.container);let t=e=>{this.ui.setLoading(e),this.emit("loadProgress",e)};t(2),await this.ui.loadFonts(),t(30),this.save=new Ol(this.options.storage),await this.save.load(),_f(this.options.language||navigator.language||"en"),this.ui.applyLanguage(),t(45),await Ph(),this.world=new pa,t(65),await Ph(),this.renderer=this.makeRenderer(),this.fx=new Nl,this.audio=new Dl,this.audio.musicOn=this.save.data.settings.music,this.audio.sfxOn=this.save.data.settings.sfx,this.options.muted&&(this.audio.externalMute=!0),this.input=new Il(this.container),this.input.onAnyInput=()=>this.ui.onAnyInput(),this.traffic=new ma(this),this.jobs=new Ul(this),this.heat=new Lh(this),this.player=new Ih(this),this.camera={x:0,y:0,zoom:1,view:{x0:0,y0:0,x1:1,y1:1},attract:0,shakeX:0,shakeY:0},t(80),await Ph();for(let e of Object.keys(_s))for(let i of e==="police"?[v.mist]:gs){let n=_s[e];bs(e,n.len,n.wid,i,{}),bs(e,n.len,n.wid,i,{wrecked:!0})}bs("coupe",_s.coupe.len,_s.coupe.wid,v.amber,{player:!0}),t(95),this.spawnAtGarage(),this.camera.x=this.world.garage.x,this.camera.y=this.world.garage.y,this.traffic.prime(),this.ui.resize(),this.bindLifecycle(),t(100),await new Promise(e=>setTimeout(e,250)),this.state="menu",this.ui.showMenu(),this.last=performance.now(),this.raf=requestAnimationFrame(e=>this.frame(e)),this.emit("loadComplete")}bindLifecycle(){let t=()=>{document.hidden?(this.pause("hidden"),this.state==="playing"&&!this.pauseReasons.has("user")&&this.ui.openPause(),this.save.flush()):(this.resume("hidden"),this.last=performance.now())};document.addEventListener("visibilitychange",t),window.addEventListener("pagehide",()=>this.save.flush());let e=()=>this.audio.unlock();this.container.addEventListener("pointerdown",e,{passive:!0}),window.addEventListener("keydown",e),this._unbind=()=>{document.removeEventListener("visibilitychange",t),this.container.removeEventListener("pointerdown",e),window.removeEventListener("keydown",e)}}pause(t){this.pauseReasons.add(t),this.syncPause()}resume(t){this.pauseReasons.delete(t),this.syncPause()}syncPause(){let t=this.pauseReasons.has("ad")||this.pauseReasons.has("platform")||this.pauseReasons.has("hidden");this.audio&&(this.audio.setSuspended(t),this.pauseReasons.size&&this.audio.silenceLoops()),this.input&&this.pauseReasons.size&&this.input.clear(),this.updateGameplayFlag()}updateGameplayFlag(){let t=this.state==="playing"&&this.pauseReasons.size===0;if(t===this.gameplayActive)return;this.gameplayActive=t;let e={state:this.state,reasons:[...this.pauseReasons],midLevel:this.state==="playing"};t?this.sessionStarted?this.emit("gameplayResume",e):(this.sessionStarted=!0,this.emit("gameplayStart",e)):this.emit("gameplayPause",e)}setState(t){this.state=t,this.updateGameplayFlag()}setExternalMute(t){this.audio?this.audio.setExternalMute(t):this.options.muted=t}rank(){return wf(this.save.data.jobs)}rankProgress(){let t=this.save.data.jobs,e=this.rank();return e>=Zn.length-1?1:(t-Zn[e])/(Zn[e+1]-Zn[e])}focusPoint(){return this.state==="menu"||this.state==="boot"?this.camera:this.player.pos()}applyMods(t){let e=this.save.data.upgrades;t.mods={power:1+.07*e.engine,grip:1+.07*e.grip,armor:1+.18*e.armor}}spawnAtGarage(){let t=this.world.garage,e=this.player;if(e.ownCar){let n=this.traffic.cars.indexOf(e.ownCar);n>=0&&this.traffic.cars.splice(n,1)}this.traffic.cars=this.traffic.cars.filter(n=>ri(n.x,n.y,t.carX,t.carY)>90);let i=new tn("coupe",t.carX,t.carY,t.carAngle,v.amber);i.driver="player",i.keep=!0,i.ai=null,this.applyMods(i),this.traffic.cars.push(i),e.ownCar=i,e.car=i,e.down=0,e.ejectTimer=0,e.ped.x=i.x,e.ped.y=i.y}give(t,e,i,n){if(t<=0)return;let s=this.save.data;s.cash+=t,s.totalEarned+=t;let a=this.jobs.current();a&&!a.done&&(a.style+=t),this.fx.floater(e,i-26,`${n} +${Vi(t)}`,v.amber,17),this.audio.cash(),this.ui.bumpCash(),this.dirty=!0}play(){this.state==="menu"&&(this.audio.unlock(),this.ui.hideMenu(),this.ads.preroll(()=>this.beginSession()))}beginSession(){this.heat.reset(),this.fx.reset(),this.ui.showHud(!0),this.startJob(),this.save.data.seenHowTo||(this.ui.showQuickHint(),this.save.data.seenHowTo=!0,this.save.save())}startJob(){this._jobStartAt=this.simTime;let t=this.jobs.create();this.setState("playing"),this.audio.intensity=.5,this.refreshRoute(!0),this.ui.junoMessage(t.message),this.ui.onJobStart(t),this.emit("levelStart",{level:this.save.data.jobs+1,type:t.type})}toMenu(){this.jobs.clear(),this.heat.reset();for(let t of this.traffic.cars)t.isPolice&&(t.ai.leaving=!0);this.route=null,this.target=null,this.markers=[],this.pauseReasons.delete("user"),this.setState("menu"),this.syncPause(),this.audio.intensity=0,this.ui.showHud(!1),this.ui.showMenu(),this.save.flush()}openPause(){this.state==="playing"&&this.pause("user")}closePause(){this.resume("user")}completeJob(){let t=this.jobs.current(),e=this.jobs.payout(),i=this.save.data,n=this.rank();i.cash+=e.pay+e.timeBonus+e.tip,i.totalEarned+=e.pay+e.timeBonus+e.tip,i.jobs+=1,i.storyStep<4&&(i.storyStep+=1);let s=e.total>i.best;s&&(i.best=e.total);let a=this.rank()>n;this.save.save(),this.audio.success(),a&&this.audio.rankUp();let o=this.player.pos();this.fx.confetti(o.x,o.y,50),this.fx.shake(.25),this.lastResult={kind:"complete",job:t,pay:e,rankUp:a,newBest:s,rank:this.rank()},this.emit("levelComplete",{level:i.jobs,type:t.type,payout:e.total,rankUp:a}),this.endJobCommon(),this.ui.showResult(this.lastResult),(a||s)&&this.emit("happyMoment",{reason:a?"rank_up":"best_payout"})}failJob(t){let e=this.jobs.current(),i=this.save.data,n=0;t==="busted"?(n=Math.min(i.cash,Math.round((150+i.cash*.12)/10)*10),this.audio.bustedHit(),this.fx.doFlash(v.coral,.35)):this.audio.fail(),this.lastResult={kind:t,job:e,bail:n,canExtend:t==="timeup"&&!e.extendUsed},this.emit("gameOver",{reason:t,level:i.jobs+1,type:e.type}),this.endJobCommon(),this.ui.showResult(this.lastResult)}endJobCommon(){this.setState("result"),this.audio.intensity=.2,this.audio.silenceLoops(),this.markers=[],this.route=null,this.target=null,this.input.clear()}continueFromResult(t){let e=this.lastResult;if(!e)return;let i=()=>{if(e.kind==="busted"&&(this.save.data.cash-=e.bail||0,this.respawnAfterBust()),this.jobs.clear(),this.save.save(),this.lastResult=null,t==="workshop"){this.ui.showWorkshop(()=>this.startJob());return}this.startJob()};this.save.data.jobs>2||e.kind!=="complete"?this.adBreak(e.kind==="complete"?"levelComplete":"gameOver",i):i()}respawnAfterBust(){this.heat.reset(),this.traffic.cars=this.traffic.cars.filter(e=>!e.isPolice),this.spawnAtGarage();let t=this.world.garage;this.camera.x=t.carX,this.camera.y=t.carY,this.fx.reset()}rewardedFor(t,e){let i=this.lastResult;i&&this.requestRewardedAd(()=>{if(t==="lawyer")i.bail=0,this.ui.toast(j("watchAdLawyer"),"good"),this.continueAfterReward();else if(t==="extend"){let n=this.jobs.current();n.extendUsed=!0,n.time=30,n.lowTimeWarned=!1,this.lastResult=null,this.ui.hideResult(),this.setState("playing"),this.audio.intensity=.5,this.refreshRoute(!0)}},()=>{this.ui.toast(j("adUnavailable"),"warn"),e&&this.ui.setButtonLoading(e,!1)},e)}continueAfterReward(){let t=this.lastResult;this.ui.hideResult(),t.kind==="busted"&&this.respawnAfterBust(),this.jobs.clear(),this.lastResult=null,this.save.save(),this.startJob()}adBreak(t,e){let i=!1,n=()=>{i||(i=!0,clearTimeout(s),this.resume("ad"),e())},s=setTimeout(n,45e3);this.pause("ad");try{this.ads.interstitial(n,t)}catch{n()}}isRewardedAvailable(){try{return!!this.ads.isRewardedAvailable()}catch{return!1}}requestRewardedAd(t,e,i){if(!this.isRewardedAvailable()){e&&e("unavailable");return}let n=!1;i&&this.ui.setButtonLoading(i,!0);let s=(o,l)=>{n||(n=!0,clearTimeout(a),this.resume("ad"),i&&this.ui.setButtonLoading(i,!1),o?t&&t():e&&e(l))},a=setTimeout(()=>s(!1,"timeout"),6e4);this.pause("ad");try{this.ads.rewarded(()=>s(!0),o=>s(!1,o))}catch(o){s(!1,o)}}buyUpgrade(t){let e=this.save.data,i=e.upgrades[t];if(i>=Jn[t].max)return!1;let n=Bl(t,i);return e.cash<n?(this.audio.denied(),!1):(e.cash-=n,e.upgrades[t]=i+1,this.save.save(),this.player.car&&this.applyMods(this.player.car),this.audio.cash(2),!0)}setSetting(t,e){let i=this.save.data.settings;i[t]=e,t==="music"&&this.audio.setMusic(e),t==="sfx"&&this.audio.setSfx(e),this.save.save()}resetProgress(){this.save.reset(),this.audio.setMusic(this.save.data.settings.music),this.audio.setSfx(this.save.data.settings.sfx),this.ui.showMenu()}makeRenderer(){if((this.options.renderer||(typeof location!="undefined"&&/[?&]renderer=2d/.test(location.search)?"2d":"3d"))!=="2d")try{let i=typeof matchMedia=="function"&&matchMedia("(pointer: coarse)").matches||(navigator.hardwareConcurrency||8)<=4;return new Pl(this.ui.canvas,this.world,{lowPower:i})}catch(e){let i=this.ui.canvas.cloneNode(!1);this.ui.canvas.replaceWith(i),this.ui.canvas=i,this.rendererError=String(e&&e.message||e)}return new Ms(this.ui.canvas,this.world)}frame(t){if(this.destroyed)return;this.raf=requestAnimationFrame(c=>this.frame(c));let e=(t-this.last)/1e3;this.last=t,e>0||(e=0),e=Math.min(e,.1);let i=this.pauseReasons.has("hidden")||this.pauseReasons.has("ad")||this.pauseReasons.has("platform");i||(this.time+=e);let n=(this.state==="playing"||this.state==="menu")&&this.pauseReasons.size===0;if(n){this.acc+=e;let c=0;for(;this.acc>=Gl&&c<Ef;)this.savePrev(),this.step(Gl),this.acc-=Gl,c++;c===Ef&&(this.acc=0)}else i||(this.fx.flash.a*=Math.exp(-6*e),this.fx.trauma=Math.max(0,this.fx.trauma-e*1.6));let s=n?this.acc/Gl:1;this.updateCamera(e,s),this.renderer.draw(this,s),this.frameCount++,this.ui.update(e);let o=this.player.car;this.audio.listener.x=this.camera.x,this.audio.listener.y=this.camera.y;let l=this.gameplayActive;this.audio.update(e,{inCar:l&&!!o&&!o.wrecked,throttle:o?Math.abs(o.throttle):0,speedFrac:o?St(o.speed/o.spec.maxSpeed,0,1):0,slip:o&&l&&o.slip>0?o.slip:0,sirenDist:l||this.state==="menu"?this.traffic.nearestPoliceDist(this.camera.x,this.camera.y):1/0}),l&&(this.audio.intensity=this.heat.stars>0?1:.5,this.saveTimer+=e,this.saveTimer>30&&this.dirty&&(this.saveTimer=0,this.dirty=!1,this.save.save())),this.input.endFrame()}savePrev(){for(let t of this.traffic.cars)t.savePrev();for(let t of this.traffic.peds)t.savePrev();this.player.ped.savePrev()}step(t){this.simTime+=t;let e=this.state==="playing";if(e&&this.controlPlayer(t),this.traffic.update(t),this.physics(t),this.fx.update(t),!e||this.state!=="playing")return;if(this.heat.update(t)==="busted"){this.failJob("busted");return}if(this.styleChecks(t),this.garageService(t),this.state!=="playing")return;let n=this.jobs.update(t);n==="complete"?this.completeJob():n==="timeup"&&this.failJob("timeup"),this.state==="playing"&&(this.routeTimer=(this.routeTimer||0)-t,this.routeTimer<=0&&this.refreshRoute(!1),this.updateInteract())}controlPlayer(t){let e=this.player,i=this.input.read();if(this.input.consume("pause")){this.ui.openPause();return}this.input.consume("horn")&&e.car&&(this.audio.playerHorn(),this.traffic.alarm(e.car.x,e.car.y,160));let n=this.input.consume("enter");if(e.car){let s=e.car;if(s.wrecked){s.throttle=0,s.steer=0,e.ejectTimer+=t,e.ejectTimer>.7&&this.exitCar(!0);return}if(n&&s.speed<120){this.exitCar(!1);return}if(i.absolute){let a=Qi(i.absolute.angle-s.angle),o=s.fwdSpeed<-5;s.steer=St((o?-a:a)*2.2,-1,1),s.throttle=i.throttle<0?-1:St(i.absolute.mag*1.15,0,1)*(Math.abs(a)>2.4&&s.speed>120?.3:1)}else s.steer=i.steer,s.throttle=i.throttle;s.handbrake=i.handbrake}else{let s=e.ped;e.down>0?(e.down-=t,s.move(0,0,t,4)):(s.move(i.mx*140,i.my*140,t,14),n&&this.tryEnterCar())}}nearestEnterable(){let t=this.player.ped,e=null,i=1/0;for(let n of this.traffic.cars){if(n.isPolice||n.wrecked)continue;let s=ri(n.x,n.y,t.x,t.y);s<n.len/2+22&&s<i&&n.speed<140&&(i=s,e=n)}return e}tryEnterCar(){let t=this.nearestEnterable();if(!t)return;let e=this.player;if(t.driver==="ai"){let i={x:-Math.sin(t.angle),y:Math.cos(t.angle)},n=this.traffic.addPed(t.x-i.x*24,t.y-i.y*24,0,0);n.state="flee",n.timer=2.5,n.fleeX=t.x,n.fleeY=t.y,this.heat.add(this.traffic.nearestPoliceDist(t.x,t.y)<700?1:.4)}t.parkedSpot&&(t.parkedSpot.car=null,t.parkedSpot=null),t.driver="player",t.ai=null,t.keep=!0,this.applyMods(t),e.car=t,this.audio.door(),this.ui.toast(null)}exitCar(t){let e=this.player,i=e.car;if(!i)return;let n={x:-Math.sin(i.angle),y:Math.cos(i.angle)},s=e.ped,a=[[i.x-n.x*(i.wid/2+12),i.y-n.y*(i.wid/2+12)],[i.x+n.x*(i.wid/2+12),i.y+n.y*(i.wid/2+12)],[i.x-Math.cos(i.angle)*(i.len/2+12),i.y-Math.sin(i.angle)*(i.len/2+12)],[i.x+Math.cos(i.angle)*(i.len/2+12),i.y+Math.sin(i.angle)*(i.len/2+12)]],o=a.find(([l,c])=>this.world.isFree(l,c,8));if(o||(o=a[0]),s.x=s.px=o[0],s.y=s.py=o[1],s.vx=i.vx*.3,s.vy=i.vy*.3,s.angle=i.angle,i.driver=null,i.throttle=0,i.steer=0,i.keep=i===e.ownCar,e.car=null,e.ejectTimer=0,this.audio.door(),t){this.ui.toast(j("carWrecked"),"danger",2.4);let l=this.jobs.current();l&&l.type==="fare"&&l.carried&&!l.done&&this.jobs.onImpact(1)==="fareleft"&&this.failJob("fareleft")}}updateInteract(){let t=this.player,e=null;if(t.car)t.car.speed<25&&!t.car.wrecked&&this.simTime-(this._jobStartAt||0)>6&&(e="exitCar");else{let i=this.nearestEnterable();i&&(e=i.driver==="ai"?"stealCar":"enterCar")}e!==this.interact&&(this.interact=e,this.ui.setInteract(e))}physics(t){let e=this.traffic.cars,i=this.player,n=this.state==="playing";for(let o of e){o.step(t),o.wrecked&&(o.wreckTime+=t,o.wreckTime<6&&this.traffic.inView(o.x,o.y)&&Math.random()<.3&&this.fx.smoke(o.x,o.y,0,-10,tt(v.slate,.6),8));let l=Yh(o,this.world);l>110&&this.onCarImpact(o,null,l,o._hitNx,o._hitNy),Number.isFinite(o.x)&&Number.isFinite(o.y)||(o.x=o.px,o.y=o.py,o.vx=o.vy=0)}for(let o=0;o<e.length;o++)for(let l=o+1;l<e.length;l++){let c=e[o],h=e[l],d=Jh(c,h);d>90&&this.onCarImpact(c,h,d)}let s=this.traffic.peds,a=i.car?s:s.concat([i.ped]);for(let o of a)if(o.state!=="board")for(let l of e){let c=Zh(o,l);if(!(c<0)){if(o.isPlayer){c>150&&i.down<=0&&(i.down=1.1,o.vx=l.vx*.5,o.vy=l.vy*.5,this.fx.shake(.4),this.audio.thud(o.x,o.y));continue}if(c>100&&o.state!=="down"&&(o.state="down",o.timer=2.2,o.vx=l.vx*.7,o.vy=l.vy*.7,o.angle=Math.atan2(l.vy,l.vx),this.audio.thud(o.x,o.y),l===i.car&&n&&(o._hitByPlayer||this.heat.add(.5),o._hitByPlayer=!0,this.fx.shake(.15),this.jobs.onImpact(.15)==="fareleft"))){this.failJob("fareleft");return}}}if(i.car)i.ped.x=i.car.x,i.ped.y=i.car.y;else{let o=this.world.resolveCircle(i.ped,i.ped.r)}}onCarImpact(t,e,i,n,s){let a=this.player,o=this.state==="playing",l=!!a.car&&(t===a.car||e===a.car),c=Math.max(0,(i-90)*.1),h=t.damage(c*(e?e.mass/t.mass:1)),d=e?e.damage(c*(t.mass/e.mass)):!1,u=e?(t.x+e.x)/2:t.x,f=e?(t.y+e.y)/2:t.y;if(this.traffic.inView(u,f,100)&&(i>160&&this.fx.sparks(u,f,n||(e?t.x-e.x:0),s||(e?t.y-e.y:0),Math.min(14,Math.round(i/40))),i>300&&this.fx.debris(u,f,t.color,5),this.audio.crash(i/600,u,f),i>200&&this.traffic.alarm(u,f,180)),!!o&&l){this.fx.shake(Math.min(.55,i/900)),i>380&&this.fx.doFlash(v.coral,.12),this.drift.t=0;let p=t===a.car?e:t;p&&p.isPolice&&a.car.speed>140&&a.car.speed>=p.speed*.8&&(p._ramCool||0)<this.simTime&&(p._ramCool=this.simTime+1,this.heat.add(.55)),p&&p.isPolice&&(t===a.car?d:h)&&this.heat.add(1),this.jobs.onImpact(i/2200)==="fareleft"&&this.failJob("fareleft")}}styleChecks(t){let i=this.player.car,n=this.drift;if(!i||i.wrecked){n.t=0;return}let s=i.speed>170&&i.slip>105;if(i.slip>95||i.braking&&i.speed>220){let a=Math.cos(i.angle),o=Math.sin(i.angle),l=i.x-a*i.len*.32,c=i.y-o*i.len*.32,h=-o*i.wid*.38,d=a*i.wid*.38;i._skid&&(this.fx.skid(i._skid[0],i._skid[1],l+h,c+d),this.fx.skid(i._skid[2],i._skid[3],l-h,c-d)),i._skid=[l+h,c+d,l-h,c-d],Math.random()<.5&&this.fx.smoke(l,c,-i.vx*.1,-i.vy*.1)}else i._skid=null;if(s)n.t+=t,n.off=0;else if(n.t>0&&(n.off+=t,n.off>.3)){if(n.t>.8){let a=Math.min(300,Math.round(n.t*30/5)*5);this.give(a,i.x,i.y,j("drift")),this.emit("happyMoment",{reason:"drift"})}n.t=0,n.off=0}if(i.speed>240)for(let a of this.traffic.cars){if(a===i||a.wrecked||(a._nm||0)>this.simTime)continue;let o=a.x-i.x,l=a.y-i.y,c=(a.len+i.len)/2+14;if(o*o+l*l>c*c)continue;let h=Math.hypot(o,l)-(a.wid+i.wid)/2,d=Math.hypot(a.vx-i.vx,a.vy-i.vy);h>2&&h<14&&d>230&&(a._nm=this.simTime+4,a._nmPending=this.simTime+.3,a._nmHp=a.health,a._nmMine=i.health)}for(let a of this.traffic.cars)!a._nmPending||a._nmPending>this.simTime||(a._nmPending=0,a.health===a._nmHp&&i.health===a._nmMine&&(this.give(25,i.x,i.y,j("nearMiss")),this.audio.whoosh()))}garageService(t){let e=this.world.garage,i=this.player,n=(s,a)=>Math.abs(s-e.carX)<60&&a>e.doorY&&a<e.y+60;if(i.car&&!i.car.wrecked&&n(i.car.x,i.car.y)&&i.car.speed<90&&i.car.health<i.car.maxHealth?(i.car.health=Math.min(i.car.maxHealth,i.car.health+i.car.maxHealth*.6*t),this._repairToast||(this._repairToast=!0,this.audio.pickup(),this.ui.toast("\u2714","good",.8))):this._repairToast=!1,!i.car&&n(i.ped.x,i.ped.y)){let s=i.ownCar;if((!s||s.wrecked||ri(s.x,s.y,e.carX,e.carY)>500)&&!this.traffic.cars.some(o=>o!==s&&ri(o.x,o.y,e.carX,e.carY)<50)&&ri(i.ped.x,i.ped.y,e.carX,e.carY)>40){if(s){let l=this.traffic.cars.indexOf(s);l>=0&&(s.wrecked||!this.traffic.inView(s.x,s.y))?this.traffic.cars.splice(l,1):s.keep=!1}let o=new tn("coupe",e.carX,e.carY,e.carAngle,v.amber);o.driver=null,o.keep=!0,this.traffic.cars.push(o),i.ownCar=o,this.fx.ring(e.carX,e.carY,v.amber,60)}}}refreshRoute(t){this.routeTimer=.3;let e=this.jobs.stageInfo();if(!e){this.route=null,this.target=null,this.markers=[];return}let i=this.jobs.current(),n=e.x,s=e.y;e.kind==="board"&&i.passenger&&(n=i.passenger.x,s=i.passenger.y),this.target={x:n,y:s,color:e.color},this.markers=[{x:n,y:s,r:e.kind==="board"?40:46,color:e.color,icon:e.icon}];let a=`${i.stage}|${Math.round(n)}|${Math.round(s)}`;(t||a!==this._fieldKey)&&(this._fieldKey=a,this.routeField=this.world.flowField(n,s,this.routeField));let o=this.player.pos(),l=this.world.tracePath(this.routeField,o.x,o.y,260),c=[{x:o.x,y:o.y}];for(let h=1;h<l.length-1;h++){let d=l[h-1],u=l[h],f=l[h+1];(u.x-d.x)*(f.y-u.y)-(u.y-d.y)*(f.x-u.x)!==0&&c.push(u)}l.length&&c.push(l[l.length-1]),c.push({x:n,y:s}),c.length>1&&ri(c[0].x,c[0].y,c[1].x,c[1].y)<30&&c.splice(1,1),this.route=c,this.ui.setObjective(e.text,e.color)}updateCamera(t,e){let i=this.camera,n=this.renderer.w,s=this.renderer.h,a=St(Math.min(n,s)/680,.5,1.8);if(this.state==="menu"||this.state==="boot"){let h=this.world.landmarks;i.attract+=t*.045;let d=Math.floor(i.attract)%h.length,u=h[d],f=h[(d+1)%h.length],p=i.attract%1,x=p*p*(3-2*p),m=ne(u.x,f.x,x),g=ne(u.y,f.y,x),_=_i(.8,t);i.x+=(m-i.x)*_,i.y+=(g-i.y)*_,i.zoom+=(a*.82-i.zoom)*_i(2,t)}else{let h=this.player,d=h.car||h.ped,u=ne(d.px,d.x,e),f=ne(d.py,d.y,e),p=h.car?.42:.2,x=d.vx*p,m=d.vy*p,g=Math.hypot(x,m);g>190&&(x*=190/g,m*=190/g),i.lx=(i.lx||0)+(x-(i.lx||0))*_i(2.5,t),i.ly=(i.ly||0)+(m-(i.ly||0))*_i(2.5,t);let _=u+i.lx,S=f+i.ly,b=_i(9,t);i.x+=(_-i.x)*b,i.y+=(S-i.y)*b;let w=h.car?St(h.car.speed/480,0,1):0,M=a*(1-.2*w)*(h.car?1:1.12);i.zoom+=(M-i.zoom)*_i(1.6,t)}let o=this.fx.shakeOffset(this.time);i.shakeX=o.x,i.shakeY=o.y;let l=n/2/i.zoom,c=s/2/i.zoom;i.view.x0=i.x-l,i.view.x1=i.x+l,i.view.y0=i.y-c,i.view.y1=i.y+c}destroy(){this.destroyed=!0,cancelAnimationFrame(this.raf),this._unbind&&this._unbind(),this.input&&this.input.destroy()}};function Ph(){return new Promise(r=>{let t=!1,e=()=>{t||(t=!0,r())};requestAnimationFrame(e),setTimeout(e,60)})}var Wt=null,Hl={},kh={value:null};function yn(r){return t=>{typeof t=="function"&&(Wt?Wt.on(r,t):(Hl[r]||(Hl[r]=[])).push(t))}}var Cf={version:"1.0.0",init(r,t={}){if(Wt)return Promise.resolve();let e=typeof r=="string"?document.querySelector(r):r;if(!e)return Promise.reject(new Error("Game container not found"));Wt=new Vl(e,t);for(let i in Hl)for(let n of Hl[i])Wt.on(i,n);return kh.value&&Wt.setAdProvider(kh.value),Wt.load()},onLoadStart:yn("loadStart"),onLoadProgress:yn("loadProgress"),onLoadComplete:yn("loadComplete"),onGameplayStart:yn("gameplayStart"),onGameplayPause:yn("gameplayPause"),onGameplayResume:yn("gameplayResume"),onLevelStart:yn("levelStart"),onLevelComplete:yn("levelComplete"),onGameOver:yn("gameOver"),onHappyMoment:yn("happyMoment"),setAdProvider(r){Wt?Wt.setAdProvider(r):kh.value=r},requestRewardedAd(r,t){if(!Wt){t&&t("not_ready");return}Wt.requestRewardedAd(r,t)},pause(r="platform"){Wt&&Wt.pause(r)},resume(r="platform"){Wt&&Wt.resume(r)},setMuted(r){Wt&&Wt.setExternalMute(!!r)},isGameplayActive(){return!!(Wt&&Wt.gameplayActive)}};typeof window!="undefined"&&(window.QuaysideRush=Cf);function Dx(){let r={},t=(e,i)=>{try{let n=i();r[e]={pass:!!n.pass,detail:n.detail}}catch(n){r[e]={pass:!1,detail:String(n&&n.message||n)}}};return t("booted",()=>({pass:!!Wt&&!!Wt.world&&!!Wt.renderer,detail:Wt?Wt.state:"no core"})),t("renderer",()=>{let e=Wt.renderer;return{pass:e.kind==="3d"?e.stats().triangles>0||Wt.frameCount<2:!0,detail:e.kind||"2d"+(Wt.rendererError?` (${Wt.rendererError})`:"")}}),t("cameraFinite",()=>{let e=Wt.camera;return{pass:[e.x,e.y,e.zoom,e.view.x0,e.view.x1,e.view.y0,e.view.y1].every(Number.isFinite)&&e.view.x1>e.view.x0&&e.view.y1>e.view.y0,detail:`${Math.round(e.x)},${Math.round(e.y)} z${e.zoom.toFixed(2)}`}}),t("playerFinite",()=>{let e=Wt.player.pos();return{pass:Number.isFinite(e.x)&&Number.isFinite(e.y),detail:`${Math.round(e.x)},${Math.round(e.y)}`}}),t("trafficFinite",()=>({pass:Wt.traffic.cars.filter(i=>!Number.isFinite(i.x)||!Number.isFinite(i.y)||!Number.isFinite(i.angle)).length===0,detail:`${Wt.traffic.cars.length} cars, ${Wt.traffic.peds.length} people`})),t("cityBuilt",()=>({pass:Wt.world.buildings.length>100&&Wt.world.buildings.every(e=>e.parts&&e.parts.length),detail:`${Wt.world.buildings.length} buildings`})),t("stateKnown",()=>({pass:["boot","menu","playing","paused","result"].includes(Wt.state)||typeof Wt.state=="string",detail:Wt.state})),r}typeof window!="undefined"&&(window.__omGame={getState:()=>Wt?{state:Wt.state,renderer:Wt.renderer?Wt.renderer.kind||"2d":null,frames:Wt.frameCount,stats:Wt.renderer&&Wt.renderer.stats?Wt.renderer.stats():null}:{state:"none"},runSelfTests:()=>Wt?Dx():{booted:{pass:!1,detail:"init() not called"}}});var HM=Cf;})();
