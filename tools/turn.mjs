// 立体モデルを、前・ななめ・横・後ろから撮って1枚にする。 使い方: node tools/turn.mjs 出力.png 名前 ...
import { createRequire } from "node:module";
const { chromium } = createRequire("D:/Desktop-Archive/crane-game/")("playwright");
const [out, ...names] = process.argv.slice(2);
const b = await chromium.launch({ channel: "chrome", args: ["--use-angle=d3d11"] });
const page = await (await b.newContext({ viewport: { width: 1200, height: 300 * names.length } })).newPage();
page.on("pageerror", (e) => console.log("ERR", e.message));
await page.route("**/__turn.html", (r) => r.fulfill({ contentType: "text/html", body: `<body style="margin:0;background:#789"><canvas id=c></canvas><script type=module>
import * as T from "./js/vendor/three-lite.js";
const names=${JSON.stringify(names)};
const r=new T.WebGLRenderer({canvas:c,antialias:true,preserveDrawingBuffer:true});r.setSize(1200,300*names.length);r.setScissorTest(true);r.toneMapping=T.NeutralToneMapping;
const L=new T.GLTFLoader();
for(let i=0;i<names.length;i++){const g=await L.loadAsync("./assets/models/"+names[i]+".glb");
 const s=new T.Scene();s.add(new T.HemisphereLight("#fff","#8a8",1.5));const d=new T.DirectionalLight("#fff",2.5);d.position.set(-5,9,6);s.add(d);
 const box=new T.Box3().setFromObject(g.scene);const size=box.getSize(new T.Vector3()),mid=box.getCenter(new T.Vector3());
 let tris=0;g.scene.traverse(o=>{if(o.isMesh){tris+=(o.geometry.index?o.geometry.index.count:o.geometry.attributes.position.count)/3;o.material.metalness=0;if(o.material.map){o.material.emissive=new T.Color("#fff");o.material.emissiveMap=o.material.map;o.material.emissiveIntensity=.28}}});
 console.log(names[i],"大きさ",size.x.toFixed(2),size.y.toFixed(2),size.z.toFixed(2),"面",tris);
 g.scene.position.sub(mid);const p=new T.Group();p.add(g.scene);s.add(p);
 const cam=new T.PerspectiveCamera(30,1,.1,50);cam.position.set(0,.25,2.6*Math.max(size.x,size.y,size.z));cam.lookAt(0,0,0);
 [0,.7,1.57,3.14].forEach((a,k)=>{p.rotation.y=-a;r.setViewport(k*300,300*(names.length-1-i),300,300);r.setScissor(k*300,300*(names.length-1-i),300,300);r.setClearColor("#789");r.clear();r.render(s,cam)});}
document.title="done";</script>` }));
page.on("console", (m) => console.log(m.text()));
await page.goto("http://127.0.0.1:8818/__turn.html");
await page.waitForFunction(() => document.title === "done", null, { timeout: 60000 });
await page.screenshot({ path: out });
await b.close();
