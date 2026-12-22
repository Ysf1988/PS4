
/* STORE DAKHLA - منطق الكتالوج */
const WA = "212777497771", PHONE = "0777497771";

const T = {
 ar: {ph:"ابحث عن لعبة، كود CUSA، أو سنة...", all:"الكل", arOnly:"ألعاب بالعربية فقط", print:"🖨️ PDF",
  tag:"كتالوج ألعاب PS4 المعدّلة", h2:"🎮 مرحباً بك في عالم ألعاب PS4!",
  h3:"هل تمتلك جهاز PS4 معدّلاً وتبحث عن ألعاب جديدة؟ أنت في المكان المناسب!",
  p1:"اكتشف أكثر من {n} لعبة متنوعة، واختر ألعابك المفضلة واستفد من خدمة تثبيت الألعاب بسرعة واحترافية.",
  p2:"لم تجد اللعبة التي تبحث عنها؟ راسلنا وسنعمل على توفيرها لك.",
  f:["🎮 ألعاب متنوعة","⚡ تثبيت سريع","🚚 توصيل مجاني داخل الداخلة"],
  qr:"امسح الرمز للتواصل معنا عبر واتساب", wa:"واتساب", browse:"استعرض الألعاب الآن",
  n1:"✨ اختر ألعابك المفضلة واستمتع بتجربة لعب رائعة!", n2:"📍 STORE DAKHLA - مدينة الداخلة",
  info:"{n} ألعاب • صفحة {p} من {t}", code:"الكود", year:"الإصدار", size:"الحجم", lang:"اللغة",
  la:"العربية", le:"الإنجليزية", gb:"جيغا", mb:"ميغا", order:"🛒 اطلب عبر واتساب", cart:"الألعاب المحددة",
  send:"إرسال عبر واتساب 💬", clear:"إفراغ السلة", total:"المجموع", none:"لا توجد نتائج مطابقة لبحثك",
  req:"اطلب هذه اللعبة عبر واتساب", reqMsg:"سلام، أبحث عن اللعبة:", head:"أريد طلب الألعاب التالية:",
  hello:"سلام Store Dakhla، أريد الاستفسار عن ألعاب PS4", pick:"حدد لإضافة السلة",
  discNav:"الأقراص المتوفرة", discsTitle:"💿 أقراص ألعاب PS4 المتوفرة", discsIntro:"تصفح الأقراص الموجودة حاليًا في متجرنا واطلب مباشرة عبر واتساب.",
  discsSearch:"ابحث عن قرص لعبة...", discOrder:"اسأل عن القرص عبر واتساب", discAvailable:"متوفر", discOut:"نفد المخزون",
  discNew:"جديد", discUsed:"مستعمل", discPrice:"السعر", discCondition:"الحالة", discEmpty:"لا توجد أقراص مطابقة.", discSetup:"سيظهر هنا كتالوج الأقراص بعد ربط Google Sheets."},
 fr: {ph:"Cherchez un jeu, un code CUSA, une année...", all:"Tout", arOnly:"Jeux en arabe seulement", print:"🖨️ PDF",
  tag:"CATALOGUE DE JEUX PS4 DÉBLOQUÉE", h2:"🎮 Bienvenue dans l'univers des jeux PS4 !",
  h3:"Vous avez une PS4 débloquée et cherchez de nouveaux jeux ? Vous êtes au bon endroit !",
  p1:"Découvrez plus de {n} jeux variés, choisissez vos favoris et profitez d'une installation rapide et professionnelle.",
  p2:"Vous ne trouvez pas votre jeu ? Écrivez-nous, nous le trouverons pour vous.",
  f:["🎮 Jeux variés","⚡ Installation rapide","🚚 Livraison gratuite à Dakhla"],
  qr:"Scannez le code pour nous contacter sur WhatsApp", wa:"WhatsApp", browse:"Voir les jeux",
  n1:"✨ Choisissez vos jeux préférés et profitez !", n2:"📍 STORE DAKHLA - Ville de Dakhla",
  info:"{n} jeux • page {p} sur {t}", code:"Code", year:"Année", size:"Taille", lang:"Langue",
  la:"Arabe", le:"Anglais", gb:"Go", mb:"Mo", order:"🛒 Commander sur WhatsApp", cart:"Jeux sélectionnés",
  send:"Envoyer sur WhatsApp 💬", clear:"Vider le panier", total:"Total", none:"Aucun résultat pour votre recherche",
  req:"Demander ce jeu sur WhatsApp", reqMsg:"Bonjour, je cherche le jeu :", head:"Je souhaite commander les jeux suivants :",
  hello:"Bonjour Store Dakhla, je voudrais des infos sur les jeux PS4", pick:"Cochez pour ajouter au panier",
  discNav:"Disques disponibles", discsTitle:"💿 Jeux PS4 sur disque disponibles", discsIntro:"Découvrez les disques actuellement disponibles et commandez directement sur WhatsApp.",
  discsSearch:"Rechercher un jeu sur disque...", discOrder:"Demander sur WhatsApp", discAvailable:"Disponible", discOut:"Épuisé",
  discNew:"Neuf", discUsed:"Occasion", discPrice:"Prix", discCondition:"État", discEmpty:"Aucun disque correspondant.", discSetup:"Le catalogue apparaîtra ici après la connexion à Google Sheets."},
 en: {ph:"Search a game, CUSA code, or year...", all:"All", arOnly:"Arabic-language games only", print:"🖨️ PDF",
  tag:"MODDED PS4 GAMES CATALOGUE", h2:"🎮 Welcome to the world of PS4 games!",
  h3:"Do you own a modded PS4 and want new games? You're in the right place!",
  p1:"Discover {n}+ different games, pick your favourites and enjoy fast, professional installation.",
  p2:"Can't find your game? Message us and we'll get it for you.",
  f:["🎮 Wide selection","⚡ Fast installation","🚚 Free delivery in Dakhla"],
  qr:"Scan the code to chat with us on WhatsApp", wa:"WhatsApp", browse:"Browse games",
  n1:"✨ Pick your favourite games and enjoy!", n2:"📍 STORE DAKHLA - Dakhla City",
  info:"{n} games • page {p} of {t}", code:"Code", year:"Year", size:"Size", lang:"Language",
  la:"Arabic", le:"English", gb:"GB", mb:"MB", order:"🛒 Order on WhatsApp", cart:"Selected games",
  send:"Send via WhatsApp 💬", clear:"Clear cart", total:"Total", none:"No games match your search",
  req:"Request this game on WhatsApp", reqMsg:"Hi, I'm looking for the game:", head:"I'd like to order these games:",
  hello:"Hi Store Dakhla, I'd like info about PS4 games", pick:"Tick to add to cart",
  discNav:"Available discs", discsTitle:"💿 Available PS4 game discs", discsIntro:"Browse discs currently in stock and order directly through WhatsApp.",
  discsSearch:"Search game discs...", discOrder:"Ask on WhatsApp", discAvailable:"Available", discOut:"Out of stock",
  discNew:"New", discUsed:"Used", discPrice:"Price", discCondition:"Condition", discEmpty:"No matching discs.", discSetup:"The disc catalogue will appear here after connecting Google Sheets."}
};

