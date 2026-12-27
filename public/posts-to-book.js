"use strict";
const FREE_SAMPLE_URL = "/?c=planner#apply";
const topics=[
["Watercolor & painting","Which paper I use for washes;Try a flat wash;Mixing greens from two colours;How I rescue muddy greens;Paint a wildflower postcard;Start a daily sketchbook;A wildflower postcard in two colours;A sunset in my daily sketchbook"],
["Drawing & characters","My pencils for line work;Shading with a single pencil;Drawing hands from the side;Hands in motion;Design a character sheet;My first character sketch"],
["Home organizing","Measure before buying bins;Label your bins;Sorting clothes by season;Folding clothes for a narrow shelf;Reset the pantry with me;Kitchen zones for busy mornings"],
["Braids & hairstyles","A basic three strand braid;Where my fingers go in a Dutch braid;Taming flyaways;My first curly hair routine;Washing curly hair;A low bun with a ribbon"],
["Sewing","Threading my sewing machine;Try a straight seam;Sew in a hidden zipper;Why my sewing machine skips stitches;Make a lined tote;Pressing seams flat"],
["Embroidery","How I split embroidery floss;Try a running stitch;Satin stitch practice;Untangle knotted floss;French knots in slow motion;A leaf in chain stitch"],
["Baby & toddler sleep","What I record in a sleep log;Our bedtime story ritual;Questions about naps;Questions about short naps;A sample sleep log;Our bedtime routine"],
["Nail art","My nail art kit;Try dots on a practice tip;Blend an ombré fade;An ombré manicure;A daisy design with dots;Nail art brushes"],
["Dog training","Your puppy’s first leash walk;Why dogs pull on walks;Recall practice in the kitchen;Recall at the park;5 toys I would never buy again;Crate training basics;Barking in the crate;Loose leash turns;Coming when called around distractions"],
["Something else","My microphone setup;A microphone setup for interviews;Interview questions for beginners;My first remote interview;Editing a recording;Editing a recording for beginners"],
["Cooking & meal prep","Plan a week of lunches;My meal prep routine;One pot pasta;A quick pasta sauce;Freezer meals for two;How I freeze leftovers"],
["Budgeting","My first budget;Plan a monthly budget;Paying off debt;My debt tracker;Start an emergency fund;How I save for gifts"],
["Gardening","When to sow seeds;Starting seeds indoors;Building raised beds;Soil for raised beds;Picking tomatoes;When to harvest squash"],
["Fitness","A morning stretch;Mobility for runners;My dumbbell routine;Strength training at home;Walking for beginners;My first run"],
["Woodworking","Choose a saw;Sharpen your tools;Build a shelf;Make a small table;A scrap wood tray;Using wood offcuts"],
["Paper crafts","Make a birthday card;My first pop up card;Bind a junk journal;My journal cover;Fold a gift box;A paper gift bag"],
["Homesteading","Stock a pantry;Pantry staples;Preserving tomatoes;Canning at home;Bread from scratch;Homemade soup"],
["Music","My first piano piece;Piano practice;Guitar chords;Tuning a guitar;Reading sheet music;How to read notes"],
].map(([label,list])=>({label,examples:list.split(";")}));

