/* ============ CATEGORY DEFINITIONS ============ */
const CATEGORIES = [
  { id:"chat",      icon:"💬", name:"Chat AI" },
  { id:"coding",    icon:"💻", name:"Coding AI" },
  { id:"image",     icon:"🎨", name:"Image AI" },
  { id:"video",     icon:"🎥", name:"Video AI" },
  { id:"voice",     icon:"🎙", name:"Voice AI" },
  { id:"writing",   icon:"📝", name:"Writing AI" },
  { id:"data",      icon:"📊", name:"Data Analysis AI" },
  { id:"vision",    icon:"👁", name:"Computer Vision" },
  { id:"agents",    icon:"🤖", name:"AI Agents" },
  { id:"search",    icon:"🔍", name:"Search AI" },
  { id:"design",    icon:"🎨", name:"Design AI" },
  { id:"marketing", icon:"📈", name:"Marketing AI" },
  { id:"music",     icon:"🎵", name:"Music AI" },
  { id:"rag",       icon:"🗄", name:"RAG & Databases" },
  { id:"productivity", icon:"⚙", name:"Productivity AI" },
];

/* ============ TOOL DATA ============ */
// pricing: free | freemium | paid   |  flags: popular, new
const TOOLS = [
  // Chat AI
  t("ChatGPT","openai.com","chat","OpenAI's flagship chatbot for reasoning, writing, coding and research.","freemium",{popular:1},"https://chat.openai.com"),
  t("Claude","claude.ai","chat","Anthropic's assistant, built for thoughtful reasoning and long-context work.","freemium",{popular:1},"https://claude.ai"),
  t("Gemini","gemini.google.com","chat","Google's multimodal assistant, deeply wired into Search and Workspace.","freemium",{popular:1},"https://gemini.google.com"),
  t("Perplexity","perplexity.ai","chat","Answer engine that chats and cites its sources as it goes.","freemium",{popular:1},"https://perplexity.ai"),
  t("Grok","x.ai","chat","xAI's chatbot with a sharper, more irreverent personality, built into X.","freemium",{},"https://x.ai"),
  t("DeepSeek","deepseek.com","chat","Open-weight reasoning model known for strong performance at low cost.","free",{popular:1},"https://deepseek.com"),
  t("Monica","monica.im","chat","All-in-one AI assistant that lives as a browser sidebar across every site.","freemium",{},"https://monica.im"),

  // Coding AI
  t("GitHub Copilot","github.com","coding","Autocomplete-style pair programmer built right into your editor.","paid",{popular:1},"https://github.com/features/copilot"),
  t("Cursor","cursor.com","coding","An AI-native code editor built around chat, edits and agents.","freemium",{popular:1},"https://cursor.com"),
  t("Replit AI","replit.com","coding","Build, run and deploy full apps from a browser-based AI workspace.","freemium",{},"https://replit.com"),
  t("Claude Code","claude.com","coding","Anthropic's agentic coding tool for the terminal and IDE.","paid",{new:1},"https://claude.com/product/claude-code"),
  t("Windsurf","windsurf.com","coding","An agentic IDE that plans, edits and tests code across a codebase.","freemium",{new:1},"https://windsurf.com"),
  t("Tabnine","tabnine.com","coding","Privacy-first AI code completion that can run fully on your own infra.","freemium",{},"https://tabnine.com"),
  t("Safurai","safurai.com","coding","AI coding assistant focused on refactoring and explaining code.","freemium",{},"https://safurai.com"),
  t("GitFluence","gitfluence.com","coding","Turns plain English into the right git command, instantly.","free",{},"https://gitfluence.com"),

  // Image AI
  t("Midjourney","midjourney.com","image","Generates painterly, highly stylized images from text prompts.","paid",{popular:1},"https://midjourney.com"),
  t("DALL-E 3","openai.com","image","OpenAI's image generator, tightly integrated with ChatGPT prompts.","freemium",{popular:1},"https://openai.com/dall-e-3"),
  t("Stable Diffusion","stability.ai","image","Open-weight image model that powers countless custom tools.","free",{popular:1},"https://stability.ai"),
  t("Adobe Firefly","adobe.com","image","Commercially-safe generative image and design tools inside Adobe apps.","freemium",{},"https://firefly.adobe.com"),
  t("Ideogram","ideogram.ai","image","Image generator known for rendering readable text inside images.","freemium",{new:1},"https://ideogram.ai"),
  t("Leonardo AI","leonardo.ai","image","Fine-tunable image generator popular for game and concept art.","freemium",{popular:1},"https://leonardo.ai"),
  t("Leap AI","tryleap.ai","image","API-first image generation platform for building custom apps.","paid",{},"https://tryleap.ai"),
  t("SeaArt","seaart.ai","image","Community-driven image generator with a huge library of styles.","freemium",{},"https://seaart.ai"),
  t("Lucidpic","lucidpic.com","image","Generates realistic AI stock photos of people who don't exist.","paid",{},"https://lucidpic.com"),
  t("Playground AI","playground.com","image","Free-to-start image generator with an in-browser editing canvas.","freemium",{},"https://playground.com"),

  // Video AI
  t("Runway","runwayml.com","video","Text-to-video and video editing suite used widely in film and ads.","freemium",{popular:1},"https://runwayml.com"),
  t("Pika","pika.art","video","Fast, playful text-to-video generation for short clips.","freemium",{},"https://pika.art"),
  t("Sora","openai.com","video","OpenAI's text-to-video model for high-fidelity generated footage.","paid",{new:1},"https://openai.com/sora"),
  t("Synthesia","synthesia.io","video","Turns scripts into videos with AI presenters, in 140+ languages.","paid",{},"https://synthesia.io"),
  t("HeyGen","heygen.com","video","AI avatar videos for marketing, training and localisation.","freemium",{popular:1},"https://heygen.com"),
  t("OpusClip","opus.pro","video","Turns long videos into viral-ready short clips automatically.","freemium",{popular:1},"https://opus.pro"),
  t("Fliki","fliki.ai","video","Converts blog posts and scripts into narrated videos with AI voices.","freemium",{},"https://fliki.ai"),
  t("Shuffll","shuffll.com","video","AI video studio that scripts, shoots and edits from a single prompt.","paid",{},"https://shuffll.com"),
  t("InVideo","invideo.io","video","Text-to-video editor with templates built for marketing teams.","freemium",{},"https://invideo.io"),
  t("Synthesys","synthesys.io","video","AI voiceover and avatar video studio for creators and businesses.","paid",{},"https://synthesys.io"),
  t("Descript","descript.com","video","Edits video and podcasts by editing a text transcript.","freemium",{popular:1},"https://descript.com"),
  t("LobbyClip","lobbyclip.com","video","Turn two photos of friends, couples or pets into 1-15 second AI duo videos; paid per clip or prepaid packs.","paid",{},"https://www.lobbyclip.com/"),

  // Voice AI
  t("ElevenLabs","elevenlabs.io","voice","Realistic voice cloning, dubbing and text-to-speech.","freemium",{popular:1},"https://elevenlabs.io"),
  t("Murf AI","murf.ai","voice","Studio-quality voiceovers for videos, presentations and ads.","freemium",{},"https://murf.ai"),
  t("Play.ht","play.ht","voice","Text-to-speech API and app with ultra-realistic voices.","freemium",{},"https://play.ht"),
  t("Whisper","openai.com","voice","OpenAI's open speech-to-text model, widely used for transcription.","free",{},"https://openai.com/research/whisper"),
  t("Resemble AI","resemble.ai","voice","Custom voice cloning and real-time voice generation API.","paid",{},"https://resemble.ai"),
  t("Lovo AI","lovo.ai","voice","Text-to-speech platform with a huge library of natural voices.","freemium",{},"https://lovo.ai"),
  t("Auphonic","auphonic.com","voice","Automatic audio post-production — levelling, noise removal and mastering.","freemium",{},"https://auphonic.com"),

  // Writing AI
  t("Jasper","jasper.ai","writing","Brand-tuned AI copywriting for marketing teams.","paid",{},"https://jasper.ai"),
  t("Copy.ai","copy.ai","writing","Generates marketing copy, emails and content at scale.","freemium",{},"https://copy.ai"),
  t("Grammarly","grammarly.com","writing","Grammar, tone and clarity assistant that lives inside every app.","freemium",{popular:1},"https://grammarly.com"),
  t("Sudowrite","sudowrite.com","writing","AI writing partner built specifically for fiction writers.","paid",{},"https://sudowrite.com"),
  t("Writesonic","writesonic.com","writing","AI writer for blogs, ads and SEO-optimised content.","freemium",{},"https://writesonic.com"),
  t("QuillBot","quillbot.com","writing","Paraphrasing, grammar and summarising tool used widely by students.","freemium",{popular:1},"https://quillbot.com"),
  t("Rytr","rytr.me","writing","Budget-friendly AI writer for short-form copy and content.","freemium",{},"https://rytr.me"),
  t("HyperWrite","hyperwriteai.com","writing","AI writing assistant with an autocomplete that finishes your thoughts.","freemium",{},"https://hyperwriteai.com"),
  t("ProWritingAid","prowritingaid.com","writing","Deep grammar, style and readability checker for long-form writing.","freemium",{},"https://prowritingaid.com"),
  t("Jenni AI","jenni.ai","writing","AI writing assistant built for essays, papers and academic work.","freemium",{},"https://jenni.ai"),

  // Data Analysis AI
  t("Julius AI","julius.ai","data","Chat with your spreadsheets and get instant charts and analysis.","freemium",{popular:1},"https://julius.ai"),
  t("ChatGPT Data Analyst","openai.com","data","Code Interpreter mode that analyses files and plots results.","paid",{},"https://openai.com/chatgpt"),
  t("Akkio","akkio.com","data","No-code predictive analytics and forecasting for business teams.","paid",{},"https://akkio.com"),
  t("MonkeyLearn","monkeylearn.com","data","Text analysis platform for sentiment, tagging and classification.","freemium",{},"https://monkeylearn.com"),
  t("Obviously AI","obviously.ai","data","Build machine-learning predictions from spreadsheets, no code needed.","paid",{},"https://obviously.ai"),
  t("Arize AI","arize.com","data","Monitors AI models and LLM apps in production for drift and errors.","paid",{},"https://arize.com"),
  t("TruLens","trulens.org","data","Open-source library for evaluating and tracking LLM app quality.","free",{},"https://trulens.org"),
  t("Helicone","helicone.ai","data","Observability layer that logs cost, latency and usage for LLM calls.","freemium",{new:1},"https://helicone.ai"),
  t("Weights & Biases","wandb.ai","data","Experiment tracking and evaluation platform for ML and LLM teams.","freemium",{popular:1},"https://wandb.ai"),

  // Computer Vision
  t("Google Cloud Vision","cloud.google.com","vision","API for image labelling, OCR and object detection at scale.","paid",{},"https://cloud.google.com/vision"),
  t("Amazon Rekognition","aws.amazon.com","vision","AWS's image and video analysis API for faces, objects and text.","paid",{},"https://aws.amazon.com/rekognition"),
  t("Clarifai","clarifai.com","vision","Computer vision platform for classification and visual search.","freemium",{},"https://clarifai.com"),
  t("Roboflow","roboflow.com","vision","End-to-end platform for training and deploying vision models.","freemium",{popular:1},"https://roboflow.com"),
  t("Landing AI","landing.ai","vision","Visual inspection AI for manufacturing and quality control.","paid",{},"https://landing.ai"),

  // AI Agents
  t("AutoGPT","autogpt.net","agents","Early open-source project for autonomous, goal-driven AI agents.","free",{},"https://autogpt.net"),
  t("Devin","cognition.ai","agents","An AI software engineer that plans and ships code changes autonomously.","paid",{new:1},"https://cognition.ai"),
  t("Manus","manus.im","agents","General-purpose AI agent that browses, codes and completes tasks end to end.","freemium",{new:1},"https://manus.im"),
  t("CrewAI","crewai.com","agents","Framework for orchestrating teams of role-based AI agents.","freemium",{},"https://crewai.com"),
  t("Lindy","lindy.ai","agents","No-code AI agents that automate email, calendar and workflows.","freemium",{},"https://lindy.ai"),
  t("LangGraph","langchain.com","agents","LangChain's framework for building stateful, controllable agent workflows.","free",{new:1},"https://langchain.com/langgraph"),
  t("Bardeen","bardeen.ai","agents","Browser-based automation agent that connects your everyday apps.","freemium",{},"https://bardeen.ai"),
  t("Respell","respell.ai","agents","No-code builder for AI agents that run multi-step business workflows.","freemium",{new:1},"https://respell.ai"),

  // Search AI
  t("You.com","you.com","search","Search engine with an AI chat layer and app integrations.","freemium",{},"https://you.com"),
  t("Phind","phind.com","search","Search engine built specifically for developer questions.","freemium",{},"https://phind.com"),
  t("Microsoft Copilot","copilot.microsoft.com","search","AI-powered answers built into Bing and Windows.","free",{popular:1},"https://copilot.microsoft.com"),
  t("Kagi","kagi.com","search","Privacy-first, ad-free search engine with an AI assistant add-on.","paid",{},"https://kagi.com"),
  t("Exa","exa.ai","search","Search API built for AI agents to find high-quality web content.","freemium",{new:1},"https://exa.ai"),

  // Design AI
  t("Canva Magic Studio","canva.com","design","Suite of AI design tools built into Canva — backgrounds, writing, resizing.","freemium",{popular:1},"https://canva.com/magic-studio"),
  t("Uizard","uizard.io","design","Turns sketches and text prompts into app and web mockups.","freemium",{},"https://uizard.io"),
  t("Galileo AI","usegalileo.ai","design","Generates editable UI designs straight from a text description.","paid",{new:1},"https://usegalileo.ai"),
  t("Framer AI","framer.com","design","Generates full, responsive websites from a text prompt.","freemium",{},"https://framer.com"),
  t("Looka","looka.com","design","AI logo and brand kit generator for new businesses.","paid",{},"https://looka.com"),
  t("Gamma","gamma.app","design","Generates polished presentations, docs and webpages from a prompt.","freemium",{popular:1},"https://gamma.app"),
  t("Brandmark","brandmark.io","design","AI logo and full brand identity generator.","paid",{},"https://brandmark.io"),
  t("Kittl","kittl.com","design","Design tool for merch, logos and posters with built-in AI graphics.","freemium",{},"https://kittl.com"),
  t("Designs.ai","designs.ai","design","All-in-one suite for logos, videos, mockups and voiceovers.","freemium",{},"https://designs.ai"),
  t("Logoai","logoai.com","design","Generates logo concepts and brand guidelines in minutes.","paid",{},"https://logoai.com"),
  t("Microsoft Designer","designer.microsoft.com","design","Free AI design tool for social posts and graphics, built by Microsoft.","free",{},"https://designer.microsoft.com"),
  t("Wix AI","wix.com","design","Builds a complete, editable website from a short description.","freemium",{},"https://wix.com"),
  t("10Web","10web.io","design","Rebuilds and hosts WordPress sites automatically using AI.","freemium",{},"https://10web.io"),
  t("Durable","durable.co","design","Generates a small-business website and copy in under a minute.","freemium",{},"https://durable.co"),

  // Marketing AI
  t("HubSpot AI","hubspot.com","marketing","AI features across HubSpot's CRM, content and campaign tools.","freemium",{},"https://hubspot.com"),
  t("AdCreative.ai","adcreative.ai","marketing","Generates ad creatives and copy optimised for conversions.","paid",{},"https://adcreative.ai"),
  t("Surfer SEO","surferseo.com","marketing","Data-driven content optimisation for search rankings.","paid",{popular:1},"https://surferseo.com"),
  t("Persado","persado.com","marketing","AI language platform that tests messaging for enterprise marketing.","paid",{},"https://persado.com"),
  t("Omneky","omneky.com","marketing","Generates and tests ad creative variations automatically.","paid",{},"https://omneky.com"),
  t("Madgicx","madgicx.com","marketing","AI ad management platform for Meta and Google campaigns.","paid",{},"https://madgicx.com"),
  t("AdCopy.ai","adcopy.ai","marketing","Generates high-converting ad copy for Facebook and Google ads.","freemium",{},"https://adcopy.ai"),
  t("Pencil","pencil.ai","marketing","Generates and predicts the performance of ad creative before you spend.","paid",{},"https://pencil.ai"),
  t("WordStream","wordstream.com","marketing","AI-assisted PPC management and keyword tools for advertisers.","paid",{},"https://wordstream.com"),
  t("PixelMe","pixelme.me","marketing","Branded, retargetable short links for social and influencer campaigns.","freemium",{},"https://pixelme.me"),
  t("Semrush","semrush.com","marketing","SEO and competitor research suite with AI-powered content tools.","freemium",{popular:1},"https://semrush.com"),
  t("Clearscope","clearscope.io","marketing","AI content optimisation graded against top-ranking pages.","paid",{},"https://clearscope.io"),
  t("Alli AI","alliai.com","marketing","Deploys SEO changes to a live site automatically, no dev needed.","paid",{},"https://alliai.com"),
  t("Seona AI","seona.ai","marketing","Automated, beginner-friendly SEO audits and fixes for small sites.","freemium",{new:1},"https://seona.ai"),
  t("LongShot","longshot.ai","marketing","Fact-checked, SEO-optimised long-form content generator.","freemium",{},"https://longshot.ai"),
  t("Blogseo","blogseo.ai","marketing","One-click SEO blog writer built for Shopify and content teams.","freemium",{},"https://blogseo.ai"),
  t("vidIQ","vidiq.com","marketing","YouTube growth toolkit with AI titles, tags and thumbnail ideas.","freemium",{popular:1},"https://vidiq.com"),

  // Music AI
  t("Suno","suno.com","music","Generates full songs — vocals, lyrics and instrumentation — from a prompt.","freemium",{popular:1},"https://suno.com"),
  t("Udio","udio.com","music","AI music generator for creating original songs in any style.","freemium",{popular:1},"https://udio.com"),
  t("AIVA","aiva.ai","music","Composes original orchestral and cinematic scores.","freemium",{},"https://aiva.ai"),
  t("Soundraw","soundraw.io","music","Royalty-free AI music generator for creators and editors.","paid",{},"https://soundraw.io"),
  t("Boomy","boomy.com","music","Create and publish original songs in seconds, even with no experience.","freemium",{},"https://boomy.com"),

  // RAG & Databases
  t("LangChain","langchain.com","rag","Framework for chaining LLM calls, tools and retrieval into apps.","free",{popular:1},"https://langchain.com"),
  t("LlamaIndex","llamaindex.ai","rag","Data framework for connecting LLMs to your own documents.","free",{popular:1},"https://llamaindex.ai"),
  t("Pinecone","pinecone.io","rag","Managed vector database built for large-scale semantic search.","freemium",{},"https://pinecone.io"),
  t("Weaviate","weaviate.io","rag","Open-source vector database with hybrid search built in.","free",{},"https://weaviate.io"),
  t("Chroma","trychroma.com","rag","Lightweight open-source embedding database for RAG apps.","free",{},"https://trychroma.com"),
  t("Haystack","haystack.deepset.ai","rag","Open-source framework for building production-grade RAG pipelines.","free",{},"https://haystack.deepset.ai"),
  t("Elastic","elastic.co","rag","Search and vector database platform used to power enterprise RAG.","freemium",{},"https://elastic.co"),
  t("Searchable AI","searchable.ai","rag","Turns a website or knowledge base into an instant AI chatbot.","freemium",{},"https://searchable.ai"),

  // Productivity AI
  t("Notion AI","notion.so","productivity","Writing, summarising and Q&A built directly into Notion docs.","freemium",{popular:1},"https://notion.so/product/ai"),
  t("Motion","usemotion.com","productivity","AI calendar that automatically plans your day around deadlines.","paid",{},"https://usemotion.com"),
  t("Reclaim AI","reclaim.ai","productivity","Defends focus time by auto-scheduling tasks around meetings.","freemium",{},"https://reclaim.ai"),
  t("Superhuman","superhuman.com","productivity","AI-accelerated email client built for speed and triage.","paid",{},"https://superhuman.com"),
  t("Otter.ai","otter.ai","productivity","Transcribes meetings live and summarises action items after.","freemium",{popular:1},"https://otter.ai"),
  t("n8n","n8n.io","productivity","Open-source workflow automation tool with an AI-node ecosystem.","freemium",{popular:1},"https://n8n.io"),
  t("Make","make.com","productivity","Visual, no-code automation platform connecting thousands of apps.","freemium",{},"https://make.com"),
  t("ClickUp AI","clickup.com","productivity","Built-in AI writing, summarising and task automation inside ClickUp.","freemium",{},"https://clickup.com"),
  t("Airtable AI","airtable.com","productivity","AI features layered directly into Airtable's spreadsheet-database.","freemium",{},"https://airtable.com"),
  t("Taskade","taskade.com","productivity","AI-powered workspace for tasks, notes and team agents together.","freemium",{},"https://taskade.com"),
  t("tl;dv","tldv.io","productivity","Records, transcribes and summarises video meetings automatically.","freemium",{new:1},"https://tldv.io"),
];