const HOW = {
 ar:{t:"📋 كيف تطلب؟",s:"لعبة واحدة:",s1:"اضغط زر «اطلب عبر واتساب» تحت اللعبة، فتفتح المحادثة برسالة جاهزة، ثم أرسلها.",
  m:"مجموعة ألعاب:",m1:"حدّد ☑ على كل الألعاب التي تريدها، ثم اضغط على الشريط العائم 🛒 لمراجعة القائمة وحذف ما لا تريد، ثم «إرسال عبر واتساب» ليصلنا طلبك كاملًا مع المجموع.",
  n:"بعد الإرسال نؤكد لك الطلب ونتفق على موعد التثبيت."},
 fr:{t:"📋 Comment commander ?",s:"Un seul jeu :",s1:"Appuyez sur « Commander sur WhatsApp » sous le jeu : la discussion s'ouvre avec un message prêt, il suffit de l'envoyer.",
  m:"Plusieurs jeux :",m1:"Cochez ☑ tous les jeux voulus, ouvrez la barre flottante 🛒 pour vérifier ou retirer des jeux, puis « Envoyer sur WhatsApp » : votre commande complète arrive avec le total.",
  n:"Après l'envoi, nous confirmons la commande et fixons le moment de l'installation."},
 en:{t:"📋 How to order",s:"A single game:",s1:"Tap “Order on WhatsApp” under the game; the chat opens with a ready message, just send it.",
  m:"Several games:",m1:"Tick ☑ every game you want, open the floating 🛒 bar to review or remove games, then “Send via WhatsApp” to send the full order with the total.",
  n:"After sending, we confirm your order and agree on the installation time."}
};

