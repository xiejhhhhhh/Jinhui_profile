const translations = {
  zh: {
    "brand.name": "谢锦晖 · Jinray",
    "brand.role": "Earth Needs Fearless Player",
    "nav.profile": "总览",
    "nav.science": "AI4S",
    "nav.abilities": "能力画像",
    "nav.stack": "技术栈",
    "nav.future": "未来方向",
    "nav.earth": "地球 online",
    "nav.cyber": "赛博永生",
    "nav.hobbies": "兴趣系统",
    "nav.story": "经历与荣誉",
    "nav.contact": "联系",
    "hero.eyebrow": "ENFP! Earth Needs Fearless Player!!!",
    "hero.name": "谢锦晖",
    "hero.alias": "Jinray Xie",
    "hero.lede": "我的个人主页围绕三个长期目标展开：AI for Science、地球 online、AIGC + 赛博永生。",
    "hero.science": "AI for Science",
    "hero.earth": "地球地图",
    "hero.cyber": "赛博永生",
    "hero.map": "进入地球地图",
    "hero.stack": "查看技术栈",
    "hero.cv": "查看 CV",
    "profile.kicker": "Profile",
    "profile.title": "三个目标，就是我的个人操作系统",
    "profile.text": "我拥有中国科学院大学与丹麦奥胡斯大学双硕士背景。科研训练给了我拆问题、找数据、建模型、写清楚的能力；AI 工程让我更想把这些能力封装成可复用工具，让好想法不再卡在写作、检索和流程门槛上。",
    "metrics.alias": "英文名与个人代号",
    "metrics.agent": "agent / workflow builder",
    "metrics.map": "已解锁城市与自然目的地",
    "goal.science.short": "AI for Science",
    "goal.science.brief": "让任何好想法都有机会落地为高质量科研成果。",
    "goal.earth.short": "地球 online",
    "goal.earth.brief": "环游世界，体验全世界所有的自然风光。",
    "goal.cyber.short": "赛博永生",
    "goal.cyber.brief": "研究如何让精神世界复刻物质世界。",
    "science.kicker": "Goal 01",
    "science.title": "AI for Science (AI4S)",
    "science.text": "我希望让任何好的想法落地于科研，而不是局限于文章写作能力。未来的期刊发表门槛将被打破，真正重要的是问题意识、数据质量、方法设计和验证能力。",
    "abilities.kicker": "Abilities",
    "abilities.title": "能力画像：从科研问题到可运行产品",
    "ability.agent.title": "AI Agent 编排",
    "ability.agent.text": "把输入、记忆、工具、人工确认和输出串成稳定流程，尤其关注本地优先、可审计、可迭代的个人 AI 助手。",
    "ability.paper.title": "科研写作自动化",
    "ability.paper.text": "围绕 idea、文献、草稿、引用和多格式输出构建工作流，让论文写作从“手艺活”变成“可扩展系统”。",
    "ability.geo.title": "GeoAI 与空间数据",
    "ability.geo.text": "处理遥感、土壤、气象、问卷和统计数据，服务作物制图、产量评估、环境诊断和政策分析。",
    "ability.astro.title": "AstroAI 探索",
    "ability.astro.text": "面向巡天数据，探索 Transformer、多模态融合、自监督表征、异常检测与相似检索。",
    "stack.kicker": "Tech Stack",
    "stack.title": "技术栈不是列表，而是我的装备栏",
    "stack.ai.title": "AI / Agent",
    "stack.ai.text": "OpenAI-compatible API、Volcengine ARK、Claude、prompt workflow、tool calling 思路、human-in-the-loop、long-term memory、local-first assistant。",
    "stack.paper.title": "Research Automation",
    "stack.paper.text": "Zotero-first 文献集成、PDF 读取、文献摘要、论文草稿生成、LaTeX / Markdown / DOCX 输出、REST API 服务。",
    "stack.data.title": "Data / ML",
    "stack.data.text": "Python、R、Random Forest、XGBoost、SHAP、PDP、PCA、UMAP、Bayesian optimization，用于预测、解释和高维结构分析。",
    "stack.geo.title": "Geo / Remote Sensing",
    "stack.geo.text": "Google Earth Engine、ArcGIS、Sentinel-2、Landsat、NDVI/EVI 时间序列、分类制图和多源空间数据清洗。",
    "stack.deep.title": "Deep Learning",
    "stack.deep.text": "PyTorch、CUDA、Transformer、Vision Transformer、DINOv2、自监督表征学习、多模态融合与 embedding space 分析。",
    "stack.product.title": "Product / Delivery",
    "stack.product.text": "Flask API、Docker、GitHub Pages、静态网站、交互可视化、文档化交付，以及把原型讲清楚的表达能力。",
    "future.kicker": "Future",
    "future.title": "我想把 AI 做成普通人的科研外骨骼",
    "future.science.title": "让任何好想法都能抵达 SCI 级表达",
    "future.science.text": "开发能帮助普通人写出 SCI 级别文章的 AI agent，让问题、数据、方法和想法本身成为核心门槛。",
    "future.travel.title": "财富自由后环游世界",
    "future.travel.text": "持续体验雪山、草原、海岛、冰川、峡谷、极光和所有让人觉得“地球值得”的自然风光。",
    "future.cyber.title": "在 AIGC 世界里探索赛博永生",
    "future.cyber.text": "研究记忆、偏好、表达方式、关系网络和创造力能否被持续保存、更新和再次生成。",
    "research.no2.title": "NO₂、土壤氮循环与作物产量",
    "research.no2.text": "整合大气、土壤、气象、作物管理和县域产量数据，用机器学习和可解释分析理解跨界氮影响。",
    "research.greenhouse.title": "全国温室识别与农业空间智能",
    "research.greenhouse.text": "基于 GEE、Landsat、Sentinel-2 和分类模型，构建面向农业土地利用监测的遥感工作流。",
    "research.wheat.title": "强筋小麦 30 m 制图",
    "research.wheat.text": "利用 NDVI/EVI 时间序列、K-means 与随机森林识别混种区，服务作物类型精细制图。",
    "research.agent.title": "科研论文生成工作流",
    "research.agent.text": "把 idea 提交、文献检索、摘要生成、参考文献管理和多格式输出整合为可调用服务。",
    "research.potato.title": "马铃薯病害早期检测",
    "research.potato.text": "整合 Sentinel-2、UAV、近地传感、ERA5 与 SoilGrids，构建多智能体模型识别病害发生前的细微信号，并把模型输出转化为管理建议。",
    "research.euclid.title": "Euclid VIS AI-ready 表征",
    "research.euclid.text": "基于 DINOv2 Vision Transformer 将约 37.8 万个星系切图转化为统一 embedding，用于形态流形、少标签分类、异常检测和相似检索。",
    "earth.kicker": "Google Earth Layer",
    "earth.title": "地球 online",
    "earth.text": "徒步、滑雪、摄影、绘画和围棋不是装饰，它们构成我理解世界的感知系统：路线、风险、风景、策略、构图和复盘。",
    "earth.hint": "拖动旋转地球，点击地点，在 Google Earth 中打开。",
    "earth.selected": "Selected Node",
    "earth.open": "在 Google Earth 打开",
    "hobbies.kicker": "Life System",
    "hobbies.title": "兴趣不是口号，是我的感知训练系统",
    "hobby.hiking.title": "徒步",
    "hobby.ski.title": "滑雪",
    "hobby.dive.title": "潜水",
    "hobby.camera.title": "摄影 / 绘画",
    "hobby.hiking.text": "徒步像是给大脑做空间校准：路线、体能、天气、风险和风景都在同一张实时地图里。",
    "hobby.ski.text": "滑雪训练的是高速决策：重心、坡度、雪况和恐惧管理，每一秒都要重新计算。",
    "hobby.dive.text": "潜水像进入另一个物理引擎：呼吸、浮力、光线、水流和方向感都被重新定义，世界突然安静下来。",
    "hobby.camera.text": "摄影和绘画让我保留观察世界的证据：光线、构图、色彩和情绪，都是另一种数据采样。",
    "cyber.kicker": "Goal 03",
    "cyber.title": "AIGC + 赛博永生",
    "cyber.text": "我关注的不只是自动回复，而是如何让记忆、偏好、表达方式、关系网络和创造力被持续保存、更新和再次生成。",
    "cyber.memory.title": "长期记忆与人格建模",
    "cyber.memory.text": "从历史聊天和实时消息中构建可检索、可更新、可审计的个人记忆层，让 AI 不只是回答问题，而是理解语境。",
    "cyber.workflow.title": "人在回路的工作流",
    "cyber.workflow.text": "默认保留人工确认，把 AI 放在协作者位置，而不是让它自动接管账号或越权行动。",
    "cyber.astro.title": "高维表征与相似检索",
    "cyber.astro.text": "在天文数据中探索 Transformer、自监督表征学习、embedding manifold、异常检测和相似检索。",
    "cyber.worker.title": "长期记忆型工作沟通助手",
    "cyber.worker.text": "从聊天历史与实时消息流构建长期记忆，生成上下文感知的回复草稿，并触发文稿类本地工作流。",
    "cyber.world.title": "多模态世界模型与城市空间理解",
    "cyber.world.text": "融合卫星、街景、地图、众包地理信息和文本，构建可解释、不确定性感知、因果友好的空间表征，用来理解地点如何被观察、体验和使用。",
    "story.kicker": "Story",
    "story.title": "经历与荣誉，作为能力的证据而不是标签",
    "story.honors.title": "曾获荣誉",
    "honor.ucas2024": "中国科学院大学 2023-2024 学年三好学生",
    "honor.poster": "2023 年亚洲发展国际地理学术研讨会最佳海报奖",
    "honor.cadre": "中国科学院大学 2022-2023 学年优秀学生干部",
    "honor.ucas2023": "中国科学院大学 2022-2023 学年三好学生",
    "honor.fafu": "福建农林大学优秀学生三等奖学金",
    "story.academic.title": "学术与项目经历",
    "academic.forum": "第六届国际学生环境生态论坛报告：北京市食品废弃物厌氧消化技术可持续性评估",
    "academic.geo": "亚洲发展国际地理学术研讨会展示：NO₂ 排放、土壤总氮与作物产量机制",
    "academic.field": "全国典型行业减污降碳稳粮增收调研带队，覆盖湖北、湖南、新疆等地区",
    "academic.hebei": "参与美丽中国建设评估美丽河北分报告，结合遥感、问卷和政策分析",
    "contact.kicker": "Contact",
    "contact.title": "欢迎一起聊 AI agent、科研工具和地球副本计划"
  },
  en: {
    "brand.name": "Jinray Xie",
    "brand.role": "Earth Needs Fearless Player",
    "nav.profile": "Overview",
    "nav.science": "AI4S",
    "nav.abilities": "Abilities",
    "nav.stack": "Tech Stack",
    "nav.future": "Future",
    "nav.earth": "Earth Online",
    "nav.cyber": "Cyber Immortality",
    "nav.hobbies": "Life System",
    "nav.story": "Story",
    "nav.contact": "Contact",
    "hero.eyebrow": "ENFP! Earth Needs Fearless Player!!!",
    "hero.name": "Jinray",
    "hero.alias": "Jinhui Xie",
    "hero.lede": "This homepage is built around three long-term goals: AI for Science, Earth Online, and AIGC + Cyber Immortality.",
    "hero.science": "AI for Science",
    "hero.earth": "Earth Map",
    "hero.cyber": "Cyber Immortality",
    "hero.map": "Enter Earth Map",
    "hero.stack": "View Tech Stack",
    "hero.cv": "View CV",
    "profile.kicker": "Profile",
    "profile.title": "Three goals are my personal operating system",
    "profile.text": "I hold dual master's training from the University of Chinese Academy of Sciences and Aarhus University. Research trained me to break down problems, find data, build models, and communicate clearly; AI engineering makes me want to package those abilities into reusable tools.",
    "metrics.alias": "English name and personal callsign",
    "metrics.agent": "agent / workflow builder",
    "metrics.map": "unlocked cities and nature destinations",
    "goal.science.short": "AI for Science",
    "goal.science.brief": "Give every good idea a chance to become high-quality research.",
    "goal.earth.short": "Earth Online",
    "goal.earth.brief": "Travel the world and experience all of Earth's natural landscapes.",
    "goal.cyber.short": "Cyber Immortality",
    "goal.cyber.brief": "Study how mental worlds can replicate the physical world.",
    "science.kicker": "Goal 01",
    "science.title": "AI for Science (AI4S)",
    "science.text": "I want good ideas to become research rather than being limited by academic writing ability. Future publication thresholds should be broken; the real core is problem awareness, data quality, method design, and validation.",
    "abilities.kicker": "Abilities",
    "abilities.title": "Ability profile: from research questions to runnable products",
    "ability.agent.title": "AI Agent Orchestration",
    "ability.agent.text": "Connecting inputs, memory, tools, human review, and outputs into stable workflows, especially local-first and auditable personal AI assistants.",
    "ability.paper.title": "Research Writing Automation",
    "ability.paper.text": "Building workflows around ideas, literature, drafts, citations, and multi-format outputs so paper writing becomes a scalable system.",
    "ability.geo.title": "GeoAI and Spatial Data",
    "ability.geo.text": "Working with remote sensing, soil, weather, survey, and statistical data for crop mapping, yield assessment, environmental diagnosis, and policy analysis.",
    "ability.astro.title": "AstroAI Exploration",
    "ability.astro.text": "Exploring Transformers, multimodal fusion, self-supervised representations, anomaly detection, and similarity retrieval for sky-survey data.",
    "stack.kicker": "Tech Stack",
    "stack.title": "My tech stack is an equipment loadout, not a list",
    "stack.ai.title": "AI / Agent",
    "stack.ai.text": "OpenAI-compatible APIs, Volcengine ARK, Claude, prompt workflows, tool-calling patterns, human-in-the-loop design, long-term memory, and local-first assistants.",
    "stack.paper.title": "Research Automation",
    "stack.paper.text": "Zotero-first literature integration, PDF reading, literature summaries, paper draft generation, LaTeX / Markdown / DOCX output, and REST API services.",
    "stack.data.title": "Data / ML",
    "stack.data.text": "Python, R, Random Forest, XGBoost, SHAP, PDP, PCA, UMAP, and Bayesian optimization for prediction, explainability, and high-dimensional structure analysis.",
    "stack.geo.title": "Geo / Remote Sensing",
    "stack.geo.text": "Google Earth Engine, ArcGIS, Sentinel-2, Landsat, NDVI/EVI time series, classification mapping, and multi-source spatial data cleaning.",
    "stack.deep.title": "Deep Learning",
    "stack.deep.text": "PyTorch, CUDA, Transformers, Vision Transformers, DINOv2, self-supervised representation learning, multimodal fusion, and embedding-space analysis.",
    "stack.product.title": "Product / Delivery",
    "stack.product.text": "Flask APIs, Docker, GitHub Pages, static websites, interactive visualization, documentation, and the ability to explain prototypes clearly.",
    "future.kicker": "Future",
    "future.title": "I want AI to become research exoskeletons for ordinary people",
    "future.science.title": "Help any good idea reach SCI-level expression",
    "future.science.text": "Build AI agents that help ordinary people write SCI-level papers, making problems, data, methods, and ideas the true threshold.",
    "future.travel.title": "Travel the world after financial freedom",
    "future.travel.text": "Keep experiencing snow mountains, grasslands, islands, glaciers, canyons, auroras, and every natural scene that makes Earth feel worth it.",
    "future.cyber.title": "Explore cyber immortality in the AIGC world",
    "future.cyber.text": "Study whether memory, preferences, expression, relationships, and creativity can be preserved, updated, and generated again.",
    "research.no2.title": "NO2, soil nitrogen cycling, and crop yields",
    "research.no2.text": "Integrated atmosphere, soil, weather, crop-management, and county-yield data to understand transboundary nitrogen effects with machine learning and explainable analysis.",
    "research.greenhouse.title": "Nationwide greenhouse detection and agricultural spatial intelligence",
    "research.greenhouse.text": "Built remote-sensing workflows for agricultural land-use monitoring with GEE, Landsat, Sentinel-2, and classification models.",
    "research.wheat.title": "30-m high-gluten wheat mapping",
    "research.wheat.text": "Used NDVI/EVI time series, K-means, and Random Forest to identify mixed cultivation zones and support fine crop-type mapping.",
    "research.agent.title": "Research paper generation workflow",
    "research.agent.text": "Integrated idea submission, literature retrieval, summarization, bibliography management, and multi-format output into callable services.",
    "research.potato.title": "Early detection of potato diseases",
    "research.potato.text": "Integrates Sentinel-2, UAV, proximal sensing, ERA5, and SoilGrids into a multi-agent model for detecting pre-symptomatic disease signals and translating outputs into management guidance.",
    "research.euclid.title": "AI-ready Euclid VIS representations",
    "research.euclid.text": "Uses a DINOv2 Vision Transformer to convert about 378,000 galaxy cutouts into unified embeddings for morphology manifolds, few-label classification, anomaly detection, and similarity retrieval.",
    "earth.kicker": "Google Earth Layer",
    "earth.title": "Earth Online",
    "earth.text": "Hiking, skiing, photography, drawing, and Go are not decorations; they are my perception system for routes, risk, scenery, strategy, composition, and review.",
    "earth.hint": "Drag the globe, click a place, and open it in Google Earth.",
    "earth.selected": "Selected Node",
    "earth.open": "Open in Google Earth",
    "hobbies.kicker": "Life System",
    "hobbies.title": "Hobbies are not slogans; they are my perception-training system",
    "hobby.hiking.title": "Hiking",
    "hobby.ski.title": "Skiing",
    "hobby.dive.title": "Diving",
    "hobby.camera.title": "Photography / Drawing",
    "hobby.hiking.text": "Hiking calibrates my brain in space: route, stamina, weather, risk, and scenery all live on one real-time map.",
    "hobby.ski.text": "Skiing trains high-speed decision-making: center of gravity, slope, snow condition, and fear management are recalculated every second.",
    "hobby.dive.text": "Diving feels like entering another physics engine: breathing, buoyancy, light, current, and direction are redefined, and the world suddenly becomes quiet.",
    "hobby.camera.text": "Photography and drawing preserve evidence of how I see the world: light, composition, color, and emotion are another kind of data sampling.",
    "cyber.kicker": "Goal 03",
    "cyber.title": "AIGC + Cyber Immortality",
    "cyber.text": "I care about more than auto-replies: I want to understand how memory, preferences, expression, relationships, and creativity can be preserved, updated, and generated again.",
    "cyber.memory.title": "Long-term memory and persona modeling",
    "cyber.memory.text": "Build searchable, updatable, auditable personal memory layers from historical chats and live messages so AI understands context, not just questions.",
    "cyber.workflow.title": "Human-in-the-loop workflows",
    "cyber.workflow.text": "Keep human confirmation by default, positioning AI as a collaborator rather than letting it take over accounts or act beyond permission.",
    "cyber.astro.title": "High-dimensional representation and similarity retrieval",
    "cyber.astro.text": "Explore Transformers, self-supervised representation learning, embedding manifolds, anomaly detection, and similarity retrieval in astronomical data.",
    "cyber.worker.title": "Long-memory work communication assistant",
    "cyber.worker.text": "Builds long-term memory from chat history and live message streams, drafts context-aware replies, and triggers local document workflows.",
    "cyber.world.title": "Multimodal world models for urban space",
    "cyber.world.text": "Fuses satellite imagery, street-level observations, maps, volunteered geographic information, and text into interpretable, uncertainty-aware, causally informed spatial representations for understanding how places are observed, experienced, and used.",
    "story.kicker": "Story",
    "story.title": "Experience and honors as evidence of ability, not labels",
    "story.honors.title": "Honors",
    "honor.ucas2024": "UCAS Outstanding Student, 2023-2024",
    "honor.poster": "Best Poster Award, International Conference on Geography for Asian Development, 2023",
    "honor.cadre": "UCAS Outstanding Student Cadre, 2022-2023",
    "honor.ucas2023": "UCAS Outstanding Student, 2022-2023",
    "honor.fafu": "Third-class Outstanding Student Scholarship, Fujian Agriculture and Forestry University",
    "story.academic.title": "Academic and project experience",
    "academic.forum": "Presentation at the 6th International Environmental Ecology Forum: sustainability assessment of food-waste anaerobic digestion in Beijing",
    "academic.geo": "International geography conference presentation on NO2 emissions, soil total nitrogen, and crop-yield mechanisms",
    "academic.field": "Led large-scale field surveys on pollution reduction, carbon mitigation, grain stability, and income growth across Hubei, Hunan, Xinjiang, and more",
    "academic.hebei": "Contributed to the Beautiful China Hebei assessment report using remote sensing, questionnaires, and policy analysis",
    "contact.kicker": "Contact",
    "contact.title": "Let's talk AI agents, research tools, and the Earth backup plan"
  }
};