function t(name,domain,cat,desc,pricing,flags,link){
  return { name, domain, cat, desc, pricing, flags: flags||{}, link };
}

/* ============ STATE ============ */
const state = { cat:"all", pricing:"all", sort:null, query:"" };

/* ============ RENDER: CATEGORY GRID ============ */
const categoryGrid = document.getElementById("categoryGrid");
const categoryFilter = document.getElementById("categoryFilter");

function countFor(catId){ return TOOLS.filter(x=>x.cat===catId).length; }

CATEGORIES.forEach(c=>{
  const card = document.createElement("button");
  card.className = "category-card";
  card.dataset.cat = c.id;
  card.innerHTML = `<span class="cat-icon">${c.icon}</span>
    <div class="cat-name">${c.name}</div>
    <div class="cat-count">${countFor(c.id)} tools</div>`;
  card.addEventListener("click", ()=>{ setCategory(c.id); document.getElementById("tools").scrollIntoView({behavior:"smooth"}); });
  categoryGrid.appendChild(card);

  const chip = document.createElement("button");
  chip.className = "chip";
  chip.dataset.cat = c.id;
  chip.textContent = `${c.icon} ${c.name}`;
  chip.addEventListener("click", ()=> setCategory(c.id));
  categoryFilter.appendChild(chip);
});
categoryFilter.querySelector('[data-cat="all"]').addEventListener("click", ()=> setCategory("all"));