const GL = {
 fr:{HORREUR:"Horreur",GUERRE:"Guerre & tir","MONDE OUVERT":"Monde ouvert",AVENTURE:"Aventure",COMBAT:"Combat",SPORT:"Sport",COURSE:"Course",RPG:"RPG",FAMILLE:"Famille & coop",SIMULATION:"Simulation",ACTION:"Action",tools:"Outils"},
 en:{HORREUR:"Horror",GUERRE:"War & shooters","MONDE OUVERT":"Open world",AVENTURE:"Adventure",COMBAT:"Fighting",SPORT:"Sports",COURSE:"Racing",RPG:"RPG",FAMILLE:"Family & co-op",SIMULATION:"Simulation",ACTION:"Action",tools:"Tools"}
};

/* البحث بالعربية */
const norm = s => String(s).toLowerCase().normalize("NFD")
 .replace(/[\u0300-\u036f\u064b-\u065f]/g,"").replace(/[أإآ]/g,"ا").replace(/ى/g,"ي").replace(/ة/g,"ه").replace(/\s+/g," ").trim();

const ALIASES = [["فيفا","fifa"],["جي تي اي","gta"],["جي تي ايه","gta"],["سبايدر مان","spider"],["سبايدرمان","spider"],
 ["كول اوف ديوتي","call of duty"],["ريزدنت ايفل","resident evil"],["ويتشر","witcher"],["غود اوف وور","god of war"],
 ["اله الحرب","god of war"],["ريد ديد","red dead"],["بيس","pes"],["ايفوتبول","efootball"],["ماينكرافت","minecraft"],
 ["ناروتو","naruto"],["اساسنز","assassin"],["فار كراي","far cry"],["دراغون بول","dragon ball"],["ون بيس","one piece"],
 ["مورتال كومبات","mortal kombat"],["تيكن","tekken"],["كراش","crash"],["هيتمان","hitman"],["بيتلفيلد","battlefield"]]
 .map(([a,b]) => [norm(a),b]);

function prepare() {
 games.forEach(g => {
  g._h = norm([g.name,g.cusa,g.size,g.source,g.year,g.genre,genreLabels[g.genre]||"",
   GL.fr[g.genre]||"",GL.en[g.genre]||"",g.number].join(" "));
 });
}

/* ===== إعدادات Google Sheets ===== */
const SHEET_CSV_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vS1iNjNkLvAlNWYkow4Mgp1JR0Aa2wzTQknY5UT-krJFQgaHMaccc4-_NZ1n8IhHqUe_SiUaNreSef_/pub?gid=1519606279&single=true&output=csv";

const DISC_SHEET_CSV_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vS1iNjNkLvAlNWYkow4Mgp1JR0Aa2wzTQknY5UT-krJFQgaHMaccc4-_NZ1n8IhHqUe_SiUaNreSef_/pub?gid=637643831&single=true&output=csv";

const TRACK_URL = "https://script.google.com/macros/s/AKfycbx1HyGIfUU9FPjN5TvlV8Os5D0APfvTZxDZrHU5ZdakdiXI6MfadzsfyOPsxTFUAMfr/exec";

const SOCIAL = {
 instagram:"https://www.instagram.com/storedakhla0/",
 tiktok:"https://www.tiktok.com/@storedakhla",
 facebook:"https://www.facebook.com/StoreDakhla2",
 channel:""
};