const places = [
  ["北京", "Beijing", "China", 39.9042, 116.4074],
  ["淄博", "Zibo", "China", 36.8135, 118.0550],
  ["威海", "Weihai", "China", 37.5131, 122.1204],
  ["秦皇岛", "Qinhuangdao", "China", 39.9354, 119.6005],
  ["哈尔滨", "Harbin", "China", 45.8038, 126.5349],
  ["呼伦贝尔", "Hulunbuir", "China", 49.2116, 119.7658],
  ["海拉尔", "Hailar", "China", 49.2139, 119.7550],
  ["呼和浩特", "Hohhot", "China", 40.8426, 111.7492],
  ["乌鲁木齐", "Urumqi", "China", 43.8256, 87.6168],
  ["丽江", "Lijiang", "China", 26.8721, 100.2296],
  ["昆明", "Kunming", "China", 25.0389, 102.7183],
  ["厦门", "Xiamen", "China", 24.4798, 118.0894],
  ["福州", "Fuzhou", "China", 26.0745, 119.2965],
  ["潮汕", "Chaoshan", "China", 23.3541, 116.6819],
  ["广州", "Guangzhou", "China", 23.1291, 113.2644],
  ["武汉", "Wuhan", "China", 30.5928, 114.3055],
  ["长沙", "Changsha", "China", 28.2282, 112.9388],
  ["香港", "Hong Kong", "China", 22.3193, 114.1694],
  ["成都", "Chengdu", "China", 30.5728, 104.0668],
  ["海口", "Haikou", "China", 20.0440, 110.1999],
  ["万宁", "Wanning", "China", 18.7953, 110.3897],
  ["三亚", "Sanya", "China", 18.2528, 109.5119],
  ["伊犁", "Ili", "China", 43.9169, 81.3241],
  ["大同", "Datong", "China", 40.0768, 113.3000],
  ["恰西", "Qiaxi", "China", 43.2800, 82.1300],
  ["唐布拉", "Tangbula", "China", 43.7500, 82.7000],
  ["那拉提", "Nalati", "China", 43.2333, 84.2500],
  ["拉萨", "Lhasa", "China", 29.6520, 91.1721],
  ["库拉岗日", "Kula Kangri", "Tibet", 28.2300, 90.6000],
  ["哥本哈根", "Copenhagen", "Denmark", 55.6761, 12.5683],
  ["奥胡斯", "Aarhus", "Denmark", 56.1629, 10.2039],
  ["奥斯陆", "Oslo", "Norway", 59.9139, 10.7522],
  ["因特拉肯", "Interlaken", "Switzerland", 46.6863, 7.8632],
  ["日内瓦", "Geneva", "Switzerland", 46.2044, 6.1432],
  ["巴黎", "Paris", "France", 48.8566, 2.3522],
  ["米兰", "Milan", "Italy", 45.4642, 9.1900],
  ["卑尔根", "Bergen", "Norway", 60.3913, 5.3221],
  ["伊斯坦布尔", "Istanbul", "Turkey", 41.0082, 28.9784],
  ["上海", "Shanghai", "China", 31.2304, 121.4737],
  ["普吉岛", "Phuket", "Thailand", 7.8804, 98.3923],
  ["曼谷", "Bangkok", "Thailand", 13.7563, 100.5018]
].map(([zh, en, country, lat, lng]) => ({
  zh,
  en,
  country,
  lat,
  lng,
  size: 0.42,
  color: country === "China" || country === "Tibet" ? "#00f5ff" : "#ff2bd6"
}));