const names=new Map("Holbein Acryla Vietnam Kelly Pantene DIY DIYs PDF GSM ASMR TLC UK US USA MI XXXL VICTMAX I Pantene Diamond Glow Forever Liss Dollar Tree Salvation Army Clarkston Christmas Halloween Easter Sunday Monday Wednesday Friday Tuesday Thursday Saturday January February March April May June July August September October November December IKEA NYC".split(" ").map(w=>[w.toUpperCase(),w]));
const cap=s=>s.replace(/^(\P{L}*?)(\p{L})/u,(s,p,c)=>/\d/.test(p)?s:p+c.toUpperCase());
function clean(line){
  let s=line.split(/[|｜]/,1)[0].normalize()
    .replace(/[\uD800-\uDFFF\u0000-\u001f\u202a-\u202e\u2066-\u2069]/gu," ")
    .replace(/[0-9#*]\uFE0F?\u20E3|[\p{Extended_Pictographic}\p{Emoji_Modifier}\p{Regional_Indicator}\u200d\ufe0f✧]/gu," ")
    .replace(/[#@][\p{L}\p{M}\d_]+/gu," ")
    .replace(/^\s*(?:[-*•]|\d+[.)])\s+|^\s*video:\s*|\s*\(\d{3,}\)\s*$/gi,"")
    .replace(/\*|[!]{2,}/g,v=>v==="*"?"":"!")
    .replace(/\s+/g," ").replace(/ +([!?,.])/g,"$1").trim();
  if(!/[\p{L}\d]/u.test(s))return "";
  return cap(s.replace(/\bdiy(s?)\b/gi,(_,s)=>s?"DIYs":"DIY").replace(/\b[A-Z]+\b/g,w=>names.get(w)??w.toLowerCase()))
    .replace(/\bI['’]m\b/gi,"I’m")
    .replace(/([!?.] +)([a-z])/g,(_,p,c)=>p+c.toUpperCase());
}
function parse(raw){
  const unique=new Map();
  let duplicates=0,tags=0;
  for(const line of raw.split(/\r\n?|[\n\u2028\u2029]/)){
    if(!line.trim())continue;
    const title=clean(line);
    if(!title){tags++;continue;}
    const key=title.toLowerCase();
    if(unique.has(key)){duplicates++;continue;}
    unique.set(key,title);
  }
  const items=[...unique.values()].slice(0,15).map(title=>({title}));
  return {items,duplicates,tags,extra:unique.size-items.length};
}

// Each line has one printable heading and its matching words.
// A leading + puts foundations first. A trailing rule can pick up
// singletons that didn't have a partner in a more specific group.
const sets={
"Dog training":String.raw`
+Walking on a leash:leash|lead|pulling|pull|walks?|walking|heel
Coming when called:recall|com(?:e|ing) when|come back|when called
+Crate training:crate|kennel
+Toilet training:potty|toilet|housebreaking
Barking and reactivity:bark\w*|reactive|reactivity|lunging
Biting and chewing:biting|nipping|chewing|bite
+Basic commands:sit|stay|down command|leave it|drop it
Playing with your dog:toys?|fetch|tug
Jumping up:jumping|jumps|jump up
Time alone:alone|separation anxiety
+Training rewards:treats?|rewards?
Puppy training:puppy|puppies`,
"Home organizing":String.raw`
+Packing and moving:packing|pack|moving
Toy storage:toys?|playroom
Bathroom organization:bathrooms?|toiletries
Kitchen organization:kitchen|fridge|pantry|cupboards?
Clothes and closets:clothes|closets?|wardrobes?|laundry|folding
Home resets:reset(?:ting)?s?|new year|fresh start|get(?:ting)? (?:my |our |the )?home ready
Storage solutions:bins?|shelves|shelf|storage|baskets?|containers?|drawers?
Clearing clutter:declutter\w*|clutter\w*|purge|cleanout|clear out
Cleaning routines:clean\w*|tidy\w*|housework
Room by room:bathrooms?|bedrooms?|room|garage|apartment|studio|office|hallway|renter
Planning your week:planners?|planning|schedule\w*`,
"Drawing & characters":String.raw`
Drawing hands:hands?|fingers?
Faces and portraits:faces?|heads?|portraits?|eyes?|noses?|lips?|facial|loomis
People and characters:characters?|anime|manga|people|protagonists?|ocs?|figure\w*|poses?|anatomy|bodies|body|person|girls?|boys?
Colouring techniques:colou?ring|colou?red pencils?
Drawing materials:art supplies|sketching kit|art materials|sketch kit|drawing tools
Pen and ink:ink\w*|pens?|fountain|fineliners?|ballpoint
Urban sketching:urban|city\w*|streets?|buildings?|architecture|houses?|town\w*|perspective
Sketchbook practice:sketchbooks?|sketch books?|journals?|doodles?|daily sketch\w*|sketch along|sketch with me|draw with me
Pencil drawing:pencils?|graphite|charcoal|erasers?
Drawing and sketching:sketch\w*|line work|line art|contour|drawings?|how to draw`,
"Watercolor & painting":String.raw`
Painting with acrylics:acrylics?
Painting with gouache:gouache
+Watercolour washes:wash(?:es)?|brush strokes
Mixing colours:mixing|greens|muddy|colou?r mixing
Painting in watercolour:watercolou?rs?|aquarell|plein air`,
"Art subjects":String.raw`
Animal studies:fur|zebra|horse|wildlife|animals?|cats?|dogs?|birds?
Light and shade:glazing|shadows?|shading|lighting|values?
Landscapes and scenery:landscapes?|forests?|sunsets?|lakes?|seascapes?|trees?|mountains?|scenery|skies|sky|winter scene
Flowers and leaves:flowers?|wildflowers?|roses?|blooms?|lily|floral|botanical|leaves
Creating texture:textured|textures?`,
"Braids & hairstyles":String.raw`
Wearing wigs:wigs?|wig install
Braids and cornrows:braid\w*|cornrows?|knotless|plaits?
Wash day routines:wash(?:ing)? day|wash(?:ing)? hair|shampoo\w*|conditioner|detangl\w*
Curls and waves:(?:heatless)?curl\w*|coily|waves|wavy|ringlets?
Hair care routines:hair (?:care|routines?|growth|types?)|grow\w* hair|natural hair|scalp|flyaways|[234][abc]|length retention
Everyday hairstyles:hairstyles?|hair styles?|buns?|ponytails?|updos?|half up|styling|blowout\w*|twists?`,
"Sewing":String.raw`
+Using a sewing machine:sewing machines?|bobbin|threading|machine needles?
+Seams and stitches:seams?|stitch\w*|hems?|hemming
Bags and pouches:totes?|bags?|pouch(?:es)?|purses?|backpacks?|wallets?|clutches
Sewing clothes:skirts?|dress(?:es)?|pants|trousers?|shirts?|blouses?|tops?|jackets?|jeans|shorts|clothing|garments?
Patterns and fitting:sloper|patterns?|fitting|measurements?|alterations?
Quilting projects:quilt\w*|basting|sandwiching|patchwork|fat quarters?|blocks?
Finishing details:zippers?|buttons?|binding|lining|elastic
Sewing basics:basic sewing|sewing tips|fabric|how to sew|beginner sewing
Small sewing projects:sew\w*|scraps?|pillow\w*|cushions?`,
"Embroidery":String.raw`
+Thread and floss:floss|threads?
Embroidery stitches:stitch\w*|backstitch|french knots?|embroidery`,
"Baby & toddler sleep":String.raw`
Daytime naps:naps?
Bedtime routines:bedtime
Keeping a sleep log:sleep logs?`,
"Nail art":String.raw`
Gel nails:gel[ -]x|gel nails?
Holiday nail art:(?:christmas|holiday).*nails?|nails?.*christmas
Ombré nails:ombré|ombre
Dot designs:dots|dotting
Nail art basics:nail art|manicure\w*|nails?`,
"Paper crafts":String.raw`
Making journals:journals?|journal binding|bookbinding
Resin projects:resin
Clay projects:clay
Gift wrapping:gift box\w*|treat box\w*|inside out box|cookie box|gift bags?|wrapping
Gift card holders:gift cards?
Interactive cards:double slider|bay window|hidden pocket|gatefold|tri.fold|fold\w*|pop.up
Handmade cards:cards?|cardmaking|stamping
Making wreaths:wreaths?
Holiday projects:christmas|gingerbread|holiday|halloween|easter|advent
Thrift store projects:thrift\w*|trash to treasure
Home decorations:decorating|decor|dollar tree
Paper projects:paper|origami|scrapbook\w*|cardstock|tags?`,
"Cooking & meal prep":String.raw`
Stocking the pantry:pantry|stocking|restocking|staples
Preserving food:preserv\w*|canning|jars?|pickl\w*|dehydrat\w*
Freezer meals:freez\w*|frozen
+Meal planning and prep:meal (?:prep\w*|plan\w*)|batch cook\w*|prep\w* (?:meals?|food|lunch\w*)|weekly menu|plan\w* meals?|cook ahead|make ahead
Shopping for groceries:grocer\w*|food haul|costco|aldi|shopping
Cooking on a budget:budget\w*|cheap\w*|affordable|frugal|low cost|\$\d+
Breakfast ideas:breakfast\w*|oatmeal|pancakes?|eggs?
Lunch ideas:lunch\w*|sandwich\w*
Baking and desserts:bak\w+|bread|cakes?|cookies?|desserts?|pies?|muffins?|dough|brownies
Soups and stews:soups?|stews?|chili|broth
Pasta dishes:pasta|spaghetti|noodles?|lasagna
Chicken dishes:chicken|wings
Slow cooker meals:slow cooker|crock[ -]?pot
Quick meals:quick (?:and easy )?(?:meals?|dinners?|recipes?)|minute meals?|one pot|sheet pan
Dinner ideas:dinners?|suppers?|evening meals?
Cooking from scratch:from scratch|homemade|home made
Everyday meals:meals?|recipes?|cook\w*|what i eat|food|kitchen|eat\w*|dishes`,
"Budgeting":String.raw`
Paying off debt:debts?|payoff|paying off|credit cards?|loans?
Cash envelopes:cash (?:stuff\w*|binders?|envelopes?|system)|envelopes?|sinking funds?
+Setting a budget:budget\w*|paychecks?|monthly expenses
Financial goals:financial|money goals?|money in order|priorities|finances
Saving money:sav(?:e|ing)\w*|emergency fund|no spend|cut\w* costs?|spend less|money saving
Frugal living:frugal\w*|thrift\w*|cheap\w*|low buy|low consumption|minimalis\w*|living (?:on|below|with)|simpl\w* living|buy\w* less|stopped buying|stop buying|wast\w*|reuse|repurpos\w*|diy
Food costs:grocer\w*|food budget|meal\w*|pantry|cooking|recipes?
Household savings:homemak\w*|household|utilities|electricity|heating|energy costs?|home economics
Tracking spending:spend\w*|expenses?|bills?|money|purchases?|bought|buying`,
"Gardening":String.raw`
+Preparing the soil:soil|compost\w*|beds?|mulch\w*|fertili\w*|digging
Starting seeds:seeds?|seedlings?|sow\w*|germinat\w*
Seasonal planting:plant\w*|winter|spring|summer|fall|autumn|frost|december|january
Garden planning:planning|garden plan|next year|growing season|garden layout
Growing vegetables:vegetables?|veggies|tomatoes?|potatoes?|garlic|onions?|peppers?|carrots?|greens|crops?|herbs?
Garden care:prun\w*|water\w*|pests?|weeds?|cuttings?|protect\w*
Harvest time:harvest\w*|picking
Around the garden:gardens?|gardening|grow\w*|greenhouse|allotment|backyard|orchard|flowers?|trees?|raised bed`,
"Fitness":String.raw`
Mobility and stretching:mobil\w*|stretch\w*|flexibility|warm up|recovery
Walking and running:walk\w*|running|runs?|steps|jog\w*
Yoga and Pilates:yoga|pilates
Strength training:strength|dumbbells?|weights|kettlebells?|lifting|barbells?|resistance|muscle\w*|bodyweight
Core exercises:core|abs|ab|belly|planks?
Lower body workouts:legs?|glutes?|lower body|squats?|hips?
Upper body workouts:arms?|upper body|shoulders?|chest|biceps|push ups?
Cardio workouts:cardio|hiit|dance|aerobic\w*|fat burn\w*|burn\w* fat
Workout routines:work[ -]?outs?|exercises?|training|gym|fitness|routines?|full body|low impact|no equipment`,
"Woodworking":String.raw`
Holiday projects:christmas|holiday|ornaments?
Woodworking projects to sell:sell\w*|sold|profit\w*|make money|make you bank
+Tools and equipment:tools?|saws?|drills?|sharpen\w*|router|jigs?
Furniture projects:shel(?:f|ves)|tables?|chairs?|cabinets?|benches
Wood joints:join\w*|dovetails?|framing|mortise|tenon
Scrap wood projects:scraps?|offcuts?|pallets?
Woodworking projects:wood\w*|carpenter\w*|lumber|timber|plywood`,
"Music":String.raw`
Playing the piano:piano|keyboard
Playing the guitar:guitar
Reading music:sheet music|read\w* notes|notation
Singing practice:singing|vocals?`,
"General":String.raw`
+Recording equipment:microphones?|audio equipment
Interview techniques:interviews?
Editing recordings:editing|edits
+Getting started:beginners?|basics?|getting started|first steps|supplies
Fixing problems:mistakes?|fix\w*|troubleshoot\w*|repair\w*
Holiday projects:christmas|holiday|halloween|easter
Everyday projects:projects?|diy`
};
const rules=Object.fromEntries(Object.entries(sets).map(([key,lines])=>[key,
  lines.trim().split("\n").map(line=>{
    const cut=line.indexOf(":");
    const pattern=line.slice(cut+1);
    return {name:line.slice(line.startsWith("+")?1:0,cut),level:line.startsWith("+")?0:1,
      match:new RegExp("(?<![\\p{L}\\d])(?:"+pattern+")(?![\\p{L}\\d])","iu")};
  })
]));
const related={
  "Homesteading":["Cooking & meal prep","Gardening","Budgeting"],

  "Drawing & characters":["Art subjects","Watercolor & painting"],
  "Watercolor & painting":["Art subjects","Drawing & characters"]
};
function difficulty(s){
  if(/\b(advanced|mistakes?|avoid|fail|fix|distractions|trouble|harder|repair|finish(ing)? touches)\b/i.test(s))return 3;
  if(/\b(beginner\w*|basics?|first|supplies|prep|setup|set up|choose|start here|intro)\b/i.test(s))return 0;
  return /\b(easy|simple|quick|practice|step by step)\b/i.test(s)?1:2;
}
function gap(items){
  if(items.length>=6 && !items.some(p=>/\b(first|intro|basics?|easy|beginner\w*|simple|start|supplies|prep|setup)\b/i.test(p.title)) && items.every(p=>difficulty(p.title)>=2) &&
    items.filter(p=>difficulty(p.title)===3).length>=3)
    return "I can’t spot a first lesson. What could a beginner try?";
  return "";
}
function chapters(items,topic){
  const remaining=new Set(items),groups=[];
  let label=topic?.label;
  // For an unfamiliar topic, use a single subject with repeated evidence.
  // This keeps a Christmas wreath out of a chapter about nail art.
  if(!rules[label]&&!related[label]){
    let best=1;
    for(const [key,list] of Object.entries(rules)){
      if(key==="General")continue;
      const count=items.filter(p=>list.some(r=>r.match.test(p.title.slice(0,500)))).length;
      if(count>best){best=count;label=key;}
    }
  }
  const keys=rules[label]?[label,...(related[label]||[])]:
    related[label]||[];
  for(const key of [...keys,"General"]){
    for(const {name,level,match} of rules[key]){
      const posts=[...remaining].filter(p=>match.test(p.title.slice(0,500)));
      if(posts.length<2)continue;
      posts.sort((a,b)=>difficulty(a.title)-difficulty(b.title));
      const existing=groups.find(g=>g.name===name);
      if(existing)existing.posts.push(...posts);
      else groups.push({name,posts,rank:level+posts.reduce((s,p)=>s+difficulty(p.title),0)/posts.length});
      posts.forEach(p=>remaining.delete(p));
    }
  }
  groups.sort((a,b)=>a.rank-b.rank);
  groups.push({name:"Where does this go?",posts:[...remaining],unsorted:true});
  return groups;
}
// Nobody has to pick a topic first: if most posts find no chapter, look for the topic that fits them best.
function bestTopic(items,topic){
  const left=t=>chapters(items,t).at(-1).posts.length;
  const now=left(topic);
  if(items.length<3||now*2<=items.length)return topic;
  let best=topic,least=now;
  for(const t of topics){const n=left(t);if(n<least){best=t;least=n;}}
  return least*2<=now?best:topic;
}
if(typeof module!=="undefined")module.exports={topics,clean,parse,chapters,gap,bestTopic};
if(typeof document!=="undefined") init();
function init(){
  const $=id=>document.getElementById(id);
  const el=(tag,text)=>{const node=document.createElement(tag);node.textContent=text;return node;};
  let topic,items,book,picked=false;
  $("sampleLink").href=FREE_SAMPLE_URL;
  topics.forEach((t,i)=>$("topic").add(new Option(t.label,i)));
  function read(){
    const examples=[...$("choices").querySelectorAll(":checked")].map(c=>c.value);
    const data=parse([$("titles").value,...examples].join("\n"),topic);
    $("count").textContent=data.items.length+" / 15";
    $("notice").textContent=[
      data.extra && data.extra+" over the limit. Only the first 15 are included.",
      data.duplicates && "Repeated titles counted once.",
      data.tags && "Lines without titles skipped.",
      data.items.length && data.items.length<6 && "A short list may leave gaps."
    ].filter(Boolean).join(" ");
    $("all").textContent=examples.length===topic.examples.length?"Clear examples":"Select all examples";
    return data.items;
  }
  function preview(){
    read();
    items=parse(topic.examples.join("\n"),topic).items;
    $("actions").hidden=true;
    $("demo").hidden=false;
    $("demo").textContent=$("titles").value.trim()?"Add these examples to my list":"Try these example posts";
    book=chapters(items,topic);draw(true);
  }
  function choose(){
    topic=topics[$("topic").selectedIndex];
    $("choices").replaceChildren();
    $("titles").placeholder=topic.examples.slice(0,3).join("\n");
    topic.examples.forEach(title=>{
      const c=el("input","");c.type="checkbox";c.value=title;
      const label=el("label",title);label.prepend(c);$("choices").append(label);
    });
    preview();
  }

  function draw(sample=false){
    $("subject").textContent=topic.label;
    $("mode").textContent=sample?"Example":"My draft";
    $("pages").textContent=items.length+(items.length===1?" post":" posts");
    $("rows").replaceChildren();
    let number=0;
    for(const ch of book){
      if(!ch.posts.length)continue;
      const row=el("li","");
      const body=el("div","");
      body.append(el("bdi",ch.name));
      if(ch.unsorted)row.className="gap";
      ch.posts.forEach(post=>{
        const line=el("small",post.title);
        line.dir="auto";
        body.append(line);
      });
      row.append(el("span",ch.unsorted?"?":String(++number).padStart(2,"0")),body);
      $("rows").append(row);
    }
    $("explain").textContent=sample?"":gap(items);
  }
  function controls(){
    const suggestions=$("suggestions");
    suggestions.replaceChildren(new Option("Choose a name or type below",""));
    const keys=[topic.label,...(related[topic.label]||[]),"General"];
    const names=new Set(keys.flatMap(k=>(rules[k]||[]).map(r=>r.name)));
    for(const name of names){
      if(!book.some(ch=>ch.name.toLowerCase()===name.toLowerCase()))
        suggestions.add(new Option(name,name));
    }
    $("moves").replaceChildren();
    items.forEach(item=>{
      const label=el("label","");
      label.append(el("bdi",item.title));
      const select=el("select","");
      book.forEach((ch,n)=>select.add(new Option(ch.name,n)));
      select.selectedIndex=book.findIndex(ch=>ch.posts.includes(item));
      select.onchange=()=>{
        const old=book.find(ch=>ch.posts.includes(item));
        old.posts.splice(old.posts.indexOf(item),1);
        book[select.selectedIndex].posts.push(item);
        draw();
        $("saved").textContent="Contents updated.";
      };
      label.append(select);$("moves").append(label);
    });
  }
  $("suggestions").onchange=()=>{$("chapter").value=$("suggestions").value;};
  $("chapter").oninput=()=>{$("suggestions").selectedIndex=0;};
  $("add").onclick=()=>{
    const field=$("chapter");
    const name=field.value.trim().replace(/\s+/g," ");
    if(!/^(\S+ ){1,4}\S+$/.test(name)||book.some(c=>c.name.toLowerCase()===name.toLowerCase())){
      $("saved").textContent="Choose a new name with 2 to 5 words.";
      field.focus();return;
    }
    book.splice(book.length-1,0,{name,posts:[]});
    field.value="";
    controls();
    $("saved").textContent="Choose “"+name+"” for a post below.";
  };
  function build(){
    items=read();
    if(!items.length){$("notice").textContent="Type a title or choose an example first.";$("titles").focus();return;}
    const fit=picked?topic:bestTopic(items,topic);
    if(fit!==topic){
      const ticked=[...$("choices").querySelectorAll(":checked")].map(c=>c.value);
      if(!ticked.length){
        $("topic").selectedIndex=topics.indexOf(fit);choose();items=read();
        $("notice").textContent="These look like "+fit.label+" posts, so we chose that topic. You can change it above.";
      }
    }
    $("actions").hidden=false;$("demo").hidden=true;
    book=chapters(items,topic);
    $("saved").textContent="";
    $("chapter").value="";
    controls();
    draw();
    $("heading").focus({preventScroll:true});$("output").scrollIntoView({block:"start"});
  }
  function tick(value){$("choices").querySelectorAll("input").forEach(c=>c.checked=value);}
  $("topic").onchange=()=>{picked=true;choose();};
  $("titles").oninput=$("choices").onchange=preview;
  $("all").onclick=()=>{tick(!!$("choices").querySelector(":not(:checked)[type=checkbox]"));preview();};
  $("demo").onclick=()=>{tick(true);build();};
  $("build").onclick=build;
  $("print").onclick=()=>window.print();
  choose();
}