const TOP = {ar:"🔥 الأكثر طلبًا",fr:"🔥 Les plus demandés",en:"🔥 Most requested"};
const FOLLOW = {ar:"تابعنا",fr:"Suivez-nous",en:"Follow us"};

function parseCSV(txt) {
 const rows=[]; let r=[],c="",q=false;
 for(let i=0;i<txt.length;i++){
  const ch=txt[i];
  if(q){
   if(ch==='"'){if(txt[i+1]==='"'){c+='"';i++;}else q=false;}
   else c+=ch;
  } else if(ch==='"') q=true;
  else if(ch===","){r.push(c);c="";}
  else if(ch==="\n"||ch==="\r"){
   if(ch==="\r"&&txt[i+1]==="\n")i++;
   r.push(c);rows.push(r);r=[];c="";
  } else c+=ch;
 }
 if(c||r.length){r.push(c);rows.push(r);}
 return rows;
}

/* تحميل كتالوج الألعاب */
async function loadSheet() {
 const res=await fetch(SHEET_CSV_URL,{cache:"no-store"});
 if(!res.ok)throw new Error("sheet");
 const rows=parseCSV(await res.text());
 const h=rows.shift().map(x=>x.trim().toLowerCase());
 const list=rows.map(r=>{
  const v=n=>(r[h.indexOf(n)]||"").trim();
  return {
   name:v("name"),cusa:v("cusa"),size:v("size"),source:v("source"),
   genre:v("genre"),year:v("year")||"—",lang:v("language"),
   cover:v("cover"),clicks:parseInt(v("clicks"))||0
  };
 }).filter(g=>g.name&&g.genre);

 if(!list.length)throw new Error("empty");

 list.sort((a,b)=>a.genre!==b.genre
  ?a.genre.localeCompare(b.genre)
  :a.name.localeCompare(b.name,"en",{sensitivity:"accent"}));

 games.length=0;
 list.forEach((g,i)=>{
  games.push({
   number:i+1,name:g.name,cusa:g.cusa,size:g.size,
   source:g.source,genre:g.genre,year:g.year,clicks:g.clicks
  });
  if(g.cover)covers[g.cusa]=g.cover;
  if(g.lang)gameLanguages[g.name]=/^(ar|عرب)/i.test(g.lang)?"العربية":"الإنجليزية";
 });

 const order=[...genres];
 list.forEach(g=>{if(!order.includes(g.genre))order.push(g.genre);});
 genres.length=0;
 genres.push(...order.filter(x=>games.some(g=>g.genre===x)));
}

/* ===== قسم الأقراص ===== */
let discItems=[];

function discField(row,headers,key) {
 const aliases={
  image:["image","photo","cover","الصورة","رابط الصورة"],
  name:["name","title","game","الاسم","اللعبة"],
  price:["price","السعر"],
  condition:["condition","state","الحالة"],
  status:["status","availability","التوفر"]
 };
 const idx=aliases[key].map(k=>headers.indexOf(k)).find(i=>i>=0);
 return idx===undefined?"":String(row[idx]||"").trim();
}

async function loadDiscSheet() {
 const host=$("discCatalogue");
 if(!DISC_SHEET_CSV_URL){renderDiscs();return;}
 try {
  const res=await fetch(DISC_SHEET_CSV_URL,{cache:"no-store"});
  if(!res.ok)throw new Error("HTTP "+res.status);
  const rows=parseCSV(await res.text());
  if(!rows.length)throw new Error("empty");
  const headers=rows.shift().map(x=>x.trim().toLowerCase());

  discItems=rows.map(r=>({
   name:discField(r,headers,"name"),
   image:discField(r,headers,"image"),
   price:discField(r,headers,"price"),
   condition:discField(r,headers,"condition"),
   status:discField(r,headers,"status")
  })).filter(d=>d.name);

  renderDiscs();
 } catch(err) {
  console.error("تعذر تحميل جدول الأقراص:",err);
  host.innerHTML=`<div class="disc-message">${esc(t().discSetup)}<br><small>تحقق من رابط CSV ومن نشر الجدول للعامة.</small></div>`;
 }
}