/* ============ TRENDING CHIPS ============ */
const trendingWrap = document.getElementById("trendingChips");
["ChatGPT","Claude","Midjourney","Suno","Cursor","ElevenLabs"].forEach(n=>{
  const chip = document.createElement("button");
  chip.className = "trend-chip";
  chip.textContent = n;
  chip.addEventListener("click", ()=>{ document.getElementById("searchInput").value = n; state.query = n.toLowerCase(); render(); document.getElementById("tools").scrollIntoView({behavior:"smooth"}); });
  trendingWrap.appendChild(chip);
});

/* ============ FILTER LOGIC ============ */
function setCategory(id){
  state.cat = id;
  document.querySelectorAll(".category-card").forEach(el=> el.classList.toggle("cat-selected", el.dataset.cat===id));
  document.querySelectorAll('#categoryFilter .chip').forEach(el=>{
    const match = el.dataset.cat === id;
    el.classList.toggle("chip-active", match);
  });
  render();
}

document.querySelectorAll('[data-pricing]').forEach(el=>{
  el.addEventListener("click", ()=>{
    state.pricing = el.dataset.pricing;
    document.querySelectorAll('[data-pricing]').forEach(x=> x.classList.toggle("chip-active", x===el));
    render();
  });
});
document.querySelectorAll('[data-sort]').forEach(el=>{
  el.addEventListener("click", ()=>{
    const isActive = el.classList.contains("chip-active");
    document.querySelectorAll('[data-sort]').forEach(x=> x.classList.remove("chip-active"));
    state.sort = isActive ? null : el.dataset.sort;
    if(!isActive) el.classList.add("chip-active");
    render();
  });
});

