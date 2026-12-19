"use strict";
/* TradeBulk — wholesale B2B marketplace */
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??"").replace(/[&<>\"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const money=n=>"$"+Number(n).toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:2});
const num=n=>Number(n).toLocaleString("en-US");
const CATS=["Packaging & Cartons","Textiles & Garments","Electronics Components","Food & Beverage Bulk","Building Materials","Beauty & Personal Care","Office & Stationery"];
const CATIMG={"Packaging & Cartons":4554242,"Textiles & Garments":2294342,"Electronics Components":343457,"Food & Beverage Bulk":3999940,"Building Materials":37687676,"Beauty & Personal Care":8764356,"Office & Stationery":544115};
const SUPPLIERS=[
{id:"s1",name:"PackPro Industries",type:"Manufacturer",country:"China",city:"Shenzhen",since:2013,rating:4.8,reviews:2140,response:98,responseTime:"within 4 hours",verified:true,img:7289708,employees:"850+",specialty:"Corrugated packaging & mailers",bio:"PackPro runs three corrugated converting plants in Guangdong with in-house flexo printing, die-cutting and ISTA-certified drop testing. Export cartons are palletised, stretch-wrapped and barcode-labelled to your warehouse standard.",certs:["ISO 9001","FSC Chain of Custody","ISTA 3A"]},
{id:"s2",name:"Bengal Textile Mills",type:"Manufacturer",country:"Bangladesh",city:"Dhaka",since:2011,rating:4.7,reviews:1685,response:96,responseTime:"same day",verified:true,img:1937336,employees:"2,400+",specialty:"Knit garments & cotton fabric",bio:"A vertically integrated knitwear mill in Gazipur: spinning, dyeing, cutting and sewing under one roof. Bengal Textile Mills supplies blank tees, fleece and jersey fabric to private-label brands in 31 countries.",certs:["OEKO-TEX Standard 100","GOTS","BSCI"]},
{id:"s3",name:"VoltCore Components",type:"Manufacturer",country:"Taiwan",city:"Taipei",since:2015,rating:4.9,reviews:1320,response:99,responseTime:"within 2 hours",verified:true,img:2588757,employees:"420+",specialty:"PCBs, ICs & power modules",bio:"VoltCore fabricates multilayer PCBs and assembles power modules in Taoyuan, with full traceability from laminate lot to final AOI report. Reel-and-tape packaging and moisture-barrier bags are standard on every shipment.",certs:["ISO 9001","IATF 16949","UL Recognized"]},
{id:"s4",name:"HarvestLane Foods",type:"Trading Company",country:"Türkiye",city:"Izmir",since:2016,rating:4.6,reviews:940,response:94,responseTime:"within a day",verified:true,img:7403234,employees:"180+",specialty:"Coffee, spices & dried goods",bio:"HarvestLane consolidates Anatolian and East African harvests through its Izmir bonded warehouse: green coffee, ground spices, lentils and dried fruit, lab-tested per lot with phytosanitary paperwork handled in-house.",certs:["HACCP","ISO 22000","Halal Certified"]},
{id:"s5",name:"BuildStone Materials",type:"Manufacturer",country:"Vietnam",city:"Ho Chi Minh City",since:2014,rating:4.5,reviews:760,response:92,responseTime:"within a day",verified:false,img:37687676,employees:"610+",specialty:"Steel sections & cement board",bio:"BuildStone rolls structural steel sections and presses fibre-cement board for regional distributors. Mill test certificates ship with every bundle, and mixed-container loading is available from Cat Lai port.",certs:["ISO 9001","CE Marking"]},
{id:"s6",name:"GlowLab Cosmetics",type:"Manufacturer",country:"South Korea",city:"Seoul",since:2017,rating:4.8,reviews:1115,response:97,responseTime:"within 6 hours",verified:true,img:8764356,employees:"260+",specialty:"Private-label skincare & toiletries",bio:"GlowLab formulates and fills serums, creams and hotel toiletries in Incheon under CGMP conditions. Low-MOQ private label runs include stability testing, INCI labelling and carton artwork support.",certs:["CGMP","ISO 22716","Cruelty Free"]},
{id:"s7",name:"OfficeNest Supply",type:"Trading Company",country:"Malaysia",city:"Kuala Lumpur",since:2018,rating:4.6,reviews:585,response:95,responseTime:"same day",verified:true,img:544115,employees:"95+",specialty:"Stationery & office consumables",bio:"OfficeNest consolidates Southeast Asian stationery factories into mixed pallets for office-supply distributors: notebooks, pens, markers and filing, each carton labelled by SKU for fast cross-docking.",certs:["ISO 9001","FSC Mix"]},
{id:"s8",name:"Meridian General Trading",type:"Trading Company",country:"United Arab Emirates",city:"Dubai",since:2012,rating:4.4,reviews:1430,response:91,responseTime:"within a day",verified:false,img:236705,employees:"340+",specialty:"Mixed containers & re-export",bio:"Meridian consolidates multi-supplier orders through Jebel Ali free zone and re-exports to East Africa, the Gulf and South Asia. One invoice, one bill of lading, weekly sailings.",certs:["ISO 9001"]}
];
SUPPLIERS.forEach(s=>s.img="images/"+s.img+".jpg");
/* id,sku,title,cat,supplier,img,unit,moq,pack,basePrice,leadDays,stock,ready,origin,certs,rating,sold,desc,specs */
const RAW=[
["p01","PK-CB-4020","Double-Wall Corrugated Shipping Cartons 40×30×30cm","Packaging & Cartons","s1",4554242,"piece",500,50,0.86,12,184000,true,"China","FSC, ISTA 3A",4.8,920000,"BC-flute double-wall cartons, 32 ECT board, kraft outer liner. Ships flat in bundles of 50, palletised at 2,400 pieces per pallet.",[["Board grade","BC flute, 32 ECT"],["Internal size","400 × 300 × 300 mm"],["Print","1-colour flexo included"],["Pallet","2,400 pcs, 112 kg"]]],
["p02","PK-ML-2210","Padded Bubble Mailers #2 (21×28cm)","Packaging & Cartons","s1",4246108,"piece",1000,100,0.21,9,640000,true,"China","Recyclable PE",4.7,2100000,"Self-seal padded mailers with 80-micron bubble lining and tear strip. Ideal for books, electronics accessories and cosmetics.",[["Size","210 × 280 mm + 50 mm flap"],["Bubble","80 micron, 10 mm cells"],["Closure","Hot-melt self-seal"],["Carton","500 pcs per export carton"]]],
["p03","PK-TA-4850","Acrylic Packing Tape 48mm × 66m (36-roll case)","Packaging & Cartons","s1",4246120,"case",100,10,18.40,8,9200,true,"China","ISO 9001",4.6,48000,"Clear acrylic adhesive tape, 45-micron film, quiet unwind. Priced per 36-roll case; custom logo print available from 300 cases.",[["Film","45 micron BOPP"],["Adhesive","Water-based acrylic"],["Roll","48 mm × 66 m"],["Case","36 rolls, 11.5 kg"]]],
["p04","PK-ST-5000","Pallet Stretch Film 500mm × 300m, 23 Micron","Packaging & Cartons","s8",5759145,"roll",200,20,6.75,10,26000,true,"UAE","ISO 9001",4.5,73000,"Cast stretch film with high puncture resistance for automated wrappers. 6 rolls per carton, core plugs included.",[["Width","500 mm"],["Length","300 m"],["Gauge","23 micron"],["Carton","6 rolls"]]],
["p05","PK-LB-1000","Thermal Shipping Labels 100×150mm (500/roll)","Packaging & Cartons","s7",6170405,"roll",300,30,3.90,7,48000,true,"Malaysia","BPA-free",4.7,160000,"Direct-thermal fanfold-compatible labels for all major courier printers. Permanent adhesive, perforated between labels.",[["Size","100 × 150 mm"],["Labels","500 per roll"],["Core","38 mm"],["Adhesive","Permanent acrylic"]]],
["p06","TX-TS-1800","Blank Cotton T-Shirts 180gsm, Pre-Shrunk","Textiles & Garments","s2",2294342,"piece",600,60,2.35,21,92000,false,"Bangladesh","OEKO-TEX, GOTS",4.8,1450000,"Ring-spun combed cotton tees, side-seamed, shoulder tape and tear-away label for private-label programmes. 24 colours, XS–3XL size ratio packs.",[["Fabric","100% combed cotton, 180 gsm"],["Sizes","XS–3XL ratio packs"],["Packing","60 pcs per carton, polybagged"],["Shrinkage","≤5% after 3 washes"]]],
["p07","TX-FL-3200","Brushed Fleece Hoodies 320gsm, Kangaroo Pocket","Textiles & Garments","s2",581087,"piece",400,40,6.90,26,38000,false,"Bangladesh","OEKO-TEX, BSCI",4.7,420000,"80/20 cotton-poly brushed fleece hoodies with double-lined hood and metal eyelets. Ready for embroidery or puff print.",[["Fabric","320 gsm brushed fleece"],["Sizes","S–2XL"],["Packing","40 pcs per carton"],["Colours","14 stock colours"]]],
["p08","TX-JR-1600","Single Jersey Cotton Fabric 160gsm, 180cm Width","Textiles & Garments","s2",8346226,"kg",500,25,4.60,18,61000,false,"Bangladesh","OEKO-TEX, GOTS",4.8,890000,"Open-width single jersey on rolls of ~25 kg, compacted and bio-washed. Lab-dip matching within 5 working days.",[["Composition","100% cotton"],["Weight","160 gsm"],["Width","180 cm open width"],["Roll","±25 kg, poly-wrapped"]]],
["p09","TX-YN-3000","Acrylic Knitting Yarn 3/16nm, 100g Balls","Textiles & Garments","s2",2767689,"ball",2000,100,0.58,16,310000,true,"Bangladesh","OEKO-TEX",4.6,2600000,"Anti-pilling acrylic yarn in 86 shades, banded and barcoded for retail. Mixed-colour cartons available.",[["Count","3/16 nm"],["Ball","100 g, 260 m"],["Carton","100 balls, mixed shades"],["Fibre","100% anti-pilling acrylic"]]],
["p10","TX-TW-5500","Hotel Bath Towels 550gsm, 70×140cm, White","Textiles & Garments","s8",1937336,"piece",800,40,3.45,20,54000,false,"UAE","ISO 9001",4.5,380000,"Double-loop terry bath towels woven for commercial laundering, dobby border, colourfast white. Matching hand towels and bath mats in the same range.",[["Weight","550 gsm"],["Size","70 × 140 cm"],["Yarn","16/1 ring-spun cotton"],["Packing","40 pcs per bale"]]],
["p11","EL-PCB-0406","4-Layer FR4 PCB Fabrication, ENIG Finish","Electronics Components","s3",343457,"piece",200,50,1.92,14,0,false,"Taiwan","UL, ISO 9001, RoHS",4.9,640000,"4-layer FR4 boards, 1.6mm, ENIG surface finish, 100% e-test and AOI. Price per board up to 100×100mm; panelisation and impedance control included.",[["Layers","4, FR4 Tg150"],["Finish","ENIG 2µin Au"],["Min track","0.1 mm"],["Test","100% e-test + AOI report"]]],
["p12","EL-MCU-3210","32-Bit ARM Cortex-M4 Microcontrollers (Reel of 2,500)","Electronics Components","s3",459411,"reel",10,1,1480,18,420,false,"Taiwan","RoHS, REACH",4.9,9800,"Industrial-grade Cortex-M4 MCUs, 256KB flash, -40°C to 85°C, supplied on 13-inch tape-and-reel with MSL3 moisture-barrier packaging.",[["Core","ARM Cortex-M4, 120 MHz"],["Flash / RAM","256 KB / 64 KB"],["Package","LQFP-64"],["Reel","2,500 pcs, MSL3 bag"]]],
["p13","EL-PSU-2405","24V 5A DIN-Rail Power Supply Modules","Electronics Components","s3",3665442,"piece",300,30,11.60,15,18500,true,"Taiwan","UL, CE, RoHS",4.8,210000,"Slim DIN-rail PSUs, 120W, 90–264VAC input, active PFC and conformal coating for control cabinets.",[["Output","24 V DC, 5 A"],["Input","90–264 VAC, PFC"],["Efficiency","91% typical"],["Mounting","TS35 DIN rail"]]],
["p14","EL-LED-5630","LED Strip Lights 12V, 5630 SMD, 5m Reels","Electronics Components","s3",2588757,"reel",500,50,2.85,11,96000,true,"Taiwan","CE, RoHS",4.6,780000,"60 LEDs per metre, 3000K/4000K/6000K, 3M adhesive backing, IP20 or IP65 silicone sleeve. Cut marks every 5cm.",[["LED","5630 SMD, 60/m"],["Power","14.4 W/m"],["Length","5 m reel"],["Rating","IP20 / IP65 options"]]],
["p15","EL-CAB-USBC","Braided USB-C Fast-Charge Cables 1m, 60W","Electronics Components","s8",6169643,"piece",2000,100,0.94,13,420000,true,"UAE","CE, RoHS",4.5,3400000,"Nylon-braided USB-C to USB-C cables rated 60W PD, aluminium shells, retail-ready polybag with barcode sticker.",[["Rating","60 W USB PD"],["Length","1 m braided"],["Bend test","30,000 cycles"],["Packing","100 pcs per inner carton"]]],
["p16","FB-CF-ARAB","Green Arabica Coffee Beans, Grade 1, 60kg Bags","Food & Beverage Bulk","s4",3999940,"bag",50,5,312,24,1800,false,"Türkiye","HACCP, ISO 22000",4.8,26000,"Washed Arabica, screen 17/18, moisture ≤11.5%, cup score 84+. GrainPro-lined jute bags, lot samples couriered before contract.",[["Grade","Grade 1, washed"],["Bag","60 kg GrainPro jute"],["Moisture","≤11.5%"],["Cup score","84+"]]],
["p17","FB-SP-TURM","Ground Turmeric, 5% Curcumin, 25kg Sacks","Food & Beverage Bulk","s4",4198933,"sack",100,10,46.50,17,6400,true,"Türkiye","HACCP, Halal",4.7,52000,"Steam-sterilised turmeric powder, 80-mesh, curcumin ≥5%, packed in PP sacks with PE liner. COA with every lot.",[["Curcumin","≥5%"],["Mesh","80"],["Packing","25 kg PP + PE liner"],["Shelf life","24 months"]]],
["p18","FB-LN-RED0","Red Split Lentils, Polished, 25kg Bags","Food & Beverage Bulk","s4",7403234,"bag",200,20,28.90,19,12000,true,"Türkiye","HACCP, ISO 22000",4.6,88000,"Machine-cleaned, colour-sorted red split lentils, foreign matter ≤0.1%. Private-label retail packs available from 5 tonnes.",[["Purity","99.9%"],["Moisture","≤12%"],["Packing","25 kg woven PP"],["Origin crop","Current season"]]],
["p19","FB-TE-BLK0","Ceylon Black Tea, BOP Grade, 20kg Chests","Food & Beverage Bulk","s4",894695,"chest",60,6,118,22,950,false,"Türkiye","ISO 22000",4.7,14000,"High-grown BOP black tea in foil-lined plywood chests. Blending and tea-bag packing services available at the Izmir facility.",[["Grade","BOP, high-grown"],["Chest","20 kg foil-lined"],["Moisture","≤6%"],["Liquor","Bright, brisk"]]],
["p20","FB-OIL-SUN0","Refined Sunflower Oil, 20L Flexi-Tins","Food & Beverage Bulk","s8",6169056,"tin",400,40,24.75,16,22000,true,"UAE","HACCP, Halal",4.5,150000,"Winterised, deodorised sunflower oil in 20L food-grade tins, palletised 60 tins per pallet with export strapping.",[["Volume","20 L tin"],["FFA","≤0.1%"],["Pallet","60 tins"],["Shelf life","18 months"]]],
["p21","BM-ST-IPE2","Structural Steel I-Beams IPE 200, 12m Lengths","Building Materials","s5",37687676,"tonne",20,1,685,28,3400,false,"Vietnam","CE, ISO 9001",4.6,42000,"S355JR hot-rolled IPE sections with mill test certificates, bundled and tagged by heat number. Cut-to-length service available.",[["Grade","S355JR"],["Profile","IPE 200"],["Length","12 m standard"],["Certificate","EN 10204 3.1"]]],
["p22","BM-FC-BRD0","Fibre Cement Boards 6mm, 1220×2440mm","Building Materials","s5",209272,"sheet",1000,50,7.80,21,68000,false,"Vietnam","CE Marking",4.5,540000,"Autoclaved fibre-cement boards for cladding and wet areas, square edges, palletised 100 sheets with edge protection.",[["Thickness","6 mm"],["Size","1220 × 2440 mm"],["Density","1.35 g/cm³"],["Pallet","100 sheets"]]],
["p23","BM-PVC-1100","uPVC Drainage Pipes 110mm × 3m, SN4","Building Materials","s5",5759145,"piece",600,60,5.40,18,45000,true,"Vietnam","ISO 9001",4.4,390000,"Socketed uPVC soil pipes with rubber ring seals, SN4 stiffness class, printed metre marks and batch codes.",[["Diameter","110 mm"],["Length","3 m socketed"],["Class","SN4"],["Joint","Rubber ring seal"]]],
["p24","BM-TL-POR0","Porcelain Floor Tiles 60×60cm, Matt Stone Effect","Building Materials","s8",4483610,"m²",800,40,6.25,25,92000,false,"UAE","ISO 9001",4.6,610000,"Glazed porcelain tiles, PEI 4, R10 slip rating, rectified edges. Four faces per design, 1.44 m² per carton.",[["Size","600 × 600 mm"],["Finish","Matt, R10"],["Absorption","≤0.5%"],["Carton","1.44 m², 4 pcs"]]],
["p25","BC-SR-VITC","Vitamin C Serum 30ml, Private Label Ready","Beauty & Personal Care","s6",6694177,"piece",1000,100,1.68,20,150000,false,"South Korea","CGMP, ISO 22716",4.8,920000,"15% sodium ascorbyl phosphate serum in amber glass droppers, stability-tested 24 months. Your label applied in-line from 3,000 pieces.",[["Active","15% SAP vitamin C"],["Fill","30 ml amber glass"],["Stability","24 months tested"],["Label","Private label from 3,000"]]],
["p26","BC-HT-KIT0","Hotel Toiletry Kits: Shampoo, Gel, Soap, Lotion","Beauty & Personal Care","s6",4202926,"set",3000,300,0.62,15,480000,true,"South Korea","CGMP, Cruelty Free",4.7,2800000,"30ml flip-top bottles plus 20g pleat-wrapped soap in a kraft tray. Hotel logo print on bottles and tray included.",[["Contents","4 pieces per set"],["Bottles","30 ml PET flip-top"],["Soap","20 g pleat-wrapped"],["Print","1-colour logo included"]]],
["p27","BC-CR-HAND","Hand Cream 75ml Tubes, Shea Butter Formula","Beauty & Personal Care","s6",6476122,"piece",2000,100,0.88,17,260000,true,"South Korea","CGMP, ISO 22716",4.6,1100000,"Fast-absorbing shea hand cream in matte laminate tubes, sealed with foil membrane. Six fragrances, retail cartons of 12.",[["Fill","75 ml laminate tube"],["Formula","10% shea butter"],["Carton","12 retail units"],["Shelf life","36 months"]]],
["p28","OF-NB-A500","A5 Hardcover Notebooks, 192 Pages, Dotted","Office & Stationery","s7",544115,"piece",1000,50,1.45,14,180000,true,"Malaysia","FSC Mix",4.7,860000,"100gsm dotted paper, lay-flat sewn binding, elastic closure and ribbon marker. Foil logo debossing available.",[["Paper","100 gsm dotted"],["Pages","192, sewn binding"],["Cover","Hardcover, 12 colours"],["Extras","Elastic + ribbon"]]],
["p29","OF-PN-BP50","Ballpoint Pens, 0.7mm, Blue Ink (Box of 50)","Office & Stationery","s7",1007025,"box",500,50,4.20,10,74000,true,"Malaysia","ISO 9001",4.6,320000,"Smooth-writing retractable pens with rubber grip, priced per box of 50. Barrel logo print from 200 boxes.",[["Tip","0.7 mm tungsten carbide"],["Ink","Blue, 800 m write-out"],["Box","50 pens"],["Print","1-colour barrel logo"]]],
["p30","OF-MK-HL12","Highlighter Marker Sets, 6 Colours, Chisel Tip","Office & Stationery","s7",6044289,"set",1500,100,0.96,12,210000,true,"Malaysia","EN71, ISO 9001",4.5,540000,"Water-based fluorescent highlighters in wallet packs of six, cap-off time 4 hours, suitable for school and office channels.",[["Colours","6 fluorescent"],["Tip","1–5 mm chisel"],["Ink","Water-based, odourless"],["Pack","Wallet of 6"]]]
];
function tiersFor(p){const m=p.moq;return[[m,p.base],[m*5,+(p.base*0.92).toFixed(2)],[m*20,+(p.base*0.84).toFixed(2)],[m*50,+(p.base*0.76).toFixed(2)]]}
const PRODUCTS=RAW.map(r=>{const p={id:r[0],sku:r[1],title:r[2],cat:r[3],supplier:r[4],img:"images/"+r[5]+".jpg",unit:r[6],moq:r[7],pack:r[8],base:r[9],lead:r[10],stock:r[11],ready:r[12],origin:r[13],certs:r[14],rating:r[15],sold:r[16],desc:r[17],specs:r[18]};p.tiers=tiersFor(p);return p});
const PROMOS={TRADE10:{pct:10,label:"10% off your order"},FIRSTORDER:{pct:5,label:"5% off your first order"},BULK500:{flat:50,min:1000,label:"$50 off orders over $1,000"}};
const FREIGHT_MODES=[{id:"sea",name:"Sea freight (LCL/FCL)",days:"28–40 days",perKg:0.42,perCbm:68},{id:"air",name:"Air freight",days:"5–8 days",perKg:4.85,perCbm:720},{id:"express",name:"Express courier",days:"3–5 days",perKg:7.40,perCbm:1050},{id:"road",name:"Road / regional trucking",days:"7–14 days",perKg:0.95,perCbm:150}];
/* ---------- state ---------- */
const KEY="tradebulk_v1";
let S;
try{S=JSON.parse(localStorage.getItem(KEY))||{}}catch(e){S={}}
S=Object.assign({users:[],session:null,cart:[],wishlist:[],compare:[],orders:[],rfqs:[],messages:[],following:[],listings:[],freight:[],points:0,theme:"light",view:"grid",contacts:[]},S);
function save(){localStorage.setItem(KEY,JSON.stringify(S))}
function me(){return S.users.find(u=>u.email===S.session)||null}
function allProducts(){return PRODUCTS.concat(S.listings)}
function prod(id){return allProducts().find(p=>p.id===id)}
function supplier(id){if(id==="you"){const u=me();return{id:"you",name:u?u.company:"Your Company",type:"Manufacturer",country:u?u.country:"—",city:"",since:new Date().getFullYear(),rating:5.0,reviews:0,response:100,responseTime:"same day",verified:false,img:"images/4487360.jpg",employees:"—",specialty:"Your listings",bio:"Your supplier storefront on TradeBulk.",certs:[]}}return SUPPLIERS.find(s=>s.id===id)}
function hashPw(pw,salt){let h=salt+"|"+pw;for(let i=0;i<6000;i++){let x=5381;for(let j=0;j<h.length;j++)x=((x<<5)+x+h.charCodeAt(j))>>>0;h=x.toString(36)+":"+salt}return h}
function toast(msg){let w=$("#toasts");if(!w){w=document.createElement("div");w.id="toasts";document.body.appendChild(w)}const t=document.createElement("div");t.className="toast";t.textContent=msg;w.appendChild(t);setTimeout(()=>t.remove(),4200)}
function stars(r){return "★★★★★".slice(0,Math.round(r))+"☆☆☆☆☆".slice(0,5-Math.round(r))}
function unitPrice(p,qty){let price=p.tiers[0][1];for(const[tq,tp]of p.tiers)if(qty>=tq)price=tp;return price}
function nextTier(p,qty){return p.tiers.find(t=>t[0]>qty)||null}
function validQty(p,qty){return qty>=p.moq&&qty%p.pack===0}
function fixQty(p,qty){qty=Math.max(p.moq,qty||p.moq);return Math.ceil(qty/p.pack)*p.pack}
function cartCount(){return S.cart.length}
function cartTotals(){let sub=0,units=0;for(const c of S.cart){const p=prod(c.pid);if(!p)continue;const up=c.quotePrice||unitPrice(p,c.qty);sub+=up*c.qty;units+=c.qty}return{sub,units}}
function applyTheme(){document.documentElement.dataset.theme=S.theme}
function header(active){
 const u=me();
 return `<div class="topbar"><div class="wrap"><span>Verified manufacturers · Tier pricing · Trade Assurance on every order</span><span>USD · English · <a href="logistics.html" style="color:#fcd34d">Freight rates</a></span></div></div>
 <header class="main"><div class="wrap">
 <a class="logo" href="index.html">Trade<span>Bulk</span></a>
 <form class="hsearch" id="hsearch"><input id="hq" placeholder="Search products, SKUs, suppliers…" value="${esc(new URLSearchParams(location.search).get("q")||"")}"><button type="submit">Search</button></form>
 <div class="hactions">
 <a href="rfq.html">RFQ</a><a href="sell.html">Sell</a>
 <button id="themeBtn" title="Toggle theme">${S.theme==="dark"?"☀ Light":"🌙 Dark"}</button>
 <button id="cartBtn">🛒 Cart <span class="cartcount">${cartCount()}</span></button>
 ${u?`<a href="dashboard.html">Dashboard</a><button id="logoutBtn">Sign out</button>`:`<a href="login.html">Sign in</a><a href="signup.html">Join free</a>`}
 </div></div></header>
 <nav class="cats"><div class="wrap"><a href="catalog.html" class="${active==="catalog"?"on":""}">All Products</a>${CATS.map(c=>`<a href="catalog.html?cat=${encodeURIComponent(c)}">${c}</a>`).join("")}<a href="suppliers.html" class="${active==="suppliers"?"on":""}">Suppliers</a><a href="logistics.html">Logistics</a></div></nav>`;
}
function footer(){
 return `<footer><div class="wrap">
 <div><div class="logo">Trade<span>Bulk</span></div><p class="small">The wholesale marketplace connecting buyers with verified manufacturers and trading companies across Asia, the Middle East and Europe. Tier pricing, protected payments and booked freight in one workflow.</p></div>
 <div><h4>Marketplace</h4><a href="catalog.html">Product catalog</a><a href="suppliers.html">Supplier directory</a><a href="rfq.html">Request for quotation</a><a href="sell.html">Become a supplier</a></div>
 <div><h4>Services</h4><a href="logistics.html">Freight estimator</a><a href="dashboard.html">Buyer dashboard</a><a href="faq.html">Help & FAQ</a><a href="contact.html">Trade support</a></div>
 <div><h4>Company</h4><a href="about.html">About TradeBulk</a><a href="contact.html">Contact</a><a href="signup.html">Create account</a><a href="login.html">Sign in</a></div>
 </div><div class="wrap" style="display:block;padding-top:0"><p class="small">© ${new Date().getFullYear()} TradeBulk Trading Platform. All supplier names and listings are original to this marketplace.</p></div></footer>`;
}
function render(html,active){$("#app").innerHTML=header(active)+html+footer()+compareBar();bindChrome();window.scrollTo(0,0)}
function bindChrome(){
 const tb=$("#themeBtn");if(tb)tb.onclick=()=>{S.theme=S.theme==="dark"?"light":"dark";save();applyTheme();refresh()};
 const cb=$("#cartBtn");if(cb)cb.onclick=openCart;
 const lo=$("#logoutBtn");if(lo)lo.onclick=()=>{S.session=null;save();toast("Signed out. See you soon.");location.href="index.html"};
 const hs=$("#hsearch");if(hs)hs.onsubmit=e=>{e.preventDefault();location.href="catalog.html?q="+encodeURIComponent($("#hq").value.trim())};
}
function tierStrip(p,qty){return `<div class="tierstrip">${p.tiers.map(t=>`<div class="${qty&&unitPrice(p,qty)===t[1]?"on":""}"><b>${money(t[1])}</b>${num(t[0])}+ ${esc(p.unit)}s</div>`).join("")}</div>`}
function productCard(p){
 const s=supplier(p.supplier),wished=S.wishlist.includes(p.id),compared=S.compare.includes(p.id);
 return `<article class="card pcard"><a href="product.html?id=${p.id}"><img class="thumb" src="${p.img}" alt="${esc(p.title)}"></a>
 <div class="body">
 <div class="row" style="gap:6px">${s.verified?`<span class="badge verified">✓ Verified supplier</span>`:""}${p.ready?`<span class="badge ready">Ready to ship</span>`:""}<span class="badge grey">${esc(p.sku)}</span></div>
 <h3><a href="product.html?id=${p.id}">${esc(p.title)}</a></h3>
 <div class="price">${money(p.tiers[p.tiers.length-1][1])} – ${money(p.tiers[0][1])} <small>/ ${esc(p.unit)} · MOQ ${num(p.moq)}</small></div>
 ${tierStrip(p)}
 <div class="small muted"><a href="supplier.html?id=${s.id}">${esc(s.name)}</a> · ${esc(s.country)} · <span class="stars">${stars(p.rating)}</span> ${p.rating} · ${num(p.sold)} sold</div>
 <div class="small muted">Lead time ${p.lead} days · ${p.stock>0?num(p.stock)+" in stock":"Made to order"}</div>
 <div class="row" style="margin-top:auto">
 <button class="btn small" data-add="${p.id}">Add ${num(p.moq)}</button>
 <button class="iconbtn ${wished?"on":""}" data-wish="${p.id}" title="Wishlist">${wished?"♥":"♡"}</button>
 <button class="iconbtn ${compared?"on":""}" data-compare="${p.id}" title="Compare">⇄ Compare</button>
 </div></div></article>`;
}
function bindCards(root=document){
 $$("[data-add]",root).forEach(b=>b.onclick=()=>addToCart(b.dataset.add));
 $$("[data-wish]",root).forEach(b=>b.onclick=()=>{const id=b.dataset.wish;if(S.wishlist.includes(id)){S.wishlist=S.wishlist.filter(x=>x!==id);toast("Removed from wishlist")}else{S.wishlist.push(id);toast("Saved to wishlist")}save();refresh()});
 $$("[data-compare]",root).forEach(b=>b.onclick=()=>{const id=b.dataset.compare;if(S.compare.includes(id))S.compare=S.compare.filter(x=>x!==id);else{if(S.compare.length>=3){toast("Compare holds up to 3 products — remove one first.");return}S.compare.push(id)}save();refresh()});
}
function addToCart(pid,qty,quotePrice){
 const p=prod(pid);if(!p)return;
 qty=fixQty(p,qty||p.moq);
 const ex=S.cart.find(c=>c.pid===pid&&!c.quotePrice&&!quotePrice);
 if(ex)ex.qty=fixQty(p,ex.qty+qty);else S.cart.push({pid,qty,quotePrice:quotePrice||null});
 save();toast(`Added ${num(qty)} × ${p.title} at ${money(quotePrice||unitPrice(p,qty))}/${p.unit}.`);
 const cc=$(".cartcount");if(cc)cc.textContent=cartCount();
}
function compareBar(){
 if(!S.compare.length)return"";
 return `<div class="comparebar"><span><b>${S.compare.length}</b> to compare</span><button class="btn small" id="openCompare">Compare now</button><button class="iconbtn" id="clearCompare">Clear</button></div>`;
}
function openCompare(){
 const items=S.compare.map(prod).filter(Boolean);if(!items.length)return;
 const rows=[["Price range",p=>money(p.tiers[p.tiers.length-1][1])+" – "+money(p.tiers[0][1])+" / "+p.unit],["MOQ",p=>num(p.moq)+" "+p.unit+"s (packs of "+num(p.pack)+")"],["Best tier",p=>money(p.tiers[p.tiers.length-1][1])+" at "+num(p.tiers[p.tiers.length-1][0])+"+"],["Supplier",p=>supplier(p.supplier).name+" ("+supplier(p.supplier).country+")"],["Lead time",p=>p.lead+" days"],["Stock",p=>p.stock>0?num(p.stock):"Made to order"],["Ready to ship",p=>p.ready?"Yes":"No"],["Rating",p=>p.rating+" ★ · "+num(p.sold)+" sold"],["Certifications",p=>p.certs]];
 showModal(`<h2>Compare products</h2><div style="overflow:auto"><table><tr><th></th>${items.map(p=>`<th><img src="${p.img}" style="height:90px;width:100%;object-fit:cover;border-radius:8px"><a href="product.html?id=${p.id}">${esc(p.title)}</a></th>`).join("")}</tr>
 ${rows.map(r=>`<tr><th>${r[0]}</th>${items.map(p=>`<td>${esc(r[1](p))}</td>`).join("")}</tr>`).join("")}
 <tr><td></td>${items.map(p=>`<td><button class="btn small" data-add="${p.id}">Add MOQ to cart</button></td>`).join("")}</tr></table></div>`);
 bindCards($("#overlay"));
}
function showModal(html){
 closeOverlays();
 const o=document.createElement("div");o.className="overlay";o.id="overlay";
 o.innerHTML=`<div class="modal"><div class="spread"><span></span><button class="iconbtn" id="closeModal">✕ Close</button></div>${html}</div>`;
 document.body.appendChild(o);
 $("#closeModal").onclick=closeOverlays;
 o.onclick=e=>{if(e.target===o)closeOverlays()};
}
function closeOverlays(){const o=$("#overlay");if(o)o.remove();const d=$("#drawer");if(d)d.remove()}
function openCart(){
 closeOverlays();
 const d=document.createElement("div");d.className="drawer";d.id="drawer";
 if(!S.cart.length){d.innerHTML=`<div class="spread"><h2>Your cart</h2><button class="iconbtn" onclick="closeOverlays()">✕</button></div><p class="muted">Your cart is empty. Browse the catalog and add products at or above their MOQ — unit prices drop automatically at each tier.</p><a class="btn block" href="catalog.html">Browse catalog</a>`;document.body.appendChild(d);return}
 const groups={};
 S.cart.forEach((c,i)=>{const p=prod(c.pid);if(!p)return;const sid=p.supplier;(groups[sid]=groups[sid]||[]).push({c,p,i})});
 let html=`<div class="spread"><h2>Your cart</h2><button class="iconbtn" onclick="closeOverlays()">✕</button></div>`;
 for(const sid of Object.keys(groups)){
  const s=supplier(sid);let gsub=0;
  html+=`<h3 style="margin-top:18px">${esc(s.name)} <span class="muted small">· ${esc(s.country)}</span></h3>`;
  for(const{c,p,i}of groups[sid]){
   const up=c.quotePrice||unitPrice(p,c.qty),nt=nextTier(p,c.qty);gsub+=up*c.qty;
   html+=`<div class="card pad" style="margin-bottom:10px"><div class="row" style="align-items:flex-start"><img src="${p.img}" style="width:74px;height:58px;object-fit:cover;border-radius:8px">
   <div style="flex:1;min-width:180px"><a href="product.html?id=${p.id}"><b>${esc(p.title)}</b></a>
   <div class="small muted">${c.quotePrice?"Locked RFQ quote price":"Tier price"}: <b>${money(up)}/${esc(p.unit)}</b> · MOQ ${num(p.moq)} · packs of ${num(p.pack)}</div>
   ${nt&&!c.quotePrice?`<div class="small amber">Add ${num(nt[0]-c.qty)} more to reach ${money(nt[1])}/${esc(p.unit)}</div>`:`<div class="small" style="color:var(--green)">Best tier unlocked</div>`}
   <div class="row" style="margin-top:8px"><span class="qty"><button data-dec="${i}">−</button><input data-qty="${i}" value="${c.qty}"><button data-inc="${i}">+</button></span>
   <b>${money(up*c.qty)}</b><button class="iconbtn" data-remove="${i}">Remove</button></div>
   <div class="err" id="qerr${i}"></div></div></div></div>`;
  }
  html+=`<div class="spread small"><span class="muted">Subtotal · ${esc(s.name)}</span><b>${money(gsub)}</b></div>`;
 }
 const t=cartTotals();
 html+=`<hr><div class="spread"><span>Cart subtotal (${num(t.units)} units)</span><b style="font-size:1.2rem">${money(t.sub)}</b></div>
 <p class="small muted">Freight, promo codes and BulkPoints are calculated at checkout. Orders are grouped by supplier for shipment.</p>
 <a class="btn block" href="checkout.html">Proceed to checkout</a>
 <button class="btn ghost block" style="margin-top:8px" onclick="closeOverlays()">Continue sourcing</button>`;
 d.innerHTML=html;document.body.appendChild(d);
 const setQty=(i,q)=>{
  const c=S.cart[i],p=prod(c.pid);
  if(q<p.moq){$("#qerr"+i).textContent=`Minimum order is ${num(p.moq)} ${p.unit}s for this product.`;return}
  if(q%p.pack!==0){$("#qerr"+i).textContent=`Sold in packs of ${num(p.pack)} — try ${num(fixQty(p,q))}.`;return}
  c.qty=q;save();openCart();const cc=$(".cartcount");if(cc)cc.textContent=cartCount();
 };
 $$("[data-inc]",d).forEach(b=>b.onclick=()=>{const i=+b.dataset.inc;setQty(i,S.cart[i].qty+prod(S.cart[i].pid).pack)});
 $$("[data-dec]",d).forEach(b=>b.onclick=()=>{const i=+b.dataset.dec;setQty(i,S.cart[i].qty-prod(S.cart[i].pid).pack)});
 $$("[data-qty]",d).forEach(inp=>inp.onchange=()=>setQty(+inp.dataset.qty,parseInt(inp.value,10)||0));
 $$("[data-remove]",d).forEach(b=>b.onclick=()=>{S.cart.splice(+b.dataset.remove,1);save();openCart();refresh()});
}
/* ---------- pages ---------- */
function pageIndex(){
 const featured=[...PRODUCTS].sort((a,b)=>b.sold-a.sold).slice(0,8);
 const verified=SUPPLIERS.filter(s=>s.verified);
 render(`
 <div class="hero"><div class="wrap">
 <span class="badge amberb">Wholesale only · MOQs from 10 units</span>
 <h1>Source bulk products at true factory tier pricing.</h1>
 <p>Every listing shows its full price ladder, minimum order and pack size up front. Message verified manufacturers, send one RFQ to many suppliers, and book sea, air or express freight in the same checkout.</p>
 <div class="row"><a class="btn" href="catalog.html">Browse the catalog</a><a class="btn ghost" href="rfq.html">Send an RFQ</a><a class="btn ghost" href="suppliers.html">Verified suppliers</a></div>
 <div class="stats"><div><b>${allProducts().length}</b><span>live wholesale listings</span></div><div><b>${SUPPLIERS.length}</b><span>suppliers, ${verified.length} verified</span></div><div><b>7</b><span>product categories</span></div><div><b>4</b><span>freight modes quoted</span></div></div>
 </div></div>
 <section class="block"><div class="wrap"><h2>Shop by category</h2>
 <div class="grid g4">${CATS.map(c=>`<a class="catcard" href="catalog.html?cat=${encodeURIComponent(c)}"><img src="images/${CATIMG[c]}.jpg" alt="${esc(c)}"><div>${esc(c)}<small>${allProducts().filter(p=>p.cat===c).length} listings · from ${money(Math.min(...allProducts().filter(p=>p.cat===c).map(p=>p.tiers[p.tiers.length-1][1])))}</small></div></a>`).join("")}
 <a class="catcard" href="logistics.html"><img src="images/1427107.jpg" alt="Container port"><div>Freight & Logistics<small>Sea · Air · Express · Road</small></div></a></div></div></section>
 <section class="block" style="padding-top:0"><div class="wrap"><div class="spread"><h2>Best-selling wholesale lines</h2><a href="catalog.html?sort=sold">View all →</a></div>
 <div class="grid g4">${featured.map(productCard).join("")}</div></div></section>
 <section class="block" style="padding-top:0"><div class="wrap"><div class="grid g3">
 <div class="card pad"><h3>📊 Transparent tier pricing</h3><p class="muted">The price ladder is printed on every card. Add quantity and your unit price drops automatically at each break — the cart even tells you how many more units unlock the next tier.</p></div>
 <div class="card pad"><h3>✉️ One RFQ, many quotes</h3><p class="muted">Describe what you need once. Suppliers in that category reply with unit price, lead time and freight; accept a quote and it lands in your cart at the locked price.</p><a class="btn small" href="rfq.html">Start an RFQ</a></div>
 <div class="card pad"><h3>🚢 Freight without the phone calls</h3><p class="muted">Estimate sea, air, express and road freight by weight and volume, then book it to your dashboard alongside the order it belongs to.</p><a class="btn small" href="logistics.html">Estimate freight</a></div>
 </div></div></section>
 <section class="block" style="padding-top:0"><div class="wrap"><div class="spread"><h2>Verified manufacturers & traders</h2><a href="suppliers.html">Supplier directory →</a></div>
 <div class="grid g4">${verified.slice(0,4).map(supplierCard).join("")}</div></div></section>
 <section class="block" style="padding-top:0"><div class="wrap"><div class="card" style="display:grid;grid-template-columns:1fr 1fr;overflow:hidden">
 <img src="images/4487360.jpg" alt="Warehouse team moving parcels" style="height:100%;object-fit:cover;min-height:240px">
 <div class="pad"><h2>Sell where the buyers already are</h2><p class="muted">Open a supplier storefront, publish listings with your own tier ladder, and receive RFQs from importers, distributors and private-label brands. Commission starts at 4% — run the numbers with our calculator.</p>
 <a class="btn" href="sell.html">Become a supplier</a> <a class="btn ghost" href="about.html">How TradeBulk works</a></div></div></div></section>
 `,"index");
 bindCards();
}
function supplierCard(s){
 const count=allProducts().filter(p=>p.supplier===s.id).length;
 return `<article class="card pcard"><a href="supplier.html?id=${s.id}"><img class="thumb" src="${s.img}" alt="${esc(s.name)}"></a>
 <div class="body"><div class="row" style="gap:6px">${s.verified?`<span class="badge verified">✓ Verified</span>`:`<span class="badge grey">Unverified</span>`}<span class="badge">${esc(s.type)}</span></div>
 <h3><a href="supplier.html?id=${s.id}">${esc(s.name)}</a></h3>
 <div class="small muted">${esc(s.city)}, ${esc(s.country)} · since ${s.since} · ${esc(s.employees)} employees</div>
 <div class="small"><span class="stars">${stars(s.rating)}</span> <b>${s.rating}</b> (${num(s.reviews)} reviews)</div>
 <div class="small muted">${esc(s.specialty)} · ${count} listings · ${s.response}% response rate</div>
 <div class="row" style="margin-top:auto"><a class="btn small" href="supplier.html?id=${s.id}">View storefront</a>
 <button class="iconbtn ${S.following.includes(s.id)?"on":""}" data-follow="${s.id}">${S.following.includes(s.id)?"Following":"＋ Follow"}</button></div>
 </div></article>`;
}
function bindFollow(root=document){$$("[data-follow]",root).forEach(b=>b.onclick=()=>{const id=b.dataset.follow;if(S.following.includes(id)){S.following=S.following.filter(x=>x!==id);toast("Unfollowed "+supplier(id).name)}else{S.following.push(id);toast("Following "+supplier(id).name+" — new listings will appear in your dashboard.")}save();refresh()})}
function pageCatalog(){
 const q=new URLSearchParams(location.search);
 const state={q:q.get("q")||"",cat:q.get("cat")||"",country:"",moqMax:"",priceMax:"",verified:false,ready:false,sort:q.get("sort")||"featured"};
 const countries=[...new Set(SUPPLIERS.map(s=>s.country))].sort();
 render(`<section class="block"><div class="wrap">
 <h1>Wholesale catalog</h1><p class="muted">Tier pricing, MOQs and pack sizes are shown on every listing. Prices drop automatically as quantity crosses each break.</p>
 <div class="catalog">
 <aside class="card pad filters"><h3>Filters</h3>
 <label>Search</label><input id="f-q" value="${esc(state.q)}" placeholder="Product, SKU, keyword…">
 <label>Category</label><select id="f-cat"><option value="">All categories</option>${CATS.map(c=>`<option ${state.cat===c?"selected":""}>${c}</option>`).join("")}</select>
 <label>Supplier country</label><select id="f-country"><option value="">All countries</option>${countries.map(c=>`<option>${c}</option>`).join("")}</select>
 <label>Maximum MOQ</label><input id="f-moq" type="number" min="1" placeholder="e.g. 500">
 <label>Max unit price ($)</label><input id="f-price" type="number" min="0" step="0.01" placeholder="e.g. 5">
 <label class="check"><input type="checkbox" id="f-verified"> Verified suppliers only</label>
 <label class="check"><input type="checkbox" id="f-ready"> Ready to ship only</label>
 <button class="btn ghost block" id="f-clear" style="margin-top:10px">Clear filters</button>
 </aside>
 <div>
 <div class="spread" style="margin-bottom:12px"><b id="count"></b>
 <div class="row"><select id="f-sort" style="width:auto">
 <option value="featured">Sort: Featured</option><option value="sold">Best selling</option><option value="priceAsc">Unit price: low to high</option><option value="priceDesc">Unit price: high to low</option><option value="moqAsc">MOQ: low to high</option><option value="rating">Highest rated</option><option value="lead">Fastest lead time</option></select>
 <button class="iconbtn ${S.view==="grid"?"on":""}" id="viewGrid">▦ Grid</button><button class="iconbtn ${S.view==="list"?"on":""}" id="viewList">☰ List</button></div></div>
 <div id="results" class="grid g3 ${S.view==="list"?"listview":""}"></div>
 </div></div></div></section>`,"catalog");
 $("#f-sort").value=state.sort;
 function apply(){
  state.q=$("#f-q").value.trim().toLowerCase();state.cat=$("#f-cat").value;state.country=$("#f-country").value;
  state.moqMax=parseFloat($("#f-moq").value)||Infinity;state.priceMax=parseFloat($("#f-price").value)||Infinity;
  state.verified=$("#f-verified").checked;state.ready=$("#f-ready").checked;state.sort=$("#f-sort").value;
  let list=allProducts().filter(p=>{
   const s=supplier(p.supplier);
   if(state.q&&!(p.title+" "+p.sku+" "+p.cat+" "+s.name).toLowerCase().includes(state.q))return false;
   if(state.cat&&p.cat!==state.cat)return false;
   if(state.country&&s.country!==state.country)return false;
   if(p.moq>state.moqMax)return false;
   if(p.tiers[p.tiers.length-1][1]>state.priceMax)return false;
   if(state.verified&&!s.verified)return false;
   if(state.ready&&!p.ready)return false;
   return true;
  });
  const by={sold:(a,b)=>b.sold-a.sold,priceAsc:(a,b)=>a.tiers[a.tiers.length-1][1]-b.tiers[b.tiers.length-1][1],priceDesc:(a,b)=>b.tiers[0][1]-a.tiers[0][1],moqAsc:(a,b)=>a.moq-b.moq,rating:(a,b)=>b.rating-a.rating,lead:(a,b)=>a.lead-b.lead,featured:(a,b)=>b.rating*b.sold-a.rating*a.sold};
  list.sort(by[state.sort]||by.featured);
  $("#count").textContent=list.length+" wholesale listing"+(list.length===1?"":"s");
  $("#results").innerHTML=list.length?list.map(productCard).join(""):`<div class="card pad"><h3>No listings match those filters</h3><p class="muted">Try widening the MOQ or price range — or send an RFQ and let suppliers quote you directly.</p><a class="btn" href="rfq.html">Send an RFQ</a></div>`;
  bindCards($("#results"));
 }
 ["f-q","f-cat","f-country","f-moq","f-price","f-verified","f-ready","f-sort"].forEach(id=>{$("#"+id).addEventListener("input",apply);$("#"+id).addEventListener("change",apply)});
 $("#f-clear").onclick=()=>{["f-q","f-moq","f-price"].forEach(id=>$("#"+id).value="");$("#f-cat").value="";$("#f-country").value="";$("#f-verified").checked=false;$("#f-ready").checked=false;apply()};
 $("#viewGrid").onclick=()=>{S.view="grid";save();refresh()};
 $("#viewList").onclick=()=>{S.view="list";save();refresh()};
 apply();
}
function pageProduct(){
 const id=new URLSearchParams(location.search).get("id");
 const p=prod(id)||PRODUCTS[0], s=supplier(p.supplier);
 const related=allProducts().filter(x=>x.cat===p.cat&&x.id!==p.id).slice(0,4);
 let qty=p.moq;
 render(`<section class="block"><div class="wrap">
 <p class="small"><a href="catalog.html">Catalog</a> › <a href="catalog.html?cat=${encodeURIComponent(p.cat)}">${esc(p.cat)}</a> › ${esc(p.sku)}</p>
 <div class="grid g2" style="align-items:start">
 <div class="card" style="overflow:hidden"><img src="${p.img}" alt="${esc(p.title)}" style="width:100%;height:420px;object-fit:cover">
 <div class="pad"><h3>Specifications</h3><table>${p.specs.map(sp=>`<tr><th style="width:38%">${esc(sp[0])}</th><td>${esc(sp[1])}</td></tr>`).join("")}
 <tr><th>SKU</th><td>${esc(p.sku)}</td></tr><tr><th>Origin</th><td>${esc(p.origin)}</td></tr><tr><th>Certifications</th><td>${esc(p.certs)}</td></tr></table></div></div>
 <div>
 <div class="row" style="gap:6px">${s.verified?`<span class="badge verified">✓ Verified supplier</span>`:""}${p.ready?`<span class="badge ready">Ready to ship</span>`:`<span class="badge amberb">Made to order</span>`}<span class="badge">${esc(p.cat)}</span></div>
 <h1 style="font-size:1.7rem">${esc(p.title)}</h1>
 <p class="muted">${esc(p.desc)}</p>
 <p class="small"><span class="stars">${stars(p.rating)}</span> <b>${p.rating}</b> · ${num(p.sold)} units sold · Lead time <b>${p.lead} days</b> · ${p.stock>0?`<b>${num(p.stock)}</b> in stock`:"Produced against order"}</p>
 <div class="card pad"><h3>Tier pricing</h3>
 <table id="tierTable"><tr><th>Quantity (${esc(p.unit)}s)</th><th>Unit price</th><th>You save</th></tr>
 ${p.tiers.map((t,i)=>`<tr data-tier="${t[0]}"><td>${num(t[0])}${i===p.tiers.length-1?"+":" – "+num(p.tiers[i+1][0]-1)}</td><td><b>${money(t[1])}</b></td><td>${i===0?"—":Math.round((1-t[1]/p.tiers[0][1])*100)+"% vs MOQ price"}</td></tr>`).join("")}</table>
 <label>Quantity (${esc(p.unit)}s) — MOQ ${num(p.moq)}, sold in packs of ${num(p.pack)}</label>
 <div class="row"><span class="qty"><button id="qDec">−</button><input id="qInput" value="${qty}"><button id="qInc">+</button></span>
 <span id="qSummary" class="small"></span></div>
 <div class="err" id="qErr"></div>
 <div class="row" style="margin-top:14px"><button class="btn" id="addBtn">Add to cart</button>
 <button class="btn navy" id="buyBtn">Buy now</button>
 <button class="iconbtn ${S.wishlist.includes(p.id)?"on":""}" id="wishBtn">${S.wishlist.includes(p.id)?"♥ Wishlisted":"♡ Wishlist"}</button>
 <button class="iconbtn ${S.compare.includes(p.id)?"on":""}" id="cmpBtn">⇄ Compare</button></div>
 <p class="small muted" style="margin-top:10px">Trade Assurance: payment is held until shipment is confirmed. Net-30 / Net-60 terms available at checkout for verified business accounts.</p>
 </div>
 <div class="card pad" style="margin-top:16px"><div class="spread"><div><h3 style="margin:0"><a href="supplier.html?id=${s.id}">${esc(s.name)}</a></h3>
 <div class="small muted">${esc(s.type)} · ${esc(s.city)}, ${esc(s.country)} · since ${s.since}</div>
 <div class="small"><span class="stars">${stars(s.rating)}</span> ${s.rating} (${num(s.reviews)} reviews) · ${s.response}% response, ${esc(s.responseTime)}</div></div>
 <button class="iconbtn ${S.following.includes(s.id)?"on":""}" data-follow="${s.id}">${S.following.includes(s.id)?"Following":"＋ Follow"}</button></div>
 <label>Message this supplier</label><textarea id="msgText" rows="3" placeholder="Ask about customisation, samples, mixed containers…"></textarea>
 <div class="err" id="msgErr"></div>
 <div class="row" style="margin-top:10px"><button class="btn small" id="msgBtn">Send message</button>
 <a class="btn small ghost" href="rfq.html?product=${p.id}">Request a quote for this product</a></div></div>
 </div></div>
 ${related.length?`<h2 style="margin-top:36px">More in ${esc(p.cat)}</h2><div class="grid g4">${related.map(productCard).join("")}</div>`:""}
 </div></section>`,"catalog");
 bindCards();bindFollow();
 function showQty(){
  const up=unitPrice(p,qty),nt=nextTier(p,qty);
  $("#qInput").value=qty;
  $("#qSummary").innerHTML=`<b>${money(up)}/${esc(p.unit)}</b> × ${num(qty)} = <b>${money(up*qty)}</b>${nt?` · add ${num(nt[0]-qty)} more for ${money(nt[1])}/${esc(p.unit)}`:" · best tier"}`;
  $$("#tierTable tr[data-tier]").forEach(tr=>tr.classList.toggle("tieron",unitPrice(p,qty)===unitPrice(p,+tr.dataset.tier)&&qty>=+tr.dataset.tier&&(!nextTier(p,+tr.dataset.tier)||qty<nextTier(p,+tr.dataset.tier)[0])));
 }
 function setQty(q,strict){
  if(strict){
   if(q<p.moq){$("#qErr").textContent=`Minimum order quantity is ${num(p.moq)} ${p.unit}s.`;return false}
   if(q%p.pack!==0){$("#qErr").textContent=`This product is sold in packs of ${num(p.pack)} — the nearest valid quantity is ${num(fixQty(p,q))}.`;return false}
  }
  $("#qErr").textContent="";qty=Math.max(p.moq,q);showQty();return true;
 }
 $("#qInc").onclick=()=>setQty(qty+p.pack);
 $("#qDec").onclick=()=>setQty(qty-p.pack);
 $("#qInput").onchange=e=>{const q=parseInt(e.target.value,10);if(!setQty(q,true))e.target.value=qty};
 $("#addBtn").onclick=()=>{addToCart(p.id,qty);openCart()};
 $("#buyBtn").onclick=()=>{addToCart(p.id,qty);location.href="checkout.html"};
 $("#wishBtn").onclick=()=>{if(S.wishlist.includes(p.id))S.wishlist=S.wishlist.filter(x=>x!==p.id);else S.wishlist.push(p.id);save();refresh()};
 $("#cmpBtn").onclick=()=>{if(S.compare.includes(p.id))S.compare=S.compare.filter(x=>x!==p.id);else{if(S.compare.length>=3){toast("Compare holds up to 3 products.");return}S.compare.push(p.id)}save();refresh()};
 $("#msgBtn").onclick=()=>{
  const text=$("#msgText").value.trim();
  if(text.length<5){$("#msgErr").textContent="Write a short message (at least 5 characters).";return}
  sendMessage(s.id,p.id,text);$("#msgText").value="";toast("Message sent to "+s.name+". Their reply will appear in your dashboard.");
 };
 showQty();
}
function sendMessage(supplierId,productId,text){
 const s=supplier(supplierId);
 S.messages.push({id:"m"+Date.now(),supplier:supplierId,product:productId||null,from:"you",text,at:new Date().toISOString()});
 S.messages.push({id:"m"+(Date.now()+1),supplier:supplierId,product:productId||null,from:"supplier",text:`Hello, thank you for contacting ${s.name}. We have received your message and our export team will reply in detail ${s.responseTime}. For urgent orders, please include your target quantity and destination port so we can quote freight together.`,at:new Date().toISOString()});
 save();
}
function pageSuppliers(){
 render(`<section class="block"><div class="wrap"><h1>Supplier directory</h1>
 <p class="muted">Manufacturers and trading companies with verified business licences, on-site checks and response-rate tracking. Follow a supplier to see their new listings in your dashboard.</p>
 <div class="row" style="margin:16px 0"><input id="s-q" placeholder="Search suppliers, cities, specialties…" style="flex:1;min-width:220px">
 <select id="s-country" style="width:auto"><option value="">All countries</option>${[...new Set(SUPPLIERS.map(s=>s.country))].sort().map(c=>`<option>${c}</option>`).join("")}</select>
 <select id="s-type" style="width:auto"><option value="">All types</option><option>Manufacturer</option><option>Trading Company</option></select>
 <label class="check"><input type="checkbox" id="s-verified"> Verified only</label></div>
 <div id="s-results" class="grid g4"></div></div></section>`,"suppliers");
 function apply(){
  const q=$("#s-q").value.trim().toLowerCase(),country=$("#s-country").value,type=$("#s-type").value,ver=$("#s-verified").checked;
  const list=SUPPLIERS.filter(s=>(!q||(s.name+" "+s.city+" "+s.country+" "+s.specialty).toLowerCase().includes(q))&&(!country||s.country===country)&&(!type||s.type===type)&&(!ver||s.verified));
  $("#s-results").innerHTML=list.length?list.map(supplierCard).join(""):`<div class="card pad"><h3>No suppliers match</h3><p class="muted">Try clearing a filter.</p></div>`;
  bindFollow($("#s-results"));
 }
 ["s-q","s-country","s-type","s-verified"].forEach(id=>{$("#"+id).addEventListener("input",apply);$("#"+id).addEventListener("change",apply)});
 apply();
}
function pageSupplier(){
 const id=new URLSearchParams(location.search).get("id");
 const s=supplier(id)||SUPPLIERS[0];
 const items=allProducts().filter(p=>p.supplier===s.id);
 render(`<section class="block"><div class="wrap">
 <div class="card" style="overflow:hidden"><div style="position:relative;height:220px"><img src="${s.img}" alt="${esc(s.name)}" style="width:100%;height:100%;object-fit:cover">
 <div style="position:absolute;inset:auto 0 0 0;padding:40px 22px 16px;background:linear-gradient(transparent,rgba(5,15,32,.9));color:#fff">
 <div class="row" style="gap:6px">${s.verified?`<span class="badge verified">✓ Verified supplier</span>`:`<span class="badge grey">Verification pending</span>`}<span class="badge">${esc(s.type)}</span></div>
 <h1 style="color:#fff;margin:6px 0 2px">${esc(s.name)}</h1><div>${esc(s.city)}, ${esc(s.country)} · Trading since ${s.since} · ${esc(s.employees)} employees</div></div></div>
 <div class="pad"><div class="kpi">
 <div class="card"><b>${s.rating} ★</b><span class="muted small">${num(s.reviews)} buyer reviews</span></div>
 <div class="card"><b>${s.response}%</b><span class="muted small">response rate, ${esc(s.responseTime)}</span></div>
 <div class="card"><b>${items.length}</b><span class="muted small">live listings</span></div>
 <div class="card"><b>${num(items.reduce((a,p)=>a+p.sold,0))}</b><span class="muted small">units sold on TradeBulk</span></div></div>
 <p style="margin-top:16px">${esc(s.bio)}</p>
 <p class="small"><b>Specialty:</b> ${esc(s.specialty)} &nbsp;·&nbsp; <b>Certifications:</b> ${s.certs.map(esc).join(", ")||"—"}</p>
 <div class="row"><button class="btn" data-follow="${s.id}">${S.following.includes(s.id)?"Following ✓":"＋ Follow supplier"}</button>
 <a class="btn ghost" href="rfq.html?supplier=${s.id}">Send this supplier an RFQ</a></div>
 <label>Message ${esc(s.name)}</label><textarea id="msgText" rows="3" placeholder="Introduce your company, target quantities and destination…"></textarea>
 <div class="err" id="msgErr"></div><button class="btn small" id="msgBtn" style="margin-top:8px">Send message</button>
 </div></div>
 <h2 style="margin-top:30px">Listings from ${esc(s.name)}</h2>
 ${items.length?`<div class="grid g4">${items.map(productCard).join("")}</div>`:`<div class="card pad"><p class="muted">This supplier has no live listings right now — send an RFQ and they will quote directly.</p></div>`}
 </div></section>`,"suppliers");
 bindCards();bindFollow();
 $("#msgBtn").onclick=()=>{const t=$("#msgText").value.trim();if(t.length<5){$("#msgErr").textContent="Write a short message (at least 5 characters).";return}sendMessage(s.id,null,t);$("#msgText").value="";toast("Message sent. Replies land in your dashboard inbox.")};
}
const COMMISSION={"Packaging & Cartons":5,"Textiles & Garments":6,"Electronics Components":4,"Food & Beverage Bulk":5,"Building Materials":4,"Beauty & Personal Care":7,"Office & Stationery":6};
function pageSell(){
 render(`<section class="block"><div class="wrap">
 <h1>Become a TradeBulk supplier</h1>
 <p class="muted" style="max-width:760px">Publish listings with your own tier ladder, receive RFQs from importers and distributors, and get paid through Trade Assurance escrow. No monthly fee — commission only when an order ships.</p>
 <div class="grid g3" style="margin:20px 0">
 <div class="card pad"><h3>1. Publish your ladder</h3><p class="muted">Set MOQ, pack size and price breaks. Buyers see the full ladder and self-qualify before they message you.</p></div>
 <div class="card pad"><h3>2. Quote RFQs</h3><p class="muted">RFQs in your category land in your dashboard. Quote unit price, lead time and freight in one reply.</p></div>
 <div class="card pad"><h3>3. Ship & get paid</h3><p class="muted">Funds are released from escrow when the bill of lading is confirmed. Net-terms orders are covered by TradeBulk credit insurance.</p></div></div>
 <div class="grid g2" style="align-items:start">
 <div class="card pad"><h2>Fee & commission calculator</h2>
 <label>Category</label><select id="c-cat">${CATS.map(c=>`<option>${c}</option>`).join("")}</select>
 <label>Unit price ($)</label><input id="c-price" type="number" step="0.01" value="2.50">
 <label>Order quantity (units)</label><input id="c-qty" type="number" value="5000">
 <label>Your unit cost ($)</label><input id="c-cost" type="number" step="0.01" value="1.80">
 <div id="c-out" style="margin-top:14px"></div></div>
 <div class="card pad"><h2>Publish a listing</h2>
 ${me()?"":`<p class="small"><a href="signup.html">Create a business account</a> first so buyers know who they are trading with — you can still preview the form below.</p>`}
 <label>Product title</label><input id="l-title" placeholder="e.g. Recycled Kraft Paper Bags 25×35cm">
 <label>Category</label><select id="l-cat">${CATS.map(c=>`<option>${c}</option>`).join("")}</select>
 <div class="grid g2"><div><label>Unit</label><input id="l-unit" value="piece"></div>
 <div><label>SKU</label><input id="l-sku" placeholder="e.g. MY-SKU-001"></div>
 <div><label>MOQ</label><input id="l-moq" type="number" value="500"></div>
 <div><label>Pack size</label><input id="l-pack" type="number" value="50"></div>
 <div><label>Unit price at MOQ ($)</label><input id="l-price" type="number" step="0.01" value="1.20"></div>
 <div><label>Lead time (days)</label><input id="l-lead" type="number" value="14"></div>
 <div><label>Stock available</label><input id="l-stock" type="number" value="50000"></div>
 <div><label>Origin country</label><input id="l-origin" placeholder="e.g. Bangladesh"></div></div>
 <label class="check"><input type="checkbox" id="l-ready" checked> Ready to ship from stock</label>
 <label>Description</label><textarea id="l-desc" rows="3" placeholder="Materials, sizes, customisation, packing…"></textarea>
 <div class="err" id="l-err"></div>
 <button class="btn block" id="l-btn" style="margin-top:12px">Publish listing to catalog</button>
 <p class="small muted">Your tier ladder is generated automatically: −8% at 5× MOQ, −16% at 20×, −24% at 50×. Manage or delist from your dashboard.</p>
 </div></div></div></section>`,"sell");
 function calc(){
  const cat=$("#c-cat").value,price=parseFloat($("#c-price").value)||0,qty=parseFloat($("#c-qty").value)||0,cost=parseFloat($("#c-cost").value)||0;
  const gross=price*qty,comm=gross*COMMISSION[cat]/100,fee=qty>0?12:0,net=gross-comm-fee,profit=net-cost*qty;
  $("#c-out").innerHTML=`<table><tr><th>Order value</th><td>${money(gross)}</td></tr>
  <tr><th>Commission (${COMMISSION[cat]}% · ${esc(cat)})</th><td>−${money(comm)}</td></tr>
  <tr><th>Order processing fee</th><td>−${money(fee)}</td></tr>
  <tr><th>You receive</th><td><b>${money(net)}</b></td></tr>
  <tr><th>Gross profit after unit cost</th><td><b style="color:${profit>=0?"var(--green)":"var(--red)"}">${money(profit)}</b> (${gross?Math.round(profit/gross*100):0}% margin)</td></tr></table>`;
 }
 ["c-cat","c-price","c-qty","c-cost"].forEach(id=>{$("#"+id).addEventListener("input",calc);$("#"+id).addEventListener("change",calc)});calc();
 $("#l-btn").onclick=()=>{
  if(!me()){toast("Create a business account first — it takes a minute.");location.href="signup.html";return}
  const title=$("#l-title").value.trim(),moq=parseInt($("#l-moq").value,10),pack=parseInt($("#l-pack").value,10),price=parseFloat($("#l-price").value);
  if(title.length<8){$("#l-err").textContent="Give the listing a clear title (at least 8 characters).";return}
  if(!(moq>0)||!(pack>0)||!(price>0)){$("#l-err").textContent="MOQ, pack size and price must all be positive numbers.";return}
  if(moq%pack!==0){$("#l-err").textContent="MOQ should be a multiple of the pack size.";return}
  const cat=$("#l-cat").value;
  const p={id:"u"+Date.now(),sku:$("#l-sku").value.trim()||"MY-"+Date.now().toString().slice(-6),title,cat,supplier:"you",img:"images/"+CATIMG[cat]+".jpg",unit:$("#l-unit").value.trim()||"piece",moq,pack,base:price,lead:parseInt($("#l-lead").value,10)||14,stock:parseInt($("#l-stock").value,10)||0,ready:$("#l-ready").checked,origin:$("#l-origin").value.trim()||me().country,certs:"Seller declared",rating:5.0,sold:0,desc:$("#l-desc").value.trim()||title+" — supplied by "+me().company+".",specs:[["Supplier",me().company],["Packing","Packs of "+pack],["Lead time",($("#l-lead").value||14)+" days"]]};
  p.tiers=tiersFor(p);
  S.listings.push(p);save();
  toast("Listing published — it is live in the catalog now.");
  location.href="product.html?id="+p.id;
 };
}
function pageRfq(){
 const q=new URLSearchParams(location.search);
 const preProd=q.get("product")?prod(q.get("product")):null;
 const preSup=q.get("supplier")?supplier(q.get("supplier")):null;
 render(`<section class="block"><div class="wrap">
 <div class="grid g2" style="align-items:start">
 <div><h1>Request for quotation</h1>
 <p class="muted">One RFQ reaches every supplier in the category${preSup?" — including "+esc(preSup.name):""}. Quotes come back with unit price, lead time and freight, ready to accept into your cart at a locked price.</p>
 <img src="images/6169643.jpg" alt="Checking boxes against a clipboard" style="border-radius:12px;height:260px;width:100%;object-fit:cover">
 <div class="grid g3" style="margin-top:16px">
 <div class="card pad"><b>1</b><p class="small muted">Describe product, quantity and destination.</p></div>
 <div class="card pad"><b>2</b><p class="small muted">Suppliers quote within their response window.</p></div>
 <div class="card pad"><b>3</b><p class="small muted">Accept a quote — it becomes a cart line at that price.</p></div></div></div>
 <div class="card pad"><h2>Your RFQ</h2>
 <label>Product (optional)</label><select id="r-product"><option value="">— General category request —</option>
 ${PRODUCTS.map(p=>`<option value="${p.id}" ${preProd&&preProd.id===p.id?"selected":""}>${esc(p.title)}</option>`).join("")}</select>
 <label>Category</label><select id="r-cat">${CATS.map(c=>`<option ${preProd&&preProd.cat===c?"selected":""}>${c}</option>`).join("")}</select>
 <div class="grid g2"><div><label>Quantity needed</label><input id="r-qty" type="number" value="${preProd?preProd.moq*5:5000}"></div>
 <div><label>Target unit price ($) — optional</label><input id="r-target" type="number" step="0.01" placeholder="e.g. 1.80"></div>
 <div><label>Destination country</label><input id="r-dest" placeholder="e.g. Bangladesh"></div>
 <div><label>Needed by</label><input id="r-date" type="date"></div></div>
 <label>Specifications & notes</label><textarea id="r-notes" rows="4" placeholder="Materials, sizes, branding, packing, certifications required…"></textarea>
 <div class="err" id="r-err"></div>
 <button class="btn block" id="r-btn" style="margin-top:12px">Send RFQ to suppliers</button>
 <p class="small muted">Quotes are stored in your dashboard under “RFQs & quotes”, where you can accept one into your cart.</p>
 </div></div></div></section>`,"rfq");
 $("#r-product").onchange=e=>{const p=prod(e.target.value);if(p){$("#r-cat").value=p.cat;$("#r-qty").value=p.moq*5}};
 $("#r-btn").onclick=()=>{
  const qty=parseInt($("#r-qty").value,10),dest=$("#r-dest").value.trim(),cat=$("#r-cat").value;
  if(!(qty>0)){$("#r-err").textContent="Enter the quantity you need.";return}
  if(dest.length<2){$("#r-err").textContent="Enter the destination country so freight can be quoted.";return}
  const productId=$("#r-product").value||null;
  const base=productId?unitPrice(prod(productId),qty):({ "Packaging & Cartons":0.7,"Textiles & Garments":3.2,"Electronics Components":4.5,"Food & Beverage Bulk":38,"Building Materials":9.5,"Beauty & Personal Care":1.4,"Office & Stationery":1.1}[cat]);
  const target=parseFloat($("#r-target").value)||null;
  const inCat=[...new Set(allProducts().filter(p=>p.cat===cat).map(p=>p.supplier))].filter(id=>id!=="you");
  const pool=(inCat.length?inCat:SUPPLIERS.map(s=>s.id)).slice(0,3);
  const quotes=pool.map((sid,i)=>{
   const factor=[0.94,1.0,1.07][i]||1;
   let price=+(base*factor).toFixed(2);
   if(target&&price>target*1.15)price=+(target*(1.02+i*0.04)).toFixed(2);
   return{id:"q"+Date.now()+i,supplier:sid,unitPrice:price,lead:10+i*4+Math.round(qty/20000),freight:Math.round(qty*0.02*(1+i*0.3)+180),validDays:14,status:"open"};
  });
  const rfq={id:"RFQ-"+Date.now().toString().slice(-6),product:productId,cat,qty,target,dest,date:$("#r-date").value,notes:$("#r-notes").value.trim(),at:new Date().toISOString(),quotes};
  S.rfqs.unshift(rfq);save();
  toast(`RFQ ${rfq.id} sent — ${quotes.length} supplier quotes are in your dashboard.`);
  location.href="dashboard.html?tab=rfqs";
 };
}
function freightQuote(modeId,kg,cbm,zone){
 const m=FREIGHT_MODES.find(x=>x.id===modeId);
 const chargeable=Math.max(kg,cbm*167);
 return Math.round(Math.max(chargeable*m.perKg,cbm*m.perCbm)*zone+45);
}
function pageLogistics(){
 const zones={"South Asia (Chattogram / Kolkata)":1,"Southeast Asia (Singapore / Port Klang)":0.9,"Middle East (Jebel Ali)":1.05,"Europe (Rotterdam / Hamburg)":1.35,"North America (Los Angeles / New York)":1.6,"East Africa (Mombasa)":1.25};
 render(`<section class="block"><div class="wrap">
 <div style="position:relative;border-radius:14px;overflow:hidden;margin-bottom:22px"><img src="images/1427107.jpg" alt="Container port from above" style="width:100%;height:240px;object-fit:cover">
 <div style="position:absolute;inset:auto 0 0 0;padding:44px 22px 16px;background:linear-gradient(transparent,rgba(5,15,32,.92));color:#fff"><h1 style="color:#fff;margin:0">Logistics & freight</h1><p style="margin:4px 0 0;color:#d7e2f2">Sea, air, express and road — estimated instantly, booked to your dashboard.</p></div></div>
 <div class="grid g2" style="align-items:start">
 <div class="card pad"><h2>Freight estimator</h2>
 <label>Origin</label><select id="f-origin"><option>Shenzhen, China</option><option>Dhaka, Bangladesh</option><option>Taipei, Taiwan</option><option>Izmir, Türkiye</option><option>Ho Chi Minh City, Vietnam</option><option>Seoul, South Korea</option><option>Kuala Lumpur, Malaysia</option><option>Dubai, UAE</option></select>
 <label>Destination region</label><select id="f-zone">${Object.keys(zones).map(z=>`<option>${z}</option>`).join("")}</select>
 <div class="grid g2"><div><label>Total weight (kg)</label><input id="f-kg" type="number" value="850"></div>
 <div><label>Volume (CBM)</label><input id="f-cbm" type="number" step="0.1" value="4.2"></div>
 <div><label>Cartons / pallets</label><input id="f-units" type="number" value="60"></div>
 <div><label>Ready date</label><input id="f-date" type="date"></div></div>
 <label class="check"><input type="checkbox" id="f-insure"> Add cargo insurance (0.35% of declared value)</label>
 <label>Declared cargo value ($)</label><input id="f-value" type="number" value="12000">
 <div id="f-out" style="margin-top:14px"></div></div>
 <div>
 <div class="grid g2">${FREIGHT_MODES.map(m=>`<div class="card pad"><h3>${m.name}</h3><p class="muted small">Transit ${m.days}. ${m.id==="sea"?"Best for palletised bulk and full containers.":m.id==="air"?"For high-value components and launch stock.":m.id==="express"?"Door-to-door with customs brokerage included.":"Regional distribution and cross-border trucking."}</p></div>`).join("")}</div>
 <div class="card pad" style="margin-top:16px"><h3>How booking works</h3>
 <p class="muted">Pick a mode from the estimator and book it — the booking, reference and route are saved to your dashboard. Our freight desk confirms vessel/flight details and sends the bill of lading or airway bill for your records. Customs documents (commercial invoice, packing list, certificate of origin) are prepared from your order automatically.</p>
 <img src="images/2199293.jpg" alt="Freight trucks on the highway" style="border-radius:10px;height:180px;width:100%;object-fit:cover"></div>
 </div></div></div></section>`,"logistics");
 function calc(){
  const kg=parseFloat($("#f-kg").value)||0,cbm=parseFloat($("#f-cbm").value)||0,zone=zones[$("#f-zone").value];
  const insure=$("#f-insure").checked?Math.round((parseFloat($("#f-value").value)||0)*0.0035):0;
  if(kg<=0||cbm<=0){$("#f-out").innerHTML=`<p class="err">Enter weight and volume to see rates.</p>`;return}
  $("#f-out").innerHTML=`<table><tr><th>Mode</th><th>Transit</th><th>Estimate</th><th></th></tr>
  ${FREIGHT_MODES.map(m=>{const price=freightQuote(m.id,kg,cbm,zone)+insure;return `<tr><td><b>${m.name}</b></td><td>${m.days}</td><td><b>${money(price)}</b>${insure?`<div class="small muted">incl. ${money(insure)} insurance</div>`:""}</td>
  <td><button class="btn small" data-book="${m.id}" data-price="${price}">Book</button></td></tr>`}).join("")}</table>
  <p class="small muted">Chargeable weight ${num(Math.round(Math.max(kg,cbm*167)))} kg. Estimates include fuel surcharge and export handling; import duties are calculated at checkout where applicable.</p>`;
  $$("[data-book]",$("#f-out")).forEach(b=>b.onclick=()=>{
   const m=FREIGHT_MODES.find(x=>x.id===b.dataset.book);
   const booking={id:"FR-"+Date.now().toString().slice(-6),mode:m.name,origin:$("#f-origin").value,dest:$("#f-zone").value,kg,cbm,units:$("#f-units").value,date:$("#f-date").value,price:+b.dataset.price,at:new Date().toISOString(),status:"Booked — awaiting carrier confirmation"};
   S.freight.unshift(booking);save();
   toast(`Freight booked: ${booking.id} (${m.name}, ${money(booking.price)}). See it in your dashboard.`);
  });
 }
 ["f-origin","f-zone","f-kg","f-cbm","f-units","f-insure","f-value"].forEach(id=>{$("#"+id).addEventListener("input",calc);$("#"+id).addEventListener("change",calc)});calc();
}
function pageCheckout(){
 if(!S.cart.length){render(`<section class="block"><div class="wrap"><div class="card pad" style="max-width:640px;margin:30px auto;text-align:center"><h1>Your cart is empty</h1><p class="muted">Add wholesale lines at or above their MOQ and they will appear here, grouped by supplier.</p><a class="btn" href="catalog.html">Browse catalog</a></div></div></section>`,"checkout");return}
 let promo=null,mode="sea",redeem=false,terms="card";
 render(`<section class="block"><div class="wrap"><h1>Checkout</h1>
 <div class="grid g2" style="align-items:start">
 <div>
 <div class="card pad"><h2>Order by supplier</h2><div id="lines"></div></div>
 <div class="card pad" style="margin-top:16px"><h2>Delivery & freight</h2>
 <div class="grid g2"><div><label>Company / consignee</label><input id="o-company" value="${esc(me()?me().company:"")}"></div>
 <div><label>Contact email</label><input id="o-email" type="email" value="${esc(me()?me().email:"")}"></div>
 <div><label>Delivery city</label><input id="o-city" placeholder="e.g. Chattogram"></div>
 <div><label>Delivery country</label><input id="o-country" value="${esc(me()?me().country:"")}"></div></div>
 <label>Freight mode</label><select id="o-mode">${FREIGHT_MODES.map(m=>`<option value="${m.id}">${m.name} — ${m.days}</option>`).join("")}</select>
 <p class="small muted" id="freightNote"></p></div>
 <div class="card pad" style="margin-top:16px"><h2>Payment terms</h2>
 <label class="check"><input type="radio" name="terms" value="card" checked> Pay now by card (Trade Assurance escrow)</label>
 <label class="check"><input type="radio" name="terms" value="net30"> Net 30 — pay 30 days after shipment</label>
 <label class="check"><input type="radio" name="terms" value="net60"> Net 60 — pay 60 days after shipment</label>
 <label>Purchase order (PO) number — optional</label><input id="o-po" placeholder="e.g. PO-2026-1042">
 <div id="cardBox">
 <label>Card number</label><input id="o-card" inputmode="numeric" placeholder="4242 4242 4242 4242" maxlength="23">
 <div class="grid g2"><div><label>Expiry (MM/YY)</label><input id="o-exp" placeholder="08/28" maxlength="5"></div>
 <div><label>CVC</label><input id="o-cvc" inputmode="numeric" placeholder="123" maxlength="4"></div></div>
 <p class="small muted">Card details are validated for format only and are never stored or sent anywhere.</p></div>
 <p class="small muted" id="termsNote" style="display:none">Net-terms orders are covered by TradeBulk credit insurance. We confirm your credit limit by email before production starts — no card needed today.</p>
 </div></div>
 <div class="card pad"><h2>Order summary</h2>
 <label>Promo code</label><div class="row"><input id="o-promo" placeholder="TRADE10" style="flex:1"><button class="btn small ghost" id="promoBtn">Apply</button></div>
 <div class="small" id="promoMsg"></div>
 <label class="check"><input type="checkbox" id="o-redeem"> Redeem BulkPoints (balance: <b>${num(S.points)}</b> pts · 1,000 pts = $10)</label>
 <div id="summary" style="margin-top:12px"></div>
 <div class="err" id="o-err"></div>
 <button class="btn block" id="placeBtn" style="margin-top:14px">Place order</button>
 <p class="small muted">You earn 1 BulkPoint per $1 of merchandise. Orders appear in your dashboard with supplier-grouped shipment status.</p>
 </div></div></div></section>`,"checkout");
 function linesHtml(){
  const groups={};S.cart.forEach(c=>{const p=prod(c.pid);if(p)(groups[p.supplier]=groups[p.supplier]||[]).push({c,p})});
  return Object.keys(groups).map(sid=>{const s=supplier(sid);let sub=0;
   const rows=groups[sid].map(({c,p})=>{const up=c.quotePrice||unitPrice(p,c.qty);sub+=up*c.qty;
    return `<tr><td><a href="product.html?id=${p.id}">${esc(p.title)}</a><div class="small muted">${num(c.qty)} ${esc(p.unit)}s × ${money(up)}${c.quotePrice?" (RFQ quote)":""}</div></td><td style="text-align:right"><b>${money(up*c.qty)}</b></td></tr>`}).join("");
   return `<h3 style="margin-top:14px">${esc(s.name)} <span class="muted small">· ${esc(s.country)}</span></h3><table>${rows}<tr><td class="muted">Supplier subtotal</td><td style="text-align:right"><b>${money(sub)}</b></td></tr></table>`}).join("");
 }
 function totals(){
  const sub=cartTotals().sub,units=cartTotals().units;
  const kg=Math.max(25,units*0.08),cbm=Math.max(0.4,units*0.0016);
  const freight=freightQuote(mode,kg,cbm,1.1);
  let discount=0;
  if(promo){const pr=PROMOS[promo];discount=pr.pct?sub*pr.pct/100:pr.flat}
  const pointsValue=redeem?Math.min(Math.floor(S.points/1000)*10,sub*0.2):0;
  const total=Math.max(0,sub-discount-pointsValue)+freight;
  return{sub,units,freight,discount,pointsValue,total,kg:Math.round(kg),cbm:+cbm.toFixed(2)};
 }
 function draw(){
  $("#lines").innerHTML=linesHtml();
  const t=totals(),m=FREIGHT_MODES.find(x=>x.id===mode);
  $("#freightNote").textContent=`Estimated ${num(t.kg)} kg / ${t.cbm} CBM across ${new Set(S.cart.map(c=>prod(c.pid).supplier)).size} supplier shipment(s). ${m.name}, transit ${m.days}.`;
  $("#summary").innerHTML=`<table>
  <tr><td>Merchandise (${num(t.units)} units)</td><td style="text-align:right">${money(t.sub)}</td></tr>
  ${t.discount?`<tr><td>Promo ${esc(promo)}</td><td style="text-align:right">−${money(t.discount)}</td></tr>`:""}
  ${t.pointsValue?`<tr><td>BulkPoints redeemed</td><td style="text-align:right">−${money(t.pointsValue)}</td></tr>`:""}
  <tr><td>Freight (${esc(m.name)})</td><td style="text-align:right">${money(t.freight)}</td></tr>
  <tr><td><b>Total ${terms==="card"?"due today":"on invoice"}</b></td><td style="text-align:right"><b style="font-size:1.25rem">${money(t.total)}</b></td></tr>
  <tr><td class="muted">BulkPoints you will earn</td><td style="text-align:right">${num(Math.floor(t.sub))} pts</td></tr></table>`;
 }
 $("#o-mode").onchange=e=>{mode=e.target.value;draw()};
 $$("input[name=terms]").forEach(r=>r.onchange=()=>{terms=r.value;$("#cardBox").style.display=terms==="card"?"":"none";$("#termsNote").style.display=terms==="card"?"none":"";draw()});
 $("#o-redeem").onchange=e=>{redeem=e.target.checked;draw()};
 $("#promoBtn").onclick=()=>{
  const code=$("#o-promo").value.trim().toUpperCase(),pr=PROMOS[code];
  if(!pr){promo=null;$("#promoMsg").innerHTML=`<span class="err">That code is not recognised. Try TRADE10, FIRSTORDER or BULK500.</span>`}
  else if(pr.min&&cartTotals().sub<pr.min){promo=null;$("#promoMsg").innerHTML=`<span class="err">${code} needs a merchandise subtotal over ${money(pr.min)}.</span>`}
  else{promo=code;$("#promoMsg").innerHTML=`<span style="color:var(--green)">${code} applied — ${esc(pr.label)}.</span>`}
  draw();
 };
 $("#placeBtn").onclick=()=>{
  const err=$("#o-err");err.textContent="";
  if($("#o-company").value.trim().length<2){err.textContent="Enter the consignee company name.";return}
  if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test($("#o-email").value.trim())){err.textContent="Enter a valid contact email.";return}
  if($("#o-city").value.trim().length<2||$("#o-country").value.trim().length<2){err.textContent="Enter the delivery city and country.";return}
  if(terms==="card"){
   const digits=$("#o-card").value.replace(/\D/g,"");
   if(digits.length<15||digits.length>16){err.textContent="Enter a valid 15–16 digit card number.";return}
   let sum=0;for(let i=digits.length-1,alt=false;i>=0;i--,alt=!alt){let d=+digits[i];if(alt){d*=2;if(d>9)d-=9}sum+=d}
   if(sum%10!==0){err.textContent="That card number fails the standard checksum — please re-check it.";return}
   const exp=$("#o-exp").value.trim().match(/^(\d{2})\/(\d{2})$/);
   if(!exp||+exp[1]<1||+exp[1]>12){err.textContent="Expiry must be MM/YY.";return}
   const expDate=new Date(2000+ +exp[2],+exp[1],0);
   if(expDate<new Date()){err.textContent="That card has expired.";return}
   if(!/^\d{3,4}$/.test($("#o-cvc").value.trim())){err.textContent="Enter the 3–4 digit CVC.";return}
  }
  const t=totals();
  const order={id:"TB-"+Date.now().toString().slice(-8),at:new Date().toISOString(),
   items:S.cart.map(c=>{const p=prod(c.pid);return{pid:c.pid,title:p.title,supplier:p.supplier,qty:c.qty,unit:p.unit,price:c.quotePrice||unitPrice(p,c.qty)}}),
   subtotal:t.sub,discount:t.discount,pointsValue:t.pointsValue,freight:t.freight,total:t.total,promo,
   mode:FREIGHT_MODES.find(x=>x.id===mode).name,terms,po:$("#o-po").value.trim(),
   company:$("#o-company").value.trim(),city:$("#o-city").value.trim(),country:$("#o-country").value.trim(),
   status:terms==="card"?"Paid — suppliers preparing shipment":"Awaiting credit approval ("+(terms==="net30"?"Net 30":"Net 60")+")"};
  S.orders.unshift(order);
  if(t.pointsValue)S.points-=Math.round(t.pointsValue*100);
  S.points+=Math.floor(t.sub);
  S.cart=[];save();
  showModal(`<div style="text-align:center;padding:10px"><div style="font-size:3rem">✅</div>
  <h2>Order confirmed</h2><p>Reference <b>${order.id}</b>${order.po?` · PO <b>${esc(order.po)}</b>`:""}</p>
  <p class="muted">${order.items.length} line(s) across ${new Set(order.items.map(i=>i.supplier)).size} supplier(s) · ${esc(order.mode)} to ${esc(order.city)}, ${esc(order.country)}<br>
  Total <b>${money(order.total)}</b> · ${terms==="card"?"paid into Trade Assurance escrow":"invoiced on "+(terms==="net30"?"Net 30":"Net 60")+" terms"} · earned <b>${num(Math.floor(t.sub))} BulkPoints</b></p>
  <a class="btn" href="dashboard.html?tab=orders">View in dashboard</a> <a class="btn ghost" href="catalog.html">Keep sourcing</a></div>`);
 };
 draw();
}
function authShell(title,sub,inner){
 render(`<section class="block"><div class="wrap"><div class="card pad authbox">
 <div class="logo" style="color:var(--ink)">Trade<span>Bulk</span></div><h1 style="font-size:1.5rem">${title}</h1><p class="muted">${sub}</p>${inner}</div></div></section>`,"auth");
}
function pageLogin(){
 authShell("Sign in","Access your orders, RFQs, messages and listings.",`
 <label>Business email</label><input id="a-email" type="email" placeholder="you@company.com">
 <label>Password</label><input id="a-pw" type="password" placeholder="Your password">
 <div class="err" id="a-err"></div>
 <button class="btn block" id="a-btn" style="margin-top:16px">Sign in</button>
 <p class="small" style="margin-top:14px"><a href="forgot.html">Forgot password?</a> · New to TradeBulk? <a href="signup.html">Create a business account</a></p>`);
 $("#a-btn").onclick=()=>{
  const email=$("#a-email").value.trim().toLowerCase(),pw=$("#a-pw").value;
  const u=S.users.find(x=>x.email===email);
  if(!u||u.hash!==hashPw(pw,u.salt)){$("#a-err").textContent="Email or password does not match our records.";return}
  S.session=email;save();toast("Welcome back, "+u.name+".");location.href="dashboard.html";
 };
}
function pageSignup(){
 authShell("Create your business account","Buy wholesale, send RFQs and open a supplier storefront.",`
 <label>Your name</label><input id="a-name" placeholder="Full name">
 <label>Company name</label><input id="a-company" placeholder="e.g. Rahman Trading Ltd">
 <div class="grid g2"><div><label>Business type</label><select id="a-type"><option>Importer / Distributor</option><option>Retailer</option><option>Private-label brand</option><option>Manufacturer</option><option>Trading company</option></select></div>
 <div><label>Country</label><input id="a-country" placeholder="e.g. Bangladesh"></div></div>
 <label>Business email</label><input id="a-email" type="email" placeholder="you@company.com">
 <label>Password (8+ characters)</label><input id="a-pw" type="password">
 <label>Confirm password</label><input id="a-pw2" type="password">
 <div class="err" id="a-err"></div>
 <button class="btn block" id="a-btn" style="margin-top:16px">Create account</button>
 <p class="small muted" style="margin-top:12px">Passwords are stored only as salted, iterated hashes in your browser — never in plain text and never sent anywhere.</p>
 <p class="small">Already registered? <a href="login.html">Sign in</a></p>`);
 $("#a-btn").onclick=()=>{
  const name=$("#a-name").value.trim(),company=$("#a-company").value.trim(),email=$("#a-email").value.trim().toLowerCase(),pw=$("#a-pw").value;
  const err=m=>{$("#a-err").textContent=m};
  if(name.length<2)return err("Enter your name.");
  if(company.length<2)return err("Enter your company name.");
  if($("#a-country").value.trim().length<2)return err("Enter your country.");
  if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email))return err("Enter a valid business email.");
  if(S.users.some(u=>u.email===email))return err("An account with that email already exists — sign in instead.");
  if(pw.length<8)return err("Password must be at least 8 characters.");
  if(pw!==$("#a-pw2").value)return err("Passwords do not match.");
  const salt=Math.random().toString(36).slice(2,12);
  S.users.push({name,company,type:$("#a-type").value,country:$("#a-country").value.trim(),email,salt,hash:hashPw(pw,salt),joined:new Date().toISOString()});
  S.session=email;S.points+=500;save();
  toast("Account created — 500 welcome BulkPoints added.");
  location.href="dashboard.html";
 };
}
function pageForgot(){
 authShell("Reset your password","We will show a reset code here for your account.",`
 <label>Business email</label><input id="a-email" type="email" placeholder="you@company.com">
 <button class="btn ghost block" id="codeBtn" style="margin-top:12px">Send reset code</button>
 <div id="resetBox" style="display:none">
 <label>Reset code</label><input id="a-code" placeholder="6-digit code">
 <label>New password (8+ characters)</label><input id="a-pw" type="password">
 <button class="btn block" id="a-btn" style="margin-top:14px">Set new password</button></div>
 <div class="err" id="a-err"></div>
 <p class="small" style="margin-top:14px"><a href="login.html">Back to sign in</a></p>`);
 let code=null;
 $("#codeBtn").onclick=()=>{
  const email=$("#a-email").value.trim().toLowerCase();
  if(!S.users.some(u=>u.email===email)){$("#a-err").textContent="No account found for that email.";return}
  code=String(Math.floor(100000+Math.random()*900000));
  $("#resetBox").style.display="";$("#a-err").textContent="";
  toast("Your TradeBulk reset code is "+code);
 };
 $("#a-btn").onclick=()=>{
  const email=$("#a-email").value.trim().toLowerCase(),u=S.users.find(x=>x.email===email);
  if(!u||$("#a-code").value.trim()!==code){$("#a-err").textContent="That reset code does not match.";return}
  if($("#a-pw").value.length<8){$("#a-err").textContent="Password must be at least 8 characters.";return}
  u.salt=Math.random().toString(36).slice(2,12);u.hash=hashPw($("#a-pw").value,u.salt);save();
  toast("Password updated — sign in with your new password.");location.href="login.html";
 };
}
function pageDashboard(){
 const u=me();
 if(!u){render(`<section class="block"><div class="wrap"><div class="card pad" style="max-width:560px;margin:30px auto;text-align:center"><h1>Sign in to your dashboard</h1><p class="muted">Orders, RFQ quotes, supplier messages, listings and freight bookings live here.</p><a class="btn" href="login.html">Sign in</a> <a class="btn ghost" href="signup.html">Create account</a></div></div></section>`,"dashboard");return}
 const tabs=[["orders","Orders"],["rfqs","RFQs & quotes"],["wishlist","Wishlist"],["messages","Messages"],["following","Following"],["listings","My listings"],["freight","Freight bookings"],["points","BulkPoints"],["profile","Profile & settings"]];
 let tab=new URLSearchParams(location.search).get("tab")||"orders";
 if(!tabs.some(t=>t[0]===tab))tab="orders";
 render(`<section class="block"><div class="wrap">
 <div class="spread"><div><h1 style="margin-bottom:2px">${esc(u.company)}</h1><p class="muted" style="margin:0">${esc(u.name)} · ${esc(u.type)} · ${esc(u.country)} · Member since ${new Date(u.joined).toLocaleDateString()}</p></div>
 <span class="badge amberb" style="font-size:.95rem;padding:6px 14px">⭐ ${num(S.points)} BulkPoints</span></div>
 <div class="kpi" style="margin:18px 0">
 <div class="card"><b>${S.orders.length}</b><span class="muted small">orders placed</span></div>
 <div class="card"><b>${S.rfqs.length}</b><span class="muted small">RFQs sent</span></div>
 <div class="card"><b>${S.listings.length}</b><span class="muted small">live listings</span></div>
 <div class="card"><b>${money(S.orders.reduce((a,o)=>a+o.total,0))}</b><span class="muted small">total trade volume</span></div></div>
 <div class="tabs">${tabs.map(t=>`<button data-tab="${t[0]}" class="${tab===t[0]?"on":""}">${t[1]}</button>`).join("")}</div>
 <div id="tabBody"></div></div></section>`,"dashboard");
 $$("[data-tab]").forEach(b=>b.onclick=()=>{tab=b.dataset.tab;history.replaceState(null,"","dashboard.html?tab="+tab);$$("[data-tab]").forEach(x=>x.classList.toggle("on",x.dataset.tab===tab));draw()});
 function empty(msg,href,label){return `<div class="card pad" style="text-align:center"><p class="muted">${msg}</p>${href?`<a class="btn" href="${href}">${label}</a>`:""}</div>`}
 function draw(){
  const body=$("#tabBody");
  if(tab==="orders"){
   body.innerHTML=S.orders.length?S.orders.map((o,oi)=>`<div class="card pad" style="margin-bottom:14px">
   <div class="spread"><b>${o.id}</b><span class="badge ready">${esc(o.status)}</span></div>
   <div class="small muted">${new Date(o.at).toLocaleString()} · ${esc(o.mode)} to ${esc(o.city)}, ${esc(o.country)}${o.po?" · PO "+esc(o.po):""} · Terms: ${o.terms==="card"?"Paid by card":o.terms==="net30"?"Net 30":"Net 60"}</div>
   <table style="margin-top:8px">${o.items.map(i=>`<tr><td>${esc(i.title)}<div class="small muted">${esc(supplier(i.supplier).name)} · ${num(i.qty)} ${esc(i.unit)}s × ${money(i.price)}</div></td><td style="text-align:right">${money(i.qty*i.price)}</td></tr>`).join("")}
   <tr><td class="muted">Freight ${o.discount?"· promo −"+money(o.discount):""} ${o.pointsValue?"· points −"+money(o.pointsValue):""}</td><td style="text-align:right">${money(o.freight)}</td></tr>
   <tr><td><b>Total</b></td><td style="text-align:right"><b>${money(o.total)}</b></td></tr></table>
   <button class="btn small" data-reorder="${oi}" style="margin-top:10px">↻ Quick reorder</button></div>`).join("")
   :empty("No orders yet. Your first wholesale order will appear here with supplier-grouped shipment status.","catalog.html","Browse catalog");
   $$("[data-reorder]",body).forEach(b=>b.onclick=()=>{
    const o=S.orders[+b.dataset.reorder];let added=0,skipped=0;
    for(const i of o.items){const p=prod(i.pid);if(!p){skipped++;continue}addToCart(p.id,fixQty(p,i.qty));added++}
    toast(`Quick reorder: ${added} line(s) added to cart${skipped?", "+skipped+" no longer listed":""}. Quantities adjusted to current MOQ/pack rules.`);
    openCart();
   });
  }
  else if(tab==="rfqs"){
   body.innerHTML=S.rfqs.length?S.rfqs.map(r=>`<div class="card pad" style="margin-bottom:14px">
   <div class="spread"><b>${r.id}</b><span class="badge">${esc(r.cat)}</span></div>
   <div class="small muted">${r.product?esc(prod(r.product)?prod(r.product).title:"")+" · ":""}${num(r.qty)} units to ${esc(r.dest)}${r.target?" · target "+money(r.target)+"/unit":""}${r.date?" · needed by "+esc(r.date):""} · ${new Date(r.at).toLocaleDateString()}</div>
   ${r.notes?`<p class="small">${esc(r.notes)}</p>`:""}
   <table style="margin-top:8px"><tr><th>Supplier</th><th>Unit price</th><th>Lead time</th><th>Freight</th><th>Landed total</th><th></th></tr>
   ${r.quotes.map(q=>{const s=supplier(q.supplier);return `<tr><td><a href="supplier.html?id=${s.id}">${esc(s.name)}</a> ${s.verified?`<span class="badge verified">✓</span>`:""}<div class="small muted">${esc(s.country)} · valid ${q.validDays} days</div></td>
   <td><b>${money(q.unitPrice)}</b></td><td>${q.lead} days</td><td>${money(q.freight)}</td><td><b>${money(q.unitPrice*r.qty+q.freight)}</b></td>
   <td>${q.status==="accepted"?`<span class="badge verified">Accepted ✓</span>`:`<button class="btn small" data-accept="${r.id}|${q.id}">Accept quote</button>`}</td></tr>`}).join("")}</table></div>`).join("")
   :empty("No RFQs yet. Send one request and compare supplier quotes side by side.","rfq.html","Send an RFQ");
   $$("[data-accept]",body).forEach(b=>b.onclick=()=>{
    const[rid,qid]=b.dataset.accept.split("|");
    const r=S.rfqs.find(x=>x.id===rid),q=r.quotes.find(x=>x.id===qid);
    let p=r.product?prod(r.product):allProducts().find(x=>x.supplier===q.supplier&&x.cat===r.cat);
    if(!p){toast("That product is no longer listed.");return}
    q.status="accepted";save();
    addToCart(p.id,fixQty(p,r.qty),q.unitPrice);
    toast(`Quote accepted from ${supplier(q.supplier).name} at ${money(q.unitPrice)}/${p.unit} — added to your cart.`);
    openCart();draw();
   });
  }
  else if(tab==="wishlist"){
   const items=S.wishlist.map(prod).filter(Boolean);
   body.innerHTML=items.length?`<div class="grid g4">${items.map(productCard).join("")}</div>`:empty("Your wishlist is empty. Tap the heart on any listing to track it here.","catalog.html","Browse catalog");
   bindCards(body);
  }
  else if(tab==="messages"){
   if(!S.messages.length){body.innerHTML=empty("No supplier conversations yet. Message a supplier from any product or storefront page.","suppliers.html","Find suppliers");return}
   const threads={};S.messages.forEach(m=>{(threads[m.supplier]=threads[m.supplier]||[]).push(m)});
   body.innerHTML=Object.keys(threads).map(sid=>{const s=supplier(sid);return `<div class="card pad" style="margin-bottom:14px">
   <h3 style="margin-top:0"><a href="supplier.html?id=${s.id}">${esc(s.name)}</a> <span class="muted small">· ${esc(s.country)}</span></h3>
   ${threads[sid].map(m=>`<div class="msg ${m.from==="supplier"?"reply":""}"><b>${m.from==="you"?"You":esc(s.name)}</b> <span class="muted small">${new Date(m.at).toLocaleString()}</span><div>${esc(m.text)}</div></div>`).join("")}
   <div class="row"><input id="reply-${sid}" placeholder="Reply to ${esc(s.name)}…" style="flex:1"><button class="btn small" data-reply="${sid}">Send</button></div></div>`}).join("");
   $$("[data-reply]",body).forEach(b=>b.onclick=()=>{const sid=b.dataset.reply,t=$("#reply-"+sid).value.trim();if(t.length<2){toast("Write a reply first.");return}sendMessage(sid,null,t);draw()});
  }
  else if(tab==="following"){
   const items=S.following.map(supplier).filter(Boolean);
   body.innerHTML=items.length?`<div class="grid g4">${items.map(supplierCard).join("")}</div>`:empty("You are not following any suppliers yet.","suppliers.html","Supplier directory");
   bindFollow(body);
  }
  else if(tab==="listings"){
   body.innerHTML=(S.listings.length?S.listings.map(p=>`<div class="card pad" style="margin-bottom:12px"><div class="spread">
   <div><a href="product.html?id=${p.id}"><b>${esc(p.title)}</b></a><div class="small muted">${esc(p.sku)} · ${esc(p.cat)} · MOQ ${num(p.moq)} · ${money(p.tiers[0][1])} → ${money(p.tiers[p.tiers.length-1][1])}/${esc(p.unit)}</div></div>
   <button class="btn small ghost" data-delist="${p.id}">Delist</button></div></div>`).join("")
   :empty("You have no live listings. Publish your first product with its own tier ladder.","sell.html","Publish a listing"))
   +`<p style="margin-top:14px"><a class="btn" href="sell.html">＋ Publish another listing</a></p>`;
   $$("[data-delist]",body).forEach(b=>b.onclick=()=>{S.listings=S.listings.filter(p=>p.id!==b.dataset.delist);S.cart=S.cart.filter(c=>c.pid!==b.dataset.delist);save();toast("Listing removed from the catalog.");draw()});
  }
  else if(tab==="freight"){
   body.innerHTML=S.freight.length?S.freight.map(f=>`<div class="card pad" style="margin-bottom:12px"><div class="spread"><b>${f.id}</b><span class="badge ready">${esc(f.status)}</span></div>
   <div class="small muted">${esc(f.mode)} · ${esc(f.origin)} → ${esc(f.dest)} · ${num(f.kg)} kg / ${f.cbm} CBM · ${esc(f.units)} cartons/pallets${f.date?" · ready "+esc(f.date):""}</div>
   <div style="margin-top:6px">Booked estimate: <b>${money(f.price)}</b> <span class="muted small">(${new Date(f.at).toLocaleDateString()})</span></div></div>`).join("")
   :empty("No freight bookings yet. Estimate sea, air, express or road rates in seconds.","logistics.html","Estimate freight");
  }
  else if(tab==="points"){
   body.innerHTML=`<div class="card pad"><h2>BulkPoints</h2>
   <p style="font-size:2rem;margin:6px 0"><b>${num(S.points)}</b> <span class="muted" style="font-size:1rem">points = ${money(Math.floor(S.points/1000)*10)} checkout credit</span></p>
   <table><tr><th>How it works</th><th>Rate</th></tr>
   <tr><td>Earn on every order</td><td>1 point per $1 of merchandise</td></tr>
   <tr><td>Welcome bonus</td><td>500 points on signup</td></tr>
   <tr><td>Redeem at checkout</td><td>1,000 points = $10, up to 20% of merchandise subtotal</td></tr></table>
   <p class="muted small" style="margin-top:10px">Tick “Redeem BulkPoints” in the checkout summary and the credit is applied instantly.</p>
   <a class="btn" href="catalog.html">Earn more points</a></div>`;
  }
  else if(tab==="profile"){
   body.innerHTML=`<div class="card pad" style="max-width:620px"><h2>Profile & settings</h2>
   <label>Your name</label><input id="pf-name" value="${esc(u.name)}">
   <label>Company name</label><input id="pf-company" value="${esc(u.company)}">
   <label>Business type</label><select id="pf-type">${["Importer / Distributor","Retailer","Private-label brand","Manufacturer","Trading company"].map(t=>`<option ${u.type===t?"selected":""}>${t}</option>`).join("")}</select>
   <label>Country</label><input id="pf-country" value="${esc(u.country)}">
   <label>Email (sign-in)</label><input value="${esc(u.email)}" disabled>
   <label>Theme</label><select id="pf-theme"><option value="light" ${S.theme==="light"?"selected":""}>Light</option><option value="dark" ${S.theme==="dark"?"selected":""}>Dark</option></select>
   <div class="err" id="pf-err"></div>
   <button class="btn" id="pf-save" style="margin-top:14px">Save changes</button>
   <button class="btn ghost" id="pf-logout">Sign out</button></div>`;
   $("#pf-save").onclick=()=>{
    if($("#pf-name").value.trim().length<2||$("#pf-company").value.trim().length<2){$("#pf-err").textContent="Name and company cannot be empty.";return}
    u.name=$("#pf-name").value.trim();u.company=$("#pf-company").value.trim();u.type=$("#pf-type").value;u.country=$("#pf-country").value.trim();
    S.theme=$("#pf-theme").value;save();applyTheme();toast("Profile saved.");refresh();
   };
   $("#pf-logout").onclick=()=>{S.session=null;save();location.href="index.html"};
  }
 }
 draw();
}
function pageAbout(){
 render(`<section class="block"><div class="wrap">
 <div class="grid g2" style="align-items:center"><div><h1>Wholesale trade, without the guesswork</h1>
 <p class="muted">TradeBulk was founded by importers who were tired of price lists that hid the real ladder. Every listing on this marketplace prints its full tier pricing, minimum order, pack size, lead time and stock position before you ever send a message.</p>
 <p class="muted">Suppliers are verified against business licences and trading history, payments sit in Trade Assurance escrow until shipment is confirmed, and freight — sea, air, express or road — is estimated and booked inside the same workflow as the order itself.</p>
 <div class="stats" style="color:var(--ink)"><div><b>${allProducts().length}</b><span class="muted">live listings</span></div><div><b>${SUPPLIERS.length}</b><span class="muted">suppliers in 8 countries</span></div><div><b>7</b><span class="muted">categories</span></div></div></div>
 <img src="images/236705.jpg" alt="Interior of a large logistics hub" style="border-radius:14px;height:340px;width:100%;object-fit:cover"></div>
 <h2 style="margin-top:36px">How an order flows</h2>
 <div class="grid g4">
 <div class="card pad"><h3>1. Source</h3><p class="muted">Filter by category, country, MOQ and verified status — or send one RFQ and compare quotes.</p></div>
 <div class="card pad"><h3>2. Confirm</h3><p class="muted">Cart lines group by supplier, tier prices apply automatically, and you pay by card or on Net-30/60 terms with your PO number attached.</p></div>
 <div class="card pad"><h3>3. Ship</h3><p class="muted">Book freight from the estimator; documents are prepared from your order and the booking tracks in your dashboard.</p></div>
 <div class="card pad"><h3>4. Reorder</h3><p class="muted">Quick-reorder rebuilds a past order at today's MOQ and pack rules, and BulkPoints from every order cut the next invoice.</p></div></div>
 <div class="grid g2" style="margin-top:22px">
 <img src="images/8760709.jpg" alt="Orange forklift in a warehouse" style="border-radius:14px;height:260px;width:100%;object-fit:cover">
 <img src="images/4483610.jpg" alt="Warehouse aisle with racking" style="border-radius:14px;height:260px;width:100%;object-fit:cover"></div>
 <div class="card pad" style="margin-top:22px;text-align:center"><h2>Ready to trade in bulk?</h2>
 <p class="muted">Create a business account and collect 500 welcome BulkPoints.</p>
 <a class="btn" href="signup.html">Create account</a> <a class="btn ghost" href="sell.html">Sell on TradeBulk</a></div>
 </div></section>`,"about");
}
function pageContact(){
 render(`<section class="block"><div class="wrap"><div class="grid g2" style="align-items:start">
 <div><h1>Contact trade support</h1>
 <p class="muted">Questions about an order, a supplier, freight or credit terms — the trade desk replies within one business day.</p>
 <div class="card pad"><h3>Trade desk</h3><p class="muted">support@tradebulk.example<br>+880 1700-000000 (WhatsApp)<br>Sunday–Thursday, 9:00–18:00 (GMT+6)</p>
 <h3>Freight desk</h3><p class="muted">freight@tradebulk.example<br>For bookings, include your FR- reference from the dashboard.</p>
 <h3>Supplier onboarding</h3><p class="muted">sellers@tradebulk.example<br>Verification typically completes within 3 business days.</p></div>
 <img src="images/6169056.jpg" alt="Loading parcels into a delivery van" style="border-radius:14px;height:220px;width:100%;object-fit:cover;margin-top:16px"></div>
 <div class="card pad"><h2>Send a message</h2>
 <label>Your name</label><input id="ct-name" value="${esc(me()?me().name:"")}">
 <label>Email</label><input id="ct-email" type="email" value="${esc(me()?me().email:"")}">
 <label>Topic</label><select id="ct-topic"><option>Order support</option><option>Supplier question</option><option>Freight & logistics</option><option>Credit terms (Net 30/60)</option><option>Selling on TradeBulk</option><option>Other</option></select>
 <label>Message</label><textarea id="ct-msg" rows="5" placeholder="Include order or RFQ references if you have them…"></textarea>
 <div class="err" id="ct-err"></div>
 <button class="btn block" id="ct-btn" style="margin-top:12px">Send message</button></div>
 </div></div></section>`,"contact");
 $("#ct-btn").onclick=()=>{
  if($("#ct-name").value.trim().length<2){$("#ct-err").textContent="Enter your name.";return}
  if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test($("#ct-email").value.trim())){$("#ct-err").textContent="Enter a valid email.";return}
  if($("#ct-msg").value.trim().length<10){$("#ct-err").textContent="Tell us a little more (at least 10 characters).";return}
  S.contacts.push({name:$("#ct-name").value.trim(),email:$("#ct-email").value.trim(),topic:$("#ct-topic").value,msg:$("#ct-msg").value.trim(),at:new Date().toISOString()});save();
  toast("Message sent — the trade desk will reply within one business day.");
  $("#ct-msg").value="";
 };
}
function pageFaq(){
 const faqs=[
 ["What is an MOQ, and why do quantities move in packs?","The minimum order quantity is the smallest run a supplier will produce or pick. Pack size is how the product is boxed — cartons of 50, bales of 40 — so quantities step in pack multiples. TradeBulk enforces both in the cart and tells you the nearest valid quantity instead of failing silently."],
 ["How does tier pricing work?","Each listing prints its full price ladder: the unit price at MOQ, then lower prices at 5×, 20× and 50× MOQ. Your cart applies the right tier automatically and shows how many more units unlock the next break."],
 ["What does “Verified supplier” mean?","Verified suppliers have passed business-licence checks, trading-history review and a response-rate audit. Unverified suppliers can still trade, but we recommend starting with a smaller trial order."],
 ["How do RFQs work?","Send one request for a product or category with quantity, target price and destination. Suppliers in that category quote unit price, lead time and freight. Accepting a quote adds the product to your cart at the locked quote price."],
 ["Can I pay on Net-30 or Net-60 terms?","Yes — choose terms at checkout and add your PO number. Net-terms orders are covered by TradeBulk credit insurance; we confirm your credit limit by email before production starts, and no card is needed on the day."],
 ["Which promo codes are running?","TRADE10 takes 10% off merchandise, FIRSTORDER takes 5% off, and BULK500 takes $50 off merchandise subtotals over $1,000. One code per order."],
 ["How do BulkPoints work?","You earn 1 point per $1 of merchandise, plus 500 points when you create an account. At checkout, 1,000 points redeem for $10 of credit, up to 20% of the merchandise subtotal."],
 ["How is freight calculated?","The estimator uses chargeable weight (the greater of actual weight and volumetric weight) and volume, by mode: sea, air, express or road. Booking saves the route and estimate to your dashboard, and the freight desk confirms carrier details."],
 ["How do I sell on TradeBulk?","Create a business account, then publish a listing from the Sell page with your MOQ, pack size and price — your tier ladder is generated automatically. Commission is 4–7% depending on category, charged only when an order ships."],
 ["What if a shipment arrives short or damaged?","Payments sit in Trade Assurance escrow until shipment is confirmed. Report shortages from your dashboard order within 7 days of delivery and the escrow balance covers the shortfall while we resolve it with the supplier."]];
 render(`<section class="block"><div class="wrap" style="max-width:860px"><h1>Frequently asked questions</h1>
 <p class="muted">MOQs, tier pricing, RFQs, credit terms, freight and selling — answered plainly.</p>
 ${faqs.map(f=>`<details><summary>${esc(f[0])}</summary><p class="muted" style="margin-top:8px">${esc(f[1])}</p></details>`).join("")}
 <div class="card pad" style="margin-top:20px;text-align:center"><h3>Still stuck?</h3><p class="muted">The trade desk replies within one business day.</p><a class="btn" href="contact.html">Contact support</a></div>
 </div></section>`,"faq");
}
function refresh(){
 const page=document.body.dataset.page;
 ({index:pageIndex,catalog:pageCatalog,product:pageProduct,suppliers:pageSuppliers,supplier:pageSupplier,sell:pageSell,rfq:pageRfq,logistics:pageLogistics,checkout:pageCheckout,login:pageLogin,signup:pageSignup,forgot:pageForgot,dashboard:pageDashboard,about:pageAbout,contact:pageContact,faq:pageFaq}[page]||pageIndex)();
 const oc=$("#openCompare");if(oc)oc.onclick=openCompare;
 const cc=$("#clearCompare");if(cc)cc.onclick=()=>{S.compare=[];save();refresh()};
}
applyTheme();
refresh();