const root = document.documentElement;
const langButtons = document.querySelectorAll("[data-lang]");
const themeToggle = document.querySelector("#themeToggle");
const hobbyText = document.querySelector("#hobbyText");
let currentLanguage = localStorage.getItem("preferred-language") || "zh";
let globeInstance;

function dictionary() {
  return translations[currentLanguage] || translations.zh;
}

function setLanguage(lang) {
  currentLanguage = lang;
  const dict = dictionary();
  document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    node.textContent = dict[node.dataset.i18n] || node.textContent;
  });
  langButtons.forEach((button) => button.classList.toggle("active", button.dataset.lang === lang));
  localStorage.setItem("preferred-language", lang);
  renderPlaceList();
  selectPlace(places[0]);
  const activeHobby = document.querySelector(".hobby-card.active")?.dataset.hobby || "hiking";
  setHobby(activeHobby);
}

function setTheme(theme) {
  root.dataset.theme = theme;
  localStorage.setItem("preferred-theme", theme);
  const icon = theme === "dark" ? "sun" : "moon";
  themeToggle.innerHTML = `<i data-lucide="${icon}"></i>`;
  if (window.lucide) {
    window.lucide.createIcons();
  }
}

function placeLabel(place) {
  return currentLanguage === "zh" ? place.zh : place.en;
}

