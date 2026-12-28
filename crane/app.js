/*! three.js: Copyright 2010-2026 three.js authors, MIT License (https://github.com/mrdoob/three.js/blob/dev/LICENSE)
 * fflate: Copyright (c) Arjun Barrett, MIT License (https://github.com/101arrowz/fflate/blob/master/LICENSE)
 * Zen Maru Gothic: Copyright 2021 The Zen Maru Gothic Project Authors, SIL Open Font License 1.1 (font-OFL.txt) */
function S0(n,t,e,i,s=0){let r=Array.isArray(s)?s[0]||0:s,o=Math.min(Math.abs(e)/2,Math.abs(i)/2,r);this.moveTo(n+o,t),this.arcTo(n+e,t,n+e,t+i,o),this.arcTo(n+e,t+i,n,t+i,o),this.arcTo(n,t+i,n,t,o),this.arcTo(n,t,n+e,t,o),this.closePath()}for(let n of[globalThis.CanvasRenderingContext2D,globalThis.Path2D])n&&!n.prototype.roundRect&&(n.prototype.roundRect=S0);var Rf=[{id:"kuma",name:"\u304F\u307E",r:.5},{id:"usagi",name:"\u3046\u3055\u304E",r:.46},{id:"neko",name:"\u306D\u3053",r:.46},{id:"penguin",name:"\u30DA\u30F3\u30AE\u30F3",r:.48},{id:"hiyoko",name:"\u3072\u3088\u3053",r:.42},{id:"kaeru",name:"\u304B\u3048\u308B",r:.45},{id:"buta",name:"\u3076\u305F",r:.5},{id:"panda",name:"\u30D1\u30F3\u30C0",r:.52},{id:"kitsune",name:"\u304D\u3064\u306D",r:.46},{id:"tako",name:"\u305F\u3053",r:.45},{id:"hitsuji",name:"\u3072\u3064\u3058",r:.5},{id:"lion",name:"\u30E9\u30A4\u30AA\u30F3",r:.54}],Cf=[{id:"kujira",name:"\u304F\u3058\u3089",r:.54},{id:"iruka",name:"\u3044\u308B\u304B",r:.48},{id:"kame",name:"\u304B\u3081",r:.46},{id:"fugu",name:"\u3075\u3050",r:.46},{id:"kurage",name:"\u304F\u3089\u3052",r:.44},{id:"kani",name:"\u304B\u306B",r:.46},{id:"azarashi",name:"\u3042\u3056\u3089\u3057",r:.5},{id:"same",name:"\u3055\u3081",r:.52}],If=[{id:"ame",name:"\u3042\u3081",r:.3},{id:"donut",name:"\u30C9\u30FC\u30CA\u30C4",r:.32},{id:"macaron",name:"\u30DE\u30AB\u30ED\u30F3",r:.3},{id:"purin",name:"\u30D7\u30EA\u30F3",r:.32},{id:"ichigo",name:"\u3044\u3061\u3054",r:.29},{id:"dango",name:"\u304A\u3060\u3093\u3054",r:.3},{id:"cookie",name:"\u30AF\u30C3\u30AD\u30FC",r:.31},{id:"cupcake",name:"\u30AB\u30C3\u30D7\u30B1\u30FC\u30AD",r:.33}],Pf=[{id:"j-jinta",name:"\u3058\u3093\u305F",r:.54},{id:"j-kidney",file:"kidney",name:"\u3058\u3093\u305E\u3046",r:.5},{id:"j-akita",file:"akita",name:"\u3042\u304D\u305F\u3044\u306C",r:.52},{id:"j-bear",file:"bear",name:"\u3084\u307E\u306E \u304F\u307E",r:.52},{id:"j-cat",file:"cat",name:"\u306E\u3089\u306D\u3053",r:.48},{id:"j-egret",file:"egret",name:"\u3057\u3089\u3055\u304E",r:.5},{id:"j-frog",file:"frog",name:"\u3042\u307E\u304C\u3048\u308B",r:.46},{id:"j-bird",file:"bird",name:"\u3053\u3068\u308A",r:.44},{id:"j-germ",file:"germ_normal",name:"\u30D0\u30A4\u304D\u3093",r:.48},{id:"j-salt",file:"salt",name:"\u3057\u304A\u306E \u304B\u305F\u307E\u308A",r:.48},{id:"j-poison",file:"poison",name:"\u3069\u304F",r:.46},{id:"j-germ2",file:"germ_fast",name:"\u306F\u3084\u3044 \u30D0\u30A4\u304D\u3093",r:.46},{id:"j-germ3",file:"germ_zigzag",name:"\u304F\u306D\u304F\u306D \u30D0\u30A4\u304D\u3093",r:.46},{id:"j-rock",file:"rock",name:"\u3044\u308F",r:.48},{id:"j-stump",file:"stump",name:"\u304D\u308A\u304B\u3076",r:.46},{id:"j-bush",file:"bush",name:"\u3057\u3052\u307F",r:.48}],b0=[{id:"cap-red",r:.45,color:16739166},{id:"cap-blue",r:.45,color:5941759},{id:"cap-green",r:.45,color:7327338},{id:"cap-yellow",r:.45,color:16764735},{id:"cap-purple",r:.45,color:11897584}],Lf=[{id:"ringo",name:"\u308A\u3093\u3054",r:.38},{id:"mikan",name:"\u307F\u304B\u3093",r:.36},{id:"suika",name:"\u3059\u3044\u304B",r:.44},{id:"momo",name:"\u3082\u3082",r:.38},{id:"budou",name:"\u3076\u3069\u3046",r:.38},{id:"lemon",name:"\u30EC\u30E2\u30F3",r:.35},{id:"tomato",name:"\u30C8\u30DE\u30C8",r:.36},{id:"nasu",name:"\u306A\u3059",r:.37},{id:"kabocha",name:"\u304B\u307C\u3061\u3083",r:.42},{id:"melon",name:"\u30E1\u30ED\u30F3",r:.42},{id:"kuri",name:"\u304F\u308A",r:.35},{id:"kinoko",name:"\u304D\u306E\u3053",r:.37}],Df=[{id:"en-takoyaki",name:"\u305F\u3053\u3084\u304D",r:.5},{id:"en-taiyaki",name:"\u305F\u3044\u3084\u304D",r:.5},{id:"en-wataame",name:"\u308F\u305F\u3042\u3081",r:.5},{id:"en-ringoame",name:"\u308A\u3093\u3054\u3042\u3081",r:.5},{id:"en-kakigori",name:"\u304B\u304D\u3054\u304A\u308A",r:.5},{id:"en-ramune",name:"\u30E9\u30E0\u30CD",r:.5},{id:"en-yoyo",name:"\u307F\u305A\u30E8\u30FC\u30E8\u30FC",r:.5},{id:"en-kingyo",name:"\u304D\u3093\u304E\u3087",r:.5},{id:"en-kazaguruma",name:"\u304B\u3056\u3050\u308B\u307E",r:.5},{id:"en-omen",name:"\u304D\u3064\u306D\u306E \u304A\u3081\u3093",r:.5},{id:"en-uchiwa",name:"\u3046\u3061\u308F",r:.5},{id:"en-taiko",name:"\u305F\u3044\u3053",r:.5}],E0={id:"tama",r:.24},Sa=(n,t,e,i=!1)=>({id:n,name:t,img:e,rare:i,r:.5}),pn=(n,t,e,i=!1)=>Sa(n,t,`../assets/${e}.webp`,i),T0=["\u30EA\u30E5\u30C3\u30AF\u306E \u3072\u3088\u3053","\u30B9\u30AB\u30FC\u30D5\u306E \u3046\u3055\u304E","\u3069\u3093\u3050\u308A\u306E \u308A\u3059","\u3072\u3053\u3046\u3057\u306E \u3053\u3068\u308A","\u30B9\u30AB\u30FC\u30D5\u306E \u304D\u3064\u306D","\u3059\u305A\u306E \u3084\u304E","\u30E9\u30F3\u30BF\u30F3\u306E \u3075\u304F\u308D\u3046","\u304D\u3093\u306E \u3053\u308A\u3085\u3046"],w0=["\u30C9\u30F3\u30B0\u30EA\u30F3","\u30B9\u30DF\u30DD\u30BF","\u30BD\u30ED\u30D0\u30FC\u30C9","\u30C1\u30E7\u30A6\u30C9\u30ED\u30F3","\u30AB\u30AF\u30AB\u30AF\u30AC\u30CB","\u30E8\u30E0\u30BE\u30FC","\u30BC\u30F3\u30DE\u30A4\u30ED","\u30D5\u30AF\u30ED\u30CF\u30AB\u30BB","\u30AF\u30EA\u30B9\u30BF\u30ED\u30F3","\u30D5\u30C7\u30AE\u30C4\u30CD","\u30DB\u30B7\u30C9\u30E9\u30F3","\u30DD\u30F3\u30DD\u30B3\u30E0\u30B7\u30E3"],A0=["\u30AD\u30F3\u30B0\u30C9\u30F3\u30B0\u30EA\u30F3","\u30B4\u30ED\u30B4\u30ED\u30C3\u30AF","\u30AD\u30CE\u30B3\u30C0\u30A4\u30AA\u30A6","\u30AF\u30DE\u30E8\u30ED\u30A4","\u30E2\u30AF\u30E2\u30AF\u30E9\u30A4","\u30AA\u30A6\u30B4\u30F3\u30EA\u30E5\u30A6"],R0=[...T0.map((n,t)=>pn(`st-n${t+1}`,n,`nakama-${t+1}`)),...w0.map((n,t)=>pn(`st-m${t+1}`,n,`enemy-g${(t>>1)+1}-${t%2?"kanji":"math"}`)),...A0.map((n,t)=>pn(`st-b${t+1}`,n,`boss-g${t+1}`,!0)),pn("st-h11","\u305F\u3073\u306E \u3075\u304F","hero-p1-1"),pn("st-h12","\u3042\u304A\u3044 \u30DE\u30F3\u30C8","hero-p1-2"),pn("st-h13","\u304E\u3093\u306E \u3088\u308D\u3044","hero-p1-3"),pn("st-h14","\u304D\u3093\u306E \u3088\u308D\u3044","hero-p1-4",!0),pn("st-h21","\u30D4\u30F3\u30AF\u306E \u30B1\u30FC\u30D7","hero-p2-1"),pn("st-h22","\u307E\u307B\u3046\u3064\u304B\u3044","hero-p2-2"),pn("st-h23","\u307F\u3069\u308A\u306E \u30C9\u30EC\u30B9","hero-p2-3"),pn("st-h24","\u304D\u3093\u306E \u30C9\u30EC\u30B9","hero-p2-4",!0),pn("st-chest1","\u305F\u304B\u3089\u3070\u3053","chest-closed"),pn("st-chest2","\u3072\u3089\u3044\u305F \u305F\u304B\u3089\u3070\u3053","chest-open",!0),pn("st-medal1","\u3069\u3046\u306E \u30E1\u30C0\u30EB","medal-bronze"),pn("st-medal2","\u304E\u3093\u306E \u30E1\u30C0\u30EB","medal-silver"),pn("st-medal3","\u304D\u3093\u306E \u30E1\u30C0\u30EB","medal-gold"),pn("st-medal4","\u30DE\u30B9\u30BF\u30FC\u306E \u30E1\u30C0\u30EB","medal-mastered",!0),pn("st-shard","\u3072\u304B\u308B \u304B\u3051\u3089","shard")],Nf=[["yukibo","\u3086\u304D\u307C\u3046"],["yukiusa","\u3086\u304D\u3046\u3055"],["fubukimaru","\u3075\u3076\u304D\u307E\u308B"],["chochinmaru","\u3061\u3087\u3046\u3061\u3093\u307E\u308B"],["nebutaro","\u306D\u3076\u305F\u308D\u3046"],["bondenkun","\u307C\u3093\u3067\u3093\u304F\u3093"],["kokeshimaru","\u3053\u3051\u3057\u307E\u308B"],["yakisoban","\u3084\u304D\u305D\u3070\u3093"],["iburin","\u3044\u3076\u308A\u3093"],["hatahatan","\u306F\u305F\u306F\u305F\u3093"],["kiritanpon","\u304D\u308A\u305F\u3093\u307D\u3093"],["zundamaru","\u305A\u3093\u3060\u307E\u308B"],["ringoro","\u308A\u3093\u3054\u308D\u3046"],["sakuranbou","\u3055\u304F\u3089\u3093\u307C\u3046"],["akitan","\u3042\u304D\u305F\u3093"],["chokaigan","\u3061\u3087\u3046\u304B\u3044\u304C\u3093"],["shirakamin","\u3057\u3089\u304B\u307F\u3093"],["inaniwan","\u3044\u306A\u306B\u308F\u3093"],["namahagen","\u306A\u307E\u306F\u3052\u3093"],["tazukohime","\u305F\u3064\u3053\u308A\u3093"]],Uf=[...Nf.map(([n,t])=>Sa(`th-${n}`,t,null)),...Nf.map(([n,t])=>Sa(`th2-${n}`,`\u3057\u3093\u304B ${t}`,null,!0))],Ff=[["bench","\u30D9\u30F3\u30C1"],["bicycle","\u3058\u3066\u3093\u3057\u3083"],["bridge","\u306F\u3057"],["busstop","\u30D0\u30B9\u3066\u3044"],["fence","\u3055\u304F"],["flowerbed","\u304B\u3060\u3093"],["house_farm","\u3042\u304B\u3044 \u3084\u306D\u306E \u3044\u3048"],["house_flat","\u304B\u308F\u3089\u306E \u3044\u3048"],["house_gable","\u3057\u308D\u3044 \u3044\u3048"],["house_kura","\u304F\u3089"],["house_shop","\u304A\u307F\u305B"],["iris","\u3042\u3084\u3081"],["keitruck","\u3051\u3044\u30C8\u30E9"],["kuro","\u30AF\u30ED"],["lamp","\u304C\u3044\u3068\u3046"],["lm_brewery","\u3055\u304B\u3050\u3089"],["lm_clinic","\u30AF\u30EA\u30CB\u30C3\u30AF"],["lm_nursery","\u307B\u3044\u304F\u3048\u3093"],["lm_pharmacy","\u304F\u3059\u308A\u3084\u3055\u3093"],["lm_restaurant","\u3057\u3087\u304F\u3069\u3046"],["lm_school","\u304C\u3063\u3053\u3046"],["pole","\u3067\u3093\u3061\u3085\u3046"],["postbox","\u30DD\u30B9\u30C8"],["scarecrow","\u304B\u304B\u3057"],["slide","\u3059\u3079\u308A\u3060\u3044"],["stones","\u3044\u3057"],["swing","\u3076\u3089\u3093\u3053"],["torii","\u3068\u308A\u3044"],["train","\u3067\u3093\u3057\u3083"],["tree_apple","\u308A\u3093\u3054\u306E \u304D"],["tree_pine","\u307E\u3064\u306E \u304D"],["tree_poplar","\u30DD\u30D7\u30E9"],["tree_round","\u307E\u308B\u3044 \u304D"],["tree_willow","\u3084\u306A\u304E"],["waterwheel","\u3059\u3044\u3057\u3083"]].map(([n,t])=>Sa(`tw-${n}`,t,null,n==="kuro"||n==="train")),qi={mode:"grab",control:"free",multi:1},ye=[{...qi,id:"animal",rate:.4,ceil:3,name:"\u3069\u3046\u3076\u3064\u306E \u3060\u3044",sign:"\u3069\u3046\u3076\u3064\u30AF\u30EC\u30FC\u30F3",kind:"\u3064\u304B\u3080",note:"3\u307C\u3093\u306E \u3064\u3081\u3067 \u3064\u304B\u3080",need:0,fill:11,restockAt:4,restockN:7,balls:Rf,items:Rf,face:"kuma",theme:{base:"#f08f80",roof:"#5cc3b8",wall:"#fff0c4",mark:"#ffd98a",floor:"#c9ecdd",dot:"#b3e0cd"}},{...qi,id:"tako",rate:.3,ceil:4,name:"\u305F\u3053\u3084\u304D\u306E \u3060\u3044",sign:"\u305F\u3053\u3084\u304D\u30AF\u30EC\u30FC\u30F3",kind:"\u304A\u3068\u3059",note:"\u304D\u3093\u306E \u3042\u306A\u306B \u305F\u307E\u3092 \u3044\u308C\u308B",need:3,mode:"tako",balls:[E0,...Df],items:Df,face:"en-takoyaki",theme:{base:"#e2574c",roof:"#3b4a6b",wall:"#fff1d6",mark:"#ffd7a1",floor:"#4a4f58",dot:"#565c66"}},{...qi,id:"sea",rate:.35,ceil:4,name:"\u3046\u307F\u306E \u3060\u3044",sign:"\u3046\u307F\u306E\u30AF\u30EC\u30FC\u30F3",kind:"2\u30DC\u30BF\u30F3",note:"\u30DC\u30BF\u30F3 2\u3064\u3067 \u3046\u3054\u304B\u3059",need:6,control:"two",fill:10,restockAt:4,restockN:6,balls:Cf,items:Cf,face:"kujira",theme:{base:"#4f9fd8",roof:"#2f6fb0",wall:"#d4efff",mark:"#aadcf7",floor:"#f6e7bd",dot:"#ecd9a2"}},{...qi,id:"sweets",rate:.3,ceil:4,name:"\u304A\u304B\u3057\u306E \u3060\u3044",sign:"\u304A\u304B\u3057\u3059\u304F\u3044",kind:"\u3059\u304F\u3046",note:"\u3044\u3061\u3069\u306B 3\u3053\u307E\u3067 \u3059\u304F\u3048\u308B",need:12,multi:3,fill:26,restockAt:8,restockN:16,balls:If,items:If,face:"donut",theme:{base:"#f7a6c4",roof:"#a9785a",wall:"#fff3f7",mark:"#ffd0e0",floor:"#fff6d8",dot:"#ffe7a8"}},{...qi,id:"fruit",rate:.3,ceil:4,name:"\u3084\u304A\u3084\u306E \u3060\u3044",sign:"\u304A\u3057\u3060\u3057\u30AF\u30EC\u30FC\u30F3",kind:"\u304A\u3057\u3060\u3059",note:"\u3044\u305F\u3067 \u304A\u3057\u3066 \u3042\u306A\u3078 \u304A\u3068\u3059",need:19,mode:"push",noFence:!0,fill:12,restockAt:5,restockN:7,balls:Lf,items:Lf,face:"ringo",theme:{base:"#e8743b",roof:"#5aa845",wall:"#fff5dc",mark:"#ffe0a3",floor:"#e7f3c6",dot:"#d2e6a0"}},{...qi,id:"tohoku",rate:.3,ceil:5,name:"\u3068\u3046\u307B\u304F\u306E \u3060\u3044",sign:"\u30D5\u30C3\u30AF\u30AF\u30EC\u30FC\u30F3",kind:"\u3072\u3063\u304B\u3051\u308B",note:"\u308F\u3063\u304B\u306B \u30D5\u30C3\u30AF\u3092 \u3072\u3063\u304B\u3051\u308B",need:28,mode:"hook",control:"two",balls:Uf,items:Uf,face:"th-akitan",theme:{base:"#d9534f",roof:"#2e5d8a",wall:"#fdf3e3",mark:"#f6d9b0",floor:"#e9eef7",dot:"#d3dcee"}},{...qi,id:"town",rate:.3,ceil:5,name:"\u307E\u3061\u306E \u3060\u3044",sign:"\u3072\u3082\u304D\u308A\u30AF\u30EC\u30FC\u30F3",kind:"\u3072\u3082\u3092 \u304D\u308B",note:"\u306F\u3055\u307F\u3067 \u3072\u3082\u3092 \u304D\u3063\u3066 \u304A\u3068\u3059",need:42,mode:"cut",control:"one",pit:!0,balls:Ff,items:Ff,face:"tw-kuro",theme:{base:"#3f9c8f",roof:"#e9b13a",wall:"#eefaf3",mark:"#c7ecd9",floor:"#e6dccb",dot:"#d6c9b3"}},{...qi,id:"capsule",rate:.3,ceil:5,name:"\u30AB\u30D7\u30BB\u30EB\u306E \u3060\u3044",sign:"\u30AB\u30D7\u30BB\u30EB\u30AF\u30EC\u30FC\u30F3",kind:"\u3064\u304B\u3080",note:"\u306A\u304B\u307F\u306F \u3042\u3051\u3066\u306E \u304A\u305F\u306E\u3057\u307F",need:60,fill:12,restockAt:4,restockN:8,balls:b0,items:R0,capsule:!0,face:"cap-red",theme:{base:"#8f7be0",roof:"#ffcf3f",wall:"#efeaff",mark:"#d6ccff",floor:"#dff3ff",dot:"#c5e6fb"}},{...qi,id:"jinta",rate:.2,ceil:6,name:"\u3058\u3093\u305F\u306E \u3060\u3044",sign:"\u3058\u3093\u305F\u30AF\u30EC\u30FC\u30F3",kind:"\u3064\u304B\u3080",note:"\u304B\u305F\u3061\u304C \u3044\u308D\u3044\u308D\u3002\u3080\u305A\u304B\u3057\u3044",need:85,fill:10,restockAt:4,restockN:6,balls:Pf,items:Pf,face:"j-jinta",theme:{base:"#6fbf73",roof:"#f39a3d",wall:"#f1fbe6",mark:"#cfeab0",floor:"#e8f6ff",dot:"#cfe8f7"}}],li=Object.fromEntries(ye.map(n=>[n.id,n])),Yi=ye.flatMap(n=>n.items),mn=Object.fromEntries(Yi.map(n=>[n.id,n])),C0=ye.flatMap(n=>n.balls),nh=Object.fromEntries(C0.map(n=>[n.id,n]));function Of(n,t){let e=li.capsule,i=t()<.12?e.items.filter(o=>o.rare):e.items.filter(o=>!o.rare),s=i.filter(o=>!n.has(o.id)),r=s.length&&t()<.75?s:i;return r[Math.floor(t()*r.length)]}var pt={X:3,Z:2.2,HX:-1.3,HZ:.5,HB:.55,TOP:4.3,MINX:-2.6,MAXX:2.6,MINZ:-1.8,MAXZ:1.8,HOMEX:-2.15,HOMEZ:1.35},an=1/120,sh=-14,Bf=2.3,I0=2.8,P0=2.6,ih=2.5,Wf=.3,L0=.72,D0=.2,N0=.75,hr=.58,ba=.75,rh=.42,Xf=3.75,qf=-.3,kf=.24,Yf=1,U0=.44,F0=2.6,O0=1.5,zf=[.12,.2],ur={R:.3,WIN:3,PRIZE:{x:0,y:2.1,z:-1.75}},Zn=Array.from({length:24},(n,t)=>({x:-2.25+t%6*.9,z:-1.45+Math.floor(t/6)*.98})),Zf=.85,B0=.75;function k0(n){if(n.mode==="hook"){let t=[];for(let e=0;e<5;e+=1)t.push({x:-1.75+e*1.08,y:2.15,z:-1.25});for(let e=0;e<4;e+=1)t.push({x:-.8+e*1.08,y:1.2,z:.2});return t}return n.mode==="cut"?Array.from({length:5},(t,e)=>({x:-1.6+e*1.02,y:1.85,z:qf-.12})):[]}var oh=n=>n.mode==="cut"?{x:pt.MINX,z:qf}:{x:pt.HOMEX,z:pt.HOMEZ};function lh(n){let t=n>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function $f(n=1,t=[],e=ye[0],i=0){let s={cfg:e,rng:lh(n),balls:[],nextId:1,owned:new Set(t),claw:{x:oh(e).x,z:oh(e).z,y:e.mode==="cut"?Xf:pt.TOP,open:e.mode==="tako"?0:1,state:"move",t:0,held:[],liftFrom:0,carryFrom:0,vx:0,vz:0},events:[],time:0};return s.slots=k0(e),s.pusher=null,s.tako=null,e.mode==="tako"?(s.tako={wins:[],prize:null,path:null},Kf(s),jf(s)):s.slots.length?nd(s):(ed(s,e.fill),H0(s,4)),s.events.length=0,s.miss=i,s.strong=!1,s}function z0(n){let t=n.cfg.rate;n.tako&&Ea(n.tako.wins,n.claw.x,n.claw.z).d>B0&&(t/=2),n.strong=n.miss>=n.cfg.ceil-1||n.rng()<t,n.miss+=1}var Jf=n=>.08+n.rng()*.45;function H0(n,t){let e=Math.round(t/an);for(let i=0;i<3;i+=1){for(let r=0;r<e;r+=1)id(n);let s=n.balls.filter(r=>r.gone);if(!s.length)break;s.forEach((r,o)=>{r.gone=!1,Qf(n,r,o)})}n.balls=n.balls.filter(i=>!i.gone)}function Ea(n,t,e){let i=null;for(let s of n){let r=Math.hypot(Zn[s].x-t,Zn[s].z-e);(!i||r<i.d)&&(i={i:s,d:r})}return i}function Kf(n){let t=[];for(;t.length<ur.WIN;){let r=Math.floor(n.rng()*Zn.length),o=Zn[r];(!t.length||Ea(t,o.x,o.z).d>1.5)&&t.push(r)}let e=n.cfg.items,i=e.filter(r=>!n.owned.has(r.id)&&r.id!==n.tako.prize),s=i.length&&n.rng()<.75?i:e;n.tako.wins=t,n.tako.prize=s[Math.floor(n.rng()*s.length)].id}function jf(n){let t=n.claw,e=td(n,n.cfg.balls[0]);Object.assign(e,{held:!0,x:t.x,y:t.y-Zf,z:t.z})}function G0(n){let t=n.balls[0],{wins:e}=n.tako,s=Ea(e,t.x,t.z).i;n.strong||(s=Zn.map((h,u)=>({i:u,d:Math.hypot(h.x-t.x,h.z-t.z)})).filter(h=>!e.includes(h.i)).sort((h,u)=>h.d-u.d)[Math.floor(n.rng()*6)].i);let r=Zn[s],o=4+Math.floor(n.rng()*2),a=[],l={x:t.x,y:t.y,z:t.z};for(let c=0;c<=o;c+=1){let h=c===o,u=c/o,f=h?0:.75*(1-u*.5),d={x:Math.min(2.6,Math.max(-2.6,t.x+(r.x-t.x)*u+(c?(n.rng()-.5)*2*f:0))),y:h?.05:t.r,z:Math.min(1.8,Math.max(-1.8,t.z+(r.z-t.z)*u+(c?(n.rng()-.5)*2*f:0)))},m=c?1.25*.62**(c-1):0;a.push({from:l,to:d,up:m,T:c?2*Math.sqrt(2*m/-sh):Math.sqrt(2*(l.y-d.y)/-sh)}),l=d}n.tako.path={list:a,k:0,t:0,goal:s}}function V0(n){let t=n.tako.path,e=n.balls[0],i=t.list[t.k];t.t+=an;let s=Math.min(1,t.t/i.T);return e.x=i.from.x+(i.to.x-i.from.x)*s,e.z=i.from.z+(i.to.z-i.from.z)*s,e.y=t.k?i.from.y+(i.to.y-i.from.y)*s+4*i.up*s*(1-s):i.from.y+(i.to.y-i.from.y)*s*s,s<1?!1:(t.k+=1,t.t=0,n.events.push({type:"bounce",n:t.k}),t.k>=t.list.length)}function W0(n){let t=n.cfg.balls;if(n.slots.length&&t.some(r=>r.rare)){let r=n.rng()<.2;t=t.filter(o=>!!o.rare===r)}let e=new Set(n.balls.filter(r=>!r.gone).map(r=>r.kind)),i=t.filter(r=>!n.owned.has(r.id)&&!e.has(r.id)),s=t.filter(r=>!e.has(r.id));return i.length&&n.rng()<.7?i[Math.floor(n.rng()*i.length)]:s.length&&n.rng()<.6?s[Math.floor(n.rng()*s.length)]:t[Math.floor(n.rng()*t.length)]}function Qf(n,t,e){for(let i=0;i<20&&(t.x=-pt.X+t.r+n.rng()*(2*pt.X-2*t.r),t.z=-pt.Z+t.r+n.rng()*(2*pt.Z-2*t.r),t.x<pt.HX+.9&&t.z>pt.HZ-.9);i+=1);t.y=1.4+e%12*.75,t.vx=t.vy=t.vz=0}var ch=n=>td(n,W0(n));function td(n,t){let e={id:n.nextId,kind:t.id,r:t.r,x:0,y:0,z:0,vx:0,vy:0,vz:0,held:!1,gone:!1,touch:!1,hang:!1,slot:-1,from:-1,slipped:!1,slipAt:null,ox:0,oz:0};return n.nextId+=1,n.balls.push(e),e}function ed(n,t){for(let e=0;e<t;e+=1)Qf(n,ch(n),e)}var X0=n=>n.balls.filter(t=>!t.gone&&t.x>pt.HX&&t.z>pt.HZ+t.r*.5).length;function q0(n,t){for(let e=0;e<t;e+=1){let i=ch(n);i.x=pt.HX+1+e*1.1+n.rng()*.3,i.z=pt.HZ+i.r+n.rng()*(pt.Z-pt.HZ-2*i.r),i.y=1.6+e*.6}}function nd(n){let t=0;return n.slots.forEach((e,i)=>{if(n.balls.some(r=>r.hang&&r.slot===i))return;let s=ch(n);Object.assign(s,{x:e.x,y:e.y,z:e.z,hang:!0,slot:i}),t+=1}),t}function Hf(n,t,e,i,s){let r=Math.min(Math.max(n.y,-3),pt.HB),o,a;t==="x"?(o=e,a=Math.min(Math.max(n.z,i),s)):(a=e,o=Math.min(Math.max(n.x,i),s));let l=n.x-o,c=n.y-r,h=n.z-a,u=Math.hypot(l,c,h);if(u>=n.r)return;u<1e-6&&(l=t==="x"?1:0,h=t==="x"?0:-1,c=0,u=1);let f=l/u,d=c/u,m=h/u,S=n.r-u;n.x+=f*S,n.y+=d*S,n.z+=m*S;let v=n.vx*f+n.vy*d+n.vz*m;v<0&&(n.vx-=1.2*v*f,n.vy-=1.2*v*d,n.vz-=1.2*v*m),n.touch=!0}function id(n){let t=n.balls;for(let e of t)e.gone||e.held||e.hang||(e.touch=!1,e.vy+=sh*an,e.x+=e.vx*an,e.y+=e.vy*an,e.z+=e.vz*an);for(let e=0;e<3;e+=1){for(let i=0;i<t.length;i+=1){let s=t[i];if(!(s.gone||s.held||s.hang))for(let r=i+1;r<t.length;r+=1){let o=t[r];if(o.gone||o.held||o.hang)continue;let a=o.x-s.x,l=o.y-s.y,c=o.z-s.z,h=s.r+o.r,u=a*a+l*l+c*c;if(u>=h*h||u<1e-9)continue;let f=Math.sqrt(u),d=a/f,m=l/f,S=c/f,v=(h-f)*.5;s.x-=d*v,s.y-=m*v,s.z-=S*v,o.x+=d*v,o.y+=m*v,o.z+=S*v;let x=o.vx-s.vx,_=o.vy-s.vy,R=o.vz-s.vz,A=x*d+_*m+R*S;if(A<0){let L=-.575*A;s.vx-=L*d,s.vy-=L*m,s.vz-=L*S,o.vx+=L*d,o.vy+=L*m,o.vz+=L*S}s.touch=o.touch=!0}}for(let i of t){if(i.gone||i.held||i.hang)continue;let s=n.pusher;if(s){let o=i.x-s.x,a=i.y-s.y,l=i.z-s.z,c=i.r+s.r,h=Math.hypot(o,a,l);if(h<c){Math.hypot(o,l)<.05&&(o=-.05);let u=Math.hypot(o,l),f=c-h+.002;i.x+=o/u*f,i.z+=l/u*f;let d=((i.vx-s.vx)*o+i.vz*l)/u;d<0&&(i.vx-=d*o/u,i.vz-=d*l/u),i.touch=!0}}n.cfg.noFence||Hf(i,"x",pt.HX,pt.HZ,pt.Z),Hf(i,"z",pt.HZ,-pt.X,pt.HX),!(n.cfg.pit||i.x<pt.HX&&i.z>pt.HZ)&&i.y<i.r&&(i.y=i.r,i.vy<0&&(i.vy=i.vy<-1.5?-i.vy*.25:0),i.vx*=.985,i.vz*=.985,i.touch=!0),i.x<-pt.X+i.r?(i.x=-pt.X+i.r,i.vx<0&&(i.vx*=-.3)):i.x>pt.X-i.r&&(i.x=pt.X-i.r,i.vx>0&&(i.vx*=-.3)),i.z<-pt.Z+i.r?(i.z=-pt.Z+i.r,i.vz<0&&(i.vz*=-.3)):i.z>pt.Z-i.r&&(i.z=pt.Z-i.r,i.vz>0&&(i.vz*=-.3))}}for(let e of t){if(e.gone||e.held||e.hang)continue;let i=e.touch?.985:.999;e.vx*=i,e.vy*=i,e.vz*=i,e.touch&&Math.hypot(e.vx,e.vy,e.vz)<.06&&(e.vx=e.vy=e.vz=0),e.y<-1.4&&(e.gone=!0,n.miss=0,n.events.push({type:"win",kind:e.kind,id:e.id}))}}function hh(n){let t=n.claw;if(n.cfg.mode==="push")return Yf;if(n.cfg.mode==="cut")return Xf;if(n.cfg.mode==="tako")return pt.TOP;if(n.cfg.mode==="hook"){let i=uh(n,s=>Math.hypot(s.x-t.x,s.z-t.z));return i&&i.d<rh*2?i.b.y+hr+ba:1.6}let e=L0;for(let i of n.balls){if(i.gone||i.held||i.hang)continue;let s=Math.hypot(i.x-t.x,i.z-t.z);s<i.r*.85&&(e=Math.max(e,i.y+Math.sqrt(i.r*i.r-s*s)+Wf))}return e}function uh(n,t){let e=null;for(let i of n.balls){if(!i.hang)continue;let s=t(i);(!e||s<e.d)&&(e={b:i,d:s})}return e}function Y0(n){let t=n.claw,e=uh(n,s=>Math.hypot(s.x-t.x,s.z-t.z));if(!e||e.d>=rh*2)return n.events.push({type:"empty"});if(e.d>=rh)return n.events.push({type:"miss",kind:e.b.kind});let i=e.b;i.hang=!1,i.from=i.slot,i.slot=-1,i.held=!0,i.slipAt=n.strong?null:Jf(n),i.ox=i.oz=0,t.held.push(i.id),n.events.push({type:"grab",kind:i.kind,n:1,secure:n.strong})}function Z0(n){let t=n.claw,e=uh(n,i=>Math.abs(i.x-t.x));if(!e||e.d>=kf*2)return n.events.push({type:"empty"});if(e.d>=kf)return n.events.push({type:"miss",kind:e.b.kind});if(!n.strong)return n.events.push({type:"dull",kind:e.b.kind});e.b.hang=!1,e.b.slot=-1,n.events.push({type:"cut",kind:e.b.kind})}function $0(n){let t=n.claw,e=n.cfg.multi>1,i=[];for(let r of n.balls){if(r.gone||r.y<t.y-1.35||r.y>t.y+.2)continue;let o=Math.hypot(r.x-t.x,r.z-t.z),a=e?N0:1.1*r.r;o<a+.25&&i.push({b:r,d:o,q:1-o/a})}if(i.sort((r,o)=>r.d-o.d),!i.length){n.events.push({type:"empty"});return}let s=i.slice(0,n.cfg.multi).filter(r=>r.q>=D0);if(!s.length){let{b:r,d:o}=i[0],a=o||1;r.vx+=(r.x-t.x)/a*1.3,r.vz+=(r.z-t.z)/a*1.3,r.vy+=1.2,n.events.push({type:"miss",kind:r.kind});return}for(let{b:r}of s)r.held=!0,r.vx=r.vy=r.vz=0,r.slipAt=n.strong?null:Jf(n),r.ox=(r.x-t.x)*(e?.6:0),r.oz=(r.z-t.z)*(e?.6:0),t.held.push(r.id);n.events.push({type:"grab",kind:s[0].b.kind,n:s.length,secure:n.strong})}var ah=n=>n.claw.held.map(t=>n.balls.find(e=>e.id===t)).filter(Boolean);function sd(n,t,e){let i=n.claw;t.held=!1,t.slipAt=null,t.slipped=e,t.vx=e?i.vx*.3:0,t.vz=e?i.vz*.3:0,t.vy=0,i.held=i.held.filter(s=>s!==t.id),n.events.push({type:e?"slip":"release",kind:t.kind})}function J0(n){for(let t of n.balls){if(!t.slipped||t.gone||t.held||(t.slipped=!1,t.y<t.r*.5||t.x<pt.HX&&t.z>pt.HZ))continue;let e=n.slots[t.from];Object.assign(t,{x:e.x,y:e.y,z:e.z,vx:0,vy:0,vz:0,hang:!0,slot:t.from})}}function Gf(n,t){for(let e of ah(n))e.slipAt!==null&&t>=e.slipAt&&sd(n,e,!0)}function Vf(n){let t=n.claw;Object.assign(n.balls[0],{x:t.x,y:t.y-Zf,z:t.z})}function K0(n,t){let e=n.claw,i=n.cfg.mode,s=oh(n.cfg);if(e.vx=e.vz=0,e.t+=an,e.state==="move"){let o=t.dx||0,a=t.dz||0,l=Math.hypot(o,a);l>1&&(o/=l,a/=l),e.vx=o*Bf,e.vz=a*Bf,e.x=Math.min(pt.MAXX,Math.max(pt.MINX,e.x+e.vx*an)),i==="cut"?(e.vz=0,e.z=s.z):e.z=Math.min(pt.MAXZ,Math.max(pt.MINZ,e.z+e.vz*an)),t.grab&&(z0(n),e.state=i==="cut"?"snip":i==="tako"?"tako":"down",e.dropped=!1,e.t=0,n.events.push({type:"down"}))}else if(e.state==="tako"){if(e.open=Math.min(1,e.t/.25),e.t<.25)return Vf(n);if(e.dropped||(e.dropped=!0,G0(n)),n.tako.path){if(V0(n)){let{goal:a}=n.tako.path,l=Zn[a];if(n.tako.path=null,n.tako.wins.includes(a))n.miss=0,n.tako.won=!0,n.events.push({type:"win",kind:n.tako.prize,id:n.balls[0].id});else{let c=Ea(n.tako.wins,l.x,l.z).d<1.4;n.events.push({type:c?"near":"out"})}e.doneAt=e.t}}else e.t>e.doneAt+1.1&&(n.balls.length=0,n.tako.won&&Kf(n),n.tako.won=!1,jf(n),e.open=0,e.state="move",e.t=0);return}else if(e.state==="snip")e.open=e.t<.35?Math.max(0,1-e.t/.35):Math.min(1,(e.t-.35)/.3),e.t>=.35&&!e.cutDone&&(e.cutDone=!0,Z0(n)),e.t>=1.3&&(e.cutDone=!1,e.state="carry",e.t=0,e.carryFrom=Math.hypot(s.x-e.x,s.z-e.z));else if(e.state==="down"){let o=hh(n);e.y-=I0*an,e.y<=o&&(e.y=o,e.t=0,i==="push"?(e.state="push",e.pushTo=Math.max(pt.MINX,e.x-F0*(n.strong?1:zf[0]+zf[1]*n.rng())),n.events.push({type:"push"})):e.state="close")}else if(e.state==="push")e.vx=-O0,e.x+=e.vx*an,e.x<=e.pushTo&&(e.x=e.pushTo,e.vx=0,e.state="up",e.t=0,e.liftFrom=e.y);else if(e.state==="close")e.open=Math.max(0,1-e.t/.4),e.t>=.4&&(i==="hook"?Y0(n):$0(n),e.state="up",e.t=0,e.liftFrom=e.y);else if(e.state==="up"){e.y=Math.min(pt.TOP,e.y+P0*an);let o=pt.TOP-e.liftFrom||1;Gf(n,(e.y-e.liftFrom)/o*.35),e.y>=pt.TOP&&(e.state="carry",e.t=0,e.carryFrom=Math.hypot(s.x-e.x,s.z-e.z))}else if(e.state==="carry"){let o=s.x-e.x,a=s.z-e.z,l=Math.hypot(o,a),c=ih*an;l<=c?(e.x=s.x,e.z=s.z,e.state="release",e.t=0):(e.vx=o/l*ih,e.vz=a/l*ih,e.x+=e.vx*an,e.z+=e.vz*an,Gf(n,.35+(1-l/(e.carryFrom||1))*.65))}else if(e.state==="release"){if(e.open=Math.min(1,e.t/.3),e.t>=.3){for(let o of ah(n))sd(n,o,!1);e.held=[],e.state="rest",e.t=0}}else e.state==="rest"&&e.t>=.7&&(e.state="move",e.t=0,n.slots.length?(J0(n),nd(n)):n.balls.filter(a=>!a.gone).length<=n.cfg.restockAt?(ed(n,n.cfg.restockN),n.events.push({type:"restock"})):n.cfg.mode==="push"&&X0(n)<2&&(q0(n,3),n.events.push({type:"restock"})));if(i==="tako")return Vf(n);let r=i==="push"&&(e.state==="down"||e.state==="push"||e.state==="up"&&e.y<Yf+.5);n.pusher=r?{x:e.x,y:e.y-.55,z:e.z,r:U0,vx:e.vx}:null;for(let o of ah(n))o.x+=(e.x+o.ox-o.x)*.2,o.z+=(e.z+o.oz-o.z)*.2,o.y=i==="hook"?e.y-ba-hr:Math.max(o.r,e.y-Wf-o.r-(n.cfg.multi>1?.25:0))}function rd(n,t={}){K0(n,t),id(n),n.balls=n.balls.filter(e=>!e.gone),n.time+=an}var Jd=0,Jh=1,Kd=2;var jo=1,Xl=2,$r=3,bs=0,Ge=1,sn=2,$s=0,Jr=1,Ei=2,Kh=3,jh=4,jd=5;var Js=100,Qd=101,tp=102,ep=103,np=104,ip=200,sp=201,rp=202,op=203,Qh=204,tu=205,ap=206,lp=207,cp=208,hp=209,up=210,fp=211,dp=212,pp=213,mp=214,ol=0,al=1,ll=2,Rr=3,cl=4,hl=5,ul=6,fl=7,eu=0,gp=1,xp=2,zi=0,nu=1,iu=2,su=3,ru=4,ou=5,au=6,Kr=7;var lu=300,is=301,Es=302,Qo=303,ta=304,Cr=1e3,Ni=1001,dl=1002,Xe=1003,ql=1004;var cu=1005;var Un=1006,vp=1007;var Ks=1008;var Gn=1009,hu=1010,uu=1011,jr=1012,Yl=1013,Ti=1014,Fn=1015,wi=1016,Zl=1017,$l=1018,js=1020,fu=35902,du=35899,pu=1021,mu=1022,Ai=1023,Fi=1026,Hi=1027,Jl=1028,Kl=1029,Ts=1030,jl=1031;var Ql=1033,ea=33776,na=33777,ia=33778,sa=33779,tc=35840,ec=35841,nc=35842,ic=35843,sc=36196,rc=37492,oc=37496,ac=37488,lc=37489,ra=37490,cc=37491,hc=37808,uc=37809,fc=37810,dc=37811,pc=37812,mc=37813,gc=37814,xc=37815,vc=37816,yc=37817,_c=37818,Mc=37819,Sc=37820,bc=37821,Ec=36492,Tc=36494,wc=36495,Ac=36283,Rc=36284,oa=36285,Cc=36286;var Ro=2300,pl=2301,il=2302,Bh=2303,kh=2400,zh=2401,Hh=2402;var yp=3200;var Ic=0,_p=1,ss="",Ye="srgb",Co="srgb-linear",Io="linear",Ie="srgb";var sl=7680;var Mp=519,Sp=512,bp=513,Ep=514,gu=515,Tp=516,wp=517,xu=518,vu=519,Ap=35044;var yu="300 es",hi=2e3,Ir=2001;function j0(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var Q0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Q0.Float16Array=Float16Array);function tg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Pr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Rp(){let n=Pr("canvas");return n.style.display="block",n}var od={},Lr=null;function _u(...n){let t="THREE."+n.shift();Lr?Lr("log",t,...n):console.log(t,...n)}function Cp(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ie(...n){n=Cp(n);let t="THREE."+n.shift();if(Lr)Lr("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function se(...n){n=Cp(n);let t="THREE."+n.shift();if(Lr)Lr("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function ui(...n){let t=n.join(" ");t in od||(od[t]=!0,ie(...n))}function Ip(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Pp={[ol]:ol,[ll]:ul,[cl]:cl,[Rr]:hl,[al]:al,[ul]:ll,[fl]:fl,[hl]:Rr},Oi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ad=1234567,Eo=Math.PI/180,Dr=180/Math.PI;function Qs(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Rn[n&255]+Rn[n>>8&255]+Rn[n>>16&255]+Rn[n>>24&255]+"-"+Rn[t&255]+Rn[t>>8&255]+"-"+Rn[t>>16&15|64]+Rn[t>>24&255]+"-"+Rn[e&63|128]+Rn[e>>8&255]+"-"+Rn[e>>16&255]+Rn[e>>24&255]+Rn[i&255]+Rn[i>>8&255]+Rn[i>>16&255]+Rn[i>>24&255]).toLowerCase()}function ue(n,t,e){return Math.max(t,Math.min(e,n))}function Mu(n,t){return(n%t+t)%t}function eg(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function ng(n,t,e){return n!==t?(e-n)/(t-n):0}function To(n,t,e){return(1-e)*n+e*t}function ig(n,t,e,i){return To(n,t,1-Math.exp(-e*i))}function sg(n,t=1){return t-Math.abs(Mu(n,t*2)-t)}function rg(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function og(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function ag(n,t){return n+Math.floor(Math.random()*(t-n+1))}function lg(n,t){return n+Math.random()*(t-n)}function cg(n){return n*(.5-Math.random())}function hg(n){n!==void 0&&(ad=n);let t=ad+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function ug(n){return n*Eo}function fg(n){return n*Dr}function dg(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function pg(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function aa(n){return Math.pow(2,Math.floor(Math.log2(n)))}function mg(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),h=o((t+i)/2),u=r((t-i)/2),f=o((t-i)/2),d=r((i-t)/2),m=o((i-t)/2);switch(s){case"XYX":n.set(a*h,l*u,l*f,a*c);break;case"YZY":n.set(l*f,a*h,l*u,a*c);break;case"ZXZ":n.set(l*u,l*f,a*h,a*c);break;case"XZX":n.set(a*h,l*m,l*d,a*c);break;case"YXY":n.set(l*d,a*h,l*m,a*c);break;case"ZYZ":n.set(l*m,l*d,a*h,a*c);break;default:ie("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Su(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Lp(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Su(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Dp(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Su(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var la={DEG2RAD:Eo,RAD2DEG:Dr,generateUUID:Qs,clamp:ue,euclideanModulo:Mu,mapLinear:eg,inverseLerp:ng,lerp:To,damp:ig,pingpong:sg,smoothstep:rg,smootherstep:og,randInt:ag,randFloat:lg,randFloatSpread:cg,seededRandom:hg,degToRad:ug,radToDeg:fg,isPowerOfTwo:dg,ceilPowerOfTwo:pg,floorPowerOfTwo:aa,setQuaternionFromProperEuler:mg,normalize:Dp,denormalize:Lp},Ru=class Ru{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ue(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ue(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ru.prototype.isVector2=!0;var Dt=Ru,ln=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],f=r[o+0],d=r[o+1],m=r[o+2],S=r[o+3];if(u!==S||l!==f||c!==d||h!==m){let v=l*f+c*d+h*m+u*S;v<0&&(f=-f,d=-d,m=-m,S=-S,v=-v);let x=1-a;if(v<.9995){let _=Math.acos(v),R=Math.sin(_);x=Math.sin(x*_)/R,a=Math.sin(a*_)/R,l=l*x+f*a,c=c*x+d*a,h=h*x+m*a,u=u*x+S*a}else{l=l*x+f*a,c=c*x+d*a,h=h*x+m*a,u=u*x+S*a;let _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return t[e]=a*m+h*u+l*d-c*f,t[e+1]=l*m+h*f+c*u-a*d,t[e+2]=c*m+h*d+a*f-l*u,t[e+3]=h*m-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),f=l(i/2),d=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"YZX":this._x=f*h*u+c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u-f*d*m;break;case"XZY":this._x=f*h*u-c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u+f*d*m;break;default:ie("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=i+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ue(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Cu=class Cu{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ld.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ld.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ue(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return fh.copy(this).projectOnVector(t),this.sub(fh)}reflect(t){return this.sub(fh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ue(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Cu.prototype.isVector3=!0;var B=Cu,fh=new B,ld=new ln,Iu=class Iu{constructor(t,e,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],m=i[8],S=s[0],v=s[3],x=s[6],_=s[1],R=s[4],A=s[7],L=s[2],M=s[5],p=s[8];return r[0]=o*S+a*_+l*L,r[3]=o*v+a*R+l*M,r[6]=o*x+a*A+l*p,r[1]=c*S+h*_+u*L,r[4]=c*v+h*R+u*M,r[7]=c*x+h*A+u*p,r[2]=f*S+d*_+m*L,r[5]=f*v+d*R+m*M,r[8]=f*x+d*A+m*p,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,m=e*u+i*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/m;return t[0]=u*S,t[1]=(s*c-h*i)*S,t[2]=(a*i-s*o)*S,t[3]=f*S,t[4]=(h*e-s*l)*S,t[5]=(s*r-a*e)*S,t[6]=d*S,t[7]=(i*l-c*e)*S,t[8]=(o*e-i*r)*S,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return ui("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(dh.makeScale(t,e)),this}rotate(t){return ui("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(dh.makeRotation(-t)),this}translate(t,e){return ui("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(dh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Iu.prototype.isMatrix3=!0;var le=Iu,dh=new le,cd=new le().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hd=new le().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function gg(){let n={enabled:!0,workingColorSpace:Co,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ie&&(s.r=Qi(s.r),s.g=Qi(s.g),s.b=Qi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ie&&(s.r=Ar(s.r),s.g=Ar(s.g),s.b=Ar(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ss?Io:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Co]:{primaries:t,whitePoint:i,transfer:Io,toXYZ:cd,fromXYZ:hd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ye},outputColorSpaceConfig:{drawingBufferColorSpace:Ye}},[Ye]:{primaries:t,whitePoint:i,transfer:Ie,toXYZ:cd,fromXYZ:hd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ye}}}),n}var _e=gg();function Qi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ar(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var fr,ml=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{fr===void 0&&(fr=Pr("canvas")),fr.width=t.width,fr.height=t.height;let s=fr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=fr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Pr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Qi(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Qi(e[i]/255)*255):e[i]=Qi(e[i]);return{data:e,width:t.width,height:t.height}}else return ie("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},xg=0,Nr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:xg++}),this.uuid=Qs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ph(s[o].image)):r.push(ph(s[o]))}else r=ph(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function ph(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ml.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ie("Texture: Unable to serialize Texture."),{})}var vg=0,mh=new B,In=class n extends Oi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Ni,s=Ni,r=Un,o=Ks,a=Ai,l=Gn,c=n.DEFAULT_ANISOTROPY,h=ss){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vg++}),this.uuid=Qs(),this.name="",this.source=new Nr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Dt(0,0),this.repeat=new Dt(1,1),this.center=new Dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new le,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(mh).x}get height(){return this.source.getSize(mh).y}get depth(){return this.source.getSize(mh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){ie(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ie(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==lu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Cr:t.x=t.x-Math.floor(t.x);break;case Ni:t.x=t.x<0?0:1;break;case dl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Cr:t.y=t.y-Math.floor(t.y);break;case Ni:t.y=t.y<0?0:1;break;case dl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};In.DEFAULT_IMAGE=null;In.DEFAULT_MAPPING=lu;In.DEFAULT_ANISOTROPY=1;var Pu=class Pu{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ue(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],m=l[9],S=l[2],v=l[6],x=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-S)<.01&&Math.abs(m-v)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+S)<.1&&Math.abs(m+v)<.1&&Math.abs(c+d+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let R=(c+1)/2,A=(d+1)/2,L=(x+1)/2,M=(h+f)/4,p=(u+S)/4,E=(m+v)/4;return R>A&&R>L?R<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(R),s=M/i,r=p/i):A>L?A<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(A),i=M/s,r=E/s):L<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),i=p/r,s=E/r),this.set(i,s,r,e),this}let _=Math.sqrt((v-m)*(v-m)+(u-S)*(u-S)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(v-m)/_,this.y=(u-S)/_,this.z=(f-h)/_,this.w=Math.acos((c+d+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this.w=ue(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this.w=ue(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ue(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Pu.prototype.isVector4=!0;var Fe=Pu,gl=class extends Oi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Un,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Fe(0,0,t,e),this.scissorTest=!1,this.viewport=new Fe(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new In({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Un,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Nr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},jn=class extends gl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Po=class extends In{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Xe,this.minFilter=Xe,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var xl=class extends In{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Xe,this.minFilter=Xe,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Wl=class Wl{constructor(t,e,i,s,r,o,a,l,c,h,u,f,d,m,S,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,u,f,d,m,S,v)}set(t,e,i,s,r,o,a,l,c,h,u,f,d,m,S,v){let x=this.elements;return x[0]=t,x[4]=e,x[8]=i,x[12]=s,x[1]=r,x[5]=o,x[9]=a,x[13]=l,x[2]=c,x[6]=h,x[10]=u,x[14]=f,x[3]=d,x[7]=m,x[11]=S,x[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Wl().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/dr.setFromMatrixColumn(t,0).length(),r=1/dr.setFromMatrixColumn(t,1).length(),o=1/dr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,m=a*h,S=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+m*c,e[5]=f-S*c,e[9]=-a*l,e[2]=S-f*c,e[6]=m+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,m=c*h,S=c*u;e[0]=f+S*a,e[4]=m*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-m,e[6]=S+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,m=c*h,S=c*u;e[0]=f-S*a,e[4]=-o*u,e[8]=m+d*a,e[1]=d+m*a,e[5]=o*h,e[9]=S-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,d=o*u,m=a*h,S=a*u;e[0]=l*h,e[4]=m*c-d,e[8]=f*c+S,e[1]=l*u,e[5]=S*c+f,e[9]=d*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,m=a*l,S=a*c;e[0]=l*h,e[4]=S-f*u,e[8]=m*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+m,e[10]=f-S*u}else if(t.order==="XZY"){let f=o*l,d=o*c,m=a*l,S=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+S,e[5]=o*h,e[9]=d*u-m,e[2]=m*u-d,e[6]=a*h,e[10]=S*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(yg,t,_g)}lookAt(t,e,i){let s=this.elements;return $n.subVectors(t,e),$n.lengthSq()===0&&($n.z=1),$n.normalize(),ps.crossVectors(i,$n),ps.lengthSq()===0&&(Math.abs(i.z)===1?$n.x+=1e-4:$n.z+=1e-4,$n.normalize(),ps.crossVectors(i,$n)),ps.normalize(),Ta.crossVectors($n,ps),s[0]=ps.x,s[4]=Ta.x,s[8]=$n.x,s[1]=ps.y,s[5]=Ta.y,s[9]=$n.y,s[2]=ps.z,s[6]=Ta.z,s[10]=$n.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],m=i[2],S=i[6],v=i[10],x=i[14],_=i[3],R=i[7],A=i[11],L=i[15],M=s[0],p=s[4],E=s[8],O=s[12],N=s[1],H=s[5],G=s[9],U=s[13],z=s[2],X=s[6],Y=s[10],$=s[14],Q=s[3],K=s[7],ft=s[11],St=s[15];return r[0]=o*M+a*N+l*z+c*Q,r[4]=o*p+a*H+l*X+c*K,r[8]=o*E+a*G+l*Y+c*ft,r[12]=o*O+a*U+l*$+c*St,r[1]=h*M+u*N+f*z+d*Q,r[5]=h*p+u*H+f*X+d*K,r[9]=h*E+u*G+f*Y+d*ft,r[13]=h*O+u*U+f*$+d*St,r[2]=m*M+S*N+v*z+x*Q,r[6]=m*p+S*H+v*X+x*K,r[10]=m*E+S*G+v*Y+x*ft,r[14]=m*O+S*U+v*$+x*St,r[3]=_*M+R*N+A*z+L*Q,r[7]=_*p+R*H+A*X+L*K,r[11]=_*E+R*G+A*Y+L*ft,r[15]=_*O+R*U+A*$+L*St,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],m=t[3],S=t[7],v=t[11],x=t[15],_=l*d-c*f,R=a*d-c*u,A=a*f-l*u,L=o*d-c*h,M=o*f-l*h,p=o*u-a*h;return e*(S*_-v*R+x*A)-i*(m*_-v*L+x*M)+s*(m*R-S*L+x*p)-r*(m*A-S*M+v*p)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-i*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],m=t[12],S=t[13],v=t[14],x=t[15],_=e*a-i*o,R=e*l-s*o,A=e*c-r*o,L=i*l-s*a,M=i*c-r*a,p=s*c-r*l,E=h*S-u*m,O=h*v-f*m,N=h*x-d*m,H=u*v-f*S,G=u*x-d*S,U=f*x-d*v,z=_*U-R*G+A*H+L*N-M*O+p*E;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let X=1/z;return t[0]=(a*U-l*G+c*H)*X,t[1]=(s*G-i*U-r*H)*X,t[2]=(S*p-v*M+x*L)*X,t[3]=(f*M-u*p-d*L)*X,t[4]=(l*N-o*U-c*O)*X,t[5]=(e*U-s*N+r*O)*X,t[6]=(v*A-m*p-x*R)*X,t[7]=(h*p-f*A+d*R)*X,t[8]=(o*G-a*N+c*E)*X,t[9]=(i*N-e*G-r*E)*X,t[10]=(m*M-S*A+x*_)*X,t[11]=(u*A-h*M-d*_)*X,t[12]=(a*O-o*H-l*E)*X,t[13]=(e*H-i*O+s*E)*X,t[14]=(S*R-m*L-v*_)*X,t[15]=(h*L-u*R+f*_)*X,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,m=r*u,S=o*h,v=o*u,x=a*u,_=l*c,R=l*h,A=l*u,L=i.x,M=i.y,p=i.z;return s[0]=(1-(S+x))*L,s[1]=(d+A)*L,s[2]=(m-R)*L,s[3]=0,s[4]=(d-A)*M,s[5]=(1-(f+x))*M,s[6]=(v+_)*M,s[7]=0,s[8]=(m+R)*p,s[9]=(v-_)*p,s[10]=(1-(f+S))*p,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=dr.set(s[0],s[1],s[2]).length(),a=dr.set(s[4],s[5],s[6]).length(),l=dr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),vi.copy(this);let c=1/o,h=1/a,u=1/l;return vi.elements[0]*=c,vi.elements[1]*=c,vi.elements[2]*=c,vi.elements[4]*=h,vi.elements[5]*=h,vi.elements[6]*=h,vi.elements[8]*=u,vi.elements[9]*=u,vi.elements[10]*=u,e.setFromRotationMatrix(vi),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,s,r,o,a=hi,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-s),f=(e+t)/(e-t),d=(i+s)/(i-s),m,S;if(l)m=r/(o-r),S=o*r/(o-r);else if(a===hi)m=-(o+r)/(o-r),S=-2*o*r/(o-r);else if(a===Ir)m=-o/(o-r),S=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=hi,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-s),f=-(e+t)/(e-t),d=-(i+s)/(i-s),m,S;if(l)m=1/(o-r),S=o/(o-r);else if(a===hi)m=-2/(o-r),S=-(o+r)/(o-r);else if(a===Ir)m=-1/(o-r),S=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Wl.prototype.isMatrix4=!0;var me=Wl,dr=new B,vi=new me,yg=new B(0,0,0),_g=new B(1,1,1),ps=new B,Ta=new B,$n=new B,ud=new me,fd=new ln,zn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ue(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ue(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ue(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ue(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ue(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ue(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:ie("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return ud.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ud,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return fd.setFromEuler(this),this.setFromQuaternion(fd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};zn.DEFAULT_ORDER="XYZ";var Ur=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Mg=0,dd=new B,pr=new ln,Zi=new me,wa=new B,go=new B,Sg=new B,bg=new ln,pd=new B(1,0,0),md=new B(0,1,0),gd=new B(0,0,1),xd={type:"added"},Eg={type:"removed"},mr={type:"childadded",child:null},gh={type:"childremoved",child:null},xh=!0,vh=!0,Pn=class n extends Oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Mg++}),this.uuid=Qs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new B,e=new zn,i=new ln,s=new B(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new me},normalMatrix:{value:new le}}),this.matrix=new me,this.matrixWorld=new me,this.matrixAutoUpdate=xh,this.matrixWorldAutoUpdate=vh,this.matrixWorldNeedsUpdate=!1,this.layers=new Ur,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return pr.setFromAxisAngle(t,e),this.quaternion.multiply(pr),this}rotateOnWorldAxis(t,e){return pr.setFromAxisAngle(t,e),this.quaternion.premultiply(pr),this}rotateX(t){return this.rotateOnAxis(pd,t)}rotateY(t){return this.rotateOnAxis(md,t)}rotateZ(t){return this.rotateOnAxis(gd,t)}translateOnAxis(t,e){return dd.copy(t).applyQuaternion(this.quaternion),this.position.add(dd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(pd,t)}translateY(t){return this.translateOnAxis(md,t)}translateZ(t){return this.translateOnAxis(gd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Zi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?wa.copy(t):wa.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),go.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zi.lookAt(go,wa,this.up):Zi.lookAt(wa,go,this.up),this.quaternion.setFromRotationMatrix(Zi),s&&(Zi.extractRotation(s.matrixWorld),pr.setFromRotationMatrix(Zi),this.quaternion.premultiply(pr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(se("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(xd),mr.child=t,this.dispatchEvent(mr),mr.child=null):se("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Eg),gh.child=t,this.dispatchEvent(gh),gh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Zi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Zi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Zi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(xd),mr.child=t,this.dispatchEvent(mr),mr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(go,t,Sg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(go,bg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),m=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ui('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),xh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ui('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),xh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ui('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),vh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ui('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),vh=t}};Pn.DEFAULT_UP=new B(0,1,0);var De=class extends Pn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Tg={type:"move"},Fr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new De,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new De,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new De,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let S of t.hand.values()){let v=e.getJointPose(S,i),x=this._getHandJoint(c,S);v!==null&&(x.matrix.fromArray(v.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=v.radius),x.visible=v!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Tg)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new De;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Np={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},yi={h:0,s:0,l:0},Fs={h:0,s:0,l:0};function yh(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Ot=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ye){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,_e.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=_e.workingColorSpace){return this.r=t,this.g=e,this.b=i,_e.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=_e.workingColorSpace){if(t=Mu(t,1),e=ue(e,0,1),i=ue(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=yh(o,r,t+1/3),this.g=yh(o,r,t),this.b=yh(o,r,t-1/3)}return _e.colorSpaceToWorking(this,s),this}setStyle(t,e=Ye){function i(r){r!==void 0&&parseFloat(r)<1&&ie("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ie("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);ie("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ye){let i=Np[t.toLowerCase()];return i!==void 0?this.setHex(i,e):ie("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Qi(t.r),this.g=Qi(t.g),this.b=Qi(t.b),this}copyLinearToSRGB(t){return this.r=Ar(t.r),this.g=Ar(t.g),this.b=Ar(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ye){return _e.workingToColorSpace(Cn.copy(this),t),Math.round(ue(Cn.r*255,0,255))*65536+Math.round(ue(Cn.g*255,0,255))*256+Math.round(ue(Cn.b*255,0,255))}getHexString(t=Ye){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=_e.workingColorSpace){_e.workingToColorSpace(Cn.copy(this),e);let i=Cn.r,s=Cn.g,r=Cn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=_e.workingColorSpace){return _e.workingToColorSpace(Cn.copy(this),e),t.r=Cn.r,t.g=Cn.g,t.b=Cn.b,t}getStyle(t=Ye){_e.workingToColorSpace(Cn.copy(this),t);let e=Cn.r,i=Cn.g,s=Cn.b;return t!==Ye?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(yi),this.setHSL(yi.h+t,yi.s+e,yi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(yi),t.getHSL(Fs),yi.s===0&&(yi.h=Fs.h),Fs.s===0&&(Fs.h=yi.h);let i=To(yi.h,Fs.h,e),s=To(yi.s,Fs.s,e),r=To(yi.l,Fs.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Cn=new Ot;Ot.NAMES=Np;var ts=class extends Pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zn,this.environmentIntensity=1,this.environmentRotation=new zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},_i=new B,$i=new B,_h=new B,Ji=new B,gr=new B,xr=new B,vd=new B,Mh=new B,Sh=new B,bh=new B,Eh=new Fe,Th=new Fe,wh=new Fe,Lo=class n{constructor(t=new B,e=new B,i=new B){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),_i.subVectors(t,e),s.cross(_i);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){_i.subVectors(s,e),$i.subVectors(i,e),_h.subVectors(t,e);let o=_i.dot(_i),a=_i.dot($i),l=_i.dot(_h),c=$i.dot($i),h=$i.dot(_h),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,m=(o*h-a*l)*f;return r.set(1-d-m,m,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Ji)===null?!1:Ji.x>=0&&Ji.y>=0&&Ji.x+Ji.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,Ji)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ji.x),l.addScaledVector(o,Ji.y),l.addScaledVector(a,Ji.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return Eh.setScalar(0),Th.setScalar(0),wh.setScalar(0),Eh.fromBufferAttribute(t,e),Th.fromBufferAttribute(t,i),wh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Eh,r.x),o.addScaledVector(Th,r.y),o.addScaledVector(wh,r.z),o}static isFrontFacing(t,e,i,s){return _i.subVectors(i,e),$i.subVectors(t,e),_i.cross($i).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return _i.subVectors(this.c,this.b),$i.subVectors(this.a,this.b),_i.cross($i).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;gr.subVectors(s,i),xr.subVectors(r,i),Mh.subVectors(t,i);let l=gr.dot(Mh),c=xr.dot(Mh);if(l<=0&&c<=0)return e.copy(i);Sh.subVectors(t,s);let h=gr.dot(Sh),u=xr.dot(Sh);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(i).addScaledVector(gr,o);bh.subVectors(t,r);let d=gr.dot(bh),m=xr.dot(bh);if(m>=0&&d<=m)return e.copy(r);let S=d*c-l*m;if(S<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(i).addScaledVector(xr,a);let v=h*m-d*u;if(v<=0&&u-h>=0&&d-m>=0)return vd.subVectors(r,s),a=(u-h)/(u-h+(d-m)),e.copy(s).addScaledVector(vd,a);let x=1/(v+S+f);return o=S*x,a=f*x,e.copy(i).addScaledVector(gr,o).addScaledVector(xr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Hn=class{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Mi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Mi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Mi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Mi):Mi.fromBufferAttribute(r,o),Mi.applyMatrix4(t.matrixWorld),this.expandByPoint(Mi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Aa.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Aa.copy(i.boundingBox)),Aa.applyMatrix4(t.matrixWorld),this.union(Aa)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Mi),Mi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(xo),Ra.subVectors(this.max,xo),vr.subVectors(t.a,xo),yr.subVectors(t.b,xo),_r.subVectors(t.c,xo),!Ah(wg,vr,yr,_r,Ra)))return!1;ms.subVectors(yr,vr),gs.subVectors(_r,yr),Os.subVectors(vr,_r);let e=[0,-ms.z,ms.y,0,-gs.z,gs.y,0,-Os.z,Os.y,ms.z,0,-ms.x,gs.z,0,-gs.x,Os.z,0,-Os.x,-ms.y,ms.x,0,-gs.y,gs.x,0,-Os.y,Os.x,0];return Ah(e,vr,yr,_r,Ra)?(Ca.crossVectors(ms,gs),e=[Ca.x,Ca.y,Ca.z],Ah(e,vr,yr,_r,Ra)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Mi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Mi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ki),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ki=[new B,new B,new B,new B,new B,new B,new B,new B],Mi=new B,Aa=new Hn,vr=new B,yr=new B,_r=new B,ms=new B,gs=new B,Os=new B,xo=new B,Ra=new B,Ca=new B,Bs=new B,wg=[1,0,0,0,1,0,0,0,1];function Ah(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Bs.fromArray(n,r);let a=s.x*Math.abs(Bs.x)+s.y*Math.abs(Bs.y)+s.z*Math.abs(Bs.z),l=t.dot(Bs),c=e.dot(Bs),h=i.dot(Bs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var tn=new B,Ia=new Dt,Ag=0,$e=class extends Oi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ag++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Ap,this.updateRanges=[],this.gpuType=Fn,this.version=0,this._normalizationScale=t!==void 0?Su(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ia.fromBufferAttribute(this,e),Ia.applyMatrix3(t),this.setXY(e,Ia.x,Ia.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix3(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix4(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)tn.fromBufferAttribute(this,e),tn.applyNormalMatrix(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)tn.fromBufferAttribute(this,e),tn.transformDirection(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Lp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Dp(t,this.array)}};var Or=class extends $e{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Br=class extends $e{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Kt=class extends $e{constructor(t,e,i){super(new Float32Array(t),e,i)}},Rg=new Hn,vo=new B,Rh=new B,Bi=class{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Rg.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;vo.subVectors(t,this.center);let e=vo.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(vo,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Rh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(vo.copy(t.center).add(Rh)),this.expandByPoint(vo.copy(t.center).sub(Rh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Cg=0,ci=new me,Ch=new Pn,Mr=new B,Jn=new Hn,yo=new Hn,Li=new B,Pa=new B,La=new B,Me=class n extends Oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cg++}),this.uuid=Qs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(j0(t)?Br:Or)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new le().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ci.makeRotationFromQuaternion(t),this.applyMatrix4(ci),this}rotateX(t){return ci.makeRotationX(t),this.applyMatrix4(ci),this}rotateY(t){return ci.makeRotationY(t),this.applyMatrix4(ci),this}rotateZ(t){return ci.makeRotationZ(t),this.applyMatrix4(ci),this}translate(t,e,i){return ci.makeTranslation(t,e,i),this.applyMatrix4(ci),this}scale(t,e,i){return ci.makeScale(t,e,i),this.applyMatrix4(ci),this}lookAt(t){return Ch.lookAt(t),Ch.updateMatrix(),this.applyMatrix4(Ch.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Mr).negate(),this.translate(Mr.x,Mr.y,Mr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Kt(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ie("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Hn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){se("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Jn.setFromBufferAttribute(r),this.morphTargetsRelative?(Pa.addVectors(this.boundingBox.min,Jn.min),La.addVectors(this.boundingBox.max,Jn.max),this.boundingBox.expandByPoint(Pa),this.boundingBox.expandByPoint(La)):(this.boundingBox.expandByPoint(Jn.min),this.boundingBox.expandByPoint(Jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&se('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){se("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let i=this.boundingSphere.center;if(Jn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];yo.setFromBufferAttribute(a),this.morphTargetsRelative?(Pa.addVectors(Jn.min,yo.min),La.addVectors(Jn.max,yo.max),Jn.expandByPoint(Pa),Jn.expandByPoint(La)):(Jn.expandByPoint(yo.min),Jn.expandByPoint(yo.max))}Jn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Li.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Li));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Li.fromBufferAttribute(a,c),l&&(Mr.fromBufferAttribute(t,c),Li.add(Mr)),s=Math.max(s,i.distanceToSquared(Li))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&se('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){se("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new $e(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let O=0;O<i.count;O++)a[O]=new B,l[O]=new B;let h=new B,u=new B,f=new B,d=new Dt,m=new Dt,S=new Dt,v=new B,x=new B;function _(O,N,H){c[O]=c[N]=c[H]=1,h.fromBufferAttribute(i,O),u.fromBufferAttribute(i,N),f.fromBufferAttribute(i,H),d.fromBufferAttribute(r,O),m.fromBufferAttribute(r,N),S.fromBufferAttribute(r,H),u.sub(h),f.sub(h),m.sub(d),S.sub(d);let G=1/(m.x*S.y-S.x*m.y);isFinite(G)&&(v.copy(u).multiplyScalar(S.y).addScaledVector(f,-m.y).multiplyScalar(G),x.copy(f).multiplyScalar(m.x).addScaledVector(u,-S.x).multiplyScalar(G),a[O].add(v),a[N].add(v),a[H].add(v),l[O].add(x),l[N].add(x),l[H].add(x))}let R=this.groups;R.length===0&&(R=[{start:0,count:t.count}]);for(let O=0,N=R.length;O<N;++O){let H=R[O],G=H.start,U=H.count;for(let z=G,X=Math.min(t.count,G+U);z<X;z+=3)_(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let A=new B,L=new B,M=new B,p=new B;function E(O){M.fromBufferAttribute(s,O),p.copy(M);let N=a[O];A.copy(N),A.sub(M.multiplyScalar(M.dot(N))).normalize(),A.lengthSq()===0&&(Math.abs(p.x)<.9?A.set(1,0,0):A.set(0,1,0),A.crossVectors(p,A).normalize()),L.crossVectors(p,N);let G=L.dot(l[O])<0?-1:1;o.setXYZW(O,A.x,A.y,A.z,G)}for(let O=0,N=i.count;O<N;++O)c[O]&&E(O);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new $e(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new B,r=new B,o=new B,a=new B,l=new B,c=new B,h=new B,u=new B;if(t)for(let f=0,d=t.count;f<d;f+=3){let m=t.getX(f+0),S=t.getX(f+1),v=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,S),o.fromBufferAttribute(e,v),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,S),c.fromBufferAttribute(i,v),a.add(h),l.add(h),c.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(S,l.x,l.y,l.z),i.setXYZ(v,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Li.fromBufferAttribute(t,e),Li.normalize(),t.setXYZ(e,Li.x,Li.y,Li.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,m=0;for(let S=0,v=l.length;S<v;S++){a.isInterleavedBufferAttribute?d=l[S]*a.data.stride+a.offset:d=l[S]*h;for(let x=0;x<h;x++)f[m++]=c[d++]}return new $e(f,h,u)}if(this.index===null)return ie("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Ih=new B,Ig=new B,Pg=new le,Kn=class{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Ih.subVectors(i,e).cross(Ig.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Ih),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Pg.getNormalMatrix(t),s=this.coplanarPoint(Ih).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Lg=0,ki=class extends Oi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Lg++}),this.uuid=Qs(),this.name="",this.type="Material",this.blending=Jr,this.side=bs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qh,this.blendDst=tu,this.blendEquation=Js,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ot(0,0,0),this.blendAlpha=0,this.depthFunc=Rr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Mp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=sl,this.stencilZFail=sl,this.stencilZPass=sl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){ie(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ie(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ot().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Kn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Dt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Dt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ji=new B,Ph=new B,Da=new B,Na=new B,Hs=class{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ji)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ji.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ji.copy(this.origin).addScaledVector(this.direction,e),ji.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Ph.copy(t).add(e).multiplyScalar(.5),Da.copy(e).sub(t).normalize(),Na.copy(this.origin).sub(Ph);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Da),a=Na.dot(this.direction),l=-Na.dot(Da),c=Na.lengthSq(),h=Math.abs(1-o*o),u,f,d,m;if(h>0)if(u=o*l-a,f=o*a-l,m=r*h,u>=0)if(f>=-m)if(f<=m){let S=1/h;u*=S,f*=S,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-m?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=m?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ph).addScaledVector(Da,f),d}intersectSphere(t,e){if(t.radius<0)return null;ji.subVectors(t.center,this.origin);let i=ji.dot(this.direction),s=ji.dot(ji)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,ji)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=t.x-o.x,f=t.y-o.y,d=t.z-o.z,m=e.x-o.x,S=e.y-o.y,v=e.z-o.z,x=i.x-o.x,_=i.y-o.y,R=i.z-o.z,A=Math.abs(l),L=Math.abs(c),M=Math.abs(h),p,E,O,N,H,G,U,z,X,Y,$,Q;if(A>=L&&A>=M?(O=l,G=u,X=m,Q=x,l>=0?(p=c,E=h,N=f,H=d,U=S,z=v,Y=_,$=R):(p=h,E=c,N=d,H=f,U=v,z=S,Y=R,$=_)):L>=M?(O=c,G=f,X=S,Q=_,c>=0?(p=h,E=l,N=d,H=u,U=v,z=m,Y=R,$=x):(p=l,E=h,N=u,H=d,U=m,z=v,Y=x,$=R)):(O=h,G=d,X=v,Q=R,h>=0?(p=l,E=c,N=u,H=f,U=m,z=S,Y=x,$=_):(p=c,E=l,N=f,H=u,U=S,z=m,Y=_,$=x)),O===0)return null;let K=p/O,ft=E/O,St=1/O,wt=N-K*G,At=H-ft*G,at=U-K*X,dt=z-ft*X,Lt=Y-K*Q,Ut=$-ft*Q,Z=Lt*dt-Ut*at,et=wt*Ut-At*Lt,q=at*At-dt*wt;if(s){if(Z<0||et<0||q<0)return null}else if((Z<0||et<0||q<0)&&(Z>0||et>0||q>0))return null;let it=Z+et+q;if(it===0)return null;let vt=St*(Z*G+et*X+q*Q);return(it>0?vt<0:vt>0)?null:this.at(vt/it,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},de=class extends ki{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.combine=eu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},yd=new me,ks=new Hs,Ua=new Bi,_d=new B,Fa=new B,Oa=new B,Ba=new B,Md=new B,Sd=new B,bd=new B,ka=new Dt,za=new Dt,Ha=new Dt,Lh=new Fe,Ga=new Fe,Ed=new B,Va=new B,$t=class extends Pn{constructor(t=new Me,e=new de){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){Ga.setScalar(0);for(let c=0,h=o.length;c<h;c++){let u=l[c];u!==0&&(Lh.fromBufferAttribute(o[c],e),a?Ga.addScaledVector(Lh,u):Ga.addScaledVector(Lh.sub(i),u))}i.add(Ga)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ua.copy(i.boundingSphere),Ua.applyMatrix4(r),ks.copy(t.ray).recast(t.near),!(Ua.containsPoint(ks.origin)===!1&&(ks.intersectSphere(Ua,_d)===null||ks.origin.distanceToSquared(_d)>(t.far-t.near)**2))&&(yd.copy(r).invert(),ks.copy(t.ray).applyMatrix4(yd),!(i.boundingBox!==null&&ks.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ks)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,S=f.length;m<S;m++){let v=f[m],x=o[v.materialIndex],_=Math.max(v.start,d.start),R=Math.min(a.count,Math.min(v.start+v.count,d.start+d.count));for(let A=_,L=R;A<L;A+=3){let M=a.getX(A),p=a.getX(A+1),E=a.getX(A+2);s=Wa(this,x,t,i,c,h,u,M,p,E),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=v.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),S=Math.min(a.count,d.start+d.count);for(let v=m,x=S;v<x;v+=3){let _=a.getX(v),R=a.getX(v+1),A=a.getX(v+2);s=Wa(this,o,t,i,c,h,u,_,R,A),s&&(s.faceIndex=Math.floor(v/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,S=f.length;m<S;m++){let v=f[m],x=o[v.materialIndex],_=Math.max(v.start,d.start),R=Math.min(l.count,Math.min(v.start+v.count,d.start+d.count));for(let A=_,L=R;A<L;A+=3){let M=A,p=A+1,E=A+2;s=Wa(this,x,t,i,c,h,u,M,p,E),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=v.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),S=Math.min(l.count,d.start+d.count);for(let v=m,x=S;v<x;v+=3){let _=v,R=v+1,A=v+2;s=Wa(this,o,t,i,c,h,u,_,R,A),s&&(s.faceIndex=Math.floor(v/3),e.push(s))}}}};function Dg(n,t,e,i,s,r,o,a){let l;if(t.side===Ge?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===bs,a),l===null)return null;Va.copy(a),Va.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Va);return c<e.near||c>e.far?null:{distance:c,point:Va.clone(),object:n}}function Wa(n,t,e,i,s,r,o,a,l,c){n.getVertexAttribute("position",a,Fa),n.getVertexAttribute("position",l,Oa),n.getVertexAttribute("position",c,Ba);let h=Dg(n,t,e,i,Fa,Oa,Ba,Ed);if(h){let u=new B;Lo.getBarycoord(Ed,Fa,Oa,Ba,u),s&&(n.getVertexAttribute("uv",a,ka),n.getVertexAttribute("uv",l,za),n.getVertexAttribute("uv",c,Ha),h.uv=new Dt().addScaledVector(ka,u.x).addScaledVector(za,u.y).addScaledVector(Ha,u.z)),r&&(n.getVertexAttribute("uv1",a,ka),n.getVertexAttribute("uv1",l,za),n.getVertexAttribute("uv1",c,Ha),h.uv1=new Dt().addScaledVector(ka,u.x).addScaledVector(za,u.y).addScaledVector(Ha,u.z)),o&&(n.getVertexAttribute("normal",a,Md),n.getVertexAttribute("normal",l,Sd),n.getVertexAttribute("normal",c,bd),h.normal=new B().addScaledVector(Md,u.x).addScaledVector(Sd,u.y).addScaledVector(bd,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new B,materialIndex:0};Lo.getNormal(Fa,Oa,Ba,f.normal),h.face=f,h.barycoord=u}return h}var Do=class extends In{constructor(t=null,e=1,i=1,s,r,o,a,l,c=Xe,h=Xe,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var kr=class extends $e{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Sr=new me,Td=new me,Xa=[],wd=new Hn,Ng=new me,_o=new $t,Mo=new Bi,fi=class extends $t{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new kr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Ng)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Hn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Sr),wd.copy(t.boundingBox).applyMatrix4(Sr),this.boundingBox.union(wd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Bi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Sr),Mo.copy(t.boundingSphere).applyMatrix4(Sr),this.boundingSphere.union(Mo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(_o.geometry=this.geometry,_o.material=this.material,_o.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Mo.copy(this.boundingSphere),Mo.applyMatrix4(i),t.ray.intersectsSphere(Mo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Sr),Td.multiplyMatrices(i,Sr),_o.matrixWorld=Td,_o.raycast(t,Xa);for(let o=0,a=Xa.length;o<a;o++){let l=Xa[o];l.instanceId=r,l.object=this,e.push(l)}Xa.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new kr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Do(new Float32Array(s*this.count),s,this.count,Jl,Fn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},zs=new Bi,Ug=new Dt(.5,.5),qa=new B,vs=class{constructor(t=new Kn,e=new Kn,i=new Kn,s=new Kn,r=new Kn,o=new Kn){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=hi,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],m=r[8],S=r[9],v=r[10],x=r[11],_=r[12],R=r[13],A=r[14],L=r[15];if(s[0].setComponents(c-o,d-h,x-m,L-_).normalize(),s[1].setComponents(c+o,d+h,x+m,L+_).normalize(),s[2].setComponents(c+a,d+u,x+S,L+R).normalize(),s[3].setComponents(c-a,d-u,x-S,L-R).normalize(),i)s[4].setComponents(l,f,v,A).normalize(),s[5].setComponents(c-l,d-f,x-v,L-A).normalize();else if(s[4].setComponents(c-l,d-f,x-v,L-A).normalize(),e===hi)s[5].setComponents(c+l,d+f,x+v,L+A).normalize();else if(e===Ir)s[5].setComponents(l,f,v,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),zs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),zs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(zs)}intersectsSprite(t){zs.center.set(0,0,0);let e=Ug.distanceTo(t.center);return zs.radius=.7071067811865476+e,zs.applyMatrix4(t.matrixWorld),this.intersectsSphere(zs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(qa.x=s.normal.x>0?t.max.x:t.min.x,qa.y=s.normal.y>0?t.max.y:t.min.y,qa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(qa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ad=new me,vl=class n{constructor(){this.coordinateSystem=hi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Ad.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new vs),i[s].setFromProjectionMatrix(Ad,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new vs),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var zr=class extends ki{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ot(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},yl=new B,_l=new B,Rd=new me,So=new Hs,Ya=new Bi,Dh=new B,Cd=new B,Ml=class extends Pn{constructor(t=new Me,e=new zr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)yl.fromBufferAttribute(e,s-1),_l.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=yl.distanceTo(_l);t.setAttribute("lineDistance",new Kt(i,1))}else ie("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ya.copy(i.boundingSphere),Ya.applyMatrix4(s),Ya.radius+=r,t.ray.intersectsSphere(Ya)===!1)return;Rd.copy(s).invert(),So.copy(t.ray).applyMatrix4(Rd);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){let d=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let S=d,v=m-1;S<v;S+=c){let x=h.getX(S),_=h.getX(S+1),R=Za(this,t,So,l,x,_,S);R&&e.push(R)}if(this.isLineLoop){let S=h.getX(m-1),v=h.getX(d),x=Za(this,t,So,l,S,v,m-1);x&&e.push(x)}}else{let d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let S=d,v=m-1;S<v;S+=c){let x=Za(this,t,So,l,S,S+1,S);x&&e.push(x)}if(this.isLineLoop){let S=Za(this,t,So,l,m-1,d,m-1);S&&e.push(S)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Za(n,t,e,i,s,r,o){let a=n.geometry.attributes.position;if(yl.fromBufferAttribute(a,s),_l.fromBufferAttribute(a,r),e.distanceSqToSegment(yl,_l,Dh,Cd)>i)return;Dh.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Dh);if(!(c<t.near||c>t.far))return{distance:c,point:Cd.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var Id=new B,Pd=new B,No=class extends Ml{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Id.fromBufferAttribute(e,s),Pd.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Id.distanceTo(Pd);t.setAttribute("lineDistance",new Kt(i,1))}else ie("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Sl=class extends ki{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ot(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ld=new me,Gh=new Hs,$a=new Bi,Ja=new B,Gs=class extends Pn{constructor(t=new Me,e=new Sl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),$a.copy(i.boundingSphere),$a.applyMatrix4(s),$a.radius+=r,t.ray.intersectsSphere($a)===!1)return;Ld.copy(s).invert(),Gh.copy(t.ray).applyMatrix4(Ld);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let m=f,S=d;m<S;m++){let v=c.getX(m);Ja.fromBufferAttribute(u,v),Dd(Ja,v,l,s,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let m=f,S=d;m<S;m++)Ja.fromBufferAttribute(u,m),Dd(Ja,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Dd(n,t,e,i,s,r,o){let a=Gh.distanceSqToPoint(n);if(a<e){let l=new B;Gh.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Uo=class extends In{constructor(t=[],e=is,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},es=class extends In{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ns=class extends In{constructor(t,e,i=Ti,s,r,o,a=Xe,l=Xe,c,h=Fi,u=1){if(h!==Fi&&h!==Hi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Nr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Fo=class extends ns{constructor(t,e=Ti,i=is,s,r,o=Xe,a=Xe,l,c=Fi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Oo=class extends In{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},en=class n extends Me{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,i,e,t,o,r,0),m("z","y","x",1,-1,i,e,-t,o,r,1),m("x","z","y",1,1,t,i,e,s,o,2),m("x","z","y",1,-1,t,i,-e,s,o,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Kt(c,3)),this.setAttribute("normal",new Kt(h,3)),this.setAttribute("uv",new Kt(u,2));function m(S,v,x,_,R,A,L,M,p,E,O){let N=A/p,H=L/E,G=A/2,U=L/2,z=M/2,X=p+1,Y=E+1,$=0,Q=0,K=new B;for(let ft=0;ft<Y;ft++){let St=ft*H-U;for(let wt=0;wt<X;wt++){let At=wt*N-G;K[S]=At*_,K[v]=St*R,K[x]=z,c.push(K.x,K.y,K.z),K[S]=0,K[v]=0,K[x]=M>0?1:-1,h.push(K.x,K.y,K.z),u.push(wt/p),u.push(1-ft/E),$+=1}}for(let ft=0;ft<E;ft++)for(let St=0;St<p;St++){let wt=f+St+X*ft,At=f+St+X*(ft+1),at=f+(St+1)+X*(ft+1),dt=f+(St+1)+X*ft;l.push(wt,At,dt),l.push(At,at,dt),Q+=6}a.addGroup(d,Q,O),d+=Q,f+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Qn=class n extends Me{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new B,h=new Dt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=i+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Kt(o,3)),this.setAttribute("normal",new Kt(a,3)),this.setAttribute("uv",new Kt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},gn=class n extends Me{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],m=0,S=[],v=i/2,x=0;_(),o===!1&&(t>0&&R(!0),e>0&&R(!1)),this.setIndex(h),this.setAttribute("position",new Kt(u,3)),this.setAttribute("normal",new Kt(f,3)),this.setAttribute("uv",new Kt(d,2));function _(){let A=new B,L=new B,M=0,p=(e-t)/i;for(let E=0;E<=r;E++){let O=[],N=E/r,H=N*(e-t)+t;for(let G=0;G<=s;G++){let U=G/s,z=U*l+a,X=Math.sin(z),Y=Math.cos(z);L.x=H*X,L.y=-N*i+v,L.z=H*Y,u.push(L.x,L.y,L.z),A.set(X,p,Y).normalize(),f.push(A.x,A.y,A.z),d.push(U,1-N),O.push(m++)}S.push(O)}for(let E=0;E<s;E++)for(let O=0;O<r;O++){let N=S[O][E],H=S[O+1][E],G=S[O+1][E+1],U=S[O][E+1];(t>0||O!==0)&&(h.push(N,H,U),M+=3),(e>0||O!==r-1)&&(h.push(H,G,U),M+=3)}c.addGroup(x,M,0),x+=M}function R(A){let L=m,M=new Dt,p=new B,E=0,O=A===!0?t:e,N=A===!0?1:-1;for(let G=1;G<=s;G++)u.push(0,v*N,0),f.push(0,N,0),d.push(.5,.5),m++;let H=m;for(let G=0;G<=s;G++){let z=G/s*l+a,X=Math.cos(z),Y=Math.sin(z);p.x=O*Y,p.y=v*N,p.z=O*X,u.push(p.x,p.y,p.z),f.push(0,N,0),M.x=X*.5+.5,M.y=Y*.5*N+.5,d.push(M.x,M.y),m++}for(let G=0;G<s;G++){let U=L+G,z=H+G;A===!0?h.push(z,z+1,U):h.push(z+1,z,U),E+=3}c.addGroup(x,E,A===!0?1:2),x+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Vs=class n extends gn{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},bl=class n extends Me{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new Kt(r,3)),this.setAttribute("normal",new Kt(r.slice(),3)),this.setAttribute("uv",new Kt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let R=new B,A=new B,L=new B;for(let M=0;M<e.length;M+=3)d(e[M+0],R),d(e[M+1],A),d(e[M+2],L),l(R,A,L,_)}function l(_,R,A,L){let M=L+1,p=[];for(let E=0;E<=M;E++){p[E]=[];let O=_.clone().lerp(A,E/M),N=R.clone().lerp(A,E/M),H=M-E;for(let G=0;G<=H;G++)G===0&&E===M?p[E][G]=O:p[E][G]=O.clone().lerp(N,G/H)}for(let E=0;E<M;E++)for(let O=0;O<2*(M-E)-1;O++){let N=Math.floor(O/2);O%2===0?(f(p[E][N+1]),f(p[E+1][N]),f(p[E][N])):(f(p[E][N+1]),f(p[E+1][N+1]),f(p[E+1][N]))}}function c(_){let R=new B;for(let A=0;A<r.length;A+=3)R.x=r[A+0],R.y=r[A+1],R.z=r[A+2],R.normalize().multiplyScalar(_),r[A+0]=R.x,r[A+1]=R.y,r[A+2]=R.z}function h(){let _=new B;for(let R=0;R<r.length;R+=3){_.x=r[R+0],_.y=r[R+1],_.z=r[R+2];let A=v(_)/2/Math.PI+.5,L=x(_)/Math.PI+.5;o.push(A,1-L)}m(),u()}function u(){for(let _=0;_<o.length;_+=6){let R=o[_+0],A=o[_+2],L=o[_+4],M=Math.max(R,A,L),p=Math.min(R,A,L);M>.9&&p<.1&&(R<.2&&(o[_+0]+=1),A<.2&&(o[_+2]+=1),L<.2&&(o[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function d(_,R){let A=_*3;R.x=t[A+0],R.y=t[A+1],R.z=t[A+2]}function m(){let _=new B,R=new B,A=new B,L=new B,M=new Dt,p=new Dt,E=new Dt;for(let O=0,N=0;O<r.length;O+=9,N+=6){_.set(r[O+0],r[O+1],r[O+2]),R.set(r[O+3],r[O+4],r[O+5]),A.set(r[O+6],r[O+7],r[O+8]),M.set(o[N+0],o[N+1]),p.set(o[N+2],o[N+3]),E.set(o[N+4],o[N+5]),L.copy(_).add(R).add(A).divideScalar(3);let H=v(L);S(M,N+0,_,H),S(p,N+2,R,H),S(E,N+4,A,H)}}function S(_,R,A,L){L<0&&_.x===1&&(o[R]=_.x-1),A.x===0&&A.z===0&&(o[R]=L/2/Math.PI+.5)}function v(_){return Math.atan2(_.z,-_.x)}function x(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var ti=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ie("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],f=i[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Dt:new B);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new B,s=[],r=[],o=[],a=new B,l=new me;for(let d=0;d<=t;d++){let m=d/t;s[d]=this.getTangentAt(m,new B)}r[0]=new B,o[0]=new B;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(ue(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(ue(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Hr=class extends ti{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Dt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},El=class extends Hr{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function bu(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var Nd=new B,Ud=new B,Nh=new bu,Uh=new bu,Fh=new bu,Gr=class extends ti{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new B){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Ud.subVectors(s[0],s[1]).add(s[0]),c=Ud);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Nd.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Nd),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),d),S=Math.pow(u.distanceToSquared(f),d),v=Math.pow(f.distanceToSquared(h),d);S<1e-4&&(S=1),m<1e-4&&(m=S),v<1e-4&&(v=S),Nh.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,m,S,v),Uh.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,m,S,v),Fh.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,m,S,v)}else this.curveType==="catmullrom"&&(Nh.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Uh.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Fh.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return i.set(Nh.calc(l),Uh.calc(l),Fh.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new B().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Fd(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function Fg(n,t){let e=1-n;return e*e*t}function Og(n,t){return 2*(1-n)*n*t}function Bg(n,t){return n*n*t}function wo(n,t,e,i){return Fg(n,t)+Og(n,e)+Bg(n,i)}function kg(n,t){let e=1-n;return e*e*e*t}function zg(n,t){let e=1-n;return 3*e*e*n*t}function Hg(n,t){return 3*(1-n)*n*n*t}function Gg(n,t){return n*n*n*t}function Ao(n,t,e,i,s){return kg(n,t)+zg(n,e)+Hg(n,i)+Gg(n,s)}var Bo=class extends ti{constructor(t=new Dt,e=new Dt,i=new Dt,s=new Dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Dt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Ao(t,s.x,r.x,o.x,a.x),Ao(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Tl=class extends ti{constructor(t=new B,e=new B,i=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new B){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Ao(t,s.x,r.x,o.x,a.x),Ao(t,s.y,r.y,o.y,a.y),Ao(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ko=class extends ti{constructor(t=new Dt,e=new Dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Dt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},wl=class extends ti{constructor(t=new B,e=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new B){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new B){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},zo=class extends ti{constructor(t=new Dt,e=new Dt,i=new Dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Dt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(wo(t,s.x,r.x,o.x),wo(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ho=class extends ti{constructor(t=new B,e=new B,i=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new B){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(wo(t,s.x,r.x,o.x),wo(t,s.y,r.y,o.y),wo(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Go=class extends ti{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Dt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(Fd(a,l.x,c.x,h.x,u.x),Fd(a,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new Dt().fromArray(s))}return this}},Al=Object.freeze({__proto__:null,ArcCurve:El,CatmullRomCurve3:Gr,CubicBezierCurve:Bo,CubicBezierCurve3:Tl,EllipseCurve:Hr,LineCurve:ko,LineCurve3:wl,QuadraticBezierCurve:zo,QuadraticBezierCurve3:Ho,SplineCurve:Go}),Rl=class extends ti{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Al[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Al[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Si=class extends Rl{constructor(t){super(),this.type="Path",this.currentPoint=new Dt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new ko(this.currentPoint.clone(),new Dt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new zo(this.currentPoint.clone(),new Dt(t,e),new Dt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new Bo(this.currentPoint.clone(),new Dt(t,e),new Dt(i,s),new Dt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Go(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){let c=new Hr(t,e,i,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},xn=class extends Si{constructor(t){super(t),this.uuid=Qs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Si().fromJSON(s))}return this}};function Vg(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Up(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=Zg(n,t,r,e)),n.length>80*e){a=n[0],l=n[1];let h=a,u=l;for(let f=e;f<s;f+=e){let d=n[f],m=n[f+1];d<a&&(a=d),m<l&&(l=m),d>h&&(h=d),m>u&&(u=m)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Vo(r,o,e,a,l,c,0),o}function Up(n,t,e,i,s){let r;if(s===rx(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=Od(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=Od(o/i|0,n[o],n[o+1],r);return r&&Vr(r,r.next)&&(Xo(r),r=r.next),r}function Ws(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Vr(e,e.next)||We(e.prev,e,e.next)===0)){if(Xo(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Vo(n,t,e,i,s,r,o){if(!n)return;!o&&r&&Qg(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?Xg(n,i,s,r):Wg(n)){t.push(l.i,n.i,c.i),Xo(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=qg(Ws(n),t),Vo(n,t,e,i,s,r,2)):o===2&&Yg(n,t,e,i,s,r):Vo(Ws(n),t,e,i,s,r,1);break}}}function Wg(n){let t=n.prev,e=n,i=n.next;if(We(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=Math.min(s,r,o),u=Math.min(a,l,c),f=Math.max(s,r,o),d=Math.max(a,l,c),m=i.next;for(;m!==t;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&bo(s,a,r,l,o,c,m.x,m.y)&&We(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Xg(n,t,e,i){let s=n.prev,r=n,o=n.next;if(We(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,l,c),m=Math.min(h,u,f),S=Math.max(a,l,c),v=Math.max(h,u,f),x=Vh(d,m,t,e,i),_=Vh(S,v,t,e,i),R=n.prevZ,A=n.nextZ;for(;R&&R.z>=x&&A&&A.z<=_;){if(R.x>=d&&R.x<=S&&R.y>=m&&R.y<=v&&R!==s&&R!==o&&bo(a,h,l,u,c,f,R.x,R.y)&&We(R.prev,R,R.next)>=0||(R=R.prevZ,A.x>=d&&A.x<=S&&A.y>=m&&A.y<=v&&A!==s&&A!==o&&bo(a,h,l,u,c,f,A.x,A.y)&&We(A.prev,A,A.next)>=0))return!1;A=A.nextZ}for(;R&&R.z>=x;){if(R.x>=d&&R.x<=S&&R.y>=m&&R.y<=v&&R!==s&&R!==o&&bo(a,h,l,u,c,f,R.x,R.y)&&We(R.prev,R,R.next)>=0)return!1;R=R.prevZ}for(;A&&A.z<=_;){if(A.x>=d&&A.x<=S&&A.y>=m&&A.y<=v&&A!==s&&A!==o&&bo(a,h,l,u,c,f,A.x,A.y)&&We(A.prev,A,A.next)>=0)return!1;A=A.nextZ}return!0}function qg(n,t){let e=n;do{let i=e.prev,s=e.next.next;!Vr(i,s)&&Op(i,e,e.next,s)&&Wo(i,s)&&Wo(s,i)&&(t.push(i.i,e.i,s.i),Xo(e),Xo(e.next),e=n=s),e=e.next}while(e!==n);return Ws(e)}function Yg(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&nx(o,a)){let l=Bp(o,a);o=Ws(o,o.next),l=Ws(l,l.next),Vo(o,t,e,i,s,r,0),Vo(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function Zg(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=Up(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(ex(c))}s.sort($g);for(let r=0;r<s.length;r++)e=Jg(s[r],e);return e}function $g(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function Jg(n,t){let e=Kg(n,t);if(!e)return t;let i=Bp(e,n);return Ws(i,i.next),Ws(e,e.next)}function Kg(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(Vr(n,e))return e;do{if(Vr(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&Fp(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let u=Math.abs(s-e.y)/(i-e.x);Wo(e,n)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&jg(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function jg(n,t){return We(n.prev,n,t.prev)<0&&We(t.next,n,n.next)<0}function Qg(n,t,e,i){let s=n;do s.z===0&&(s.z=Vh(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,tx(s)}function tx(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function Vh(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function ex(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Fp(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function bo(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&Fp(n,t,e,i,s,r,o,a)}function nx(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!ix(n,t)&&(Wo(n,t)&&Wo(t,n)&&sx(n,t)&&(We(n.prev,n,t.prev)||We(n,t.prev,t))||Vr(n,t)&&We(n.prev,n,n.next)>0&&We(t.prev,t,t.next)>0)}function We(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Vr(n,t){return n.x===t.x&&n.y===t.y}function Op(n,t,e,i){let s=ja(We(n,t,e)),r=ja(We(n,t,i)),o=ja(We(e,i,n)),a=ja(We(e,i,t));return!!(s!==r&&o!==a||s===0&&Ka(n,e,t)||r===0&&Ka(n,i,t)||o===0&&Ka(e,n,i)||a===0&&Ka(e,t,i))}function Ka(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function ja(n){return n>0?1:n<0?-1:0}function ix(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Op(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Wo(n,t){return We(n.prev,n,n.next)<0?We(n,t,n.next)>=0&&We(n,n.prev,t)>=0:We(n,t,n.prev)<0||We(n,n.next,t)<0}function sx(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Bp(n,t){let e=Wh(n.i,n.x,n.y),i=Wh(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Od(n,t,e,i){let s=Wh(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Xo(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Wh(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function rx(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Xh=class{static triangulate(t,e,i=2){return Vg(t,e,i)}},Ui=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Bd(t),kd(i,t);let o=t.length;e.forEach(Bd);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,kd(i,e[l]);let a=Xh.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Bd(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function kd(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var ys=class n extends Me{constructor(t=new xn([new Dt(.5,.5),new Dt(-.5,.5),new Dt(-.5,-.5),new Dt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Kt(s,3)),this.setAttribute("uv",new Kt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:d-.1,S=e.bevelOffset!==void 0?e.bevelOffset:0,v=e.bevelSegments!==void 0?e.bevelSegments:3,x=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:ox,R,A=!1,L,M,p,E;if(x){R=x.getSpacedPoints(h),A=!0,f=!1;let ot=x.isCatmullRomCurve3?x.closed:!1;L=x.computeFrenetFrames(h,ot),M=new B,p=new B,E=new B}f||(v=0,d=0,m=0,S=0);let O=a.extractPoints(c),N=O.shape,H=O.holes;!Ui.isClockWise(N)&&(N=N.reverse());for(let ot=0,xt=H.length;ot<xt;ot++){let Mt=H[ot];Ui.isClockWise(Mt)&&(H[ot]=Mt.reverse())}function U(ot){let Mt=10000000000000001e-36,Pt=ot[0];for(let Et=1;Et<=ot.length;Et++){let Rt=Et%ot.length,Bt=ot[Rt],Vt=Bt.x-Pt.x,Xt=Bt.y-Pt.y,ne=Vt*Vt+Xt*Xt,V=Math.max(Math.abs(Bt.x),Math.abs(Bt.y),Math.abs(Pt.x),Math.abs(Pt.y)),be=Mt*V*V;if(ne<=be){ot.splice(Rt,1),Et--;continue}Pt=Bt}}U(N),H.forEach(U);let z=H.length,X=N;for(let ot=0;ot<z;ot++){let xt=H[ot];N=N.concat(xt)}function Y(ot,xt,Mt){return xt||se("ExtrudeGeometry: vec does not exist"),ot.clone().addScaledVector(xt,Mt)}let $=N.length;function Q(ot,xt,Mt){let Pt,Et,Rt,Bt=ot.x-xt.x,Vt=ot.y-xt.y,Xt=Mt.x-ot.x,ne=Mt.y-ot.y,V=Bt*Bt+Vt*Vt,be=Bt*ne-Vt*Xt;if(Math.abs(be)>Number.EPSILON){let Qt=Math.sqrt(V),tt=Math.sqrt(Xt*Xt+ne*ne),rt=xt.x-Vt/Qt,nt=xt.y+Bt/Qt,mt=Mt.x-ne/tt,bt=Mt.y+Xt/tt,y=((mt-rt)*ne-(bt-nt)*Xt)/(Bt*ne-Vt*Xt);Pt=rt+Bt*y-ot.x,Et=nt+Vt*y-ot.y;let g=Pt*Pt+Et*Et;if(g<=2)return new Dt(Pt,Et);Rt=Math.sqrt(g/2)}else{let Qt=!1;Bt>Number.EPSILON?Xt>Number.EPSILON&&(Qt=!0):Bt<-Number.EPSILON?Xt<-Number.EPSILON&&(Qt=!0):Math.sign(Vt)===Math.sign(ne)&&(Qt=!0),Qt?(Pt=-Vt,Et=Bt,Rt=Math.sqrt(V)):(Pt=Bt,Et=Vt,Rt=Math.sqrt(V/2))}return new Dt(Pt/Rt,Et/Rt)}let K=[];for(let ot=0,xt=X.length,Mt=xt-1,Pt=ot+1;ot<xt;ot++,Mt++,Pt++)Mt===xt&&(Mt=0),Pt===xt&&(Pt=0),K[ot]=Q(X[ot],X[Mt],X[Pt]);let ft=[],St,wt=K.concat();for(let ot=0,xt=z;ot<xt;ot++){let Mt=H[ot];St=[];for(let Pt=0,Et=Mt.length,Rt=Et-1,Bt=Pt+1;Pt<Et;Pt++,Rt++,Bt++)Rt===Et&&(Rt=0),Bt===Et&&(Bt=0),St[Pt]=Q(Mt[Pt],Mt[Rt],Mt[Bt]);ft.push(St),wt=wt.concat(St)}let At;if(v===0)At=Ui.triangulateShape(X,H);else{let ot=[],xt=[];for(let Mt=0;Mt<v;Mt++){let Pt=Mt/v,Et=d*Math.cos(Pt*Math.PI/2),Rt=m*Math.sin(Pt*Math.PI/2)+S;for(let Bt=0,Vt=X.length;Bt<Vt;Bt++){let Xt=Y(X[Bt],K[Bt],Rt);et(Xt.x,Xt.y,-Et),Pt===0&&ot.push(Xt)}for(let Bt=0,Vt=z;Bt<Vt;Bt++){let Xt=H[Bt];St=ft[Bt];let ne=[];for(let V=0,be=Xt.length;V<be;V++){let Qt=Y(Xt[V],St[V],Rt);et(Qt.x,Qt.y,-Et),Pt===0&&ne.push(Qt)}Pt===0&&xt.push(ne)}}At=Ui.triangulateShape(ot,xt)}let at=At.length,dt=m+S;for(let ot=0;ot<$;ot++){let xt=f?Y(N[ot],wt[ot],dt):N[ot];A?(p.copy(L.normals[0]).multiplyScalar(xt.x),M.copy(L.binormals[0]).multiplyScalar(xt.y),E.copy(R[0]).add(p).add(M),et(E.x,E.y,E.z)):et(xt.x,xt.y,0)}for(let ot=1;ot<=h;ot++)for(let xt=0;xt<$;xt++){let Mt=f?Y(N[xt],wt[xt],dt):N[xt];A?(p.copy(L.normals[ot]).multiplyScalar(Mt.x),M.copy(L.binormals[ot]).multiplyScalar(Mt.y),E.copy(R[ot]).add(p).add(M),et(E.x,E.y,E.z)):et(Mt.x,Mt.y,u/h*ot)}for(let ot=v-1;ot>=0;ot--){let xt=ot/v,Mt=d*Math.cos(xt*Math.PI/2),Pt=m*Math.sin(xt*Math.PI/2)+S;for(let Et=0,Rt=X.length;Et<Rt;Et++){let Bt=Y(X[Et],K[Et],Pt);et(Bt.x,Bt.y,u+Mt)}for(let Et=0,Rt=H.length;Et<Rt;Et++){let Bt=H[Et];St=ft[Et];for(let Vt=0,Xt=Bt.length;Vt<Xt;Vt++){let ne=Y(Bt[Vt],St[Vt],Pt);A?et(ne.x,ne.y+R[h-1].y,R[h-1].x+Mt):et(ne.x,ne.y,u+Mt)}}}Lt(),Ut();function Lt(){let ot=s.length/3;if(f){let xt=0,Mt=$*xt;for(let Pt=0;Pt<at;Pt++){let Et=At[Pt];q(Et[2]+Mt,Et[1]+Mt,Et[0]+Mt)}xt=h+v*2,Mt=$*xt;for(let Pt=0;Pt<at;Pt++){let Et=At[Pt];q(Et[0]+Mt,Et[1]+Mt,Et[2]+Mt)}}else{for(let xt=0;xt<at;xt++){let Mt=At[xt];q(Mt[2],Mt[1],Mt[0])}for(let xt=0;xt<at;xt++){let Mt=At[xt];q(Mt[0]+$*h,Mt[1]+$*h,Mt[2]+$*h)}}i.addGroup(ot,s.length/3-ot,0)}function Ut(){let ot=s.length/3,xt=0;Z(X,xt),xt+=X.length;for(let Mt=0,Pt=H.length;Mt<Pt;Mt++){let Et=H[Mt];Z(Et,xt),xt+=Et.length}i.addGroup(ot,s.length/3-ot,1)}function Z(ot,xt){let Mt=ot.length;for(;--Mt>=0;){let Pt=Mt,Et=Mt-1;Et<0&&(Et=ot.length-1);for(let Rt=0,Bt=h+v*2;Rt<Bt;Rt++){let Vt=$*Rt,Xt=$*(Rt+1),ne=xt+Pt+Vt,V=xt+Et+Vt,be=xt+Et+Xt,Qt=xt+Pt+Xt;it(ne,V,be,Qt)}}}function et(ot,xt,Mt){l.push(ot),l.push(xt),l.push(Mt)}function q(ot,xt,Mt){vt(ot),vt(xt),vt(Mt);let Pt=s.length/3,Et=_.generateTopUV(i,s,Pt-3,Pt-2,Pt-1);_t(Et[0]),_t(Et[1]),_t(Et[2])}function it(ot,xt,Mt,Pt){vt(ot),vt(xt),vt(Pt),vt(xt),vt(Mt),vt(Pt);let Et=s.length/3,Rt=_.generateSideWallUV(i,s,Et-6,Et-3,Et-2,Et-1);_t(Rt[0]),_t(Rt[1]),_t(Rt[3]),_t(Rt[1]),_t(Rt[2]),_t(Rt[3])}function vt(ot){s.push(l[ot*3+0]),s.push(l[ot*3+1]),s.push(l[ot*3+2])}function _t(ot){r.push(ot.x),r.push(ot.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return ax(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Al[s.type]().fromJSON(s)),new n(i,t.options)}},ox={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new Dt(r,o),new Dt(a,l),new Dt(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],f=t[s*3],d=t[s*3+1],m=t[s*3+2],S=t[r*3],v=t[r*3+1],x=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Dt(o,1-l),new Dt(c,1-u),new Dt(f,1-m),new Dt(S,1-x)]:[new Dt(a,1-l),new Dt(h,1-u),new Dt(d,1-m),new Dt(v,1-x)]}};function ax(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Xs=class n extends bl{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},qo=class n extends Me{constructor(t=[new Dt(0,-.5),new Dt(.5,0),new Dt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=ue(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new B,f=new Dt,d=new B,m=new B,S=new B,v=0,x=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:v=t[_+1].x-t[_].x,x=t[_+1].y-t[_].y,d.x=x*1,d.y=-v,d.z=x*0,S.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:S.normalize(),l.push(S.x,S.y,S.z);break;default:v=t[_+1].x-t[_].x,x=t[_+1].y-t[_].y,d.x=x*1,d.y=-v,d.z=x*0,m.copy(d),d.x+=S.x,d.y+=S.y,d.z+=S.z,d.normalize(),l.push(d.x,d.y,d.z),S.copy(m)}for(let _=0;_<=e;_++){let R=i+_*h*s,A=Math.sin(R),L=Math.cos(R);for(let M=0;M<=t.length-1;M++){u.x=t[M].x*A,u.y=t[M].y,u.z=t[M].x*L,o.push(u.x,u.y,u.z),f.x=_/e,f.y=M/(t.length-1),a.push(f.x,f.y);let p=l[3*M+0]*A,E=l[3*M+1],O=l[3*M+0]*L;c.push(p,E,O)}}for(let _=0;_<e;_++)for(let R=0;R<t.length-1;R++){let A=R+_*t.length,L=A,M=A+t.length,p=A+t.length+1,E=A+1;r.push(L,M,E),r.push(p,E,M)}this.setIndex(r),this.setAttribute("position",new Kt(o,3)),this.setAttribute("uv",new Kt(a,2)),this.setAttribute("normal",new Kt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var Se=class n extends Me{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=t/a,f=e/l,d=[],m=[],S=[],v=[];for(let x=0;x<h;x++){let _=x*f-o;for(let R=0;R<c;R++){let A=R*u-r;m.push(A,-_,0),S.push(0,0,1),v.push(R/a),v.push(1-x/l)}}for(let x=0;x<l;x++)for(let _=0;_<a;_++){let R=_+c*x,A=_+c*(x+1),L=_+1+c*(x+1),M=_+1+c*x;d.push(R,A,M),d.push(A,L,M)}this.setIndex(d),this.setAttribute("position",new Kt(m,3)),this.setAttribute("normal",new Kt(S,3)),this.setAttribute("uv",new Kt(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Wr=class n extends Me{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=t,f=(e-t)/s,d=new B,m=new Dt;for(let S=0;S<=s;S++){for(let v=0;v<=i;v++){let x=r+v/i*o;d.x=u*Math.cos(x),d.y=u*Math.sin(x),l.push(d.x,d.y,d.z),c.push(0,0,1),m.x=(d.x/e+1)/2,m.y=(d.y/e+1)/2,h.push(m.x,m.y)}u+=f}for(let S=0;S<s;S++){let v=S*(i+1);for(let x=0;x<i;x++){let _=x+v,R=_,A=_+i+1,L=_+i+2,M=_+1;a.push(R,A,M),a.push(A,L,M)}}this.setIndex(a),this.setAttribute("position",new Kt(l,3)),this.setAttribute("normal",new Kt(c,3)),this.setAttribute("uv",new Kt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Xr=class n extends Me{constructor(t=new xn([new Dt(0,.5),new Dt(-.5,-.5),new Dt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new Kt(s,3)),this.setAttribute("normal",new Kt(r,3)),this.setAttribute("uv",new Kt(o,2));function c(h){let u=s.length/3,f=h.extractPoints(e),d=f.shape,m=f.holes;Ui.isClockWise(d)===!1&&(d=d.reverse());for(let v=0,x=m.length;v<x;v++){let _=m[v];Ui.isClockWise(_)===!0&&(m[v]=_.reverse())}let S=Ui.triangulateShape(d,m);for(let v=0,x=m.length;v<x;v++){let _=m[v];d=d.concat(_)}for(let v=0,x=d.length;v<x;v++){let _=d[v];s.push(_.x,_.y,0),r.push(0,0,1),o.push(_.x,_.y)}for(let v=0,x=S.length;v<x;v++){let _=S[v],R=_[0]+u,A=_[1]+u,L=_[2]+u;i.push(R,A,L),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return lx(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];i.push(o)}return new n(i,t.curveSegments)}};function lx(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var Ln=class n extends Me{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new B,f=new B,d=[],m=[],S=[],v=[];for(let x=0;x<=i;x++){let _=[],R=x/i,A=o+R*a,L=t*Math.cos(A),M=Math.sqrt(t*t-L*L),p=0;x===0&&o===0?p=.5/e:x===i&&l===Math.PI&&(p=-.5/e);for(let E=0;E<=e;E++){let O=E/e,N=s+O*r;u.x=-M*Math.cos(N),u.y=L,u.z=M*Math.sin(N),m.push(u.x,u.y,u.z),f.copy(u).normalize(),S.push(f.x,f.y,f.z),v.push(O+p,1-R),_.push(c++)}h.push(_)}for(let x=0;x<i;x++)for(let _=0;_<e;_++){let R=h[x][_+1],A=h[x][_],L=h[x+1][_],M=h[x+1][_+1];(x!==0||o>0)&&d.push(R,A,M),(x!==i-1||l<Math.PI)&&d.push(A,L,M)}this.setIndex(d),this.setAttribute("position",new Kt(m,3)),this.setAttribute("normal",new Kt(S,3)),this.setAttribute("uv",new Kt(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ei=class n extends Me{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],u=[],f=new B,d=new B,m=new B;for(let S=0;S<=i;S++){let v=o+S/i*a;for(let x=0;x<=s;x++){let _=x/s*r;d.x=(t+e*Math.cos(v))*Math.cos(_),d.y=(t+e*Math.cos(v))*Math.sin(_),d.z=e*Math.sin(v),c.push(d.x,d.y,d.z),f.x=t*Math.cos(_),f.y=t*Math.sin(_),m.subVectors(d,f).normalize(),h.push(m.x,m.y,m.z),u.push(x/s),u.push(S/i)}}for(let S=1;S<=i;S++)for(let v=1;v<=s;v++){let x=(s+1)*S+v-1,_=(s+1)*(S-1)+v-1,R=(s+1)*(S-1)+v,A=(s+1)*S+v;l.push(x,_,A),l.push(_,R,A)}this.setIndex(l),this.setAttribute("position",new Kt(c,3)),this.setAttribute("normal",new Kt(h,3)),this.setAttribute("uv",new Kt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Yo=class n extends Me{constructor(t=new Ho(new B(-1,-1,0),new B(-1,1,0),new B(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new B,l=new B,c=new Dt,h=new B,u=[],f=[],d=[],m=[];S(),this.setIndex(m),this.setAttribute("position",new Kt(u,3)),this.setAttribute("normal",new Kt(f,3)),this.setAttribute("uv",new Kt(d,2));function S(){for(let R=0;R<e;R++)v(R);v(r===!1?e:0),_(),x()}function v(R){h=t.getPointAt(R/e,h);let A=o.normals[R],L=o.binormals[R];for(let M=0;M<=s;M++){let p=M/s*Math.PI*2,E=Math.sin(p),O=-Math.cos(p);l.x=O*A.x+E*L.x,l.y=O*A.y+E*L.y,l.z=O*A.z+E*L.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,u.push(a.x,a.y,a.z)}}function x(){for(let R=1;R<=e;R++)for(let A=1;A<=s;A++){let L=(s+1)*(R-1)+(A-1),M=(s+1)*R+(A-1),p=(s+1)*R+A,E=(s+1)*(R-1)+A;m.push(L,M,E),m.push(M,p,E)}}function _(){for(let R=0;R<=e;R++)for(let A=0;A<=s;A++)c.x=R/e,c.y=A/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new Al[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function tr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(zd(s))s.isRenderTargetTexture?(ie("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(zd(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Dn(n){let t={};for(let e=0;e<n.length;e++){let i=tr(n[e]);for(let s in i)t[s]=i[s]}return t}function zd(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function cx(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Eu(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:_e.workingColorSpace}var kp={clone:tr,merge:Dn},hx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ux=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,nn=class extends ki{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hx,this.fragmentShader=ux,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=tr(t.uniforms),this.uniformsGroups=cx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Ot().setHex(s.value);break;case"v2":this.uniforms[i].value=new Dt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new B().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Fe().fromArray(s.value);break;case"m3":this.uniforms[i].value=new le().fromArray(s.value);break;case"m4":this.uniforms[i].value=new me().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Cl=class extends nn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Je=class extends ki{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ot(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ic,this.normalScale=new Dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},qr=class extends Je{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Dt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ot(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ot(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ot(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return ue(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return ui('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){ui('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Il=class extends ki{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=yp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Pl=class extends ki{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function br(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Qa(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var _s=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ll=class extends _s{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:kh,endingEnd:kh}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case zh:r=t,a=2*e-i;break;case Hh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case zh:o=t,l=2*i-e;break;case Hh:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(i-e)/(s-e),S=m*m,v=S*m,x=-f*v+2*f*S-f*m,_=(1+f)*v+(-1.5-2*f)*S+(-.5+f)*m+1,R=(-1-d)*v+(1.5+d)*S+.5*m,A=d*v-d*S;for(let L=0;L!==a;++L)r[L]=x*o[h+L]+_*o[c+L]+R*o[l+L]+A*o[u+L];return r}},Dl=class extends _s{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},Nl=class extends _s{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ul=class extends _s{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(i-e)/(s-e),S=1-m;for(let v=0;v!==a;++v)r[v]=o[c+v]*S+o[l+v]*m;return r}let f=a*2,d=t-1;for(let m=0;m!==a;++m){let S=o[c+m],v=o[l+m],x=d*f+m*2,_=u[x],R=u[x+1],A=t*f+m*2,L=h[A],M=h[A+1],p=dx(i,e,_,L,s);r[m]=zp(p,S,R,M,v)}return r}};function zp(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function fx(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function dx(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=zp(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let l=fx(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var ni=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=br(e,this.TimeBufferType),this.values=br(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:br(t.times,Array),values:br(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Qa(t.settings)&&(i.settings={inTangents:br(t.settings.inTangents,Array),outTangents:br(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Nl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Dl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ll(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ul(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ro:e=this.InterpolantFactoryMethodDiscrete;break;case pl:e=this.InterpolantFactoryMethodLinear;break;case il:e=this.InterpolantFactoryMethodSmooth;break;case Bh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ie("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ro;case this.InterpolantFactoryMethodLinear:return pl;case this.InterpolantFactoryMethodSmooth:return il;case this.InterpolantFactoryMethodBezier:return Bh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Qa(this.settings)&&(Hd(this.settings.inTangents,t),Hd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Qa(this.settings)&&(Gd(this.settings.inTangents,t),Gd(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(se("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(se("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){se("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){se("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&tg(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){se("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===il,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*i,f=u-i,d=u+i;for(let m=0;m!==i;++m){let S=e[u+m];if(S!==e[f+m]||S!==e[d+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,f=o*i;for(let d=0;d!==i;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Qa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Hd(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Gd(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}ni.prototype.ValueTypeName="";ni.prototype.TimeBufferType=Float32Array;ni.prototype.ValueBufferType=Float32Array;ni.prototype.DefaultInterpolation=pl;var Ms=class extends ni{constructor(t,e,i){super(t,e,i)}};Ms.prototype.ValueTypeName="bool";Ms.prototype.ValueBufferType=Array;Ms.prototype.DefaultInterpolation=Ro;Ms.prototype.InterpolantFactoryMethodLinear=void 0;Ms.prototype.InterpolantFactoryMethodSmooth=void 0;var Fl=class extends ni{constructor(t,e,i,s){super(t,e,i,s)}};Fl.prototype.ValueTypeName="color";var Ol=class extends ni{constructor(t,e,i,s){super(t,e,i,s)}};Ol.prototype.ValueTypeName="number";var Bl=class extends _s{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)ln.slerpFlat(r,0,o,c-a,o,c,l);return r}},Zo=class extends ni{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Bl(this.times,this.values,this.getValueSize(),t)}};Zo.prototype.ValueTypeName="quaternion";Zo.prototype.InterpolantFactoryMethodSmooth=void 0;var Ss=class extends ni{constructor(t,e,i){super(t,e,i)}};Ss.prototype.ValueTypeName="string";Ss.prototype.ValueBufferType=Array;Ss.prototype.DefaultInterpolation=Ro;Ss.prototype.InterpolantFactoryMethodLinear=void 0;Ss.prototype.InterpolantFactoryMethodSmooth=void 0;var kl=class extends ni{constructor(t,e,i,s){super(t,e,i,s)}};kl.prototype.ValueTypeName="vector";var rl={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(Vd(n)||(this.files[n]=t))},get:function(n){if(this.enabled!==!1&&!Vd(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Vd(n){try{let t=n.slice(n.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var zl=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],m=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Hp=new zl,Yr=class{constructor(t){this.manager=t!==void 0?t:Hp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Yr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Er=new WeakMap,Hl=class extends Yr{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=rl.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let u=Er.get(o);u===void 0&&(u=[],Er.set(o,u)),u.push({onLoad:e,onError:s})}return o}let a=Pr("img");function l(){h(),e&&e(this);let u=Er.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}Er.delete(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),rl.remove(`image:${t}`);let f=Er.get(this)||[];for(let d=0;d<f.length;d++){let m=f[d];m.onError&&m.onError(u)}Er.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),rl.add(`image:${t}`,a),r.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}};var qs=class extends Yr{constructor(t){super(t)}load(t,e,i,s){let r=new In,o=new Hl(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}},$o=class extends Pn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ot(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ys=class extends $o{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Pn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ot(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Oh=new me,Wd=new B,Xd=new B,Gl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Dt(512,512),this.mapType=Gn,this.map=null,this.mapPass=null,this.matrix=new me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vs,this._frameExtents=new Dt(1,1),this._viewportCount=1,this._viewports=[new Fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Wd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Wd),Xd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Xd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Oh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Oh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Ir||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Oh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},tl=new B,el=new ln,Di=new B,Jo=class extends Pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new me,this.projectionMatrix=new me,this.projectionMatrixInverse=new me,this.coordinateSystem=hi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(tl,el,Di),Di.x===1&&Di.y===1&&Di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(tl,el,Di.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(tl,el,Di),Di.x===1&&Di.y===1&&Di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(tl,el,Di.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},xs=new B,qd=new Dt,Yd=new Dt,Mn=class extends Jo{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Dr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Eo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Dr*2*Math.atan(Math.tan(Eo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){xs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(xs.x,xs.y).multiplyScalar(-t/xs.z),xs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(xs.x,xs.y).multiplyScalar(-t/xs.z)}getViewSize(t,e){return this.getViewBounds(t,qd,Yd),e.subVectors(Yd,qd)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Eo*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ko=class extends Jo{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},qh=class extends Gl{constructor(){super(new Ko(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},bi=class extends $o{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pn.DEFAULT_UP),this.updateMatrix(),this.target=new Pn,this.shadow=new qh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Tr=-90,wr=1,Zr=class extends Pn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Mn(Tr,wr,t,e);s.layers=this.layers,this.add(s);let r=new Mn(Tr,wr,t,e);r.layers=this.layers,this.add(r);let o=new Mn(Tr,wr,t,e);o.layers=this.layers,this.add(o);let a=new Mn(Tr,wr,t,e);a.layers=this.layers,this.add(a);let l=new Mn(Tr,wr,t,e);l.layers=this.layers,this.add(l);let c=new Mn(Tr,wr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===hi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ir)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let S=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let v=!1;t.isWebGLRenderer===!0?v=t.state.buffers.depth.getReversed():v=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=S,t.setRenderTarget(i,5,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Vl=class extends Mn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Tu="\\[\\]\\.:\\/",px=new RegExp("["+Tu+"]","g"),wu="[^"+Tu+"]",mx="[^"+Tu.replace("\\.","")+"]",gx=/((?:WC+[\/:])*)/.source.replace("WC",wu),xx=/(WCOD+)?/.source.replace("WCOD",mx),vx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",wu),yx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",wu),_x=new RegExp("^"+gx+xx+vx+yx+"$"),Mx=["material","materials","bones","map"],nl=["__proto__","constructor","prototype"],Yh=class{constructor(t,e,i){let s=i||He.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},He=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(px,"")}static parseTrackName(t){let e=_x.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Mx.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ie("PropertyBinding: No target node found for track: "+this.path+".");return}if(nl.includes(i)||nl.includes(e.objectIndex)||nl.includes(s)||nl.includes(r)){se("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){se("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){se("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){se("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){se("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){se("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){se("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){se("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;se("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){se("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){se("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){se("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};He.Composite=Yh;He.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};He.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};He.prototype.GetterByBindingType=[He.prototype._getValue_direct,He.prototype._getValue_array,He.prototype._getValue_arrayElement,He.prototype._getValue_toArray];He.prototype.SetterByBindingTypeAndVersioning=[[He.prototype._setValue_direct,He.prototype._setValue_direct_setNeedsUpdate,He.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[He.prototype._setValue_array,He.prototype._setValue_array_setNeedsUpdate,He.prototype._setValue_array_setMatrixWorldNeedsUpdate],[He.prototype._setValue_arrayElement,He.prototype._setValue_arrayElement_setNeedsUpdate,He.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[He.prototype._setValue_fromArray,He.prototype._setValue_fromArray_setNeedsUpdate,He.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var fS=new Float32Array(1);var Zd=new me,Zs=class{constructor(t,e,i=0,s=1/0){this.ray=new Hs(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Ur,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):se("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Zd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Zd),this}intersectObject(t,e=!0,i=[]){return Zh(t,this,i,e),i.sort($d),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Zh(t[s],this,i,e);return i.sort($d),i}};function $d(n,t){return n.distance-t.distance}function Zh(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Zh(r[o],t,e,!0)}}var Lu=class Lu{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};Lu.prototype.isMatrix2=!0;var $h=Lu;function Au(n,t,e,i){let s=Sx(i);switch(e){case pu:return n*t;case Jl:return n*t/s.components*s.byteLength;case Kl:return n*t/s.components*s.byteLength;case Ts:return n*t*2/s.components*s.byteLength;case jl:return n*t*2/s.components*s.byteLength;case mu:return n*t*3/s.components*s.byteLength;case Ai:return n*t*4/s.components*s.byteLength;case Ql:return n*t*4/s.components*s.byteLength;case ea:case na:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ia:case sa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ec:case ic:return Math.max(n,16)*Math.max(t,8)/4;case tc:case nc:return Math.max(n,8)*Math.max(t,8)/2;case sc:case rc:case ac:case lc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case oc:case ra:case cc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case hc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case uc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case fc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case dc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case pc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case mc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case gc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case xc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case vc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case yc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case _c:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Mc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Sc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case bc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Ec:case Tc:case wc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Ac:case Rc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case oa:case Cc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Sx(n){switch(n){case Gn:case hu:return{byteLength:1,components:1};case jr:case uu:case wi:return{byteLength:2,components:1};case Zl:case $l:return{byteLength:2,components:4};case Ti:case Yl:case Fn:return{byteLength:4,components:1};case fu:case du:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ie("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function cm(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Cx(n){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,f=h.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,h,u),l.onUploadCallback();let m;if(h instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=n.HALF_FLOAT;else if(h instanceof Uint16Array)m=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=n.SHORT;else if(h instanceof Uint32Array)m=n.UNSIGNED_INT;else if(h instanceof Int32Array)m=n.INT;else if(h instanceof Int8Array)m=n.BYTE;else if(h instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function i(l,c,h){let u=c.array,f=c.updateRanges;if(n.bindBuffer(h,l),f.length===0)n.bufferSubData(h,0,u);else{f.sort(s);let d=0;for(let m=1;m<f.length;m++){let S=f[d],v=f[m];v.start<=S.start+S.count+1?S.count=Math.max(S.count,v.start+v.count-S.start):(++d,f[d]=v)}f.length=d+1;for(let m=0,S=f.length;m<S;m++){let v=f[m];n.bufferSubData(h,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var Ix=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Px=`#ifdef USE_ALPHAHASH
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
#endif`,Lx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Dx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Nx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ux=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Fx=`#ifdef USE_AOMAP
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
#endif`,Ox=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Bx=`#ifdef USE_BATCHING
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
#endif`,kx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,zx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Hx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Gx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Vx=`#ifdef USE_IRIDESCENCE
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
#endif`,Wx=`#ifdef USE_BUMPMAP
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
#endif`,Xx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,qx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Yx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Zx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$x=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Jx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Kx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,jx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Qx=`#define PI 3.141592653589793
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
} // validated`,tv=`vec3 transformedNormal = objectNormal;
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
#endif`,ev=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,nv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,iv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,rv="gl_FragColor = linearToOutputTexel( gl_FragColor );",ov=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,av=`#ifdef USE_ENVMAP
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
#endif`,lv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,cv=`#ifdef USE_ENVMAP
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
#endif`,hv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,uv=`#ifdef USE_ENVMAP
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
#endif`,fv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,dv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,pv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,mv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gv=`#ifdef USE_GRADIENTMAP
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
}`,xv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,vv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,yv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_v=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Mv=`#ifdef USE_ANISOTROPY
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
#endif`,Sv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,bv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ev=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Tv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,wv=`PhysicalMaterial material;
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
#endif`,Av=`uniform sampler2D dfgLUT;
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
}`,Rv=`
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
#endif`,Cv=`#if defined( RE_IndirectDiffuse )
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
#endif`,Iv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Pv=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Lv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Dv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Nv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Uv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Fv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ov=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Bv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,kv=`#if defined( USE_POINTS_UV )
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
#endif`,zv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Gv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Vv=`#if defined( USE_MORPHCOLORS )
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
#endif`,Wv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xv=`#ifdef USE_MORPHTARGETS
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
#endif`,qv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Zv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,$v=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,jv=`#ifdef USE_NORMALMAP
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
#endif`,Qv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ty=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ey=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ny=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,iy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,sy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ry=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,oy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ay=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ly=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,cy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,hy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,uy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,py=`float getShadowMask() {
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
}`,my=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,gy=`#ifdef USE_SKINNING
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
#endif`,xy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,vy=`#ifdef USE_SKINNING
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
#endif`,yy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_y=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,My=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Sy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,by=`#ifdef USE_TRANSMISSION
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
#endif`,Ey=`#ifdef USE_TRANSMISSION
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
#endif`,Ty=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ay=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ry=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Cy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Iy=`uniform sampler2D t2D;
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
}`,Py=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ly=`uniform float backgroundBlurriness;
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
}`,Dy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ny=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Uy=`#include <common>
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
}`,Fy=`#if DEPTH_PACKING == 3200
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
}`,Oy=`#define DISTANCE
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
}`,By=`#define DISTANCE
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
}`,ky=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,zy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hy=`uniform float scale;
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
}`,Gy=`uniform vec3 diffuse;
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
}`,Vy=`#include <common>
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
}`,Wy=`uniform vec3 diffuse;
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
}`,Xy=`#define LAMBERT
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
}`,qy=`#define LAMBERT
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
}`,Yy=`#define MATCAP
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
}`,Zy=`#define MATCAP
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
}`,$y=`#define NORMAL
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
}`,Jy=`#define NORMAL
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
}`,Ky=`#define PHONG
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
}`,jy=`#define PHONG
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
}`,Qy=`#define STANDARD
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
}`,t_=`#define STANDARD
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
}`,e_=`#define TOON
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
}`,n_=`#define TOON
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
}`,i_=`uniform float size;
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
}`,s_=`uniform vec3 diffuse;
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
}`,r_=`#include <common>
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
}`,o_=`uniform vec3 color;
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
}`,a_=`uniform float rotation;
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
}`,l_=`uniform vec3 diffuse;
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
}`,pe={alphahash_fragment:Ix,alphahash_pars_fragment:Px,alphamap_fragment:Lx,alphamap_pars_fragment:Dx,alphatest_fragment:Nx,alphatest_pars_fragment:Ux,aomap_fragment:Fx,aomap_pars_fragment:Ox,batching_pars_vertex:Bx,batching_vertex:kx,begin_vertex:zx,beginnormal_vertex:Hx,bsdfs:Gx,iridescence_fragment:Vx,bumpmap_pars_fragment:Wx,clipping_planes_fragment:Xx,clipping_planes_pars_fragment:qx,clipping_planes_pars_vertex:Yx,clipping_planes_vertex:Zx,color_fragment:$x,color_pars_fragment:Jx,color_pars_vertex:Kx,color_vertex:jx,common:Qx,defaultnormal_vertex:tv,displacementmap_pars_vertex:ev,displacementmap_vertex:nv,emissivemap_fragment:iv,emissivemap_pars_fragment:sv,colorspace_fragment:rv,colorspace_pars_fragment:ov,envmap_fragment:av,envmap_common_pars_fragment:lv,envmap_pars_fragment:cv,envmap_pars_vertex:hv,envmap_physical_pars_fragment:Mv,envmap_vertex:uv,fog_vertex:fv,fog_pars_vertex:dv,fog_fragment:pv,fog_pars_fragment:mv,gradientmap_pars_fragment:gv,lightmap_pars_fragment:xv,lights_lambert_fragment:vv,lights_lambert_pars_fragment:yv,lights_pars_begin:_v,lights_toon_fragment:Sv,lights_toon_pars_fragment:bv,lights_phong_fragment:Ev,lights_phong_pars_fragment:Tv,lights_physical_fragment:wv,lights_physical_pars_fragment:Av,lights_fragment_begin:Rv,lights_fragment_maps:Cv,lights_fragment_end:Iv,lightprobes_pars_fragment:Pv,logdepthbuf_fragment:Lv,logdepthbuf_pars_fragment:Dv,logdepthbuf_pars_vertex:Nv,logdepthbuf_vertex:Uv,map_fragment:Fv,map_pars_fragment:Ov,map_particle_fragment:Bv,map_particle_pars_fragment:kv,metalnessmap_fragment:zv,metalnessmap_pars_fragment:Hv,morphinstance_vertex:Gv,morphcolor_vertex:Vv,morphnormal_vertex:Wv,morphtarget_pars_vertex:Xv,morphtarget_vertex:qv,normal_fragment_begin:Yv,normal_fragment_maps:Zv,normal_pars_fragment:$v,normal_pars_vertex:Jv,normal_vertex:Kv,normalmap_pars_fragment:jv,clearcoat_normal_fragment_begin:Qv,clearcoat_normal_fragment_maps:ty,clearcoat_pars_fragment:ey,iridescence_pars_fragment:ny,opaque_fragment:iy,packing:sy,premultiplied_alpha_fragment:ry,project_vertex:oy,dithering_fragment:ay,dithering_pars_fragment:ly,roughnessmap_fragment:cy,roughnessmap_pars_fragment:hy,shadowmap_pars_fragment:uy,shadowmap_pars_vertex:fy,shadowmap_vertex:dy,shadowmask_pars_fragment:py,skinbase_vertex:my,skinning_pars_vertex:gy,skinning_vertex:xy,skinnormal_vertex:vy,specularmap_fragment:yy,specularmap_pars_fragment:_y,tonemapping_fragment:My,tonemapping_pars_fragment:Sy,transmission_fragment:by,transmission_pars_fragment:Ey,uv_pars_fragment:Ty,uv_pars_vertex:wy,uv_vertex:Ay,worldpos_vertex:Ry,background_vert:Cy,background_frag:Iy,backgroundCube_vert:Py,backgroundCube_frag:Ly,cube_vert:Dy,cube_frag:Ny,depth_vert:Uy,depth_frag:Fy,distance_vert:Oy,distance_frag:By,equirect_vert:ky,equirect_frag:zy,linedashed_vert:Hy,linedashed_frag:Gy,meshbasic_vert:Vy,meshbasic_frag:Wy,meshlambert_vert:Xy,meshlambert_frag:qy,meshmatcap_vert:Yy,meshmatcap_frag:Zy,meshnormal_vert:$y,meshnormal_frag:Jy,meshphong_vert:Ky,meshphong_frag:jy,meshphysical_vert:Qy,meshphysical_frag:t_,meshtoon_vert:e_,meshtoon_frag:n_,points_vert:i_,points_frag:s_,shadow_vert:r_,shadow_frag:o_,sprite_vert:a_,sprite_frag:l_},ua=class extends jn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Uo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new en(5,5,5),r=new nn({name:"CubemapFromEquirect",uniforms:tr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ge,blending:$s});r.uniforms.tEquirect.value=e;let o=new $t(s,r),a=e.minFilter;return e.minFilter===Ks&&(e.minFilter=Un),new Zr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Dc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Zr(1,10,null),this._boxMesh=new $t(new en(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===is||t.mapping===Es?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vp(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Gp(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Nc(n,t,e){return new ua(n,{minFilter:Ks,generateMipmaps:t,type:wi,colorSpace:Co,depthBuffer:e})}function eo(n,t,e){return new nn({name:n,uniforms:t,vertexShader:pe.cube_vert,fragmentShader:e,side:Ge,blending:$s,depthTest:!1,depthWrite:!1})}function Gp(n){return eo(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Vp(n){return eo(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var c_=256,Wp=256,h_=512,Uu=class{constructor(t){this._cubeMapGenerator=new Dc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(aa(6/r),16),c_),a=Math.min(2*o,Wp),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=Nc(o,!1,!1),i.texture.minFilter=Un);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=u_());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/a),f.sourceSize.value=a,f.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===is||t.mapping===Es?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(aa(s),Wp),h_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Nc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function u_(){return eo("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Gt={common:{diffuse:{value:new Ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new le}},envmap:{envMap:{value:null},envMapRotation:{value:new le},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new le},normalScale:{value:new Dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ot(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0},uvTransform:{value:new le}},sprite:{diffuse:{value:new Ot(16777215)},opacity:{value:1},center:{value:new Dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}}},Vi={basic:{uniforms:Dn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.fog]),vertexShader:pe.meshbasic_vert,fragmentShader:pe.meshbasic_frag},lambert:{uniforms:Dn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,Gt.lights,{emissive:{value:new Ot(0)},envMapIntensity:{value:1}}]),vertexShader:pe.meshlambert_vert,fragmentShader:pe.meshlambert_frag},phong:{uniforms:Dn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,Gt.lights,{emissive:{value:new Ot(0)},specular:{value:new Ot(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:pe.meshphong_vert,fragmentShader:pe.meshphong_frag},standard:{uniforms:Dn([Gt.common,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.roughnessmap,Gt.metalnessmap,Gt.fog,Gt.lights,{emissive:{value:new Ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag},toon:{uniforms:Dn([Gt.common,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.gradientmap,Gt.fog,Gt.lights,{emissive:{value:new Ot(0)}}]),vertexShader:pe.meshtoon_vert,fragmentShader:pe.meshtoon_frag},matcap:{uniforms:Dn([Gt.common,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,{matcap:{value:null}}]),vertexShader:pe.meshmatcap_vert,fragmentShader:pe.meshmatcap_frag},points:{uniforms:Dn([Gt.points,Gt.fog]),vertexShader:pe.points_vert,fragmentShader:pe.points_frag},dashed:{uniforms:Dn([Gt.common,Gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pe.linedashed_vert,fragmentShader:pe.linedashed_frag},depth:{uniforms:Dn([Gt.common,Gt.displacementmap]),vertexShader:pe.depth_vert,fragmentShader:pe.depth_frag},normal:{uniforms:Dn([Gt.common,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,{opacity:{value:1}}]),vertexShader:pe.meshnormal_vert,fragmentShader:pe.meshnormal_frag},sprite:{uniforms:Dn([Gt.sprite,Gt.fog]),vertexShader:pe.sprite_vert,fragmentShader:pe.sprite_frag},background:{uniforms:{uvTransform:{value:new le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pe.background_vert,fragmentShader:pe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new le}},vertexShader:pe.backgroundCube_vert,fragmentShader:pe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pe.cube_vert,fragmentShader:pe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pe.equirect_vert,fragmentShader:pe.equirect_frag},distance:{uniforms:Dn([Gt.common,Gt.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pe.distance_vert,fragmentShader:pe.distance_frag},shadow:{uniforms:Dn([Gt.lights,Gt.fog,{color:{value:new Ot(0)},opacity:{value:1}}]),vertexShader:pe.shadow_vert,fragmentShader:pe.shadow_frag}};Vi.physical={uniforms:Dn([Vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new le},clearcoatNormalScale:{value:new Dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new le},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new le},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new le},sheen:{value:0},sheenColor:{value:new Ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new le},transmissionSamplerSize:{value:new Dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new le},attenuationDistance:{value:0},attenuationColor:{value:new Ot(0)},specularColor:{value:new Ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new le},anisotropyVector:{value:new Dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new le}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag};var Pc={r:0,b:0,g:0},f_=new me,hm=new le;hm.set(-1,0,0,0,1,0,0,0,1);function d_(n,t,e,i,s,r){let o=new Ot(0),a=s===!0?0:1,l,c,h=null,u=0,f=null,d=new WeakMap,m=null;function S(L){let M=L.isScene===!0?L.background:null;if(M&&M.isTexture){let p=M.mapping;(p===is||p===Es||p===Qo||p===ta)&&L.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=v(L):M=t.get(M)}return M}function v(L){let M=L.background,p=d.get(L);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},d.set(L,p));let E=L.backgroundBlurriness;if(p.texture!==M||p.version!==M.pmremVersion||p.blurriness!==E){let O=M.image;if(!(O&&(M.isCubeTexture===!0?O.length===6&&O.includes(void 0)===!1:O.height>0)))return null;m===null&&(m=new Uu(n)),p.renderTarget=m.fromTexture(M,E,p.renderTarget),p.texture!==M&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),M.addEventListener("dispose",p.onTextureDispose),p.texture=M),p.version=M.pmremVersion,p.blurriness=E}return p.renderTarget.texture}function x(L){let M=!1,p=S(L);p===null?R(o,a):p&&p.isColor&&(R(p,1),M=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(L,M){let p=S(M);p&&p.isCubeTexture?(c===void 0&&(c=new $t(new en(1,1,1),new nn({name:"BackgroundCubeMaterial",uniforms:tr(Vi.backgroundCube.uniforms),vertexShader:Vi.backgroundCube.vertexShader,fragmentShader:Vi.backgroundCube.fragmentShader,side:Ge,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,O,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(f_.makeRotationFromEuler(M.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(hm),c.material.toneMapped=_e.getTransfer(p.colorSpace)!==Ie,(h!==p||u!==p.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=p,u=p.version,f=n.toneMapping),c.layers.enableAll(),L.unshift(c,c.geometry,c.material,0,0,null)):p&&p.isTexture&&(l===void 0&&(l=new $t(new Se(2,2),new nn({name:"BackgroundMaterial",uniforms:tr(Vi.background.uniforms),vertexShader:Vi.background.vertexShader,fragmentShader:Vi.background.fragmentShader,side:bs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=_e.getTransfer(p.colorSpace)!==Ie,p.matrixAutoUpdate===!0&&p.updateMatrix(),l.material.uniforms.uvTransform.value.copy(p.matrix),(h!==p||u!==p.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=p,u=p.version,f=n.toneMapping),l.layers.enableAll(),L.unshift(l,l.geometry,l.material,0,0,null))}function R(L,M){L.getRGB(Pc,Eu(n)),e.buffers.color.setClear(Pc.r,Pc.g,Pc.b,M,r)}function A(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return o},setClearColor:function(L,M=1){o.set(L),a=M,R(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(L){a=L,R(o,a)},render:x,addToRenderList:_,dispose:A}}function p_(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(H,G,U,z,X){let Y=!1,$=u(H,z,U,G);r!==$&&(r=$,c(r.object)),Y=d(H,z,U,X),Y&&m(H,z,U,X),X!==null&&t.update(X,n.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,A(H,G,U,z),X!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function l(){return n.createVertexArray()}function c(H){return n.bindVertexArray(H)}function h(H){return n.deleteVertexArray(H)}function u(H,G,U,z){let X=z.wireframe===!0,Y=i[G.id];Y===void 0&&(Y={},i[G.id]=Y);let $=H.isInstancedMesh===!0?H.id:0,Q=Y[$];Q===void 0&&(Q={},Y[$]=Q);let K=Q[U.id];K===void 0&&(K={},Q[U.id]=K);let ft=K[X];return ft===void 0&&(ft=f(l()),K[X]=ft),ft}function f(H){let G=[],U=[],z=[];for(let X=0;X<e;X++)G[X]=0,U[X]=0,z[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:U,attributeDivisors:z,object:H,attributes:{},index:null}}function d(H,G,U,z){let X=r.attributes,Y=G.attributes,$=0,Q=U.getAttributes();for(let K in Q)if(Q[K].location>=0){let St=X[K],wt=Y[K];if(wt===void 0&&(K==="instanceMatrix"&&H.instanceMatrix&&(wt=H.instanceMatrix),K==="instanceColor"&&H.instanceColor&&(wt=H.instanceColor)),St===void 0||St.attribute!==wt||wt&&St.data!==wt.data)return!0;$++}return r.attributesNum!==$||r.index!==z}function m(H,G,U,z){let X={},Y=G.attributes,$=0,Q=U.getAttributes();for(let K in Q)if(Q[K].location>=0){let St=Y[K];St===void 0&&(K==="instanceMatrix"&&H.instanceMatrix&&(St=H.instanceMatrix),K==="instanceColor"&&H.instanceColor&&(St=H.instanceColor));let wt={};wt.attribute=St,St&&St.data&&(wt.data=St.data),X[K]=wt,$++}r.attributes=X,r.attributesNum=$,r.index=z}function S(){let H=r.newAttributes;for(let G=0,U=H.length;G<U;G++)H[G]=0}function v(H){x(H,0)}function x(H,G){let U=r.newAttributes,z=r.enabledAttributes,X=r.attributeDivisors;U[H]=1,z[H]===0&&(n.enableVertexAttribArray(H),z[H]=1),X[H]!==G&&(n.vertexAttribDivisor(H,G),X[H]=G)}function _(){let H=r.newAttributes,G=r.enabledAttributes;for(let U=0,z=G.length;U<z;U++)G[U]!==H[U]&&(n.disableVertexAttribArray(U),G[U]=0)}function R(H,G,U,z,X,Y,$){$===!0?n.vertexAttribIPointer(H,G,U,X,Y):n.vertexAttribPointer(H,G,U,z,X,Y)}function A(H,G,U,z){S();let X=z.attributes,Y=U.getAttributes(),$=G.defaultAttributeValues;for(let Q in Y){let K=Y[Q];if(K.location>=0){let ft=X[Q];if(ft===void 0&&(Q==="instanceMatrix"&&H.instanceMatrix&&(ft=H.instanceMatrix),Q==="instanceColor"&&H.instanceColor&&(ft=H.instanceColor)),ft!==void 0){let St=ft.normalized,wt=ft.itemSize,At=t.get(ft);if(At===void 0)continue;let at=At.buffer,dt=At.type,Lt=At.bytesPerElement,Ut=dt===n.INT||dt===n.UNSIGNED_INT||ft.gpuType===Yl;if(ft.isInterleavedBufferAttribute){let Z=ft.data,et=Z.isInterleavedBuffer===!0?Z.stride:Z.itemSize,q=ft.offset;if(Z.isInstancedInterleavedBuffer||Z.isInstancedBufferAttribute){for(let it=0;it<K.locationSize;it++)x(K.location+it,Z.meshPerAttribute);H.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let it=0;it<K.locationSize;it++)v(K.location+it);n.bindBuffer(n.ARRAY_BUFFER,at);for(let it=0;it<K.locationSize;it++)R(K.location+it,wt/K.locationSize,dt,St,et*Lt,(q+wt/K.locationSize*it)*Lt,Ut)}else{if(ft.isInstancedBufferAttribute){for(let Z=0;Z<K.locationSize;Z++)x(K.location+Z,ft.meshPerAttribute);H.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let Z=0;Z<K.locationSize;Z++)v(K.location+Z);n.bindBuffer(n.ARRAY_BUFFER,at);for(let Z=0;Z<K.locationSize;Z++)R(K.location+Z,wt/K.locationSize,dt,St,wt*Lt,wt/K.locationSize*Z*Lt,Ut)}}else if($!==void 0){let St=$[Q];if(St!==void 0)switch(St.length){case 2:n.vertexAttrib2fv(K.location,St);break;case 3:n.vertexAttrib3fv(K.location,St);break;case 4:n.vertexAttrib4fv(K.location,St);break;default:n.vertexAttrib1fv(K.location,St)}}}}_()}function L(){O();for(let H in i){let G=i[H];for(let U in G){let z=G[U];for(let X in z){let Y=z[X];for(let $ in Y)h(Y[$].object),delete Y[$];delete z[X]}}delete i[H]}}function M(H){if(i[H.id]===void 0)return;let G=i[H.id];for(let U in G){let z=G[U];for(let X in z){let Y=z[X];for(let $ in Y)h(Y[$].object),delete Y[$];delete z[X]}}delete i[H.id]}function p(H){for(let G in i){let U=i[G];for(let z in U){let X=U[z];if(X[H.id]===void 0)continue;let Y=X[H.id];for(let $ in Y)h(Y[$].object),delete Y[$];delete X[H.id]}}}function E(H){for(let G in i){let U=i[G],z=H.isInstancedMesh===!0?H.id:0,X=U[z];if(X!==void 0){for(let Y in X){let $=X[Y];for(let Q in $)h($[Q].object),delete $[Q];delete X[Y]}delete U[z],Object.keys(U).length===0&&delete i[G]}}}function O(){N(),o=!0,r!==s&&(r=s,c(r.object))}function N(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:O,resetDefaultState:N,dispose:L,releaseStatesOfGeometry:M,releaseStatesOfObject:E,releaseStatesOfProgram:p,initAttributes:S,enableAttribute:v,disableUnusedAttributes:_}}function m_(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];e.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function g_(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let p=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(p){return!(p!==Ai&&i.convert(p)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(p){let E=p===wi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(p!==Gn&&p!==Fn&&!E&&i.convert(p)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(ie("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&ie("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&ie("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=n.getParameter(n.MAX_TEXTURE_SIZE),v=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),x=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),R=n.getParameter(n.MAX_VARYING_VECTORS),A=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),L=n.getParameter(n.MAX_SAMPLES),M=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:m,maxTextureSize:S,maxCubemapSize:v,maxAttributes:x,maxVertexUniforms:_,maxVaryings:R,maxFragmentUniforms:A,maxSamples:L,samples:M}}function x_(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Kn,a=new le,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,S=u.clipIntersection,v=u.clipShadows,x=n.get(u);if(!s||m===null||m.length===0||r&&!v)r?h(null):c();else{let _=r?0:i,R=_*4,A=x.clippingState||null;l.value=A,A=h(m,f,R,d);for(let L=0;L!==R;++L)A[L]=e[L];x.clippingState=A,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,m){let S=u!==null?u.length:0,v=null;if(S!==0){if(v=l.value,m!==!0||v===null){let x=d+S*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(v===null||v.length<x)&&(v=new Float32Array(x));for(let R=0,A=d;R!==S;++R,A+=4)o.copy(u[R]).applyMatrix4(_,a),o.normal.toArray(v,A),v[A+3]=o.constant}l.value=v,l.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,v}}var Xp=256,v_=3,y_=20,um=256,fm=16,__=3,M_=new B,S_=new Ot,to=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Dc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=M_}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,m=l.autoClearStencil,S=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,S===null&&(t.background=l.getClearColor(S_));let v=new Zr(i,s,h);return v.position.copy(a),v.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=m,t.background=S,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Xp,aa(t))}_fromTexture(t,e){t.mapping===is||t.mapping===Es?this._setSize(t.image.length===0?Xp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Nc(t,!1,!1),i=Math.log2(t)-v_;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Nc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=b_(),this._integrationMaterial=E_());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/fm);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-__)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(um*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=T_());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function b_(){return eo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${um}u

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
	`)}function E_(){return eo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:fm}},`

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
	`)}function T_(){return eo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${y_}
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
	`)}function w_(n){let t=new WeakMap,e=new WeakMap,i=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Qo||d===ta)if(t.has(f)){let m=t.get(f).texture;return a(m,f.mapping)}else{let m=f.image;if(m&&m.height>0){let S=new ua(m.height);return S.fromEquirectangularTexture(n,f),t.set(f,S),f.addEventListener("dispose",c),a(S.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,m=d===Qo||d===ta,S=d===is||d===Es;if(m||S){let v=e.get(f),x=v!==void 0?v.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==x)return i===null&&(i=new to(n)),v=m?i.fromEquirectangular(f,v):i.fromCubemap(f,v),v.texture.pmremVersion=f.pmremVersion,e.set(f,v),v.texture;if(v!==void 0)return v.texture;{let _=f.image;return m&&_&&_.height>0||S&&_&&l(_)?(i===null&&(i=new to(n)),v=m?i.fromEquirectangular(f):i.fromCubemap(f),v.texture.pmremVersion=f.pmremVersion,e.set(f,v),f.addEventListener("dispose",h),v.texture):null}}}return f}function a(f,d){return d===Qo?f.mapping=is:d===ta&&(f.mapping=Es),f}function l(f){let d=0,m=6;for(let S=0;S<m;S++)f[S]!==void 0&&d++;return d===m}function c(f){let d=f.target;d.removeEventListener("dispose",c);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function A_(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&ui("WebGLRenderer: "+i+" extension not supported."),s}}}function R_(n,t,e,i){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let v in m.attributes)t.remove(m.attributes[v]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let S=r.get(m);S&&(t.remove(S),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,S){return s[S.id]!==void 0||(S.addEventListener("dispose",a),s[S.id]=new WeakRef(S),o.register(S,S.id,S),e.memory.geometries++),S}function h(m){let S=m.attributes;for(let v in S)t.update(S[v],n.ARRAY_BUFFER)}function u(m){let S=m.index,v=m.attributes.position,x=0;if(v===void 0)return;let _=S!==null?S.count:v.count-1,R=v.count>=65535?Br:Or,A=new R(Math.ceil(_/3)*6,1),L=A.array;if(S!==null){let p=S.array;x=S.version;for(let E=0,O=0;E<_;E+=3){let N=p[E+0],H=p[E+1],G=p[E+2];L[O++]=N,L[O++]=H,L[O++]=H,L[O++]=G,L[O++]=G,L[O++]=N}}else{x=v.version;for(let p=0,E=0;p<_;p+=3){let O=p+0,N=p+1,H=p+2;L[E++]=O,L[E++]=N,L[E++]=N,L[E++]=H,L[E++]=H,L[E++]=O}}A.version=x;let M=r.get(m);M&&t.remove(M),r.set(m,A)}function f(m){let S=r.get(m);if(S){let v=m.index;v!==null&&S.version<v.version&&u(m)}else u(m);return r.get(m)}function d(){for(let m in s){let S=s[m].deref();S!==void 0&&l(S)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function C_(n,t,e){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){n.drawElements(i,f,r,u*o),e.update(f,i,1)}function c(u,f,d){d!==0&&(n.drawElementsInstanced(i,f,r,u*o,d),e.update(f,i,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,u,0,d);let S=0;for(let v=0;v<d;v++)S+=f[v];e.update(S,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function I_(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:se("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function P_(n,t,e){let i=new WeakMap,s=new Fe;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let O=function(){p.dispose(),i.delete(a),a.removeEventListener("dispose",O)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,S=a.morphAttributes.color!==void 0,v=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],R=0;d===!0&&(R=1),m===!0&&(R=2),S===!0&&(R=3);let A=a.attributes.position.count*R,L=1;A>t.maxTextureSize&&(L=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);let M=new Float32Array(A*L*4*u),p=new Po(M,A,L,u);p.type=Fn,p.needsUpdate=!0;let E=R*4;for(let N=0;N<u;N++){let H=v[N],G=x[N],U=_[N],z=A*L*4*N;for(let X=0;X<H.count;X++){let Y=X*E;d===!0&&(s.fromBufferAttribute(H,X),M[z+Y+0]=s.x,M[z+Y+1]=s.y,M[z+Y+2]=s.z,M[z+Y+3]=0),m===!0&&(s.fromBufferAttribute(G,X),M[z+Y+4]=s.x,M[z+Y+5]=s.y,M[z+Y+6]=s.z,M[z+Y+7]=0),S===!0&&(s.fromBufferAttribute(U,X),M[z+Y+8]=s.x,M[z+Y+9]=s.y,M[z+Y+10]=s.z,M[z+Y+11]=U.itemSize===4?s.w:1)}}f={count:u,texture:p,size:new Dt(A,L)},i.set(a,f),a.addEventListener("dispose",O)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let S=0;S<c.length;S++)d+=c[S];let m=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function L_(n,t,e,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var D_={[nu]:"LINEAR_TONE_MAPPING",[iu]:"REINHARD_TONE_MAPPING",[su]:"CINEON_TONE_MAPPING",[ru]:"ACES_FILMIC_TONE_MAPPING",[au]:"AGX_TONE_MAPPING",[Kr]:"NEUTRAL_TONE_MAPPING",[ou]:"CUSTOM_TONE_MAPPING"};function N_(n,t,e,i,s,r){let o=new jn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Me;h.setAttribute("position",new Kt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Kt([0,2,0,0,2,0],2));let u=new Cl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new $t(h,u),d=new Ko(-1,1,1,-1,0,1),m=null,S=null,v=!1,x,_=null,R=[],A=!1,L=performance.now();this.setSize=function(M,p){o.setSize(M,p),a!==null&&a.setSize(M,p),l!==null&&l.setSize(M,p);for(let E=0;E<R.length;E++){let O=R[E];O.setSize&&O.setSize(M,p)}},this.setEffects=function(M){R=M,A=R.length>0&&R[0].isRenderPass===!0;let p=o.width,E=o.height;R.length>0&&a===null&&(a=new jn(p,E,{type:wi,depthBuffer:!1,stencilBuffer:!1}),l=new jn(p,E,{type:wi,depthBuffer:!1,stencilBuffer:!1}));let O=s===!0&&R.some(N=>N.needsDepthTexture===!0);O!==(o.depthTexture!==null)&&(O===!0&&c===null&&(c=new ns(p,E),r===!0&&(c.format=Hi,c.type=js)),o.dispose(),o.depthTexture=O?c:null,o.resolveDepthBuffer=O,o.storeMultisampledDepthBuffer=O);for(let N=0;N<R.length;N++){let H=R[N];H.setSize&&H.setSize(p,E),O&&H.needsDepthTexture===!0&&H.setDepthTexture&&H.setDepthTexture(c)}},this.begin=function(M,p){if(v||M.toneMapping===zi&&R.length===0)return!1;if(_=p,p!==null){let E=p.width,O=p.height;(o.width!==E||o.height!==O)&&this.setSize(E,O)}return A===!1&&M.setRenderTarget(o),x=M.toneMapping,M.toneMapping=zi,!0},this.hasRenderPass=function(){return A},this.end=function(M){M.toneMapping=x,v=!0;let p=performance.now(),E=(p-L)/1e3;L=p;let O=o,N=a;for(let H=0;H<R.length;H++){let G=R[H];G.enabled!==!1&&(G.render(M,N,O,E),G.needsSwap!==!1&&(O=N,N=N===a?l:a))}if(m!==M.outputColorSpace||S!==M.toneMapping){m=M.outputColorSpace,S=M.toneMapping,u.defines={},_e.getTransfer(m)===Ie&&(u.defines.SRGB_TRANSFER="");let H=D_[S];H&&(u.defines[H]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=O.texture,M.setRenderTarget(_),M.render(f,d),_=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var dm=new In,pm=new ns(1,1),mm=new Fo(1),gm=new Po,xm=new xl,vm=new Uo,qp=[],Yp=[],Zp=new Float32Array(16),$p=new Float32Array(9),Jp=new Float32Array(4);function no(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=qp[s];if(r===void 0&&(r=new Float32Array(s),qp[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function cn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function hn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Fc(n,t){let e=Yp[t];e===void 0&&(e=new Int32Array(t),Yp[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function U_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function F_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;n.uniform2fv(this.addr,t),hn(e,t)}}function O_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(cn(e,t))return;n.uniform3fv(this.addr,t),hn(e,t)}}function B_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;n.uniform4fv(this.addr,t),hn(e,t)}}function k_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(cn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),hn(e,t)}else{if(cn(e,i))return;Jp.set(i),n.uniformMatrix2fv(this.addr,!1,Jp),hn(e,i)}}function z_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(cn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),hn(e,t)}else{if(cn(e,i))return;$p.set(i),n.uniformMatrix3fv(this.addr,!1,$p),hn(e,i)}}function H_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(cn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),hn(e,t)}else{if(cn(e,i))return;Zp.set(i),n.uniformMatrix4fv(this.addr,!1,Zp),hn(e,i)}}function G_(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function V_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;n.uniform2iv(this.addr,t),hn(e,t)}}function W_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(cn(e,t))return;n.uniform3iv(this.addr,t),hn(e,t)}}function X_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;n.uniform4iv(this.addr,t),hn(e,t)}}function q_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Y_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;n.uniform2uiv(this.addr,t),hn(e,t)}}function Z_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(cn(e,t))return;n.uniform3uiv(this.addr,t),hn(e,t)}}function $_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;n.uniform4uiv(this.addr,t),hn(e,t)}}function Oc(n){return n.version===0&&(n.compareFunction=vu,n.needsUpdate=!0),n}function J_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Oc(pm):r=dm,e.setTexture2D(t||r,s)}function K_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||xm,s)}function j_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Oc(mm):r=vm,e.setTextureCube(t||r,s)}function Q_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||gm,s)}function t1(n){switch(n){case 5126:return U_;case 35664:return F_;case 35665:return O_;case 35666:return B_;case 35674:return k_;case 35675:return z_;case 35676:return H_;case 5124:case 35670:return G_;case 35667:case 35671:return V_;case 35668:case 35672:return W_;case 35669:case 35673:return X_;case 5125:return q_;case 36294:return Y_;case 36295:return Z_;case 36296:return $_;case 35678:case 36198:case 36298:case 36306:case 35682:return J_;case 35679:case 36299:case 36307:return K_;case 35680:case 36300:case 36308:case 36293:return j_;case 36289:case 36303:case 36311:case 36292:return Q_}}function e1(n,t){n.uniform1fv(this.addr,t)}function n1(n,t){let e=no(t,this.size,2);n.uniform2fv(this.addr,e)}function i1(n,t){let e=no(t,this.size,3);n.uniform3fv(this.addr,e)}function s1(n,t){let e=no(t,this.size,4);n.uniform4fv(this.addr,e)}function r1(n,t){let e=no(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function o1(n,t){let e=no(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function a1(n,t){let e=no(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function l1(n,t){n.uniform1iv(this.addr,t)}function c1(n,t){n.uniform2iv(this.addr,t)}function h1(n,t){n.uniform3iv(this.addr,t)}function u1(n,t){n.uniform4iv(this.addr,t)}function f1(n,t){n.uniform1uiv(this.addr,t)}function d1(n,t){n.uniform2uiv(this.addr,t)}function p1(n,t){n.uniform3uiv(this.addr,t)}function m1(n,t){n.uniform4uiv(this.addr,t)}function g1(n,t,e){let i=this.cache,s=t.length,r=Fc(e,s);cn(i,r)||(n.uniform1iv(this.addr,r),hn(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=Oc(pm):o=dm;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function x1(n,t,e){let i=this.cache,s=t.length,r=Fc(e,s);cn(i,r)||(n.uniform1iv(this.addr,r),hn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||xm,r[o])}function v1(n,t,e){let i=this.cache,s=t.length,r=Fc(e,s);cn(i,r)||(n.uniform1iv(this.addr,r),hn(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Oc(mm):o=vm;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function y1(n,t,e){let i=this.cache,s=t.length,r=Fc(e,s);cn(i,r)||(n.uniform1iv(this.addr,r),hn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||gm,r[o])}function _1(n){switch(n){case 5126:return e1;case 35664:return n1;case 35665:return i1;case 35666:return s1;case 35674:return r1;case 35675:return o1;case 35676:return a1;case 5124:case 35670:return l1;case 35667:case 35671:return c1;case 35668:case 35672:return h1;case 35669:case 35673:return u1;case 5125:return f1;case 36294:return d1;case 36295:return p1;case 36296:return m1;case 35678:case 36198:case 36298:case 36306:case 35682:return g1;case 35679:case 36299:case 36307:return x1;case 35680:case 36300:case 36308:case 36293:return v1;case 36289:case 36303:case 36311:case 36292:return y1}}var Fu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=t1(e.type)}},Ou=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=_1(e.type)}},Bu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Du=/(\w+)(\])?(\[|\.)?/g;function Kp(n,t){n.seq.push(t),n.map[t.id]=t}function M1(n,t,e){let i=n.name,s=i.length;for(Du.lastIndex=0;;){let r=Du.exec(i),o=Du.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Kp(e,c===void 0?new Fu(a,n,t):new Ou(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new Bu(a),Kp(e,u)),e=u}}}var Qr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);M1(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function jp(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var S1=37297,b1=0;function E1(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Qp=new le;function T1(n){_e._getMatrix(Qp,_e.workingColorSpace,n);let t=`mat3( ${Qp.elements.map(e=>e.toFixed(4))} )`;switch(_e.getTransfer(n)){case Io:return[t,"LinearTransferOETF"];case Ie:return[t,"sRGBTransferOETF"];default:return ie("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function tm(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+E1(n.getShaderSource(t),a)}else return r}function w1(n,t){let e=T1(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var A1={[nu]:"Linear",[iu]:"Reinhard",[su]:"Cineon",[ru]:"ACESFilmic",[au]:"AgX",[Kr]:"Neutral",[ou]:"Custom"};function R1(n,t){let e=A1[t];return e===void 0?(ie("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Lc=new B;function C1(){_e.getLuminanceCoefficients(Lc);let n=Lc.x.toFixed(4),t=Lc.y.toFixed(4),e=Lc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function I1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ha).join(`
`)}function P1(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function L1(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function ha(n){return n!==""}function em(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function nm(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var D1=/^[ \t]*#include +<([\w\d./]+)>/gm;function ku(n){return n.replace(D1,N1)}function N1(n,t){let e=pe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return ku(e)}var U1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function im(n){return n.replace(U1,F1)}function F1(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function sm(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var O1={[jo]:"SHADOWMAP_TYPE_PCF",[$r]:"SHADOWMAP_TYPE_VSM"};function B1(n){return O1[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var k1={[Es]:"ENVMAP_MODE_REFRACTION"};function z1(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":k1[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var H1={[eu]:"ENVMAP_BLENDING_MULTIPLY",[gp]:"ENVMAP_BLENDING_MIX",[xp]:"ENVMAP_BLENDING_ADD"};function G1(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":H1[n.combine]||"ENVMAP_BLENDING_NONE"}function V1(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=B1(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=z1(e),u=G1(e),f=I1(e),d=P1(r),m=s.createProgram(),S,v,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(S=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(ha).join(`
`),S.length>0&&(S+=`
`),v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(ha).join(`
`),v.length>0&&(v+=`
`)):(S=[sm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ha).join(`
`),v=[sm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==zi?"#define TONE_MAPPING":"",e.toneMapping!==zi?pe.tonemapping_pars_fragment:"",e.toneMapping!==zi?R1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",pe.colorspace_pars_fragment,w1("linearToOutputTexel",e.outputColorSpace),C1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ha).join(`
`)),o=ku(o),o=em(o,e),o=nm(o,e),a=ku(a),a=em(a,e),a=nm(a,e),o=im(o),a=im(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,S=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,v=["#define varying in",e.glslVersion===yu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===yu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let _=x+S+o,R=x+v+a,A=jp(s,s.VERTEX_SHADER,_),L=jp(s,s.FRAGMENT_SHADER,R);s.attachShader(m,A),s.attachShader(m,L),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function M(N){if(n.debug.checkShaderErrors){let H=s.getProgramInfoLog(m)||"",G=s.getShaderInfoLog(A)||"",U=s.getShaderInfoLog(L)||"",z=H.trim(),X=G.trim(),Y=U.trim(),$=!0,Q=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if($=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,A,L);else{let K=tm(s,A,"vertex"),ft=tm(s,L,"fragment");se("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+z+`
`+K+`
`+ft)}else z!==""?ie("WebGLProgram: Program Info Log:",z):(X===""||Y==="")&&(Q=!1);Q&&(N.diagnostics={runnable:$,programLog:z,vertexShader:{log:X,prefix:S},fragmentShader:{log:Y,prefix:v}})}s.deleteShader(A),s.deleteShader(L),p=new Qr(s,m),E=L1(s,m)}let p;this.getUniforms=function(){return p===void 0&&M(this),p};let E;this.getAttributes=function(){return E===void 0&&M(this),E};let O=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=s.getProgramParameter(m,S1)),O},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=b1++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=A,this.fragmentShader=L,this}var W1=0,zu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Hu(t),e.set(t,i)),i}},Hu=class{constructor(t){this.id=W1++,this.code=t,this.usedTimes=0}};function X1(n){return n===Ts||n===ra||n===oa}function q1(n,t,e,i,s,r){let o=new Ur,a=new zu,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(p){return l.add(p),p===0?"uv":`uv${p}`}function m(p,E,O,N,H,G){let U=N.fog,z=H.geometry,X=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?N.environment:null,Y=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,$=t.get(p.envMap||X,Y),Q=f[p.type],K=i.precision;p.precision!==null&&(K=i.getMaxPrecision(p.precision),K!==p.precision&&ie("WebGLProgram.getParameters:",p.precision,"not supported, using",K,"instead."));let ft=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,St=ft!==void 0?ft.length:0,wt=0;z.morphAttributes.position!==void 0&&(wt=1),z.morphAttributes.normal!==void 0&&(wt=2),z.morphAttributes.color!==void 0&&(wt=3);let At,at,dt,Lt;if(Q){let kt=Vi[Q];At=kt.vertexShader,at=kt.fragmentShader}else{At=p.vertexShader,at=p.fragmentShader;let kt=a.getVertexShaderStage(p),he=a.getFragmentShaderStage(p);a.update(p,kt,he),dt=kt.id,Lt=he.id}let Ut=n.getRenderTarget(),Z=n.state.buffers.depth.getReversed(),et=H.isInstancedMesh===!0,q=H.isBatchedMesh===!0,it=!!p.map,vt=!!p.matcap,_t=!!$,ot=_t&&$.isPMREMTexture===!0,xt=!!p.aoMap,Mt=!!p.lightMap,Pt=!!p.bumpMap&&p.wireframe===!1,Et=!!p.normalMap,Rt=!!p.displacementMap,Bt=!!p.emissiveMap,Vt=!!p.metalnessMap,Xt=!!p.roughnessMap,ne=p.anisotropy>0,V=p.clearcoat>0,be=p.diffuseRoughness>0,Qt=p.dispersion>0,tt=p.retroreflectivity>0,rt=p.iridescence>0,nt=p.sheen>0,mt=p.transmission>0,bt=ne&&!!p.anisotropyMap,y=V&&!!p.clearcoatMap,g=V&&!!p.clearcoatNormalMap,C=V&&!!p.clearcoatRoughnessMap,b=be&&!!p.diffuseRoughnessMap,P=rt&&!!p.iridescenceMap,k=rt&&!!p.iridescenceThicknessMap,T=nt&&!!p.sheenColorMap,w=nt&&!!p.sheenRoughnessMap,F=!!p.specularMap,j=!!p.specularColorMap,lt=!!p.specularIntensityMap,D=mt&&!!p.transmissionMap,W=mt&&!!p.thicknessMap,st=!!p.gradientMap,yt=!!p.alphaMap,Ct=p.alphaTest>0,Nt=!!p.alphaHash,Ft=!!p.extensions,It=zi;p.toneMapped&&(Ut===null||Ut.isXRRenderTarget===!0)&&(It=n.toneMapping);let ae=ot?$.isCompressedCubeTexture?$.image[0].mipmaps:$.mipmaps:null,qt={shaderID:Q,shaderType:p.type,shaderName:p.name,vertexShader:At,fragmentShader:at,defines:p.defines,customVertexShaderID:dt,customFragmentShaderID:Lt,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:K,batching:q,batchingColor:q&&H._colorsTexture!==null,instancing:et,instancingColor:et&&H.instanceColor!==null,instancingMorph:et&&H.morphTexture!==null,outputColorSpace:Ut===null?n.outputColorSpace:Ut.isXRRenderTarget===!0?Ut.texture.colorSpace:_e.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:it,matcap:vt,envMap:_t,envMapMode:_t&&$.mapping,envMapPMREM:ot,envMapMaxLod:ot?ae.length-1:null,envMapSize:ot?ae[0].width:null,aoMap:xt,lightMap:Mt,bumpMap:Pt,normalMap:Et,displacementMap:Rt,emissiveMap:Bt,normalMapObjectSpace:Et&&p.normalMapType===_p,normalMapTangentSpace:Et&&p.normalMapType===Ic,packedNormalMap:Et&&p.normalMapType===Ic&&X1(p.normalMap.format),metalnessMap:Vt,roughnessMap:Xt,anisotropy:ne,anisotropyMap:bt,clearcoat:V,clearcoatMap:y,clearcoatNormalMap:g,clearcoatRoughnessMap:C,diffuseRoughness:be,diffuseRoughnessMap:b,dispersion:Qt,retroreflection:tt,iridescence:rt,iridescenceMap:P,iridescenceThicknessMap:k,sheen:nt,sheenColorMap:T,sheenRoughnessMap:w,specularMap:F,specularColorMap:j,specularIntensityMap:lt,transmission:mt,transmissionMap:D,thicknessMap:W,gradientMap:st,opaque:p.transparent===!1&&p.blending===Jr&&p.alphaToCoverage===!1,alphaMap:yt,alphaTest:Ct,alphaHash:Nt,combine:p.combine,mapUv:it&&d(p.map.channel),aoMapUv:xt&&d(p.aoMap.channel),lightMapUv:Mt&&d(p.lightMap.channel),bumpMapUv:Pt&&d(p.bumpMap.channel),normalMapUv:Et&&d(p.normalMap.channel),displacementMapUv:Rt&&d(p.displacementMap.channel),emissiveMapUv:Bt&&d(p.emissiveMap.channel),metalnessMapUv:Vt&&d(p.metalnessMap.channel),roughnessMapUv:Xt&&d(p.roughnessMap.channel),anisotropyMapUv:bt&&d(p.anisotropyMap.channel),clearcoatMapUv:y&&d(p.clearcoatMap.channel),clearcoatNormalMapUv:g&&d(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:C&&d(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:b&&d(p.diffuseRoughnessMap.channel),iridescenceMapUv:P&&d(p.iridescenceMap.channel),iridescenceThicknessMapUv:k&&d(p.iridescenceThicknessMap.channel),sheenColorMapUv:T&&d(p.sheenColorMap.channel),sheenRoughnessMapUv:w&&d(p.sheenRoughnessMap.channel),specularMapUv:F&&d(p.specularMap.channel),specularColorMapUv:j&&d(p.specularColorMap.channel),specularIntensityMapUv:lt&&d(p.specularIntensityMap.channel),transmissionMapUv:D&&d(p.transmissionMap.channel),thicknessMapUv:W&&d(p.thicknessMap.channel),alphaMapUv:yt&&d(p.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(Et||ne),vertexNormals:!!z.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!z.attributes.uv&&(it||yt),fog:!!U,useFog:p.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||z.attributes.normal===void 0&&Et===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Z,skinning:H.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:St,morphTextureStride:wt,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:G.filter(kt=>kt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:n.shadowMap.enabled&&O.length>0,shadowMapType:n.shadowMap.type,toneMapping:It,decodeVideoTexture:it&&p.map.isVideoTexture===!0&&_e.getTransfer(p.map.colorSpace)===Ie,decodeVideoTextureEmissive:Bt&&p.emissiveMap.isVideoTexture===!0&&_e.getTransfer(p.emissiveMap.colorSpace)===Ie,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===sn,flipSided:p.side===Ge,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:Ft&&p.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ft&&p.extensions.multiDraw===!0||q)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return qt.vertexUv1s=l.has(1),qt.vertexUv2s=l.has(2),qt.vertexUv3s=l.has(3),l.clear(),qt}function S(p){let E=[];if(p.shaderID?E.push(p.shaderID):(E.push(p.customVertexShaderID),E.push(p.customFragmentShaderID)),p.defines!==void 0)for(let O in p.defines)E.push(O),E.push(p.defines[O]);return p.isRawShaderMaterial===!1&&(v(E,p),x(E,p)),E.push(p.customProgramCacheKey),E.join()}function v(p,E){p.push(E.precision),p.push(E.outputColorSpace),p.push(E.envMapMode),p.push(E.envMapPMREM),p.push(E.envMapMaxLod),p.push(E.envMapSize),p.push(E.mapUv),p.push(E.alphaMapUv),p.push(E.lightMapUv),p.push(E.aoMapUv),p.push(E.bumpMapUv),p.push(E.normalMapUv),p.push(E.displacementMapUv),p.push(E.emissiveMapUv),p.push(E.metalnessMapUv),p.push(E.roughnessMapUv),p.push(E.anisotropyMapUv),p.push(E.clearcoatMapUv),p.push(E.clearcoatNormalMapUv),p.push(E.clearcoatRoughnessMapUv),p.push(E.diffuseRoughnessMapUv),p.push(E.iridescenceMapUv),p.push(E.iridescenceThicknessMapUv),p.push(E.sheenColorMapUv),p.push(E.sheenRoughnessMapUv),p.push(E.specularMapUv),p.push(E.specularColorMapUv),p.push(E.specularIntensityMapUv),p.push(E.transmissionMapUv),p.push(E.thicknessMapUv),p.push(E.combine),p.push(E.fogExp2),p.push(E.sizeAttenuation),p.push(E.morphTargetsCount),p.push(E.numSunLights),p.push(E.numDirLights),p.push(E.numPointLights),p.push(E.numSpotLights),p.push(E.numSpotLightMaps),p.push(E.numHemiLights),p.push(E.numRectAreaLights),p.push(E.numSunLightShadows),p.push(E.numDirLightShadows),p.push(E.numPointLightShadows),p.push(E.numSpotLightShadows),p.push(E.numSpotLightShadowsWithMaps),p.push(E.numLightProbeGrids),p.push(E.shadowMapType),p.push(E.toneMapping),p.push(E.numClippingPlanes),p.push(E.numClipIntersection),p.push(E.depthPacking)}function x(p,E){o.disableAll(),E.instancing&&o.enable(0),E.instancingColor&&o.enable(1),E.instancingMorph&&o.enable(2),E.matcap&&o.enable(3),E.envMap&&o.enable(4),E.normalMapObjectSpace&&o.enable(5),E.normalMapTangentSpace&&o.enable(6),E.clearcoat&&o.enable(7),E.iridescence&&o.enable(8),E.alphaTest&&o.enable(9),E.vertexColors&&o.enable(10),E.vertexAlphas&&o.enable(11),E.vertexUv1s&&o.enable(12),E.vertexUv2s&&o.enable(13),E.vertexUv3s&&o.enable(14),E.vertexTangents&&o.enable(15),E.anisotropy&&o.enable(16),E.alphaHash&&o.enable(17),E.batching&&o.enable(18),E.dispersion&&o.enable(19),E.retroreflection&&o.enable(24),E.diffuseRoughness&&o.enable(25),E.batchingColor&&o.enable(20),E.gradientMap&&o.enable(21),E.packedNormalMap&&o.enable(22),E.vertexNormals&&o.enable(23),p.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),E.numLightProbeGrids>0&&o.enable(22),E.hasPositionAttribute&&o.enable(23),p.push(o.mask)}function _(p){let E=f[p.type],O;if(E){let N=Vi[E];O=kp.clone(N.uniforms)}else O=p.uniforms;return O}function R(p,E){let O=h.get(E);return O!==void 0?++O.usedTimes:(O=new V1(n,E,p,s),c.push(O),h.set(E,O)),O}function A(p){if(--p.usedTimes===0){let E=c.indexOf(p);c[E]=c[c.length-1],c.pop(),h.delete(p.cacheKey),p.destroy()}}function L(p){a.remove(p)}function M(){a.dispose()}return{getParameters:m,getProgramCacheKey:S,getUniforms:_,acquireProgram:R,releaseProgram:A,releaseShaderCache:L,programs:c,dispose:M}}function Y1(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Z1(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function rm(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function om(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,m,S,v,x){let _=n[t];return _===void 0?(_={id:f.id,object:f,geometry:d,material:m,materialVariant:o(f),groupOrder:S,renderOrder:f.renderOrder,z:v,group:x},n[t]=_):(_.id=f.id,_.object=f,_.geometry=d,_.material=m,_.materialVariant=o(f),_.groupOrder=S,_.renderOrder=f.renderOrder,_.z=v,_.group=x),t++,_}function l(f,d,m,S,v,x,_){_.reversedDepth===!0&&(v=-v);let R=a(f,d,m,S,v,x);m.transmission>0?i.push(R):m.transparent===!0?s.push(R):e.push(R)}function c(f,d,m,S,v,x){let _=a(f,d,m,S,v,x);m.transmission>0?i.unshift(_):m.transparent===!0?s.unshift(_):e.unshift(_)}function h(f,d){e.length>1&&e.sort(f||Z1),i.length>1&&i.sort(d||rm),s.length>1&&s.sort(d||rm)}function u(){for(let f=t,d=n.length;f<d;f++){let m=n[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function $1(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new om,n.set(i,[o])):s>=r.length?(o=new om,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function J1(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new B,color:new Ot};break;case"SpotLight":e={position:new B,direction:new B,color:new Ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new Ot,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new Ot,groundColor:new Ot};break;case"RectAreaLight":e={color:new Ot,position:new B,halfWidth:new B,halfHeight:new B};break}return n[t.id]=e,e}}}function K1(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var j1=0;function Q1(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function tM(n){let t=new J1,e=K1(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new B,r=new me,o=new me;function a(c){let h=0,u=0,f=0,d=0,m=0,S=0,v=0,x=0,_=0,R=0,A=0,L=0,M=0,p=0,E=0,O=0;c.sort(Q1);for(let H=0,G=c.length;H<G;H++){let U=c[H],z=U.color,X=U.intensity,Y=U.distance,$=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===Ts?$=U.shadow.map.texture:$=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)h+=z.r*X,u+=z.g*X,f+=z.b*X;else if(U.isSunLight){let Q=t.get(U);if(Q.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let K=U.shadow,ft=e.get(U);ft.shadowIntensity=K.intensity,ft.shadowBias=K.bias,ft.shadowNormalBias=K.normalBias,ft.shadowRadius=K.radius,ft.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),i.sunShadow[m]=ft,i.sunShadowMap[m]=$;let St=K.getViewportCount();for(let wt=0;wt<St;wt++)i.sunShadowMatrix[S+wt]=K.getMatrix(wt),i.sunShadowCascade[S+wt]=K._cascadeData[wt];S+=St,m++}i.sun[d]=Q,d++}else if(U.isDirectionalLight){let Q=t.get(U);if(Q.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let K=U.shadow,ft=e.get(U);ft.shadowIntensity=K.intensity,ft.shadowBias=K.bias,ft.shadowNormalBias=K.normalBias,ft.shadowRadius=K.radius,ft.shadowMapSize=K.mapSize,i.directionalShadow[v]=ft,i.directionalShadowMap[v]=$,i.directionalShadowMatrix[v]=U.shadow.matrix,L++}i.directional[v]=Q,v++}else if(U.isSpotLight){let Q=t.get(U);Q.position.setFromMatrixPosition(U.matrixWorld),Q.color.copy(z).multiplyScalar(X),Q.distance=Y,Q.coneCos=Math.cos(U.angle),Q.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),Q.decay=U.decay,i.spot[_]=Q;let K=U.shadow;if(U.map&&(i.spotLightMap[E]=U.map,E++,K.updateMatrices(U),U.castShadow&&O++),i.spotLightMatrix[_]=K.matrix,U.castShadow){let ft=e.get(U);ft.shadowIntensity=K.intensity,ft.shadowBias=K.bias,ft.shadowNormalBias=K.normalBias,ft.shadowRadius=K.radius,ft.shadowMapSize=K.mapSize,i.spotShadow[_]=ft,i.spotShadowMap[_]=$,p++}_++}else if(U.isRectAreaLight){let Q=t.get(U);Q.color.copy(z).multiplyScalar(X),Q.halfWidth.set(U.width*.5,0,0),Q.halfHeight.set(0,U.height*.5,0),i.rectArea[R]=Q,R++}else if(U.isPointLight){let Q=t.get(U);if(Q.color.copy(U.color).multiplyScalar(U.intensity),Q.distance=U.distance,Q.decay=U.decay,U.castShadow){let K=U.shadow,ft=e.get(U);ft.shadowIntensity=K.intensity,ft.shadowBias=K.bias,ft.shadowNormalBias=K.normalBias,ft.shadowRadius=K.radius,ft.shadowMapSize=K.mapSize,ft.shadowCameraNear=K.camera.near,ft.shadowCameraFar=K.camera.far,i.pointShadow[x]=ft,i.pointShadowMap[x]=$,i.pointShadowMatrix[x]=U.shadow.matrix,M++}i.point[x]=Q,x++}else if(U.isHemisphereLight){let Q=t.get(U);Q.skyColor.copy(U.color).multiplyScalar(X),Q.groundColor.copy(U.groundColor).multiplyScalar(X),i.hemi[A]=Q,A++}}R>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Gt.LTC_FLOAT_1,i.rectAreaLTC2=Gt.LTC_FLOAT_2):(i.rectAreaLTC1=Gt.LTC_HALF_1,i.rectAreaLTC2=Gt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let N=i.hash;(N.sunLength!==d||N.directionalLength!==v||N.pointLength!==x||N.spotLength!==_||N.rectAreaLength!==R||N.hemiLength!==A||N.numSunShadows!==m||N.numDirectionalShadows!==L||N.numPointShadows!==M||N.numSpotShadows!==p||N.numSpotMaps!==E)&&(i.sun.length=d,i.directional.length=v,i.spot.length=_,i.rectArea.length=R,i.point.length=x,i.hemi.length=A,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=S,i.sunShadowCascade.length=S,i.directionalShadow.length=L,i.directionalShadowMap.length=L,i.directionalShadowMatrix.length=L,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=p,i.spotShadowMap.length=p,i.spotLightMatrix.length=p+E-O,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=O,N.sunLength=d,N.directionalLength=v,N.pointLength=x,N.spotLength=_,N.rectAreaLength=R,N.hemiLength=A,N.numSunShadows=m,N.numDirectionalShadows=L,N.numPointShadows=M,N.numSpotShadows=p,N.numSpotMaps=E,i.version=j1++)}function l(c,h){let u=0,f=0,d=0,m=0,S=0,v=0,x=h.matrixWorldInverse;for(let _=0,R=c.length;_<R;_++){let A=c[_];if(A.isSunLight){let L=i.sun[u];L.direction.setFromMatrixPosition(A.matrixWorld),L.direction.transformDirection(x),u++}else if(A.isDirectionalLight){let L=i.directional[f];L.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),L.direction.sub(s),L.direction.transformDirection(x),f++}else if(A.isSpotLight){let L=i.spot[m];L.position.setFromMatrixPosition(A.matrixWorld),L.position.applyMatrix4(x),L.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),L.direction.sub(s),L.direction.transformDirection(x),m++}else if(A.isRectAreaLight){let L=i.rectArea[S];L.position.setFromMatrixPosition(A.matrixWorld),L.position.applyMatrix4(x),o.identity(),r.copy(A.matrixWorld),r.premultiply(x),o.extractRotation(r),L.halfWidth.set(A.width*.5,0,0),L.halfHeight.set(0,A.height*.5,0),L.halfWidth.applyMatrix4(o),L.halfHeight.applyMatrix4(o),S++}else if(A.isPointLight){let L=i.point[d];L.position.setFromMatrixPosition(A.matrixWorld),L.position.applyMatrix4(x),d++}else if(A.isHemisphereLight){let L=i.hemi[v];L.direction.setFromMatrixPosition(A.matrixWorld),L.direction.transformDirection(x),v++}}}return{setup:a,setupView:l,state:i}}function am(n){let t=new tM(n),e=[],i=[],s=[];function r(u){h.camera=u,e.length=0,i.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){i.push(u)}function l(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function eM(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new am(n),t.set(s,[a])):r>=o.length?(a=new am(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var nM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,iM=`uniform sampler2D shadow_pass;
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
}`,sM=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],rM=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],lm=new me,ca=new B,Nu=new B;function oM(n,t,e){let i=new vs,s=new Dt,r=new Dt,o=new Fe,a=new Il,l=new Pl,c={},h=e.maxTextureSize,u={[bs]:Ge,[Ge]:bs,[sn]:sn},f=new nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Dt},radius:{value:4}},vertexShader:nM,fragmentShader:iM}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new Me;m.setAttribute("position",new $e(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new $t(m,f),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=jo;let x=this.type;this.render=function(M,p,E){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||M.length===0)return;this.type===Xl&&(ie("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=jo);let O=n.getRenderTarget(),N=n.getActiveCubeFace(),H=n.getActiveMipmapLevel(),G=n.state;G.setBlending($s),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let U=x!==this.type;U&&p.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(X=>X.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,X=M.length;z<X;z++){let Y=M[z],$=Y.shadow;if($===void 0){ie("WebGLShadowMap:",Y,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;s.copy($.mapSize);let Q=$.getFrameExtents();s.multiply(Q),r.copy($.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Q.x),s.x=r.x*Q.x,$.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Q.y),s.y=r.y*Q.y,$.mapSize.y=r.y));let K=n.state.buffers.depth.getReversed();if($.camera._reversedDepth=K,$.map===null||U===!0){if($.map!==null&&($.map.depthTexture!==null&&($.map.depthTexture.dispose(),$.map.depthTexture=null),$.map.dispose()),this.type===$r){if(Y.isPointLight){ie("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}$.map=new jn(s.x,s.y,{format:Ts,type:wi,minFilter:Un,magFilter:Un,generateMipmaps:!1}),$.map.texture.name=Y.name+".shadowMap",$.map.depthTexture=new ns(s.x,s.y,Fn),$.map.depthTexture.name=Y.name+".shadowMapDepth",$.map.depthTexture.format=Fi,$.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=Xe,$.map.depthTexture.magFilter=Xe}else Y.isPointLight?($.map=new ua(s.x),$.map.depthTexture=new Fo(s.x,Ti)):($.map=new jn(s.x,s.y),$.map.depthTexture=new ns(s.x,s.y,Ti)),$.map.depthTexture.name=Y.name+".shadowMap",$.map.depthTexture.format=Fi,this.type===jo?($.map.depthTexture.compareFunction=K?xu:gu,$.map.depthTexture.minFilter=Un,$.map.depthTexture.magFilter=Un):($.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=Xe,$.map.depthTexture.magFilter=Xe);$.camera.updateProjectionMatrix()}$.map.isWebGLCubeRenderTarget!==!0&&($.map.width!==s.x||$.map.height!==s.y)&&$.map.setSize(s.x,s.y);let ft=$.map.isWebGLCubeRenderTarget?6:$.getViewportCount();Y.isPointLight!==!0&&$.updateMatrices(Y,E);let St=($.camera.layers.mask&4294967294)!==0?$.camera.layers:E.layers;for(let wt=0;wt<ft;wt++){let At=$.getCamera(wt);if(Y.isPointLight){let at=$.camera,dt=$.matrix,Lt=Y.distance||at.far;Lt!==at.far&&(at.far=Lt,at.updateProjectionMatrix()),ca.setFromMatrixPosition(Y.matrixWorld),at.position.copy(ca),Nu.copy(at.position),Nu.add(sM[wt]),at.up.copy(rM[wt]),at.lookAt(Nu),at.updateMatrixWorld(),dt.makeTranslation(-ca.x,-ca.y,-ca.z),lm.multiplyMatrices(at.projectionMatrix,at.matrixWorldInverse),$._frustum.setFromProjectionMatrix(lm,at.coordinateSystem,at.reversedDepth)}if($.map.isWebGLCubeRenderTarget)n.setRenderTarget($.map,wt),n.clear();else{wt===0&&(n.setRenderTarget($.map),n.clear());let at=$.getViewport(wt);o.set(r.x*at.x,r.y*at.y,r.x*at.z,r.y*at.w),G.viewport(o)}i=$.getFrustum(wt),A(p,E,At,Y,St,this.type)}$.isPointLightShadow!==!0&&this.type===$r&&_($,E),$.needsUpdate=!1}x=this.type,v.needsUpdate=!1,n.setRenderTarget(O,N,H)};function _(M,p){let E=t.update(S);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null?M.mapPass=new jn(s.x,s.y,{format:Ts,type:wi}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),f.uniforms.shadow_pass.value=M.map.depthTexture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(p,null,E,f,S,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(p,null,E,d,S,null)}function R(M,p,E,O){let N=null,H=E.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(H!==void 0)N=H;else if(N=E.isPointLight===!0?l:a,n.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let G=N.uuid,U=p.uuid,z=c[G];z===void 0&&(z={},c[G]=z);let X=z[U];X===void 0&&(X=N.clone(),z[U]=X,p.addEventListener("dispose",L)),N=X}if(N.visible=p.visible,N.wireframe=p.wireframe,O===$r?N.side=p.shadowSide!==null?p.shadowSide:p.side:N.side=p.shadowSide!==null?p.shadowSide:u[p.side],N.alphaMap=p.alphaMap,N.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,N.map=p.map,N.clipShadows=p.clipShadows,N.clippingPlanes=p.clippingPlanes,N.clipIntersection=p.clipIntersection,N.displacementMap=p.displacementMap,N.displacementScale=p.displacementScale,N.displacementBias=p.displacementBias,N.wireframeLinewidth=p.wireframeLinewidth,N.linewidth=p.linewidth,E.isPointLight===!0&&N.isMeshDistanceMaterial===!0){let G=n.properties.get(N);G.light=E}return N}function A(M,p,E,O,N,H){if(M.visible===!1)return;if(M.layers.test(N)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&H===$r)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,M.matrixWorld);let z=t.update(M),X=M.material;if(Array.isArray(X)){let Y=z.groups;for(let $=0,Q=Y.length;$<Q;$++){let K=Y[$],ft=X[K.materialIndex];if(ft&&ft.visible){let St=R(M,ft,O,H);M.onBeforeShadow(n,M,p,E,z,St,K),n.renderBufferDirect(E,null,z,St,M,K),M.onAfterShadow(n,M,p,E,z,St,K)}}}else if(X.visible){let Y=R(M,X,O,H);M.onBeforeShadow(n,M,p,E,z,Y,null),n.renderBufferDirect(E,null,z,Y,M,null),M.onAfterShadow(n,M,p,E,z,Y,null)}}let U=M.children;for(let z=0,X=U.length;z<X;z++)A(U[z],p,E,O,N,H)}function L(M){M.target.removeEventListener("dispose",L);for(let E in c){let O=c[E],N=M.target.uuid;N in O&&(O[N].dispose(),delete O[N])}}}function aM(n,t){function e(){let D=!1,W=new Fe,st=null,yt=new Fe(0,0,0,0);return{setMask:function(Ct){st!==Ct&&!D&&(n.colorMask(Ct,Ct,Ct,Ct),st=Ct)},setLocked:function(Ct){D=Ct},setClear:function(Ct,Nt,Ft,It,ae){ae===!0&&(Ct*=It,Nt*=It,Ft*=It),W.set(Ct,Nt,Ft,It),yt.equals(W)===!1&&(n.clearColor(Ct,Nt,Ft,It),yt.copy(W))},reset:function(){D=!1,st=null,yt.set(-1,0,0,0)}}}function i(){let D=!1,W=!1,st=null,yt=null,Ct=null;return{setReversed:function(Nt){if(W!==Nt){let Ft=t.get("EXT_clip_control");Nt?Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.ZERO_TO_ONE_EXT):Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.NEGATIVE_ONE_TO_ONE_EXT),W=Nt;let It=Ct;Ct=null,this.setClear(It)}},getReversed:function(){return W},setTest:function(Nt){Nt?Z(n.DEPTH_TEST):et(n.DEPTH_TEST)},setMask:function(Nt){st!==Nt&&!D&&(n.depthMask(Nt),st=Nt)},setFunc:function(Nt){if(W&&(Nt=Pp[Nt]),yt!==Nt){switch(Nt){case ol:n.depthFunc(n.NEVER);break;case al:n.depthFunc(n.ALWAYS);break;case ll:n.depthFunc(n.LESS);break;case Rr:n.depthFunc(n.LEQUAL);break;case cl:n.depthFunc(n.EQUAL);break;case hl:n.depthFunc(n.GEQUAL);break;case ul:n.depthFunc(n.GREATER);break;case fl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}yt=Nt}},setLocked:function(Nt){D=Nt},setClear:function(Nt){Ct!==Nt&&(Ct=Nt,W&&(Nt=1-Nt),n.clearDepth(Nt))},reset:function(){D=!1,st=null,yt=null,Ct=null,W=!1}}}function s(){let D=!1,W=null,st=null,yt=null,Ct=null,Nt=null,Ft=null,It=null,ae=null;return{setTest:function(qt){D||(qt?Z(n.STENCIL_TEST):et(n.STENCIL_TEST))},setMask:function(qt){W!==qt&&!D&&(n.stencilMask(qt),W=qt)},setFunc:function(qt,kt,he){(st!==qt||yt!==kt||Ct!==he)&&(n.stencilFunc(qt,kt,he),st=qt,yt=kt,Ct=he)},setOp:function(qt,kt,he){(Nt!==qt||Ft!==kt||It!==he)&&(n.stencilOp(qt,kt,he),Nt=qt,Ft=kt,It=he)},setLocked:function(qt){D=qt},setClear:function(qt){ae!==qt&&(n.clearStencil(qt),ae=qt)},reset:function(){D=!1,W=null,st=null,yt=null,Ct=null,Nt=null,Ft=null,It=null,ae=null}}}let r=new e,o=new i,a=new s,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,m=[],S=null,v=!1,x=null,_=null,R=null,A=null,L=null,M=null,p=null,E=new Ot(0,0,0),O=0,N=!1,H=null,G=null,U=null,z=null,X=null,Y=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,Q=0,K=n.getParameter(n.VERSION);K.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(K)[1]),$=Q>=1):K.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),$=Q>=2);let ft=null,St={},wt=n.getParameter(n.SCISSOR_BOX),At=n.getParameter(n.VIEWPORT),at=new Fe().fromArray(wt),dt=new Fe().fromArray(At);function Lt(D,W,st,yt){let Ct=new Uint8Array(4),Nt=n.createTexture();n.bindTexture(D,Nt),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ft=0;Ft<st;Ft++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(W,0,n.RGBA,1,1,yt,0,n.RGBA,n.UNSIGNED_BYTE,Ct):n.texImage2D(W+Ft,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ct);return Nt}let Ut={};Ut[n.TEXTURE_2D]=Lt(n.TEXTURE_2D,n.TEXTURE_2D,1),Ut[n.TEXTURE_CUBE_MAP]=Lt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ut[n.TEXTURE_2D_ARRAY]=Lt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ut[n.TEXTURE_3D]=Lt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Z(n.DEPTH_TEST),o.setFunc(Rr),Et(!1),Rt(Jh),Z(n.CULL_FACE),Mt($s);function Z(D){h[D]!==!0&&(n.enable(D),h[D]=!0)}function et(D){h[D]!==!1&&(n.disable(D),h[D]=!1)}function q(D,W){return D===n.FRAMEBUFFER?f[n.DRAW_FRAMEBUFFER]===W&&f[n.READ_FRAMEBUFFER]===W?!1:(n.bindFramebuffer(n.FRAMEBUFFER,W),f[n.DRAW_FRAMEBUFFER]=W,f[n.READ_FRAMEBUFFER]=W,!0):f[D]===W?!1:(n.bindFramebuffer(D,W),f[D]=W,!0)}function it(D){return D===n.FRAMEBUFFER&&(D=n.DRAW_FRAMEBUFFER),f[D]||null}function vt(D,W){let st=m,yt=!1;if(D){st=d.get(W),st===void 0&&(st=[],d.set(W,st));let Ct=D.textures;if(st.length!==Ct.length||st[0]!==n.COLOR_ATTACHMENT0){for(let Nt=0,Ft=Ct.length;Nt<Ft;Nt++)st[Nt]=n.COLOR_ATTACHMENT0+Nt;st.length=Ct.length,yt=!0}}else st[0]!==n.BACK&&(st[0]=n.BACK,yt=!0);yt&&n.drawBuffers(st)}function _t(D){return S!==D?(n.useProgram(D),S=D,!0):!1}let ot={[Js]:n.FUNC_ADD,[Qd]:n.FUNC_SUBTRACT,[tp]:n.FUNC_REVERSE_SUBTRACT};ot[ep]=n.MIN,ot[np]=n.MAX;let xt={[ip]:n.ZERO,[sp]:n.ONE,[rp]:n.SRC_COLOR,[Qh]:n.SRC_ALPHA,[up]:n.SRC_ALPHA_SATURATE,[cp]:n.DST_COLOR,[ap]:n.DST_ALPHA,[op]:n.ONE_MINUS_SRC_COLOR,[tu]:n.ONE_MINUS_SRC_ALPHA,[hp]:n.ONE_MINUS_DST_COLOR,[lp]:n.ONE_MINUS_DST_ALPHA,[fp]:n.CONSTANT_COLOR,[dp]:n.ONE_MINUS_CONSTANT_COLOR,[pp]:n.CONSTANT_ALPHA,[mp]:n.ONE_MINUS_CONSTANT_ALPHA};function Mt(D,W,st,yt,Ct,Nt,Ft,It,ae,qt){if(D===$s){v===!0&&(et(n.BLEND),v=!1);return}if(v===!1&&(Z(n.BLEND),v=!0),D!==jd){if(D!==x||qt!==N){if((_!==Js||L!==Js)&&(n.blendEquation(n.FUNC_ADD),_=Js,L=Js),qt)switch(D){case Jr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ei:n.blendFunc(n.ONE,n.ONE);break;case Kh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case jh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:se("WebGLState: Invalid blending: ",D);break}else switch(D){case Jr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ei:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Kh:se("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case jh:se("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:se("WebGLState: Invalid blending: ",D);break}R=null,A=null,M=null,p=null,E.set(0,0,0),O=0,x=D,N=qt}return}Ct=Ct||W,Nt=Nt||st,Ft=Ft||yt,(W!==_||Ct!==L)&&(n.blendEquationSeparate(ot[W],ot[Ct]),_=W,L=Ct),(st!==R||yt!==A||Nt!==M||Ft!==p)&&(n.blendFuncSeparate(xt[st],xt[yt],xt[Nt],xt[Ft]),R=st,A=yt,M=Nt,p=Ft),(It.equals(E)===!1||ae!==O)&&(n.blendColor(It.r,It.g,It.b,ae),E.copy(It),O=ae),x=D,N=!1}function Pt(D,W){D.side===sn?et(n.CULL_FACE):Z(n.CULL_FACE);let st=D.side===Ge;W&&(st=!st),Et(st),D.blending===Jr&&D.transparent===!1?Mt($s):Mt(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);let yt=D.stencilWrite;a.setTest(yt),yt&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Vt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?Z(n.SAMPLE_ALPHA_TO_COVERAGE):et(n.SAMPLE_ALPHA_TO_COVERAGE)}function Et(D){H!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),H=D)}function Rt(D){D!==Jd?(Z(n.CULL_FACE),D!==G&&(D===Jh?n.cullFace(n.BACK):D===Kd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):et(n.CULL_FACE),G=D}function Bt(D){D!==U&&($&&n.lineWidth(D),U=D)}function Vt(D,W,st){D?(Z(n.POLYGON_OFFSET_FILL),(z!==W||X!==st)&&(z=W,X=st,o.getReversed()&&(W=-W,st=-st),n.polygonOffset(W,st))):et(n.POLYGON_OFFSET_FILL)}function Xt(D){D?Z(n.SCISSOR_TEST):et(n.SCISSOR_TEST)}function ne(D){D===void 0&&(D=n.TEXTURE0+Y-1),ft!==D&&(n.activeTexture(D),ft=D)}function V(D,W,st){st===void 0&&(ft===null?st=n.TEXTURE0+Y-1:st=ft);let yt=St[st];yt===void 0&&(yt={type:void 0,texture:void 0},St[st]=yt),(yt.type!==D||yt.texture!==W)&&(ft!==st&&(n.activeTexture(st),ft=st),n.bindTexture(D,W||Ut[D]),yt.type=D,yt.texture=W)}function be(){let D=St[ft];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Qt(){try{n.compressedTexImage2D(...arguments)}catch(D){se("WebGLState:",D)}}function tt(){try{n.compressedTexImage3D(...arguments)}catch(D){se("WebGLState:",D)}}function rt(){try{n.texSubImage2D(...arguments)}catch(D){se("WebGLState:",D)}}function nt(){try{n.texSubImage3D(...arguments)}catch(D){se("WebGLState:",D)}}function mt(){try{n.compressedTexSubImage2D(...arguments)}catch(D){se("WebGLState:",D)}}function bt(){try{n.compressedTexSubImage3D(...arguments)}catch(D){se("WebGLState:",D)}}function y(){try{n.texStorage2D(...arguments)}catch(D){se("WebGLState:",D)}}function g(){try{n.texStorage3D(...arguments)}catch(D){se("WebGLState:",D)}}function C(){try{n.texImage2D(...arguments)}catch(D){se("WebGLState:",D)}}function b(){try{n.texImage3D(...arguments)}catch(D){se("WebGLState:",D)}}function P(D){return u[D]!==void 0?u[D]:n.getParameter(D)}function k(D,W){u[D]!==W&&(n.pixelStorei(D,W),u[D]=W)}function T(D){at.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),at.copy(D))}function w(D){dt.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),dt.copy(D))}function F(D,W){let st=c.get(W);st===void 0&&(st=new WeakMap,c.set(W,st));let yt=st.get(D);yt===void 0&&(yt=n.getUniformBlockIndex(W,D.name),n.uniformBlockBinding(W,yt,yt),st.set(D,yt))}function j(D,W,st){let Ct=c.get(W).get(D);l[Ct]!==st&&(n.bindBufferBase(n.UNIFORM_BUFFER,Ct,st),l[Ct]=st)}function lt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},ft=null,St={},f={},l={},d=new WeakMap,m=[],S=null,v=!1,x=null,_=null,R=null,A=null,L=null,M=null,p=null,E=new Ot(0,0,0),O=0,N=!1,H=null,G=null,U=null,z=null,X=null,at.set(0,0,n.canvas.width,n.canvas.height),dt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Z,disable:et,bindFramebuffer:q,getBoundFramebuffer:it,drawBuffers:vt,useProgram:_t,setBlending:Mt,setMaterial:Pt,setFlipSided:Et,setCullFace:Rt,setLineWidth:Bt,setPolygonOffset:Vt,setScissorTest:Xt,activeTexture:ne,bindTexture:V,unbindTexture:be,compressedTexImage2D:Qt,compressedTexImage3D:tt,texImage2D:C,texImage3D:b,pixelStorei:k,getParameter:P,updateUBOMapping:F,uniformBlockBinding:j,texStorage2D:y,texStorage3D:g,texSubImage2D:rt,texSubImage3D:nt,compressedTexSubImage2D:mt,compressedTexSubImage3D:bt,scissor:T,viewport:w,reset:lt}}function lM(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Dt,h=new WeakMap,u=new Set,f,d=new WeakMap,m=new Set,S=new FinalizationRegistry(y=>m.delete(y)),v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(y,g){return v?new OffscreenCanvas(y,g):Pr("canvas")}function _(y,g,C){let b=1,P=bt(y);if((P.width>C||P.height>C)&&(b=C/Math.max(P.width,P.height)),b<1)if(typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&y instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&y instanceof ImageBitmap||typeof VideoFrame<"u"&&y instanceof VideoFrame){let k=Math.floor(b*P.width),T=Math.floor(b*P.height);f===void 0&&(f=x(k,T));let w=g?x(k,T):f;return w.width=k,w.height=T,w.getContext("2d").drawImage(y,0,0,k,T),ie("WebGLRenderer: Texture has been resized from ("+P.width+"x"+P.height+") to ("+k+"x"+T+")."),w}else return"data"in y&&ie("WebGLRenderer: Image in DataTexture is too big ("+P.width+"x"+P.height+")."),y;return y}function R(y){return y.type===Fn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:y.generateMipmaps}function A(y){n.generateMipmap(y)}function L(y){return y.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:y.isWebGL3DRenderTarget?n.TEXTURE_3D:y.isWebGLArrayRenderTarget||y.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(y,g,C,b,P,k=!1){if(y!==null){if(n[y]!==void 0)return n[y];ie("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+y+"'")}let T;b&&(T=t.get("EXT_texture_norm16"),T||ie("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let w=g;if(g===n.RED&&(C===n.FLOAT&&(w=n.R32F),C===n.HALF_FLOAT&&(w=n.R16F),C===n.UNSIGNED_BYTE&&(w=n.R8),C===n.UNSIGNED_SHORT&&T&&(w=T.R16_EXT),C===n.SHORT&&T&&(w=T.R16_SNORM_EXT)),g===n.RED_INTEGER&&(C===n.UNSIGNED_BYTE&&(w=n.R8UI),C===n.UNSIGNED_SHORT&&(w=n.R16UI),C===n.UNSIGNED_INT&&(w=n.R32UI),C===n.BYTE&&(w=n.R8I),C===n.SHORT&&(w=n.R16I),C===n.INT&&(w=n.R32I)),g===n.RG&&(C===n.FLOAT&&(w=n.RG32F),C===n.HALF_FLOAT&&(w=n.RG16F),C===n.UNSIGNED_BYTE&&(w=n.RG8),C===n.UNSIGNED_SHORT&&T&&(w=T.RG16_EXT),C===n.SHORT&&T&&(w=T.RG16_SNORM_EXT)),g===n.RG_INTEGER&&(C===n.UNSIGNED_BYTE&&(w=n.RG8UI),C===n.UNSIGNED_SHORT&&(w=n.RG16UI),C===n.UNSIGNED_INT&&(w=n.RG32UI),C===n.BYTE&&(w=n.RG8I),C===n.SHORT&&(w=n.RG16I),C===n.INT&&(w=n.RG32I)),g===n.RGB_INTEGER&&(C===n.UNSIGNED_BYTE&&(w=n.RGB8UI),C===n.UNSIGNED_SHORT&&(w=n.RGB16UI),C===n.UNSIGNED_INT&&(w=n.RGB32UI),C===n.BYTE&&(w=n.RGB8I),C===n.SHORT&&(w=n.RGB16I),C===n.INT&&(w=n.RGB32I)),g===n.RGBA_INTEGER&&(C===n.UNSIGNED_BYTE&&(w=n.RGBA8UI),C===n.UNSIGNED_SHORT&&(w=n.RGBA16UI),C===n.UNSIGNED_INT&&(w=n.RGBA32UI),C===n.BYTE&&(w=n.RGBA8I),C===n.SHORT&&(w=n.RGBA16I),C===n.INT&&(w=n.RGBA32I)),g===n.RGB&&(C===n.UNSIGNED_SHORT&&T&&(w=T.RGB16_EXT),C===n.SHORT&&T&&(w=T.RGB16_SNORM_EXT),C===n.UNSIGNED_INT_5_9_9_9_REV&&(w=n.RGB9_E5),C===n.UNSIGNED_INT_10F_11F_11F_REV&&(w=n.R11F_G11F_B10F)),g===n.RGBA){let F=k?Io:_e.getTransfer(P);C===n.FLOAT&&(w=n.RGBA32F),C===n.HALF_FLOAT&&(w=n.RGBA16F),C===n.UNSIGNED_BYTE&&(w=F===Ie?n.SRGB8_ALPHA8:n.RGBA8),C===n.UNSIGNED_SHORT&&T&&(w=T.RGBA16_EXT),C===n.SHORT&&T&&(w=T.RGBA16_SNORM_EXT),C===n.UNSIGNED_SHORT_4_4_4_4&&(w=n.RGBA4),C===n.UNSIGNED_SHORT_5_5_5_1&&(w=n.RGB5_A1)}return(w===n.R16F||w===n.R32F||w===n.RG16F||w===n.RG32F||w===n.RGBA16F||w===n.RGBA32F)&&t.get("EXT_color_buffer_float"),w}function p(y,g){let C;return y?g===null||g===Ti||g===js?C=n.DEPTH24_STENCIL8:g===Fn?C=n.DEPTH32F_STENCIL8:g===jr&&(C=n.DEPTH24_STENCIL8,ie("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):g===null||g===Ti||g===js?C=n.DEPTH_COMPONENT24:g===Fn?C=n.DEPTH_COMPONENT32F:g===jr&&(C=n.DEPTH_COMPONENT16),C}function E(y,g){return R(y)===!0||y.isFramebufferTexture&&y.minFilter!==Xe&&y.minFilter!==Un?Math.log2(Math.max(g.width,g.height))+1:y.mipmaps.length>0?y.mipmaps.length:y.isCompressedTexture&&Array.isArray(y.image)?g.mipmaps.length:1}function O(y){let g=new WeakRef(y);i.get(y).__ref=g,m.add(g),S.register(y,g,g)}function N(y){let g=i.get(y).__ref;g!==void 0&&(m.delete(g),S.unregister(g))}function H(y){U(y.target)}function G(y){z(y.target)}function U(y){y.removeEventListener("dispose",H),N(y),Y(y),y.isVideoTexture&&h.delete(y),y.isHTMLTexture&&u.delete(y)}function z(y){y.removeEventListener("dispose",G),N(y),Q(y)}function X(){for(let y of m){let g=y.deref();g!==void 0&&(g.isRenderTarget===!0?z(g):U(g))}m.clear(),u.clear()}function Y(y){let g=i.get(y);if(g.__webglInit===void 0)return;let C=y.source,b=d.get(C);if(b){let P=b[g.__cacheKey];P.usedTimes--,P.usedTimes===0&&$(y),Object.keys(b).length===0&&d.delete(C)}i.remove(y)}function $(y){let g=i.get(y);n.deleteTexture(g.__webglTexture);let C=y.source,b=d.get(C);delete b[g.__cacheKey],o.memory.textures--}function Q(y){let g=i.get(y);g.__depthDisposeCallback&&g.__depthDisposeCallback();let C=y.depthTexture;if(C&&C.renderTarget===y&&U(C),y.isWebGLCubeRenderTarget)for(let P=0;P<6;P++){if(Array.isArray(g.__webglFramebuffer[P]))for(let k=0;k<g.__webglFramebuffer[P].length;k++)n.deleteFramebuffer(g.__webglFramebuffer[P][k]);else n.deleteFramebuffer(g.__webglFramebuffer[P]);g.__webglDepthbuffer&&n.deleteRenderbuffer(g.__webglDepthbuffer[P])}else{if(Array.isArray(g.__webglFramebuffer))for(let P=0;P<g.__webglFramebuffer.length;P++)n.deleteFramebuffer(g.__webglFramebuffer[P]);else n.deleteFramebuffer(g.__webglFramebuffer);if(g.__webglDepthbuffer&&n.deleteRenderbuffer(g.__webglDepthbuffer),g.__webglMultisampledFramebuffer&&n.deleteFramebuffer(g.__webglMultisampledFramebuffer),g.__webglColorRenderbuffer)for(let P=0;P<g.__webglColorRenderbuffer.length;P++)g.__webglColorRenderbuffer[P]&&n.deleteRenderbuffer(g.__webglColorRenderbuffer[P]);g.__webglDepthRenderbuffer&&n.deleteRenderbuffer(g.__webglDepthRenderbuffer)}let b=y.textures;for(let P=0,k=b.length;P<k;P++){let T=i.get(b[P]);T.__webglTexture&&(n.deleteTexture(T.__webglTexture),o.memory.textures--),i.remove(b[P])}i.remove(y)}let K=0;function ft(){K=0}function St(){return K}function wt(y){K=y}function At(){let y=K;return y>=s.maxTextures&&ie("WebGLTextures: Trying to use "+(y+1)+" texture units while this GPU supports only "+s.maxTextures),K+=1,y}function at(y){let g=[];return g.push(y.wrapS),g.push(y.wrapT),g.push(y.wrapR||0),g.push(y.magFilter),g.push(y.minFilter),g.push(y.anisotropy),g.push(y.internalFormat),g.push(y.format),g.push(y.type),g.push(y.generateMipmaps),g.push(y.mipmapsAutoUpdate),g.push(y.premultiplyAlpha),g.push(y.flipY),g.push(y.unpackAlignment),g.push(y.colorSpace),g.join()}function dt(y,g){let C=i.get(y);if(y.isVideoTexture&&nt(y),y.isRenderTargetTexture===!1&&y.isExternalTexture!==!0&&y.version>0&&C.__version!==y.version){let b=y.image;if(b===null)ie("WebGLRenderer: Texture marked for update but no image data found.");else if(b.complete===!1)ie("WebGLRenderer: Texture marked for update but image is incomplete");else{Mt(C,y,g);return}}else y.isExternalTexture&&(C.__webglTexture=y.sourceTexture?y.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,C.__webglTexture,n.TEXTURE0+g)}function Lt(y,g){let C=i.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&C.__version!==y.version){Mt(C,y,g);return}else y.isExternalTexture&&(C.__webglTexture=y.sourceTexture?y.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,C.__webglTexture,n.TEXTURE0+g)}function Ut(y,g){let C=i.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&C.__version!==y.version){Mt(C,y,g);return}e.bindTexture(n.TEXTURE_3D,C.__webglTexture,n.TEXTURE0+g)}function Z(y,g){let C=i.get(y);if(y.version>0&&C.__version!==y.version){Pt(C,y,g);return}e.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+g)}let et={[Cr]:n.REPEAT,[Ni]:n.CLAMP_TO_EDGE,[dl]:n.MIRRORED_REPEAT},q={[Xe]:n.NEAREST,[ql]:n.NEAREST_MIPMAP_NEAREST,[cu]:n.NEAREST_MIPMAP_LINEAR,[Un]:n.LINEAR,[vp]:n.LINEAR_MIPMAP_NEAREST,[Ks]:n.LINEAR_MIPMAP_LINEAR},it={[Sp]:n.NEVER,[vu]:n.ALWAYS,[bp]:n.LESS,[gu]:n.LEQUAL,[Ep]:n.EQUAL,[xu]:n.GEQUAL,[Tp]:n.GREATER,[wp]:n.NOTEQUAL};function vt(y,g){let C=g.magFilter,b=g.minFilter;if(g.type===Fn&&g.format!==Fi&&g.format!==Hi&&t.has("OES_texture_float_linear")===!1&&((C!==Xe||b!==Xe&&b!==ql)&&ui("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),C=Xe,b=b!==Xe&&b!==Un&&g.mipmaps.length>0?ql:Xe),n.texParameteri(y,n.TEXTURE_WRAP_S,et[g.wrapS]),n.texParameteri(y,n.TEXTURE_WRAP_T,et[g.wrapT]),(y===n.TEXTURE_3D||y===n.TEXTURE_2D_ARRAY)&&n.texParameteri(y,n.TEXTURE_WRAP_R,et[g.wrapR]),n.texParameteri(y,n.TEXTURE_MAG_FILTER,q[C]),n.texParameteri(y,n.TEXTURE_MIN_FILTER,q[b]),g.compareFunction&&(n.texParameteri(y,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(y,n.TEXTURE_COMPARE_FUNC,it[g.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(g.magFilter===Xe||g.minFilter!==cu&&g.minFilter!==Ks||g.type===Fn&&t.has("OES_texture_float_linear")===!1)return;if(g.anisotropy>1||i.get(g).__currentAnisotropy){let P=t.get("EXT_texture_filter_anisotropic");n.texParameterf(y,P.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(g.anisotropy,s.getMaxAnisotropy())),i.get(g).__currentAnisotropy=g.anisotropy}}}function _t(y,g){let C=!1;y.__webglInit===void 0&&(y.__webglInit=!0,g.addEventListener("dispose",H),O(g));let b=g.source,P=d.get(b);P===void 0&&(P={},d.set(b,P));let k=at(g);if(k!==y.__cacheKey){P[k]===void 0&&(P[k]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,C=!0),P[k].usedTimes++;let T=P[y.__cacheKey];T!==void 0&&(P[y.__cacheKey].usedTimes--,T.usedTimes===0&&$(g)),y.__cacheKey=k,y.__webglTexture=P[k].texture}return C}function ot(y,g,C){return Math.floor(Math.floor(y/C)/g)}function xt(y,g,C,b){let k=y.updateRanges;if(k.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,g.width,g.height,C,b,g.data);else{k.sort((lt,D)=>lt.start-D.start);let T=0;for(let lt=1;lt<k.length;lt++){let D=k[T],W=k[lt],st=D.start+D.count,yt=ot(W.start,g.width,4),Ct=ot(D.start,g.width,4);W.start<=st+1&&yt===Ct&&ot(W.start+W.count-1,g.width,4)===yt?D.count=Math.max(D.count,W.start+W.count-D.start):(++T,k[T]=W)}k.length=T+1;let w=e.getParameter(n.UNPACK_ROW_LENGTH),F=e.getParameter(n.UNPACK_SKIP_PIXELS),j=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,g.width);for(let lt=0,D=k.length;lt<D;lt++){let W=k[lt],st=Math.floor(W.start/4),yt=Math.ceil(W.count/4),Ct=st%g.width,Nt=Math.floor(st/g.width),Ft=yt,It=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,Ct),e.pixelStorei(n.UNPACK_SKIP_ROWS,Nt),e.texSubImage2D(n.TEXTURE_2D,0,Ct,Nt,Ft,It,C,b,g.data)}y.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,w),e.pixelStorei(n.UNPACK_SKIP_PIXELS,F),e.pixelStorei(n.UNPACK_SKIP_ROWS,j)}}function Mt(y,g,C){let b=n.TEXTURE_2D;(g.isDataArrayTexture||g.isCompressedArrayTexture)&&(b=n.TEXTURE_2D_ARRAY),g.isData3DTexture&&(b=n.TEXTURE_3D);let P=_t(y,g),k=g.source;e.bindTexture(b,y.__webglTexture,n.TEXTURE0+C);let T=i.get(k);if(k.version!==T.__version||P===!0){if(e.activeTexture(n.TEXTURE0+C),(typeof ImageBitmap<"u"&&g.image instanceof ImageBitmap)===!1){let It=_e.getPrimaries(_e.workingColorSpace),ae=g.colorSpace===ss?null:_e.getPrimaries(g.colorSpace),qt=g.colorSpace===ss||It===ae?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,g.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt)}e.pixelStorei(n.UNPACK_ALIGNMENT,g.unpackAlignment);let F=_(g.image,!1,s.maxTextureSize);F=mt(g,F);let j=r.convert(g.format,g.colorSpace),lt=r.convert(g.type),D=M(g.internalFormat,j,lt,g.normalized,g.colorSpace,g.isVideoTexture);vt(b,g);let W,st=g.mipmaps,yt=g.isVideoTexture!==!0,Ct=T.__version===void 0||P===!0,Nt=k.dataReady,Ft=E(g,F);if(g.isDepthTexture)D=p(g.format===Hi,g.type),Ct&&(yt?e.texStorage2D(n.TEXTURE_2D,1,D,F.width,F.height):e.texImage2D(n.TEXTURE_2D,0,D,F.width,F.height,0,j,lt,null));else if(g.isDataTexture)if(st.length>0){yt&&Ct&&e.texStorage2D(n.TEXTURE_2D,Ft,D,st[0].width,st[0].height);for(let It=0,ae=st.length;It<ae;It++)W=st[It],yt?Nt&&e.texSubImage2D(n.TEXTURE_2D,It,0,0,W.width,W.height,j,lt,W.data):e.texImage2D(n.TEXTURE_2D,It,D,W.width,W.height,0,j,lt,W.data);g.generateMipmaps=!1}else yt?(Ct&&e.texStorage2D(n.TEXTURE_2D,Ft,D,F.width,F.height),Nt&&xt(g,F,j,lt)):e.texImage2D(n.TEXTURE_2D,0,D,F.width,F.height,0,j,lt,F.data);else if(g.isCompressedTexture)if(g.isCompressedArrayTexture){yt&&Ct&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ft,D,st[0].width,st[0].height,F.depth);for(let It=0,ae=st.length;It<ae;It++)if(W=st[It],g.format!==Ai)if(j!==null)if(yt){if(Nt)if(g.layerUpdates.size>0){let qt=Au(W.width,W.height,g.format,g.type);for(let kt of g.layerUpdates){let he=W.data.subarray(kt*qt/W.data.BYTES_PER_ELEMENT,(kt+1)*qt/W.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,It,0,0,kt,W.width,W.height,1,j,he)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,It,0,0,0,W.width,W.height,F.depth,j,W.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,It,D,W.width,W.height,F.depth,0,W.data,0,0);else ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else yt?Nt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,It,0,0,0,W.width,W.height,F.depth,j,lt,W.data):e.texImage3D(n.TEXTURE_2D_ARRAY,It,D,W.width,W.height,F.depth,0,j,lt,W.data);g.layerUpdates.size>0&&g.clearLayerUpdates()}else{yt&&Ct&&e.texStorage2D(n.TEXTURE_2D,Ft,D,st[0].width,st[0].height);for(let It=0,ae=st.length;It<ae;It++)W=st[It],g.format!==Ai?j!==null?yt?Nt&&e.compressedTexSubImage2D(n.TEXTURE_2D,It,0,0,W.width,W.height,j,W.data):e.compressedTexImage2D(n.TEXTURE_2D,It,D,W.width,W.height,0,W.data):ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):yt?Nt&&e.texSubImage2D(n.TEXTURE_2D,It,0,0,W.width,W.height,j,lt,W.data):e.texImage2D(n.TEXTURE_2D,It,D,W.width,W.height,0,j,lt,W.data)}else if(g.isDataArrayTexture)if(yt){if(Ct&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ft,D,F.width,F.height,F.depth),Nt)if(g.layerUpdates.size>0){let It=Au(F.width,F.height,g.format,g.type);for(let ae of g.layerUpdates){let qt=F.data.subarray(ae*It/F.data.BYTES_PER_ELEMENT,(ae+1)*It/F.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ae,F.width,F.height,1,j,lt,qt)}g.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,F.width,F.height,F.depth,j,lt,F.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,D,F.width,F.height,F.depth,0,j,lt,F.data);else if(g.isData3DTexture)yt?(Ct&&e.texStorage3D(n.TEXTURE_3D,Ft,D,F.width,F.height,F.depth),Nt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,F.width,F.height,F.depth,j,lt,F.data)):e.texImage3D(n.TEXTURE_3D,0,D,F.width,F.height,F.depth,0,j,lt,F.data);else if(g.isFramebufferTexture){if(Ct)if(yt)e.texStorage2D(n.TEXTURE_2D,Ft,D,F.width,F.height);else{let It=F.width,ae=F.height;for(let qt=0;qt<Ft;qt++)e.texImage2D(n.TEXTURE_2D,qt,D,It,ae,0,j,lt,null),It>>=1,ae>>=1}}else if(g.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let It=n.canvas;if(It.getAttribute("content")!=="drawable"&&It.setAttribute("content","drawable"),F.hasAttribute("drawable")||F.setAttribute("drawable",""),F.parentNode!==It){It.appendChild(F),u.add(g),It.onpaint=he=>{let Ne=he.changedElements;for(let Be of u)Ne.includes(Be.image)&&(Be.needsUpdate=!0)},It.requestPaint();return}let ae;try{ae=It.getElementImageDefaultSize(F)}catch(he){if(he.name!=="InvalidStateError")throw he;It.requestPaint();return}let qt=Math.ceil(ae.width),kt=Math.ceil(ae.height);if(qt===0||kt===0)return;(Ct||y.__width!==qt||y.__height!==kt)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,qt,kt,0,n.RGBA,n.UNSIGNED_BYTE,null),y.__width=qt,y.__height=kt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,F,{width:qt,height:kt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(st.length>0){if(yt&&Ct){let It=bt(st[0]);e.texStorage2D(n.TEXTURE_2D,Ft,D,It.width,It.height)}for(let It=0,ae=st.length;It<ae;It++)W=st[It],yt?Nt&&e.texSubImage2D(n.TEXTURE_2D,It,0,0,j,lt,W):e.texImage2D(n.TEXTURE_2D,It,D,j,lt,W);g.generateMipmaps=!1}else if(yt){if(Ct){let It=bt(F);e.texStorage2D(n.TEXTURE_2D,Ft,D,It.width,It.height)}Nt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,j,lt,F)}else e.texImage2D(n.TEXTURE_2D,0,D,j,lt,F);R(g)&&g.mipmapsAutoUpdate===!0&&A(b),T.__version=k.version,g.onUpdate&&g.onUpdate(g)}y.__version=g.version}function Pt(y,g,C){if(g.image.length!==6)return;let b=_t(y,g),P=g.source;e.bindTexture(n.TEXTURE_CUBE_MAP,y.__webglTexture,n.TEXTURE0+C);let k=i.get(P);if(P.version!==k.__version||b===!0){e.activeTexture(n.TEXTURE0+C);let T=_e.getPrimaries(_e.workingColorSpace),w=g.colorSpace===ss?null:_e.getPrimaries(g.colorSpace),F=g.colorSpace===ss||T===w?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,g.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,g.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,F);let j=g.isCompressedTexture||g.image[0].isCompressedTexture,lt=g.image[0]&&g.image[0].isDataTexture,D=[];for(let kt=0;kt<6;kt++)!j&&!lt?D[kt]=_(g.image[kt],!0,s.maxCubemapSize):D[kt]=lt?g.image[kt].image:g.image[kt],D[kt]=mt(g,D[kt]);let W=D[0],st=r.convert(g.format,g.colorSpace),yt=r.convert(g.type),Ct=M(g.internalFormat,st,yt,g.normalized,g.colorSpace),Nt=g.isVideoTexture!==!0,Ft=k.__version===void 0||b===!0,It=P.dataReady,ae=E(g,W);vt(n.TEXTURE_CUBE_MAP,g);let qt;if(g.isDepthTexture){if(Ct=p(g.format===Hi,g.type),Ft)if(Nt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,Ct,W.width,W.height);else for(let kt=0;kt<6;kt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+kt,0,Ct,W.width,W.height,0,st,yt,null)}else if(j){Nt&&Ft&&e.texStorage2D(n.TEXTURE_CUBE_MAP,ae,Ct,W.width,W.height);for(let kt=0;kt<6;kt++){qt=D[kt].mipmaps;for(let he=0;he<qt.length;he++){let Ne=qt[he];g.format!==Ai?st!==null?Nt?It&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+kt,he,0,0,Ne.width,Ne.height,st,Ne.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+kt,he,Ct,Ne.width,Ne.height,0,Ne.data):ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Nt?It&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+kt,he,0,0,Ne.width,Ne.height,st,yt,Ne.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+kt,he,Ct,Ne.width,Ne.height,0,st,yt,Ne.data)}}}else{if(qt=g.mipmaps,Nt&&Ft){qt.length>0&&ae++;let kt=bt(D[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,ae,Ct,kt.width,kt.height)}for(let kt=0;kt<6;kt++)if(lt){Nt?It&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+kt,0,0,0,D[kt].width,D[kt].height,st,yt,D[kt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+kt,0,Ct,D[kt].width,D[kt].height,0,st,yt,D[kt].data);for(let he=0;he<qt.length;he++){let Be=qt[he].image[kt].image;Nt?It&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+kt,he+1,0,0,Be.width,Be.height,st,yt,Be.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+kt,he+1,Ct,Be.width,Be.height,0,st,yt,Be.data)}}else{Nt?It&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+kt,0,0,0,st,yt,D[kt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+kt,0,Ct,st,yt,D[kt]);for(let he=0;he<qt.length;he++){let Ne=qt[he];Nt?It&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+kt,he+1,0,0,st,yt,Ne.image[kt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+kt,he+1,Ct,st,yt,Ne.image[kt])}}}R(g)&&g.mipmapsAutoUpdate===!0&&A(n.TEXTURE_CUBE_MAP),k.__version=P.version,g.onUpdate&&g.onUpdate(g)}y.__version=g.version}function Et(y,g,C,b,P,k){let T=r.convert(C.format,C.colorSpace),w=r.convert(C.type),F=M(C.internalFormat,T,w,C.normalized,C.colorSpace),j=i.get(g),lt=i.get(C);if(lt.__renderTarget=g,!j.__hasExternalTextures){let D=Math.max(1,g.width>>k),W=Math.max(1,g.height>>k);P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY?e.texImage3D(P,k,F,D,W,g.depth,0,T,w,null):e.texImage2D(P,k,F,D,W,0,T,w,null)}e.bindFramebuffer(n.FRAMEBUFFER,y),rt(g)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,b,P,lt.__webglTexture,0,tt(g)):(P===n.TEXTURE_2D||P>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&P<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,b,P,lt.__webglTexture,k),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Rt(y,g,C){if(n.bindRenderbuffer(n.RENDERBUFFER,y),g.depthBuffer){let b=g.depthTexture,P=b&&b.isDepthTexture?b.type:null,k=p(g.stencilBuffer,P),T=g.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;rt(g)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,tt(g),k,g.width,g.height):C?n.renderbufferStorageMultisample(n.RENDERBUFFER,tt(g),k,g.width,g.height):n.renderbufferStorage(n.RENDERBUFFER,k,g.width,g.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,T,n.RENDERBUFFER,y)}else{let b=g.textures;for(let P=0;P<b.length;P++){let k=b[P],T=r.convert(k.format,k.colorSpace),w=r.convert(k.type),F=M(k.internalFormat,T,w,k.normalized,k.colorSpace);rt(g)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,tt(g),F,g.width,g.height):C?n.renderbufferStorageMultisample(n.RENDERBUFFER,tt(g),F,g.width,g.height):n.renderbufferStorage(n.RENDERBUFFER,F,g.width,g.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Bt(y,g,C){let b=g.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,y),!(g.depthTexture&&g.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let P=i.get(g.depthTexture);P.__renderTarget=g;let k=b?g.depthTexture.image[0]:g.depthTexture.image;(!P.__webglTexture||k.width!==g.width||k.height!==g.height)&&(k.width=g.width,k.height=g.height,g.depthTexture.needsUpdate=!0),b?Z(g.depthTexture,0):dt(g.depthTexture,0);let T=P.__webglTexture,w=tt(g),F=b?n.TEXTURE_CUBE_MAP_POSITIVE_X+C:n.TEXTURE_2D,j=g.depthTexture.format===Hi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(g.depthTexture.format===Fi)rt(g)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,j,F,T,0,w):n.framebufferTexture2D(n.FRAMEBUFFER,j,F,T,0);else if(g.depthTexture.format===Hi)rt(g)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,j,F,T,0,w):n.framebufferTexture2D(n.FRAMEBUFFER,j,F,T,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Vt(y){let g=i.get(y),C=y.isWebGLCubeRenderTarget===!0;if(g.__boundDepthTexture!==y.depthTexture){let b=y.depthTexture;if(g.__depthDisposeCallback&&g.__depthDisposeCallback(),b){let P=()=>{delete g.__boundDepthTexture,delete g.__depthDisposeCallback,b.removeEventListener("dispose",P)};b.addEventListener("dispose",P),g.__depthDisposeCallback=P}g.__boundDepthTexture=b}if(y.depthTexture&&!g.__autoAllocateDepthBuffer)if(C)for(let b=0;b<6;b++)Bt(g.__webglFramebuffer[b],y,b);else y.texture.mipmaps.length>0?Bt(g.__webglFramebuffer[0],y,0):Bt(g.__webglFramebuffer,y,0);else if(C){g.__webglDepthbuffer=[];for(let b=0;b<6;b++)if(e.bindFramebuffer(n.FRAMEBUFFER,g.__webglFramebuffer[b]),g.__webglDepthbuffer[b]===void 0)g.__webglDepthbuffer[b]=n.createRenderbuffer(),Rt(g.__webglDepthbuffer[b],y,!1);else{let P=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,k=g.__webglDepthbuffer[b];n.bindRenderbuffer(n.RENDERBUFFER,k),n.framebufferRenderbuffer(n.FRAMEBUFFER,P,n.RENDERBUFFER,k)}}else if(y.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,g.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,g.__webglFramebuffer),g.__webglDepthbuffer===void 0)g.__webglDepthbuffer=n.createRenderbuffer(),Rt(g.__webglDepthbuffer,y,!1);else{let P=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,k=g.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,k),n.framebufferRenderbuffer(n.FRAMEBUFFER,P,n.RENDERBUFFER,k)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Xt(y,g,C){let b=i.get(y);g!==void 0&&Et(b.__webglFramebuffer,y,y.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),C!==void 0&&Vt(y)}function ne(y){let g=y.texture,C=i.get(y),b=i.get(g);y.addEventListener("dispose",G),O(y);let P=y.textures,k=y.isWebGLCubeRenderTarget===!0,T=P.length>1;if(T||(b.__webglTexture===void 0&&(b.__webglTexture=n.createTexture()),b.__version=g.version,o.memory.textures++),k){C.__webglFramebuffer=[];for(let w=0;w<6;w++)if(g.mipmaps.length>0){C.__webglFramebuffer[w]=[];for(let F=0;F<g.mipmaps.length;F++)C.__webglFramebuffer[w][F]=n.createFramebuffer()}else C.__webglFramebuffer[w]=n.createFramebuffer()}else{if(g.mipmaps.length>0){C.__webglFramebuffer=[];for(let w=0;w<g.mipmaps.length;w++)C.__webglFramebuffer[w]=n.createFramebuffer()}else C.__webglFramebuffer=n.createFramebuffer();if(T)for(let w=0,F=P.length;w<F;w++){let j=i.get(P[w]);j.__webglTexture===void 0&&(j.__webglTexture=n.createTexture(),o.memory.textures++)}if(y.samples>0&&rt(y)===!1){C.__webglMultisampledFramebuffer=n.createFramebuffer(),C.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,C.__webglMultisampledFramebuffer);for(let w=0;w<P.length;w++){let F=P[w];C.__webglColorRenderbuffer[w]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,C.__webglColorRenderbuffer[w]);let j=r.convert(F.format,F.colorSpace),lt=r.convert(F.type),D=M(F.internalFormat,j,lt,F.normalized,F.colorSpace,y.isXRRenderTarget===!0),W=tt(y);n.renderbufferStorageMultisample(n.RENDERBUFFER,W,D,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+w,n.RENDERBUFFER,C.__webglColorRenderbuffer[w])}n.bindRenderbuffer(n.RENDERBUFFER,null),y.depthBuffer&&(C.__webglDepthRenderbuffer=n.createRenderbuffer(),Rt(C.__webglDepthRenderbuffer,y,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(k){e.bindTexture(n.TEXTURE_CUBE_MAP,b.__webglTexture),vt(n.TEXTURE_CUBE_MAP,g);for(let w=0;w<6;w++)if(g.mipmaps.length>0)for(let F=0;F<g.mipmaps.length;F++)Et(C.__webglFramebuffer[w][F],y,g,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+w,F);else Et(C.__webglFramebuffer[w],y,g,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+w,0);R(g)?A(n.TEXTURE_CUBE_MAP):g.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,g.mipmaps.length-1),e.unbindTexture()}else if(T){for(let w=0,F=P.length;w<F;w++){let j=P[w],lt=i.get(j),D=n.TEXTURE_2D;(y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(D=y.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(D,lt.__webglTexture),vt(D,j),Et(C.__webglFramebuffer,y,j,n.COLOR_ATTACHMENT0+w,D,0),R(j)&&A(D)}e.unbindTexture()}else{let w=n.TEXTURE_2D;if((y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(w=y.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(w,b.__webglTexture),vt(w,g),g.mipmaps.length>0)for(let F=0;F<g.mipmaps.length;F++)Et(C.__webglFramebuffer[F],y,g,n.COLOR_ATTACHMENT0,w,F);else Et(C.__webglFramebuffer,y,g,n.COLOR_ATTACHMENT0,w,0);R(g)?A(w):g.mipmaps.length>0&&n.texParameteri(w,n.TEXTURE_MAX_LEVEL,g.mipmaps.length-1),e.unbindTexture()}y.depthBuffer&&Vt(y)}function V(y){let g=y.textures;for(let C=0,b=g.length;C<b;C++){let P=g[C];if(R(P)&&P.mipmapsAutoUpdate===!0){let k=L(y),T=i.get(P).__webglTexture;e.bindTexture(k,T),A(k),e.unbindTexture()}}}let be=[];function Qt(y){if(y.samples>0){if(rt(y)===!1){let g=y.textures,C=y.width,b=y.height,P=n.COLOR_BUFFER_BIT,k=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,T=i.get(y),w=g.length>1;if(w)for(let j=0;j<g.length;j++)e.bindFramebuffer(n.FRAMEBUFFER,T.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+j,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+j,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,T.__webglMultisampledFramebuffer),y.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,T.__webglFramebuffer);for(let j=0;j<g.length;j++){if(y.resolveDepthBuffer&&(y.depthBuffer&&(P|=n.DEPTH_BUFFER_BIT),y.stencilBuffer&&y.resolveStencilBuffer&&(P|=n.STENCIL_BUFFER_BIT)),w){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,T.__webglColorRenderbuffer[j]);let lt=i.get(g[j]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,lt,0)}n.blitFramebuffer(0,0,C,b,0,0,C,b,P,n.NEAREST),l===!0&&(be.length=0,be.push(n.COLOR_ATTACHMENT0+j),y.depthBuffer&&y.storeMultisampledDepthBuffer===!1&&be.push(k),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,be))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),w)for(let j=0;j<g.length;j++){e.bindFramebuffer(n.FRAMEBUFFER,T.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+j,n.RENDERBUFFER,T.__webglColorRenderbuffer[j]);let lt=i.get(g[j]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+j,n.TEXTURE_2D,lt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,T.__webglMultisampledFramebuffer)}else if(y.depthBuffer&&y.storeMultisampledDepthBuffer===!1&&l){let g=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[g])}}}function tt(y){return Math.min(s.maxSamples,y.samples)}function rt(y){let g=i.get(y);return y.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&g.__useRenderToTexture!==!1}function nt(y){let g=o.render.frame;h.get(y)!==g&&(h.set(y,g),y.update())}function mt(y,g){let C=y.colorSpace,b=y.format,P=y.type;return y.isCompressedTexture===!0||y.isVideoTexture===!0||C!==Co&&C!==ss&&(_e.getTransfer(C)===Ie?(b!==Ai||P!==Gn)&&ie("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):se("WebGLTextures: Unsupported texture color space:",C)),g}function bt(y){return typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement?(c.width=y.naturalWidth||y.width,c.height=y.naturalHeight||y.height):typeof VideoFrame<"u"&&y instanceof VideoFrame?(c.width=y.displayWidth,c.height=y.displayHeight):(c.width=y.width,c.height=y.height),c}this.allocateTextureUnit=At,this.resetTextureUnits=ft,this.getTextureUnits=St,this.setTextureUnits=wt,this.setTexture2D=dt,this.setTexture2DArray=Lt,this.setTexture3D=Ut,this.setTextureCube=Z,this.rebindTextures=Xt,this.setupRenderTarget=ne,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=Qt,this.setupDepthRenderbuffer=Vt,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=rt,this.dispose=X}function cM(n,t){function e(i,s=ss){let r,o=_e.getTransfer(s);if(i===Gn)return n.UNSIGNED_BYTE;if(i===Zl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===$l)return n.UNSIGNED_SHORT_5_5_5_1;if(i===fu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===du)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===hu)return n.BYTE;if(i===uu)return n.SHORT;if(i===jr)return n.UNSIGNED_SHORT;if(i===Yl)return n.INT;if(i===Ti)return n.UNSIGNED_INT;if(i===Fn)return n.FLOAT;if(i===wi)return n.HALF_FLOAT;if(i===pu)return n.ALPHA;if(i===mu)return n.RGB;if(i===Ai)return n.RGBA;if(i===Fi)return n.DEPTH_COMPONENT;if(i===Hi)return n.DEPTH_STENCIL;if(i===Jl)return n.RED;if(i===Kl)return n.RED_INTEGER;if(i===Ts)return n.RG;if(i===jl)return n.RG_INTEGER;if(i===Ql)return n.RGBA_INTEGER;if(i===ea||i===na||i===ia||i===sa)if(o===Ie)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ea)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ea)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===na)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ia)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===sa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===tc||i===ec||i===nc||i===ic)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===tc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ec)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===nc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ic)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===sc||i===rc||i===oc||i===ac||i===lc||i===ra||i===cc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===sc||i===rc)return o===Ie?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===oc)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===ac)return r.COMPRESSED_R11_EAC;if(i===lc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ra)return r.COMPRESSED_RG11_EAC;if(i===cc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===hc||i===uc||i===fc||i===dc||i===pc||i===mc||i===gc||i===xc||i===vc||i===yc||i===_c||i===Mc||i===Sc||i===bc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===hc)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===uc)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===fc)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===dc)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===pc)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===mc)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===gc)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===xc)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===vc)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===yc)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===_c)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Mc)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Sc)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===bc)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ec||i===Tc||i===wc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Ec)return o===Ie?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Tc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===wc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ac||i===Rc||i===oa||i===Cc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ac)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Rc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===oa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Cc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===js?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var hM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,uM=`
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

}`,Gu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Oo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new nn({vertexShader:hM,fragmentShader:uM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new $t(new Se(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Vu=class extends Oi{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,m=null,S=typeof XRWebGLBinding<"u",v=new Gu,x={},_=e.getContextAttributes(),R=null,A=null,L=[],M=[],p=new Dt,E=null,O=null,N=new Mn;N.viewport=new Fe;let H=new Mn;H.viewport=new Fe;let G=[N,H],U=new Vl,z=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(at){let dt=L[at];return dt===void 0&&(dt=new Fr,L[at]=dt),dt.getTargetRaySpace()},this.getControllerGrip=function(at){let dt=L[at];return dt===void 0&&(dt=new Fr,L[at]=dt),dt.getGripSpace()},this.getHand=function(at){let dt=L[at];return dt===void 0&&(dt=new Fr,L[at]=dt),dt.getHandSpace()};function Y(at){let dt=M.indexOf(at.inputSource);if(dt===-1)return;let Lt=L[dt];Lt!==void 0&&(Lt.update(at.inputSource,at.frame,c||o),Lt.dispatchEvent({type:at.type,data:at.inputSource}))}function $(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",Q);for(let at=0;at<L.length;at++){let dt=M[at];dt!==null&&(M[at]=null,L[at].disconnect(dt))}z=null,X=null,v.reset();for(let at in x)delete x[at];if(t.setRenderTarget(R),d=null,f=null,u=null,s=null,A=null,At.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(p.width,p.height,!1),O!==null){let at=O.camera;at.fov=O.fov,at.zoom=O.zoom,at.updateProjectionMatrix(),O=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(at){r=at,i.isPresenting===!0&&ie("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(at){a=at,i.isPresenting===!0&&ie("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(at){c=at},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&S&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(at){if(s=at,s!==null){if(R=t.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",$),s.addEventListener("inputsourceschange",Q),_.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(p),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let Lt=null,Ut=null,Z=null;_.depth&&(Z=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Lt=_.stencil?Hi:Fi,Ut=_.stencil?js:Ti);let et={colorFormat:e.RGBA8,depthFormat:Z,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(et),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),A=new jn(f.textureWidth,f.textureHeight,{format:Ai,type:Gn,depthTexture:new ns(f.textureWidth,f.textureHeight,Ut,void 0,void 0,void 0,void 0,void 0,void 0,Lt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Lt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Lt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),A=new jn(d.framebufferWidth,d.framebufferHeight,{format:Ai,type:Gn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),At.setContext(s),At.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function Q(at){for(let dt=0;dt<at.removed.length;dt++){let Lt=at.removed[dt],Ut=M.indexOf(Lt);Ut>=0&&(M[Ut]=null,L[Ut].disconnect(Lt))}for(let dt=0;dt<at.added.length;dt++){let Lt=at.added[dt],Ut=M.indexOf(Lt);if(Ut===-1){for(let et=0;et<L.length;et++)if(et>=M.length){M.push(Lt),Ut=et;break}else if(M[et]===null){M[et]=Lt,Ut=et;break}if(Ut===-1)break}let Z=L[Ut];Z&&Z.connect(Lt)}}function K(at,dt){dt===null?at.matrixWorld.copy(at.matrix):at.matrixWorld.multiplyMatrices(dt.matrixWorld,at.matrix),at.matrixWorldInverse.copy(at.matrixWorld).invert()}this.updateCamera=function(at){if(s===null)return;let dt=at.near,Lt=at.far;v.texture!==null&&(v.depthNear>0&&(dt=v.depthNear),v.depthFar>0&&(Lt=v.depthFar)),U.near=H.near=N.near=dt,U.far=H.far=N.far=Lt,(z!==U.near||X!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),z=U.near,X=U.far),U.layers.mask=at.layers.mask|6,N.layers.mask=U.layers.mask&-5,H.layers.mask=U.layers.mask&-3;let Ut=at.parent,Z=U.cameras;K(U,Ut);for(let et=0;et<Z.length;et++)K(Z[et],Ut);U.projectionMatrix.copy(N.projectionMatrix),U.projectionMatrixInverse.copy(N.projectionMatrixInverse),O===null&&at.isPerspectiveCamera&&(O={camera:at,fov:at.fov,zoom:at.zoom}),ft(at,U,Ut)};function ft(at,dt,Lt){Lt===null?at.matrix.copy(dt.matrixWorld):(at.matrix.copy(Lt.matrixWorld),at.matrix.invert(),at.matrix.multiply(dt.matrixWorld)),at.matrix.decompose(at.position,at.quaternion,at.scale),at.updateMatrixWorld(!0),at.projectionMatrix.copy(dt.projectionMatrix),at.projectionMatrixInverse.copy(dt.projectionMatrixInverse),at.isPerspectiveCamera&&(at.fov=Dr*2*Math.atan(1/at.projectionMatrix.elements[5]),at.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(at){l=at,f!==null&&(f.fixedFoveation=at),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=at)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(U)},this.getCameraTexture=function(at){return x[at]};let St=null;function wt(at,dt){if(h=dt.getViewerPose(c||o),m=dt,h!==null){let Lt=h.views;d!==null&&(t.setRenderTargetFramebuffer(A,d.framebuffer),t.setRenderTarget(A));let Ut=!1;Lt.length!==U.cameras.length&&(U.cameras.length=0,Ut=!0);for(let it=0;it<Lt.length;it++){let vt=Lt[it],_t=null;if(d!==null)_t=d.getViewport(vt);else{let xt=u.getViewSubImage(f,vt);_t=xt.viewport,it===0&&(t.setRenderTargetTextures(A,xt.colorTexture,xt.depthStencilTexture),t.setRenderTarget(A))}let ot=G[it];ot===void 0&&(ot=new Mn,ot.layers.enable(it),ot.viewport=new Fe,G[it]=ot),ot.matrix.fromArray(vt.transform.matrix),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.projectionMatrix.fromArray(vt.projectionMatrix),ot.projectionMatrixInverse.copy(ot.projectionMatrix).invert(),ot.viewport.set(_t.x,_t.y,_t.width,_t.height),it===0&&(U.matrix.copy(ot.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Ut===!0&&U.cameras.push(ot)}let Z=s.enabledFeatures;if(Z&&Z.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){u=i.getBinding();let it=u.getDepthInformation(Lt[0]);it&&it.isValid&&it.texture&&v.init(it,s.renderState)}if(Z&&Z.includes("camera-access")&&S){t.state.unbindTexture(),u=i.getBinding();for(let it=0;it<Lt.length;it++){let vt=Lt[it].camera;if(vt){let _t=x[vt];_t||(_t=new Oo,x[vt]=_t);let ot=u.getCameraImage(vt);_t.sourceTexture=ot}}}}for(let Lt=0;Lt<L.length;Lt++){let Ut=M[Lt],Z=L[Lt];Ut!==null&&Z!==void 0&&Z.update(Ut,dt,c||o)}St&&St(at,dt),dt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:dt}),m=null}let At=new cm;At.setAnimationLoop(wt),this.setAnimationLoop=function(at){St=at},this.dispose=function(){}}},fM=new me,ym=new le;ym.set(-1,0,0,0,1,0,0,0,1);function dM(n,t){function e(v,x){v.matrixAutoUpdate===!0&&v.updateMatrix(),x.value.copy(v.matrix)}function i(v,x){x.color.getRGB(v.fogColor.value,Eu(n)),x.isFog?(v.fogNear.value=x.near,v.fogFar.value=x.far):x.isFogExp2&&(v.fogDensity.value=x.density)}function s(v,x,_,R,A){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(v,x):x.isMeshLambertMaterial?(r(v,x),x.envMap&&(v.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(v,x),u(v,x)):x.isMeshPhongMaterial?(r(v,x),h(v,x),x.envMap&&(v.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(v,x),f(v,x),x.isMeshPhysicalMaterial&&d(v,x,A)):x.isMeshMatcapMaterial?(r(v,x),m(v,x)):x.isMeshDepthMaterial?r(v,x):x.isMeshDistanceMaterial?(r(v,x),S(v,x)):x.isMeshNormalMaterial?r(v,x):x.isLineBasicMaterial?(o(v,x),x.isLineDashedMaterial&&a(v,x)):x.isPointsMaterial?l(v,x,_,R):x.isSpriteMaterial?c(v,x):x.isShadowMaterial?(v.color.value.copy(x.color),v.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(v,x){v.opacity.value=x.opacity,x.color&&v.diffuse.value.copy(x.color),x.emissive&&v.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(v.map.value=x.map,e(x.map,v.mapTransform)),x.alphaMap&&(v.alphaMap.value=x.alphaMap,e(x.alphaMap,v.alphaMapTransform)),x.bumpMap&&(v.bumpMap.value=x.bumpMap,e(x.bumpMap,v.bumpMapTransform),v.bumpScale.value=x.bumpScale,x.side===Ge&&(v.bumpScale.value*=-1)),x.normalMap&&(v.normalMap.value=x.normalMap,e(x.normalMap,v.normalMapTransform),v.normalScale.value.copy(x.normalScale),x.side===Ge&&v.normalScale.value.negate()),x.displacementMap&&(v.displacementMap.value=x.displacementMap,e(x.displacementMap,v.displacementMapTransform),v.displacementScale.value=x.displacementScale,v.displacementBias.value=x.displacementBias),x.emissiveMap&&(v.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,v.emissiveMapTransform)),x.specularMap&&(v.specularMap.value=x.specularMap,e(x.specularMap,v.specularMapTransform)),x.alphaTest>0&&(v.alphaTest.value=x.alphaTest);let _=t.get(x),R=_.envMap,A=_.envMapRotation;R&&(v.envMap.value=R,v.envMapRotation.value.setFromMatrix4(fM.makeRotationFromEuler(A)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(ym),v.reflectivity.value=x.reflectivity,v.ior.value=x.ior,v.refractionRatio.value=x.refractionRatio),x.lightMap&&(v.lightMap.value=x.lightMap,v.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,v.lightMapTransform)),x.aoMap&&(v.aoMap.value=x.aoMap,v.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,v.aoMapTransform))}function o(v,x){v.diffuse.value.copy(x.color),v.opacity.value=x.opacity,x.map&&(v.map.value=x.map,e(x.map,v.mapTransform))}function a(v,x){v.dashSize.value=x.dashSize,v.totalSize.value=x.dashSize+x.gapSize,v.scale.value=x.scale}function l(v,x,_,R){v.diffuse.value.copy(x.color),v.opacity.value=x.opacity,v.size.value=x.size*_,v.scale.value=R*.5,x.map&&(v.map.value=x.map,e(x.map,v.uvTransform)),x.alphaMap&&(v.alphaMap.value=x.alphaMap,e(x.alphaMap,v.alphaMapTransform)),x.alphaTest>0&&(v.alphaTest.value=x.alphaTest)}function c(v,x){v.diffuse.value.copy(x.color),v.opacity.value=x.opacity,v.rotation.value=x.rotation,x.map&&(v.map.value=x.map,e(x.map,v.mapTransform)),x.alphaMap&&(v.alphaMap.value=x.alphaMap,e(x.alphaMap,v.alphaMapTransform)),x.alphaTest>0&&(v.alphaTest.value=x.alphaTest)}function h(v,x){v.specular.value.copy(x.specular),v.shininess.value=Math.max(x.shininess,1e-4)}function u(v,x){x.gradientMap&&(v.gradientMap.value=x.gradientMap)}function f(v,x){v.metalness.value=x.metalness,x.metalnessMap&&(v.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,v.metalnessMapTransform)),v.roughness.value=x.roughness,x.roughnessMap&&(v.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,v.roughnessMapTransform)),x.envMap&&(v.envMapIntensity.value=x.envMapIntensity)}function d(v,x,_){v.ior.value=x.ior,x.diffuseRoughness>0&&(v.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),x.sheen>0&&(v.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),v.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(v.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,v.sheenColorMapTransform)),x.sheenRoughnessMap&&(v.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,v.sheenRoughnessMapTransform))),x.clearcoat>0&&(v.clearcoat.value=x.clearcoat,v.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(v.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,v.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(v.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Ge&&v.clearcoatNormalScale.value.negate())),x.dispersion>0&&(v.dispersion.value=x.dispersion),x.retroreflectivity>0&&(v.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(v.iridescence.value=x.iridescence,v.iridescenceIOR.value=x.iridescenceIOR,v.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(v.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,v.iridescenceMapTransform)),x.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),x.transmission>0&&(v.transmission.value=x.transmission,v.transmissionSamplerMap.value=_.texture,v.transmissionSamplerSize.value.set(_.width,_.height),x.transmissionMap&&(v.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,v.transmissionMapTransform)),v.thickness.value=x.thickness,x.thicknessMap&&(v.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=x.attenuationDistance,v.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(v.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(v.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=x.specularIntensity,v.specularColor.value.copy(x.specularColor),x.specularColorMap&&(v.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,v.specularColorMapTransform)),x.specularIntensityMap&&(v.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,v.specularIntensityMapTransform))}function m(v,x){x.matcap&&(v.matcap.value=x.matcap)}function S(v,x){let _=t.get(x).light;v.referencePosition.value.setFromMatrixPosition(_.matrixWorld),v.nearDistance.value=_.shadow.camera.near,v.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function pM(n,t,e,i){let s={},r={};function o(_,R){let A=R.program;i.uniformBlockBinding(_,A,s[_.id])}function a(_,R){let A=s[_.id];A===void 0&&(m(_),A=l(_),s[_.id]=A,_.addEventListener("dispose",v));let L=R.program;i.updateUBOMapping(_,L);let M=t.render.frame;r[_.id]!==M&&(c(_),r[_.id]=M)}function l(_){let R=n.createBuffer(),A=_.__size,L=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,R),n.bufferData(n.UNIFORM_BUFFER,A,L),n.bindBuffer(n.UNIFORM_BUFFER,null),R}function c(_){let R=s[_.id],A=_.uniforms,L=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,R);for(let M=0,p=A.length;M<p;M++){let E=A[M];if(Array.isArray(E))for(let O=0,N=E.length;O<N;O++)h(E[O],M,O,L);else h(E,M,0,L)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(_,R,A,L){if(f(_,R,A,L)===!0){let M=_.__offset,p=_.value;if(Array.isArray(p)){let E=0;for(let O=0;O<p.length;O++){let N=p[O],H=S(N,!0);u(N,_.__data,E),E+=H.storage/Float32Array.BYTES_PER_ELEMENT}}else u(p,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,M,_.__data)}}function u(_,R,A){typeof _=="number"||typeof _=="boolean"?R[A]=_:_.isMatrix3?(R[A]=_.elements[0],R[A+1]=_.elements[1],R[A+2]=_.elements[2],R[A+3]=0,R[A+4]=_.elements[3],R[A+5]=_.elements[4],R[A+6]=_.elements[5],R[A+7]=0,R[A+8]=_.elements[6],R[A+9]=_.elements[7],R[A+10]=_.elements[8],R[A+11]=0):ArrayBuffer.isView(_)?R.set(_.subarray(0,R.length-A),A):_.toArray(R,A)}function f(_,R,A,L){let M=_.value,p=R+"_"+A;if(Array.isArray(M)){L[p]===void 0&&(L[p]=[]);let E=L[p],O=!1;for(let N=0;N<M.length;N++)d(M[N],E,N)===!0&&(O=!0);return O}return d(M,L,p)}function d(_,R,A){if(R[A]===void 0)return typeof _=="number"||typeof _=="boolean"?R[A]=_:ArrayBuffer.isView(_)?R[A]=_.slice():R[A]=_.clone(),!0;{let L=R[A];if(typeof _=="number"||typeof _=="boolean"){if(L!==_)return R[A]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(L.equals(_)===!1)return L.copy(_),!0}}return!1}function m(_){let R=_.uniforms,A=0,L=16;for(let p=0,E=R.length;p<E;p++){let O=Array.isArray(R[p])?R[p]:[R[p]];for(let N=0,H=O.length;N<H;N++){let G=O[N],U=Array.isArray(G.value)?G.value:[G.value],z=Array.isArray(R[p])||Array.isArray(G.value),X=A;for(let $=0,Q=U.length;$<Q;$++){let K=U[$],ft=S(K,z),St=A%L,wt=St%ft.boundary,At=St+wt;A+=wt,At!==0&&L-At<ft.storage&&(A+=L-At),$===0&&(X=A),A+=ft.storage}let Y=G.type==="int"?Int32Array:G.type==="uint"?Uint32Array:Float32Array;G.__data=new Y((A-X)/Float32Array.BYTES_PER_ELEMENT),G.__offset=X}}let M=A%L;return M>0&&(A+=L-M),_.__size=A,_.__cache={},this}function S(_,R){let A={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(A.boundary=4,A.storage=4):_.isVector2?(A.boundary=8,A.storage=8):_.isVector3||_.isColor?(A.boundary=16,A.storage=12):_.isVector4?(A.boundary=16,A.storage=16):_.isMatrix3?(A.boundary=16,A.storage=48):_.isMatrix4?(A.boundary=16,A.storage=64):_.isTexture?ie("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(A.boundary=16,A.storage=_.byteLength):ie("WebGLRenderer: Unsupported uniform value type.",_),R===!0&&(A.boundary=16,A.storage=Math.ceil(A.storage/16)*16),A}function v(_){let R=_.target;R.removeEventListener("dispose",v),n.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function x(){for(let _ in s)n.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:a,dispose:x}}var mM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Gi=null;function gM(){return Gi===null&&(Gi=new Do(mM,16,16,Ts,wi),Gi.name="DFG_LUT",Gi.minFilter=Un,Gi.magFilter=Un,Gi.wrapS=Ni,Gi.wrapT=Ni,Gi.generateMipmaps=!1,Gi.needsUpdate=!0),Gi}var Uc=class{constructor(t={}){let{canvas:e=Rp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Gn}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;let S=d,v=new Set([Ql,jl,Kl]),x=new Set([Gn,Ti,jr,js,Zl,$l]),_=new Uint32Array(4),R=new Int32Array(4),A={textures:[],min:[],max:[],resolution:[],intensity:[]},L=null,M=null,p=[],E=[],O=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=zi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,H=!1,G=null,U=null,z=null,X=null;this._outputColorSpace=Ye;let Y=0,$=0,Q=null,K=-1,ft=null,St=new Fe,wt=new Fe,At=null,at=new Ot(0),dt=0,Lt=e.width,Ut=e.height,Z=1,et=null,q=null,it=new Fe(0,0,Lt,Ut),vt=new Fe(0,0,Lt,Ut),_t=!1,ot=new vs,xt=new vl,Mt=!1,Pt=!1,Et=new me,Rt=new B,Bt=new Fe,Vt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Xt=!1;function ne(){return Q===null?Z:1}let V=i;function be(I,J){return e.getContext(I,J)}let Qt,tt,rt,nt,mt,bt,y,g,C,b,P,k,T,w,F,j,lt,D,W,st,yt,Ct,Nt;try{let I={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ae,!1),e.addEventListener("webglcontextrestored",qt,!1),e.addEventListener("webglcontextcreationerror",kt,!1),V===null){let J="webgl2";if(V=be(J,I),V===null)throw be(J)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ft()}catch(I){throw e.removeEventListener("webglcontextlost",ae,!1),e.removeEventListener("webglcontextrestored",qt,!1),e.removeEventListener("webglcontextcreationerror",kt,!1),se("WebGLRenderer: "+I.message),I}function Ft(){Qt=new A_(V),Qt.init(),yt=new cM(V,Qt),tt=new g_(V,Qt,t,yt),rt=new aM(V,Qt),tt.reversedDepthBuffer&&f&&rt.buffers.depth.setReversed(!0),U=V.createFramebuffer(),z=V.createFramebuffer(),X=V.createFramebuffer(),nt=new I_(V),mt=new Y1,bt=new lM(V,Qt,rt,mt,tt,yt,nt),y=new w_(N),g=new Cx(V),Ct=new p_(V,g),C=new R_(V,g,nt,Ct),b=new L_(V,C,g,Ct,nt),D=new P_(V,tt,bt),F=new x_(mt),P=new q1(N,y,Qt,tt,Ct,F),k=new dM(N,mt),T=new $1,w=new eM(Qt),lt=new d_(N,y,rt,b,m,l),j=new oM(N,b,tt),Nt=new pM(V,nt,tt,rt),W=new m_(V,Qt,nt),st=new C_(V,Qt,nt),nt.programs=P.programs,N.capabilities=tt,N.extensions=Qt,N.properties=mt,N.renderLists=T,N.shadowMap=j,N.state=rt,N.info=nt}S!==Gn&&(O=new N_(S,e.width,e.height,a,s,r));let It=new Vu(N,V);this.xr=It,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let I=Qt.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=Qt.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(I){I===void 0||I===Z||(Z=I,this.setSize(Lt,Ut,!1))},this.getSize=function(I){return I.set(Lt,Ut)},this.setSize=function(I,J,gt=!0){if(It.isPresenting){ie("WebGLRenderer: Can't change size while VR device is presenting.");return}Lt=I,Ut=J,e.width=Math.floor(I*Z),e.height=Math.floor(J*Z),gt===!0&&(e.style.width=I+"px",e.style.height=J+"px"),O!==null&&O.setSize(e.width,e.height),this.setViewport(0,0,I,J)},this.getDrawingBufferSize=function(I){return I.set(Lt*Z,Ut*Z).floor()},this.setDrawingBufferSize=function(I,J,gt){Lt=I,Ut=J,Z=gt,e.width=Math.floor(I*gt),e.height=Math.floor(J*gt),O!==null&&O.setSize(e.width,e.height),this.setViewport(0,0,I,J)},this.setEffects=function(I){if(S===Gn){se("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(I){for(let J=0;J<I.length;J++)if(I[J].isOutputPass===!0){ie("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}O.setEffects(I||[])},this.getCurrentViewport=function(I){return I.copy(St)},this.getViewport=function(I){return I.copy(it)},this.setViewport=function(I,J,gt,ct){I.isVector4?it.set(I.x,I.y,I.z,I.w):it.set(I,J,gt,ct),rt.viewport(St.copy(it).multiplyScalar(ne()).round())},this.getScissor=function(I){return I.copy(vt)},this.setScissor=function(I,J,gt,ct){I.isVector4?vt.set(I.x,I.y,I.z,I.w):vt.set(I,J,gt,ct),rt.scissor(wt.copy(vt).multiplyScalar(ne()).round())},this.getScissorTest=function(){return _t},this.setScissorTest=function(I){rt.setScissorTest(_t=I)},this.setOpaqueSort=function(I){et=I},this.setTransparentSort=function(I){q=I},this.getClearColor=function(I){return I.copy(lt.getClearColor())},this.setClearColor=function(){lt.setClearColor(...arguments)},this.getClearAlpha=function(){return lt.getClearAlpha()},this.setClearAlpha=function(){lt.setClearAlpha(...arguments)},this.clear=function(I=!0,J=!0,gt=!0){let ct=0;if(I){let ut=!1;if(Q!==null){let zt=Q.texture.format;ut=v.has(zt)}if(ut){let zt=Q.texture.type,Yt=x.has(zt),Ht=lt.getClearColor(),Wt=lt.getClearAlpha(),ee=Ht.r,oe=Ht.g,ve=Ht.b;Yt?(_[0]=ee,_[1]=oe,_[2]=ve,_[3]=Wt,V.clearBufferuiv(V.COLOR,0,_)):(R[0]=ee,R[1]=oe,R[2]=ve,R[3]=Wt,V.clearBufferiv(V.COLOR,0,R))}else ct|=V.COLOR_BUFFER_BIT}J&&(ct|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),gt&&(ct|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ct!==0&&V.clear(ct)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(I){I.setRenderer(this),G=I},this.dispose=function(){e.removeEventListener("webglcontextlost",ae,!1),e.removeEventListener("webglcontextrestored",qt,!1),e.removeEventListener("webglcontextcreationerror",kt,!1),O!==null&&O.dispose(),lt.dispose(),T.dispose(),w.dispose(),bt.dispose(),mt.dispose(),y.dispose(),b.dispose(),C.dispose(),Ct.dispose(),Nt.dispose(),P.dispose(),It.dispose(),It.removeEventListener("sessionstart",kn),It.removeEventListener("sessionend",yn),qn.stop()};function ae(I){I.preventDefault(),_u("WebGLRenderer: Context Lost."),H=!0}function qt(){_u("WebGLRenderer: Context Restored."),H=!1;let I=nt.autoReset,J=j.enabled,gt=j.autoUpdate,ct=j.needsUpdate,ut=j.type;Ft(),nt.autoReset=I,j.enabled=J,j.autoUpdate=gt,j.needsUpdate=ct,j.type=ut}function kt(I){se("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function he(I){let J=I.target;J.removeEventListener("dispose",he),Ne(J)}function Ne(I){Be(I),mt.remove(I)}function Be(I){let J=mt.get(I).programs;J!==void 0&&(J.forEach(function(gt){P.releaseProgram(gt)}),(I.isShaderMaterial||I.isNodeMaterial)&&P.releaseShaderCache(I))}this.renderBufferDirect=function(I,J,gt,ct,ut,zt){J===null&&(J=Vt);let Yt=ut.isMesh&&ut.matrixWorld.determinantAffine()<0,Ht=y0(I,J,gt,ct,ut);rt.setMaterial(ct,Yt);let Wt=gt.index,ee=1;if(ct.wireframe===!0){if(Wt=C.getWireframeAttribute(gt),Wt===void 0)return;ee=2}let oe=gt.drawRange,ve=gt.attributes.position,Jt=oe.start*ee,ge=(oe.start+oe.count)*ee;zt!==null&&(Jt=Math.max(Jt,zt.start*ee),ge=Math.min(ge,(zt.start+zt.count)*ee)),Wt!==null?(Jt=Math.max(Jt,0),ge=Math.min(ge,Wt.count)):ve!=null&&(Jt=Math.max(Jt,0),ge=Math.min(ge,ve.count));let qe=ge-Jt;if(qe<0||qe===1/0)return;Ct.setup(ut,ct,Ht,gt,Wt);let ke,Ue=W;if(Wt!==null&&(ke=g.get(Wt),Ue=st,Ue.setIndex(ke)),ut.isMesh)ct.wireframe===!0?(rt.setLineWidth(ct.wireframeLinewidth*ne()),Ue.setMode(V.LINES)):Ue.setMode(V.TRIANGLES);else if(ut.isLine){let wn=ct.linewidth;wn===void 0&&(wn=1),rt.setLineWidth(wn*ne()),ut.isLineSegments?Ue.setMode(V.LINES):ut.isLineLoop?Ue.setMode(V.LINE_LOOP):Ue.setMode(V.LINE_STRIP)}else ut.isPoints?Ue.setMode(V.POINTS):ut.isSprite&&Ue.setMode(V.TRIANGLES);if(ut.isBatchedMesh)if(Qt.get("WEBGL_multi_draw"))Ue.renderMultiDraw(ut._multiDrawStarts,ut._multiDrawCounts,ut._multiDrawCount);else{let wn=ut._multiDrawStarts,Zt=ut._multiDrawCounts,Nn=ut._multiDrawCount,Ae=Wt?g.get(Wt).bytesPerElement:1,Ns=mt.get(ct).currentProgram.getUniforms();for(let An=0;An<Nn;An++)Ns.setValue(V,"_gl_DrawID",An),Ue.render(wn[An]/Ae,Zt[An])}else if(ut.isInstancedMesh)Ue.renderInstances(Jt,qe,ut.count);else if(gt.isInstancedBufferGeometry){let wn=gt._maxInstanceCount!==void 0?gt._maxInstanceCount:1/0,Zt=Math.min(gt.instanceCount,wn);Ue.renderInstances(Jt,qe,Zt)}else Ue.render(Jt,qe)};function Bn(I,J,gt,ct){G!==null&&I.isNodeMaterial&&G.setObject(ct,I),Mt===!0&&F.setState(I,gt,!1),I.transparent===!0&&I.side===sn&&I.forceSinglePass===!1?(I.side=Ge,I.needsUpdate=!0,mo(I,J,ct),I.side=bs,I.needsUpdate=!0,mo(I,J,ct),I.side=sn):mo(I,J,ct)}this.compile=function(I,J,gt=null){gt===null&&(gt=I),G!==null&&G.renderStart(I,J,gt),M=w.get(gt),M.init(J),E.push(M),gt.traverseVisible(function(ut){ut.isLight&&ut.layers.test(J.layers)&&(M.pushLight(ut),ut.castShadow&&M.pushShadow(ut))}),I!==gt&&I.traverseVisible(function(ut){ut.isLight&&ut.layers.test(J.layers)&&(M.pushLight(ut),ut.castShadow&&M.pushShadow(ut))}),M.setupLights(),G!==null&&G.updateLights(M.state.lightsArray),Pt=this.localClippingEnabled,Mt=F.init(this.clippingPlanes,Pt),Mt===!0&&F.setGlobalState(this.clippingPlanes,J),G!==null&&j.render(M.state.shadowsArray,gt,J);let ct=new Set;return I.traverse(function(ut){if(!(ut.isMesh||ut.isPoints||ut.isLine||ut.isSprite))return;let zt=ut.material;if(zt)if(Array.isArray(zt))for(let Yt=0;Yt<zt.length;Yt++){let Ht=zt[Yt];Bn(Ht,gt,J,ut),ct.add(Ht)}else Bn(zt,gt,J,ut),ct.add(zt)}),M=E.pop(),G!==null&&G.renderEnd(),ct},this.compileAsync=function(I,J,gt=null){let ct=this.compile(I,J,gt);return new Promise(ut=>{function zt(){if(ct.forEach(function(Yt){let Wt=mt.get(Yt).currentProgram;(Wt===void 0||Wt.isReady())&&ct.delete(Yt)}),ct.size===0){ut(I);return}setTimeout(zt,10)}Qt.get("KHR_parallel_shader_compile")!==null?zt():setTimeout(zt,10)})};let we=null;function Qe(I){we&&we(I)}function kn(){qn.stop()}function yn(){qn.start()}let qn=new cm;qn.setAnimationLoop(Qe),typeof self<"u"&&qn.setContext(self),this.setAnimationLoop=function(I){we=I,It.setAnimationLoop(I),I===null?qn.stop():qn.start()},It.addEventListener("sessionstart",kn),It.addEventListener("sessionend",yn),this.render=function(I,J){if(J!==void 0&&J.isCamera!==!0){se("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(H===!0)return;G!==null&&G.renderStart(I,J);let gt=It.enabled===!0&&It.isPresenting===!0,ct=O!==null&&(Q===null||gt)&&O.begin(N,Q);if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),It.enabled===!0&&It.isPresenting===!0&&(O===null||O.isCompositing()===!1)&&(It.cameraAutoUpdate===!0&&It.updateCamera(J),J=It.getCamera()),I.isScene===!0&&I.onBeforeRender(N,I,J,Q),M=w.get(I,E.length),M.init(J),M.state.textureUnits=bt.getTextureUnits(),E.push(M),Et.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),J.isArrayCamera?xt.setFromArrayCamera(J):ot.setFromProjectionMatrix(Et,hi,J.reversedDepth),Pt=this.localClippingEnabled,Mt=F.init(this.clippingPlanes,Pt),L=T.get(I,p.length),L.init(),p.push(L),this.info.render.frame++,It.enabled===!0&&It.isPresenting===!0){let Yt=N.xr.getDepthSensingMesh();Yt!==null&&Ze(Yt,J,-1/0,N.sortObjects)}Ze(I,J,0,N.sortObjects),L.finish(),G!==null&&G.updateLights(M.state.lightsArray),N.sortObjects===!0&&L.sort(et,q),Xt=It.enabled===!1||It.isPresenting===!1||It.hasDepthSensing()===!1,Xt&&lt.addToRenderList(L,I),this.info.autoReset===!0&&this.info.reset(),Mt===!0&&F.beginShadows();let ut=M.state.shadowsArray;if(j.render(ut,I,J),Mt===!0&&F.endShadows(),(ct&&O.hasRenderPass())===!1){let Yt=L.opaque,Ht=L.transmissive;if(M.setupLights(),J.isArrayCamera){let Wt=J.cameras;if(Ht.length>0)for(let ee=0,oe=Wt.length;ee<oe;ee++){let ve=Wt[ee];Yn(Yt,Ht,I,ve)}Xt&&lt.render(I);for(let ee=0,oe=Wt.length;ee<oe;ee++){let ve=Wt[ee];_n(L,I,ve,ve.viewport)}}else Ht.length>0&&Yn(Yt,Ht,I,J),Xt&&lt.render(I),_n(L,I,J)}Q!==null&&$===0&&(bt.updateMultisampleRenderTarget(Q),bt.updateRenderTargetMipmap(Q)),ct&&O.end(N),I.isScene===!0&&I.onAfterRender(N,I,J),Ct.resetDefaultState(),K=-1,ft=null,E.pop(),E.length>0?(M=E[E.length-1],bt.setTextureUnits(M.state.textureUnits),Mt===!0&&F.setGlobalState(N.clippingPlanes,M.state.camera)):M=null,p.pop(),p.length>0?L=p[p.length-1]:L=null,G!==null&&G.renderEnd()};function Ze(I,J,gt,ct){if(I.visible===!1)return;if(I.layers.test(J.layers)){if(I.isGroup)gt=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(J);else if(I.isLight)M.pushLight(I),I.castShadow&&M.pushShadow(I);else if(I.isSprite){let Yt=J.isArrayCamera?xt:ot;if(!I.frustumCulled||I.intersectsFrustum(Yt)){ct&&Bt.setFromMatrixPosition(I.matrixWorld).applyMatrix4(Et);let Ht=b.update(I),Wt=I.material;Wt.visible&&L.push(I,Ht,Wt,gt,Bt.z,null,J)}}else if(I.isMesh||I.isLine||I.isPoints){let Yt=J.isArrayCamera?xt:ot;if(!I.frustumCulled||I.intersectsFrustum(Yt)){let Ht=b.update(I),Wt=I.material;if(ct&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Bt.copy(I.boundingSphere.center)):(Ht.boundingSphere===null&&Ht.computeBoundingSphere(),Bt.copy(Ht.boundingSphere.center)),Bt.applyMatrix4(I.matrixWorld).applyMatrix4(Et)),Array.isArray(Wt)){let ee=Ht.groups;for(let oe=0,ve=ee.length;oe<ve;oe++){let Jt=ee[oe],ge=Wt[Jt.materialIndex];ge&&ge.visible&&L.push(I,Ht,ge,gt,Bt.z,Jt,J)}}else Wt.visible&&L.push(I,Ht,Wt,gt,Bt.z,null,J)}}}let zt=I.children;for(let Yt=0,Ht=zt.length;Yt<Ht;Yt++)Ze(zt[Yt],J,gt,ct)}function _n(I,J,gt,ct){let{opaque:ut,transmissive:zt,transparent:Yt}=I;M.setupLightsView(gt),Mt===!0&&F.setGlobalState(N.clippingPlanes,gt),ct&&rt.viewport(St.copy(ct)),ut.length>0&&Tn(ut,J,gt),zt.length>0&&Tn(zt,J,gt),Yt.length>0&&Tn(Yt,J,gt),rt.buffers.depth.setTest(!0),rt.buffers.depth.setMask(!0),rt.buffers.color.setMask(!0),rt.setPolygonOffset(!1)}function Yn(I,J,gt,ct){if((gt.isScene===!0?gt.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[ct.id]===void 0){let Jt=Qt.has("EXT_color_buffer_half_float")||Qt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[ct.id]=new jn(1,1,{generateMipmaps:!0,type:Jt?wi:Gn,minFilter:Ks,samples:Math.max(4,tt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:_e.workingColorSpace})}let zt=M.state.transmissionRenderTarget[ct.id],Yt=ct.viewport||St;zt.setSize(Yt.z*N.transmissionResolutionScale,Yt.w*N.transmissionResolutionScale);let Ht=N.getRenderTarget(),Wt=N.getActiveCubeFace(),ee=N.getActiveMipmapLevel();N.setRenderTarget(zt),N.getClearColor(at),dt=N.getClearAlpha(),dt<1&&N.setClearColor(16777215,.5),N.clear(),Xt&&lt.render(gt);let oe=N.toneMapping;N.toneMapping=zi;let ve=ct.viewport;if(ct.viewport!==void 0&&(ct.viewport=void 0),M.setupLightsView(ct),Mt===!0&&F.setGlobalState(N.clippingPlanes,ct),Tn(I,gt,ct),bt.updateMultisampleRenderTarget(zt),bt.updateRenderTargetMipmap(zt),Qt.has("WEBGL_multisampled_render_to_texture")===!1){let Jt=!1;for(let ge=0,qe=J.length;ge<qe;ge++){let ke=J[ge],{object:Ue,geometry:wn,material:Zt,group:Nn}=ke;if(Zt.side===sn&&Ue.layers.test(ct.layers)){let Ae=Zt.side;Zt.side=Ge,Zt.needsUpdate=!0,Sf(Ue,gt,ct,wn,Zt,Nn),Zt.side=Ae,Zt.needsUpdate=!0,Jt=!0}}Jt===!0&&(bt.updateMultisampleRenderTarget(zt),bt.updateRenderTargetMipmap(zt))}N.setRenderTarget(Ht,Wt,ee),N.setClearColor(at,dt),ve!==void 0&&(ct.viewport=ve),N.toneMapping=oe}function Tn(I,J,gt){let ct=J.isScene===!0?J.overrideMaterial:null;for(let ut=0,zt=I.length;ut<zt;ut++){let Yt=I[ut],{object:Ht,geometry:Wt,group:ee}=Yt,oe=Yt.material;oe.allowOverride===!0&&ct!==null&&(oe=ct),Ht.layers.test(gt.layers)&&Sf(Ht,J,gt,Wt,oe,ee)}}function Sf(I,J,gt,ct,ut,zt){G!==null&&ut.isNodeMaterial&&G.setObject(I,ut),I.onBeforeRender(N,J,gt,ct,ut,zt),I.modelViewMatrix.multiplyMatrices(gt.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),ut.onBeforeRender(N,J,gt,ct,I,zt),ut.transparent===!0&&ut.side===sn&&ut.forceSinglePass===!1?(ut.side=Ge,ut.needsUpdate=!0,N.renderBufferDirect(gt,J,ct,ut,I,zt),ut.side=bs,ut.needsUpdate=!0,N.renderBufferDirect(gt,J,ct,ut,I,zt),ut.side=sn):N.renderBufferDirect(gt,J,ct,ut,I,zt),I.onAfterRender(N,J,gt,ct,ut,zt)}function bf(I){let J=0;for(let gt of I)gt.texture!==null&&J++;return J}function mo(I,J,gt){J.isScene!==!0&&(J=Vt);let ct=mt.get(I),ut=M.state.lights,zt=M.state.shadowsArray,Yt=ut.state.version,Ht=P.getParameters(I,ut.state,zt,J,gt,M.state.lightProbeGridArray),Wt=P.getProgramCacheKey(Ht),ee=ct.programs;ct.environment=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?J.environment:null,ct.fog=J.fog;let oe=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap;ct.envMap=y.get(I.envMap||ct.environment,oe),ct.envMapRotation=ct.environment!==null&&I.envMap===null?J.environmentRotation:I.envMapRotation,ee===void 0&&(I.addEventListener("dispose",he),ee=new Map,ct.programs=ee,ct.programVariants=new Map);let ve=ee.get(Wt);if(ve!==void 0){if(ct.currentProgram===ve&&ct.lightsStateVersion===Yt)return Tf(I,Ht),ve}else Ht.uniforms=P.getUniforms(I),G!==null&&I.isNodeMaterial&&G.build(I,gt,Ht),I.onBeforeCompile(Ht,N),ve=P.acquireProgram(Ht,Wt),ee.set(Wt,ve),ct.uniforms=Ht.uniforms;let Jt=ct.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Jt.clippingPlanes=F.uniform),Tf(I,Ht),ct.needsLights=M0(I),ct.lightsStateVersion=Yt,ct.needsLights&&(Jt.ambientLightColor.value=ut.state.ambient,Jt.sunLights.value=ut.state.sun,Jt.sunLightShadows.value=ut.state.sunShadow,Jt.directionalLights.value=ut.state.directional,Jt.directionalLightShadows.value=ut.state.directionalShadow,Jt.spotLights.value=ut.state.spot,Jt.spotLightShadows.value=ut.state.spotShadow,Jt.rectAreaLights.value=ut.state.rectArea,Jt.ltc_1.value=ut.state.rectAreaLTC1,Jt.ltc_2.value=ut.state.rectAreaLTC2,Jt.pointLights.value=ut.state.point,Jt.pointLightShadows.value=ut.state.pointShadow,Jt.hemisphereLights.value=ut.state.hemi,Jt.sunShadowMatrix.value=ut.state.sunShadowMatrix,Jt.sunShadowCascade.value=ut.state.sunShadowCascade,Jt.directionalShadowMatrix.value=ut.state.directionalShadowMatrix,Jt.spotLightMatrix.value=ut.state.spotLightMatrix,Jt.spotLightMap.value=ut.state.spotLightMap,Jt.pointShadowMatrix.value=ut.state.pointShadowMatrix),ct.numLightProbeGrids=bf(M.state.lightProbeGridArray),ct.currentProgram=ve,ct.uniformsList=null,ve}function v0(I,J,gt,ct,ut){let zt=mt.get(I),Yt=zt.currentProgram.id+","+ct+","+ut,Ht=zt.programVariants.get(Yt);return Ht===void 0?(Ht=mo(I,J,gt),zt.programVariants.set(Yt,Ht)):(zt.currentProgram=Ht,zt.uniformsList=null,zt.outputColorSpace=ct,zt.toneMapping=ut),Ht}function Ef(I){if(I.uniformsList===null){let J=I.currentProgram.getUniforms();I.uniformsList=Qr.seqWithValue(J.seq,I.uniforms)}return I.uniformsList}function Tf(I,J){let gt=mt.get(I);gt.outputColorSpace=J.outputColorSpace,gt.batching=J.batching,gt.batchingColor=J.batchingColor,gt.instancing=J.instancing,gt.instancingColor=J.instancingColor,gt.instancingMorph=J.instancingMorph,gt.skinning=J.skinning,gt.morphTargets=J.morphTargets,gt.morphNormals=J.morphNormals,gt.morphColors=J.morphColors,gt.morphTargetsCount=J.morphTargetsCount,gt.numClippingPlanes=J.numClippingPlanes,gt.numIntersection=J.numClipIntersection,gt.vertexAlphas=J.vertexAlphas,gt.vertexTangents=J.vertexTangents,gt.toneMapping=J.toneMapping}function y0(I,J,gt,ct,ut){J.isScene!==!0&&(J=Vt),bt.resetTextureUnits();let zt=J.fog,Yt=ct.isMeshStandardMaterial||ct.isMeshLambertMaterial||ct.isMeshPhongMaterial?J.environment:null,Ht=Q===null?N.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:_e.workingColorSpace,Wt=ct.isMeshStandardMaterial||ct.isMeshLambertMaterial&&!ct.envMap||ct.isMeshPhongMaterial&&!ct.envMap,ee=y.get(ct.envMap||Yt,Wt),oe=ct.vertexColors===!0&&!!gt.attributes.color&&gt.attributes.color.itemSize===4,ve=!!gt.attributes.tangent&&(!!ct.normalMap||ct.anisotropy>0),Jt=!!gt.morphAttributes.position,ge=!!gt.morphAttributes.normal,qe=!!gt.morphAttributes.color,ke=zi;ct.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(ke=N.toneMapping);let Ue=gt.morphAttributes.position||gt.morphAttributes.normal||gt.morphAttributes.color,wn=Ue!==void 0?Ue.length:0,Zt=mt.get(ct),Nn=M.state.lights;if(Mt===!0&&(Pt===!0||I!==ft)){let ze=I===ft&&ct.id===K;F.setState(ct,I,ze)}let Ae=!1,Ns=!1;ct.version===Zt.__version?Zt.needsLights&&Zt.lightsStateVersion!==Nn.state.version||ut.isBatchedMesh&&Zt.batching===!1||!ut.isBatchedMesh&&Zt.batching===!0||ut.isBatchedMesh&&Zt.batchingColor===!0&&ut._colorsTexture===null||ut.isBatchedMesh&&Zt.batchingColor===!1&&ut._colorsTexture!==null||ut.isInstancedMesh&&Zt.instancing===!1||!ut.isInstancedMesh&&Zt.instancing===!0||ut.isSkinnedMesh&&Zt.skinning===!1||!ut.isSkinnedMesh&&Zt.skinning===!0||ut.isInstancedMesh&&Zt.instancingColor===!0&&ut.instanceColor===null||ut.isInstancedMesh&&Zt.instancingColor===!1&&ut.instanceColor!==null||ut.isInstancedMesh&&Zt.instancingMorph===!0&&ut.morphTexture===null||ut.isInstancedMesh&&Zt.instancingMorph===!1&&ut.morphTexture!==null||Zt.envMap!==ee||ct.fog===!0&&Zt.fog!==zt||Zt.numClippingPlanes!==void 0&&(Zt.numClippingPlanes!==F.numPlanes||Zt.numIntersection!==F.numIntersection)||Zt.vertexAlphas!==oe||Zt.vertexTangents!==ve||Zt.morphTargets!==Jt||Zt.morphNormals!==ge||Zt.morphColors!==qe||Zt.morphTargetsCount!==wn||Zt.numLightProbeGrids!==bf(M.state.lightProbeGridArray)?Ae=!0:(Zt.outputColorSpace!==Ht||Zt.toneMapping!==ke)&&(Ns=!0):(Ae=!0,Zt.__version=ct.version);let An=Zt.currentProgram;(Ae===!0||Ns===!0)&&(An=Ns===!0?v0(ct,J,ut,Ht,ke):mo(ct,J,ut),G&&ct.isNodeMaterial&&G.onUpdateProgram(ct,An,Zt));let Ma=!1,ds=!1,Us=!1,Ee=An.getUniforms(),dn=Zt.uniforms;if(rt.useProgram(An.program)&&(Ma=!0,ds=!0,Us=!0),ct.id!==K&&(K=ct.id,ds=!0),Ma||ft!==I){rt.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),Ee.setValue(V,"projectionMatrix",I.projectionMatrix),Ee.setValue(V,"viewMatrix",I.matrixWorldInverse);let on=Ee.map.cameraPosition;on!==void 0&&on.setValue(V,Rt.setFromMatrixPosition(I.matrixWorld)),tt.logarithmicDepthBuffer&&Ee.setValue(V,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(ct.isMeshPhongMaterial||ct.isMeshToonMaterial||ct.isMeshLambertMaterial||ct.isMeshBasicMaterial||ct.isMeshStandardMaterial||ct.isShaderMaterial)&&Ee.setValue(V,"isOrthographic",I.isOrthographicCamera===!0),ft!==I&&(ft=I,ds=!0,Us=!0)}if(Zt.needsLights&&(Nn.state.sunShadowMap.length>0&&Ee.setValue(V,"sunShadowMap",Nn.state.sunShadowMap,bt),Nn.state.directionalShadowMap.length>0&&Ee.setValue(V,"directionalShadowMap",Nn.state.directionalShadowMap,bt),Nn.state.spotShadowMap.length>0&&Ee.setValue(V,"spotShadowMap",Nn.state.spotShadowMap,bt),Nn.state.pointShadowMap.length>0&&Ee.setValue(V,"pointShadowMap",Nn.state.pointShadowMap,bt)),ut.isSkinnedMesh){Ee.setOptional(V,ut,"bindMatrix"),Ee.setOptional(V,ut,"bindMatrixInverse");let ze=ut.skeleton;ze&&(ze.boneTexture===null&&ze.computeBoneTexture(),Ee.setValue(V,"boneTexture",ze.boneTexture,bt))}ut.isBatchedMesh&&(Ee.setOptional(V,ut,"batchingTexture"),Ee.setValue(V,"batchingTexture",ut._matricesTexture,bt),Ee.setOptional(V,ut,"batchingIdTexture"),Ee.setValue(V,"batchingIdTexture",ut._indirectTexture,bt),Ee.setOptional(V,ut,"batchingColorTexture"),ut._colorsTexture!==null&&Ee.setValue(V,"batchingColorTexture",ut._colorsTexture,bt));let xi=gt.morphAttributes;if((xi.position!==void 0||xi.normal!==void 0||xi.color!==void 0)&&D.update(ut,gt,An),(ds||Zt.receiveShadow!==ut.receiveShadow)&&(Zt.receiveShadow=ut.receiveShadow,Ee.setValue(V,"receiveShadow",ut.receiveShadow)),(ct.isMeshStandardMaterial||ct.isMeshLambertMaterial||ct.isMeshPhongMaterial)&&ct.envMap===null&&J.environment!==null&&(dn.envMapIntensity.value=J.environmentIntensity),dn.dfgLUT!==void 0&&(dn.dfgLUT.value=gM()),ds){if(Ee.setValue(V,"toneMappingExposure",N.toneMappingExposure),Zt.needsLights&&_0(dn,Us),zt&&ct.fog===!0&&k.refreshFogUniforms(dn,zt),k.refreshMaterialUniforms(dn,ct,Z,Ut,M.state.transmissionRenderTarget[I.id]),Zt.needsLights&&Zt.numLightProbeGrids>0){let ze=A,on=0;for(let Pi of M.state.lightProbeGridArray)Pi.texture!==null&&(ze.textures[on]=Pi.texture,ze.min[on]=Pi.boundingBox.min,ze.max[on]=Pi.boundingBox.max,ze.resolution[on]=Pi.resolution,ze.intensity[on]=Pi.intensity,on++);for(let Pi in ze)ze[Pi].length=on;dn.probesSH.value=ze.textures,dn.probesMin.value=ze.min,dn.probesMax.value=ze.max,dn.probesResolution.value=ze.resolution,dn.probesIntensity.value=ze.intensity}Qr.upload(V,Ef(Zt),dn,bt)}if(ct.isShaderMaterial&&ct.uniformsNeedUpdate===!0&&(Qr.upload(V,Ef(Zt),dn,bt),ct.uniformsNeedUpdate=!1),ct.isSpriteMaterial&&Ee.setValue(V,"center",ut.center),Ee.setValue(V,"modelViewMatrix",ut.modelViewMatrix),Ee.setValue(V,"normalMatrix",ut.normalMatrix),Ee.setValue(V,"modelMatrix",ut.matrixWorld),ct.uniformsGroups!==void 0){let ze=ct.uniformsGroups;for(let on=0,Pi=ze.length;on<Pi;on++){let Af=ze[on];Nt.update(Af,An),Nt.bind(Af,An)}}return An}function _0(I,J){I.ambientLightColor.needsUpdate=J,I.sunLights.needsUpdate=J,I.sunLightShadows.needsUpdate=J,I.directionalLights.needsUpdate=J,I.directionalLightShadows.needsUpdate=J,I.pointLights.needsUpdate=J,I.pointLightShadows.needsUpdate=J,I.spotLights.needsUpdate=J,I.spotLightShadows.needsUpdate=J,I.rectAreaLights.needsUpdate=J,I.hemisphereLights.needsUpdate=J}function M0(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return $},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(I,J,gt){let ct=mt.get(I);ct.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,ct.__autoAllocateDepthBuffer===!1&&(ct.__useRenderToTexture=!1),mt.get(I.texture).__webglTexture=J,mt.get(I.depthTexture).__webglTexture=ct.__autoAllocateDepthBuffer?void 0:gt,ct.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,J){let gt=mt.get(I);gt.__webglFramebuffer=J,gt.__useDefaultFramebuffer=J===void 0},this.setRenderTarget=function(I,J=0,gt=0){Q=I,Y=J,$=gt;let ct=null,ut=!1,zt=!1;if(I){let Ht=mt.get(I);if(Ht.__useDefaultFramebuffer!==void 0){rt.bindFramebuffer(V.FRAMEBUFFER,Ht.__webglFramebuffer),St.copy(I.viewport),wt.copy(I.scissor),At=I.scissorTest,rt.viewport(St),rt.scissor(wt),rt.setScissorTest(At),K=-1;return}else if(Ht.__webglFramebuffer===void 0)bt.setupRenderTarget(I);else if(Ht.__hasExternalTextures)bt.rebindTextures(I,mt.get(I.texture).__webglTexture,mt.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let oe=I.depthTexture;if(Ht.__boundDepthTexture!==oe){if(oe!==null&&mt.has(oe)&&(I.width!==oe.image.width||I.height!==oe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");bt.setupDepthRenderbuffer(I)}}let Wt=I.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(zt=!0);let ee=mt.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(ee[J])?ct=ee[J][gt]:ct=ee[J],ut=!0):I.samples>0&&bt.useMultisampledRTT(I)===!1?ct=mt.get(I).__webglMultisampledFramebuffer:Array.isArray(ee)?ct=ee[gt]:ct=ee,St.copy(I.viewport),wt.copy(I.scissor),At=I.scissorTest}else St.copy(it).multiplyScalar(Z).round(),wt.copy(vt).multiplyScalar(Z).round(),At=_t;if(gt!==0&&(ct=U),rt.bindFramebuffer(V.FRAMEBUFFER,ct)&&rt.drawBuffers(I,ct),rt.viewport(St),rt.scissor(wt),rt.setScissorTest(At),ut){let Ht=mt.get(I.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ht.__webglTexture,gt)}else if(zt){let Ht=J;for(let Wt=0;Wt<I.textures.length;Wt++){let ee=mt.get(I.textures[Wt]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+Wt,ee.__webglTexture,gt,Ht)}}else if(I!==null&&gt!==0){let Ht=mt.get(I.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Ht.__webglTexture,gt)}K=-1};function wf(I){let J=mt.get(I);return(J.__readFormat!==I.format||J.__readType!==I.type)&&(J.__readFormat=I.format,J.__readType=I.type,J.__formatReadable=tt.textureFormatReadable(I.format),J.__typeReadable=tt.textureTypeReadable(I.type)),J}this.readRenderTargetPixels=function(I,J,gt,ct,ut,zt,Yt,Ht=0){if(!(I&&I.isWebGLRenderTarget)){se("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Wt=mt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Yt!==void 0&&(Wt=Wt[Yt]),Array.isArray(Wt)&&(Wt=Wt[0]),Wt){let ee=rt.getBoundFramebuffer(V.READ_FRAMEBUFFER);rt.bindFramebuffer(V.READ_FRAMEBUFFER,Wt);try{let oe=I.textures[Ht],ve=oe.format,Jt=oe.type;I.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Ht);let ge=wf(oe);if(ge.__formatReadable===!1){se("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ge.__typeReadable===!1){se("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=I.width-ct&&gt>=0&&gt<=I.height-ut&&V.readPixels(J,gt,ct,ut,yt.convert(ve),yt.convert(Jt),zt)}finally{rt.bindFramebuffer(V.READ_FRAMEBUFFER,ee)}}},this.readRenderTargetPixelsAsync=async function(I,J,gt,ct,ut,zt,Yt,Ht=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Wt=mt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Yt!==void 0&&(Wt=Wt[Yt]),Array.isArray(Wt)&&(Wt=Wt[0]),Wt)if(J>=0&&J<=I.width-ct&&gt>=0&&gt<=I.height-ut){let ee=rt.getBoundFramebuffer(V.READ_FRAMEBUFFER);rt.bindFramebuffer(V.READ_FRAMEBUFFER,Wt);let oe=I.textures[Ht],ve=oe.format,Jt=oe.type;I.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Ht);let ge=wf(oe);if(ge.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ge.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let qe=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,qe),V.bufferData(V.PIXEL_PACK_BUFFER,zt.byteLength,V.STREAM_READ),V.readPixels(J,gt,ct,ut,yt.convert(ve),yt.convert(Jt),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),rt.bindFramebuffer(V.READ_FRAMEBUFFER,ee);let ke=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await Ip(V,ke,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,qe),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,zt),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(qe),V.deleteSync(ke),zt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,J=null,gt=0){let ct=Math.pow(2,-gt),ut=Math.floor(I.image.width*ct),zt=Math.floor(I.image.height*ct),Yt=J!==null?J.x:0,Ht=J!==null?J.y:0;bt.setTexture2D(I,0),rt.activeTexture(V.TEXTURE0),V.copyTexSubImage2D(V.TEXTURE_2D,gt,0,0,Yt,Ht,ut,zt),rt.unbindTexture()},this.copyTextureToTexture=function(I,J,gt=null,ct=null,ut=0,zt=0){let Yt,Ht,Wt,ee,oe,ve,Jt,ge,qe,ke=I.isCompressedTexture?I.mipmaps[zt]:I.image;if(gt!==null)Yt=gt.max.x-gt.min.x,Ht=gt.max.y-gt.min.y,Wt=gt.isBox3?gt.max.z-gt.min.z:1,ee=gt.min.x,oe=gt.min.y,ve=gt.isBox3?gt.min.z:0;else{let Ee=Math.pow(2,-ut);Yt=Math.floor(I.width*Ee),Ht=Math.floor(I.height*Ee),I.isDataArrayTexture?Wt=ke.depth:I.isData3DTexture?Wt=Math.floor(ke.depth*Ee):Wt=1,ee=0,oe=0,ve=0}ct!==null?(Jt=ct.x,ge=ct.y,qe=ct.z):(Jt=0,ge=0,qe=0);let Ue=yt.convert(J.format),wn=yt.convert(J.type),Zt;J.isData3DTexture?(bt.setTexture3D(J,0),Zt=V.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?(bt.setTexture2DArray(J,0),Zt=V.TEXTURE_2D_ARRAY):(bt.setTexture2D(J,0),Zt=V.TEXTURE_2D),rt.activeTexture(V.TEXTURE0),rt.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,J.flipY),rt.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),rt.pixelStorei(V.UNPACK_ALIGNMENT,J.unpackAlignment);let Nn=rt.getParameter(V.UNPACK_ROW_LENGTH),Ae=rt.getParameter(V.UNPACK_IMAGE_HEIGHT),Ns=rt.getParameter(V.UNPACK_SKIP_PIXELS),An=rt.getParameter(V.UNPACK_SKIP_ROWS),Ma=rt.getParameter(V.UNPACK_SKIP_IMAGES);rt.pixelStorei(V.UNPACK_ROW_LENGTH,ke.width),rt.pixelStorei(V.UNPACK_IMAGE_HEIGHT,ke.height),rt.pixelStorei(V.UNPACK_SKIP_PIXELS,ee),rt.pixelStorei(V.UNPACK_SKIP_ROWS,oe),rt.pixelStorei(V.UNPACK_SKIP_IMAGES,ve);let ds=I.isDataArrayTexture||I.isData3DTexture,Us=J.isDataArrayTexture||J.isData3DTexture;if(I.isDepthTexture){let Ee=mt.get(I),dn=mt.get(J),xi=mt.get(Ee.__renderTarget),ze=mt.get(dn.__renderTarget);rt.bindFramebuffer(V.READ_FRAMEBUFFER,xi.__webglFramebuffer),rt.bindFramebuffer(V.DRAW_FRAMEBUFFER,ze.__webglFramebuffer);for(let on=0;on<Wt;on++)ds&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,mt.get(I).__webglTexture,ut,ve+on),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,mt.get(J).__webglTexture,zt,qe+on)),V.blitFramebuffer(ee,oe,ee+Yt,oe+Ht,Jt,ge,Jt+Yt,ge+Ht,V.DEPTH_BUFFER_BIT,V.NEAREST);rt.bindFramebuffer(V.READ_FRAMEBUFFER,null),rt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(ut!==0||I.isRenderTargetTexture||mt.has(I)){let Ee=mt.get(I),dn=mt.get(J);rt.bindFramebuffer(V.READ_FRAMEBUFFER,z),rt.bindFramebuffer(V.DRAW_FRAMEBUFFER,X);for(let xi=0;xi<Wt;xi++)ds?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ee.__webglTexture,ut,ve+xi):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Ee.__webglTexture,ut),Us?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,dn.__webglTexture,zt,qe+xi):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,dn.__webglTexture,zt),ut!==0?V.blitFramebuffer(ee,oe,ee+Yt,oe+Ht,Jt,ge,Jt+Yt,ge+Ht,V.COLOR_BUFFER_BIT,V.NEAREST):Us?V.copyTexSubImage3D(Zt,zt,Jt,ge,qe+xi,ee,oe,Yt,Ht):V.copyTexSubImage2D(Zt,zt,Jt,ge,ee,oe,Yt,Ht);rt.bindFramebuffer(V.READ_FRAMEBUFFER,null),rt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else Us?I.isDataTexture||I.isData3DTexture?V.texSubImage3D(Zt,zt,Jt,ge,qe,Yt,Ht,Wt,Ue,wn,ke.data):J.isCompressedArrayTexture?V.compressedTexSubImage3D(Zt,zt,Jt,ge,qe,ke.width,ke.height,Wt,Ue,ke.data):V.texSubImage3D(Zt,zt,Jt,ge,qe,Yt,Ht,Wt,Ue,wn,ke):I.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,zt,Jt,ge,Yt,Ht,Ue,wn,ke.data):I.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,zt,Jt,ge,ke.width,ke.height,Ue,ke.data):V.texSubImage2D(V.TEXTURE_2D,zt,Jt,ge,Yt,Ht,Ue,wn,ke);rt.pixelStorei(V.UNPACK_ROW_LENGTH,Nn),rt.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Ae),rt.pixelStorei(V.UNPACK_SKIP_PIXELS,Ns),rt.pixelStorei(V.UNPACK_SKIP_ROWS,An),rt.pixelStorei(V.UNPACK_SKIP_IMAGES,Ma),zt===0&&J.generateMipmaps===!0&&J.mipmapsAutoUpdate===!0&&V.generateMipmap(Zt),rt.unbindTexture()},this.initRenderTarget=function(I){mt.get(I).__webglFramebuffer===void 0&&bt.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?bt.setTextureCube(I,0):I.isData3DTexture?bt.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?bt.setTexture2DArray(I,0):bt.setTexture2D(I,0),rt.unbindTexture()},this.resetState=function(){Y=0,$=0,Q=null,rt.reset(),Ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=_e._getDrawingBufferColorSpace(t),e.unpackColorSpace=_e._getUnpackColorSpace()}};function ws(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new Me;l.morphTargetsRelative=a;let c=0;for(let h=0;h<n.length;++h){let u=n[h],f=0,d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in u.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(u.attributes[m]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in u.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[m].length!==n[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(u.morphAttributes[m]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let m;if(e)m=u.index.count;else if(u.attributes.position!==void 0)m=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,h),c+=m}}if(e){let h=0,u=[];for(let f=0;f<n.length;++f){let d=n[f].index;for(let m=0;m<d.count;++m)u.push(d.getX(m)+h);h+=n[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=_m(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let S=0;S<o[h].length;++S)d.push(o[h][S][f]);let m=_m(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}}return l}function _m(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?Fn:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new $e(o,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let f=0,d=h.count;f<d;f++)for(let m=0;m<e;m++){let S=h.getComponent(f,m);a.setComponent(f+u,m,S)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var xM=new Float64Array(1),o2=new Int32Array(xM.buffer);var fa=new B;function di(n,t,e,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;fa.copy(t),fa[i]=0,fa.normalize();let c=.5*o/(o+a),h=1-fa.angleTo(n)/l;return Math.sign(fa[e])===1?h*c:a/(o+a)+c+c*(1-h)}var Bc=class n extends en{constructor(t=1,e=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new B,c=new B,h=new B(t,e,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,m=u.length/6,S=new B,v=.5/o;for(let x=0,_=0;x<u.length;x+=3,_+=2)switch(l.fromArray(u,x),c.copy(l),c.x-=Math.sign(c.x)*v,c.y-=Math.sign(c.y)*v,c.z-=Math.sign(c.z)*v,c.normalize(),u[x+0]=h.x*Math.sign(l.x)+c.x*r,u[x+1]=h.y*Math.sign(l.y)+c.y*r,u[x+2]=h.z*Math.sign(l.z)+c.z*r,f[x+0]=c.x,f[x+1]=c.y,f[x+2]=c.z,Math.floor(x/m)){case 0:S.set(1,0,0),d[_+0]=di(S,c,"z","y",r,i),d[_+1]=1-di(S,c,"y","z",r,e);break;case 1:S.set(-1,0,0),d[_+0]=1-di(S,c,"z","y",r,i),d[_+1]=1-di(S,c,"y","z",r,e);break;case 2:S.set(0,1,0),d[_+0]=1-di(S,c,"x","z",r,t),d[_+1]=di(S,c,"z","x",r,i);break;case 3:S.set(0,-1,0),d[_+0]=1-di(S,c,"x","z",r,t),d[_+1]=1-di(S,c,"z","x",r,i);break;case 4:S.set(0,0,1),d[_+0]=1-di(S,c,"x","y",r,t),d[_+1]=1-di(S,c,"y","x",r,e);break;case 5:S.set(0,0,-1),d[_+0]=di(S,c,"x","y",r,t),d[_+1]=1-di(S,c,"y","x",r,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};var vM=3811878;function ii(n){let t=n>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}var Wu=new Map;function io(n=.02,t=vM){let e=`${n}:${t}`;if(Wu.has(e))return Wu.get(e);let i=new nn({uniforms:{thickness:{value:n},color:{value:new Ot(t)}},vertexShader:`
      #include <common>
      #include <skinning_pars_vertex>
      uniform float thickness;
      void main() {
        #include <skinbase_vertex>
        #include <begin_vertex>
        #include <beginnormal_vertex>
        #include <skinnormal_vertex>
        #include <skinning_vertex>
        vec3 n = normalize(objectNormal);
        vec4 world = modelMatrix * vec4(transformed, 1.0);
        vec3 wn = normalize(mat3(modelMatrix) * n);
        world.xyz += wn * thickness;
        gl_Position = projectionMatrix * viewMatrix * world;
      }`,fragmentShader:`
      uniform vec3 color;
      void main() { gl_FragColor = vec4(color, 1.0); }`,side:Ge});return Wu.set(e,i),i}var er=null;function Mm(){if(er)return er;let n=256,t=document.createElement("canvas");t.width=t.height=n;let e=t.getContext("2d");e.fillStyle="#808080",e.fillRect(0,0,n,n);let i=ii(7);for(let s=0;s<2600;s+=1){let r=i()*n,o=i()*n,a=i()*Math.PI,l=3+i()*7,c=Math.floor(90+i()*90);e.strokeStyle=`rgba(${c},${c},${c},0.55)`,e.lineWidth=.6+i()*.9,e.beginPath();for(let h of[-n,0,n])for(let u of[-n,0,n])e.moveTo(r+h,o+u),e.lineTo(r+h+Math.cos(a)*l,o+u+Math.sin(a)*l);e.stroke()}return er=new es(t),er.wrapS=er.wrapT=Cr,er.repeat.set(3,3),er}var p2=new me,m2=new ln,g2=new zn,yM=new B,x2=new B(1,1,1),ht=(n=0,t=0,e=0,i=0,s=0,r=0,o=1)=>new me().compose(new B(n,t,e),new ln().setFromEuler(new zn(i,s,r)),typeof o=="number"?new B(o,o,o):new B(...o)),jt=(n,t,e,i=.05,s=2)=>new Bc(n,t,e,s,Math.min(i,n/2-.001,t/2-.001,e/2-.001)),Te=(n,t=2)=>new Xs(n,t),Ve=(n,t,e,i=20,s=!1)=>new gn(n,t,e,i,1,s),so=(n,t,e=28,i=8,s=Math.PI*2)=>new ei(n,t,i,e,s);function Wi(n,t=28){let e=n[0][1]>n[n.length-1][1]?[...n].reverse():n;return new qo(e.map(([i,s])=>new Dt(i,s)),t)}var qu=(n,t,e=24,i=8)=>new Yo(new Gr(n.map(s=>new B(...s))),e,t,i,!1);function si(n,t,e=.02,i=2){return new ys(n,{depth:t,bevelEnabled:e>0,bevelThickness:e,bevelSize:e,bevelSegments:i,curveSegments:10})}function pi(n,t,e,i,s,r=xn){let o=new r;return o.moveTo(n+s,t),o.lineTo(e-s,t),o.absarc(e-s,t+s,s,-Math.PI/2,0,!1),o.lineTo(e,i-s),o.absarc(e-s,i-s,s,0,Math.PI/2,!1),o.lineTo(n+s,i),o.absarc(n+s,i-s,s,Math.PI/2,Math.PI,!1),o.lineTo(n,t+s),o.absarc(n+s,t+s,s,Math.PI,Math.PI*1.5,!1),o}var da=new Ot,nr=class{constructor(){this.sets=new Map}add(t,e,i,s=null,r=!0){let o=e.index?e.toNonIndexed():e.clone();for(let f of Object.keys(o.attributes))f!=="position"&&f!=="normal"&&o.deleteAttribute(f);s&&o.applyMatrix4(s);let a=o.getAttribute("position"),l=o.getAttribute("normal"),c=new Float32Array(a.count*3),h=typeof i=="function"?i:null;h||da.set(i);for(let f=0;f<a.count;f+=1)h&&da.set(h(yM.fromBufferAttribute(a,f),l,f)),c[f*3]=da.r,c[f*3+1]=da.g,c[f*3+2]=da.b;o.setAttribute("color",new $e(c,3)),this.sets.has(t)||this.sets.set(t,{all:[],line:[]});let u=this.sets.get(t);return u.all.push(o),r&&u.line.push(o),this}build(t,{thick:e=.022,cast:i=[],receive:s=[]}={}){let r=new De,o=[];for(let[a,l]of this.sets){let c=ws(l.all),h=new $t(c,t[a]);h.name=a,h.castShadow=i.includes(a),h.receiveShadow=s.includes(a),r.add(h),o.push(...l.line)}if(e&&o.length){let a=o.map(c=>{let h=new Me;return h.setAttribute("position",c.getAttribute("position")),h.setAttribute("normal",c.getAttribute("normal")),h}),l=new $t(ws(a),io(e));l.name="outline",l.renderOrder=-1,r.add(l)}for(let a of this.sets.values())a.all.forEach(l=>l.dispose());return this.sets.clear(),r}},kc=null;function Sm(n){let t=new ts,e=new $t(new Ln(20,24,16),new nn({side:Ge,vertexShader:"varying vec3 p; void main(){ p = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"varying vec3 p; void main(){ vec3 a = mix(vec3(.16,.12,.2), vec3(.1,.12,.32), smoothstep(-.1,.9,p.y)); a += vec3(.9,.5,.25) * exp(-14. * abs(p.y - .02)) * .55; gl_FragColor = vec4(a, 1.0); }"}));t.add(e);let i=(r,o,a,l,c,h,u)=>{let f=new $t(new Se(l,c),new de({color:new Ot(h).multiplyScalar(u),side:sn}));f.position.set(r,o,a),f.lookAt(0,0,0),t.add(f)};i(0,9,4,7,4,16774368,7),i(-8,3,6,1.6,6,16773336,7),i(8,4,5,1.2,5,16769728,6);for(let r=0;r<12;r+=1){let o=r/12*Math.PI*2;i(Math.sin(o)*10,1.6+r%3,Math.cos(o)*10,1,1.2,[16747082,16760928,16738906][r%3],6)}let s=new to(n);kc=s.fromScene(t,.03).texture,s.dispose(),t.traverse(r=>{r.geometry&&r.geometry.dispose(),r.material&&r.material.dispose()});for(let r of Xu)r.envMap=kc;Xu.length=0}var Xu=[];function Sn(n){let t=new Je({roughness:.35,metalness:0,envMap:kc,envMapIntensity:.9,...n});return kc||Xu.push(t),t}function ir(n){let t=new Me,e=new Kt(n.flatMap(r=>new Ot(r.c).multiplyScalar(r.k??.4).toArray()),3);t.setAttribute("position",new Kt(n.flatMap(r=>r.p),3)),t.setAttribute("color",e),t.setAttribute("info",new Kt(n.flatMap((r,o)=>[r.s??1.6,o*2.399%6.28]),2));let i=new nn({uniforms:{t:{value:0},H:{value:800}},vertexShader:`attribute vec3 color; attribute vec2 info; uniform float t, H; varying vec3 c;
      void main(){ c = color * (.9 + .1 * sin(t * 3.1 + info.y * 7.) * sin(t * 1.7 + info.y)); vec4 v = modelViewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * v; gl_PointSize = info.x * H * projectionMatrix[1][1] * .5 / -v.z; }`,fragmentShader:"varying vec3 c; void main(){ float d = length(gl_PointCoord - .5) * 2.; float a = max(0., 1. - d); gl_FragColor = vec4(c * (a * a * a + .5 * pow(a, 12.)), 1.); }",blending:Ei,transparent:!0,depthWrite:!1}),s=new Gs(t,i);return s.frustumCulled=!1,s.renderOrder=5,s.userData.color=e,s}var As=n=>`900 ${n}px "Zen Maru", "Hiragino Maru Gothic ProN", sans-serif`,pa="#3a2a26";function un(n,t,e){let i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"),n,t);let s=new es(i);return s.colorSpace=Ye,s.anisotropy=4,s}function sr(n,t=new Set){n.traverse(e=>{e.geometry&&!t.has(e.geometry)&&e.geometry.dispose(),e.isInstancedMesh&&e.dispose();for(let i of[].concat(e.material||[]))if(!(t.has(i)||i.isShaderMaterial&&i.userData.keep)){for(let s of["map","emissiveMap","alphaMap","bumpMap"])i[s]&&!t.has(i[s])&&i[s].dispose();_M(i)||i.dispose()}})}var _M=n=>n.isShaderMaterial&&n.uniforms&&n.uniforms.thickness;var rn=Math.PI*2;function re(n,t,e,{blur:i=14,dy:s=5,a:r=.28}={}){n.save(),n.shadowColor=`rgba(40,20,50,${r})`,n.shadowBlur=i,n.shadowOffsetY=s,n.fillStyle=t,n.beginPath(),e(n),n.fill(),n.restore()}var Vn=(n,t,e,i)=>{n.moveTo(t+i,e),n.arc(t,e,i,0,rn)};function Rs(n,t,e,i){let s=n.createLinearGradient(0,0,0,e);i.forEach(([r,o])=>s.addColorStop(r,o)),n.fillStyle=s,n.fillRect(0,0,t,e)}var On=(n,t,e,i,s,r,o)=>{n.moveTo(-20,e+20);for(let a=-20;a<=t+20;a+=16)n.lineTo(a,i-Math.sin(a/t*r+o)*s-Math.sin(a/t*r*2.3+o*2)*s*.3);n.lineTo(t+20,e+20)},os=(n,t,e,i)=>{Vn(n,t,e,34*i),Vn(n,t+40*i,e-16*i,42*i),Vn(n,t+88*i,e-2*i,34*i),n.rect(t-2*i,e,92*i,34*i),Vn(n,t+4*i,e+8*i,26*i),Vn(n,t+88*i,e+8*i,26*i)};function as(n,t,e,i,s=0){for(let r=0;r<=10;r+=1){let o=r/10*rn-Math.PI/2+s,a=r%2?i*.5:i;r?n.lineTo(t+Math.cos(o)*a,e+Math.sin(o)*a):n.moveTo(t+Math.cos(o)*a,e+Math.sin(o)*a)}}var Em=(n,t,e,i,s,r="#ffd24a")=>{n.fillStyle=s;for(let o=0;o<5;o+=1)n.beginPath(),n.arc(t+Math.cos(o/5*rn)*i*.62,e+Math.sin(o/5*rn)*i*.62,i*.52,0,rn),n.fill();n.fillStyle=r,n.beginPath(),n.arc(t,e,i*.42,0,rn),n.fill()},ma=(n,t,e,i,s,r="#a9744a")=>{re(n,r,o=>o.rect(t-9*i,e-70*i,18*i,80*i),{blur:4,dy:2}),re(n,s,o=>{Vn(o,t,e-110*i,54*i),Vn(o,t-40*i,e-82*i,40*i),Vn(o,t+40*i,e-82*i,40*i)})};function bm(n,t,e,i=26,s=13){n.strokeStyle="rgba(255,255,255,.8)",n.lineWidth=4,n.beginPath(),n.moveTo(0,i-12),n.quadraticCurveTo(t/2,i+40,t,i-12),n.stroke();for(let r=0;r<s;r+=1){let o=(r+.5)/s,a=o*t,l=i-12+4*o*(1-o)*26;re(n,e[r%e.length],c=>{c.moveTo(a-27,l),c.lineTo(a+27,l),c.lineTo(a,l+52)},{blur:5,dy:3})}}var MM={animal(n,t,e){Rs(n,t,e,[[0,"#bfe8ff"],[.55,"#fff3cf"],[1,"#ffe7b0"]]),re(n,"#ffd76a",s=>Vn(s,800,190,74),{blur:60,dy:0,a:.05}),re(n,"#ffffff",s=>os(s,150,190,1.25)),re(n,"#ffffff",s=>os(s,560,130,.9)),re(n,"#bfe3a2",s=>On(s,t,e,480,60,6,.6)),ma(n,190,520,1.15,"#8fcb7a"),ma(n,860,500,1.3,"#86c272"),re(n,"#97d182",s=>On(s,t,e,590,46,7.4,2.4)),ma(n,60,660,1.7,"#6fb562"),ma(n,975,650,1.6,"#72b866"),ma(n,640,610,.9,"#7cc06c"),re(n,"#79be6a",s=>On(s,t,e,710,30,9,1));let i=ii(5);for(let s=0;s<26;s+=1)Em(n,i()*t,740+i()*90,11+i()*7,["#ffffff","#ff9fb4","#ffd24a","#c9a6f5"][s%4],s%4===2?"#f08a2a":"#ffd24a");bm(n,t,["#ff7a6b","#ffd24a","#5cc3b8","#7ad0f0"])},tako(n,t,e){Rs(n,t,e,[[0,"#1b1f52"],[.6,"#4a3a86"],[1,"#a85a86"]]);let i=ii(11);for(let s=0;s<90;s+=1)n.fillStyle=`rgba(255,255,230,${.3+i()*.6})`,n.fillRect(i()*t,i()*e*.7,3,3);for(let[s,r,o,a,l]of[[240,250,150,"#ffd24a","#fff3b0"],[760,210,175,"#ff7a9c","#ffd0dc"],[520,420,110,"#7ad9ff","#e0f7ff"]])for(let c=0;c<22;c+=1){let h=c/22*rn;n.strokeStyle=c%2?a:l,n.lineCap="round",n.lineWidth=7,n.beginPath(),n.moveTo(s+Math.cos(h)*o*.32,r+Math.sin(h)*o*.32),n.lineTo(s+Math.cos(h)*o*(c%2?.98:.74),r+Math.sin(h)*o*(c%2?.98:.74)),n.stroke(),n.fillStyle=l,n.beginPath(),n.arc(s+Math.cos(h)*o*1.08,r+Math.sin(h)*o*1.08,6,0,rn),n.fill()}re(n,"#2c2458",s=>On(s,t,e,640,40,5,1.2));for(let s=0;s<6;s+=1){let r=20+s*172;re(n,"#5a3b6a",o=>o.rect(r+10,700,134,200));for(let o=0;o<5;o+=1)re(n,o%2?"#fff3dc":["#ff6b5e","#4aa8d8","#5cc37a"][s%3],a=>{a.rect(r+o*31,660,31,46),a.arc(r+o*31+15.5,706,15.5,0,Math.PI)},{blur:3,dy:2});n.fillStyle="rgba(255,214,120,.85)",n.fillRect(r+26,740,102,60)}for(let s=0;s<11;s+=1){let r=(s+.5)/11,o=r*t,a=40+4*r*(1-r)*44;re(n,s%2?"#ff6b5e":"#fff1d0",l=>l.ellipse(o,a,27,33,0,0,rn),{blur:26,a:.5,dy:0}),n.fillStyle="#3a2a26",n.fillRect(o-13,a-36,26,7),n.fillRect(o-13,a+29,26,7)}},sea(n,t,e){Rs(n,t,e,[[0,"#c9f1ff"],[.35,"#7fcdf2"],[1,"#2f7fc4"]]),n.fillStyle="rgba(255,255,255,.13)";for(let[o,a,l]of[[120,90,260],[380,60,150],[640,110,300],[900,50,130]])n.beginPath(),n.moveTo(o,-10),n.lineTo(o+a,-10),n.lineTo(o+l-60,e),n.lineTo(o-l,e),n.fill();re(n,"#5aa3d6",o=>On(o,t,e,560,70,5,.4)),re(n,"#4a92c9",o=>On(o,t,e,660,50,7,2.2));let i=(o,a,l,c)=>{n.save(),n.shadowColor="rgba(20,40,80,.3)",n.shadowBlur=8,n.strokeStyle=c,n.lineCap="round",n.lineWidth=24,n.beginPath();for(let h=0;h<=20;h+=1)n[h?"lineTo":"moveTo"](o+Math.sin(h*.62+o)*18,a-h/20*l);n.stroke(),n.restore()};[[60,830,400,"#3fae8a"],[110,840,290,"#5cc79c"],[950,830,430,"#3fae8a"],[900,845,300,"#5cc79c"],[560,840,200,"#4bb890"]].forEach(o=>i(...o));let s=(o,a,l,c)=>{n.save(),n.shadowColor="rgba(20,40,80,.3)",n.shadowBlur=8,n.strokeStyle=c,n.lineCap="round";let h=(u,f,d,m,S)=>{let v=u+Math.cos(d)*m,x=f+Math.sin(d)*m;if(n.lineWidth=7*l*S,n.beginPath(),n.moveTo(u,f),n.lineTo(v,x),n.stroke(),S>1)for(let _ of[-.5,.42])h(v,x,d+_,m*.76,S-1)};h(o,a,-Math.PI/2,62*l,4),n.restore()};s(230,850,1.1,"#ff7f8e"),s(770,850,1.25,"#ffa25e"),s(430,860,.8,"#f78fd0"),re(n,"#f6e2b0",o=>On(o,t,e,800,16,9,1));let r=ii(3);for(let o=0;o<40;o+=1){let a=r()*t,l=60+r()*640,c=5+r()*17;n.strokeStyle="rgba(255,255,255,.75)",n.lineWidth=3,n.beginPath(),n.arc(a,l,c,0,rn),n.stroke(),n.fillStyle="rgba(255,255,255,.8)",n.beginPath(),n.arc(a-c*.35,l-c*.35,c*.2,0,rn),n.fill()}for(let[o,a,l,c]of[[330,240,1,"#ffd24a"],[420,290,.8,"#ffd24a"],[690,380,1.1,"#ff9f6b"],[240,470,.9,"#c9a6f5"]])re(n,c,h=>{h.ellipse(o,a,40*l,24*l,0,0,rn),h.moveTo(o+32*l,a),h.lineTo(o+66*l,a-24*l),h.lineTo(o+66*l,a+24*l)},{blur:6,dy:3})},sweets(n,t,e){for(let r=0;r<16;r+=1)n.fillStyle=r%2?"#ffe3ee":"#fff6fa",n.fillRect(r*t/16,0,t/16+1,e);re(n,"#ffd3e4",r=>os(r,90,330,1.7)),re(n,"#d6ecff",r=>os(r,700,260,1.8));let i=(r,o,a,l,c)=>{re(n,"#fff8ef",h=>h.rect(r-9,o,18,e-o),{blur:5,dy:2}),re(n,l,h=>Vn(h,r,o,a)),n.strokeStyle=c,n.lineCap="round",n.lineWidth=a*.2,n.beginPath();for(let h=0;h<=60;h+=1){let u=h/60*rn*2.2,f=a*.86*(h/60);n[h?"lineTo":"moveTo"](r+Math.cos(u)*f,o+Math.sin(u)*f)}n.stroke()};i(170,500,96,"#ff8fb5","#fff3f7"),i(850,460,112,"#7ad0f0","#f2fbff"),i(330,640,66,"#ffd24a","#fffbe8"),i(690,650,72,"#a6e36a","#f7ffe8"),re(n,"#ffc2d8",r=>On(r,t,e,760,22,10,.4)),re(n,"#fffdf6",r=>{r.moveTo(0,-20),r.lineTo(t,-20),r.lineTo(t,60);let o=[70,34,96,40,62,110,36,80,44,100,38,66];o.forEach((a,l)=>{let c=t-l*t/12,h=t-(l+1)*t/12;r.lineTo(c,44+a*.6),r.quadraticCurveTo((h+c)/2,70+a*1.35,h,44+o[(l+1)%12]*.6)}),r.lineTo(0,-20)});let s=ii(8);for(let r=0;r<70;r+=1)n.save(),n.translate(s()*t,120+s()*640),n.rotate(s()*3),n.fillStyle=["#ff8fb5","#ffd24a","#7ad0f0","#a6e36a","#c9a6f5"][r%5],n.beginPath(),n.roundRect(-11,-4,22,8,4),n.fill(),n.restore()},fruit(n,t,e){n.fillStyle="#e9c48c",n.fillRect(0,0,t,e);let i=ii(6);for(let r=0;r<9;r+=1){n.fillStyle=r%2?"#e2b97d":"#eccb96",n.fillRect(0,r*e/9,t,e/9),n.strokeStyle="rgba(120,70,30,.22)",n.lineWidth=2;for(let o=0;o<7;o+=1){let a=r*e/9+10+i()*74,l=i()*t;n.beginPath(),n.moveTo(l,a),n.bezierCurveTo(l+60,a-6,l+110,a+7,l+170+i()*90,a),n.stroke()}n.fillStyle="rgba(90,50,20,.35)",n.fillRect(0,r*e/9,t,4)}let s=(r,o)=>{o.forEach(([a,l],c)=>{let h=30+c*196;for(let u=0;u<9;u+=1){let f=h+24+u%5*32+(u>4?16:0),d=r-22-(u>4?30:0);re(n,a,m=>Vn(m,f,d,22),{blur:5,dy:2}),n.fillStyle="rgba(255,255,255,.4)",n.beginPath(),n.arc(f-7,d-8,5,0,rn),n.fill(),l&&(n.fillStyle=l,n.beginPath(),n.ellipse(f+5,d-22,10,5,-.5,0,rn),n.fill())}re(n,"#c98f55",u=>u.roundRect(h,r-16,176,62,6),{blur:8}),n.fillStyle="rgba(90,50,20,.3)",n.fillRect(h,r+12,176,4)}),re(n,"#a56a3a",a=>a.rect(-10,r+44,t+20,18))};s(330,[["#e8392f","#5fb85a"],["#ff9a2e","#4f9a48"],["#7d4bc2",null],["#ffe04a",null],["#ffb3c4","#5fb85a"]]),s(560,[["#5b3a8e","#4f9a48"],["#f0432f","#3f9a4a"],["#f79a3a",null],["#b9d98a",null],["#8a4a24",null]]),re(n,"#c98f55",r=>r.rect(-10,700,t+20,200));for(let r=0;r<16;r+=1)re(n,r%2?"#fffdf4":"#5aa845",o=>{o.rect(r*t/16,-10,t/16+1,120),o.arc((r+.5)*t/16,110,t/32,0,Math.PI)},{blur:6})},tohoku(n,t,e){Rs(n,t,e,[[0,"#f7c56a"],[.5,"#fbe3b4"],[1,"#fdf0d8"]]),re(n,"#e2493c",r=>Vn(r,700,250,120),{blur:40,dy:0,a:.12});let i=(r,o,a,l,c)=>re(n,c,h=>{h.roundRect(r,o,a,26*l,13*l),h.roundRect(r+60*l,o+26*l,a*.8,26*l,13*l),h.roundRect(r-40*l,o+52*l,a*.7,26*l,13*l)},{blur:8,dy:3,a:.16});i(90,180,260,1,"#fff8e8"),i(740,330,240,.9,"#fff8e8"),i(420,90,180,.8,"#fff1d2");let s=(r,o)=>re(n,o,a=>{a.moveTo(-20,e+20),r.forEach(([l,c])=>a.lineTo(l,c)),a.lineTo(t+20,e+20)});s([[-20,520],[90,430],[200,520],[400,300],[470,340],[620,520],[760,440],[900,540],[t+20,470]],"#7f9fc4"),s([[-20,600],[150,520],[300,620],[480,540],[680,640],[850,550],[t+20,620]],"#6f9a86"),re(n,"#d98f3e",r=>On(r,t,e,660,30,7,.4)),re(n,"#e8b04a",r=>On(r,t,e,720,20,6,1.6)),n.strokeStyle="rgba(150,90,20,.35)",n.lineWidth=4;for(let r=0;r<6;r+=1){n.beginPath();for(let o=0;o<=t;o+=20)n[o?"lineTo":"moveTo"](o,740+r*20-Math.sin(o/t*6+1.6)*(20-r*2));n.stroke()}for(let[r,o,a]of[[120,700,1.1],[220,730,.8],[900,700,1.2],[800,735,.8]]){re(n,"#7a4e32",l=>l.rect(r-6*a,o-30*a,12*a,60*a),{blur:3});for(let l=0;l<3;l+=1)re(n,["#3f7a4a","#4f8f56","#64a466"][l],c=>{c.moveTo(r-(60-l*14)*a,o-(20+l*42)*a),c.quadraticCurveTo(r,o-(46+l*42)*a,r+(60-l*14)*a,o-(20+l*42)*a),c.lineTo(r,o-(90+l*42)*a)},{blur:5,dy:3})}},town(n,t,e){Rs(n,t,e,[[0,"#9fdcf2"],[.7,"#e8f8f0"],[1,"#fff6dc"]]),re(n,"#ffffff",s=>os(s,110,170,1.3)),re(n,"#ffffff",s=>os(s,700,130,1.5)),re(n,"#ffffff",s=>os(s,440,260,.8)),re(n,"#a9d99a",s=>On(s,t,e,520,60,5,1)),re(n,"#8fcb86",s=>On(s,t,e,600,40,8,3));let i=(s,r,o,a,l,c)=>{re(n,l,h=>h.rect(s,r-a,o,a)),re(n,c,h=>{h.moveTo(s-16,r-a),h.lineTo(s+o/2,r-a-o*.42),h.lineTo(s+o+16,r-a)},{blur:6,dy:3}),n.fillStyle="#ffe08a";for(let h of[.2,.6])n.fillRect(s+o*h,r-a*.78,o*.22,a*.24);n.fillStyle="#a56a3a",n.fillRect(s+o*.4,r-a*.4,o*.2,a*.4)};[[20,720,130,130,"#fff3dc","#e2574c"],[170,720,110,170,"#ffe0c4","#3f7fd0"],[300,720,150,120,"#f4fbff","#4f9a48"],[470,720,110,190,"#ffe9ef","#f0a92e"],[600,720,140,130,"#fff8e2","#8f5cd6"],[760,720,110,160,"#e6f7ea","#e2574c"],[890,720,140,130,"#fff3dc","#3f9c8f"]].forEach(s=>i(...s)),re(n,"#8f97a3",s=>s.rect(-10,730,t+20,200)),n.fillStyle="#fff8e2";for(let s=0;s<9;s+=1)n.fillRect(30+s*118,780,64,10)},capsule(n,t,e){Rs(n,t,e,[[0,"#6a55c9"],[1,"#b79cf5"]]);let i=["#ff6b5e","#5aa9ff","#6fce6a","#ffcf3f","#ff9fd0","#8ee0e6"],s=0;for(let o=0;o<6;o+=1)for(let a=0;a<7;a+=1){let l=a*160+(o%2?80:0)+20,c=o*146+60,h=(a*7+o*5)%9-4;n.save(),n.translate(l,c),n.rotate(h*.16),re(n,"#ffffff",u=>Vn(u,0,0,55)),n.fillStyle=i[s%6],n.beginPath(),n.arc(0,0,55,0,Math.PI),n.fill(),n.fillStyle="rgba(60,40,120,.35)",n.fillRect(-55,-4,110,8),n.fillStyle="rgba(255,255,255,.75)",n.beginPath(),n.ellipse(-20,26,13,7,.6,0,rn),n.fill(),n.restore(),s+=1}let r=ii(2);for(let o=0;o<30;o+=1)n.fillStyle="rgba(255,246,190,.9)",n.beginPath(),as(n,r()*t,r()*e,9+r()*10,r()),n.fill()},jinta(n,t,e){Rs(n,t,e,[[0,"#bdeaf2"],[.7,"#eefbe6"],[1,"#dff3c9"]]),re(n,"#ffffff",s=>os(s,120,170,1.4)),re(n,"#ffffff",s=>os(s,690,210,1.3)),re(n,"#b9e3a2",s=>On(s,t,e,540,60,6,0)),re(n,"#9ad58c",s=>On(s,t,e,640,44,8,2)),re(n,"#7cc47a",s=>On(s,t,e,750,26,7,4));let i=(s,r,o,a)=>{re(n,a,l=>{l.moveTo(s,r-58*o),l.bezierCurveTo(s+14*o,r-28*o,s+40*o,r-8*o,s+40*o,r+18*o),l.arc(s,r+18*o,40*o,0,Math.PI),l.bezierCurveTo(s-40*o,r-8*o,s-14*o,r-28*o,s,r-58*o)}),n.fillStyle="rgba(255,255,255,.75)",n.beginPath(),n.ellipse(s-16*o,r+8*o,6*o,14*o,.4,0,rn),n.fill()};[[230,420,1.2],[470,300,.9],[830,430,1.4],[620,470,.8],[90,330,.8],[940,290,.8]].forEach(([s,r,o],a)=>i(s,r,o,["#8ed3e6","#a9e0ee","#7cc9e0"][a%3]));for(let[s,r,o]of[[340,560,1],[730,610,1.1],[130,640,.9]])re(n,"#fffdf6",a=>Vn(a,s,r,42*o)),n.fillStyle="#f08a7e",n.beginPath(),n.roundRect(s-9*o,r-27*o,18*o,54*o,5),n.roundRect(s-27*o,r-9*o,54*o,18*o,5),n.fill();bm(n,t,["#6fbf73","#f39a3d","#fffdf6"])}};function ro(n,t,e,i){n.save(),n.scale(t/1024,e/845),MM[i](n,1024,845),n.restore();let s=n.createRadialGradient(t/2,e*.55,e*.35,t/2,e*.55,e*.95);s.addColorStop(0,"rgba(40,20,60,0)"),s.addColorStop(1,"rgba(40,20,60,.3)"),n.fillStyle=s,n.fillRect(0,0,t,e)}var SM={animal(n,t,e,i){for(let s=0;s<12;s+=1)n.fillStyle=s%2?"#a9dc8c":"#9bd37e",n.fillRect(s*t/12,0,t/12+1,e);n.strokeStyle="#86c46c",n.lineWidth=4,n.lineCap="round";for(let s=0;s<240;s+=1){let r=i()*t,o=i()*e;n.beginPath(),n.moveTo(r,o),n.lineTo(r+(i()-.5)*10,o-14),n.stroke()}for(let s=0;s<60;s+=1)Em(n,i()*t,i()*e,9+i()*7,["#ffffff","#ffc3d2","#ffe066"][s%3],s%3===2?"#f08a2a":"#ffd24a")},sea(n,t,e,i){Rs(n,t,e,[[0,"#f3dca2"],[1,"#fbecc4"]]),n.strokeStyle="rgba(200,160,90,.35)",n.lineWidth=6;for(let s=0;s<13;s+=1){n.beginPath();for(let r=0;r<=t;r+=16)n[r?"lineTo":"moveTo"](r,30+s*58+Math.sin(r*.014+s*1.7)*12);n.stroke()}for(let s=0;s<26;s+=1){let r=i()*t,o=i()*e;if(s%2){n.fillStyle=["#ffb3a0","#ffd0e0","#ffffff"][s%3],n.beginPath(),n.arc(r,o,17,Math.PI,0),n.lineTo(r+5,o+13),n.lineTo(r-5,o+13),n.fill(),n.strokeStyle="rgba(180,90,80,.45)",n.lineWidth=2;for(let a of[-10,-4,4,10])n.beginPath(),n.moveTo(r,o+11),n.lineTo(r+a,o-11),n.stroke()}else n.fillStyle=s%4?"#ff9f6b":"#ffcf5a",n.beginPath(),as(n,r,o,19,i()*2),n.fill()}},sweets(n,t,e,i){let s=t/12;for(let r=0;r<9;r+=1)for(let o=0;o<12;o+=1)n.fillStyle=(o+r)%2?"#ffd7e6":"#fff9ee",n.fillRect(o*s,r*s,s+1,s+1);for(let r=0;r<120;r+=1)n.save(),n.translate(i()*t,i()*e),n.rotate(i()*3),n.fillStyle=["#ff8fb5","#ffd24a","#7ad0f0","#a6e36a","#c9a6f5"][r%5],n.beginPath(),n.roundRect(-9,-3.5,18,7,3.5),n.fill(),n.restore()},fruit(n,t,e,i){for(let s=0;s<11;s+=1){n.fillStyle=["#e3b87c","#ecc58c","#d9ab6c"][s%3],n.fillRect(0,s*e/11,t,e/11+1),n.strokeStyle="rgba(120,70,30,.25)",n.lineWidth=2;for(let r=0;r<6;r+=1){let o=s*e/11+8+i()*50,a=i()*t;n.beginPath(),n.moveTo(a,o),n.bezierCurveTo(a+70,o-5,a+120,o+6,a+200,o),n.stroke()}n.fillStyle="rgba(90,50,20,.45)",n.fillRect(0,s*e/11,t,4);for(let r of[40+s%2*300,620+s%3*110])n.beginPath(),n.arc(r,s*e/11+18,4,0,rn),n.arc(r,s*e/11+50,4,0,rn),n.fill()}},tohoku(n,t,e,i){n.fillStyle="#c9323a",n.fillRect(0,0,t,e),n.fillStyle="rgba(255,190,150,.08)";for(let s=0;s<1800;s+=1)n.fillRect(i()*t,i()*e,5,2);n.fillStyle="#f2c14a",n.fillRect(0,0,t,16),n.fillRect(0,e-16,t,16)},town(n,t,e){n.fillStyle="#9aa2ad",n.fillRect(0,0,t,e)},capsule(n,t,e){n.fillStyle="#e6defc",n.fillRect(0,0,t,e);let i=["#ff8a7e","#ffcf5f","#8fdc8a","#7fc0ff","#c3a1f5"];for(let s=9;s>=0;s-=1)n.fillStyle=s%2?"#f6f1ff":i[s/2%5],n.beginPath(),n.arc(t/2,e/2,40+s*62,0,rn),n.fill()},jinta(n,t,e,i){n.fillStyle="#a9cfde",n.fillRect(0,0,t,e);let s=t/9;for(let r=0;r<7;r+=1)for(let o=0;o<10;o+=1)n.fillStyle=["#d8eef7","#e7f6fb","#cbe7f3"][(o*2+r)%3],n.beginPath(),n.roundRect(o*s-(r%2?s/2:0)+4,r*s+4,s-8,s-8,18),n.fill();for(let r=0;r<22;r+=1){let o=i()*t,a=i()*e;n.fillStyle="rgba(240,138,126,.5)",n.beginPath(),n.roundRect(o-5,a-15,10,30,3),n.roundRect(o-15,a-5,30,10,3),n.fill()}},tako(n,t,e){n.fillStyle="#4a4f58",n.fillRect(0,0,t,e)}};function zc(n,t,e,i){SM[i](n,t,e,ii(i.length*31+7));let s=n.createRadialGradient(t/2,e/2,e*.3,t/2,e/2,t*.62);s.addColorStop(0,"rgba(40,20,60,0)"),s.addColorStop(1,"rgba(40,20,60,.26)"),n.fillStyle=s,n.fillRect(0,0,t,e)}function Tm(n,t,e,i,s){let r=n.createLinearGradient(0,0,0,e);r.addColorStop(0,"#fffdf0"),r.addColorStop(1,"#ffe6a8"),n.fillStyle=r,n.fillRect(0,0,t,e),n.save(),n.globalAlpha=.5,n.fillStyle="#fff";for(let f=0;f<18;f+=1)n.beginPath(),n.moveTo(t/2,e*1.3),n.arc(t/2,e*1.3,t,Math.PI+f/18*Math.PI,Math.PI+(f+.5)/18*Math.PI),n.fill();n.restore();let o=e*.66;n.font=As(o);let a=n.measureText(i).width;a>t*.8&&(o*=t*.8/a,n.font=As(o)),n.textAlign="center",n.textBaseline="middle",n.lineJoin="round";let l=e*.54;n.lineWidth=o*.3,n.strokeStyle=pa,n.strokeText(i,t/2,l+o*.05),n.lineWidth=o*.14,n.strokeStyle="#fff",n.strokeText(i,t/2,l);let c=n.createLinearGradient(0,l-o/2,0,l+o/2),h={};new Ot(s.base).getHSL(h);let u=f=>`#${new Ot().setHSL(h.h,Math.max(.72,h.s),f).getHexString()}`;c.addColorStop(0,u(.36)),c.addColorStop(1,u(.2)),n.fillStyle=c,n.fillText(i,t/2,l);for(let f of[t*.055,t*.945])n.fillStyle=pa,n.beginPath(),as(n,f,e*.5,e*.27),n.fill(),n.fillStyle="#ffcf3f",n.beginPath(),as(n,f,e*.5,e*.2),n.fill()}function Yu(n,t,e,i,s="#ffd24a",r=pa){n.clearRect(0,0,t,e),n.fillStyle=pa,n.beginPath(),n.roundRect(0,0,t,e,e*.3),n.fill(),n.fillStyle=s,n.beginPath(),n.roundRect(e*.08,e*.08,t-e*.16,e*.84,e*.24),n.fill();let o=e*.58;n.font=As(o);let a=n.measureText(i).width;a>t*.86&&(o*=t*.86/a,n.font=As(o)),n.fillStyle=r,n.textAlign="center",n.textBaseline="middle",n.fillText(i,t/2,e*.53)}var bM=["\u305F\u3053\u3084\u304D","\u308F\u305F\u3042\u3081","\u304D\u3093\u304E\u3087","\u3057\u3083\u3066\u304D","\u308A\u3093\u3054\u3042\u3081","\u30E8\u30FC\u30E8\u30FC","\u304B\u304D\u3054\u304A\u308A","\u304A\u3081\u3093"];function wm(n,t,e){let i=t/2,s=e/4,r=[["#d8342c","#fff3d8"],["#ff8fb5","#fffaf2"],["#2f7fc4","#fff3d8"],["#e0a020","#3a2420"],["#b8202c","#ffe9b0"],["#2f9c8a","#fffaf2"],["#4aa8d8","#ffffff"],["#7d4bc2","#fff3d8"]];bM.forEach((o,a)=>{let l=a%2*i,c=Math.floor(a/2)*s,h=n.createLinearGradient(0,c,0,c+s);h.addColorStop(0,r[a][0]),h.addColorStop(1,"#4a1a2a"),n.fillStyle=r[a][0],n.fillRect(l,c,i,s),n.fillStyle="rgba(255,240,190,.28)",n.fillRect(l,c,i,s*.12),n.fillRect(l,c+s*.88,i,s*.12),n.font=As(s*.62),n.textAlign="center",n.textBaseline="middle",n.fillStyle=r[a][1],n.fillText(o,l+i/2,c+s*.53,i*.92)})}var Re=pt.X+.28,ce=pt.Z+.3,rr=1.9,fe=5.4,Le={x0:-3,x1:-1.12,y0:-1.66,y1:-.5},Is=new B((Le.x0+Le.x1)/2,-1.12,ce),Cs="#fff6e4",EM=(n,t)=>`#${new Ot(n).multiplyScalar(t).getHexString()}`,Am=[{x0:-2.35,x1:2.95,z0:-2.2,z1:-.72,y:1.64},{x0:-1.35,x1:2.95,z0:-.72,z1:.76,y:.69}],Hc=n=>n>pt.HX?-1+.86*(n-pt.HX)/(pt.X-pt.HX):-1-.18*(pt.HX-n)/(pt.X+pt.HX),Zu=(n,t)=>{for(let e of Am)if(n>e.x0&&n<e.x1&&t>e.z0&&t<e.z1)return e.y;return 0};function Rm(n){let t=n.theme,e=n.mode,i=e==="tako",s=new De,r=Sn({vertexColors:!0,roughness:.4,envMapIntensity:.55}),o=Sn({vertexColors:!0,roughness:.22,metalness:.85,envMapIntensity:1.25}),a=new Je({vertexColors:!0,roughness:.95}),l=new de({vertexColors:!0,toneMapped:!1}),c={paint:r,metal:o,matte:a,glow:l},h=new nr,u=y=>{let g=new Ot(y),C=new Ot;return b=>C.copy(g).multiplyScalar(.72+.28*la.smoothstep(b.y,-rr,-.2))},f=pi(-Re,-rr+.12,Re,0,.12);f.holes.push(pi(Le.x0,Le.y0,Le.x1,Le.y1,.2,Si)),h.add("paint",si(f,.14,.03),u(t.base),ht(0,0,ce-.17)),h.add("paint",jt(Re*2,rr-.12,.16,.05),u(t.base),ht(0,-rr/2+.06,-ce+.08));for(let y of[-1,1])h.add("paint",jt(.16,rr-.12,ce*2,.05),u(t.base),ht(y*(Re-.08),-rr/2+.06,0));h.add("paint",jt(Re*2+.36,.24,ce*2+.36,.1),EM(t.roof,.6),ht(0,-rr+.12,0));for(let y of[-1,1])h.add("paint",jt(Re-pt.X+.1,.17,ce*2+.14,.06),Cs,ht(y*(pt.X+(Re-pt.X)/2+.02),-.015,0)),h.add("paint",jt(Re*2+.14,.17,ce-pt.Z+.08,.06),Cs,ht(0,-.015,y*(pt.Z+(ce-pt.Z)/2+.02)));let d=pi(Le.x0-.1,Le.y0-.1,Le.x1+.1,Le.y1+.1,.28);d.holes.push(pi(Le.x0,Le.y0,Le.x1,Le.y1,.2,Si)),h.add("paint",si(d,.1,.03),"#ffd24a",ht(0,0,ce-.02)),h.add("paint",jt(Le.x1-Le.x0+.24,.1,.42,.05),"#ffd24a",ht(Is.x,Le.y0-.06,ce+.2));let m=y=>{let g=new xn;return as(g,0,0,-y),si(g,.03,.015,1)};for(let y=0;y<7;y+=1)h.add("paint",m(y%2?.13:.19),y%2?Cs:"#ffd76a",ht(-.62+y*.6,-1.5+y%2*.14,ce-.005,0,0,y*.4));for(let y of[-1,1])for(let g=0;g<6;g+=1)h.add("paint",m(g%2?.17:.25),g%2?Cs:"#ffd76a",ht(y*(Re-.005),-1.05+g%2*.34,-1.9+g*.76,0,y*(Math.PI/2),g*.4));let S=new xn;S.moveTo(-.1,-.36),S.lineTo(.12,-.36),S.lineTo(1.02,-.66),S.lineTo(1.08,-.92),S.lineTo(-.1,-1.3);let v=si(S,3.56,.05,3);v.rotateY(-Math.PI/2),h.add("paint",v,t.roof,ht(3.06,0,ce,0,0,0,[1,1,1]));let x=ht(0,-.49,ce+.57,.322),_=(y,g=0,C=0,b=0,P=0,k=0,T=1)=>x.clone().multiply(ht(y,g,C,b,P,k,T));h.add("paint",jt(3.36,.06,.84,.03),Cs,_(1.28,0,0)),h.add("metal",jt(.34,.05,.5,.03),"#cfd6de",_(2.72,.045,0)),h.add("matte",jt(.045,.03,.26,.012),"#1a1418",_(2.72,.072,-.03),null,!1);for(let y of[-1,1])for(let g of[-1,1])h.add("paint",jt(.3,fe,.3,.1,3),Cs,ht(y*(Re-.17),fe/2,g*(ce-.17))),h.add("glow",jt(.07,fe-.7,.05,.02),"#ffe9b8",ht(y*(Re-.17),fe/2,g*(ce-.17)+g*.15),!1),h.add("glow",jt(.05,fe-.7,.07,.02),"#ffe9b8",ht(y*(Re-.17)+y*.15,fe/2,g*(ce-.17)),!1);let R=i?{y:fe+.62,z:-ce+.05,rx:-.3}:{y:fe+.42,z:ce+.3,rx:-.05},A=new Qn(.27,14,Math.PI,Math.PI);if(A.scale(1,.8,1),i){for(let y of[-1,1])h.add("paint",jt(Re*2+.2,.26,.28,.08),t.roof,ht(0,fe,y*(ce-.12))),h.add("paint",jt(.28,.26,ce*2+.2,.08),t.roof,ht(y*(Re-.12),fe,0)),h.add("glow",jt(Re*2-.7,.05,.05,.02),"#ffe9b8",ht(0,fe-.15,y*(ce-.12)),!1);h.add("paint",jt(.26,.9,.2,.06),t.roof,ht(-2,fe+.3,-ce)),h.add("paint",jt(.26,.9,.2,.06),t.roof,ht(2,fe+.3,-ce))}else{h.add("paint",jt(Re*2+.34,.14,ce*2+.34,.06),"#ffd24a",ht(0,fe+.05,0)),h.add("paint",jt(Re*2+.62,.66,ce*2+.62,.24,4),t.roof,ht(0,fe+.45,0)),h.add("matte",new Se(Re*2,ce*2),"#fff3dc",ht(0,fe-.02,0,Math.PI/2),!1);for(let y of[-1.7,1.7])h.add("glow",jt(2.3,.06,.34,.03),"#fffbe8",ht(y,fe-.06,.95),!1);for(let y=0;y<13;y+=1)h.add("matte",A,y%2?Cs:t.base,ht(-Re+.27+y*((Re*2-.54)/12),fe+.01,ce+.2),!1);for(let y=0;y<10;y+=1)for(let g of[-1,1])h.add("matte",A,y%2?Cs:t.base,ht(g*(Re+.2),fe+.01,-ce+.27+y*((ce*2-.54)/9),0,g*Math.PI/2),!1);h.add("paint",si(pi(-2.1,-.42,2.1,.42,.28),.12,.05),t.base,ht(Re+.3,fe+.42,0,0,Math.PI/2,0))}h.add("paint",si(pi(-2.86,-.5,2.86,.5,.32),.14,.05),t.base,ht(0,R.y,R.z,R.rx));for(let y of i?[]:[-1,1]){let g=y*(Re+.12);h.add("glow",new Ln(.24,16,12),C=>Math.abs(C.y-(fe-.5))>.24?"#2a1a1e":new Ot("#ff5a3c").multiplyScalar(1.25-Math.abs(C.y-(fe-.5))*2),ht(g,fe-.5,ce+.36,0,0,0,[1,1.16,1])),h.add("matte",Ve(.015,.015,.4,5),"#2a1a1e",ht(g,fe-.14,ce+.36),!1)}for(let y of[-1,1])h.add("metal",jt(.12,.14,pt.Z*2,.03),"#aab4c0",ht(y*(pt.X-.09),fe-.16,0),!1);let L=pt.HX+pt.X,M=pt.Z-pt.HZ,p=n.pit||e==="tako",E=Sn({color:14218239,transparent:!0,opacity:.24,roughness:.06,depthWrite:!1,envMapIntensity:1.4});if(!p){if(!n.noFence){h.add("paint",jt(.1,.09,M+.1,.04),"#ffd24a",ht(pt.HX,pt.HB,(pt.Z+pt.HZ)/2));let C=new $t(new en(.05,pt.HB,M),E);C.position.set(pt.HX,pt.HB/2,(pt.Z+pt.HZ)/2),C.renderOrder=2,s.add(C)}h.add("paint",jt(L+.1,.09,.1,.04),"#ffd24a",ht((pt.HX-pt.X)/2,pt.HB,pt.HZ));let y=new $t(new en(L,pt.HB,.05),E);y.position.set((pt.HX-pt.X)/2,pt.HB/2,pt.HZ),y.renderOrder=2,s.add(y),h.add("matte",Ve(.035,.035,.6,8),"#d9b06a",ht((pt.HX-pt.X)/2,.62,pt.HZ-.06),!1);let g=new $t(new Se(1.16,.5),new de({transparent:!0,map:un(256,110,(C,b,P)=>Yu(C,b,P,"\u25BC \u3053\u3053\u3078"))}));g.position.set((pt.HX-pt.X)/2,1.02,pt.HZ),g.rotation.x=-.1,s.add(g),n.noFence&&h.add("glow",jt(.06,.05,M,.02),"#ffd24a",ht(pt.HX,.02,(pt.Z+pt.HZ)/2),!1)}let O=new de({vertexColors:!0,side:Ge}),N=(y,g,C,b,P,k,T)=>{let w=new en(g-y,b-C,k-P,1,4,4);w.translate((y+g)/2,(C+b)/2,(P+k)/2);let F=w.toNonIndexed(),j=F.getAttribute("position"),lt=F.getAttribute("normal"),D=[],W=[],st=new Ot(t.base).multiplyScalar(.42);for(let Ct=0;Ct<j.count;Ct+=3)if(!T(lt.getX(Ct),lt.getY(Ct),lt.getZ(Ct),(j.getY(Ct)+j.getY(Ct+1)+j.getY(Ct+2))/3))for(let Nt=0;Nt<3;Nt+=1){D.push(j.getX(Ct+Nt),j.getY(Ct+Nt),j.getZ(Ct+Nt));let Ft=.2+.9*la.smoothstep(j.getY(Ct+Nt),C-.3,b+.2);W.push(st.r*Ft+.01,st.g*Ft+.008,st.b*Ft+.016)}let yt=new Me;return yt.setAttribute("position",new Kt(D,3)),yt.setAttribute("color",new Kt(W,3)),new $t(yt,O)},H=N(Le.x0-.02,Le.x1+.02,Le.y0-.02,Le.y1+.04,pt.HZ,ce+.02,(y,g,C)=>C>.5||g>.5&&(!p||n.pit));if(s.add(H),n.pit?s.add(N(-pt.X,pt.X,-1.24,.02,-pt.Z,pt.Z,(y,g)=>Math.abs(g)>.5)):p||s.add(N(-pt.X,pt.HX,Le.y1,.02,pt.HZ,pt.Z,(y,g)=>Math.abs(g)>.5)),n.pit){let C=[],b=[],P=(F,j)=>{let lt=-pt.X+F/28*pt.X*2,D=-pt.Z+j/16*pt.Z*2;return[lt,Hc(lt),D]};for(let F=0;F<28;F+=1)for(let j=0;j<16;j+=1){let lt=[P(F,j),P(F,j+1),P(F+1,j+1),P(F+1,j)];if(!((lt[0][0]+lt[2][0])/2<pt.HX&&(lt[0][2]+lt[2][2])/2>pt.HZ))for(let D of[0,1,2,0,2,3])C.push(...lt[D]),b.push((lt[D][0]+pt.X)/(pt.X*2),1-(lt[D][2]+pt.Z)/(pt.Z*2))}let k=new Me;k.setAttribute("position",new Kt(C,3)),k.setAttribute("uv",new Kt(b,2)),k.computeVertexNormals();let T=un(1024,752,(F,j,lt)=>{let D=new Ot(t.base);F.fillStyle=`#${D.clone().multiplyScalar(.8).getHexString()}`,F.fillRect(0,0,j,lt),F.lineJoin="round";for(let W=0;W<9;W+=1){let st=330+W*86;F.fillStyle=W%2?"rgba(255,255,255,.16)":"#ffd24a";for(let yt of[lt*.24,lt*.76])F.beginPath(),F.moveTo(st,yt-lt*.2),F.lineTo(st+40,yt-lt*.2),F.lineTo(st-26,yt),F.lineTo(st+40,yt+lt*.2),F.lineTo(st,yt+lt*.2),F.lineTo(st-66,yt),F.closePath(),F.fill()}}),w=new $t(k,new Je({map:T,emissiveMap:T,emissive:16777215,emissiveIntensity:.12,roughness:.8}));w.receiveShadow=!0,s.add(w)}let G=new De;G.position.set(Is.x,Le.y1-.04,ce-.03);let U=si(pi(-.9,-1.06,.9,0,.16),.03,.01,1),z=new $t(U,Sn({color:new Ot(t.roof).lerp(new Ot("#ffffff"),.25),transparent:!0,opacity:.82,roughness:.15}));G.add(z);let X=new $t(new Se(1.5,.4),new de({transparent:!0,map:un(384,102,(y,g,C)=>Yu(y,g,C,"\u3068\u308A\u3060\u3057\u3050\u3061","#fffaf0"))}));X.position.set(0,-.52,.05),G.add(X),s.add(G);let Y=new $t(new Se(Le.x1-Le.x0,Le.y1-Le.y0),new de({color:16771488,transparent:!0,opacity:0,blending:Ei,depthWrite:!1}));if(Y.position.set(Is.x,(Le.y0+Le.y1)/2,pt.HZ+.05),s.add(Y),!p){let y=new xn;y.moveTo(-pt.X,pt.Z),y.lineTo(pt.X,pt.Z),y.lineTo(pt.X,-pt.Z),y.lineTo(pt.HX,-pt.Z),y.lineTo(pt.HX,-pt.HZ),y.lineTo(-pt.X,-pt.HZ);let g=new Xr(y),C=g.getAttribute("position"),b=g.getAttribute("uv");for(let T=0;T<C.count;T+=1)b.setXY(T,(C.getX(T)+pt.X)/(pt.X*2),(C.getY(T)+pt.Z)/(pt.Z*2));let P=un(1024,752,(T,w,F)=>zc(T,w,F,n.id)),k=new $t(g,new Je({map:P,emissiveMap:P,emissive:16777215,emissiveIntensity:.1,roughness:.95}));k.rotation.x=-Math.PI/2,k.receiveShadow=!0,s.add(k)}let $=un(1024,845,(y,g,C)=>ro(y,g,C,n.id)),Q=new $t(new Se(pt.X*2,fe),new Je({map:$,emissiveMap:$,emissive:16777215,emissiveIntensity:.32,roughness:.95}));Q.position.set(0,fe/2,-pt.Z),Q.receiveShadow=!0,s.add(Q),h.add("paint",jt(Re*2-.2,fe,.1,.03),t.roof,ht(0,fe/2,-pt.Z-.1));let K=un(1024,176,(y,g,C)=>Tm(y,g,C,n.sign,t)),ft=new de({map:K,toneMapped:!1}),St=new $t(new Se(5.36,.82),ft);if(St.applyMatrix4(ht(0,R.y,R.z,R.rx).multiply(ht(0,0,.2))),s.add(St),!i){let y=new $t(new Se(3.86,.6),ft);y.position.set(Re+.485,fe+.42,0),y.rotation.y=Math.PI/2,s.add(y)}let wt=[],At=(y,g,C,b)=>{let P=2*(y+g);for(let k=0;k<C;k+=1){let T=k/C*P,w,F;T<y?(w=-y/2+T,F=g/2):(T-=y)<g?(w=y/2,F=g/2-T):(T-=g)<y?(w=y/2-T,F=-g/2):(T-=y,w=-y/2,F=-g/2+T),wt.push(new B(w,F,.09).applyMatrix4(b))}};At(5.58,.96,34,ht(0,R.y,R.z,R.rx).multiply(ht(0,0,.12))),i||At(4.06,.78,26,ht(Re+.4,fe+.42,0,0,Math.PI/2));let at=wt.length;for(let y=0;y<25;y+=1)wt.push(new B(-Re+.16+y/24*(Re*2-.32),-.2,ce+.02));for(let y=0;y<18;y+=1)wt.push(new B(Re+.02,-.2,ce-.16-y/17*(ce*2-.32)));let dt=new fi(new Ln(.068,10,8),new de({toneMapped:!1}),wt.length);wt.forEach((y,g)=>dt.setMatrixAt(g,ht(y.x,y.y,y.z)));let Lt=[new Ot("#ffd24a"),new Ot("#ff6a5a"),new Ot("#66d2ff"),new Ot("#a6ee70")],Ut=new Ot;wt.forEach((y,g)=>dt.setColorAt(g,Lt[g%4])),s.add(dt);let Z=ir(wt.map((y,g)=>({p:y.toArray(),c:Lt[g%4],k:.4,s:.62})));s.add(Z);let et=un(256,256,(y,g,C)=>{y.clearRect(0,0,g,C);let b=y.createLinearGradient(0,0,g,C);b.addColorStop(.1,"rgba(255,255,255,0)"),b.addColorStop(.16,"rgba(255,255,255,.5)"),b.addColorStop(.26,"rgba(255,255,255,.32)"),b.addColorStop(.27,"rgba(255,255,255,0)"),b.addColorStop(.31,"rgba(255,255,255,.3)"),b.addColorStop(.34,"rgba(255,255,255,0)"),y.fillStyle=b,y.fillRect(0,0,g,C)}),q=new de({map:et,transparent:!0,opacity:.2,depthWrite:!1,side:sn}),it=(y,g,C,b)=>{let P=new $t(new Se(y,fe-.2),q);P.position.set(g,fe/2,C),P.rotation.y=b,P.renderOrder=6,s.add(P)};i||it(pt.X*2,0,pt.Z+.12,0),it(pt.Z*2,pt.X+.1,0,Math.PI/2),it(pt.Z*2,-pt.X-.1,0,Math.PI/2),e==="hook"&&Am.forEach(y=>{let g=y.x1-y.x0,C=y.z1-y.z0;h.add("matte",jt(g,y.y,C,.05),"#c9323a",ht((y.x0+y.x1)/2,y.y/2,(y.z0+y.z1)/2)),h.add("paint",jt(g+.04,.07,.06,.02),"#f2c14a",ht((y.x0+y.x1)/2,y.y-.12,y.z1+.01),!1),h.add("paint",jt(g+.04,.07,.06,.02),"#f2c14a",ht((y.x0+y.x1)/2,.1,y.z1+.01),!1)});let vt=null;if(e==="tako"){let y=pi(-pt.X,-pt.Z,pt.X,pt.Z,.05);for(let W of Zn){let st=new Si;st.absarc(W.x,-W.z,ur.R,0,Math.PI*2,!0),y.holes.push(st)}let g=new Xr(y,9);g.rotateX(-Math.PI/2);let C=new $t(g,Sn({color:5133406,roughness:.42,metalness:.55}));C.receiveShadow=!0,s.add(C);let b=new Ln(ur.R,18,8,0,Math.PI*2,Math.PI/2,Math.PI/2),P=new fi(b,Sn({roughness:.4,metalness:.4,side:Ge}),Zn.length),k=new fi(new ei(ur.R+.01,.045,8,26).rotateX(Math.PI/2),new de({toneMapped:!1}),Zn.length);Zn.forEach((W,st)=>{P.setMatrixAt(st,ht(W.x,0,W.z)),k.setMatrixAt(st,ht(W.x,.015,W.z)),P.setColorAt(st,Ut.set("#262a31")),k.setColorAt(st,Ut.set("#747d8a"))}),s.add(P,k);let T=ur.PRIZE;h.add("paint",Wi([[0,0],[.8,0],[.84,.05],[.8,.12],[0,.12]],32),"#ffd24a",ht(T.x,T.y-.66,T.z)),h.add("paint",Ve(.5,.2,.5,20),t.base,ht(T.x,T.y-.9,T.z-.1)),h.add("glow",so(.8,.03,32,6),"#fff3b0",ht(T.x,T.y-.58,T.z,Math.PI/2),!1);let w=new Ot("#ffd23a"),F=new Ot("#ff5a3a"),j=new Ot("#747d8a"),lt=new Ot("#262a31"),D="";vt={spot:new B(T.x,T.y,T.z),show(W,st){let yt=W.join(),Ct=.75+.35*Math.sin(st*5);Zn.forEach((Nt,Ft)=>{let It=W.includes(Ft);It?k.setColorAt(Ft,Ut.copy(w).multiplyScalar(1+Ct*.5)):yt!==D&&k.setColorAt(Ft,j),yt!==D&&P.setColorAt(Ft,It?F:lt)}),k.instanceColor.needsUpdate=!0,yt!==D&&(P.instanceColor.needsUpdate=!0),D=yt}}}let _t=(y,g)=>{let C=new nr;return y(C),C.build(c,{thick:.018,cast:["paint","metal","matte"],...g})},ot=_t(y=>{y.add("metal",jt(pt.X*2-.12,.15,.26,.05),"#d5dce4");for(let g of[-1,1])y.add("paint",jt(.22,.26,.4,.06),"#ffd24a",ht(g*(pt.X-.2),0,0))});ot.position.y=fe-.3;let xt=_t(y=>{y.add("paint",jt(.72,.32,.6,.1,3),t.roof),y.add("paint",jt(.76,.08,.64,.03),"#ffd24a",ht(0,-.1,0)),y.add("glow",Te(.06,1),"#8dff9a",ht(.22,.02,.31),!1),y.add("metal",Ve(.14,.14,.12,16),"#d5dce4",ht(0,-.2,0))}),Mt=new $t(new gn(.035,.035,1,8),Sn({color:5923440,roughness:.4,metalness:.5}));s.add(ot,xt,Mt);let Pt=new De;s.add(Pt);let Et=t.base;Pt.add(_t(y=>{if(e!=="cut"){if(y.add("paint",Wi([[0,.34],[.12,.33],[.26,.26],[.35,.12],[.37,-.02],[.33,-.14],[.2,-.18],[0,-.18]],26),Et),y.add("metal",so(.36,.035,28,8),"#e5eaf0",ht(0,-.03,0,Math.PI/2)),y.add("metal",Ve(.09,.12,.16,14),"#d5dce4",ht(0,.4,0)),e==="hook"){y.add("metal",Ve(.05,.05,.4,10),"#e5eaf0",ht(0,-.34,0));let g=[];for(let C=0;C<=14;C+=1){let b=C/14*Math.PI*1.28;g.push([0,-.54-.21+Math.cos(b)*.21,Math.sin(b)*.21])}y.add("paint",qu(g,.06,30,10),"#ffd24a",ht(0,0,-0)),y.add("paint",Te(.075,2),"#ff6b5e",ht(...g[14]))}else if(e==="push"){y.add("metal",Ve(.06,.06,.4,10),"#e5eaf0",ht(0,-.3,0)),y.add("paint",jt(.52,.78,.98,.1,3),"#ffd24a",ht(-.02,-.56,0)),y.add("paint",jt(.2,.86,1.04,.09,3),"#ff5a4a",ht(-.35,-.56,0));let g=new xn;[[-.2,0],[.02,.21],[.02,.09],[.2,.09],[.2,-.09],[.02,-.09],[.02,-.21]].forEach(([C,b],P)=>g[P?"lineTo":"moveTo"](C,b));for(let C of[-1,1])y.add("paint",si(g,.02,.012,1),"#ff5a4a",ht(.01,-.56,C>0?.49:-.51),!1)}}}));let Rt=[];if(e!=="cut")for(let y of[-1,1]){let g=_t(b=>b.add("paint",Te(.095,2),"#ffffff",null,!1),{thick:0});g.position.set(y*.13,.1,.31),g.scale.z=.6;let C=_t(b=>b.add("paint",Te(.055,2),"#2b1f1c",null,!1),{thick:0});C.position.z=.085,g.add(C),Pt.add(g),Rt.push({e:g,p:C,s:y})}let Bt=[],Vt=[];if(e==="cut"){for(let y of[-1,1]){let g=_t(C=>{let b=new xn;b.moveTo(-.075,0),b.lineTo(.075,0),b.lineTo(y*.075,-.98),b.lineTo(y*-.02,-.86),C.add("metal",si(b,.04,.01,1),"#e5eaf0",ht(0,0,y*.035-.02)),C.add("paint",so(.16,.055,22,9),y>0?"#ff6b5e":"#ffb02e",ht(-y*.17,.25,0))});g.position.set(0,-.15,0),g.userData.side=y,Pt.add(g),Vt.push(g)}Pt.add(_t(y=>y.add("metal",Te(.07,2),"#ffd24a",ht(0,-.15,.06)).add("metal",Ve(.04,.04,.5,8),"#d5dce4",ht(0,.2,0))))}else if(e==="grab"||e==="tako")for(let y=0;y<3;y+=1){let g=new De;g.rotation.y=y/3*Math.PI*2+Math.PI/6;let C=_t(b=>{b.add("metal",qu([[0,0,0],[.26,-.14,0],[.45,-.46,0],[.42,-.82,0],[.24,-1.12,0],[.1,-1.22,0]],.05,26,9),"#e5eaf0"),b.add("metal",Te(.085,2),"#cfd6de"),b.add("paint",Te(.1,2),Et,ht(.14,-1.19,0,0,0,.55,[1.15,.6,1.1]))});C.position.set(.21,-.06,0),g.add(C),Pt.add(g),Bt.push(C)}let Xt=n.control==="free"?new De:null,ne=[],V=(y,g)=>{let C=new B(g,.03,0).applyMatrix4(x),b=new De;b.position.copy(C),b.rotation.x=.322,b.add(y),s.add(b)},be=(y,g,C)=>{V(_t(k=>k.add("metal",Wi([[0,0],[.38,0],[.38,.05],[.33,.09],[.3,.09]],28),"#d5dce4")),y);let b=_t(k=>k.add("paint",Wi([[0,.2],[.14,.195],[.24,.16],[.28,.1],[.28,0],[0,0]],28),g)),P=new $t(new Se(.38,.38),new de({transparent:!0,map:un(96,96,(k,T)=>{k.font=As(74),k.textAlign="center",k.textBaseline="middle",k.fillStyle="#fff",k.fillText(C,T/2,T*.54)})}));P.rotation.x=-Math.PI/2,P.position.y=.205,b.add(P),V(b,y),ne.push(b)};Xt?(V(_t(y=>y.add("metal",Wi([[0,.02],[.4,.02],[.4,.05],[.34,.08],[.2,.09],[0,.09]],28),"#d5dce4").add("matte",Wi([[.2,.06],[.17,.14],[.1,.19],[0,.2]],20),"#2b2a33")),.35),Xt.add(_t(y=>y.add("metal",Ve(.045,.05,.5,12),"#e5eaf0",ht(0,.3,0)).add("paint",Te(.18,3),"#ff4d40",ht(0,.62,0)))),V(Xt,.35),be(1.75,"#ff6b5e","\u2605")):n.control==="two"?(be(.5,"#ff6b5e","1"),be(1.72,"#4f9fd8","2")):be(1.1,"#ff6b5e","1"),s.add(h.build(c,{thick:.024,cast:[],receive:["paint","matte"]}));let Qt=new De,tt=new de({color:16731453,transparent:!0,opacity:.95,depthTest:!1,side:sn,toneMapped:!1}),rt=new de({color:16777215,transparent:!0,opacity:.95,depthTest:!1,side:sn,toneMapped:!1}),nt=(y,g,C)=>{let b=new $t(y,g);return b.rotation.x=-Math.PI/2,b.renderOrder=C,Qt.add(b),b};nt(new Wr(.23,.41,36),rt,10),nt(new Wr(.265,.375,36),tt,11),nt(new Qn(.1,18),rt,10),nt(new Qn(.065,18),tt,11),s.add(Qt);let mt=new $t(new gn(.014,.014,1,6),new de({color:16738906,transparent:!0,opacity:.5,toneMapped:!1}));s.add(mt);function bt(y,g){let C=wt.length;for(let b=0;b<C;b+=1){let P=b<at,k;g==="party"?k=Math.sin(y*16+b*1.9)>0?1.7:.35:g==="play"?k=P?(b-Math.floor(y*9))%4===0?1.7:.55:((b-Math.floor(y*14))%6+6)%6<2?1.7:.35:k=.8+.6*Math.sin(y*2.2-b*.55),dt.setColorAt(b,Ut.copy(Lt[b%4]).multiplyScalar(.35+k*.75)),Ut.copy(Lt[b%4]).multiplyScalar(Math.max(0,k-.3)*.62),Z.userData.color.setXYZ(b,Ut.r,Ut.g,Ut.b)}dt.instanceColor.needsUpdate=!0,Z.userData.color.needsUpdate=!0,Z.material.uniforms.t.value=y}return{group:s,bridge:ot,trolley:xt,cable:Mt,claw:Pt,eyes:Rt,fingers:Bt,blades:Vt,tako:vt,stick:Xt,buttons:ne,flap:G,doorLight:Y,aim:Qt,beam:mt,lights:bt,halo:Z,railY:fe-.42,hookY:ba,dispose:()=>{sr(s);for(let y of Object.values(c))y.dispose()}}}var bn=-1.9,TM=new Ot(4861030),$u=new Ot(.2,.17,.36),Cm=new Ot(1,.66,.34),Gc=class{constructor(){this.list=[],this.lamps=[]}add(t,e,i,{glow:s=0}={}){let r=t.index?t.toNonIndexed():t.clone();for(let o of Object.keys(r.attributes))o!=="position"&&o!=="normal"&&r.deleteAttribute(o);return i&&r.applyMatrix4(i),r.userData={color:new Ot(e),glow:s},this.list.push(r),this}build(){let t=new B,e=new B,i=new B,s=new Ot;for(let o of this.list){let a=o.getAttribute("position"),l=o.getAttribute("normal"),c=new Float32Array(a.count*3),{color:h,glow:u}=o.userData;o.computeBoundingSphere();let f=this.lamps.filter(d=>d.p.distanceTo(o.boundingSphere.center)<d.r+o.boundingSphere.radius);for(let d=0;d<a.count;d+=1){t.fromBufferAttribute(a,d),e.fromBufferAttribute(l,d);let m=.75+e.y*.25,S=$u.r*m+u,v=$u.g*m+u,x=$u.b*m+u;for(let R of f){i.subVectors(R.p,t);let A=i.length(),L=Math.max(0,1-A/R.r),M=R.k*L*L*(.25+.75*Math.max(0,i.dot(e)/(A||1)));S+=R.c.r*M,v+=R.c.g*M,x+=R.c.b*M}s.setRGB(h.r*S,h.g*v,h.b*x);let _=Math.min(.62,Math.max(0,(Math.hypot(t.x,t.z)-9)/46));s.lerp(TM,_*(u?.2:1)),c[d*3]=s.r,c[d*3+1]=s.g,c[d*3+2]=s.b}o.setAttribute("color",new $e(c,3)),o.deleteAttribute("normal"),o.userData={}}let r=new $t(ws(this.list),new de({vertexColors:!0}));return this.list.forEach(o=>o.dispose()),r}},Im=170;function Ku(){let n=ii(77),t=[];for(let r=0;r<Im;r+=1){let o=1-2*(r+.5)/Im,a=r*2.39996,l=Math.sqrt(1-o*o),c=r%3===0?.55:.92+n()*.1;t.push(l*Math.cos(a)*c,l*Math.sin(a)*c,o*c)}let e=new Me;e.setAttribute("position",new Kt(t,3));let i=new nn({uniforms:{u:{value:9},R:{value:5},H:{value:800},a:{value:new Ot},b:{value:new Ot}},vertexShader:`uniform float u, R, H; uniform vec3 a, b; varying vec4 c;
      void main(){ float e = 1. - exp(-3.2 * u); vec3 p = position * R * e; p.y -= u * u * R * .13; vec4 v = modelViewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * v;
        float L = length(position); float tw = .55 + .45 * sin(u * 26. + position.x * 90. + position.y * 57.); float f = smoothstep(2.1, .7, u) * mix(1., tw, smoothstep(.7, 1.3, u));
        c = vec4(mix(L < .7 ? b : a, vec3(1., .97, .85), exp(-5. * u)), f); gl_PointSize = (.24 + .5 * exp(-4. * u)) * R * .16 * H * projectionMatrix[1][1] * .5 / -v.z * (.6 + f * .6); }`,fragmentShader:"varying vec4 c; void main(){ float d = length(gl_PointCoord - .5) * 2.; float k = max(0., 1. - d); gl_FragColor = vec4(c.rgb * c.a * (k * k + pow(k, 8.) * 1.6), 1.); }",blending:Ei,transparent:!0,depthWrite:!1}),s=new Gs(e,i);return s.frustumCulled=!1,s.visible=!1,s.renderOrder=4,s}function Lm(n){let t=new De;n.add(t);let e=new Gc,i=[],s=[],r=(Z,et,q,it=2.6,vt=5,_t=Cm)=>e.lamps.push({p:new B(Z,et,q),k:it,r:vt,c:_t}),o=new $t(new Ln(75,32,20),new nn({side:Ge,depthWrite:!1,uniforms:{moon:{value:new B(-.42,.075,-.9).normalize()}},vertexShader:"varying vec3 p; void main(){ p = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`uniform vec3 moon; varying vec3 p;
void main(){
  vec3 d = normalize(p); float h = d.y + .02;
  vec3 c = mix(vec3(.17,.075,.22), vec3(.045,.042,.19), smoothstep(-.02, .12, h));
  c = mix(c, vec3(.012,.016,.085), smoothstep(.08, .42, h));
  c += vec3(.42,.17,.12) * exp(-22. * max(h, 0.)) * .5;
  float m = acos(clamp(dot(d, moon), -1., 1.));
  float disc = smoothstep(.0365, .0350, m);
  float cr = smoothstep(.009, .007, length(d.xy - moon.xy - vec2(.010, .006))) + smoothstep(.006, .004, length(d.xy - moon.xy + vec2(.012, .004))) + smoothstep(.0045, .003, length(d.xy - moon.xy - vec2(-.004, .015)));
  c = mix(c, vec3(1., .93, .70) * (1. - .13 * cr), disc);
  c += vec3(1., .86, .62) * (exp(-max(m - .035, 0.) * 26.) * .30 + exp(-max(m - .035, 0.) * 7.) * .13) * (1. - disc);
  gl_FragColor = vec4(c, 1.);
  #include <colorspace_fragment>
}`}));o.renderOrder=-10,t.add(o);let a=ii(21),l=[];for(let Z=0;Z<620;Z+=1){let et=a()*Math.PI*2,q=.015+(Z%2?a()*.32:a()*.9),it=Math.sqrt(1-q*q),vt=[Math.cos(et)*it*70,q*70,Math.sin(et)*it*70];Math.hypot(vt[0]/70+.42,q-.075)<.07&&vt[2]<0||l.push({p:vt,c:[16777215,16773312,13163775][Z%3],k:.3+a()*.8,s:.45+a()**3*1.7})}let c=ir(l);c.renderOrder=-9,t.add(c);let h=(Z,et,q,it)=>{let vt=(ot,xt,Mt,Pt,Et="255,170,92")=>{let Rt=it+ot*q,Bt=it+xt*q,Vt=Z.createRadialGradient(Rt,Bt,0,Rt,Bt,Mt*q);Vt.addColorStop(0,`rgba(${Et},${Pt})`),Vt.addColorStop(.5,`rgba(${Et},${Pt*.38})`),Vt.addColorStop(1,`rgba(${Et},0)`),Z.fillStyle=Vt,Z.fillRect(Rt-Mt*q,Bt-Mt*q,Mt*q*2,Mt*q*2)};Z.globalCompositeOperation="lighter",vt(0,1,12,.42),vt(1,4.5,6,.2,"255,214,160");for(let[ot,xt]of Ju)vt(ot*.84,xt*.84+.4,5.2,.42);Z.globalCompositeOperation="source-over";let _t=(ot,xt,Mt,Pt,Et)=>{Z.save(),Z.translate(it+ot*q,it+xt*q),Z.scale(Mt*q,Pt*q);let Rt=Z.createRadialGradient(0,0,.35,0,0,1);Rt.addColorStop(0,`rgba(14,5,28,${Et})`),Rt.addColorStop(1,"rgba(14,5,28,0)"),Z.fillStyle=Rt,Z.fillRect(-1,-1,2,2),Z.restore()};_t(0,0,5,4.2,.9);for(let[ot,xt]of Ju)_t(ot,xt,3.1,2.4,.75);for(let[ot,xt]of Pm)_t(ot,xt,.75,.7,.7)},u="#2f2140",f=new $t(new Qn(74,48),new de({map:un(1024,1024,(Z,et)=>{Z.fillStyle=u,Z.fillRect(0,0,et,et),h(Z,et,et/148,et/2)})}));f.rotation.x=-Math.PI/2,f.position.y=bn-.02,t.add(f);let d=13,m=new $t(new Qn(d,64),new de({transparent:!0,map:un(1536,1536,(Z,et)=>{let q=et/(d*2),it=ii(4);Z.fillStyle="#241834",Z.fillRect(0,0,et,et);for(let _t=1.2,ot=0;_t<d+1;_t+=1.02,ot+=1){let xt=Math.max(6,Math.round(_t*Math.PI*2/1.75));for(let Mt=0;Mt<xt;Mt+=1){let Pt=(Mt+ot%2*.5)/xt*Math.PI*2,Et=.075/_t,Rt=.2+it()*.06;Z.fillStyle=`hsl(${268+it()*26} ${13+it()*9}% ${Rt*100}%)`,Z.strokeStyle=Z.fillStyle,Z.lineJoin="round",Z.lineWidth=.12*q,Z.beginPath(),Z.arc(et/2,et/2,(_t+.37)*q,Pt+Et*1.6,Pt+Math.PI*2/xt-Et*1.6),Z.arc(et/2,et/2,(_t-.37)*q,Pt+Math.PI*2/xt-Et*1.6,Pt+Et*1.6,!0),Z.closePath(),Z.fill(),Z.stroke(),Z.strokeStyle="rgba(255,226,196,.10)",Z.lineWidth=.045*q,Z.beginPath(),Z.arc(et/2,et/2,(_t+.38)*q,Pt+Et*2,Pt+Math.PI*2/xt-Et*2),Z.stroke()}}for(let _t=0;_t<5200;_t+=1)Z.fillStyle=it()>.5?`rgba(255,224,190,${.02+it()*.05})`:`rgba(16,6,34,${.03+it()*.07})`,Z.fillRect(it()*et,it()*et,2+it()*3,1+it()*2);h(Z,et,q,et/2),Z.globalCompositeOperation="destination-out";let vt=Z.createRadialGradient(et/2,et/2,et*.36,et/2,et/2,et*.5);vt.addColorStop(0,"rgba(0,0,0,0)"),vt.addColorStop(1,"rgba(0,0,0,1)"),Z.fillStyle=vt,Z.fillRect(0,0,et,et),Z.globalCompositeOperation="source-over"})}));m.rotation.x=-Math.PI/2,m.position.y=bn,m.renderOrder=-5,t.add(m);let S=new de({transparent:!0,depthWrite:!1,map:un(64,64,(Z,et)=>{let q=Z.createRadialGradient(et/2,et/2,et*.12,et/2,et/2,et*.5);q.addColorStop(0,"rgba(12,4,26,.72)"),q.addColorStop(1,"rgba(12,4,26,0)"),Z.fillStyle=q,Z.fillRect(0,0,et,et)})}),v=16,x=new fi(new Se(1,1).rotateX(-Math.PI/2),S,v);x.frustumCulled=!1,x.renderOrder=-4;for(let Z=0;Z<v;Z+=1)x.setMatrixAt(Z,ht(0,-99,0));t.add(x);let _=(Z,et,q,it)=>{let vt=[],_t=[],ot=new Ot(q),xt=260,Mt=Rt=>et*(.55+.25*Math.sin(Rt*3+it)+.16*Math.sin(Rt*7+it*2)+.07*Math.sin(Rt*17+it));for(let Rt=0;Rt<xt;Rt+=1){let Bt=Rt/xt*Math.PI*2,Vt=(Rt+1)/xt*Math.PI*2,Xt=(ne,V)=>[Math.cos(ne)*Z,bn+V,Math.sin(ne)*Z];for(let ne of[Xt(Bt,0),Xt(Vt,0),Xt(Vt,Mt(Vt)),Xt(Bt,0),Xt(Vt,Mt(Vt)),Xt(Bt,Mt(Bt))]){vt.push(...ne);let V=1.35-.5*(ne[1]-bn)/et;_t.push(ot.r*V,ot.g*V,ot.b*V)}}let Pt=new Me;Pt.setAttribute("position",new Kt(vt,3)),Pt.setAttribute("color",new Kt(_t,3));let Et=new $t(Pt,new de({vertexColors:!0,side:sn}));t.add(Et)};_(62,7.4,1840962,1.3),_(50,4.4,2628423,4.1);let R=[["#e2443a","#fff3dc"],["#ff8fb5","#fffaf4"],["#3f8fd8","#fff6e2"],["#f0a92e","#fff6e2"],["#d8342c","#ffd98a"],["#36a893","#fffaf0"],["#5ab4e0","#ffffff"],["#8f5cd6","#fff3dc"]],A=["#c98a5a","#f4d6b0","#8fb8e0","#d9a05b","#f0b8c4","#a6d98a","#e8e2f4","#f2a65a"],L=(Z,et)=>{let q=["#d9934a","#ffd3e4","#ff6a3a","#ffcf3f","#d8202c","#4a8fe0","#ff5a78","#fffaf2"][Z];for(let it=0;it<9;it+=1){let vt=-1.35+it*.34;Z===1?(et(Te(.24,1),it%2?"#ffd3e4":"#cfe8ff",ht(vt,1.42,.5)),et(Ve(.02,.02,.4,5),"#e9d3a8",ht(vt,1.12,.5))):Z===4?(et(Te(.13,1),q,ht(vt,1.24,.5)),et(Ve(.015,.015,.3,5),"#e9d3a8",ht(vt,1.42,.5))):Z===6?(et(new Vs(.13,.26,8),["#ff5a78","#7ad0f0","#a6e36a"][it%3],ht(vt,1.3,.5)),et(Ve(.11,.07,.16,8),"#dff1fb",ht(vt,1.1,.5))):Z===2?(et(jt(.3,.06,.5,.02),"#7ad0f0",ht(vt,1.03,.62)),et(Te(.05,0),q,ht(vt+.03,1.1,.6))):Z===3?et(jt(.2,.26+it%3*.08,.14,.02),["#ff6b5e","#5cc3b8","#ffcf3f","#c9a6f5"][it%4],ht(vt,1.2,.4)):Z===7?et(Te(.16,1),["#fffaf2","#ff9fb4","#8fdc8a"][it%3],ht(vt,1.24,.5,0,0,0,[1,1.1,.5])):(et(Te(.12,1),Z===5?["#4a8fe0","#ff6b8a","#ffcf3f","#6fce6a"][it%4]:q,ht(vt,1.1,.46)),et(Te(.12,1),Z===5?["#ffcf3f","#6fce6a","#4a8fe0","#ff6b8a"][it%4]:q,ht(vt+.12,1.1,.74)))}};Ju.forEach(([Z,et],q)=>{let it=new me().compose(new B(Z,bn,et),new ln().setFromAxisAngle(new B(0,1,0),Math.atan2(-Z,-et+2)),new B(1.12,1.12,1.12)),vt=(Rt,Bt,Vt,Xt)=>e.add(Rt,Bt,it.clone().multiply(Vt),Xt),[_t,ot]=R[q];vt(jt(3.6,.1,.95,.03),"#d9a86a",ht(0,.98,.62));for(let Rt=0;Rt<9;Rt+=1)vt(new en(.4,.92,.05,1,3,1),Rt%2?ot:_t,ht(-1.6+Rt*.4,.48,1.02));vt(new en(3.6,2.6,.08,6,5,1),"#7a4a5a",ht(0,1.6,-.9));for(let Rt of[-1,1])vt(new en(.06,2.4,1.7,1,4,3),_t,ht(Rt*1.78,1.6,-.05)),vt(Ve(.05,.05,3,7),"#c98f55",ht(Rt*1.76,1.5,1.1));vt(jt(3.3,.08,.4,.02),"#a56a3a",ht(0,1.7,-.66));for(let Rt=0;Rt<7;Rt+=1)vt(Te(.14,1),R[(q+Rt)%8][Rt%2],ht(-1.2+Rt*.4,1.88,-.64));for(let Rt=0;Rt<10;Rt+=1){let Bt=-1.89+Rt*.42;vt(new en(.42,.05,2.75,1,1,6),Rt%2?ot:_t,ht(Bt,3.02,.2,.2)),vt(new Qn(.21,8,Math.PI,Math.PI),Rt%2?ot:_t,ht(Bt,2.76,1.56),{glow:.1}),vt(new Se(.42,.14),Rt%2?ot:_t,ht(Bt,2.82,1.555),{glow:.1})}let xt=A[q];vt(Te(.52,2),xt,ht(.35*(q%3-1),1.28,-.12));for(let Rt of[-1,1])vt(Te(.16,1),xt,ht(.35*(q%3-1)+Rt*.33,1.72,-.12)),vt(Te(.055,1),"#1a1010",ht(.35*(q%3-1)+Rt*.17,1.36,.36)),vt(Te(.07,1),"#ff8fa0",ht(.35*(q%3-1)+Rt*.3,1.24,.3));vt(new ei(.46,.07,6,18),"#ffffff",ht(.35*(q%3-1),1.6,-.12,Math.PI/2-.12)),L(q,vt);let Mt=new B;for(let Rt of[-1.2,0,1.2])Mt.set(Rt,2.42,1).applyMatrix4(it),vt(Te(.1,1),"#fff3c4",ht(Rt,2.42,1),{glow:1.5}),i.push({p:Mt.toArray(),c:16754762,k:.42,s:2.1});Mt.set(0,2.3,.75).applyMatrix4(it),r(Mt.x,Mt.y,Mt.z,3.1,4.6),Mt.set(0,2.2,2.6).applyMatrix4(it),r(Mt.x,Mt.y,Mt.z,1.3,4.2);let Pt=new Se(3.3,.78),Et=Pt.getAttribute("uv");for(let Rt=0;Rt<4;Rt+=1)Et.setXY(Rt,(q%2+Et.getX(Rt))/2,1-(Math.floor(q/2)+1-Et.getY(Rt))/4);Pt.applyMatrix4(it.clone().multiply(ht(0,3.32,1.36,-.08))),s.push(Pt),vt(jt(3.42,.9,.08,.03),"#5a3420",ht(0,3.32,1.3,-.08))});let M=new $t(ws(s),new de({map:un(1024,512,wm)}));t.add(M),((Z,et,q,it)=>{let vt=ht(Z,bn,et,0,q,0,it),_t=(xt,Mt,Pt,Et)=>e.add(xt,Mt,vt.clone().multiply(Pt),Et),ot="#e2432f";for(let xt of[-1,1])_t(new gn(.24,.3,5.6,14,8),ot,ht(xt*2.4,2.8,0,0,0,xt*.035)),_t(Ve(.36,.4,.5,14),"#2b2230",ht(xt*2.47,.25,0));_t(new en(6,.32,.34,10,1,1),ot,ht(0,4.4,0)),_t(new en(7,.4,.5,12,1,1),ot,ht(0,5.55,0)),_t(new en(7.4,.2,.62,12,1,1),"#2b2230",ht(0,5.84,0)),_t(jt(.8,.95,.16,.04),"#ffd76a",ht(0,4.98,.2),{glow:.12})})(-11.4,-19,.36,1.3),r(-10,2.4,-15.6,3.6,11);for(let[Z,et]of Pm){let q=ht(Z,bn,et),it=(vt,_t,ot,xt)=>e.add(vt,_t,q.clone().multiply(ot),xt);it(jt(.7,.18,.7,.05),"#8f8a98",ht(0,.09,0)),it(Ve(.13,.17,1,10),"#9a95a4",ht(0,.66,0)),it(jt(.56,.12,.56,.04),"#9a95a4",ht(0,1.2,0)),it(jt(.42,.42,.42,.04),"#ffdf9a",ht(0,1.46,0),{glow:1.1}),it(new Vs(.56,.36,4),"#8f8a98",ht(0,1.84,0,0,Math.PI/4)),r(Z,bn+1.5,et,1.7,3.4),i.push({p:[Z,bn+1.48,et],c:16752714,k:.36,s:2.6})}for(let[Z,et,q]of[[-15.4,-11.2,1.35],[13.2,-14,1.4],[6.6,-17.6,1.2],[-3.2,-17.4,1.15],[18.4,-8,1.4],[-17,7.4,1.4],[-17.6,-4.6,1.3],[-12.2,13.4,1.3],[20,-16.6,1.8],[-24,-14,1.9]]){let it=(vt,_t,ot,xt)=>e.add(vt,_t,ht(Z,bn,et,0,Z,0,q).multiply(ot),xt);it(Ve(.2,.3,2.4,8),"#5a3a34",ht(0,1.2,0));for(let[vt,_t,ot,xt]of[[0,3.6,0,1.5],[-1,2.9,.3,1.1],[1,3,-.2,1.15],[.2,2.8,1,1],[0,2.9,-1,1]])it(Te(xt,3),"#5fae6c",ht(vt,_t,ot))}let E=[],O=[],N=(Z,et,q,it)=>{let vt=null,_t=it*4;for(let ot=0;ot<=_t;ot+=1){let xt=ot/_t,Mt=[Z[0]+(et[0]-Z[0])*xt,Z[1]+(et[1]-Z[1])*xt-4*q*xt*(1-xt),Z[2]+(et[2]-Z[2])*xt];vt&&O.push(...vt,...Mt),vt=Mt,ot%4===2&&E.push([Mt[0],Mt[1]-.36,Mt[2]])}};N([-19,5.4,-7.5],[-3.4,8.6,-8.6],1.5,11),N([-3.4,8.6,-8.6],[6,8.9,-8.8],1,7),N([6,8.9,-8.8],[20,5.2,-8],1.6,10),N([-8.6,8.6,-5.4],[-8.8,8.9,5],1.1,7),N([-8.8,8.9,5],[-8,5.4,19],1.6,10);let H=new No(new Me().setAttribute("position",new Kt(O,3)),new zr({color:1708068}));t.add(H);let G=new Ln(.33,12,9);G.scale(1,1.14,1);let U=[];{let Z=G.getAttribute("position");for(let et=0;et<Z.count;et+=1){let q=Z.getY(et)/.376,it=1.5-.75*Math.abs(q)+(Math.floor((q+1)*5)%2?.12:0);Math.abs(q)>.9?U.push(.03,.02,.03):U.push(it,it*(.86-.12*Math.abs(q)),it*(.62-.2*Math.abs(q)))}G.setAttribute("color",new Kt(U,3))}let z=new fi(G,new de({vertexColors:!0,toneMapped:!1}),E.length),X=["#ff4a30","#ffe2a0","#ff4a30","#ffb02e"];E.forEach((Z,et)=>{z.setMatrixAt(et,ht(...Z)),z.setColorAt(et,new Ot(X[et%4])),i.push({p:Z,c:et%2?16754768:16734762,k:.3,s:2.2})}),t.add(z),t.add(e.build());let Y=ir(i);t.add(Y);let $=[];[["#d9a06a","#3f7fd0"],["#f4efe6","#e2574c"],["#8fb8e0","#ffcf3f"],["#ffb7c0","#5cc3b8"],["#b8a08a","#8f5cd6"],["#a6d98a","#ff8fb5"],["#f0c060","#3f9c8f"]].forEach(([Z,et],q)=>{let it=new Gc;it.lamps.push({p:new B(1.5,2.4,3),k:1.7,r:8,c:Cm},{p:new B(-2,1.5,-3),k:1.2,r:7,c:new Ot(.5,.45,1)}),it.add(Te(.5,2),Z,ht(0,.62,0)),it.add(new gn(.5,.42,.34,18,2),et,ht(0,.42,0)),it.add(new gn(.515,.515,.1,18),"#fff3dc",ht(0,.56,0));for(let _t of[-1,1])q%3===1?it.add(Te(.13,1),Z,ht(_t*.17,1.28,0,0,0,-_t*.14,[.75,2.1,.6])):q%3===2?it.add(new Vs(.17,.32,8),Z,ht(_t*.28,1.12,0,0,0,-_t*.4)):it.add(Te(.16,1),Z,ht(_t*.33,1.02,0)),it.add(Te(.052,1),"#1a1010",ht(_t*.17,.72,.46)),it.add(Te(.07,1),"#ff8fa0",ht(_t*.3,.62,.39)),it.add(Te(.13,1),Z,ht(_t*.2,.12,.05,0,0,0,[1,.8,1.3]));let vt=it.build();vt.scale.setScalar(.95+q%3*.12),t.add(vt),$.push({m:vt,a:.9+q*.62,v:(q%2?1:-1)*(.045+q%3*.012),R:7.6+q%3*.75,ph:q})});let K=Array.from({length:6},()=>{let Z=Ku();return t.add(Z),{o:Z,wait:0,on:!1}}),ft=[[16765514,16739166],[16743088,16769262],[8051199,16777215],[10940538,16769126],[13215487,16752592],[16753978,16774064]],St=0,wt=new B;function At(Z,et,q,it=5,vt=0){let _t=K[St%K.length];wt.set(et,q,.5).unproject(Z).sub(Z.position).normalize(),_t.o.position.copy(Z.position).addScaledVector(wt,40);let[ot,xt]=ft[(St*5+1)%ft.length];_t.o.material.uniforms.a.value.set(ot),_t.o.material.uniforms.b.value.set(xt),_t.o.material.uniforms.R.value=it,_t.o.material.uniforms.u.value=-vt,_t.o.visible=!1,_t.on=!0,St+=1}let at=0,dt=new me;function Lt(Z,et){at+=Z,Y.material.uniforms.t.value=at,c.material.uniforms.t.value=at*.7,Y.material.uniforms.H.value=c.material.uniforms.H.value=et;for(let q of K){if(!q.on)continue;let it=q.o.material.uniforms;it.u.value+=Z,it.H.value=et,q.o.visible=it.u.value>0,it.u.value>2.1&&(q.on=!1,q.o.visible=!1)}for(let q of $){q.a+=q.v*Z,q.a>5&&(q.v=-Math.abs(q.v)),q.a<.75&&(q.v=Math.abs(q.v));let it=Math.PI*.36+q.a/5.2*Math.PI*1.15;q.m.position.set(Math.sin(it)*q.R*1.12,bn+Math.abs(Math.sin(at*5+q.ph))*.09,Math.cos(it)*q.R),q.m.rotation.set(0,it+(q.v>0?Math.PI/2:-Math.PI/2),Math.sin(at*5+q.ph)*.07),x.setMatrixAt(q.ph,dt.makeScale(1.7,1,1.5).setPosition(q.m.position.x,bn+.012,q.m.position.z))}x.instanceMatrix.needsUpdate=!0}return{group:t,update:Lt,burst:At,setKage:(Z,et,q,it)=>x.setMatrixAt(8+Z,dt.makeScale(it,1,it*.85).setPosition(et,it?bn+.012:-99,q))}}var Ju=[[-10.6,-5.2],[-6.4,-9.8],[-.6,-11.6],[5.4,-10.4],[10.4,-7.2],[-11.8,.4],[-10.2,6.2],[15.2,-10.8]],Pm=[[-3.6,-7.6],[4.9,-6.4],[-7.4,-3.2],[-7.2,3.4],[7.4,-3.4]];var mi=Uint8Array,oo=Uint16Array,wM=Int32Array,Dm=new mi([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Nm=new mi([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),AM=new mi([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Um=function(n,t){for(var e=new oo(31),i=0;i<31;++i)e[i]=t+=1<<n[i-1];for(var s=new wM(e[30]),i=1;i<30;++i)for(var r=e[i];r<e[i+1];++r)s[r]=r-e[i]<<5|i;return{b:e,r:s}},Fm=Um(Dm,2),Om=Fm.b,RM=Fm.r;Om[28]=258,RM[258]=28;var Bm=Um(Nm,0),CM=Bm.b,N2=Bm.r,tf=new oo(32768);for(Ce=0;Ce<32768;++Ce)ls=(Ce&43690)>>1|(Ce&21845)<<1,ls=(ls&52428)>>2|(ls&13107)<<2,ls=(ls&61680)>>4|(ls&3855)<<4,tf[Ce]=((ls&65280)>>8|(ls&255)<<8)>>1;var ls,Ce,ga=(function(n,t,e){for(var i=n.length,s=0,r=new oo(t);s<i;++s)n[s]&&++r[n[s]-1];var o=new oo(t);for(s=1;s<t;++s)o[s]=o[s-1]+r[s-1]<<1;var a;if(e){a=new oo(1<<t);var l=15-t;for(s=0;s<i;++s)if(n[s])for(var c=s<<4|n[s],h=t-n[s],u=o[n[s]-1]++<<h,f=u|(1<<h)-1;u<=f;++u)a[tf[u]>>l]=c}else for(a=new oo(i),s=0;s<i;++s)n[s]&&(a[s]=tf[o[n[s]-1]++]>>15-n[s]);return a}),xa=new mi(288);for(Ce=0;Ce<144;++Ce)xa[Ce]=8;var Ce;for(Ce=144;Ce<256;++Ce)xa[Ce]=9;var Ce;for(Ce=256;Ce<280;++Ce)xa[Ce]=7;var Ce;for(Ce=280;Ce<288;++Ce)xa[Ce]=8;var Ce,km=new mi(32);for(Ce=0;Ce<32;++Ce)km[Ce]=5;var Ce;var IM=ga(xa,9,1);var PM=ga(km,5,1),ju=function(n){for(var t=n[0],e=1;e<n.length;++e)n[e]>t&&(t=n[e]);return t},Ri=function(n,t,e){var i=t/8|0;return(n[i]|n[i+1]<<8)>>(t&7)&e},Qu=function(n,t){var e=t/8|0;return(n[e]|n[e+1]<<8|n[e+2]<<16)>>(t&7)},LM=function(n){return(n+7)/8|0},DM=function(n,t,e){return(t==null||t<0)&&(t=0),(e==null||e>n.length)&&(e=n.length),new mi(n.subarray(t,e))};var NM=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],Ci=function(n,t,e){var i=new Error(t||NM[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,Ci),!e)throw i;return i},UM=function(n,t,e,i){var s=n.length,r=i?i.length:0,o=s*8,a=!e,l=t.i,c=a||l!=2,h=t.f||0,u=t.p||0,f=t.b||0,d=t.l,m=t.d,S=t.m,v=t.n;if(!s||h&&!d)return a?new mi(0):e.subarray(0,t.b||0);a&&(e=new mi(s*3));var x=function(it){var vt=e.length;if(it>vt){var _t=new mi(Math.max(vt*2,it));_t.set(e),e=_t}};do{if(!d){h=Ri(n,u,1);var _=Ri(n,u+1,3);if(u+=3,_)if(_==1)d=IM,m=PM,S=9,v=5;else if(_==2){var M=Ri(n,u,31)+257,p=Ri(n,u+10,15)+4,E=M+Ri(n,u+5,31)+1;u+=14;for(var O=new mi(E),N=new mi(19),H=0;H<p;++H)N[AM[H]]=Ri(n,u+H*3,7);u+=p*3;for(var G=ju(N),U=(1<<G)-1,z=ga(N,G,1),H=0;H<E;){var X=z[Ri(n,u,U)];u+=X&15;var R=X>>4;if(R<16)O[H++]=R;else{var Y=0,$=0;for(R==16?($=3+Ri(n,u,3),u+=2,Y=O[H-1]):R==17?($=3+Ri(n,u,7),u+=3):R==18&&($=11+Ri(n,u,127),u+=7);$--;)O[H++]=Y}}var Q=O.subarray(0,M),K=O.subarray(M);S=ju(Q),v=ju(K),d=ga(Q,S,1),m=ga(K,v,1)}else Ci(1);else{var R=LM(u)+4,A=n[R-4]|n[R-3]<<8,L=R+A;if(L>s){l&&Ci(0);break}c&&x(f+A),e.set(n.subarray(R,Math.min(L,R+e.length-f)),f),t.b=f+=A,t.p=u=L*8,t.f=h;continue}if(u>o){l&&Ci(0);break}}c&&x(f+131072);for(var ft=(1<<S)-1,St=(1<<v)-1,wt=u;;wt=u){var Y=d[Qu(n,u)&ft],At=Y>>4;if(u+=Y&15,u>o){l&&Ci(0);break}if(Y||Ci(2),At<256)e[f++]=At;else if(At==256){wt=u,d=null;break}else{var at=At-254;if(At>264){var H=At-257,dt=Dm[H];at=Ri(n,u,(1<<dt)-1)+Om[H],u+=dt}var Lt=m[Qu(n,u)&St],Ut=Lt>>4;Lt||Ci(3),u+=Lt&15;var K=CM[Ut];if(Ut>3){var dt=Nm[Ut];K+=Qu(n,u)&(1<<dt)-1,u+=dt}if(u>o){l&&Ci(0);break}c&&x(f+131072);var Z=f+at;if(f<K){var et=r-K,q=Math.min(K,Z);for(et+f<0&&Ci(3);f<q;++f)e[f]=i[et+f]}for(;f<Z;++f)e[f]=e[f-K]}}t.l=d,t.p=wt,t.b=f,t.f=h,d&&(h=1,t.m=S,t.d=m,t.n=v)}while(!h&&(c||f<e.length));return f!=e.length&&a?DM(e,0,f):e.subarray(0,f)};var FM=new mi(0);var OM=function(n,t){return((n[0]&15)!=8||n[0]>>4>7||(n[0]<<8|n[1])%31)&&Ci(6,"invalid zlib data"),(n[1]>>5&1)==+!t&&Ci(6,"invalid zlib data: "+(n[1]&32?"need":"unexpected")+" dictionary"),(n[1]>>3&4)+2};function zm(n,t){return UM(n.subarray(OM(n,t&&t.dictionary),-4),{i:2},t&&t.out,t&&t.dictionary)}var BM=typeof TextDecoder<"u"&&new TextDecoder,kM=0;try{BM.decode(FM,{stream:!0}),kM=1}catch{}var Vc=new Map;function Hm(n){if(!Vc.has(n)){let t=new AbortController,e=setTimeout(()=>t.abort(),6e4),i=fetch(n,{signal:t.signal}).then(s=>{if(!s.ok)throw new Error(`${n} ${s.status}`);return s.arrayBuffer()}).finally(()=>clearTimeout(e)).then(s=>{let r=new DataView(s).getUint32(4,!0),o=JSON.parse(new TextDecoder().decode(new Uint8Array(s,8,r)));return{buf:s,base:8+r,head:o,url:n}});i.catch(()=>Vc.delete(n)),Vc.set(n,i)}return Vc.get(n)}function Gm(n,t){let e=n.head[t];if(!e)return null;let i=n.base+e.o,s=zm(new Uint8Array(n.buf,i,e.z)),r=e.v,o=(e.s||1.25)/32767,a=0,l=d=>{let m=d?new Int8Array(r):new Uint8Array(r),S=0;for(let v=0;v<r;v+=1)m[v]=S+=s[a+v];return a+=r,m},c=(d,m)=>{let S=m?new Int16Array(d):new Uint16Array(d),v=0;for(let x=0;x<d;x+=1)S[x]=v+=s[a+x]|s[a+d+x]<<8;return a+=d*2,S},h=(d,m,S)=>{let v=new Float32Array(r*m);return d.forEach((x,_)=>{for(let R=0;R<r;R+=1)v[R*m+_]=S(x[R])}),new $e(v,m)},u=new Me;u.setAttribute("position",h([c(r,!0),c(r,!0),c(r,!0)],3,d=>d*o)),u.setAttribute("normal",h([l(!0),l(!0),l(!0)],3,d=>d/127)),e.c&&u.setAttribute("color",h([l(),l(),l()],3,d=>zM[d])),u.setAttribute("uv",h([c(r,e.c),c(r,e.c)],2,d=>d*(e.c?o:1/65535))),u.setIndex(new $e(c(e.t*3),1)),u.userData.hull=e.h*3;let f=e.w?new Uint8Array(n.buf,i+e.z,e.w):null;return{geometry:u,image:f,size:e.b}}var zM=Float32Array.from({length:256},(n,t)=>new Ot().setRGB(t/255,0,0,Ye).r);async function Vm(n){let t=URL.createObjectURL(new Blob([n],{type:"image/webp"}));try{let e=await new qs().loadAsync(t);return e.colorSpace=Ye,e.anisotropy=4,e}finally{URL.revokeObjectURL(t)}}var va=null;function HM(){return va||(va=new qr({vertexColors:!0,roughness:.92,metalness:0,sheen:.8,sheenRoughness:.55,sheenColor:16777215,bumpMap:Mm(),bumpScale:.6}),va.onBeforeCompile=n=>{n.fragmentShader=n.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
	totalEmissiveRadiance += vColor.rgb * 0.12;`).replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
	material.sheenColor *= mix(vColor.rgb, vec3(1.0), 0.55) * step(0.15, max(vColor.r, max(vColor.g, vColor.b)));`)},va)}var GM=n=>new Je({map:n,emissiveMap:n,emissive:16777215,emissiveIntensity:.34,roughness:.92,metalness:0});function VM(n,t){let e=n.userData.hull??1/0,i=n.userData.fuchi||n;i===n&&e<(n.index?n.index.count:1/0)&&(i=n.userData.fuchi=new Me,i.setAttribute("position",n.getAttribute("position")),i.setAttribute("normal",n.getAttribute("normal")),i.setIndex(n.index),i.setDrawRange(0,e),i.boundingSphere=n.boundingSphere);let s=new $t(i,io(t));return s.name="outline",s.renderOrder=-1,s}var sf="?v=bde8edf2",nf={};for(let n of ye)for(let t of n.balls)n.capsule||(nf[t.id]=n.id);var Ps=new Map,Wc=new Map;async function WM(n){if(n.startsWith("cap-"))return qM(n);if(!nf[n])return YM(n);let t=Gm(await Hm(`rittai/${nf[n]}.kumi${sf}`),n);if(!t)throw new Error(`\u666F\u54C1\u304C \u7BB1\u306B \u306A\u3044\uFF1A${n}`);let e=t.geometry;e.computeBoundingBox(),e.computeBoundingSphere();let i=t.image?await Vm(t.image):null;return{geometry:e,material:i?GM(i):HM(),tex:i}}async function cs(n,t){let e=0;for(let i of new Set(n)){if(!Ps.has(i)){Wc.has(i)||Wc.set(i,WM(i).then(r=>{Ps.set(i,r)}).finally(()=>Wc.delete(i)));let s=performance.now();await Wc.get(i),performance.now()-s>6&&await new Promise(r=>setTimeout(r,0))}e+=1,t&&t(e)}}var ao=n=>Ps.has(n);function rf(n){for(let[t,e]of Ps)n.has(t)||((e.parts||[e]).forEach(i=>{i.geometry.userData.fuchi&&i.geometry.userData.fuchi.dispose(),i.geometry.dispose()}),e.tex&&(e.tex.dispose(),e.material.dispose()),Ps.delete(t))}var Wm=()=>Ps.size,XM=n=>(nh[n]||mn[n]||{r:.5}).r;function of(n){let t=Ps.get(n);return t.box||(t.box=t.parts?t.parts.reduce((e,i)=>e.union(i.geometry.boundingBox),new Hn):t.geometry.boundingBox.clone()),t.box}function qc(n,{size:t=XM(n)*.97,thick:e=.012,shadow:i=!0}={}){let s=Ps.get(n),r=new De,o=new De;if(r.add(o),r.userData.spin=o,r.userData.kind=n,!s)return r;for(let a of s.parts||[s]){let l=new $t(a.geometry,a.material);l.castShadow=i&&!a.clear,a.clear&&(l.renderOrder=3),e&&!a.plain&&l.add(VM(a.geometry,e)),a.name&&(r.userData[a.name]=l),o.add(l)}return o.scale.setScalar(t),r}function Ls(n,{fit:t=1,stand:e=!1,thick:i=.012,shadow:s=!0}={}){let r=qc(n,{size:1,thick:i,shadow:s}),o=of(n),a=o.getCenter(new B),l=o.getSize(new B),c=t/Math.max(l.x,l.y,l.z*.85),{spin:h}=r.userData;return h.scale.setScalar(c),h.position.set(-a.x*c,(e?-o.min.y:-a.y)*c,-a.z*c),r.userData.size=l.multiplyScalar(c),r}var Xc=null;function qM(n){if(!Xc){let s=S=>new Ln(1,30,12,0,Math.PI*2,S,Math.PI/2),r=s(Math.PI/2).toNonIndexed(),o=new Qn(1,30).rotateX(-Math.PI/2).toNonIndexed(),a=ws([r,o]),l=new gn(1.035,1.035,.13,30,1,!0),c=s(0),h=new Xs(.52,3);h.translate(0,.1,0);for(let S of[a,l,c,h])S.computeBoundingBox(),S.computeBoundingSphere();let u=document.createElement("canvas");u.width=256,u.height=128;let f=u.getContext("2d"),d=f.createLinearGradient(0,0,0,128);d.addColorStop(0,"#fff6c8"),d.addColorStop(1,"#ffc94a"),f.fillStyle=d,f.fillRect(0,0,256,128),f.fillStyle="#ff6b5e",f.font='900 64px "Zen Maru", "Hiragino Maru Gothic ProN", sans-serif',f.textAlign="center";for(let S of[64,192])f.fillText("\uFF1F",S,88);let m=new es(u);m.colorSpace=Ye,Xc={lower:a,band:l,upper:c,core:h,coreMat:new Je({map:m,emissiveMap:m,emissive:16777215,emissiveIntensity:.75,roughness:.6}),clear:Sn({color:16055295,transparent:!0,opacity:1,roughness:.05,depthWrite:!1})},Xc.clear.onBeforeCompile=S=>{S.fragmentShader=S.fragmentShader.replace("#include <opaque_fragment>",`diffuseColor.a = mix(0.1, 0.78, pow(1.0 - abs(dot(normal, normalize(vViewPosition))), 2.2));
#include <opaque_fragment>`)}}let t=Xc,e=Sn({color:nh[n].color,roughness:.28}),i=s=>s.clone();return{parts:[{geometry:i(t.lower),material:e,name:"lower"},{geometry:i(t.band),material:e,plain:!0,name:"band"},{geometry:i(t.core),material:t.coreMat,plain:!0,name:"core"},{geometry:i(t.upper),material:t.clear,plain:!0,clear:!0,name:"upper"}].map(s=>(s.geometry.computeBoundingBox(),s.geometry.computeBoundingSphere(),s))}}var ef=null;async function YM(n){if(!ef){let o=(u,f,d)=>{let m=new xn;return m.moveTo(-u+d,-f),m.lineTo(u-d,-f),m.quadraticCurveTo(u,-f,u,-f+d),m.lineTo(u,f-d),m.quadraticCurveTo(u,f,u-d,f),m.lineTo(-u+d,f),m.quadraticCurveTo(-u,f,-u,f-d),m.lineTo(-u,-f+d),m.quadraticCurveTo(-u,-f,-u+d,-f),m},a=new ys(o(.92,.92,.22),{depth:.1,bevelEnabled:!0,bevelThickness:.025,bevelSize:.025,bevelSegments:2,curveSegments:6});a.translate(0,.08,-.05);let l=new ys(o(.62,.3,.14),{depth:.09,bevelEnabled:!0,bevelThickness:.02,bevelSize:.02,bevelSegments:2,curveSegments:6});l.rotateX(-Math.PI/2),l.translate(0,-1.02,0);let c=new Se(1.62,1.62);c.translate(0,.08,.082);let h=new Se(1.62,1.62);h.rotateY(Math.PI),h.translate(0,.08,-.082),ef={body:a,foot:l,front:c,back:h,white:Sn({color:16777215,roughness:.22}),gold:Sn({color:16766826,roughness:.25})}}let t=mn[n],e=await new qs().loadAsync(t.img).catch(()=>null);e&&(e.colorSpace=Ye,e.anisotropy=4);let i=e?new de({map:e,transparent:!0,alphaTest:.02}):new de({color:16771488}),s=ef,r=t.rare?s.gold:s.white;return{tex:e||void 0,material:i,parts:[{geometry:s.body.clone(),material:r},{geometry:s.foot.clone(),material:r},{geometry:s.front.clone(),material:i,plain:!0,clear:!0},{geometry:s.back.clone(),material:i,plain:!0,clear:!0}].map(o=>(o.geometry.computeBoundingBox(),o.geometry.computeBoundingSphere(),o))}}var Yc=n=>1-(1-n)**3,hs=n=>Math.min(1,Math.max(0,n)),ZM=new B(0,1,0);function Xm(n,t){let e=new $t(new Se(60,60),new de({color:1313324,transparent:!0,opacity:0,depthWrite:!1}));e.renderOrder=20;let i=new $t(new Se(1,1),new nn({transparent:!0,depthWrite:!1,blending:Ei,uniforms:{t:{value:0},a:{value:0},c:{value:new Ot(16763226)},hue:{value:0}},vertexShader:"varying vec2 q; void main(){ q = uv * 2. - 1.; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`uniform float t, a, hue; uniform vec3 c; varying vec2 q;
        void main(){ float r = length(q); float th = atan(q.y, q.x); float s = smoothstep(-.15, .35, sin(th * 12. + t * .55)) * .62 + smoothstep(.0, .6, sin(th * 7. - t * .8)) * .3;
          vec3 k = mix(c, .6 + .5 * cos(6.283 * (th / 6.283 + t * .12 + vec3(0., .33, .67))), hue);
          float f = smoothstep(1., .25, r) * (s + .35) + exp(-r * r * 9.) * .8; gl_FragColor = vec4(k * f * a, 1.); }`}));i.renderOrder=21,n.add(e,i),e.visible=i.visible=!1;let s=130,r=new fi(new Se(.11,.07),new de({side:sn,toneMapped:!1}),s);r.frustumCulled=!1,r.renderOrder=30;let o=[],a=["#ff7a6b","#ffd24a","#5cd3c0","#7ad9ff","#ffffff","#ff9fd0","#a6ee70"].map(U=>new Ot(U));for(let U=0;U<s;U+=1)o.push({p:new B,v:new B,r:new B,life:0,s:1}),r.setColorAt(U,a[U%a.length]),r.setMatrixAt(U,ht(0,-99,0));r.visible=!1,n.add(r);let l=new zn,c=new ln,h=new me,u=new B,f=new B,d=new B,m=new B,S=()=>{t.updateMatrixWorld(),t.matrixWorld.extractBasis(d,m,f),f.negate()};function v(U,z,X,Y=s,$=1){S();for(let Q=0;Q<Y;Q+=1){let K=o[Q],ft=Q/Y*Math.PI*2*7.3,St=.5+Q*37%50/50;K.p.copy(t.position).addScaledVector(f,U).addScaledVector(d,z).addScaledVector(m,X),K.v.copy(d).multiplyScalar(Math.cos(ft)*3.1*St*$).addScaledVector(m,(2+Math.sin(ft)*2.1)*St*$).addScaledVector(f,(Q*13%20/10-1.25)*$),K.r.set(Q,Q*2,Q*3),K.life=2.6+Q%9*.13,K.s=.7+Q*7%10/14}r.visible=!0}function x(U){if(!r.visible)return;let z=!1;for(let X=0;X<s;X+=1){let Y=o[X];if(Y.life<=0)continue;Y.life-=U,z=!0,Y.v.multiplyScalar(1-Math.min(.9,U*1.9)),Y.v.y-=2.3*U,Y.p.addScaledVector(Y.v,U),Y.r.x+=U*(4+X%5),Y.r.y+=U*(3+X%7),l.set(Y.r.x,Y.r.y,Y.r.z);let $=Y.life>0?Y.s*Math.min(1,Y.life*3):0;h.compose(Y.p,c.setFromEuler(l),u.set($,$,$)),r.setMatrixAt(X,h)}r.instanceMatrix.needsUpdate=!0,z||(r.visible=!1)}let _=null,R=new B,A=new B,L=(U,z,X)=>(U-(z-1)/2)*X;function M(U,{m:z,quick:X=!1,rare:Y=!1,onCue:$=()=>{}}={}){p();let Q=U.length,K=Q===1?1.3:Q===2?1.02:.92;return _={t:0,list:U,n:Q,fit:K,gap:K*1.18,m:z,quick:X,rare:Y,onCue:$,cues:new Set,things:[],yaw:-.25,vy:0,tilt:.06,drag:!1,done:!1,floor:Y?1:0},U.forEach((ft,St)=>{let wt=ft.kind!==ft.item,At=Ls(ft.kind,{fit:K}),at=new De;at.add(At),at.visible=!1,n.add(at),_.things.push({root:at,g:At,cap:wt,item:ft.item,i:St,inner:null,sy:1,sv:0})}),_}function p(){if(_){for(let U of _.things)n.remove(U.root);_.m&&(_.m.flap.rotation.x=0,_.m.doorLight.material.opacity=0),e.visible=i.visible=!1,_=null}}let E=U=>{_.cues.has(U)||(_.cues.add(U),_.onCue(U))},O=()=>_.quick?{a:.12,b:.5,c:.95}:{a:.3,b:.95,c:1.55};function N(U,z){let{b:X}=O(),Y=_.t,$=Math.tan(t.fov*Math.PI/360);if(Y<X-.06){let Q=Math.max(4.4,2.7/(2*$*U));z.pos.set(Is.x+.75,-.15,ce+Q),z.look.set(Is.x+.16,-.72,ce)}else{let Q=H(U)+3.4;z.pos.set(-.7,.75,ce+Q),z.look.set(-.55,.62,ce)}return z.speed=Y<X?9:7,z}function H(U){let z=Math.tan(t.fov*Math.PI/360),X=_.n===1?_.fit*1.25:_.gap*_.n;return Math.max(_.fit/(.4*2*z),X/(.8*2*z*U))}function G(U,z,X=0){if(x(U),!_)return;_.t+=U;let Y=_.t,{a:$,b:Q,c:K}=O();S();let ft=H(z);if(_.m){let At=hs((Y-$)/.14)*(1-hs((Y-Q)/.35));_.m.flap.rotation.x=-1.25*At+(Y>Q+.3?Math.sin((Y-Q)*22)*.22*Math.exp(-(Y-Q-.3)*6):0),_.m.doorLight.material.opacity=.75*hs(Y/.25)*(1-hs((Y-Q)/.5))}Y>$&&E("door"),Y>$+.12&&E("roll"),Y>Q&&E("jump"),Y>K&&E("land"),_.vy*=1-Math.min(1,U*2.4),_.drag||(_.yaw+=(_.vy+(Y>K+.4?.55:0))*U);for(let At of _.things){let at=At.i*.09,{root:dt,g:Lt}=At,Ut=L(At.i,_.n,_.gap);if(R.copy(t.position).addScaledVector(f,ft).addScaledVector(d,Ut).addScaledVector(m,X*ft),dt.visible=Y>$,Y<Q+at){let Z=hs((Y-$)/(Q-$)),et=Yc(Z);dt.position.set(Is.x+L(At.i,_.n,.62)*et,-1.18+Math.abs(Math.sin(Z*Math.PI*1.5))*.24*(1-Z*.4),ce-1.25+et*2.25),dt.rotation.set((1-et)*-7,0,0),dt.scale.setScalar(.72)}else if(Y<K+at){let Z=hs((Y-Q-at)/(K-Q)),et=Yc(Z);A.set(Is.x+L(At.i,_.n,.62),-1.18,ce+1),dt.position.lerpVectors(A,R,et),dt.position.y+=Math.sin(Z*Math.PI)*1.1,dt.quaternion.slerpQuaternions(c.setFromAxisAngle(ZM,0),t.quaternion,et),dt.rotateY(_.yaw+(1-et)*9.4),dt.scale.setScalar(.72+.28*et+Math.sin(Z*Math.PI)*.1),At.sv=-5.2}else{let Z=Y-K-at;if(At.sv+=(-240*(At.sy-1)-11*At.sv)*U,At.sy=Math.min(1.5,Math.max(.55,At.sy+At.sv*U)),dt.position.copy(R).addScaledVector(m,Math.sin(Z*2.1)*.035*ft*.25),dt.quaternion.copy(t.quaternion),dt.rotateX(_.tilt),dt.rotateY(_.yaw),dt.scale.set(1+(1-At.sy)*.55,At.sy,1+(1-At.sy)*.55),At.cap&&!At.inner){let et=hs(Z/.75);dt.rotateZ(Math.sin(Z*34)*.16*et);let q=ao(At.item);if(Z>.8&&(q||Z>8)){E(`open${At.i}`);let it=q?Ls(At.item,{fit:_.fit*1.02}):new De;it.scale.setScalar(.01),dt.add(it),At.inner=it,At.openAt=Y,_.yaw=-.35}}if(At.inner){let et=Y-At.openAt,q=hs(et/.5),it=1+1.6*(q-1)**3+.6*(q-1)**2;At.inner.scale.setScalar(Math.max(.01,it));let vt=Lt.userData.upper,_t=Lt.userData.lower;vt&&(Lt.userData.core.visible=!1,vt.position.y=Yc(q)*2.6,_t.position.y=Lt.userData.band.position.y=-Yc(q)*2.4,Lt.visible=q<.92,Lt.scale.setScalar(1-q*.55))}}}let St=hs((Y-Q)/(K-Q));e.visible=i.visible=St>0,e.position.copy(t.position).addScaledVector(f,ft+1.5),e.quaternion.copy(t.quaternion),e.material.opacity=.6*St,i.position.copy(t.position).addScaledVector(f,ft+1.2).addScaledVector(m,X*(ft+1.2)),i.quaternion.copy(t.quaternion),i.scale.setScalar(ft*.98*(.6+.4*St)),i.material.uniforms.t.value=Y,i.material.uniforms.a.value=.62*St,i.material.uniforms.hue.value=_.floor;let wt=_.things.every(At=>!At.cap||At.inner&&Y-At.openAt>.35);!_.done&&Y>K+.18&&wt&&(_.done=!0,E("ready"))}return{start:M,stop:p,update:G,pose:N,confetti:v,get on(){return!!_},get far(){return _&&_.t>O().b},skip:()=>{_&&_.t<O().c&&(_.t=O().c-.05)},turn:(U,z,X)=>{_&&(_.drag=X,_.yaw+=U,_.tilt=Math.min(.9,Math.max(-.7,_.tilt+z)),U&&(_.vy=Math.max(-6,Math.min(6,U*45))))}}}function qm(n){let t=new Uc({antialias:!0,powerPreference:"high-performance"});t.toneMapping=Kr,t.shadowMap.enabled=!0,t.shadowMap.type=Xl,n.appendChild(t.domElement),Sm(t);let e=new ts,i=new Mn(34,1,.3,160);e.add(new Ys(16774374,9404326,1.25));let s=new bi(16774111,2.05);s.position.set(1.8,11,5.6),s.target.position.set(0,1,0),s.castShadow=!0,s.shadow.mapSize.set(1024,1024),s.shadow.normalBias=.03,s.shadow.radius=5,Object.assign(s.shadow.camera,{left:-4.2,right:4.2,top:4.6,bottom:-4.2,near:1,far:18});let r=new bi(16773346,.95),o=new bi(16752494,.9);o.position.set(-7,5,-7),e.add(s,s.target,r,o);let a=Lm(e),l=Xm(e,i),c=new Map,h=null,u=null,f=null,d=.2,m=0;async function S(g,C){let b=m+=1;return await cs(g.balls.map(P=>P.id),C),b!==m?!1:(v(),h&&(e.remove(h.group),h.dispose()),f&&(f=null),u=g,h=Rm(u),e.add(h.group),d=u.mode==="tako"?.5:u.mode==="push"?.3:u.mode==="hook"?.2:.23,rf(new Set([...u.balls.map(P=>P.id),...x.map(P=>P.kind)])),!0)}function v(){for(let g of c.values())e.remove(g.g),g.own.forEach(C=>C.geometry.dispose());c.clear()}let x=[],_=[[-4.7,1.9],[4.75,1.3],[-5.5,.2],[5.6,-.3],[-4.5,3.5],[4.8,3.1]],R="";async function A(g){let C=g.slice(0,_.length);if(C.join()===R)return;R=C.join();let b=R;try{await cs(C)}catch{return}if(b===R){x.forEach(P=>e.remove(P.g)),x.length=0,C.forEach((P,k)=>{let T=Ls(P,{fit:1.25,stand:!0,shadow:!1});T.position.set(_[k][0],bn+.02,_[k][1]),T.rotation.y=Math.atan2(-_[k][0]*.5,9),e.add(T),x.push({kind:P,g:T,ph:k*1.3,y:T.position.y,ry:T.rotation.y}),a.setKage(k,_[k][0],_[k][1],1.6)});for(let P=C.length;P<_.length;P+=1)a.setKage(P,0,0,0)}}let L=Sn({color:16762938,roughness:.25,metalness:.6,envMapIntensity:1.2}),M=new de({color:16773072});function p(g,C,b){let P=of(C),k=b*.97,T=(P.max.y-P.min.y)*k,{spin:w}=g.g.userData,F=P.max.y*k;if(u.mode==="hook"){let D=-.51-P.min.y*k;w.position.y=D,F+=D}g.half=T/2;let j=new $t(new ei(.15,.036,9,22),L);j.position.y=hr+.02,j.add(new $t(j.geometry,io(.012))),g.g.add(j),g.own.push(j);let lt=hr-.13-F;if(lt>.02){let D=new $t(new gn(.02,.02,lt+.06,6),L);D.position.y=F+lt/2,g.g.add(D),g.own.push(D)}if(u.mode==="cut"){let D=fe-2.4,W=new $t(new gn(.014,.014,D,6),M);W.geometry.translate(0,D/2,0),W.position.y=hr+.16,g.g.add(W),g.own.push(W),g.string=W}}function E(g,C){let b=qc(g.kind),P=lh(g.id*7919),k={g:b,own:[],s:0,sv:0,pvx:g.vx,pvy:g.vy,ax:0,az:0,wx:0,wz:0,tag:u.mode==="hook"||u.mode==="cut",hop:1,from:new B,born:C?1:0,x:g.x,y:g.y,z:g.z};return k.tag?p(k,g.kind,g.r):u.mode!=="tako"&&b.userData.spin.rotation.set((P()-.5)*1.1,(P()-.5)*2.2,(P()-.5)*1.1),e.add(b),c.set(g.id,k),k}let O=0,N=0,H=0,G=0,U=1,z=1,X=1,Y=Math.min(window.devicePixelRatio||1,2),$="title",Q={top:60,bottom:20},K=new B(0,6,24),ft=new B(0,2,0),St={pos:new B,look:new B,speed:5},wt=0,At=0;function at(){z=n.clientWidth||window.innerWidth,X=n.clientHeight||window.innerHeight,t.setPixelRatio(Y),t.setSize(z,X),U=z/X,i.aspect=U,i.updateProjectionMatrix()}window.addEventListener("resize",at),at();let dt=new B,Lt=new B,Ut=new B,Z=new B(0,1,0);function et(g){let C=Math.tan(i.fov*Math.PI/360),b=$==="title",P=U<.9,k=O+(b?Math.sin(G*.22)*.3:0),T=Math.atan(b?d*.7:d);Ut.set(-Math.sin(k)*Math.cos(T),-Math.sin(T),-Math.cos(k)*Math.cos(T)),dt.crossVectors(Ut,Z).normalize(),Lt.crossVectors(dt,Ut);let w=P||b?-1.98:-1.3,F=u&&u.mode==="tako",j=Re+(P?.08:.35),lt=ce+.35,D=[];for(let Be of[-1,1])for(let Bn of[-1,1])D.push([Be*j,w,Bn*lt],[Be*j,F?fe:fe+.98,Bn*lt]),F&&D.push([Be*2.9,fe+1.1,-ce-.1]);let W=1-2*Q.top/X,st=1-2*Q.bottom/X,yt=C*U*(b&&!P?.96:.995),Ct=1-2*(Q.left||0)/z,Nt=D.map(([Be,Bn,we])=>[Be*dt.x+Bn*dt.y+we*dt.z,Be*Lt.x+Bn*Lt.y+we*Lt.z,Be*Ut.x+Bn*Ut.y+we*Ut.z]),Ft=6,It=90,ae=0,qt=0;for(let Be=0;Be<26;Be+=1){let Bn=(Ft+It)/2,we=-1e9,Qe=1e9,kn=-1e9,yn=1e9,qn=!0;for(let[Ze,_n,Yn]of Nt){let Tn=Bn+Yn;Tn<1&&(qn=!1),kn=Math.max(kn,Ze-Tn*yt),yn=Math.min(yn,Ze+Tn*yt*Ct),we=Math.max(we,_n-Tn*C*W),Qe=Math.min(Qe,_n+Tn*C*st)}qn&&we<=Qe&&kn<=yn?(It=Bn,ae=(we+Qe)/2,qt=(kn+yn)/2):Ft=Bn}let kt=g&&!b?g.x*.07:0,he=g&&!b?g.z*.07:0,Ne=It*(1-At*.05);St.look.copy(Lt).multiplyScalar(ae).addScaledVector(dt,qt+kt*Math.cos(k)-he*Math.sin(k)),St.pos.copy(St.look).addScaledVector(Ut,-Ne),St.look.addScaledVector(Ut,1),St.speed=5.5}let q=new ln,it=new B,vt=new B,_t=2;function ot(g,C){let b=g.slide;b.t=Math.min(1,b.t+C/b.T);let P=b.t*b.t*(3-2*b.t),k=b.x+(-2.15-b.x)*P,T=b.z+(1.35-b.z)*Math.min(1,P*1.25),w=Math.max(0,b.t-.72)/.28;return g.g.position.set(k,Hc(k)+b.r*.92-w*w*1.3,T),g.g.rotation.z+=C*4.5,g.g.rotation.x+=C*1.5,g.string&&(g.string.visible=!1),b.t<1}function xt(g,C){let b=new Set,P=c.size===0,k=g.claw;for(let T of g.balls){b.add(T.id);let w=c.get(T.id)||E(T,P),{g:F}=w,{spin:j}=F.userData;Math.hypot(T.x-w.x,T.z-w.z)>.5&&!T.held&&(w.from.copy(F.position),w.hop=0);let lt=T.vy-w.pvy;!T.held&&lt>1.1&&(w.sv-=Math.min(5,lt*.75)),T.held!==w.held&&(w.sv+=T.held?-3.2:2.4),w.held=T.held,w.pvy=T.vy,w.x=T.x,w.y=T.y,w.z=T.z,w.sv+=(-230*w.s-10.5*w.sv)*C,w.s=Math.min(.26,Math.max(-.3,w.s+w.sv*C)),w.born<1&&(w.born=Math.min(1,w.born+C*3.2));let D=w.born<1?1+1.9*(w.born-1)**3+.9*(w.born-1)**2:1;F.scale.set((1-w.s*.5)*D,(1+w.s)*D,(1-w.s*.5)*D);let W=T.y;if(u.pit&&!T.hang&&!w.slide&&W<Hc(T.x)+T.r&&(w.slide={t:0,x:T.x,z:T.z,r:T.r,T:.3+Math.abs(T.x+2.15)*.13}),w.slide){ot(w,C);continue}if(u.mode==="hook"&&!T.held&&!T.hang&&(W=Math.max(W,Zu(T.x,T.z)+.51)),F.position.set(T.x,W,T.z),w.hop<1&&(w.hop=Math.min(1,w.hop+C*2.4),F.position.lerpVectors(w.from,F.position,w.hop),F.position.y+=Math.sin(w.hop*Math.PI)*.9,w.hop===1&&(w.sv-=3)),T.held){let st=T.slipAt!==null&&T.slipAt!==void 0,yt=-k.vx*.1,Ct=k.vz*.1;w.wz+=(-46*(w.az-yt)-3.4*w.wz)*C,w.wx+=(-46*(w.ax-Ct)-3.4*w.wx)*C,w.az+=w.wz*C,w.ax+=w.wx*C;let Nt=w.tag?.62:.75,Ft=st?Math.sin(G*31+T.id)*.03:0;F.rotation.set(w.ax,0,w.az+Ft),F.position.x+=Math.sin(w.az)*Nt,F.position.z-=Math.sin(w.ax)*Nt,st&&(F.position.y-=.05+Math.abs(Math.sin(G*9))*.03)}else if(w.tag)if(w.string&&(w.string.visible=T.hang),T.hang){let st=u.mode==="cut"?Math.sin(G*1.5+T.id*1.7)*.05:0;F.rotation.set(0,u.mode==="cut"?Math.sin(G*.7+T.id*2.1)*.35:0,st),w.ax=w.az=0}else w.hop>=1&&(F.rotation.x+=C*(u.mode==="cut"?5:1.5));else{F.rotation.set(w.ax*=1-Math.min(1,C*8),0,w.az*=1-Math.min(1,C*8));let st=Math.hypot(T.vx,T.vz);u.mode==="tako"?g.tako.path?j.rotation.x+=C*9:j.rotation.set(.25,Math.sin(G*1.4)*.35,0):st>.02&&(it.set(T.vz,0,-T.vx).normalize(),q.setFromAxisAngle(it,st/T.r*C),j.quaternion.premultiply(q))}}for(let[T,w]of c)if(!b.has(T)){if(w.slide&&ot(w,C))continue;e.remove(w.g),w.own.forEach(F=>F.geometry.dispose()),c.delete(T)}}function Mt(g,C,b){let P=g.claw;h.bridge.position.z=P.z,h.trolley.position.set(P.x,h.railY,P.z),h.claw.position.set(P.x,P.y,P.z);let k=P.state==="move"||P.state==="carry"||P.state==="push",T=Math.min(1,C*9);h.claw.rotation.z+=((k?-P.vx*.05:0)-h.claw.rotation.z)*T,h.claw.rotation.x+=((k?P.vz*.05:0)-h.claw.rotation.x)*T;let w=h.railY-P.y-.34;h.cable.scale.y=Math.max(.05,w),h.cable.position.set(P.x,P.y+.4+w/2,P.z);let F=P.held.length?g.balls.find(W=>W.id===P.held[0]):null,j=P.held.length>1?.2:F?.12-(F.r-.42)*.9:-.12,lt=j+(.62-j)*P.open;for(let W of h.fingers)W.rotation.z=lt;for(let W of h.blades)W.rotation.z=W.userData.side*(.02+.32*P.open);_t-=C,_t<-.12&&(_t=1.6+Math.random()*3),vt.set(P.vx*.014,P.state==="move"?0:P.state==="carry"?.012:-.035,0);for(let W of h.eyes)W.p.position.x+=(vt.x-W.p.position.x)*T,W.p.position.y+=(vt.y-W.p.position.y)*T,W.e.scale.y=_t<0?.12:H>0?1.15:1;let D=P.state==="move"&&u.mode!=="cut"&&!l.on&&$==="play";if(h.aim.visible=h.beam.visible=D,D){let W=u.mode==="grab"?hh(g)-.27:u.mode==="hook"?Zu(P.x,P.z)+.04:.05,st=1+Math.sin(G*6)*.08;h.aim.position.set(P.x,W,P.z),h.aim.scale.setScalar(st);let yt=P.y-1.25-W;h.beam.scale.y=Math.max(.01,yt),h.beam.position.set(P.x,W+yt/2,P.z)}return h.stick&&(h.stick.rotation.z+=(-(b.x||0)*.42-h.stick.rotation.z)*Math.min(1,C*16),h.stick.rotation.x+=((b.y||0)*.42-h.stick.rotation.x)*Math.min(1,C*16)),h.buttons.forEach((W,st)=>{let yt=h.stick?b.grab:st?b.b2:b.b1;W.position.y+=((yt?-.075:0)-W.position.y)*Math.min(1,C*22)}),P}let Pt=0,Et=0,Rt=0,Bt=!1;function Vt(g){if(Bt||document.hidden||g>.25||(Pt+=g,Et+=1,Et<70))return;let C=Pt/Et*1e3;if(Pt=0,Et=0,Rt){if(C>Rt*.9){Y=Math.min(window.devicePixelRatio||1,2),Bt=!0,at();return}Rt=0}C>23&&Y>1&&(Rt=C,Y=Math.max(1,Y*.78),at())}function Xt(g){r.position.set(Math.sin(O)*12+2,4,Math.cos(O)*12),a.update(g,X*Y),t.render(e,i)}let ne=6;function V(g,C,b={},P=C){if(!h)return;G+=C,H=Math.max(0,H-C),xt(g,C);let k=Mt(g,C,b);g.tako&&h.tako&&(h.tako.show(g.tako.wins,G),g.tako.won?f&&(f.taken=!(f.g.visible=!1)):(!f||f.taken||f.kind!==g.tako.prize)&&(f&&h.group.remove(f.g),f={kind:g.tako.prize,g:Ls(g.tako.prize,{fit:1.12,stand:!0,shadow:!1}),t:0},f.g.position.copy(h.tako.spot).y-=.54,h.group.add(f.g)),f&&(f.t=Math.min(1,f.t+C*2.5),f.g.scale.setScalar(1+1.9*(f.t-1)**3+.9*(f.t-1)**2),f.g.rotation.y=Math.sin(G*1.1)*.6)),h.lights(G,H>0?"party":k.state==="move"?"wait":"play"),h.halo.material.uniforms.H.value=X*Y;for(let w of x){w.hop=Math.max(0,(w.hop||0)-C*1.7);let F=H>0?Math.abs(Math.sin(G*7+w.ph))*.5:w.hop?Math.abs(Math.sin(w.hop*Math.PI*2))*.62:0;w.g.position.y=w.y+F,w.g.rotation.y=w.ry+Math.sin(G*.8+w.ph)*.12,w.g.scale.y=1+Math.sin(G*2.2+w.ph)*.018-(H>0?Math.max(0,.12-F*.6):0)}ne-=C,ne<0&&(ne=9+Math.random()*9,l.on||a.burst(i,(Math.random()<.5?-1:1)*(U>1?.72:.3+Math.random()*.35),U>1?.42+Math.random()*.3:.66+Math.random()*.2,3.4)),O+=(N-O)*Math.min(1,C*5),At+=((["down","close","up","carry","push","snip","tako"].includes(k.state)?1:0)-At)*Math.min(1,C*3),l.on?l.pose(U,St):et(k);let T=1-Math.exp(-St.speed*C);K.lerp(St.pos,T),ft.lerp(St.look,T),i.position.copy(K),wt=Math.max(0,wt-C),wt&&(i.position.y+=Math.sin(G*60)*.03*wt),i.lookAt(ft),l.update(C,U,be),Xt(C),Vt(P)}let be=0;function Qt(g=!1){H=g?5:3.2,(U>1?[[-.7,.55],[.72,.6],[-.42,.82],[.4,.84],[-.86,.2],[.88,.25]]:[[-.5,.72],[.52,.78],[0,.88],[-.7,.5],[.72,.52],[.1,.62]]).slice(0,g?6:4).forEach(([b,P],k)=>a.burst(i,b,P,3.6+k%3,k*.24))}let tt=new B,rt=new Dt,nt=new Zs,mt=new Hn(new B(-3.9,bn,-3),new B(3.9,fe+1.2,3.1));function bt(g,C){for(let k of x){tt.set(k.g.position.x,k.g.position.y+.6,k.g.position.z);let T=tt.distanceTo(i.position);tt.project(i);let w=Math.max(30,.75/T/(2*Math.tan(i.fov*Math.PI/360))*X);if(Math.hypot((tt.x*.5+.5)*z-g,(-tt.y*.5+.5)*X-C)<w)return k.hop=1,{on:"naku",kind:k.kind}}rt.set(g/z*2-1,1-C/X*2),nt.setFromCamera(rt,i);let b=nt.ray.direction.y;return(b<0?(i.position.y-bn)/-b:999)<33||nt.ray.intersectsBox(mt)?null:(a.burst(i,rt.x,rt.y,3.2+Math.random()*1.6),{on:"hanabi"})}let y=()=>{};return t.domElement.addEventListener("webglcontextlost",g=>{g.preventDefault();try{let C=Number(sessionStorage.getItem("crane-lost")||0);if(Date.now()-C<3e4)return y();sessionStorage.setItem("crane-lost",String(Date.now()))}catch{}location.reload()}),{renderer:t,lost:g=>y=g,scene:e,camera:i,fest:a,sync:V,render:Xt,celebrate:Qt,tap:bt,setMachine:S,setGuests:A,resize:at,reveal:l,startReveal:(g,C)=>l.start(g,{m:h,...C}),prepare:cs,sweepAll:g=>rf(new Set([...u?u.balls.map(C=>C.id):[],...x.map(C=>C.kind),...g])),watch:Vt,setMode:g=>{$=g},setInset:g=>{Q=g},setLift:g=>{be=g},jump:()=>{wt=.35},snap:()=>{et(null),K.copy(St.pos),ft.copy(St.look)},setSide:g=>{N=g?Math.PI/2:0},toWorld:(g,C)=>({dx:g*Math.cos(N)-C*Math.sin(N),dz:-g*Math.sin(N)-C*Math.cos(N)}),info:()=>({...t.info.memory,calls:t.info.render.calls,tris:t.info.render.triangles,dpr:Y,stock:Wm(),plush:c.size}),get size(){return{W:z,H:X,aspect:U,dpr:Y}}}}var af="yume-yama-v1",ya="manmaru-crane-v1",lo={warm:1,main:2,extra:1,rika:1,shakai:1,plus:1,chest:1,more:2,moreMax:3,free:2,bank:20};function Ym(n=new Date){let t=e=>String(e).padStart(2,"0");return`${n.getFullYear()}-${t(n.getMonth()+1)}-${t(n.getDate())}`}function Zc(n){try{let t=JSON.parse(n.getItem(af));if(!t||!Array.isArray(t.profiles))return null;let e=t.profiles.filter(i=>i&&typeof i.id=="string"&&typeof i.name=="string").map(i=>({id:i.id,name:i.name,daily:i.daily}));return e.length?e:null}catch{return null}}function Zm(n,t){let e=n&&n.daily;if(!e||e.date!==t)return 0;let i=0;for(let s of Array.isArray(e.quests)?e.quests:[])s&&s.done===!0&&(i+=JM(s.slot));if(e.chest===!0){i+=lo.chest;let s=Number.isFinite(e.more)?Math.max(0,Math.floor(e.more)):0;i+=Math.min(s,lo.moreMax)*lo.more}return Array.isArray(e.free)&&(i+=new Set(e.free).size*lo.free),i}var $M=["warm","main","extra","rika","shakai","plus"],JM=n=>$M.includes(n)?lo[n]:0;function $m(n,t,e){let i=n&&Number.isFinite(n.coins)?Math.max(0,Math.floor(n.coins)):0,r=n&&n.date===e&&Number.isFinite(n.credited)?n.credited:0;return t>r?{coins:Math.min(lo.bank,i+t-r),date:e,credited:t,gained:t-r}:{coins:i,date:e,credited:r,gained:0}}var Jm=()=>({free:[{name:"\u3072\u3068\u308A\u3081",got:{}},{name:"\u3075\u305F\u308A\u3081",got:{}}],linked:{},cur:0,machine:"animal",sound:!0,music:!0,hinted:!1}),ri=n=>!!n&&typeof n=="object"&&!Array.isArray(n),Km=n=>{try{return n.getItem(ya)}catch{return null}};function jm(n){let t=Jm(),e=Km(n);try{let i=JSON.parse(e);ri(i)&&(Array.isArray(i.players)&&i.players.length===2&&(t.free=i.players),ri(i.linked)&&(t.linked=i.linked),t.cur=Number.isInteger(i.cur)?i.cur:0,typeof i.machine=="string"&&(t.machine=i.machine),t.sound=i.sound!==!1,t.music=i.music!==!1,t.hinted=i.hinted===!0)}catch{t=Jm()}for(let i of t.free)(typeof i.name!="string"||!i.name)&&(i.name="\u306A\u307E\u3048"),ri(i.got)||(i.got={});return t.text=e,t.isLinked=!1,t.players=t.free,(t.cur<0||t.cur>=t.players.length)&&(t.cur=0),t}function lf(n,t){n.isLinked=!0,n.players=t.map(e=>{let i=n.linked[e.id];return ri(i)||(i=n.linked[e.id]={}),ri(i.got)||(i.got={}),Number.isFinite(i.coins)||(i.coins=0),i.name=e.name,i.id=e.id,i}),(n.cur<0||n.cur>=n.players.length)&&(n.cur=0)}function cf(n,t){let e=JSON.stringify({players:t.free,linked:t.linked,cur:t.cur,machine:t.machine,sound:t.sound,music:t.music,hinted:t.hinted});try{n.setItem(ya,e),t.text=e}catch{}}function $c(n,t){let e=Km(n);if(typeof e!="string"||e===t.text)return!1;let i=null;try{i=JSON.parse(e)}catch{return!1}if(!ri(i))return!1;t.text=e;let s=(r,o)=>{let{got:a,name:l,coins:c}=r;for(let h of Object.keys(r))delete r[h];Object.assign(r,o),ri(r.got)||(r.got={}),(typeof r.name!="string"||!r.name)&&(r.name=l),c!==void 0&&!Number.isFinite(r.coins)&&(r.coins=c);for(let h of Object.keys(ri(a)?a:{}))a[h]>0&&!(r.got[h]>0)&&(r.got[h]=a[h])};if(Array.isArray(i.players)&&i.players.length===2&&i.players.forEach((r,o)=>ri(r)&&s(t.free[o],r)),ri(i.linked))for(let r of Object.keys(i.linked)){let o=i.linked[r];ri(o)&&(ri(t.linked[r])?s(t.linked[r],o):t.linked[r]=o)}return!0}var Jc=36;function _a(n,t){let e=ri(n.room)?n.room:{},i={},s=[];for(let r of Array.isArray(e.put)?e.put:[]){if(!Array.isArray(r)||s.length>=Jc)continue;let[o,a,l,c,h,u]=r;typeof o!="string"||!t(o)||![a,l,c,h,u].every(Number.isFinite)||(i[o]===void 0&&(i[o]=Math.floor(n.got[o]||0)),!(i[o]<=0)&&(i[o]-=1,s.push([o,a,l,c,h,u])))}return{w:typeof e.w=="string"?e.w:"",put:s,seen:e.seen===!0}}var xe=n=>n.players[n.cur],Ke=n=>Object.keys(n.got).filter(t=>n.got[t]>0);var gi={normal:3,rare:5},Kc=n=>n.rare?gi.rare:gi.normal,co=n=>Object.keys(n).reduce((t,e)=>t+(mn[e]&&n[e]>1?Math.floor(n[e])-1:0),0);function or(n){let t=Object.keys(n).filter(e=>n[e]>0).length;return ye.filter(e=>e.need<=t).map(e=>({machine:e,items:e.items.filter(i=>!(n[i.id]>0))})).filter(e=>e.items.length)}function hf(n,t){if(co(n)<t)return null;let e={};for(let s of Object.keys(n))mn[s]&&n[s]>1&&(e[s]=Math.floor(n[s]));let i={};for(let s=0;s<t;s+=1){let r=null;for(let o of Object.keys(e))e[o]>1&&(!r||e[o]>e[r])&&(r=o);e[r]-=1,i[r]=(i[r]||0)+1}return Object.entries(i).map(([s,r])=>({id:s,n:r}))}function Qm(n,t){let e=mn[t],{got:i}=n;if(!e||i[t]>0||!or(i).some(r=>r.items.includes(e)))return null;let s=hf(i,Kc(e));if(!s)return null;for(let r of s)i[r.id]=Math.floor(i[r.id])-r.n;return i[t]=1,n.kokan=(Number.isInteger(n.kokan)?n.kokan:0)+1,{item:e,paid:s}}var Tt=(n,t,e)=>{let i=document.createElement(n);return t&&(i.className=t),e!==void 0&&(i.innerHTML=e),i},jc=n=>String(n).replace(/[&<>"']/g,t=>`&#${t.charCodeAt(0)};`),ff={};for(let n of ye){let t=n.capsule?n.balls:n.items;t.forEach((e,i)=>{ff[e.id]={m:n.id,i,rows:Math.ceil(t.length/8)}})}function oi(n,t=""){let e=mn[n];if(e&&e.img){let r=Tt("img",`pic sticker ${t}`);return r.alt="",r.decoding="async",r.src=e.img,r.onerror=()=>r.replaceWith(oi("cap-yellow",t)),r}let i=ff[n]||ff["cap-yellow"],s=Tt("i",`pic ${t}`);return s.style.backgroundImage=`url(img/e-${i.m}.webp${sf})`,s.style.backgroundSize=`800% ${i.rows*100}%`,s.style.backgroundPosition=`${i.i%8/7*100}% ${i.rows>1?Math.floor(i.i/8)/(i.rows-1)*100:0}%`,s}var uf={};function df(n){if(!uf[n]){let e=document.createElement("canvas");e.width=288,e.height=238,ro(e.getContext("2d"),e.width,e.height,n),uf[n]=e}let t=document.createElement("canvas");return t.className="kei",t.width=288,t.height=238,t.getContext("2d").drawImage(uf[n],0,0),t}var vn=n=>`<svg viewBox="0 0 48 48" fill="none" stroke="#3a2a26" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">${n}</svg>`,Ii={dai:vn('<path d="M8 17h32v25H8z" fill="#fff3dc"/><path d="M6 7h36v10H6z" fill="#ff7a6b"/><path d="M24 17v7"/><path d="M17 31c0-5 3-7 7-7s7 2 7 7" stroke="#5a6b7a"/><circle cx="16" cy="37" r="3.6" fill="#ffd24a" stroke-width="2.4"/><circle cx="31" cy="37" r="3.6" fill="#5cc3b8" stroke-width="2.4"/>'),heya:vn('<path d="M6 23 24 7l18 16" fill="#ff7a6b"/><path d="M10 21v20h28V21L24 9z" fill="#fff3dc"/><path d="M20 41V29h8v12" fill="#d79a5e"/><circle cx="34" cy="28" r="1.6" fill="#ffd24a"/>'),kokan:vn('<path d="M9 19c2-8 9-12 16-11 5 1 9 4 11 8" stroke="#ff7a6b" stroke-width="5"/><path d="m39 8-1 11-10-3z" fill="#ff7a6b"/><path d="M39 29c-2 8-9 12-16 11-5-1-9-4-11-8" stroke="#36a893" stroke-width="5"/><path d="m9 40 1-11 10 3z" fill="#36a893"/>'),yoko:vn('<path d="M4 24c5-9 12-13 20-13s15 4 20 13c-5 9-12 13-20 13S9 33 4 24z" fill="#fff"/><circle cx="24" cy="24" r="8" fill="#5cc3b8"/><circle cx="24" cy="24" r="3" fill="#3a2a26" stroke="none"/>'),oto2:vn('<path d="M6 18h8l10-9v30l-10-9H6z" fill="#ffd24a"/><path d="M31 33V14l11-3v18" stroke="#ff7a6b" stroke-width="4"/><circle cx="28.5" cy="34" r="3.6" fill="#ff7a6b" stroke-width="2"/><circle cx="39.5" cy="30" r="3.6" fill="#ff7a6b" stroke-width="2"/>'),oto1:vn('<path d="M6 18h8l10-9v30l-10-9H6z" fill="#ffd24a"/><path d="M31 18c3 3 3 9 0 12M36 13c6 6 6 16 0 22"/>'),oto0:vn('<path d="M6 18h8l10-9v30l-10-9H6z" fill="#e5dccb"/><path d="m31 18 11 12M42 18 31 30" stroke="#d9584b" stroke-width="4"/>'),yama:vn('<path d="M3 40 18 14l8 13 5-8 14 21z" fill="#7cc47a"/><path d="M18 14V4l9 4-9 4" fill="#ff7a6b"/>'),tojiru:vn('<path d="m12 12 24 24M36 12 12 36" stroke="#d9584b" stroke-width="6"/>'),mawasu:vn('<path d="M38 17A16 16 0 1 0 40 27" stroke="#36a893" stroke-width="5"/><path d="m43 9-2 13-12-5z" fill="#36a893"/>'),modosu:vn('<path d="M12 18h17a10.5 10.5 0 0 1 0 21H15" stroke="#36a893" stroke-width="5.5"/><path d="M19 7 5 18l14 11z" fill="#36a893"/>'),okisa:vn('<path d="M8 40V26M8 40h14M40 8v14M40 8H26" stroke="#ff7a6b" stroke-width="5"/><path d="M9 39 39 9" stroke="#ff7a6b" stroke-width="4"/>'),miru:vn('<circle cx="21" cy="21" r="13" fill="#dff4ff"/><path d="m31 31 11 11" stroke-width="6"/><path d="M14 20c1-4 4-6 7-6" stroke="#fff" stroke-width="3"/>'),shimau:vn('<path d="M7 20h34v21H7z" fill="#d79a5e"/><path d="M5 12h38v8H5z" fill="#e8b57e"/><path d="M19 27h10" stroke-width="4"/>'),omakase:vn('<path d="M9 40 30 19" stroke-width="5"/><path d="m33 4 3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill="#ffd24a"/><path d="m13 6 1.5 4L18.5 12l-4 1.5L13 18l-1.5-4.5L7.5 12l4-2z" fill="#ff9fb4" stroke-width="2"/>'),moyo:vn('<path d="M8 8h28v11H8z" fill="#ff9d8c"/><path d="M36 13h6v11H24v6" /><path d="M20 30h8v13h-8z" fill="#ffd24a"/>'),hirogeru:vn('<g stroke-width="2.6"><path d="M8 8h13v13H8zM27 8h13v13H27zM8 27h13v13H8zM27 27h13v13H27z" fill="#ffd24a"/></g>'),kagi:vn('<path d="M15 22v-6a9 9 0 0 1 18 0v6" stroke-width="4"/><path d="M10 22h28v20H10z" fill="#ffd24a"/><circle cx="24" cy="31" r="3" fill="#3a2a26"/>')},Ds=(n,t="")=>`<svg class="${t}" viewBox="0 0 48 48" style="transform:rotate(${n}deg)"><path d="M24 7 L41 28 H31 V41 H17 V28 H7 Z" fill="currentColor" stroke="#3a2a26" stroke-width="3" stroke-linejoin="round"/></svg>`;var ai=6,Pe=-3,Xi=3.2,Wn=6.1,fn={x:4.35,z:1.35,r:1.02,y:.86},En=[{x0:-5.55,x1:5.55,z0:-2.45,z1:2.85,y:0},{x0:.75,x1:5.5,z0:-2.8,z1:-2,y:1.86},{x0:.75,x1:5.5,z0:-2.8,z1:-2,y:3.6},{x0:-5.5,x1:-1.45,z0:-2.75,z1:-1.75,y:.8},{x0:fn.x-.72,x1:fn.x+.72,z0:fn.z-.72,z1:fn.z+.72,y:fn.y}],ar=[1.15,1.65,.8],pf=[[0,-.2,.9],[2,1.5,-2.35],[1,2.6,-2.35],[3,-4.6,-2.2],[0,-1.7,.3],[2,3.9,-2.35],[4,fn.x,fn.z],[3,-2.5,-2.2],[1,4.7,-2.35],[0,1.3,.3],[0,-4.2,.9],[2,2.7,-2.35],[1,1.4,-2.35],[0,2.4,1.6],[2,5.1,-2.35],[0,-2.9,1.9],[1,3.7,-2.35],[3,-3.5,-2.2],[0,.2,2.2],[0,-5,2.2]],t0=[{id:"",name:"\u307B\u3057\u306E \u304B\u3079",need:0},...ye.map(n=>({id:n.id,name:n.name.replace("\u306E \u3060\u3044",""),need:n.need}))],Xn=(n,t,e)=>Math.min(e,Math.max(t,n));function KM(n,t,e){for(let s=0;s<28;s+=1)n.fillStyle=s%2?"#cfe9e6":"#dcf1ee",n.fillRect(s*t/28,0,t/28+1,e);let i=["#fff6d2","#ffffff","#ffd9d2","#fff0b8"];for(let s=0;s<7;s+=1)for(let r=0;r<15;r+=1)n.fillStyle=i[(r*3+s)%4],n.beginPath(),as(n,(r+(s%2?.5:0)+.25)*(t/15),(s+.5)*(e/7),(r+s)%3?15:24,(r*7+s)%5),n.fill()}var Qc={"":"#cfe6e2",animal:"#cde9c0",tako:"#54468a",sea:"#9fd6f0",sweets:"#ffd9e6",fruit:"#e6c491",tohoku:"#f7d9a0",town:"#c4e6ee",capsule:"#a994ec",jinta:"#cdebd9"};function e0(n){let t=new ts;t.background=un(16,512,(tt,rt,nt)=>{let mt=tt.createLinearGradient(0,0,0,nt);mt.addColorStop(0,"#1c1646"),mt.addColorStop(.55,"#3a2a5e"),mt.addColorStop(1,"#5a3a5a"),tt.fillStyle=mt,tt.fillRect(0,0,rt,nt)});let e=new Mn(32,1,.3,80);t.add(new Ys(16775920,13218984,1.75));let i=new bi(16773078,2);i.position.set(-3.2,10.5,8),i.target.position.set(0,1.2,-.6),i.castShadow=!0,i.shadow.mapSize.set(1536,1536),i.shadow.normalBias=.03,i.shadow.radius=5,Object.assign(i.shadow.camera,{left:-7.6,right:7.6,top:5.6,bottom:-5,near:2,far:22});let s=new bi(16767408,.55);s.position.set(7,4,6),t.add(i,i.target,s);let r={wood:new Je({vertexColors:!0,roughness:.72}),paint:Sn({vertexColors:!0,roughness:.42,envMapIntensity:.45}),cloth:new Je({vertexColors:!0,roughness:.98}),glow:new de({vertexColors:!0,toneMapped:!1})},o=new nr,a="#d79a5e",l="#a9693a";o.add("wood",jt(ai*2+.7,.42,Xi-Pe+.6,.08),l,ht(0,-.22,(Xi+Pe)/2));for(let tt of[-1,1])o.add("paint",jt(.3,Wn+.1,Xi-Pe+.3,.1),"#fff6e8",ht(tt*(ai+.16),Wn/2,(Xi+Pe)/2-.05));o.add("paint",jt(ai*2+.6,Wn+.1,.24,.08),"#fff6e8",ht(0,Wn/2,Pe-.13)),o.add("paint",jt(ai*2-.02,.34,.1,.04),"#fffaf0",ht(0,.17,Pe+.05),!1),o.add("paint",jt(ai*2-.02,.2,.16,.05),"#fffaf0",ht(0,Wn-.12,Pe+.08),!1);for(let tt of[En[1].y,En[2].y]){o.add("wood",jt(5.15,.16,1.04,.05),a,ht(3.12,tt-.08,Pe+.56));for(let rt of[1.2,3.12,5.05])o.add("wood",jt(.14,.46,.62,.05),l,ht(rt,tt-.36,Pe+.34))}o.add("paint",jt(4.3,.62,1.2,.08),"#fffaf0",ht(-3.48,.32,Pe+.66));for(let tt of[-4.85,-3.48,-2.1])o.add("paint",jt(1.22,.42,.06,.03),"#fff1d8",ht(tt,.32,Pe+1.27)),o.add("paint",Te(.06,2),"#ffb84a",ht(tt,.32,Pe+1.33),!1);o.add("cloth",jt(4.24,.2,1.16,.09,3),"#ff9d8c",ht(-3.48,.71,Pe+.66)),o.add("wood",Wi([[0,-.12],[fn.r,-.12],[fn.r+.04,-.06],[fn.r,0],[0,0]],40),a,ht(fn.x,fn.y,fn.z)),o.add("wood",Wi([[.5,0],[.42,.08],[.14,.2],[.12,fn.y-.2],[.3,fn.y-.11]],28),l,ht(fn.x,0,fn.z));let c=-3.48,h=3.15,u=pi(-1.72,-1.32,1.72,1.32,.16);u.holes.push(pi(-1.5,-1.1,1.5,1.1,.08,Si)),o.add("paint",si(u,.14,.03),"#fffaf0",ht(c,h,Pe+.02)),o.add("paint",jt(.1,2.2,.1,.03),"#fffaf0",ht(c,h,Pe+.09)),o.add("paint",jt(3,.1,.1,.03),"#fffaf0",ht(c,h+.1,Pe+.09)),o.add("paint",jt(3.7,.14,.44,.05),"#fffaf0",ht(c,h-1.4,Pe+.2)),o.add("wood",Ve(.05,.05,4.3,10),l,ht(c,h+1.62,Pe+.3,0,0,Math.PI/2));for(let tt of[-1,1]){o.add("wood",Te(.1,2),l,ht(c+tt*2.18,h+1.62,Pe+.3));let rt=new Se(.86,2.9,22,10),nt=rt.getAttribute("position");for(let mt=0;mt<nt.count;mt+=1){let bt=nt.getX(mt)/.86+.5,y=nt.getY(mt)/2.9+.5,g=1-.42*Math.exp(-(((y-.34)/.16)**2));nt.setX(mt,(bt-.5)*.86*g-tt*(1-g)*-.5),nt.setZ(mt,Math.sin(bt*21)*.075*(.6+g*.4))}rt.computeVertexNormals(),o.add("cloth",rt,mt=>Math.floor((mt.y+20)*2.2)%2?"#ff8a78":"#ff9d8c",ht(c+tt*1.76,h+.16,Pe+.32),!1),o.add("cloth",so(.22,.06,20,8),"#ffd24a",ht(c+tt*1.98,h-.28,Pe+.34,Math.PI/2),!1)}o.add("cloth",Ve(2.5,2.52,.05,56),"#fff3dc",ht(-.4,.028,.85)),o.add("cloth",Ve(2.16,2.16,.02,56),"#5cc3b8",ht(-.4,.056,.85),!1),o.add("cloth",Ve(1.72,1.72,.02,56),"#fff3dc",ht(-.4,.064,.85),!1);let f=new xn;as(f,0,0,1.25),o.add("cloth",si(f,.006,0,1),"#ffd24a",ht(-.4,.078,.85,-Math.PI/2),!1),o.add("wood",Ve(.02,.02,1.2,6),"#5a4030",ht(0,Wn-.2,.4),!1),o.add("glow",new Ln(.52,24,16),tt=>{let rt=(tt.y-(Wn-1.2))/.55;return Math.abs(rt)>.9?"#4a3226":new Ot("#ffdf9a").multiplyScalar(1.25-.45*Math.abs(rt)+(Math.floor((rt+1)*6)%2?.1:0))},ht(0,Wn-1.2,.4,0,0,0,[1,1.06,1]));let d=[{p:[0,Wn-1.2,.5],c:16757850,k:.34,s:4.2}];for(let tt=0;tt<23;tt+=1){let rt=tt/22,nt=[-ai+.3+rt*(ai*2-.6),Wn-.42-Math.abs(Math.sin(rt*Math.PI*4))*.34,Pe+.24],mt=["#ffd24a","#ff8a78","#7ad9ff","#a6ee70"][tt%4];o.add("glow",Te(.07,2),new Ot(mt).multiplyScalar(1.3),ht(...nt),!1),d.push({p:nt,c:mt,k:.34,s:.9})}let m=o.build(r,{thick:.022,cast:["wood","paint"],receive:["wood","paint","cloth"]});t.add(m);let S=ir(d);t.add(S);let v=new $t(new Se(3.05,2.25),new de({toneMapped:!1,map:un(768,566,(tt,rt,nt)=>{let mt=tt.createLinearGradient(0,0,0,nt);mt.addColorStop(0,"#0d1038"),mt.addColorStop(.7,"#3a2768"),mt.addColorStop(1,"#8a4a6a"),tt.fillStyle=mt,tt.fillRect(0,0,rt,nt);for(let bt=0;bt<90;bt+=1)tt.fillStyle=`rgba(255,255,230,${.3+bt*37%60/90})`,tt.fillRect(bt*173%rt,bt*97%(nt*.62),bt%7?2:4,bt%7?2:4);tt.fillStyle="#fff0b8",tt.shadowColor="#ffe9a0",tt.shadowBlur=50,tt.beginPath(),tt.arc(rt*.2,nt*.24,42,0,7),tt.fill(),tt.shadowBlur=0,tt.fillStyle="#1c1540",tt.beginPath(),tt.moveTo(0,nt);for(let bt=0;bt<=rt;bt+=20)tt.lineTo(bt,nt*.72-Math.sin(bt*.009)*40-Math.sin(bt*.023)*14);tt.lineTo(rt,nt),tt.fill();for(let bt=0;bt<6;bt+=1){let y=20+bt*128;tt.fillStyle=["#c93a32","#e08aa8","#3f7fc0","#d99a2e","#36a893","#8f5cd6"][bt],tt.fillRect(y,nt*.8,108,24),tt.fillStyle="#ffcf7a",tt.fillRect(y+8,nt*.8+26,92,60),tt.fillStyle="#3a1e3a",tt.fillRect(y+8,nt*.8+66,92,60)}for(let bt=0;bt<12;bt+=1){let y=(bt+.5)/12;tt.fillStyle=bt%2?"#ff6a4a":"#ffd98a",tt.shadowColor="#ff9a4a",tt.shadowBlur=24,tt.beginPath(),tt.ellipse(y*rt,nt*.6+4*y*(1-y)*46,13,16,0,0,7),tt.fill()}})}));v.position.set(c,h,Pe+.015),t.add(v);let x=[0,1].map(tt=>{let rt=Ku();return rt.position.set(c-.5+tt*1.1,h+.5-tt*.15,Pe+.05),rt.material.uniforms.R.value=.62,rt.material.uniforms.a.value.set([16765514,8051199][tt]),rt.material.uniforms.b.value.set([16739166,16777215][tt]),t.add(rt),{o:rt,u:9-tt*4}}),_=null;function R(tt){_&&(t.remove(_),sr(_)),_=new De;let rt=un(2048,1040,(C,b,P)=>{if(!li[tt])return KM(C,b,P);let k=document.createElement("canvas");k.width=b/2,k.height=P,ro(k.getContext("2d"),b/2,P,tt),C.drawImage(k,0,0),C.translate(b,0),C.scale(-1,1),C.drawImage(k,0,0)}),nt=new $t(new Se(ai*2,Wn),new Je({map:rt,emissiveMap:rt,emissive:16777215,emissiveIntensity:.34,roughness:.95}));nt.position.set(0,Wn/2,Pe),nt.receiveShadow=!0,_.add(nt);let mt={animal:"animal",sea:"sea",sweets:"sweets",tohoku:"tohoku",capsule:"capsule",jinta:"jinta"}[tt]||"fruit",bt=un(1536,780,(C,b,P)=>zc(C,b,P,mt)),y=new $t(new Se(ai*2,Xi-Pe),new Je({map:bt,emissiveMap:bt,emissive:16777215,emissiveIntensity:.14,roughness:.85}));y.rotation.x=-Math.PI/2,y.position.set(0,.002,(Xi+Pe)/2),y.receiveShadow=!0,_.add(y);let g=new Je({color:Qc[tt]||Qc[""],emissive:Qc[tt]||Qc[""],emissiveIntensity:.42,roughness:.95});for(let C of[-1,1]){let b=new $t(new Se(Xi-Pe,Wn),g);b.rotation.y=-C*Math.PI/2,b.position.set(C*(ai-.002),Wn/2,(Xi+Pe)/2),b.receiveShadow=!0,_.add(b)}t.add(_)}let A=[],L=null,M=()=>{},p=new $t(new ei(.62,.045,8,40).rotateX(Math.PI/2),new de({color:16765514,toneMapped:!1,transparent:!0,opacity:.95}));p.visible=!1,t.add(p);function E(tt){let[rt,nt,mt,bt,y,g]=tt,C=En[nt]?nt:0,b={id:rt,s:C,x:Xn(mt,En[C].x0,En[C].x1),z:Xn(bt,En[C].z0,En[C].z1),t:y,k:ar[g]?g:0,root:new De,sq:0,sv:0,hop:0,ph:A.length*1.7,born:0};return b.g=Ls(rt,{fit:1,stand:!0,thick:.012}),b.hgt=b.g.userData.size.y,b.root.add(b.g),b.root.position.set(b.x,En[C].y,b.z),b.root.rotation.y=b.t*Math.PI/4,t.add(b.root),A.push(b),b}let O=()=>A.map(tt=>[tt.id,tt.s,Math.round(tt.x*100)/100,Math.round(tt.z*100)/100,tt.t,tt.k]),N=()=>M(O());function H(tt){t.remove(tt.root),A.splice(A.indexOf(tt),1),L===tt&&G(null)}function G(tt){L=tt,tt||(Q=!1)}let U=1,z=1,X={top:60,bottom:200},Y=1,$=0,Q=!1,K={yaw:0,tilt:.12},ft=new B(0,4,26),St=new B(0,2.4,0),wt=new B,At=new B;function at(tt,rt){U=tt,z=rt,e.aspect=tt/rt,e.updateProjectionMatrix()}let dt={min:1,max:2.6,pan:0};function Lt(){let tt=Math.tan(e.fov*Math.PI/360);if(Q&&L){let C=ar[L.k],b=L.root.position.y+L.hgt*C/2,P=Math.max(.3,(z-X.top-X.bottom)/z),k=Math.max(C*1.5/(2*tt*P),C*1.55/(2*tt*e.aspect)),T=(X.top-X.bottom)/2/z*2*tt*k;At.set(L.root.position.x,b+T,L.root.position.z),wt.set(At.x+Math.sin(K.yaw)*Math.cos(K.tilt)*k,At.y+Math.sin(K.tilt)*k,At.z+Math.cos(K.yaw)*Math.cos(K.tilt)*k),wt.x=Xn(wt.x,-ai+.4,ai-.4),wt.z=Math.max(Pe+.7,wt.z);return}let rt=Math.max(140,z-X.top-X.bottom),nt=Math.max(7.1/rt,(e.aspect>1?12.9:5.9)/U)/Y,mt=nt*z/2/tt,bt=nt*U/2;dt.pan=Math.max(0,ai+.45-bt*1.02),dt.min=e.aspect>1?1:.5,$=Xn($,-dt.pan,dt.pan);let y=.2,g=2.72/Math.max(1,Y*.9)+(X.top-X.bottom)/2*nt;At.set($,g,Xi-3.4),wt.set($*.94,g+mt*Math.sin(y),Xi-3.4+mt*Math.cos(y))}let Ut=new Zs,Z=new Dt,et=new Kn,q=new B,it=new B,vt=new Map,_t=null,ot=0;function xt(tt,rt){let nt=null;for(let mt of A){let bt=ar[mt.k];it.set(mt.root.position.x,mt.root.position.y+mt.hgt*bt/2,mt.root.position.z);let y=it.distanceTo(e.position);it.project(e);let g=(it.x*.5+.5)*U,C=(-it.y*.5+.5)*z,b=Math.max(26,bt*.56/y/(2*Math.tan(e.fov*Math.PI/360))*z),P=Math.hypot(tt-g,rt-C)/b;P<1.05&&(!nt||P+y*.04<nt.v)&&(nt={y:mt,v:P+y*.04,sx:g,sy:C})}return nt}function Mt(tt,rt){Z.set(tt/U*2-1,-(rt/z)*2+1),Ut.setFromCamera(Z,e);let nt=null;return En.forEach((mt,bt)=>{if(et.set(new B(0,1,0),-mt.y),!Ut.ray.intersectPlane(et,q))return;let y=q.distanceTo(Ut.ray.origin),g=bt?.22:0,C=q.x>mt.x0-g&&q.x<mt.x1+g&&q.z>mt.z0-g&&q.z<mt.z1+g*2.6;(C&&(!nt||y<nt.t||nt.out)||!bt&&!nt)&&(nt={t:y,out:!C,i:bt,x:Xn(q.x,mt.x0,mt.x1),z:Xn(q.z,mt.z0,mt.z1)})}),nt||{i:0,x:Xn(Ut.ray.origin.x+Ut.ray.direction.x*18,En[0].x0,En[0].x1),z:En[0].z0}}function Pt(tt,rt,nt,mt){if(tt==="down"){if(vt.set(rt,{x:nt,y:mt,sx:nt,sy:mt,moved:!1}),vt.size===2){let[g,C]=[...vt.values()];return ot=Math.hypot(g.x-C.x,g.y-C.y)/Y,_t&&(_t.y.held=!1,_t=null,N()),null}if(Q)return null;let y=xt(nt,mt);return y?(_t={y:y.y,ox:y.sx-nt,oy:y.sy-mt,moved:!1},{on:"motsu",y:y.y}):null}let bt=vt.get(rt);if(!bt)return null;if(tt==="move"){let y=nt-bt.x,g=mt-bt.y;if(bt.x=nt,bt.y=mt,Math.hypot(nt-bt.sx,mt-bt.sy)>7&&(bt.moved=!0),vt.size===2){let[b,P]=[...vt.values()];return Y=Xn(Math.hypot(b.x-P.x,b.y-P.y)/ot,dt.min,dt.max),null}if(Q)return K.yaw-=y*.009,K.tilt=Xn(K.tilt+g*.006,-.1,1.1),null;if(_t){if(!bt.moved)return null;let b=_t.y;b.held||(b.held=!0,G(b)),_t.moved=!0;let P=ar[b.k];it.copy(b.root.position),it.project(e);let k=(-it.y*.5+.5)*z;it.copy(b.root.position).y+=b.hgt*P/2,it.project(e);let T=(-it.y*.5+.5)*z,w=Mt(nt+_t.ox,mt+_t.oy+(k-T));return b.s=w.i,b.x=w.x,b.z=w.z,null}let C=2*Math.tan(e.fov*Math.PI/360)*ft.distanceTo(St)/z;return $=Xn($-y*C,-dt.pan,dt.pan),null}if(vt.delete(rt),Q)return bt.moved?null:{on:"tap"};if(_t){let y=_t;_t=null;let{y:g}=y;return g.held=!1,y.moved?(g.sv-=3.4,N(),{on:"oku",y:g}):(G(g),g.hop=1,{on:"naku",y:g})}return!bt.moved&&tt==="up"?(G(null),{on:"none"}):null}let Et=new B,Rt=new B;function Bt(tt){Et.copy(L.root.position).sub(e.position),Rt.copy(tt.root.position).sub(e.position);let rt=Et.length(),nt=Rt.dot(Et)/rt;return nt>rt-.15?!1:nt<.4||Rt.addScaledVector(Et,-nt/rt).length()<1.25}let Vt=0,Xt=3;function ne(tt){Vt+=tt;for(let nt of A){let mt=ar[nt.k],bt=En[nt.s].y+(nt.held?.22:0),y=1-Math.exp(-(nt.held?26:16)*tt);if(nt.root.position.x+=(nt.x-nt.root.position.x)*y,nt.root.position.z+=(nt.z-nt.root.position.z)*y,nt.py=(nt.py??bt)+(bt-(nt.py??bt))*y,nt.hop>0){let P=nt.hop;nt.hop=Math.max(0,nt.hop-tt*2.6),P>0&&nt.hop===0&&(nt.sv-=2.6)}nt.root.position.y=nt.py+Math.sin(nt.hop*Math.PI)*.42,nt.sv+=(-210*nt.sq-11*nt.sv)*tt,nt.sq=Xn(nt.sq+nt.sv*tt,-.3,.26),nt.born=Math.min(1,nt.born+tt*3);let g=1+1.9*(nt.born-1)**3+.9*(nt.born-1)**2,C=Math.sin(Vt*2.1+nt.ph)*.011;nt.g.scale.set(mt*g*(1-nt.sq*.5-C*.5),mt*g*(1+nt.sq+C),mt*g*(1-nt.sq*.5-C*.5)),nt.root.visible=!(Q&&nt!==L&&Bt(nt));let b=nt.t*Math.PI/4+(nt.held?Math.sin(Vt*9)*.08:0);nt.root.rotation.y+=(b-nt.root.rotation.y)*(1-Math.exp(-12*tt)),nt.root.rotation.z=nt.held?Math.sin(Vt*11)*.05:0}if(Xt-=tt,Xt<0&&A.length){Xt=1.6+Math.random()*3.4;let nt=A[Math.floor(Math.random()*A.length)];nt.held||(nt.hop=1)}p.visible=!!L&&!Q,L&&(p.position.set(L.root.position.x,En[L.s].y+.05,L.root.position.z),p.scale.setScalar(ar[L.k]*(1+Math.sin(Vt*5)*.04)));for(let nt of x)nt.u+=tt,nt.u>7&&(nt.u=-Math.random()*3),nt.o.material.uniforms.u.value=nt.u,nt.o.material.uniforms.H.value=z*n.getPixelRatio(),nt.o.visible=nt.u>0&&nt.u<2.1;S.material.uniforms.t.value=Vt,S.material.uniforms.H.value=z*n.getPixelRatio(),Lt();let rt=1-Math.exp(-6*tt);ft.lerp(wt,rt),St.lerp(At,rt),e.position.copy(ft),e.lookAt(St),e.updateMatrixWorld(),n.render(t,e)}let V=0;async function be(tt,rt){let nt=V+=1;if(Qt(),M=rt,Y=1,$=0,R(tt.w),Lt(),ft.copy(wt).add(new B(0,.6,5)),St.copy(At),await cs(tt.put.map(mt=>mt[0])),nt!==V)return!1;for(let mt of tt.put)ao(mt[0])&&E(mt);return!0}function Qt(){for(G(null),_t=null,vt.clear();A.length;)H(A[0])}return{scene:t,camera:e,open:be,close:()=>{V+=1,Qt(),_&&(t.remove(_),sr(_),_=null)},update:ne,resize:at,pointer:Pt,setWall:R,setInset:tt=>{X=tt},zoomBy:tt=>{Y=Xn(Y*tt,dt.min,dt.max)},get toys(){return A},get picked(){return L},get focus(){return Q},count:tt=>A.filter(rt=>rt.id===tt).length,get full(){return A.length>=Jc},kinds:()=>A.map(tt=>tt.id),data:O,find(tt){let rt=A.find(nt=>nt.id===tt&&nt!==L)||A.find(nt=>nt.id===tt);return rt?(G(rt),rt.hop=1,$=Xn(rt.x,-dt.pan,dt.pan),rt):null},async set(tt){let rt=V;if(await cs(tt.map(nt=>nt[0])),rt===V){Qt();for(let nt of tt)ao(nt[0])&&E(nt);N()}},async add(tt){if(A.length>=Jc||!mn[tt])return null;let rt=V;if(await cs([tt]),rt!==V||!ao(tt))return null;let nt=null;for(let bt=0;bt<40;bt+=1){let y=Xn($+(bt*.618%1-.5)*5.4,En[0].x0,En[0].x1),g=.3+bt*.382%1*2.2,C=A.reduce((P,k)=>k.s?P:Math.min(P,Math.hypot(k.x-y,k.z-g)),Math.hypot(fn.x-y,fn.z-g)),b=Math.min(C,1.4)-Math.abs(y-$)*.06;(!nt||b>nt.v)&&(nt={v:b,x:y,z:g})}let mt=E([tt,0,nt.x,nt.z,0,0]);return mt.py=2.4,mt.sv=-2,G(mt),N(),mt},put:()=>{let tt=L;tt&&(H(tt),N())},turn:()=>{L&&(L.t+=1,L.sv-=1.2,N())},resizeToy:()=>{L&&(L.k=(L.k+1)%ar.length,L.sv+=2.4,N())},look:tt=>{Q=tt&&!!L,K={yaw:0,tilt:.14},L&&(L.hop=1)},unpick:()=>G(null),async omakase(tt,rt=pf.length,nt=Math.random){let mt=V,bt=ye.map(g=>g.items.filter(C=>tt.includes(C.id)).map(C=>C.id).sort(()=>nt()-.5)).filter(g=>g.length),y=[];for(let g=0;y.length<Math.min(rt,pf.length)&&bt.some(C=>C.length);g+=1){let C=bt[g%bt.length];C.length&&y.push(C.pop())}await cs(y),mt===V&&(Qt(),y.forEach((g,C)=>{let[b,P,k]=pf[C],T=E([g,b,P,k,0,0]);T.py=En[b].y+.9+C*.1}),N())},dispose:()=>{Qt(),sr(t)}}}var r0=n=>n.split(" ").some(t=>t.length>7),n0=(n,t)=>n("span",`nm${r0(t)?" naga":""}`,t),i0=(n,t)=>t.items.filter(e=>n.got[e.id]>0).length,s0=n=>n.name.replace("\u306E \u3060\u3044","");function mf(n){let t=ye.find(i=>i.need>n)||null;if(!t)return null;let e=Math.max(...ye.filter(i=>i.need<=n).map(i=>i.need));return{next:t,from:e,left:t.need-n,rate:(n-e)/(t.need-e)}}function o0(n,t,e){let i=Tt("div","ui is-title");n.appendChild(i);let s=(b,P,k,T)=>{let w=Tt("button",P,b);return T&&w.setAttribute("aria-label",T),w.addEventListener("click",()=>{e.touch(),e.tap(),k(w)}),w},r=(b,P,k,T="")=>s(`${Ii[b]}<span>${P}</span>`,`ib ${T}`,k,P),o=Tt("div","top play"),a=Tt("div","tl"),l=Tt("div","tr"),c=s("","chip who",()=>e.title()),h=s("","chip coin",()=>V()),u=b=>()=>e.midway()?f():b(),f=()=>{e.no(),C("\u30AF\u30EC\u30FC\u30F3\u304C \u3068\u307E\u3063\u3066\u304B\u3089\uFF01")},d=s("","chip goalchip",u(()=>Et()));a.append(c),t.isLinked&&a.append(h),a.append(d);let m=r("dai","\u3060\u3044",u(()=>Et())),S=r("heya","\u3078\u3084",u(()=>e.room())),v=r("kokan","\u3053\u3046\u304B\u3093",u(()=>rt()));for(let b of[m,S,v])b.classList.add("calm");let x=!1,_=r("yoko","\u3088\u3053\u304B\u3089",()=>{x=!x,_.classList.toggle("sel",x),e.side(x)}),R=()=>{t.sound&&t.music?t.music=!1:t.sound?t.sound=!1:t.sound=t.music=!0,e.sound(),vt()},A=r("oto2","\u304A\u3068",R);if(l.append(m,S,v,_,A),t.isLinked){let b=Tt("a","ib",`${Ii.yama}<span>\u3082\u3069\u308B</span>`);b.href="../",b.setAttribute("aria-label","\u3086\u3081\u3084\u307E\u3078 \u3082\u3069\u308B"),b.classList.add("calm"),b.addEventListener("click",P=>{e.midway()&&(P.preventDefault(),f())}),l.append(b)}o.append(a,l),i.appendChild(o);let L=Tt("div","atari play");i.appendChild(L);let M={x:0,y:0,left:!1,right:!1,up:!1,down:!1},p={b1:!1,b2:!1,grab:!1},E=Tt("div","pad play",`<div class="disk">${Ds(0,"u")}${Ds(90,"r")}${Ds(180,"d")}${Ds(-90,"l")}<i class="knob"></i></div>`);E.setAttribute("aria-label","\u30AF\u30EC\u30FC\u30F3\u3092 \u3046\u3054\u304B\u3059");let O=E.querySelector(".knob"),N=null,H=b=>{let P=E.getBoundingClientRect(),k=P.width/2,T=(b.clientX-P.left-k)/k,w=-(b.clientY-P.top-k)/k,F=Math.hypot(T,w);if(F<.13)T=w=0;else{let j=Math.atan2(w,T),lt=Math.round(j/(Math.PI/2))*(Math.PI/2);Math.abs(j-lt)<.3&&(j=lt);let D=Math.min(1,.4+(F-.13)*1.7);T=Math.cos(j)*D,w=Math.sin(j)*D}M.x=T,M.y=w,O.style.transform=`translate(${T*62}%, ${-w*62}%)`,E.classList.toggle("r",T>.35),E.classList.toggle("l",T<-.35),E.classList.toggle("u",w>.35),E.classList.toggle("d",w<-.35)},G=()=>{N=null,M.x=M.y=0,O.style.transform="",E.classList.remove("on","r","l","u","d")};E.addEventListener("pointerdown",b=>{b.preventDefault(),e.touch(),N=b.pointerId,E.setPointerCapture(b.pointerId),E.classList.add("on"),H(b)}),E.addEventListener("pointermove",b=>{b.pointerId===N&&H(b)});for(let b of["pointerup","pointercancel","lostpointercapture"])E.addEventListener(b,P=>P.pointerId===N&&G());i.appendChild(E);let U=Tt("button","grab play","\u3064\u304B\u3080\uFF01");U.addEventListener("pointerdown",b=>{b.preventDefault(),e.touch(),p.grab=!0,e.grab()});for(let b of["pointerup","pointercancel","pointerleave"])U.addEventListener(b,()=>p.grab=!1);i.appendChild(U);let z=Tt("div","two play"),X=(b,P)=>{let k=0;b.addEventListener("pointerdown",T=>{T.preventDefault(),b.setPointerCapture(T.pointerId),k=performance.now(),p[P]=!0,b.classList.add("on"),e.touch()});for(let T of["pointerup","pointercancel","lostpointercapture"])b.addEventListener(T,()=>{let w=45-(performance.now()-k),F=()=>{p[P]=!1,b.classList.remove("on")};w>0?setTimeout(F,w):F()})},Y=Tt("button","tb b1",`<i>1</i><span>\u3088\u3053</span>${Ds(90)}`),$=Tt("button","tb b2",`<i>2</i><span>\u304A\u304F</span>${Ds(0)}`);X(Y,"b1"),X($,"b2"),z.append(Y,$),i.appendChild(z);let Q=Tt("div","hint play"),K=Tt("div","toast"),ft=Tt("div","ver");i.append(Q,K,ft);let St={ArrowLeft:"left",ArrowRight:"right",ArrowUp:"up",ArrowDown:"down"};window.addEventListener("keydown",b=>{if(!(b.target instanceof HTMLInputElement)&&(St[b.key]&&(M[St[b.key]]=!0,b.preventDefault()),!b.repeat)){if(b.key==="Escape"){let P=i.querySelector(".overlay.show .close");P&&P.click()}if(b.key===" "||b.key==="Enter"){let P=i.querySelector(dt.classList.contains("show")?".overlay .primary":i.classList.contains("is-got")?".got .primary":".none");b.preventDefault(),P?P.click():i.classList.contains("is-play")&&(e.touch(),p.grab=!0,e.grab())}}}),window.addEventListener("keyup",b=>{St[b.key]&&(M[St[b.key]]=!1),p.grab=!1});let wt=Tt("div","got"),At=Tt("div","room"),at=Tt("div","titlebox"),dt=Tt("div","overlay"),Lt=Tt("div","curtain","<i></i><i></i>");i.append(at,wt,At,dt,Lt);let Ut=()=>dt.classList.contains("show"),Z=()=>{dt.replaceChildren(),dt.classList.remove("show"),e.resume()},et=b=>{dt.replaceChildren(b),dt.classList.add("show"),dt.scrollTop=0,e.pause()},q=()=>s(Ii.tojiru,"close",Z,"\u3068\u3058\u308B");function it(b){for(let P of["title","play","got","room"])i.classList.toggle(`is-${P}`,P===b);b!=="title"&&at.replaceChildren(),b!=="got"&&wt.replaceChildren(),b!=="room"&&At.replaceChildren()}function vt(){let b=xe(t),P=Ke(b).length,k=mf(P);c.innerHTML=`<small>\u3042\u305D\u3076 \u3072\u3068</small>${jc(b.name)}`,h.innerHTML=`<i class="coin-pic"></i><b>${b.coins||0}</b><small>\u307E\u3044</small>`,d.innerHTML=k?`<small>\u3064\u304E\u306E \u3060\u3044\u307E\u3067</small><span class="gl"><span class="gbar"><i style="width:${Math.round(k.rate*100)}%"></i></span>\u3042\u3068 <b>${k.left}</b></span>`:`<small>\u3042\u3064\u3081\u305F \u304B\u305A</small><span class="gl"><b>${P}</b>/${Yi.length}</span>`,S.querySelector("span").innerHTML=`\u3078\u3084 <b>${P}</b><em>/${Yi.length}</em>`;let T=co(b.got);v.classList.toggle("bikkuri",T>=gi.normal&&or(b.got).length>0),A.firstElementChild.outerHTML=Ii[t.sound?t.music?"oto2":"oto1":"oto0"],A.querySelector("span").textContent=t.sound?t.music?"\u304A\u3093\u304C\u304F":"\u304A\u3068 \u3060\u3051":"\u304A\u3068 \u306A\u3057";let w=t.isLinked&&!(b.coins>0);U.classList.toggle("empty",w),z.classList.toggle("empty",w)}function _t(b){let P=Tt("div","players");return t.players.forEach((k,T)=>{P.appendChild(s(`${jc(k.name)}<small>${Ke(k).length}\u3057\u3085\u308B\u3044${t.isLinked?`\u30FB\u30B3\u30A4\u30F3 ${k.coins||0}<i>\u307E\u3044</i>`:""}</small>`,`player${T===t.cur?" sel":""}`,()=>b(T)))}),P}function ot(){it("title");let b=Tt("div","logo",'<div class="tag">\u3064\u304B\u3093\u3067 \u3042\u3064\u3081\u308D\uFF01</div><h1 data-t="\u307E\u3093\u307E\u308B\u30AF\u30EC\u30FC\u30F3">\u307E\u3093\u307E\u308B\u30AF\u30EC\u30FC\u30F3</h1>'),P=Tt("div","tpanel"),k=()=>"",T=()=>{let F=k();k=()=>"",F&&e.rename(F)},w=()=>{if(P.replaceChildren(),P.appendChild(Tt("div","label","\u3060\u308C\u304C \u3042\u305D\u3076\uFF1F")),P.appendChild(_t(F=>{T(),t.cur=F,e.change(),vt(),w()})),!t.isLinked){let F=Tt("div","rename"),j=Object.assign(Tt("input"),{maxLength:8,placeholder:"\u306A\u307E\u3048"});j.setAttribute("aria-label","\u306A\u307E\u3048");let lt=s("\u306A\u307E\u3048\u3092 \u304B\u3048\u308B","ghost mini",()=>{F.classList.toggle("open")?(j.value=xe(t).name,j.focus(),lt.textContent="\u3053\u308C\u306B \u3059\u308B",k=()=>j.value.trim()):(T(),e.change(),vt(),w())});j.addEventListener("keydown",D=>{D.key==="Enter"&&!D.isComposing&&D.keyCode!==229&&lt.click()}),F.append(j,lt),P.appendChild(F)}P.appendChild(s("\u30B9\u30BF\u30FC\u30C8","primary big",()=>{T(),e.start()})),t.isLinked&&P.appendChild(Tt("div","rule","\u3086\u3081\u3084\u307E\u3067 <b>5\u3082\u3093</b> \u3068\u304F\u3068 \u30B3\u30A4\u30F3 <b>1\u307E\u3044</b>\u3002<wbr>\u30B3\u30A4\u30F3 1\u307E\u3044\u3067 1\u304B\u3044 \u3042\u305D\u3079\u308B\uFF01"))};w(),at.replaceChildren(b,P)}function xt(b){let P=ye.length-1,k=D=>{let W=0;for(;W<P&&ye[W+1].need<=D;)W+=1;let st=W<P?ye[W+1].need-ye[W].need:1,yt=W<P?(D-ye[W].need)/st:0;return`${(W+yt)/P*100}%`},T=Tt("div","road"),w=mf(b);T.appendChild(Tt("div","road-say",w?`\u3044\u307E <b>${b}\u3057\u3085\u308B\u3044</b>\u3002<wbr>\u3042\u3068 <b>${w.left}\u3057\u3085\u308B\u3044</b>\u3067<wbr> <span class="nb">\u300C${w.next.name}\u300D\u304C \u3072\u3089\u304F\uFF01</span>`:`\u3044\u307E <b>${b}\u3057\u3085\u308B\u3044</b>\u3002\u3060\u3044\u306F \u305C\u3093\u3076 \u3072\u3089\u3044\u305F\uFF01`));let F=Tt("div","road-track"),j=Tt("i","road-fill");j.style.width=k(b),F.appendChild(j);for(let D of ye){let W=Tt("div",`road-stop${b>=D.need?" open":""}${w&&w.next===D?" next":""}`);W.style.left=k(D.need),W.append(oi(D.face),Tt("span","",String(D.need))),F.appendChild(W)}let lt=Tt("div","road-me",`<b>${b}</b>`);return lt.style.left=k(b),F.appendChild(lt),T.appendChild(F),T}function Mt(b,P){let k=mf(P);if(!k)return null;let T=Tt("div","goal");T.appendChild(oi(k.next.face));let w=Tt("div","goal-body");w.appendChild(Tt("div","goal-say",`<span class="nb">\u300C${k.next.name}\u300D\u307E\u3067</span><wbr> <span class="nb">\u3042\u3068 <b>${k.left}\u3057\u3085\u308B\u3044</b></span>`));let F=Tt("span","gbar big"),j=Tt("i");return j.style.width=`${Math.max(0,(b-k.from)/(k.next.need-k.from)*100)}%`,F.appendChild(j),w.appendChild(F),T.appendChild(w),setTimeout(()=>{j.style.width=`${k.rate*100}%`},300),T}function Pt(b,P,k){let T=P>=b.need,w=i0(k,b),F=Tt("button",`mcard${T?"":" locked"}${t.machine===b.id?" sel":""}`);F.dataset.machine=b.id,F.style.setProperty("--mc",b.theme.base);let j=Tt("div","mview");return j.append(df(b.id),oi(b.face)),j.appendChild(Tt("div","mkind",b.kind)),T||j.appendChild(Tt("div","mlock",Ii.kagi)),F.appendChild(j),F.appendChild(Tt("div","mname",b.name)),F.appendChild(Tt("div","mnote",T?b.note:`\u3042\u3068 <b>${b.need-P}\u3057\u3085\u308B\u3044</b>\u3067 \u3072\u3089\u304F`)),F.appendChild(Tt("div",`mcount${T&&w===b.items.length?" full":""}`,T?w===b.items.length?"\u30B3\u30F3\u30D7\u30EA\u30FC\u30C8\uFF01":`<span class="gbar"><i style="width:${w/b.items.length*100}%"></i></span>${w}/${b.items.length}`:`<span class="gbar"><i style="width:${P/b.need*100}%"></i></span>${P}/${b.need}`)),{b:F,openNow:T}}function Et(b=!1){let P=xe(t),k=Ke(P).length,T=Tt("div","card machines");b||T.appendChild(q()),T.appendChild(Tt("h2","","\u3069\u306E \u3060\u3044\u3067 \u3042\u305D\u3076\uFF1F")),T.appendChild(xt(k));let w=Tt("div","mgrid");for(let F of ye){let{b:j,openNow:lt}=Pt(F,k,P);j.addEventListener("click",()=>{if(e.touch(),!lt){e.no(),j.classList.remove("shake"),j.offsetWidth,j.classList.add("shake");return}e.tap(),dt.replaceChildren(),dt.classList.remove("show"),e.machine(F.id)}),w.appendChild(j)}T.appendChild(w),et(T)}let Rt=!1;function Bt(b){it("got"),wt.replaceChildren(Tt("div","gtitle",b))}function Vt(b,P){let k=xe(t);wt.replaceChildren();let T=P.traded?"\u3053\u3046\u304B\u3093 \u305B\u3044\u308A\u3064\uFF01":b.length>1?`${b.length}\u3053 \u30B2\u30C3\u30C8\uFF01`:"\u30B2\u30C3\u30C8\uFF01";wt.appendChild(Tt("div","gtitle in",T));let w=Tt("div","plate");if(b.length===1){let{item:st,count:yt}=b[0],Ct=yt===1?st.rare?"\u30EC\u30A2\u304C \u3067\u305F\uFF01":P.traded?"\u3042\u305F\u3089\u3057\u3044 \u306A\u304B\u307E\uFF01":"\u306F\u3058\u3081\u3066 \u3068\u3063\u305F\uFF01":`${yt}\u3053\u3081\uFF01`;w.append(Tt("div",`note${yt===1?" new":""}`,Ct),Tt("div","pname",st.name))}else{let st=Tt("div","multi");for(let{item:yt,count:Ct}of b)st.appendChild(Tt("div","mitem",`${Ct===1?'<div class="newtag">\u306F\u3058\u3081\u3066\uFF01</div>':""}<div class="nm">${yt.name}</div>`));w.appendChild(st)}let F=Ke(k).length,j=b.filter(st=>st.count===1).length,lt=co(k.got);if(j){let st=P.unlocked.length?null:Mt(F-j,F);st&&w.appendChild(st)}else if(or(k.got).length){let st=Math.min(gi.normal,lt);w.appendChild(Tt("div","dabu",`${Ii.kokan}<div>${lt>=gi.normal?`\u3060\u3076\u308A\u304C <b>${lt}\u3053</b>\u3002\u307E\u3060 \u306A\u3044 \u3051\u3044\u3072\u3093\u3068 \u3053\u3046\u304B\u3093 \u3067\u304D\u308B\uFF01`:`\u3060\u3076\u308A\u304C <b>${gi.normal}\u3053</b> \u305F\u307E\u308B\u3068 \u3053\u3046\u304B\u3093 \u3067\u304D\u308B<span class="dots">${[0,1,2].map(yt=>`<i class="${yt<st?"on":""}"></i>`).join("")}</span>`}</div>`))}let D=Tt("div","row"),W=()=>{P.unlocked.length?Xt(P.unlocked[0],P):P.done?ne(P.done):e.again()};!j&&lt>=gi.normal&&or(k.got).length?D.appendChild(s("\u3053\u3046\u304B\u3093 \u3059\u308B","ghost",()=>rt())):!P.unlocked.length&&!P.done&&D.appendChild(s("\u3078\u3084\u306B \u304B\u3056\u308B","ghost",()=>e.room(b.map(st=>st.item.id)))),D.appendChild(s(P.unlocked.length||P.done?"\u3064\u304E\u3078":"\u3082\u3046\u3044\u3063\u304B\u3044","primary",W)),w.appendChild(D),wt.appendChild(w),Rt||wt.appendChild(Tt("div","mawase",`${Ii.mawasu}<span>\u3086\u3073\u3067 \u307E\u308F\u305B\u308B\uFF01</span>`))}function Xt(b,P){e.fanfare();let k=Tt("div","card win");k.appendChild(Tt("div","burst")),k.appendChild(Tt("h2","","\u3042\u305F\u3089\u3057\u3044 \u3060\u3044\u304C<wbr> \u3072\u3089\u3044\u305F\uFF01"));let{b:T}=Pt(b,999,xe(t));T.classList.add("only"),T.addEventListener("click",()=>w()),k.appendChild(T),k.appendChild(Tt("div","sub","\u3078\u3084\u306E \u304B\u3079\u3082 1\u3064 \u3075\u3048\u305F\uFF01"));let w=()=>{e.touch(),e.tap(),dt.replaceChildren(),dt.classList.remove("show"),e.machine(b.id)},F=Tt("div","row");F.appendChild(s("\u3042\u3068\u3067","ghost",()=>P.done?ne(P.done):(Z(),e.again()))),F.appendChild(s("\u3044\u3063\u3066\u307F\u308B","primary",w)),k.appendChild(F),et(k)}function ne(b){e.fanfare();let P=Ke(xe(t)).length===Yi.length,k=Tt("div","card win");k.appendChild(Tt("div","burst")),k.appendChild(Tt("h2","",P?"\u305C\u3093\u3076 \u30B3\u30F3\u30D7\u30EA\u30FC\u30C8\uFF01":"\u30B3\u30F3\u30D7\u30EA\u30FC\u30C8\uFF01"));let T=Tt("div","parade");for(let F of b.items.slice(0,12))T.appendChild(oi(F.id));k.appendChild(T),k.appendChild(Tt("p","lead",P?`${Yi.length}\u3057\u3085\u308B\u3044 \u305C\u3093\u3076 \u305D\u308D\u3048\u305F\uFF01<br><b>\u304D\u307F\u306F \u30AF\u30EC\u30FC\u30F3\u306E \u3081\u3044\u3058\u3093\u3060\uFF01</b>`:`<b>${b.name}</b>\u3092 \u305C\u3093\u3076 \u305D\u308D\u3048\u305F\uFF01<br>\u3064\u304E\u306E \u3060\u3044\u3082 \u306D\u3089\u3048\uFF01`));let w=Tt("div","row");w.appendChild(s("\u3078\u3084\u3092 \u307F\u308B","ghost",()=>{dt.classList.remove("show"),e.room()})),w.appendChild(s("\u3079\u3064\u306E \u3060\u3044\u3078","primary",()=>(e.again(),Et()))),k.appendChild(w),et(k)}function V(){let b=xe(t).coins>0,P=Tt("div","card nocoin");P.appendChild(q()),P.appendChild(Tt("h2","",b?`\u30B3\u30A4\u30F3 ${xe(t).coins}\u307E\u3044`:"\u30B3\u30A4\u30F3\u304C \u306A\u3044\uFF01")),P.appendChild(Tt("div",`coin-big${b?" aru":""}`)),P.appendChild(Tt("p","lead",b?"\u30B3\u30A4\u30F3 1\u307E\u3044\u3067 1\u304B\u3044 \u3042\u305D\u3079\u308B\uFF01<br>\u3086\u3081\u3084\u307E\u3067 <b>5\u3082\u3093</b> \u3068\u304F\u3068 <b>1\u307E\u3044</b> \u3075\u3048\u308B\u3002":"\u3086\u3081\u3084\u307E\u3067 \u3082\u3093\u3060\u3044\u3092 \u3068\u3051\uFF01<br><b>5\u3082\u3093</b> \u3068\u304F\u3068\u3001\u30B3\u30A4\u30F3 <b>1\u307E\u3044</b>\u3002"));let k=Tt("div","row"),T=()=>{dt.classList.remove("show"),e.room()};if(b||k.appendChild(s("\u3078\u3084\u3067 \u3042\u305D\u3076","ghost",T)),b)k.appendChild(s("\u30AF\u30EC\u30FC\u30F3\u306B \u3082\u3069\u308B","primary",Z));else{let w=Tt("a","primary","\u3086\u3081\u3084\u307E\u3078 \u3044\u304F");w.href="../",k.appendChild(w)}P.appendChild(k),et(P)}function be(b,{back:P=!1,title:k="\u3088\u307F\u3053\u3081\u306A\u3044\uFF01",text:T="\u30A4\u30F3\u30BF\u30FC\u30CD\u30C3\u30C8\u306B \u3064\u306A\u304C\u3063\u3066\u3044\u308B\u304B \u305F\u3057\u304B\u3081\u3066\u3001<br>\u3082\u3046\u3044\u3061\u3069 \u304A\u305B\uFF01"}={}){let w=Tt("div","card nocoin");w.appendChild(Tt("h2","",k)),w.appendChild(Tt("p","lead",T));let F=Tt("div","row");P&&F.appendChild(s("\u3082\u3069\u308B","ghost",Z)),F.appendChild(s("\u3082\u3046\u3044\u3061\u3069","primary",()=>{dt.replaceChildren(),dt.classList.remove("show"),b()})),w.appendChild(F),et(w)}let Qt=b=>{let P=()=>{b.classList.toggle("migi",b.scrollLeft+b.clientWidth<b.scrollWidth-4),b.classList.toggle("hidari",b.scrollLeft>4)};b.dataset.hashi||(b.dataset.hashi="1",b.addEventListener("scroll",P,{passive:!0})),P()},tt=null;function rt(){let b=xe(t),P=co(b.got),k=or(b.got),T=Tt("div","card kokan");T.appendChild(q()),T.appendChild(Tt("h2","","\u3060\u3076\u308A\u3092 \u3053\u3046\u304B\u3093"));let w=P>=gi.normal;if(T.appendChild(Tt("div","kfuda",k.length?`\u3060\u3076\u308A <b>${P}\u3053</b><span>${w?`<b>${gi.normal}\u3053</b> \u3060\u3059\u3068\u3001\u3059\u304D\u306A \u3051\u3044\u3072\u3093\u3092 1\u3064 \u3048\u3089\u3079\u308B\uFF01`:`\u3042\u3068 <b>${gi.normal-P}\u3053</b> \u305F\u307E\u308B\u3068\u3001\u3059\u304D\u306A \u3051\u3044\u3072\u3093\u3092 1\u3064 \u3048\u3089\u3079\u308B`}</span>`:`\u3060\u3076\u308A <b>${P}\u3053</b><span>\u3072\u3089\u3044\u3066\u3044\u308B \u3060\u3044\u306E \u3051\u3044\u3072\u3093\u306F \u305C\u3093\u3076 \u3082\u3063\u3066\u3044\u308B\uFF01</span>`)),k.length){k.some(W=>W.machine.id===tt)||(tt=(k.find(W=>W.machine.id===t.machine)||k[0]).machine.id);let j=k.find(W=>W.machine.id===tt),lt=Tt("div","tabs");for(let W of k)lt.appendChild(Object.assign(s(`<span>${s0(W.machine)}</span><small>${W.items.length}</small>`,`tab${W.machine.id===tt?" sel":""}`,()=>{tt=W.machine.id,rt()})));lt.querySelectorAll(".tab").forEach((W,st)=>W.prepend(oi(k[st].machine.face))),T.appendChild(lt);let D=Tt("div","wishes");for(let W of j.items){let st=Kc(W),yt=P>=st,Ct=Tt("button",`wish${yt?"":" dame"}${W.rare?" rare":""}`);Ct.append(oi(W.id),n0(Tt,W.name),Tt("span","price",`${st}\u3053`)),Ct.addEventListener("click",()=>{if(e.touch(),!yt){e.no(),Ct.classList.remove("shake"),Ct.offsetWidth,Ct.classList.add("shake");return}e.tap(),nt(W)}),D.appendChild(Ct)}T.appendChild(D)}et(T);let F=T.querySelector(".tab.sel");F&&F.scrollIntoView({block:"nearest",inline:"center"}),k.length&&Qt(T.querySelector(".tabs"))}function nt(b){let P=xe(t),k=hf(P.got,Kc(b));if(!k)return rt();let T=Tt("div","card kakunin");T.appendChild(Tt("h2","","\u3053\u3046\u304B\u3093 \u3059\u308B\uFF1F"));let w=Tt("div","kaeru"),F=Tt("div","from");for(let D of k){let W=Tt("div","kc");W.append(oi(D.id),Tt("small","",`${mn[D.id].name} \xD7${D.n}`)),F.appendChild(W)}let j=Tt("div","to");j.append(oi(b.id),Tt("b","",b.name)),w.append(F,Tt("div","ya",Ds(90)),j),T.appendChild(w),T.appendChild(Tt("p","sub","\u3060\u3059\u306E\u306F \u3060\u3076\u308A\u3060\u3051\u30021\u3053\u306F \u304B\u306A\u3089\u305A \u306E\u3053\u308B\u3002"));let lt=Tt("div","row");lt.appendChild(s("\u3084\u3081\u308B","ghost",rt)),lt.appendChild(s("\u3053\u3046\u304B\u3093 \u3059\u308B\uFF01","primary",()=>{dt.replaceChildren(),dt.classList.remove("show"),e.trade(b.id)})),T.appendChild(lt),et(T)}let mt=null,bt=null;function y(b){bt=b,it("room"),At.replaceChildren();let P=Tt("div","top"),k=Tt("div","tl"),T=s(`${Ii.modosu}<span>\u3082\u3069\u3059</span>`,"chip undo",()=>b.undo(),"\u3082\u3069\u3059");k.append(Tt("div","chip who",`<small>${Ke(xe(t)).length}/${Yi.length} \u3057\u3085\u308B\u3044</small>${jc(xe(t).name)}\u306E \u3078\u3084`),T);let w=Tt("div","tr"),F=r("oto2","\u304A\u3068",()=>{R(),j()}),j=()=>{F.firstElementChild.outerHTML=Ii[t.sound?t.music?"oto2":"oto1":"oto0"]};w.append(r("omakase","\u304A\u307E\u304B\u305B",()=>b.omakase()),r("moyo","\u3082\u3088\u3046\u304C\u3048",()=>{D(!lt.classList.contains("show"))}),r("kokan","\u3053\u3046\u304B\u3093",()=>rt(),co(xe(t).got)>=gi.normal&&or(xe(t).got).length?"bikkuri":""),F,r("dai","\u30AF\u30EC\u30FC\u30F3\u3078",()=>b.leave(),"deru")),j(),P.append(k,w);let lt=Tt("div","moyo"),D=we=>{lt.classList.toggle("show",we),At.classList.toggle("moyoing",we),we&&W()},W=()=>{lt.replaceChildren();let we=Ke(xe(t)).length;for(let Qe of t0){let kn=we>=Qe.need,yn=Tt("button",`sw${b.wall()===Qe.id?" sel":""}${kn?"":" locked"}`);Qe.id?yn.appendChild(df(Qe.id)):yn.appendChild(Tt("i","hoshi")),yn.appendChild(Tt("span","",kn?Qe.name:`\u3042\u3068 ${Qe.need-we}`)),yn.addEventListener("click",()=>{if(e.touch(),!kn)return e.no();e.tap(),b.setWall(Qe.id),W()}),lt.appendChild(yn)}},st=Tt("div","act");st.append(Tt("div","aname"),r("mawasu","\u307E\u308F\u3059",()=>b.turn()),r("okisa","\u304A\u304A\u304D\u3055",()=>b.size()),r("miru","\u3061\u304B\u304F\u3067",()=>b.look(!0)),r("shimau","\u3057\u307E\u3046",()=>b.putAway()));let yt=s("\u3082\u3069\u308B","primary modoru",()=>b.look(!1)),Ct=Tt("div","tray"),Nt=Tt("div","tabs"),Ft=Tt("div","items"),It=we=>{At.classList.toggle("zukan",we),ae.querySelector("span").textContent=we?"\u3068\u3058\u308B":"\u305A\u304B\u3093",Ft.scrollLeft=Ft.scrollTop=0,we&&D(!1),Qt(Nt),Qt(Ft)},ae=s(`${Ii.hirogeru}<span>\u305A\u304B\u3093</span>`,"hiroge",()=>It(!At.classList.contains("zukan")),"\u305A\u304B\u3093"),qt=Tt("div","heads");qt.append(ae,Nt),Ct.append(qt,Ft);let kt=Tt("div","rhint");mt||(mt=t.machine);let he=Ke(xe(t)).length,Ne=!1,Be=we=>{we===!0&&(Ne=!0);let Qe=!b.any();kt.textContent=he?Qe?"\u3057\u305F\u306E \u3051\u3044\u3072\u3093\u3092 \u304A\u3059\u3068 \u3078\u3084\u306B \u3067\u3066\u304F\u308B":Ne?"\u3086\u3073\u3067 \u3064\u307E\u3093\u3067 \u3059\u304D\u306A \u3068\u3053\u308D\u3078 \u3046\u3054\u304B\u305B\u308B":"":"\u30AF\u30EC\u30FC\u30F3\u3067 \u3051\u3044\u3072\u3093\u3092 \u3068\u3063\u3066 \u3053\u3053\u306B \u304B\u3056\u308C\uFF01",kt.classList.toggle("show",!!kt.textContent),T.classList.toggle("aru",b.canUndo());let kn=xe(t),yn=li[mt];Nt.replaceChildren();for(let Ze of ye){let _n=i0(kn,Ze),Yn=s(`<span>${s0(Ze)}</span><small>${_n}/${Ze.items.length}</small>`,`tab${Ze===yn?" sel":""}${he<Ze.need&&!_n?" locked":""}`,()=>{mt=Ze.id,Be(),Ft.scrollLeft=0});Yn.prepend(oi(Ze.face)),Nt.appendChild(Yn)}Ft.replaceChildren();for(let Ze of yn.items){let _n=kn.got[Ze.id]||0,Yn=b.count(Ze.id),Tn=Tt("button",`slot${_n?"":" none"}${_n&&Yn>=_n?" used":""}`);Tn.append(oi(Ze.id),n0(Tt,_n?Ze.name:"\uFF1F\uFF1F\uFF1F")),_n>1&&Tn.appendChild(Tt("span","cnt",`\xD7${_n}`)),Yn&&Tn.appendChild(Tt("span","flag",Yn>1?`\u304B\u3056\u308A ${Yn}`:"\u304B\u3056\u308A")),Tn.addEventListener("click",()=>{if(e.touch(),!_n){e.no(),C(`${yn.name}\u3067 \u3068\u308C\u308B\uFF01`);return}It(!1),Yn>=_n?b.find(Ze.id):b.add(Ze.id)}),Ft.appendChild(Tn)}let qn=Nt.querySelector(".sel");qn&&qn.scrollIntoView({block:"nearest",inline:"center"}),Qt(Nt),Qt(Ft)};return Be(),At.append(P,lt,st,yt,kt,Ct),At.classList.remove("zukan","picked","focus","moyoing"),{draw:Be,select(we){if(At.classList.toggle("picked",!!we),!we)return;let Qe=st.querySelector(".aname");Qe.textContent=mn[we.id].name,Qe.classList.toggle("naga",r0(Qe.textContent))},focus(we){At.classList.toggle("focus",we)},touched(){D(!1),Ne&&(Ne=!1,kt.classList.remove("show")),At.classList.contains("zukan")&&It(!1)},inset:()=>({top:w.getBoundingClientRect().bottom,bottom:window.innerHeight-Ct.getBoundingClientRect().top})}}let g=0;function C(b,P=""){K.textContent=b,K.className=`toast show ${P}`,clearTimeout(g),g=setTimeout(()=>K.classList.remove("show"),1500)}return vt(),{held:p,stick:()=>{let b=M.x+(M.right?1:0)-(M.left?1:0),P=M.y+(M.up?1:0)-(M.down?1:0);return{x:Math.max(-1,Math.min(1,b)),y:Math.max(-1,Math.min(1,P))}},clear:()=>{G(),p.b1=p.b2=p.grab=!1,M.left=M.right=M.up=M.down=!1},refresh:vt,mode:it,showTitle:ot,showMachines:Et,showWin:Vt,gotFrame:Bt,showNoCoin:V,showKokan:rt,showRoom:y,showError:be,close:Z,isOpen:Ut,get mode2(){return["title","play","got","room"].find(b=>i.classList.contains(`is-${b}`))},curtain:b=>new Promise(P=>{Lt.classList.toggle("shut",b),setTimeout(P,b?260:60)}),inset(){let b=window.innerHeight;if(i.classList.contains("is-title")){let j=at.querySelector(".logo"),lt=at.querySelector(".tpanel"),D=window.innerWidth<window.innerHeight*.95;if(j&&lt)return D?{top:j.getBoundingClientRect().bottom,bottom:b-lt.getBoundingClientRect().top}:{top:20,bottom:20,left:lt.getBoundingClientRect().right}}let P=o.getBoundingClientRect().bottom||60,k=window.innerWidth<window.innerHeight*.95,w=(i.classList.contains("ctl-two")?z:E).getBoundingClientRect(),F=k&&L.classList.contains("show")?L.getBoundingClientRect().bottom:0;return{top:Math.max(P,F)+4,bottom:k&&w.height?b-w.top+6:14}},setBusy:b=>{U.classList.toggle("busy",b),o.classList.toggle("ugoku",b)},wait:f,setControl(b,P=0,k="\u3064\u304B\u3080\uFF01"){i.classList.toggle("ctl-two",b!=="free"),i.classList.toggle("ctl-one",b==="one"),U.textContent=k,Y.classList.toggle("now",P===1),$.classList.toggle("now",P===2)},setSide:b=>{x=b,_.classList.toggle("sel",b)},setAtari(b){L.dataset.id!==(b||"")&&(L.dataset.id=b||"",L.replaceChildren(),L.classList.toggle("show",!!b),b&&L.append(oi(b),Tt("div","",`<small>\u3042\u305F\u308B\u3068 \u3082\u3089\u3048\u308B</small><b>${mn[b].name}</b>`)))},setHint:b=>{Q.innerHTML=b||"",Q.classList.toggle("show",!!b)},setVersion:b=>{ft.textContent=b},say:C,hush:()=>K.classList.remove("show"),turned:()=>{Rt=!0,wt.querySelector(".mawase")?.remove()},get room(){return bt}}}var lr=Math.PI*2,jM={C:0,D:2,E:4,F:5,G:7,A:9,B:11},a0=n=>440*2**((jM[n[0]]+(n[1]==="#"?1:0)+(Number(n.at(-1))+1)*12-69)/12);function po(n=1){let t=n;return()=>(t=t*16807%2147483647,t/2147483647*2-1)}function cr(n,t,e){let i=Math.ceil(t*n.sampleRate),s=n.createBuffer(1,i,n.sampleRate),r=s.getChannelData(0);for(let a=0;a<i;a+=1)r[a]=e(a/n.sampleRate,a);let o=Math.min(i,200);for(let a=0;a<o;a+=1)r[i-1-a]*=a/o;return s}function l0(n,t,e,i,s){let r=po(7),o=0,a=0;return cr(n,i,l=>{let c=e+(t-e)*Math.exp(-l*26);return o+=lr*c/n.sampleRate,a+=(r()-a)*.22,(Math.sin(o)*Math.exp(-l*(4.2/i))+Math.sin(o*1.59)*.3*Math.exp(-l*16)+a*s*Math.exp(-l*60))*.8})}function QM(n){let t=po(3);return cr(n,.09,e=>(Math.sin(lr*1480*e)*.6+Math.sin(lr*2210*e)*.35+t()*.3)*Math.exp(-e*75))}function c0(n,t){let e=[2480,3730,5270,6810];return cr(n,t,i=>e.reduce((s,r,o)=>s+Math.sin(lr*r*i)*[.5,.35,.22,.12][o]*Math.exp(-i*(5+o*3)/t),0)*.7)}function gf(n,t,e,i,s){let r=Math.max(2,Math.round(n.sampleRate/t)),o=po(Math.round(t*7)+11),a=new Float32Array(r),l=0;for(let f=0;f<r;f+=1)l+=(o()-l)*i,a[f]=l;let c=0;for(let f=0;f<r;f+=1)c=Math.max(c,Math.abs(a[f]));for(let f=0;f<r;f+=1)a[f]/=c||1;let h=0,u=cr(n,e,f=>{let d=a[h],m=a[(h+1)%r];return a[h]=(d*.5+m*.5)*s,h=(h+1)%r,d*Math.min(1,f*900)*.8});return u.tune=t*(r-.5)/n.sampleRate,u}function tS(n,t){return cr(n,1.5,e=>(Math.sin(lr*t*e)*Math.exp(-e*3.1)+Math.sin(lr*t*3.01*e)*.22*Math.exp(-e*8)+Math.sin(lr*t*5.4*e)*.08*Math.exp(-e*18))*Math.min(1,e*500)*.75)}var h0="A5 . B5 A5 G5 . E5 . | G5 . A5 . E5 . . . | D5 . E5 G5 A5 . G5 E5 | D5 . . . . . . . | A5 . B5 D6 B5 . A5 . | G5 A5 B5 . A5 . . . | A5 . G5 E5 G5 . E5 D5 | E5 . D5 . D5 . . .",u0="B5 . B5 . A5 B5 D6 . | B5 . A5 G5 A5 . . . | G5 . G5 . E5 G5 A5 . | G5 . E5 D5 E5 . . . | D5 E5 G5 . A5 . B5 . | D6 . B5 A5 B5 . . . | A5 . G5 E5 D5 . E5 G5 | D5 . . . D5 . . .",f0=Array(8).fill(". . . . . . . .").join(" | "),th="D4 A4 D5 A4 E5 A4 D5 A4 | D4 A4 D5 A4 E5 A4 D5 A4 | G4 B4 D5 B4 E5 B4 D5 B4 | D4 A4 D5 A4 D5 . A4 . | G4 B4 D5 B4 E5 B4 D5 B4 | G4 B4 D5 B4 A4 D5 E5 D5 | A4 D5 E5 D5 A4 D5 E5 D5 | D4 A4 D5 A4 D5 . . .",d0="D5 . D5 E5 G5 . E5 . | D5 E5 D5 B4 A4 . . . | G4 A4 B4 . D5 . B4 A4 | G4 . B4 . A4 . . . | D5 . D5 E5 G5 A5 G5 . | E5 G5 E5 D5 E5 . . . | D5 E5 D5 B4 A4 B4 D5 E5 | D5 . . . D4 . . .",ho="D3 . . . A2 . . . | D3 . . . A2 . . . | G2 . . . D3 . . . | D3 . . . A2 . . . | G2 . . . D3 . . . | G2 . . . A2 . . . | A2 . . . E3 . . . | D3 . . . D3 . . .",xf="o . . d o . x . | o . . d o . x . | o . . d o . x . | o . d d o d o . | o . . d o . x . | o . . d o . x . | o . . d o . x . | o d o d o . o .",p0="o . d d o . x x | o . d d o . x . | o . d d o . x x | o d d o . d o . | o . d d o . x x | o . d d o . x . | o d d o d d o d | o o . d o . . .",eS="o . . . o . . . | o . . . o . x . | o . . . o . . . | o . . . o . x . | o . . . o . . . | o . . . o . x . | o . . . o . . . | o . d d o . . .",uo=Array(8).fill("C . c c C . c c").join(" | "),m0="A5 . . E5 G5 . . . | E5 . . D5 E5 . . . | D5 . E5 . G5 . A5 . | G5 . . . . . . . | B5 . . A5 G5 . . . | A5 . . G5 E5 . . . | D5 . E5 . G5 . E5 . | D5 . . . . . . .",nS="D5 . . G5 . . B5 . | A5 . . . G5 . . . | E5 . . A5 . . G5 . | E5 . . . . . . . | G5 . . B5 . . D6 . | B5 . . . A5 . . . | G5 . E5 . D5 . E5 . | D5 . . . . . . .",eh="G3 D4 B4 D4 G3 D4 B4 D4 | E3 B3 G4 B3 E3 B3 G4 B3 | G3 D4 B4 D4 A3 E4 A4 E4 | G3 D4 G4 D4 G3 D4 G4 . | E3 B3 G4 B3 E3 B3 G4 B3 | A3 E4 A4 E4 A3 E4 A4 E4 | G3 D4 B4 D4 A3 D4 A4 D4 | G3 D4 G4 . G3 . . .",iS={matsuri:{bpm:122,swing:.13,parts:[{tai:eS,kane:uo,sami:th,bass:ho},{fue:h0,sami:th,bass:ho,tai:xf,kane:uo},{fue:u0,sami:th,bass:ho,tai:xf,kane:uo},{fue:f0,sami:d0,bass:ho,tai:p0,kane:uo},{fue:h0,sami:d0,bass:ho,tai:xf,kane:uo},{fue:u0,sami:th,bass:ho,tai:p0,kane:uo}]},heya:{bpm:84,swing:0,parts:[{suzu:m0,koto:eh},{suzu:nS,koto:eh},{suzu:f0,koto:eh},{suzu:m0,koto:eh}]}},sS=n=>n.split("|").flatMap(t=>t.trim().split(/\s+/));function rS(n){let t=n.createDynamicsCompressor();t.threshold.value=-13,t.knee.value=10,t.ratio.value=7,t.attack.value=.004,t.release.value=.16,t.connect(n.destination);let e=n.createGain();e.gain.value=.42,e.connect(t);let i=n.createGain();i.gain.value=.9,i.connect(t);let s=n.createGain();s.gain.value=.2;let r=n.createDelay(.5);r.delayTime.value=.19;let o=n.createGain();o.gain.value=.32;let a=n.createBiquadFilter();a.type="lowpass",a.frequency.value=2600,r.connect(a).connect(o).connect(r),a.connect(s).connect(t);let l={o:l0(n,150,66,.6,1.1),d:l0(n,200,108,.26,.8),x:QM(n),C:c0(n,.34),c:c0(n,.07)},c={},h=(M,p)=>{let E=M+p;if(!c[E]){let O=a0(p);c[E]=M==="bell"?tS(n,O):M==="bass"?gf(n,O,1,.25,.992):M==="koto"?gf(n,O,1.5,.4,.9965):gf(n,O,.55,.85,.985)}return c[E]},u=(M,p,E,O=i,{rate:N=1,send:H=0}={})=>{let G=n.createBufferSource();G.buffer=M,G.playbackRate.value=N*(M.tune||1);let U=n.createGain();if(U.gain.value=E,G.connect(U).connect(O),H){let z=n.createGain();z.gain.value=H,U.connect(z).connect(r)}return G.start(p),G},f=cr(n,1.2,(()=>{let M=po(29);return()=>M()*.5})());function d(M,p,E,O){let N=a0(M),H=n.createGain();H.gain.setValueAtTime(1e-4,p),H.gain.linearRampToValueAtTime(O,p+.035),H.gain.setValueAtTime(O,p+Math.max(.05,E*.7)),H.gain.linearRampToValueAtTime(1e-4,p+E);let G=n.createOscillator();G.frequency.value=5.6;let U=n.createGain();U.gain.setValueAtTime(0,p),U.gain.linearRampToValueAtTime(N*.011,p+Math.min(.4,E)),G.connect(U);for(let[Q,K,ft]of[[1,.62,"sine"],[2,.2,"sine"],[3,.07,"sine"],[1,.12,"triangle"]]){let St=n.createOscillator();St.type=ft,St.frequency.setValueAtTime(N*Q*.955,p),St.frequency.exponentialRampToValueAtTime(N*Q,p+.05),U.connect(St.frequency);let wt=n.createGain();wt.gain.value=K,St.connect(wt).connect(H),St.start(p),St.stop(p+E+.02)}let z=n.createBufferSource();z.buffer=f,z.loop=!0;let X=n.createBiquadFilter();X.type="bandpass",X.frequency.value=N*2,X.Q.value=1.2;let Y=n.createGain();Y.gain.value=.16,z.connect(X).connect(Y).connect(H),z.start(p),z.stop(p+E+.02),G.start(p),G.stop(p+E+.02),H.connect(e);let $=n.createGain();$.gain.value=.42,H.connect($).connect(r)}function m(M){let p=iS[M],E=30/p.bpm,O=p.parts.map(H=>Object.fromEntries(Object.entries(H).map(([G,U])=>[G,sS(U)]))),N=64;return{half:E,steps:N*O.length,at(H,G){let U=O[Math.floor(H/N)%O.length],z=H%N,X=G+(z%2?p.swing*E:0),Y=Q=>{let K=1;for(;z+K<N&&Q[z+K]==="."&&K<6;)K+=1;return K*E},$=1+.12*Math.sin(H*7.3);U.fue&&U.fue[z]!=="."&&d(U.fue[z],X,Y(U.fue)*.94,.3*$),U.sami&&U.sami[z]!=="."&&u(h("sami",U.sami[z]),X,.3*(z%4?.8:1)*$,e,{send:.12}),U.bass&&U.bass[z]!=="."&&u(h("bass",U.bass[z]),X,.55,e),U.tai&&U.tai[z]!=="."&&u(l[U.tai[z]],X,{o:.62,d:.36,x:.2}[U.tai[z]]*$,e,{send:.08}),U.kane&&U.kane[z]!=="."&&u(l[U.kane[z]],X,{C:.075,c:.05}[U.kane[z]]*$,e),U.suzu&&U.suzu[z]!=="."&&u(h("bell",U.suzu[z]),X,.34*$,e,{send:.5}),U.koto&&U.koto[z]!=="."&&u(h("koto",U.koto[z]),X,.3*(z%4?.75:1)*$,e,{send:.25})}}}function S(M,p,E,{type:O="sine",vol:N=.2,to:H=null,send:G=0,a:U=.008}={}){let z=n.createOscillator(),X=n.createGain();if(z.type=O,z.frequency.setValueAtTime(M,p),H&&z.frequency.exponentialRampToValueAtTime(H,p+E),X.gain.setValueAtTime(1e-4,p),X.gain.exponentialRampToValueAtTime(N,p+U),X.gain.exponentialRampToValueAtTime(1e-4,p+E),z.connect(X).connect(i),G){let Y=n.createGain();Y.gain.value=G,X.connect(Y).connect(r)}z.start(p),z.stop(p+E+.03)}let v=cr(n,1.6,(()=>{let M=po(91);return()=>M()})());function x(M,p,{f:E=1200,to:O=null,q:N=.8,vol:H=.2,type:G="bandpass",a:U=.005,send:z=0}={}){let X=n.createBufferSource();X.buffer=v,X.loop=!0;let Y=n.createBiquadFilter();Y.type=G,Y.Q.value=N,Y.frequency.setValueAtTime(E,M),O&&Y.frequency.exponentialRampToValueAtTime(O,M+p);let $=n.createGain();if($.gain.setValueAtTime(1e-4,M),$.gain.exponentialRampToValueAtTime(H,M+U),$.gain.exponentialRampToValueAtTime(1e-4,M+p),X.connect(Y).connect($).connect(i),z){let Q=n.createGain();Q.gain.value=z,$.connect(Q).connect(r)}X.start(M,E%10/10),X.stop(M+p+.03)}let _=(M,p,E=.3,O=.4)=>u(h("bell",M),p,E,i,{send:O}),R={tap:M=>{x(M,.03,{f:2600,vol:.12}),S(760,M,.06,{type:"triangle",vol:.12,to:980})},down:M=>{u(l.x,M,.35),S(420,M,.75,{type:"triangle",to:150,vol:.09}),S(63,M,.7,{type:"sawtooth",to:48,vol:.05})},grab:M=>{x(M,.05,{f:3200,vol:.3,q:1.4}),u(l.x,M+.02,.5),u(l.d,M+.02,.5),_("A5",M+.07,.22),_("D6",M+.15,.22)},weak:M=>{x(M,.05,{f:2400,vol:.2,q:1.4}),S(330,M+.05,.14,{type:"triangle",vol:.14,to:300}),S(300,M+.22,.2,{type:"triangle",vol:.14,to:235})},miss:M=>{x(M,.12,{f:900,to:400,vol:.18}),S(294,M+.05,.16,{type:"triangle",vol:.15}),S(233,M+.23,.34,{type:"triangle",vol:.15,to:196})},slip:M=>{S(1040,M,.42,{vol:.13,to:330}),S(392,M+.46,.14,{type:"triangle",vol:.14}),S(330,M+.62,.32,{type:"triangle",vol:.14,to:262})},cut:M=>{x(M,.05,{f:5200,vol:.32,q:1.8}),x(M+.07,.08,{f:3600,vol:.3,q:1.8}),S(700,M+.16,.34,{vol:.1,to:210})},bounce:(M,p=1)=>{S(780+p*95,M,.09,{type:"triangle",vol:.2/p**.5,to:520}),u(l.x,M,.2/p**.5)},pofu:(M,p=1)=>{x(M,.09,{f:420,vol:.2*p,q:.6,type:"lowpass"}),S(150,M,.1,{vol:.16*p,to:85})},push:M=>x(M,1.2,{f:500,to:340,vol:.07,q:1.2,a:.1}),restock:M=>{["G5","B5","D6"].forEach((p,E)=>_(p,M+E*.08,.2));for(let p=0;p<5;p+=1)u(l.d,M+.25+p*.09,.22)},get:M=>{for(let p=0;p<7;p+=1)u(l.d,M+p*.065,.2+p*.045);u(l.o,M+.47,.75,i,{send:.2}),u(l.C,M+.47,.16)},door:M=>{u(l.o,M,.5),x(M,.08,{f:700,vol:.25,q:.8})},roll:M=>{for(let p=0;p<4;p+=1)u(l.d,M+p*.1,.3-p*.05,i,{rate:.8+p*.08})},jump:M=>{S(330,M,.42,{vol:.17,to:1180}),x(M,.4,{f:900,to:3200,vol:.07,q:1})},land:M=>{u(l.o,M,.8,i,{send:.25}),u(l.C,M,.2),["D5","G5","A5","D6"].forEach((p,E)=>_(p,M+E*.075,.27)),_("G6",M+.36,.3),_("D6",M+.36,.22)},fresh:M=>{[["A5",0],["B5",.11],["D6",.22],["B5",.33],["D6",.44],["E6",.55],["G6",.7]].forEach(([p,E])=>_(p,M+E,.24)),R.cheer(M+.1,.8)},rare:M=>{["G5","B5","D6","G6","B6"].forEach((p,E)=>_(p,M+E*.07,.24)),x(M+.1,1.1,{f:6500,vol:.05,q:2,a:.2,send:.5}),R.cheer(M+.2,1)},open:M=>{x(M,.05,{f:2e3,vol:.3}),S(520,M,.16,{type:"triangle",vol:.2,to:1250}),["D6","G6"].forEach((p,E)=>_(p,M+.1+E*.08,.24))},kata:M=>{for(let p=0;p<7;p+=1)u(l.x,M+p*.1,.16+p%2*.08)},hanabi:(M,p=1)=>{S(620,M,.55,{vol:.035*p,to:1500}),u(l.o,M+.58,.55*p,i,{rate:.72,send:.5}),x(M+.58,.5,{f:300,vol:.16*p,type:"lowpass",q:.5,send:.4});for(let E=0;E<9;E+=1)x(M+.8+E*.055+E%3*.02,.03,{f:4200+E*230,vol:.05*p,q:1})},cheer:(M,p=1)=>{let E=po(5);for(let O=0;O<26;O+=1)x(M+O*.05+(E()+1)*.03,.03,{f:1500+(E()+1)*700,vol:.3*p*Math.min(1,(26-O)/9),q:.9})},fanfare:M=>{u(l.o,M,.8,i,{send:.3}),u(l.o,M+.3,.8,i,{send:.3});for(let p=0;p<6;p+=1)u(l.d,M+.6+p*.06,.3+p*.05);u(l.o,M+.98,.95,i,{send:.4}),u(l.C,M+.98,.22),[["D5",0],["G5",.3],["A5",.6],["B5",.72],["D6",.84],["G6",.98]].forEach(([p,E])=>_(p,M+E,.32)),_("B5",M+.98,.24),_("D6",M+.98,.24),R.cheer(M+1,1.2)},kokan:M=>{["D6","B5","G5"].forEach((p,E)=>_(p,M+E*.09,.2)),["G5","B5","D6","G6"].forEach((p,E)=>_(p,M+.42+E*.08,.26))},motsu:M=>S(420,M,.09,{vol:.14,to:700}),oku:M=>{R.pofu(M,1),_("D6",M+.03,.1)},naku:(M,p=0)=>{let E=560+p%7*70;S(E,M,.12,{type:"triangle",vol:.13,to:E*1.55}),S(E*1.35,M+.13,.15,{type:"triangle",vol:.13,to:E*1.1})},nashi:M=>{S(240,M,.09,{type:"triangle",vol:.16}),S(200,M+.11,.14,{type:"triangle",vol:.16})}},A=null;function L(M,p,E=1){if(M&&!A){let O=n.createGain();O.gain.setValueAtTime(1e-4,p);let N=n.createBiquadFilter();N.type="lowpass",N.frequency.value=620,N.Q.value=2;let H=[[86,"sawtooth",.5],[129.6,"square",.22],[173,"sawtooth",.16]].map(([z,X,Y])=>{let $=n.createOscillator();$.type=X,$.frequency.value=z;let Q=n.createGain();return Q.gain.value=Y,$.connect(Q).connect(N),$.start(p),{o:$,f:z}}),G=n.createOscillator();G.frequency.value=13;let U=n.createGain();U.gain.value=120,G.connect(U).connect(N.frequency),G.start(p),N.connect(O).connect(i),A={g:O,list:H,wob:G}}if(A){A.g.gain.setTargetAtTime(M?.055:1e-4,p,M?.05:.07);for(let{o:O,f:N}of A.list)O.frequency.setTargetAtTime(N*(M?E:.7),p,.08)}}return{music:e,fx:i,song:m,sfx:R,motor:L,bank:l,string:h,play:u,fue:d}}var Oe=null,us=null,fo=!0,x0=!0,_f=null,je=null,g0=0,vf="";function oS(){if(!Oe){let n=window.AudioContext||window.webkitAudioContext;if(!n)return!1;try{Oe=new n({latencyHint:"interactive"}),us=rS(Oe)}catch{return Oe=null,!1}}return Oe.state!=="running"&&!document.hidden&&Oe.resume().catch(()=>{}),!0}var Mf={matsuri:.25,heya:.36};function aS(){if(!(!je||!Oe||Oe.state!=="running"))for(je.t<Oe.currentTime-.2&&(je.t=Oe.currentTime+.05);je.t<Oe.currentTime+.45;)je.s.at(je.i%je.s.steps,je.t),je.i+=1,je.t+=je.s.half}function yf(){let n=fo&&x0&&_f?_f:null;if(!us||n===(je&&je.name))return;let t=us.music.gain,e=Oe.currentTime;if(t.cancelScheduledValues(e),je&&t.setTargetAtTime(1e-4,e,.12),je=null,!n)return;let i=us.song(n);je={name:n,s:i,i:0,t:e+.55},t.setTargetAtTime(Mf[n],e+.5,.05),g0||(g0=setInterval(aS,120))}var te={unlock(){fo&&oS()&&yf()},set({sound:n,music:t}){fo=n,x0=t,n||te.hum(!1),Oe&&!n?Oe.suspend().catch(()=>{}):Oe&&Oe.state!=="running"&&Oe.resume().catch(()=>{}),yf()},scene(n){_f=n,yf()},play(n,t){!fo||!us||Oe.state!=="running"||us.sfx[n](Oe.currentTime+.005,t)},duck(n=2){if(!je)return;let t=us.music.gain,e=Oe.currentTime;t.cancelScheduledValues(e),t.setTargetAtTime(Mf[je.name]*.28,e,.05),t.setTargetAtTime(Mf[je.name],e+n,.35)},hum(n,t=1){let e=n?String(Math.round(t*20)):"";if(e!==vf){if(vf=e,!us||n&&(!fo||Oe.state!=="running")){vf="";return}us.motor(n,Oe.currentTime,t)}},sleep(n){Oe&&(n?(te.hum(!1),Oe.suspend().catch(()=>{})):fo&&Oe.resume().catch(()=>{}))},get state(){return Oe?Oe.state:"none"},get playing(){return je?je.name:""}};var fs=(()=>{try{return window.localStorage}catch{return{getItem:()=>null,setItem(){}}}})();(async()=>{try{await document.fonts.load('900 40px "Zen Maru"',"\u307E\u3093\u307E\u308B\u30AF\u30EC\u30FC\u30F3\u3068\u308A\u3060\u3057\u3050\u3061")}catch{}let n=document.getElementById("root"),t=new URLSearchParams(location.search),e=jm(fs),i=T=>{$c(fs,e);let w=T(xe(e));return cf(fs,e),w},s=()=>i(()=>{}),r=()=>{if(e.isLinked)try{history.replaceState(null,"",`?p=${encodeURIComponent(xe(e).id)}`)}catch{}},o=Zc(fs);if(o){lf(e,o);let T=e.players.findIndex(w=>w.id===t.get("p"));T>=0&&(e.cur=T)}function a(){if(!e.isLinked)return 0;let T=Zc(fs);if(!T)return 0;let w=Ym(),F=0,j=!1;$c(fs,e);for(let lt of T){let D=e.players.find(yt=>yt.id===lt.id);if(!D)continue;let{gained:W,...st}=$m(D,Zm(lt,w),w);Object.keys(st).some(yt=>D[yt]!==st[yt])&&(j=!0),Object.assign(D,st),D===xe(e)&&(F=W)}return j&&cf(fs,e),F}function l(){let T=$c(fs,e),w=e.isLinked&&Zc(fs);if(w){let{id:j}=xe(e);lf(e,w),e.cur=Math.max(0,e.players.findIndex(lt=>lt.id===j))}let F=a();S&&(S.owned=new Set(Ke(xe(e)))),q.refresh(),x==="title"&&(T||F)&&document.activeElement?.tagName!=="INPUT"&&q.showTitle()}a(),te.set(e);let c=qm(n),h=c.renderer.domElement,u=Number(t.get("seed"))||Date.now()%1e5+1,f=T=>Ke(xe(e)).length>=T.need,d=0,m=li[e.machine]&&f(li[e.machine])?li[e.machine]:ye[0],S=null,v=0,x="title",_=!0,R=!1,A=!1,L=[],M=0,p=null,E=null,O=!1,N=0,H=!1;navigator.serviceWorker?.addEventListener("controllerchange",()=>H=!0);let G=T=>q.showError(()=>H?location.reload():T(),{back:!!S}),U=!1,z=T=>{let w=xe(e).luck?.[T];return Number.isInteger(w)&&w>0?w:0},X=T=>T.luck={...T.luck,[m.id]:S.miss},Y=()=>e.isLinked&&!(xe(e).coins>0),$=()=>m.mode!=="tako"&&S.balls.some(T=>!T.held&&!T.hang&&T.x<pt.HX&&T.z>pt.HZ&&(T.vy<-.5||T.y<0)),Q=()=>L.length>0||S.claw.t<2.5&&$(),K=0,ft=!1,St=T=>{ft=!0,te.play("nashi"),q.say(T)},wt=0,At=()=>x==="play"&&!!S&&wt<20&&(S.claw.state!=="move"||Q());function at(){let T=new Set(Ke(xe(e))),w=(lt,D)=>lt.items.filter(W=>T.has(W.id)).map(W=>W.id).sort(()=>Math.random()-.5).slice(0,D),F=ye.filter(lt=>lt!==m&&lt.items.some(D=>T.has(D.id))).sort(()=>Math.random()-.5),j=[...F[0]?w(F[0],2):[],...w(m,2),...F[1]?w(F[1],2):[]];c.setGuests([...j,...w(m,4).filter(lt=>!j.includes(lt))].slice(0,6))}async function dt(T){let w=li[T]||ye[0];return await c.setMachine(w)?(m=w,e.machine=m.id,s(),d+=1,S=$f(u+d*97+ye.indexOf(m)*1e3,Ke(xe(e)),m,z(m.id)),v=0,L=[],at(),!0):!1}async function Lt(T){if(!O){O=!0,_=!0,te.hum(!1),await q.curtain(!0);try{Rt(),c.reveal.stop(),(!S||m.id!==T||N)&&await dt(T),Ut(),c.snap(),O=!1,await q.curtain(!1)}catch{S&&x!=="title"&&Ut(),O=!1,await q.curtain(!1),G(()=>Lt(T))}}}function Ut(){x="play",q.mode("play"),c.setMode("play"),c.setSide(!1),q.setSide(!1),q.clear(),q.refresh(),_=!1,v=0,ft=!1,Xt(),et(),te.scene("matsuri")}function Z(){if(!O){if(At())return q.wait();Rt(),c.reveal.stop(),x="title",_=!0,q.setHint(""),q.setAtari(null),q.showTitle(),c.setMode("title"),c.setSide(!1),et(),te.scene("matsuri")}}let et=()=>{(x==="title"||x==="play")&&c.setInset(q.inset()),c.setLift(c.size.aspect>1?.075:.062),x==="room"&&p&&(p.resize(c.size.W,c.size.H),p.setInset(E.inset()))},q=o0(n,e,{touch:()=>te.unlock(),tap:()=>te.play("tap"),no:()=>te.play("nashi"),fanfare:()=>{te.duck(3),te.play("fanfare"),c.celebrate(!0)},sound:()=>{te.set(e),te.unlock(),s()},title:Z,start:async()=>{O||(N||!f(m)?await Lt(f(m)?m.id:ye[0].id):(at(),Ut()),x==="play"&&!q.isOpen()&&ye.filter(f).length>1&&q.showMachines())},midway:At,grab:()=>{if(x!=="play"||m.control!=="free"||O||Q())return;if(Y()){S.claw.state==="move"&&!q.isOpen()&&q.showNoCoin();return}let T=S.claw;if(T.state==="move"){if(!ft&&m.mode!=="tako"&&Math.hypot(T.x-pt.HOMEX,T.z-pt.HOMEZ)<.3)return St("\u3055\u304D\u306B \u30AF\u30EC\u30FC\u30F3\u3092 \u3046\u3054\u304B\u305B\uFF01");R=!0}},side:T=>c.setSide(T),machine:T=>x==="play"&&T===m.id?Ut():Lt(T),pause:()=>{_=!0,te.hum(!1)},resume:()=>{_=x==="title"||x==="room",x==="play"&&Xt()},change:()=>{r(),!f(m)||N?(N+=1,dt(f(m)?m.id:ye[0].id).catch(()=>{}).finally(()=>N-=1)):(S.owned=new Set(Ke(xe(e))),S.miss=z(m.id),at()),s()},again:()=>{c.reveal.stop(),Ut()},room:T=>Et(T),trade:T=>nt(T),rename:T=>i(w=>w.name=T)});q.setVersion("1.2.0");let it=T=>!!mn[T],vt="",_t=[],ot=null,xt=!1;function Mt(T){i(w=>{let F=_a(w,it);xt||_t.push({w:F.w,put:F.put}),_t.length>60&&_t.shift(),w.room={w:vt,put:T,seen:!0}}),E&&E.draw()}let Pt={count:T=>p.count(T),any:()=>p.toys.length>0,wall:()=>vt,setWall:T=>{vt=T,p.setWall(T),Mt(p.data()),te.play("open")},turn:()=>{p.turn(),te.play("motsu")},size:()=>{p.resizeToy(),te.play("naku",3)},look:T=>{p.look(T),E.focus(p.focus),T&&te.play("naku",2)},putAway:()=>{p.put(),E.select(null),te.play("pofu")},add:async T=>{if(p.full)return q.say("\u3078\u3084\u304C \u3044\u3063\u3071\u3044\uFF01");let w=await p.add(T).catch(()=>q.say("\u3088\u307F\u3053\u3081\u306A\u3044\uFF01"));!w||x!=="room"||(E.select(w),te.play("oku"))},find:T=>{let w=p.find(T);w&&(E.select(w),te.play("naku",T.length))},canUndo:()=>_t.length>0,undo:async()=>{if(xt||!_t.length)return;let{w:T,put:w}=_t.pop();xt=!0;try{T!==vt&&p.setWall(vt=T),await p.set(_a({...xe(e),room:{put:w}},it).put),te.play("kokan")}catch{q.say("\u3088\u307F\u3053\u3081\u306A\u3044\uFF01")}xt=!1,x==="room"&&(E.select(null),E.draw())},omakase:async()=>{if(!xt){te.play("restock");try{await p.omakase(Ke(xe(e)))}catch{q.say("\u3088\u307F\u3053\u3081\u306A\u3044\uFF01");return}x==="room"&&(E.select(null),E.draw())}},leave:()=>Lt(m.id)};async function Et(T=[]){if(!O){O=!0,q.close(),_=!0,te.hum(!1),await q.curtain(!0);try{c.reveal.stop(),p||(p=e0(c.renderer)),x="room";let w=xe(e),F=_a(w,it);vt=li[F.w]&&f(li[F.w])?F.w:"",F.w=vt,ot!==w&&(_t=[]),ot=w,E=q.showRoom(Pt),et(),te.scene("heya"),await p.open(F,Mt),!F.seen&&!F.put.length&&(xt=!0,await p.omakase(Ke(w),8).finally(()=>xt=!1));for(let j of T)p.count(j)<(w.got[j]||0)&&!p.full&&await p.add(j);E.draw(!F.seen),E.select(p.picked),O=!1,await q.curtain(!1)}catch{O=!1,x="room",Rt(),Ut(),await q.curtain(!1),G(()=>Et(T))}}}function Rt(){x==="room"&&(p.close(),E=null,c.sweepAll([]),c.resize(),x="play")}let Bt={},Vt=(T,w)=>`<span class="nb">${T}</span><wbr> <span class="nb">${w}</span>`;function Xt(){let T=m.mode==="tako"?"\u304A\u3068\u3059\uFF01":m.mode==="push"?"\u304A\u3059\uFF01":m.multi>1?"\u3059\u304F\u3046\uFF01":"\u3064\u304B\u3080\uFF01";if(q.setAtari(m.mode==="tako"&&S.tako&&!S.tako.won?S.tako.prize:null),m.control!=="free"){q.setControl(m.control,v<=1?1:v<=3?2:0,T),v<=1?q.setHint(m.control==="one"?Vt("\u2460\u3092 \u304A\u3057\u3066 \u3088\u3053\u3078\uFF01","\u3072\u3082\u306E \u3046\u3048\u3067 \u306F\u306A\u3059\u3068 \u3061\u3087\u304D\u3093\uFF01"):Vt("\u2460\u3092 \u304A\u3057\u3066 \u3088\u3053\u3078\uFF01","\u306F\u306A\u3059\u3068 \u3068\u307E\u308B")):v<=3?q.setHint(Vt("\u2461\u3092 \u304A\u3057\u3066 \u304A\u304F\u3078\uFF01",`\u306F\u306A\u3059\u3068 ${m.mode==="hook"?"\u30D5\u30C3\u30AF\u304C \u304A\u308A\u308B\uFF01":"\u3064\u304B\u3080\uFF01"}`)):q.setHint("");return}q.setControl("free",0,T),m.mode==="push"?q.setHint(Bt.push?"":Vt("\u3051\u3044\u3072\u3093\u306E \u307F\u304E\u306B \u304A\u308D\u3057\u3066\u3001","\u3072\u3060\u308A\u306E \u3042\u306A\u3078 \u304A\u3057\u3060\u305B\uFF01")):m.mode==="tako"?q.setHint(Bt.tako?"":Vt("\u304D\u3093\u306E \u3042\u306A\u3092 \u306D\u3089\u3063\u3066 \u304A\u3068\u305B\uFF01","\u306F\u3044\u308C\u3070 \u3051\u3044\u3072\u3093\u304C \u3082\u3089\u3048\u308B")):e.hinted?q.setHint(""):A?q.setHint(Vt("\u3042\u304B\u3044 \u308F\u3092 \u3051\u3044\u3072\u3093\u306B \u304B\u3055\u306D\u3066","\u300C\u3064\u304B\u3080\uFF01\u300D")):q.setHint(Vt("\u307E\u308B\u3044 \u30DC\u30BF\u30F3\u3092 \u304A\u3057\u3066","\u30AF\u30EC\u30FC\u30F3\u3092 \u3046\u3054\u304B\u305B\uFF01"))}let ne={weak:["weak","\u3042\u3076\u306A\u3044\u2026\uFF01"],near:["slip","\u304A\u3057\u3044\uFF01 \u3068\u306A\u308A\u306E \u3042\u306A\uFF01"],out:["miss","\u306F\u305A\u308C\uFF01"],dull:["slip","\u304D\u308C\u306A\u304B\u3063\u305F\uFF01 \u304A\u3057\u3044\uFF01"],empty:["miss","\u304B\u3089\u3076\u308A\uFF01"],slip:["slip","\u304A\u3061\u305F\uFF01 \u304A\u3057\u3044\uFF01"],push:["push",""]},V=null;function be(){if(!V||S.claw.state!=="carry"||$())return;let T=S.balls.some(w=>V.has(w.id)&&V.get(w.id)-w.x>.12);V=null,te.play(T?"slip":"miss"),q.say(T?"\u304A\u3057\u3044\uFF01 \u3082\u3046 \u3059\u3053\u3057\uFF01":"\u304B\u3089\u3076\u308A\uFF01")}function Qt(T){if(T.type==="down")ft=!1,V=null,te.play("down"),(m.mode==="push"||m.mode==="tako")&&(Bt[m.mode]=!0),!e.hinted&&m.control==="free"&&m.mode==="grab"&&(e.hinted=!0),i(w=>{X(w),e.isLinked&&(w.coins=Math.max(0,(w.coins||0)-1))}),e.isLinked&&q.refresh(),Xt();else if(T.type==="grab"&&T.secure)te.play("grab"),q.say(T.n>1?`${T.n}\u3053 \u304C\u3063\u3061\u308A\uFF01`:"\u304C\u3063\u3061\u308A\uFF01","good");else if(T.type==="cut")te.play("cut"),q.say("\u3061\u3087\u304D\u3093\uFF01","good");else if(T.type==="bounce")te.play("bounce",T.n);else if(T.type==="miss")te.play("miss"),q.say(m.mode==="grab"?"\u3059\u3079\u3063\u305F\uFF01":"\u304A\u3057\u3044\uFF01");else if(T.type==="restock")x==="play"&&(te.play("restock"),q.say("\u3051\u3044\u3072\u3093 \u3064\u3044\u304B\uFF01","good"));else if(T.type==="win")tt(T);else{T.type==="push"&&(V=new Map(S.balls.map(F=>[F.id,F.x])));let w=ne[T.type==="grab"?"weak":T.type];if(!w)return;te.play(w[0]),w[1]&&q.say(w[1])}}function tt(T){let w=xe(e),F=i(()=>{let j=m.capsule?Of(new Set(Ke(w)),Math.random):mn[T.kind];return j&&(w.got[j.id]=(w.got[j.id]||0)+1),X(w),j});F&&(V=null,S.owned=new Set(Ke(w)),m.capsule&&c.prepare([F.id]).catch(()=>{}),c.celebrate(),te.duck(4),te.play("get"),q.say("\u3068\u308C\u305F\uFF01","good"),q.setHint(""),L.push({kind:m.capsule?T.kind:F.id,item:F,count:w.got[F.id]}),M=S.time+(m.pit?.7:m.multi>1?.55:.4))}function rt(T,{traded:w=!1,machine:F=m}={}){let j=xe(e),lt=Ke(j).length,D=T.filter(Ft=>Ft.count===1).length,W=lt-D,st={traded:w,unlocked:ye.filter(Ft=>Ft.need>W&&Ft.need<=lt),done:D>0&&F.items.every(Ft=>j.got[Ft.id]>0)?F:null},yt=T.some(Ft=>Ft.count===1&&Ft.item.rare);x="got",q.clear(),q.gotFrame(""),q.setHint(""),et();let Ct=()=>{q.refresh(),q.showWin(T,st)},Nt=()=>c.startReveal(T.map(Ft=>({kind:Ft.kind,item:Ft.item.id,count:Ft.count})),{rare:yt,quick:!D,onCue:Ft=>{if(x==="got")if(Ft==="ready")te.play(yt?"rare":D?"fresh":"naku",4),Ct();else if(Ft==="land"){te.play("land");let It=D?130:50;c.reveal.confetti(c.size.aspect>1?7:9,0,.6,It,1),m.capsule&&!w&&te.play("kata")}else Ft.startsWith("open")?(te.play("open"),c.reveal.confetti(7,0,.4,70,.8)):(Ft==="jump"&&q.hush(),te.play(Ft))}});try{Nt()}catch{c.reveal.stop(),Ct()}}async function nt(T){if(O)return;let w=xe(e),F=i(()=>{let lt=Qm(w,T);return lt&&w.room&&(w.room=_a(w,it)),lt});if(!F)return q.showKokan();S&&(S.owned=new Set(Ke(w))),O=!0,_=!0,te.duck(3),te.play("kokan"),await q.curtain(!0),Rt(),c.reveal.stop(),c.setMode("play"),c.setSide(!1),await c.prepare([T]).catch(()=>{}),q.refresh(),q.mode("got"),c.snap(),_=!1,O=!1;let j=ye.find(lt=>lt.items.includes(F.item));rt([{kind:T,item:F.item,count:1}],{traded:!0,machine:j}),await q.curtain(!1)}let mt=null;h.addEventListener("pointerdown",T=>{if(te.unlock(),!(O||q.isOpen()))if(h.setPointerCapture(T.pointerId),x==="got")mt={id:T.pointerId,x:T.clientX,y:T.clientY,far:0};else if(x==="room")bt("down",T);else{let w=c.tap(T.clientX,T.clientY);w&&te.play(w.on,w.on==="naku"?w.kind.length+w.kind.charCodeAt(0):.7)}}),h.addEventListener("pointermove",T=>{if(mt&&T.pointerId===mt.id){let w=T.clientX-mt.x,F=T.clientY-mt.y;mt.x=T.clientX,mt.y=T.clientY,mt.far+=Math.abs(w)+Math.abs(F),c.reveal.turn(w*.011,F*.008,!0)}else x==="room"&&bt("move",T)});for(let T of["pointerup","pointercancel"])h.addEventListener(T,w=>{mt&&w.pointerId===mt.id?(c.reveal.turn(0,0,!1),mt.far<8?c.reveal.skip():q.turned(),mt=null):x==="room"&&bt(T==="pointerup"?"up":"cancel",w)});h.addEventListener("wheel",T=>{x!=="room"||!p||(T.preventDefault(),p.zoomBy(Math.exp(-T.deltaY*.0016)))},{passive:!1});function bt(T,w){if(!p||!E)return;let F=p.pointer(T,w.pointerId,w.clientX,w.clientY);if(T==="down"&&E.touched(),!!F){if(F.on==="tap")return Pt.look(!1);if(F.on==="motsu")return te.play("motsu");F.on==="oku"&&te.play("oku"),F.on==="naku"&&te.play("naku",F.y.id.length+F.y.id.charCodeAt(0)),E.select(p.picked)}}let y=performance.now(),g=0,C=!0;function b(T){let w=q.held,F=q.stick();if(x!=="play")return{dx:0,dz:0,moving:!1};if(m.control==="free"){let st=T.state==="move"&&(F.x!==0||F.y!==0);return st&&!A&&(A=!0,Xt()),{...c.toWorld(F.x,F.y),moving:st}}let j=w.b1||F.x>.5,lt=w.b2||F.y>.5,D={dx:0,dz:0},W=v;return T.state==="move"&&(v===4&&!C&&(v=0),v===0&&j&&!Q()&&(Y()?(q.clear(),q.showNoCoin()):(v=1,K=T.x)),v===1?j?D.dx=1:(m.control==="one"?T.x<pt.MINX+.5:!ft&&T.x-K<.3)?(v=0,St("\u304A\u3057\u3064\u3065\u3051\u308D\uFF01")):m.control==="one"?(R=!0,v=4):v=2:v===2&&lt&&(v=3),v===3&&(lt?D.dz=-1:(R=!0,v=4))),W!==v&&Xt(),{...D,moving:T.state==="move"&&(D.dx!==0||D.dz!==0)}}function P(T){requestAnimationFrame(P);let w=(T-y)/1e3,F=Math.min(.05,w);if(y=T,x==="room"){p&&p.update(F),c.watch(w);return}if(!S||U)return;let j=q.stick(),lt={x:0,y:0,grab:q.held.grab,b1:q.held.b1,b2:q.held.b2};if(_)R=!1,g=0;else{g+=F;let D=S.claw,W=b(D);for(x==="play"&&(lt.x=j.x,lt.y=j.y),C=D.state==="move",te.hum(x==="play"&&(W.moving||D.state==="carry"||D.state==="up"),D.state==="up"?1.25:D.state==="carry"?1.1:1);g>=an;){g-=an,rd(S,{dx:W.dx,dz:W.dz,grab:R}),R=!1;for(let yt of S.events)Qt(yt);S.events.length=0}be();let st=D.state!=="move"||Q();if(wt=st?wt+F:0,q.setBusy(st),x==="play"){m.mode==="tako"&&q.setAtari(S.tako.won?null:S.tako.prize);let yt=D.held.length>0||D.state==="push"||S.time<M+2&&$();if(L.length&&S.time>=M&&!yt){let Ct=L;L=[],rt(Ct)}}}c.sync(S,F,lt,w)}c.lost(()=>{U=!0,te.hum(!1),q.showError(()=>location.reload(),{title:"\u304C\u3081\u3093\u304C \u304D\u3048\u305F\uFF01",text:"\u3068\u3063\u305F \u3051\u3044\u3072\u3093\u306F \u3061\u3083\u3093\u3068 \u306E\u3053\u3063\u3066\u3044\u308B\u3002<br>\u3082\u3046\u3044\u3061\u3069 \u304A\u305B\uFF01"})});async function k(){try{await dt(m.id)}catch{document.getElementById("boot")?.remove(),G(k);return}Z(),c.snap(),requestAnimationFrame(T=>{y=T,P(T),document.getElementById("boot")?.classList.add("done"),setTimeout(()=>document.getElementById("boot")?.remove(),500)})}k(),window.addEventListener("resize",()=>setTimeout(et,30));for(let T of["pointerdown","pointerup","keydown","click"])document.addEventListener(T,()=>te.unlock(),!0);document.addEventListener("gesturestart",T=>T.preventDefault()),document.addEventListener("contextmenu",T=>T.preventDefault()),document.addEventListener("visibilitychange",()=>{te.sleep(document.hidden),y=performance.now(),document.hidden?q.clear():l()}),window.addEventListener("blur",()=>q.clear()),window.addEventListener("pageshow",()=>{te.sleep(document.hidden),l()}),window.addEventListener("storage",T=>{(T.key===ya||T.key===af||T.key===null)&&l()}),window.__game={get world(){return S},get cfg(){return m},get place(){return x},get busy(){return O},get waiting(){return Q()},get heya(){return p},state:e,ui:q,view:c,oto:te,goMachine:Lt,goRoom:Et,machines:ye,fillAll:(T=1)=>{for(let w of Yi)xe(e).got[w.id]=xe(e).got[w.id]||T;q.refresh()}}})();