const searchInput = document.getElementById("searchInput");
searchInput.addEventListener("input", ()=>{ state.query = searchInput.value.trim().toLowerCase(); render(); });
document.addEventListener("keydown", (e)=>{
  if(e.key === "/" && document.activeElement !== searchInput){ e.preventDefault(); searchInput.focus(); }
});

document.querySelectorAll('.footer-col [data-cat]').forEach(el=>{
  el.addEventListener("click",(e)=>{ e.preventDefault(); setCategory(el.dataset.cat); window.scrollTo({top:document.getElementById("tools").offsetTop-70,behavior:"smooth"}); });
});
document.getElementById("resetFilters").addEventListener("click", ()=>{
  state.cat="all"; state.pricing="all"; state.sort=null; state.query="";
  searchInput.value="";
  setCategory("all");
  document.querySelectorAll('[data-pricing]')[0].classList.add("chip-active");
  document.querySelectorAll('[data-pricing]').forEach((x,i)=> x.classList.toggle("chip-active", i===0));
  document.querySelectorAll('[data-sort]').forEach(x=> x.classList.remove("chip-active"));
  render();
});

/* ============ RENDER: TOOL GRID ============ */
const toolGrid = document.getElementById("toolGrid");
const resultsCount = document.getElementById("resultsCount");
const activeCategoryLabel = document.getElementById("activeCategoryLabel");
const emptyState = document.getElementById("emptyState");