function googleEarthUrl(place) {
  return `https://earth.google.com/web/search/${encodeURIComponent(place.en)}`;
}

function selectPlace(place) {
  const name = document.querySelector("#placeName");
  const meta = document.querySelector("#placeMeta");
  const link = document.querySelector("#earthLink");
  if (!name || !meta || !link) return;
  name.textContent = placeLabel(place);
  meta.textContent = `${place.country} · ${place.lat.toFixed(4)}, ${place.lng.toFixed(4)}`;
  link.href = googleEarthUrl(place);
  document.querySelectorAll(".place-chip").forEach((chip) => {
    chip.classList.toggle("active", chip.dataset.place === place.en);
  });
  if (globeInstance) {
    globeInstance.pointOfView({ lat: place.lat, lng: place.lng, altitude: 1.65 }, 900);
  }
}

function renderPlaceList() {
  const list = document.querySelector("#placeList");
  if (!list) return;
  list.innerHTML = "";
  places.forEach((place) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "place-chip";
    button.dataset.place = place.en;
    button.textContent = placeLabel(place);
    button.addEventListener("click", () => selectPlace(place));
    list.appendChild(button);
  });
}

function initGlobe() {
  const container = document.querySelector("#globeViz");
  if (!container || !window.Globe) return;
  globeInstance = window.Globe()(container)
    .globeImageUrl("https://unpkg.com/three-globe/example/img/earth-night.jpg")
    .bumpImageUrl("https://unpkg.com/three-globe/example/img/earth-topology.png")
    .backgroundColor("rgba(0,0,0,0)")
    .pointLat("lat")
    .pointLng("lng")
    .pointColor("color")
    .pointAltitude(0.045)
    .pointRadius("size")
    .pointsData(places)
    .pointLabel((place) => `${placeLabel(place)}<br>${place.country}`)
    .onPointClick(selectPlace);

  globeInstance.controls().autoRotate = true;
  globeInstance.controls().autoRotateSpeed = 0.45;
  globeInstance.pointOfView({ lat: 34, lng: 102, altitude: 1.9 });

  const resize = () => {
    const width = container.clientWidth;
    const height = Math.max(360, Math.min(620, width * 0.72));
    globeInstance.width(width).height(height);
  };
  window.addEventListener("resize", resize);
  resize();
}

function setHobby(name) {
  document.querySelectorAll(".hobby-card").forEach((card) => {
    card.classList.toggle("active", card.dataset.hobby === name);
  });
  if (hobbyText) {
    hobbyText.textContent = dictionary()[`hobby.${name}.text`] || "";
  }
}

langButtons.forEach((button) => {
  button.addEventListener("click", () => setLanguage(button.dataset.lang));
});

themeToggle.addEventListener("click", () => {
  setTheme(root.dataset.theme === "dark" ? "light" : "dark");
});

document.querySelectorAll(".hobby-card").forEach((card) => {
  card.addEventListener("click", () => setHobby(card.dataset.hobby));
});

setTheme(localStorage.getItem("preferred-theme") || "dark");
renderPlaceList();
initGlobe();
setLanguage(currentLanguage);

window.addEventListener("load", () => {
  if (window.lucide) {
    window.lucide.createIcons();
  }
});
