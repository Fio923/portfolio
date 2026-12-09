/* Product stories share a structure; the runnable prototypes keep their own UI. */
(() => {
  const imageAssets = {"assets/cases/plant-profile.jpg":{"src": "assets/cases/plant-profile.webp?v=avatar-3", "small": "assets/cases/plant-profile-480.webp?v=avatar-3", "width": 397, "height": 856, "smallWidth": 397},"assets/cases/plant-ai.jpg":{"src": "assets/cases/plant-ai.webp", "small": "assets/cases/plant-ai-480.webp", "width": 397, "height": 856, "smallWidth": 397},"assets/cases/digital-editor.jpg": {"src": "assets/cases/digital-editor.webp?v=product-copy-2", "small": "assets/cases/digital-editor-480.webp?v=product-copy-2", "width": 1440, "height": 960, "smallWidth": 480}, "assets/cases/digital-resources.jpg": {"src": "assets/cases/digital-resources.webp?v=product-copy-2", "small": "assets/cases/digital-resources-480.webp?v=product-copy-2", "width": 1440, "height": 960, "smallWidth": 480}, "assets/cases/plant-community.jpg": {"src": "assets/cases/plant-community.webp", "small": "assets/cases/plant-community-480.webp", "width": 397, "height": 856, "smallWidth": 397}, "assets/cases/plant-home.jpg": {"src": "assets/cases/plant-home.webp", "small": "assets/cases/plant-home-480.webp", "width": 397, "height": 856, "smallWidth": 397}, "assets/cases/plant-records.jpg": {"src": "assets/cases/plant-records.webp", "small": "assets/cases/plant-records-480.webp", "width": 397, "height": 856, "smallWidth": 397}, "assets/gtt/manager-map.jpg": {"src": "assets/gtt/manager-map.webp", "small": "assets/gtt/manager-map-480.webp", "width": 1600, "height": 920, "smallWidth": 480}, "assets/gtt/manager-polygon.jpg": {"src": "assets/gtt/manager-polygon.webp", "small": "assets/gtt/manager-polygon-480.webp", "width": 1554, "height": 1032, "smallWidth": 480}, "assets/gtt/officer-check.jpg": {"src": "assets/gtt/officer-check.webp", "small": "assets/gtt/officer-check-480.webp", "width": 570, "height": 1200, "smallWidth": 456}, "assets/gtt/system-dashboard.jpg": {"src": "assets/gtt/system-dashboard.webp?v=product-copy-2", "small": "assets/gtt/system-dashboard-480.webp?v=product-copy-2", "width": 1265, "height": 712, "smallWidth": 480}, "assets/gtt/user-map.jpg": {"src": "assets/gtt/user-map.webp", "small": "assets/gtt/user-map-480.webp", "width": 567, "height": 1200, "smallWidth": 454}, "assets/gtt/user-session.jpg": {"src": "assets/gtt/user-session.webp", "small": "assets/gtt/user-session-480.webp", "width": 597, "height": 1200, "smallWidth": 478}, "assets/home/digital-platform.jpg": {"src": "assets/home/digital-platform.webp?v=product-copy-2", "small": "assets/home/digital-platform-480.webp?v=product-copy-2", "width": 1265, "height": 712, "smallWidth": 480}, "assets/home/plant-collage.png": {"src": "assets/home/plant-collage.webp", "small": "assets/home/plant-collage-480.webp", "width": 1536, "height": 1024, "smallWidth": 480}, "assets/home/plantcare.jpg": {"src": "assets/home/plantcare.webp", "small": "assets/home/plantcare-480.webp", "width": 440, "height": 638, "smallWidth": 440}, "assets/home/profile-avatar.png": {"src": "assets/home/profile-avatar.webp", "small": "assets/home/profile-avatar-480.webp", "width": 500, "height": 491, "smallWidth": 480}};
  const image = (src, alt, mobile = false) => ({ ...imageAssets[src.split("?")[0]], alt, mobile });
  const plantHome = image('assets/cases/plant-home.jpg?v=phone2', 'Plantcare 植物首页，展示植物健康状态与植物列表', true);
  const userMap = image('assets/gtt/user-map.jpg', 'TPS 用户端地图与停车区域', true);
  const session = image('assets/gtt/user-session.jpg', 'TPS 车辆、停车时长与费用确认', true);
  const officer = image('assets/gtt/officer-check.jpg', '巡查员输入车牌并查看停车会话', true);
  const manager = image('assets/gtt/manager-map.jpg', 'TPS 管理端停车区域地图');
  const admin = image('assets/gtt/system-dashboard.jpg', 'Django 与 Unfold 系统管理后台');
  const digitalHome = image('assets/home/digital-platform.jpg', '数字人平台的播报项目工作空间');
  const records = image('assets/cases/plant-records.jpg?v=phone2', 'Plantcare 养护记录页面', true);
  const plantProfile = image('assets/cases/plant-profile.jpg', '个人中心：养护统计、植物与记录、会员和设置', true);
  const plantAI = image('assets/cases/plant-ai.jpg', '将植物档案与按时间排列的养护记录发送给 AI 植物助手', true);
  const community = image('assets/cases/plant-community.jpg?v=phone2', 'Plantcare 社区交流页面', true);
  const resources = image('assets/cases/digital-resources.jpg', '数字人平台的形象、音色与背景资源');
  const editor = image('assets/cases/digital-editor.jpg', '数字人播报内容与资源配置界面');
  const data = {
    plant: {
      name: 'Plantcare 植物记录', category: 'AI 植物养护 / 移动应用', line: '记录生长，借助 AI 照护，也与同好分享。',
      intro: '从植物建档、日常养护到社区交流，串起完整的养植生活。将按时间积累的植物卡片发送给 AI，分析健康趋势与可能病因，让每一次照护更有依据。',
      audience: '家庭养植者、养植新手与植物爱好者', roles: '普通用户 · 高级会员', scope: '植物 · 记录 · AI 助手 · 社区 · 我的', hero: plantHome, demo: 'plantcare/?v=phone2', embed: 'plantcare/?v=phone2',
      whyTitle: '植物的问题，藏在一段时间的变化里。',
      why: '养植物的过程中，照顾与观察往往是零散发生的：浇过水、换了位置、拍了一张新叶，却不容易连成一份可回看的记录。Plantcare 将这些信息按时间汇入同一张植物卡片。发送给 AI 时，档案与历史记录一起进入对话，让健康分析有连续的观察依据。社区承接养护心得与交流，个人中心汇总养护积累，让照顾植物、获得建议和分享经验连接起来。',
      problems: [ ['植物信息分散', '为每株植物建立独立档案，将照片与养护信息归到同一处。'], ['养护行为容易忘记', '用记录入口承接浇水、施肥、修剪等日常操作。'], ['异常原因难判断', '把连续的植物记录交给 AI，结合变化趋势分析健康状态与可能病因。'] ],
      hub: 'AI 赋能养护', hubSub: '以时间记录为依据',
      capabilities: [ ['植物', '建立植物档案，查看单株详情、健康状态与养护建议；首页汇总植物列表与整体健康状况。'], ['记录', '记录浇水、施肥、修剪与照片，通过日历和时间线回看养护行为与生长变化。'], ['AI 助手', '直接发送植物卡片，将档案与历史养护记录带入对话，分析健康趋势、可能病因与照护方向。'], ['社区', '浏览推荐内容、发布养护经历，通过点赞、评论与收藏交流经验、积累养护灵感。'], ['我的', '查看养护天数、植物数量、连续打卡与成就，集中访问我的植物、养护记录、会员中心和设置。'] ],
      journeyTitle: '从日常照护，到分析、分享与积累。',
      steps: [ ['查看植物', '在首页查看植物列表与整体健康状况，进入单株档案，了解植物状态与养护建议。', plantHome], ['记录养护', '快速记录浇水、施肥、修剪和照片，用日历与时间线回看不同日期的照护与变化。', records], ['发送卡片给 AI', '在 AI 助手中选择植物，直接发送植物卡片。档案与按时间排列的记录一同进入对话，结合历史变化分析健康趋势与可能病因，再据此调整养护。', plantAI], ['交流经验', '浏览社区推荐，发布植物成长与养护心得；点赞、评论、收藏，把个人经验延伸到同好之间的交流。', community], ['查看个人积累', '在个人中心查看养护天数、植物数量、连续打卡与成就，并访问植物、记录、会员中心和设置。', plantProfile] ],
      highlightTitle: '照护有记录，分析有依据，经验有交流。',
      highlights: [ ['一张卡片，连续记录', '植物档案串联不同日期的照片与浇水、施肥、修剪记录，让生长变化与养护行为保持关联。'], ['发送卡片，带入完整上下文', '在 AI 对话中直接选择植物卡片，历史记录随卡片一同发送，无需反复描述植物的养护经历。'], ['从趋势分析到养护行动', 'AI 结合时间线分析健康变化，判断可能病因并给出养护建议；后续记录继续积累，便于观察调整后的变化。'], ['首页看清植物状态', '植物列表、整体健康状况与养护建议集中展示，方便快速找到需要照顾的植物。'], ['社区连接养植经验', '推荐内容帮助发现灵感，发布、点赞、评论与收藏承接成长分享、经验讨论和内容回看。'], ['个人中心汇总长期积累', '养护统计、连续打卡与成就让投入可见；植物、记录、会员与设置在同一处管理。'] ],
      tech: [ ['界面与交互', 'Figma Make / React'], ['移动应用', 'React Native / Expo'], ['数据与服务', 'Django'] ],
    },
    gtt: {
      name: 'TPS 智能停车系统', category: '课程项目 / 面向 GTT 停车场景', line: '一次停车，连接找位、核验与运营。',
      intro: '为 GTT 的城市停车服务连接地图找位、费用预览、停车缴费与续停，也让区域维护、现场巡查和运营管理使用同一套停车信息。',
      audience: '城市驾车出行者、公共交通与停车服务运营机构', roles: '停车用户 · 巡查员 · 区域管理员 · 系统管理员', scope: '用户端 · 巡查端 · 运营端 · 系统后台', hero: manager, demo: 'tps/', embed: 'tps/view.html?role=user',
      whyTitle: '让用户少绕路，让停车运营更清楚。',
      why: 'TPS 面向意大利 GTT 的城市停车场景。对驾车出行者来说，停车需要先找到附近可用的区域，再了解费用、完成缴费，并在行程变化时续停。对 GTT 来说，停车区域、车位、计费政策和现场巡查需要统一管理。TPS 将这些环节放在同一套系统中，以车辆和停车会话连接用户服务与企业运营。',
      problems: [ ['不知道附近哪里能停', '通过 GPS 定位、距离筛选和地图搜索查找停车区域，查看位置、距离与可用车位，减少盲目绕行。'], ['费用与停车时间不容易掌握', '选择车辆和时长时预览价格及结束时间，停车后查看会话并在线续停，方便安排后续行程。'], ['停车服务与运营信息分散', '将地图边界、车位、费率、停车会话与巡查记录关联起来，方便 GTT 维护服务与核对现场状态。'] ],
      hub: '停车会话', hubSub: '车牌连接四个端',
      capabilities: [ ['停车用户', 'GPS 定位与附近停车搜索、查看距离及车位，管理车辆、预览费用、缴费停车、查看会话并续停。'], ['巡查人员', '开始班次、输入或识别车牌，核验状态并按规则记录违规。'], ['运营管理', '在地图上维护多边形停车边界、车位和费率，配置日夜时段与梯度规则，查看会话、车位占用和收入统计。'], ['系统后台', '维护账号与城市权限、停车资源、会话、申诉与全局规则。'] ],
      journeyTitle: '跟随一次停车，看四个端如何接力。',
      steps: [ ['地图找位', '定位当前位置，筛选 10 公里内的停车区域；搜索地点并查看距离、车位和地图边界，选择适合的停车位置。', userMap], ['确认停车', '选择车辆与停车时长，预览费用和结束时间，再确认缴费；停车后可查看当前会话，并按行程需要延长停车。', session], ['现场核验', '巡查人员按车牌查询同一次停车，判断当前会话状态。', officer], ['区域运营', '管理者维护停车区域、边界和费率，让用户端的停车信息有据可依。', manager], ['全局管理', '系统后台维护跨区域权限与全局规则，和区域运营职责区分。', admin] ],
      highlightTitle: '从附近找位，到 GTT 的日常运营。',
      highlights: [
        ['GPS 定位与附近找位', '以当前位置为中心筛选 10 公里内的停车区域，结合搜索、地图标记与距离显示寻找停车位置。用户可以先判断远近、查看可用车位，再决定停在哪里，减少在陌生区域反复寻找。'],
        ['车辆、缴费与续停在同一处', '用户选择已登记车辆和停车时长后即可开始停车，后续可查看当前会话、结束时间并延长时长。以车牌关联停车记录，方便用户管理多辆车，也方便现场核验停车凭据。'],
        ['先看价格，再决定停多久', '停车时长变化时同步展示预计费用与结束时间，用户在确认前就能比较时间和成本。计价信息与停车区域关联，让用户知道这次停车采用哪一套费率，减少对费用的不确定感。'],
        ['按区域配置梯度计费', '支持按日、线性小时费率和时长区间倍率等计费方式，并可配置日间、夜间的基础费率与时段。梯度规则按总停车时长匹配区间，以“基础小时费率 × 时长 × 区间倍率”计算预估费用，方便 GTT 针对不同区域设置停车价格。'],
        ['用多边形表达实际停车范围', '管理者在地图上绘制、调整停车区域的多边形边界，让沿街车位和不规则场地都能按实际范围表达。用户看到的不只是一个位置标记，GTT 也能把区域边界与对应车位、价格和会话关联管理。'],
        ['让现场巡查有明确依据', '巡查员可输入或识别车牌，查询对应停车会话，区分有效停车、宽限、过期及未注册车辆，并按规则处理违规记录。停车信息与现场车辆对应，方便核对，也避免把不同状态一概视为违规。'],
        ['覆盖停车服务的完整流程', '用户端负责找位与停车，巡查端负责现场核验，区域管理端维护停车资源和费率，系统后台管理账户、城市权限、申诉及全局规则。四个端围绕同一停车会话协作，让 GTT 能统一衔接服务、巡查与管理。'],
        ['把运营情况放回地图与数据', '区域管理中可查看停车会话、车位占用、当日进场与收入等信息，并用价格试算检查费率配置。GTT 可以据此了解各区域的使用情况、核对收费规则，为车位维护和运营安排提供依据。']
      ],
      tech: [ ['多端界面', 'Flutter'], ['接口与业务规则', 'Django / Django Admin / Unfold'], ['业务数据', 'PostgreSQL'] ],
    },
    digital: {
      name: '数字人管理平台', category: '平台产品 / 内容制作与资源协作', line: '从资源选择，到内容发布。',
      intro: '把数字人播报、问答应用、资源与组织权限放进同一个工作空间，让内容生产有清楚的路径。',
      audience: '有客服问答、接待导览或信息播报需求的运营商、企业、博物馆与学校', roles: '员工 · 组织管理员 · 系统管理员', scope: '播报 · 问答 · 资源 · 知识库 · 组织权限', hero: digitalHome, demo: 'digital/?v=studio2', embed: 'digital/?v=studio2',
      whyTitle: '有了数字人能力，还需要一个好用的工作空间。',
      why: '当一个平台同时服务内容制作与数字人问答，使用者需要组合形象、音色、背景和知识内容；管理者还要维护资源、成员与使用范围。项目基于既有平台与客户定制需求，梳理可复用的基础版本，让功能、资源依赖与角色差异在同一套流程中被理解。',
      problems: [ ['功能多，任务路径不清楚', '围绕“选择资源—编辑内容—生成或发布”组织核心流程。'], ['资源之间存在依赖', '明确知识库与上线应用的引用关系，让删除操作提供可理解的反馈。'], ['角色与数据范围不同', '把功能权限与数据范围分开说明，区分员工、本组织和全局管理。'] ],
      hub: '内容工作空间', hubSub: '资源、任务与权限',
      capabilities: [ ['数字人播报', '选择形象、音色与背景，编辑内容并管理生成任务。'], ['数字人问答', '配置问答应用、关联知识库，查看应用与对话记录。'], ['资源与知识', '维护可用素材与知识内容，处理引用、发布与删除关系。'], ['组织与权限', '按角色提供功能入口，并限制组织、成员与数据范围。'] ],
      journeyTitle: '以一次播报任务，串起内容制作。',
      steps: [ ['选择资源', '从资源中选择合适的形象、音色与背景，作为内容配置的基础。', resources], ['编辑与配置', '填写播报内容，调整对应配置，形成可保存的任务。', editor], ['跟踪任务', '在项目工作空间查看草稿与生成状态，再进入结果处理。', digitalHome] ],
      highlightTitle: '好用的流程，也要有清楚的边界。',
      highlights: [ ['制作与管理各有入口', '将播报、问答和资源管理分开组织，让使用者先找到当前任务。'], ['角色决定可见范围', '员工使用内容功能；组织管理员管理本组织；系统管理员处理全局范围。'], ['删除先检查引用', '被上线问答应用使用的知识库不能直接删除，提示先处理关联；无上线引用时再二次确认。'] ],
      tech: [ ['产品结构', '功能模块 / 流程与权限'], ['交互界面', 'HTML / CSS / JavaScript'], ['状态管理', '浏览器存储'] ],
    }
  };
  const key = new URLSearchParams(location.search).get('id');
  const p = data[key];
  const main = document.querySelector('#case-main');
  if (!p) { main.innerHTML = '<section class="story-hero"><h1>这个项目暂未收录。</h1><a href="index.html#work">返回三个精选项目</a></section>'; return; }
  document.title = p.name + '｜刘紫仪的产品作品集';
  const sections = [['why','项目背景'],['problems','解决的问题'],['capabilities','产品能力'],['journey','使用流程'],['highlights','核心亮点'],['implementation','实现与体验']];
  const figure = (im, cls = '', priority = false) => `<button type="button" class="story-image ${im.mobile?'is-phone':''} ${cls}" data-zoom="${im.src}" aria-label="放大：${im.alt}"><img src="${im.small}" ${im.smallWidth<im.width?`srcset="${im.small} ${im.smallWidth}w, ${im.src} ${im.width}w" sizes="${im.mobile?'(max-width:600px) 180px, 240px':'(max-width:600px) 90vw, 580px'}"`:''} width="${im.width}" height="${im.height}" alt="${im.alt}" loading="${priority?'eager':'lazy'}" ${priority?'fetchpriority="high"':''} decoding="async"><span class="zoom-hint">放大查看 ↗</span></button>`;
  main.innerHTML = `
    <section class="story-hero"><div class="story-intro"><p class="story-category">${p.category}</p><h1>${p.name}</h1><p class="story-tagline">${p.line}</p><p class="story-summary">${p.intro}</p><a class="story-primary" href="${p.demo}" target="_blank" rel="noopener">在线体验 <span>↗</span></a><dl class="story-facts"><div><dt>服务对象</dt><dd>${p.audience}</dd></div><div><dt>产品范围</dt><dd>${p.scope}</dd></div><div><dt>权限管理</dt><dd>${p.roles}</dd></div></dl></div><div class="hero-picture">${figure(p.hero,'',true)}</div></section>
    <nav class="story-nav" aria-label="项目详情目录">${sections.map(([id,label])=>`<a href="#${id}">${label}</a>`).join('')}</nav>
    <article class="story-body">
      <section id="why" class="story-section"><div class="section-heading"><p>为什么需要它</p><h2>${p.whyTitle}</h2></div><div class="section-copy"><p>${p.why}</p></div></section>
      <section id="problems" class="story-section"><div class="section-heading"><p>解决什么问题</p><h2>从使用中的困难，找到产品的切入点。</h2></div><div class="problem-list">${p.problems.map(([a,b])=>`<div><h3>${a}</h3><span aria-hidden="true">→</span><p>${b}</p></div>`).join('')}</div></section>
      <section id="capabilities" class="story-section"><div class="section-heading"><p>产品能力</p><h2>${key==='gtt'?'四个端，围绕同一次停车协作。':key==='plant'?'五个功能模块，串起完整的养植生活。':'把内容任务与管理能力连接起来。'}</h2></div><div class="capability-layout"><div class="capability-orbit ${p.capabilities.length===5?'has-five-nodes':''}"><svg viewBox="0 0 500 400" aria-hidden="true"><ellipse cx="250" cy="200" rx="170" ry="125"/><path d="M250 75V325M80 200H420"/></svg><div class="capability-center"><strong>${p.hub}</strong><small>${p.hubSub}</small></div>${p.capabilities.map(([a],i)=>`<button type="button" class="orbit-node node-${i}" data-capability="${i}" aria-pressed="${i===0}">${a}</button>`).join('')}</div><div class="capability-detail" aria-live="polite"><span class="detail-mark">✦</span><h3 id="capability-title">${p.capabilities[0][0]}</h3><p id="capability-description">${p.capabilities[0][1]}</p><small>点击图中的节点，查看每一部分。</small></div></div></section>
      <section id="journey" class="story-section"><div class="section-heading"><p>如何使用</p><h2>${p.journeyTitle}</h2></div><div class="journey-steps ${key==='plant'?'plant-journey':''}" role="group" aria-label="选择流程步骤">${p.steps.map(([a],i)=>`<button type="button" data-step="${i}" aria-pressed="${i===0}"><span>${i+1}</span>${a}</button>`).join('')}</div><div class="journey-stage"><div id="journey-image">${figure(p.steps[0][2])}</div><div class="journey-explanation" aria-live="polite"><p id="journey-count">1 / ${p.steps.length}</p><h3 id="journey-title">${p.steps[0][0]}</h3><p id="journey-description">${p.steps[0][1]}</p><button type="button" id="next-step" class="text-action">下一步 →</button></div></div><p class="story-note">点击步骤切换实际界面，点击图片可放大查看。</p></section>
      <section id="highlights" class="story-section"><div class="section-heading"><p>${key==='gtt'?'产品亮点':'功能与交互亮点'}</p><h2>${p.highlightTitle}</h2></div><div class="highlight-list ${key==='gtt'?'tps-highlights':''}">${p.highlights.map(([a,b])=>`<div><h3>${a}</h3><p>${b}</p></div>`).join('')}</div>${key==='plant'?`<div class="plant-ai-flow" aria-label="植物记录与 AI 分析流程"><div class="ai-flow-heading"><span class="detail-mark" aria-hidden="true">✦</span><h3>把植物的时间线，变成 AI 的分析依据。</h3></div><ol><li><span>持续记录</span><p>照片 · 浇水 · 施肥 · 修剪</p></li><li><span>发送植物卡片</span><p>档案与历史记录进入 AI 对话</p></li><li><span>分析变化趋势</span><p>健康状态 · 可能病因 · 养护建议</p></li><li><span>调整并继续记录</span><p>观察变化，更新照护方式</p></li></ol></div>`:''}<div id="rule-demo" class="rule-demo"></div></section>
      <section id="implementation" class="story-section"><div class="section-heading"><p>如何实现</p><h2>让产品流程，落到可体验的界面。</h2></div><div class="tech-flow" aria-label="实现结构">${p.tech.map(([a,b])=>`<div><small>${a}</small><strong>${b}</strong></div>`).join('')}</div><div class="try-section"><div><h3>现在，亲手试一下。</h3><p>进入产品，探索完整的使用流程。</p></div><div class="try-actions"><button type="button" class="story-primary" id="load-demo">在本页试用</button><a href="${p.demo}" target="_blank" rel="noopener">打开独立体验 ↗</a></div></div><div id="embedded-demo" class="embedded-demo" hidden></div></section>
    </article>
    <dialog class="image-dialog" aria-label="界面大图"><button type="button" id="close-image" aria-label="关闭大图">关闭 ×</button><img alt=""></dialog>`;

  const headingStars=[];
  document.querySelectorAll('.story-intro h1,.section-heading h2').forEach(heading=>{
    const icon=document.createElement('span');
    icon.className='heading-star';icon.setAttribute('aria-hidden','true');
    icon.innerHTML='<svg viewBox="0 0 24 24"><path d="M12 0Q13.2 10.8 24 12Q13.2 13.2 12 24Q10.8 13.2 0 12Q10.8 10.8 12 0Z"/></svg>';
    heading.prepend(icon);headingStars.push(icon);
  });
  const starObserver=new IntersectionObserver(entries=>entries.forEach(entry=>entry.target.classList.toggle('is-visible',entry.isIntersecting)));
  headingStars.forEach(icon=>starObserver.observe(icon));

  let step = 0;
  function changeStep(i) {
    step = i;
    document.querySelectorAll('[data-step]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.step)===i)));
    document.querySelector('#journey-image').innerHTML=figure(p.steps[i][2]);
    document.querySelector('#journey-title').textContent=p.steps[i][0];
    document.querySelector('#journey-description').textContent=p.steps[i][1];
    document.querySelector('#journey-count').textContent=`${i+1} / ${p.steps.length}`;
    document.querySelector('#next-step').textContent=i===p.steps.length-1?'回到第一步 ↺':'下一步 →';
  }
  document.querySelectorAll('[data-step]').forEach(b=>b.addEventListener('click',()=>changeStep(Number(b.dataset.step))));
  document.querySelector('#next-step').addEventListener('click',()=>changeStep((step+1)%p.steps.length));
  document.querySelectorAll('[data-capability]').forEach(b=>b.addEventListener('click',()=>{
    const i=Number(b.dataset.capability);
    document.querySelectorAll('[data-capability]').forEach(n=>n.setAttribute('aria-pressed',String(n===b)));
    document.querySelector('#capability-title').textContent=p.capabilities[i][0];
    document.querySelector('#capability-description').textContent=p.capabilities[i][1];
  }));
  const dialog=document.querySelector('.image-dialog');
  main.addEventListener('click',e=>{const b=e.target.closest('[data-zoom]');if(!b)return;const img=dialog.querySelector('img');img.src=b.dataset.zoom;img.alt=b.querySelector('img').alt;dialog.showModal();});
  document.querySelector('#close-image').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});
  document.querySelector('#load-demo').addEventListener('click',e=>{
    const container=document.querySelector('#embedded-demo');
    if(container.childElementCount){container.hidden=!container.hidden;e.currentTarget.textContent=container.hidden?'继续本页试用':'收起试用';return;}
    container.classList.toggle('mobile-embed',key!=='digital');container.hidden=false;
    const frame=document.createElement('iframe');frame.src=p.embed;frame.title=p.name+'在线体验';frame.loading='lazy';container.append(frame);e.currentTarget.textContent='收起试用';
  });

  const demo=document.querySelector('#rule-demo');
  if(key==='plant'||key==='gtt') {
    demo.remove();
  } else {
    demo.innerHTML='<div class="rule-heading"><h3>知识库引用与删除</h3></div><label class="reference-toggle"><input type="checkbox" id="has-reference" checked> 已上线问答应用正在引用这个知识库</label><div class="library-row"><div><strong>产品服务知识库</strong><small id="reference-status">被“服务助手”引用</small></div><button type="button" id="delete-library">删除知识库</button></div><p id="library-feedback" class="library-feedback" aria-live="polite">选择引用状态，查看知识库是否可以删除。</p><button type="button" id="reset-library" class="text-action">重置 ↺</button>';
    let pending=false,deleted=false;
    const feedback=demo.querySelector('#library-feedback'),button=demo.querySelector('#delete-library');
    demo.querySelector('#has-reference').addEventListener('change',e=>{pending=false;button.textContent='删除知识库';demo.querySelector('#reference-status').textContent=e.target.checked?'被“服务助手”引用':'没有上线应用引用';feedback.textContent='引用状态已切换，可以再次尝试删除。';});
    button.addEventListener('click',()=>{if(deleted)return;if(demo.querySelector('#has-reference').checked){feedback.textContent='暂时无法删除：已上线的“服务助手”正在引用，请先解除关联。';return;}if(!pending){pending=true;button.textContent='确认删除';feedback.textContent='没有上线应用引用。请再次点击“确认删除”，或切换引用状态取消。';return;}deleted=true;button.disabled=true;demo.querySelector('#has-reference').disabled=true;demo.querySelector('#reference-status').textContent='知识库已删除';feedback.textContent='知识库已删除。';});
    demo.querySelector('#reset-library').addEventListener('click',()=>{pending=false;deleted=false;button.disabled=false;button.textContent='删除知识库';demo.querySelector('#has-reference').disabled=false;demo.querySelector('#has-reference').checked=true;demo.querySelector('#reference-status').textContent='被“服务助手”引用';feedback.textContent='选择引用状态，查看知识库是否可以删除。';});
  }
  const observer=new IntersectionObserver(entries=>{entries.forEach(e=>{if(!e.isIntersecting)return;document.querySelectorAll('.story-nav a').forEach(a=>{if(a.hash==='#'+e.target.id)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});});},{rootMargin:'-12% 0px -65% 0px'});
  document.querySelectorAll('.story-section').forEach(s=>observer.observe(s));
})();