function priceLabel(p){
  return p==="free" ? {cls:"price-free", text:"🟢 Free"} :
         p==="paid" ? {cls:"price-paid", text:"🔴 Paid"} :
         {cls:"price-freemium", text:"🟡 Freemium"};
}

function render(){
  let list = TOOLS.filter(x=>{
    if(state.cat!=="all" && x.cat!==state.cat) return false;
    if(state.pricing!=="all" && x.pricing!==state.pricing) return false;
    if(state.query){
      const hay = (x.name+" "+x.desc+" "+x.cat).toLowerCase();
      if(!hay.includes(state.query)) return false;
    }
    return true;
  });
  if(state.sort==="popular") list = list.filter(x=>x.flags.popular).concat(list.filter(x=>!x.flags.popular));
  if(state.sort==="new") list = list.filter(x=>x.flags.new).concat(list.filter(x=>!x.flags.new));

  toolGrid.innerHTML = "";
  emptyState.hidden = list.length>0;

  list.forEach((x,i)=>{
    const card = document.createElement("a");
    card.href = x.link; card.target="_blank"; card.rel="noopener noreferrer";
    card.className = "tool-card";
    card.style.animationDelay = (i*0.02)+"s";
    const pl = priceLabel(x.pricing);
    const catInfo = CATEGORIES.find(c=>c.id===x.cat);
    card.innerHTML = `
      ${x.flags.new ? '<span class="tool-flag">✨ new</span>' : x.flags.popular ? '<span class="tool-flag">🔥 popular</span>' : ''}
      <div class="tool-top">
        <div class="tool-logo"><img src="https://www.google.com/s2/favicons?domain=${x.domain}&sz=128" alt="" loading="lazy" onerror="this.style.display='none'"></div>
        <div class="tool-name-wrap">
          <div class="tool-name">${x.name}</div>
          <span class="tool-badge">${catInfo.icon} ${catInfo.name}</span>
        </div>
      </div>
      <p class="tool-desc">${x.desc}</p>
      <div class="tool-bottom">
        <span class="price-tag ${pl.cls}">${pl.text}</span>
        <span class="explore-btn">Explore →</span>
      </div>`;
    toolGrid.appendChild(card);
  });

  resultsCount.textContent = `${list.length} tool${list.length!==1?"s":""}`;
  activeCategoryLabel.textContent = state.cat==="all" ? "" : "· " + CATEGORIES.find(c=>c.id===state.cat).name;
}
render();

