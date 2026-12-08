/* Product stories share a structure; the runnable prototypes keep their own UI. */
(() => {
  const imageAssets = {"assets/cases/digital-editor.jpg": {"src": "assets/cases/digital-editor.webp", "small": "assets/cases/digital-editor-480.webp", "width": 1440, "height": 960, "smallWidth": 480}, "assets/cases/digital-resources.jpg": {"src": "assets/cases/digital-resources.webp", "small": "assets/cases/digital-resources-480.webp", "width": 1440, "height": 960, "smallWidth": 480}, "assets/cases/plant-community.jpg": {"src": "assets/cases/plant-community.webp", "small": "assets/cases/plant-community-480.webp", "width": 397, "height": 856, "smallWidth": 397}, "assets/cases/plant-home.jpg": {"src": "assets/cases/plant-home.webp", "small": "assets/cases/plant-home-480.webp", "width": 397, "height": 856, "smallWidth": 397}, "assets/cases/plant-records.jpg": {"src": "assets/cases/plant-records.webp", "small": "assets/cases/plant-records-480.webp", "width": 397, "height": 856, "smallWidth": 397}, "assets/gtt/manager-map.jpg": {"src": "assets/gtt/manager-map.webp", "small": "assets/gtt/manager-map-480.webp", "width": 1600, "height": 920, "smallWidth": 480}, "assets/gtt/manager-polygon.jpg": {"src": "assets/gtt/manager-polygon.webp", "small": "assets/gtt/manager-polygon-480.webp", "width": 1554, "height": 1032, "smallWidth": 480}, "assets/gtt/officer-check.jpg": {"src": "assets/gtt/officer-check.webp", "small": "assets/gtt/officer-check-480.webp", "width": 570, "height": 1200, "smallWidth": 456}, "assets/gtt/system-dashboard.jpg": {"src": "assets/gtt/system-dashboard.webp", "small": "assets/gtt/system-dashboard-480.webp", "width": 1265, "height": 712, "smallWidth": 480}, "assets/gtt/user-map.jpg": {"src": "assets/gtt/user-map.webp", "small": "assets/gtt/user-map-480.webp", "width": 567, "height": 1200, "smallWidth": 454}, "assets/gtt/user-session.jpg": {"src": "assets/gtt/user-session.webp", "small": "assets/gtt/user-session-480.webp", "width": 597, "height": 1200, "smallWidth": 478}, "assets/home/digital-platform.jpg": {"src": "assets/home/digital-platform.webp", "small": "assets/home/digital-platform-480.webp", "width": 1265, "height": 712, "smallWidth": 480}, "assets/home/plant-collage.png": {"src": "assets/home/plant-collage.webp", "small": "assets/home/plant-collage-480.webp", "width": 1536, "height": 1024, "smallWidth": 480}, "assets/home/plantcare.jpg": {"src": "assets/home/plantcare.webp", "small": "assets/home/plantcare-480.webp", "width": 440, "height": 638, "smallWidth": 440}, "assets/home/profile-avatar.png": {"src": "assets/home/profile-avatar.webp", "small": "assets/home/profile-avatar-480.webp", "width": 500, "height": 491, "smallWidth": 480}};
  const image = (src, alt, mobile = false) => ({ ...imageAssets[src.split("?")[0]], alt, mobile });
  const plantHome = image('assets/cases/plant-home.jpg?v=phone2', 'Plantcare 植物首页，展示植物健康状态与植物列表', true);
  const userMap = image('assets/gtt/user-map.jpg', 'TPS 用户端地图与停车区域', true);
  const session = image('assets/gtt/user-session.jpg', 'TPS 车辆、停车时长与费用确认', true);
  const officer = image('assets/gtt/officer-check.jpg', '巡查员输入车牌并查看停车会话', true);
  const manager = image('assets/gtt/manager-map.jpg', 'TPS 管理端停车区域地图');
  const admin = image('assets/gtt/system-dashboard.jpg', 'Django 与 Unfold 系统管理后台');
  const digitalHome = image('assets/home/digital-platform.jpg', '数字人平台的播报项目工作空间');
  const records = image('assets/cases/plant-records.jpg?v=phone2', 'Plantcare 养护记录页面', true);
  const community = image('assets/cases/plant-community.jpg?v=phone2', 'Plantcare 社区交流页面', true);
  const resources = image('assets/cases/digital-resources.jpg', '数字人平台的形象、音色与背景资源');
  const editor = image('assets/cases/digital-editor.jpg', '数字人播报内容与资源配置界面');
  const data = {
    plant: {
      name: 'Plantcare 植物记录', category: '个人产品探索 / 移动应用', line: '让每次照顾，都成为生长的记录。',
      intro: '把植物档案、日常养护与成长变化放在一起，探索一种更容易持续的照护方式。',
      audience: '日常养植用户', scope: '植物 · 记录 · 社区 · 我的', status: '可交互原型 / 开发探索', hero: plantHome, demo: 'plantcare/?v=phone2', embed: 'plantcare/?v=phone2',
      whyTitle: '养护发生在今天，变化却要慢慢看。',
      why: '养植物的过程中，照顾与观察往往是零散发生的：浇过水、换了位置、拍了一张新叶，却不容易连成一份可回看的记录。Plantcare 从这个日常场景出发，希望把单次养护与长期变化连接起来。',
      note: '项目起点是个人观察与产品假设，尚未完成系统性用户调研。',
      problems: [ ['植物信息分散', '为每株植物建立独立档案，将照片与养护信息归到同一处。'], ['养护行为容易忘记', '用记录入口承接浇水、施肥、修剪等日常操作。'], ['变化难以回顾', '按时间回看记录，让一次行动与之后的变化关联起来。'] ],
      hub: '持续照护', hubSub: '围绕同一株植物',
      capabilities: [ ['植物', '建立与管理植物档案，进入单株植物详情。'], ['记录', '把养护行为和照片关联到植物，方便按时间回看。'], ['社区', '浏览、发布和交流植物养护经历。'], ['我的', '维护个人信息、设置与使用偏好。'] ],
      journeyTitle: '从认识一株植物，到持续照顾它。',
      steps: [ ['查看植物', '从植物首页了解当前档案与状态，进入对应植物。健康评分与建议在原型中为示例。', plantHome], ['记录养护', '把日常养护留在记录里，再回看不同日期的行动。', records], ['交流经验', '将自己的养护经历延伸到社区，浏览他人的分享。', community] ],
      highlightTitle: '把“做过了”变成“有记录”。',
      highlights: [ ['以植物组织信息', '植物档案是记录的归属，避免照片、养护行为与对象脱节。'], ['从首页进入照护', '植物状态、档案和建议集中展示，减少在多个入口间来回寻找。'], ['AI 作为辅助入口', '原型呈现识别与问答的交互路径；当前回复是模拟内容，不提供真实植物诊断。'] ],
      tech: [ ['交互原型', 'Figma Make / React'], ['应用开发探索', 'React Native / Expo'], ['数据与服务探索', 'Django'] ],
      delivery: '当前在线版本来自 Figma Make 导出的 React 交互原型，使用示例数据，不连接开发中的 App 后端。另有移动应用与 Django 开发版本，尚需完成页面还原、真机验收与正式发布。',
      next: '下一步重点验证添加植物、完成一次养护、回看历史这条路径是否顺手，以及用户能否持续使用。', nextId: 'gtt'
    },
    gtt: {
      name: 'TPS 智能停车系统', category: '课程项目 / 面向 GTT 停车场景', line: '一次停车，连接找位、核验与运营。',
      intro: '围绕车牌与停车会话，让停车用户、巡查人员和管理者在同一套服务流程中协作。',
      audience: '停车用户 · 巡查人员 · 管理者', scope: '用户端 · 巡查端 · 运营端 · 系统后台', status: '课程开发项目 / 多端模拟体验', hero: manager, demo: 'tps/', embed: 'tps/view.html?role=user',
      whyTitle: '让停车服务的每一步，都能在线衔接。',
      why: 'TPS 是面向意大利 GTT 停车场景开展的课程项目，并作为课程成果提交。项目关注停车服务中的数字化衔接：用户在哪里停车、停车是否仍然有效、管理者如何维护区域与价格。我们希望通过一套无纸票停车流程，让这些任务更加便捷。',
      note: '案例展示课程方案与开发成果，未将商业运营或实际收益作为已验证成果。',
      problems: [ ['找位与付费衔接不直观', '在地图选择区域后，继续选择车辆与时长，确认费用并启动停车。'], ['现场核验需要明确依据', '以车牌查询会话，分别呈现有效、宽限与过期等状态。'], ['区域配置与现场服务脱节', '将区域边界、车位、费率与会话管理放入同一业务体系。'] ],
      hub: '停车会话', hubSub: '车牌连接四个端',
      capabilities: [ ['停车用户', '查找区域、选择车辆、确认费用，启动、查看和延长停车会话。'], ['巡查人员', '开始班次、输入或识别车牌，核验状态并按规则记录违规。'], ['运营管理', '维护授权区域、车位与日夜费率，通过费用模拟查看配置结果。'], ['系统后台', '维护账号与城市权限、停车资源、会话、申诉与全局规则。'] ],
      journeyTitle: '跟随一次停车，看四个端如何接力。',
      steps: [ ['地图找位', '停车用户在地图中选择停车区域，查看位置与相关信息。', userMap], ['确认停车', '选择车辆和时长，查看费用与预计结束时间，再确认支付。', session], ['现场核验', '巡查人员按车牌查询同一次停车，判断当前会话状态。', officer], ['区域运营', '管理者维护停车区域、边界和费率，让用户端的停车信息有据可依。', manager], ['全局管理', '系统后台维护跨区域权限与全局规则，和区域运营职责区分。', admin] ],
      highlightTitle: '同一辆车，不同状态有不同反馈。',
      highlights: [ ['停车前看清费用', '调整停车时长时同步展示价格与结束时间，帮助用户在确认前理解本次停车。'], ['核验状态分开处理', '有效会话、宽限期、无有效会话与未注册车牌分别反馈，避免将所有异常等同于违规。'], ['地图也是管理工具', '通过多边形编辑停车边界；配置日夜或分段费率后，可用费用模拟器检查结果。'] ],
      tech: [ ['多端界面', 'Flutter'], ['接口与业务规则', 'Django / Django Admin / Unfold'], ['业务数据', 'PostgreSQL'] ],
      delivery: '当前在线体验保留原 Flutter 界面，以浏览器本地模拟接口替代到期的后端服务。停车资源参考项目备份；账号、车辆与会话使用虚构数据。示例地图默认以都灵理工大学主校区为中心，支付、识别与通知不调用真实服务。Django 后台提供独立的静态交互演示。',
      next: '后续接回服务端时，需验证跨端状态一致性、身份权限、支付回调和异常恢复。', nextId: 'digital'
    },
    digital: {
      name: '数字人管理平台', category: '平台产品 / 内容制作与资源协作', line: '从资源选择，到内容发布。',
      intro: '把数字人播报、问答应用、资源与组织权限放进同一个工作空间，让内容生产有清楚的路径。',
      audience: '内容使用者 · 组织管理员 · 系统管理员', scope: '播报 · 问答 · 资源 · 知识库 · 组织权限', status: '产品方案 / 可交互演示', hero: digitalHome, demo: 'digital/?v=studio2', embed: 'digital/?v=studio2',
      whyTitle: '有了数字人能力，还需要一个好用的工作空间。',
      why: '当一个平台同时服务内容制作与数字人问答，使用者需要组合形象、音色、背景和知识内容；管理者还要维护资源、成员与使用范围。项目基于既有平台与客户定制需求，梳理可复用的基础版本，让功能、资源依赖与角色差异在同一套流程中被理解。',
      note: '作品集使用虚构品牌与演示资源，页面展示产品方案与交互规则。',
      problems: [ ['功能多，任务路径不清楚', '围绕“选择资源—编辑内容—生成或发布”组织核心流程。'], ['资源之间存在依赖', '明确知识库与上线应用的引用关系，让删除操作提供可理解的反馈。'], ['角色与数据范围不同', '把功能权限与数据范围分开说明，区分员工、本组织和全局管理。'] ],
      hub: '内容工作空间', hubSub: '资源、任务与权限',
      capabilities: [ ['数字人播报', '选择形象、音色与背景，编辑内容并管理生成任务。'], ['数字人问答', '配置问答应用、关联知识库，查看应用与对话记录。'], ['资源与知识', '维护可用素材与知识内容，处理引用、发布与删除关系。'], ['组织与权限', '按角色提供功能入口，并限制组织、成员与数据范围。'] ],
      journeyTitle: '以一次播报任务，串起内容制作。',
      steps: [ ['选择资源', '从资源中选择合适的形象、音色与背景，作为内容配置的基础。', resources], ['编辑与配置', '填写播报内容，调整对应配置，形成可保存的任务。', editor], ['跟踪任务', '在项目工作空间查看草稿与生成状态，再进入结果处理。在线版本的生成过程为模拟。', digitalHome] ],
      highlightTitle: '好用的流程，也要有清楚的边界。',
      highlights: [ ['制作与管理各有入口', '将播报、问答和资源管理分开组织，让使用者先找到当前任务。'], ['角色决定可见范围', '员工使用内容功能；组织管理员管理本组织；系统管理员处理全局范围。原型用于表达规则，真实权限仍需服务端校验。'], ['删除先检查引用', '被上线问答应用使用的知识库不能直接删除，提示先处理关联；无上线引用时再二次确认。'] ],
      tech: [ ['产品表达', '功能方案 / 流程与规则'], ['交互演示', 'HTML / CSS / JavaScript'], ['演示状态', '浏览器本地存储'] ],
      delivery: '当前提供可交互的静态平台演示，支持播报任务、问答配置、资源与权限等流程；生成、问答与发布结果为模拟，不连接真实数字人服务。基础版正式开发上线与真实使用反馈尚待确认。',
      next: '后续应让使用者完成一次配置、生成、发布与返工任务，观察卡点；服务端需独立验证权限与资源依赖规则。', nextId: 'plant'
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
    <section class="story-hero"><div class="story-intro"><p class="story-category">${p.category}</p><h1>${p.name}</h1><p class="story-tagline">${p.line}</p><p class="story-summary">${p.intro}</p><a class="story-primary" href="${p.demo}" target="_blank" rel="noopener">在线体验 <span>↗</span></a><dl class="story-facts"><div><dt>服务对象</dt><dd>${p.audience}</dd></div><div><dt>产品范围</dt><dd>${p.scope}</dd></div><div><dt>当前形态</dt><dd>${p.status}</dd></div></dl></div><div class="hero-picture">${figure(p.hero,'',true)}</div></section>
    <nav class="story-nav" aria-label="项目详情目录">${sections.map(([id,label])=>`<a href="#${id}">${label}</a>`).join('')}</nav>
    <article class="story-body">
      <section id="why" class="story-section"><div class="section-heading"><p>为什么需要它</p><h2>${p.whyTitle}</h2></div><div class="section-copy"><p>${p.why}</p><p class="story-note">${p.note}</p></div></section>
      <section id="problems" class="story-section"><div class="section-heading"><p>解决什么问题</p><h2>从使用中的困难，找到产品的切入点。</h2></div><div class="problem-list">${p.problems.map(([a,b])=>`<div><h3>${a}</h3><span aria-hidden="true">→</span><p>${b}</p></div>`).join('')}</div></section>
      <section id="capabilities" class="story-section"><div class="section-heading"><p>产品能力</p><h2>${key==='gtt'?'四个端，围绕同一次停车协作。':key==='plant'?'四个入口，围绕日常养护展开。':'把内容任务与管理能力连接起来。'}</h2></div><div class="capability-layout"><div class="capability-orbit"><svg viewBox="0 0 500 400" aria-hidden="true"><ellipse cx="250" cy="200" rx="170" ry="125"/><path d="M250 75V325M80 200H420"/></svg><div class="capability-center"><strong>${p.hub}</strong><small>${p.hubSub}</small></div>${p.capabilities.map(([a],i)=>`<button type="button" class="orbit-node node-${i}" data-capability="${i}" aria-pressed="${i===0}">${a}</button>`).join('')}</div><div class="capability-detail" aria-live="polite"><span class="detail-mark">✦</span><h3 id="capability-title">${p.capabilities[0][0]}</h3><p id="capability-description">${p.capabilities[0][1]}</p><small>点击图中的节点，查看每一部分。</small></div></div></section>
      <section id="journey" class="story-section"><div class="section-heading"><p>如何使用</p><h2>${p.journeyTitle}</h2></div><div class="journey-steps" role="group" aria-label="选择流程步骤">${p.steps.map(([a],i)=>`<button type="button" data-step="${i}" aria-pressed="${i===0}"><span>${i+1}</span>${a}</button>`).join('')}</div><div class="journey-stage"><div id="journey-image">${figure(p.steps[0][2])}</div><div class="journey-explanation" aria-live="polite"><p id="journey-count">1 / ${p.steps.length}</p><h3 id="journey-title">${p.steps[0][0]}</h3><p id="journey-description">${p.steps[0][1]}</p><button type="button" id="next-step" class="text-action">下一步 →</button></div></div><p class="story-note">点击步骤切换实际界面，点击图片可放大查看。</p></section>
      <section id="highlights" class="story-section"><div class="section-heading"><p>功能与交互亮点</p><h2>${p.highlightTitle}</h2></div><div class="highlight-list">${p.highlights.map(([a,b])=>`<div><h3>${a}</h3><p>${b}</p></div>`).join('')}</div><div id="rule-demo" class="rule-demo"></div></section>
      <section id="implementation" class="story-section"><div class="section-heading"><p>如何实现</p><h2>让产品流程，落到可体验的界面。</h2></div><div class="tech-flow" aria-label="实现结构">${p.tech.map(([a,b])=>`<div><small>${a}</small><strong>${b}</strong></div>`).join('')}</div><details class="delivery-detail"><summary>当前演示范围与后续方向</summary><p>${p.delivery}</p><p>${p.next}</p></details><div class="try-section"><div><h3>现在，亲手试一下。</h3><p>加载现有原型，直接探索产品的完整交互。</p></div><div class="try-actions"><button type="button" class="story-primary" id="load-demo">在本页试用</button><a href="${p.demo}" target="_blank" rel="noopener">打开独立体验 ↗</a></div></div><div id="embedded-demo" class="embedded-demo" hidden></div></section>
    </article>
    <dialog class="image-dialog" aria-label="界面大图"><button type="button" id="close-image" aria-label="关闭大图">关闭 ×</button><img alt=""></dialog>`;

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
    const frame=document.createElement('iframe');frame.src=p.embed;frame.title=p.name+'完整交互原型';frame.loading='lazy';container.append(frame);e.currentTarget.textContent='收起试用';
  });

  const demo=document.querySelector('#rule-demo');
  if(key==='plant') {
    demo.innerHTML='<div class="rule-heading"><h3>试试：留下一次养护记录</h3><small>此处是独立的交互说明，刷新后重置。</small></div><div class="care-actions"><button type="button" data-care="浇水">＋ 记录浇水</button><button type="button" data-care="施肥">＋ 记录施肥</button><button type="button" data-care="修剪">＋ 记录修剪</button></div><ol class="care-timeline" aria-live="polite"><li class="empty-record">还没有记录，选择一个养护动作。</li></ol><button type="button" class="text-action" id="reset-records">重新体验 ↺</button>';
    demo.querySelectorAll('[data-care]').forEach(b=>b.addEventListener('click',()=>{demo.querySelector('.empty-record')?.remove();const li=document.createElement('li');li.textContent=`绿萝 · 已记录${b.dataset.care}`;demo.querySelector('ol').prepend(li);if(demo.querySelectorAll('li').length>5)demo.querySelector('ol').lastElementChild.remove();}));
    demo.querySelector('#reset-records').addEventListener('click',()=>{demo.querySelector('ol').innerHTML='<li class="empty-record">还没有记录，选择一个养护动作。</li>';});
  } else if(key==='gtt') {
    const states=[['有效会话','可以正常停车','展示当前会话与结束时间，现场核对车辆状态。'],['宽限期','先区分宽限状态','与无有效会话区分，避免直接合并为违规。'],['无有效会话','进入规则判断','已注册车辆可按当前条件进入违规记录流程。'],['未注册车牌','提示未找到车辆','当前演示不允许直接为未注册车牌开单。']];
    demo.innerHTML=`<div class="rule-heading"><h3>试试：切换车辆的核验状态</h3><small>以下为状态规则说明，不发起真实查询或罚单。</small></div><div class="rule-switch">${states.map(([a],i)=>`<button type="button" data-state="${i}" aria-pressed="${i===0}">${a}</button>`).join('')}</div><div class="rule-result" aria-live="polite"><span class="state-dot"></span><div><h4 id="state-title">${states[0][1]}</h4><p id="state-description">${states[0][2]}</p></div></div>`;
    demo.querySelectorAll('[data-state]').forEach(b=>b.addEventListener('click',()=>{const i=Number(b.dataset.state);demo.querySelectorAll('[data-state]').forEach(n=>n.setAttribute('aria-pressed',String(n===b)));demo.querySelector('#state-title').textContent=states[i][1];demo.querySelector('#state-description').textContent=states[i][2];demo.querySelector('.rule-result').dataset.state=String(i);}));
  } else {
    demo.innerHTML='<div class="rule-heading"><h3>试试：知识库正在被使用时，能否删除？</h3><small>这里只演示引用检查，不修改完整平台中的数据。</small></div><label class="reference-toggle"><input type="checkbox" id="has-reference" checked> 已上线问答应用正在引用这个知识库</label><div class="library-row"><div><strong>产品服务知识库</strong><small id="reference-status">被“服务助手”引用</small></div><button type="button" id="delete-library">删除知识库</button></div><p id="library-feedback" class="library-feedback" aria-live="polite">试着删除，观察不同引用状态下的反馈。</p><button type="button" id="reset-library" class="text-action">恢复示例 ↺</button>';
    let pending=false,deleted=false;
    const feedback=demo.querySelector('#library-feedback'),button=demo.querySelector('#delete-library');
    demo.querySelector('#has-reference').addEventListener('change',e=>{pending=false;button.textContent='删除知识库';demo.querySelector('#reference-status').textContent=e.target.checked?'被“服务助手”引用':'没有上线应用引用';feedback.textContent='引用状态已切换，可以再次尝试删除。';});
    button.addEventListener('click',()=>{if(deleted)return;if(demo.querySelector('#has-reference').checked){feedback.textContent='暂时无法删除：已上线的“服务助手”正在引用，请先解除关联。';return;}if(!pending){pending=true;button.textContent='确认删除';feedback.textContent='没有上线应用引用。请再次点击“确认删除”，或切换引用状态取消。';return;}deleted=true;button.disabled=true;demo.querySelector('#has-reference').disabled=true;demo.querySelector('#reference-status').textContent='示例知识库已删除';feedback.textContent='已删除这条演示记录，可点击“恢复示例”重新体验。';});
    demo.querySelector('#reset-library').addEventListener('click',()=>{pending=false;deleted=false;button.disabled=false;button.textContent='删除知识库';demo.querySelector('#has-reference').disabled=false;demo.querySelector('#has-reference').checked=true;demo.querySelector('#reference-status').textContent='被“服务助手”引用';feedback.textContent='试着删除，观察不同引用状态下的反馈。';});
  }
  const observer=new IntersectionObserver(entries=>{entries.forEach(e=>{if(!e.isIntersecting)return;document.querySelectorAll('.story-nav a').forEach(a=>{if(a.hash==='#'+e.target.id)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});});},{rootMargin:'-12% 0px -65% 0px'});
  document.querySelectorAll('.story-section').forEach(s=>observer.observe(s));
})();