/* ============ THEME TOGGLE ============ */
const themeToggle = document.getElementById("themeToggle");
const toggleIcon = document.getElementById("toggleIcon");
function applyTheme(mode){
  document.documentElement.setAttribute("data-theme", mode);
  toggleIcon.textContent = mode==="light" ? "☀" : "☾";
}
let currentTheme = "dark";
applyTheme(currentTheme);
themeToggle.addEventListener("click", ()=>{
  currentTheme = currentTheme==="dark" ? "light" : "dark";
  applyTheme(currentTheme);
});

/* ============ HERO CONSTELLATION CANVAS ============ */
const canvas = document.getElementById("atlasCanvas");
const ctx = canvas.getContext("2d");
let W,H,nodes=[];
function resizeCanvas(){
  W = canvas.width = canvas.offsetWidth;
  H = canvas.height = canvas.offsetHeight;
}
function initNodes(){
  const count = Math.min(70, Math.floor((W*H)/16000));
  nodes = Array.from({length:count}, ()=>({
    x:Math.random()*W, y:Math.random()*H,
    vx:(Math.random()-0.5)*0.25, vy:(Math.random()-0.5)*0.25,
    r:Math.random()*1.6+0.6
  }));
}
function drawFrame(){
  ctx.clearRect(0,0,W,H);
  const isLight = document.documentElement.getAttribute("data-theme")==="light";
  const dotColor = isLight ? "124,92,255" : "124,92,255";
  const lineColor = isLight ? "16,19,28" : "232,234,242";

  nodes.forEach(n=>{
    n.x += n.vx; n.y += n.vy;
    if(n.x<0||n.x>W) n.vx*=-1;
    if(n.y<0||n.y>H) n.vy*=-1;
  });
  for(let i=0;i<nodes.length;i++){
    for(let j=i+1;j<nodes.length;j++){
      const dx=nodes[i].x-nodes[j].x, dy=nodes[i].y-nodes[j].y;
      const dist = Math.sqrt(dx*dx+dy*dy);
      if(dist<130){
        ctx.strokeStyle = `rgba(${lineColor},${0.09*(1-dist/130)})`;
        ctx.lineWidth=1;
        ctx.beginPath(); ctx.moveTo(nodes[i].x,nodes[i].y); ctx.lineTo(nodes[j].x,nodes[j].y); ctx.stroke();
      }
    }
  }
  nodes.forEach(n=>{
    ctx.fillStyle = `rgba(${dotColor},0.85)`;
    ctx.beginPath(); ctx.arc(n.x,n.y,n.r,0,Math.PI*2); ctx.fill();
  });
  requestAnimationFrame(drawFrame);
}
function setupCanvas(){ resizeCanvas(); initNodes(); }
window.addEventListener("resize", setupCanvas);
setupCanvas();
if(!window.matchMedia("(prefers-reduced-motion: reduce)").matches){
  requestAnimationFrame(drawFrame);
}

/* ============ SCROLL REVEAL ============ */
const revealObserver = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{
    if(e.isIntersecting){ e.target.classList.add("in-view"); revealObserver.unobserve(e.target); }
  });
}, { threshold:0.15 });
document.querySelectorAll(".reveal").forEach(el=> revealObserver.observe(el));