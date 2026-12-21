const $ = selector => document.querySelector(selector);
const modal = $('#modal');
const repo = 'https://github.com/AsherSu/kongdesktop';
const tag = 'v1.0.2';
const releases = `${repo}/releases`;
const files = `${releases}/download/${tag}/`;
const state = {english:location.search.includes('lang=en'), light:false, layout:0};
const pluginRepo='https://github.com/AsherSu/kongdesktop-plugins';
const pluginTag='v1.0.0';
const pluginSlugs={tree:'noel',holo:'pika-volt',monitor:'system-monitor',docker:'docker-harbor',fireworks:'fireworks-atlas'};
const pluginAsset=key=>`${pluginRepo}/releases/download/${pluginTag}/${pluginSlugs[key]}.kong`;
const pluginSource=key=>`${pluginRepo}/tree/${pluginTag}/plugins/${pluginSlugs[key]}`;
const t = (zh,en) => state.english ? en : zh;
const paths = {
  download:'M12 3v12m-5-5 5 5 5-5M3 15v3a3 3 0 0 0 3 3h12a3 3 0 0 0 3-3v-3',
  globe:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M3 12h18M12 3a14 14 0 0 0 0 18 14 14 0 0 0 0-18',
  github:'M9 22v-3.5c-4 .9-4-1.6-5.5-2.2M15 22v-4a3.5 3.5 0 0 0-1-2.6c3.4-.4 7-1.7 7-7.5a5 5 0 0 0-1.5-3.5 5 5 0 0 0-.1-3.4S18.2.6 15.5 2.4a13 13 0 0 0-7 0C5.8.6 4.6 1 4.6 1a5 5 0 0 0-.1 3.4A5 5 0 0 0 3 8c0 5.7 3.6 7 7 7.5A3.5 3.5 0 0 0 9 18',
  moon:'M20 14A9 9 0 0 1 10 3a9 9 0 1 0 10 11Z',
  sun:'M17 12a5 5 0 1 0-10 0 5 5 0 1 0 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1',
  menu:'M4 6h16M4 12h16M4 18h16',close:'M5 5l14 14M19 5 5 19',
  tiles:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  star:'m9 3 2.4 6.6L18 12l-6.6 2.4L9 21l-2.4-6.6L1 12l5.6-2.4ZM19 2v6m-3-3h6',
  copy:'M9 9h12v12H9zM5 15H3V3h12v2', expand:'M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6',
  screen:'M2 4h20v13H2zM12 17v4m-5 0h10'
};
const icon = name => `<svg class="icon" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[name]}"/></svg>`;
const logo = '<img src="assets/logo.png" alt="">';
const onGuide = document.body.id === 'plugin-guide';
const brand = `<a class="brand" href="#home">${logo}Kongdesktop</a>`;
const link = (url,text) => `<a href="${url}" target="_blank" rel="noopener">${text}</a>`;
const download = () => `<button class="primary" data-action="download">${icon('download')}${t('免费下载','Free download')}</button>`;
const group = (name,labels,selected,icons=[]) => labels.map((label,i)=>`<button data-action="${name}" data-i="${i}" aria-pressed="${i===selected}" aria-label="${label}">${icons[i]?icon(icons[i]):''}<span>${label}</span></button>`).join('');
function layouts(){return [t('桌面全景','Overview'),t('工作桌面','Work'),t('音乐与时钟','Music & time')]}
function windowContent(){
  const {scene} = desktopParts(t);
  const captions = [t('将天气、日历和待办放在手边，为壁纸留出空间。','Keep weather, dates and tasks close without covering your wallpaper.'),t('把日程和系统状态放在一起，工作时抬眼就能看见。','See your tasks and system activity side by side.'),t('只留下唱片和时间，专心听完一张专辑。','Just a record and a clock while you listen.')];
  return `<div class="titlebar">${logo}<b>Kongdesktop</b> · ${layouts()[state.layout]}
    <div class="switch">${group('theme',[t('深色','Dark'),t('浅色','Light')],Number(state.light),['moon','sun'])}</div>
    <span class="frame-icons" aria-hidden="true">─　□　✕</span></div>
    <button class="full-preview" data-action="zoom" aria-label="${t('放大桌面预览','Enlarge desktop preview')}">${scene(state.layout,state.light)}</button>
    <div class="under"><div class="switch">${group('layout',layouts(),state.layout,['star','screen','tiles'])}</div><span>${captions[state.layout]}</span></div>`;
}
function hero(){
  const notes=[t('适用于 Windows 10 和 Windows 11','Windows 10 and 11'),t('支持自然语言定制','Natural language prompts'),'Widget SDK',t('免费开源','Free and open source')];
  return `<section id="home"><div class="intro"><h1>${t('一句话定制<wbr>私人桌面组件','Personal desktop widgets<br>in one sentence')}</h1>
    <p>${t('向编程助手描述你的想法，用 Kongdesktop Widget SDK 定制时钟、天气和音乐组件。','Describe your ideal widget to a coding assistant. With the Kongdesktop Widget SDK, turn your idea into a clock, weather panel or music player.')}</p>
    <div class="actions">${download()}<a class="secondary" href="#features">${t('了解功能','Explore features')}</a></div>
    <div class="notes">${notes.map(n=>`<span>${n}</span>`).join('')}</div>
    <a class="meta" href="${releases}/tag/${tag}" target="_blank" rel="noopener">Kongdesktop ${tag}　·　Windows x64　·　Widget SDK 1.0.0</a></div>
    <div class="window">${windowContent()}</div></section>`;
}
function treePrompt(){
  return t(`创建一棵具有电影级光影效果的高级黑金圣诞树。

使用大量金色微粒、金属球体、红色宝石、镜面立方体和细碎星尘构建立体圣诞树。

采用香槟金、祖母绿、酒红色配色，搭配柔和的金色泛光和真实金属反射。

数条金色光丝围绕树身缓慢螺旋流动，顶部是一颗璀璨的立体黄金五角星，周围不断散发细小的金色火花。

圣诞树整体优雅缓慢旋转，灯光具有随机呼吸感，金色尘埃在空气中自然漂浮。

整体呈现奢侈品圣诞橱窗的视觉质感，精致、克制、华丽、富有空间层次。

使用kong-widget目录下的skill 生成桌面组件`,
    `Create an elegant black and gold Christmas tree with cinematic lighting.

Build a three-dimensional tree from gold particles, metallic baubles, red gems, mirrored cubes and fine stardust.

Use champagne gold, emerald green and burgundy with soft golden bloom and realistic metallic reflections.

Wind several fine golden ribbons of light around the tree in slow spirals. Crown it with a brilliant three-dimensional gold star that emits tiny golden sparks.

Rotate the tree slowly. Let the lights pulse independently and flecks of gold drift through the air.

Give it the depth and understated glamour of a luxury holiday window display.

Use the skill in the kong-widget folder to generate a desktop widget.`);
}
function demo(){
  return `<div class="tree-intro"><span class="label">${icon('star')} ${t('AI 小组件','AI widgets')}</span>
    <h3>${t('金辉圣诞树','Golden Christmas tree')}</h3>
    <p>${t('53,200 颗金色微粒勾勒出树形。树身缓缓转动，金色光丝从宝石和镜面方块之间穿过。','53,200 golden particles trace a rotating tree. Ribbons of light weave between gemstones and mirrored cubes.')}</p>
    <div class="prompt"><div class="prompt-head"><b>${t('生成提示词','Creation prompt')}</b><button data-action="copy" aria-live="polite">${icon('copy')}${t('复制完整提示词','Copy full prompt')}</button></div><span>${treePrompt()}</span></div>
    <div class="tree-actions"><a class="primary" href="${pluginAsset('tree')}">${icon('download')}${t('下载组件','Download')} .kong</a>${link(pluginSource('tree'),t('查看源码','View source')+' ↗')}</div>
    </div><button class="tree-demo" data-action="zoom" aria-label="${t('放大圣诞树动态预览','Enlarge animated tree preview')}"><img src="examples/tree-motion.webp" alt="${t('金辉圣诞树动态预览','Golden Christmas tree in motion')}"></button>`;
}
function guide(){
  const steps=[['create',t('用编程助手制作组件','Create with a coding assistant'),t('解压 Widget SDK，在编程助手中打开这个文件夹。描述你需要的组件，预览满意后，让助手打包成 .kong 文件。','Unzip the SDK and open the folder in your coding assistant. Describe your widget, preview it and ask the assistant to export a .kong file.'),files+'KongdesktopWidgetSDK-1.0.0.zip',t('下载 Widget SDK','Download Widget SDK')],['install',t('把组件放到桌面','Add it to your desktop'),t('打开 Kongdesktop 插件中心，选择「安装本地插件」，导入 .kong 文件。在「已安装」中点击「添加到桌面」。','Choose Install local plugin in the Kongdesktop Plugin Center and import your .kong file. Select Add to desktop under Installed.'),repo+'#readme',t('查看完整教程','Open the full guide')]];
  return `<section class="band" id="features"><div class="wrap"><span class="label">${t('组件定制','Custom widgets')}</span><h2>${t('从一句话到一个桌面组件','From a sentence to a widget')}</h2><p>${t('这棵圣诞树由文字描述生成。复制提示词，在 Widget SDK 目录中交给编程助手，试试换一套配色。','This tree started with a text prompt. Copy it into a coding assistant with the Widget SDK folder open and try a new color palette.')}</p>
    <div class="panel demo">${demo()}</div><div class="two">${steps.map(([src,title,desc,url,cta],i)=>`<article class="panel"><span class="label">0${i+1}　${i?'Kongdesktop':'Widget SDK'}</span><h3>${title}</h3><p>${desc}</p>${link(url,cta+' ↗')}<button class="screenshot" data-action="zoom"><img src="assets/${src}.webp" alt="${title}"></button></article>`).join('')}</div></div></section>`;
}
function gallery(){
  const cards=[['todo','TODO',t('待办','Tasks'),t('用清单列出今天的安排，按计划逐项完成。','See today’s plans and check off tasks as you go.')],['calendar','CALENDAR',t('日历','Calendar'),t('用一枚亮色圆点标出今天，整月日期一目了然。','See the whole month with a bright accent on today.')],['music','MEDIA',t('音乐','Music'),t('让封面变成一张唱片，跟随当前曲目切换。','Turn the current album cover into a vinyl record.')],['weather','WEATHER',t('天气','Weather'),t('把气温和逐小时预报放在一起，出门前看一眼。','Check the temperature and hourly outlook before you head out.')],['clock','TIME',t('时钟','Clock'),t('用喜欢的风景衬托时间，让日期和星期紧随其后。','Set the time and date against a favorite landscape.')],['performance','SYSTEM',t('系统监测','Performance'),t('同时查看处理器、内存、显卡使用率和网络速度。','Track CPU, RAM, GPU usage and network speeds together.')]];
  return `<section class="band" id="widgets"><div class="wrap"><span class="label">${t('小组件','Widgets')}</span><h2>${t('常用信息，一目了然','Your day at a glance')}</h2><p>${t('六种桌面组件设计示例，点击即可放大预览。','Explore six sample widget designs. Select a preview to enlarge it.')}</p>
    <div class="cards">${cards.map(([key,en,title,desc])=>`<button class="panel card" data-action="zoom"><div class="sample" aria-hidden="true">${desktopParts(t).widget(key)}<span class="zoom-tag">${icon('expand')}${t('点击放大预览','Enlarge')}</span></div><small>${en}</small><h3>${title}</h3><p>${desc}</p></button>`).join('')}</div></div></section>`;
}
function bottom(){
  const faq=[
    [t('需要会写代码吗？','Do I need to code?'),t('可以直接用自然语言描述需求。用 Codex 等编程助手打开解压后的 Widget SDK，让它编写、预览并打包组件。制作组件需要 Node.js 22.13 或更高版本。','Describe your idea in plain language. Open the unzipped Widget SDK in a coding assistant such as Codex to create, preview and package the widget. Creation requires Node.js 22.13 or later.')],
    [t('只安装桌面组件，也需要 SDK 吗？','Do I need the SDK to install widgets?'),t('不用。安装 Kongdesktop 客户端，进入插件中心，选择「安装本地插件」即可导入已有的 .kong 文件。','No. Import an existing .kong file with Install local plugin in the Kongdesktop Plugin Center.')],
    [t('组件可以读取哪些数据？','What data is available?'),t('Widget SDK 支持 CPU、内存、GPU、网络、媒体播放、天气、日历和 Docker 数据。读取数据需要相应权限。','The SDK supports CPU, memory, GPU, network, media playback, weather, calendar and Docker data with the appropriate permissions.')],
    [t('支持哪些 Windows 版本？','Which Windows versions are supported?'),t('支持 Windows 10 和 11 的 x64 版本。部分个性化材质需要 Windows 11 25H2 或更高版本。','Windows 10 and 11 on x64. Some visual materials require Windows 11 25H2 or later.')]
  ];
  return `<section id="help" class="band"><div class="wrap">
    <div class="panel tech"><span class="label">${t('桌面与开发','Desktop & development')}</span>
    <h2>${t('让组件融入你的 Windows 桌面','Make widgets part of your desktop')}</h2>
    <p>${t('搭配壁纸、Dock 和灵动岛使用，按自己的习惯安排桌面。','Arrange your widgets alongside wallpapers, the Dock and Dynamic Island.')}</p>
    <div class="specs">${[['.kong',t('本地组件包','Local widgets')],['C++ · Rust',t('原生客户端与渲染引擎','Client and rendering engine')],['8',t('类 SDK 数据源','SDK data sources')],['x64','Windows 10 / 11']].map(([key,val])=>`<div><b>${key}</b>${val}</div>`).join('')}</div></div>
    <div class="faq"><span class="label">${t('帮助与支持','Support')}</span><h2>${t('常见问题','Frequently asked questions')}</h2><div class="panel">${faq.map(([q,a],i)=>`<details ${i?'':'open'}><summary>${q}</summary><p>${a}</p></details>`).join('')}</div></div>
    <div class="panel cta"><h2>${t('开始使用 Kongdesktop','Get started with Kongdesktop')}</h2><p>${t('从一句话开始，做出你的第一个桌面组件。','Make your first widget in your own words.')}</p><div class="actions">${download()}<a class="secondary" target="_blank" rel="noopener" href="${releases}">${t('查看更新日志','Release notes')}</a></div></div>
    </div></section>
    <footer><div class="wrap"><div>${brand}<p>${t('适用于 Windows 的桌面美化与组件工具。','Desktop customization and widgets for Windows.')}</p>© 2026 Kongdesktop</div>
    <div><b>${t('产品','Product')}</b><a href="#features">${t('组件定制','Customization')}</a><a href="#widgets">${t('组件展示','Widgets')}</a><button data-action="download">${t('下载','Download')}</button></div>
    <div><b>${t('支持','Support')}</b><a href="#help">${t('常见问题','FAQ')}</a>${link(repo+'#readme',t('使用指南','Guide'))}${link(repo+'/issues',t('用户反馈','Feedback'))}</div>
    <div><b>${t('开源','Open source')}</b>${link(repo,'GitHub')}${link(repo+'/tree/main/kong-plugin-sdk','Widget SDK')}${link(repo+'/blob/main/LICENSE','AGPL-3.0')}</div></div></footer>`;
}
function render(){
  document.documentElement.lang=t('zh-CN','en');
  document.title='Kongdesktop · '+(onGuide?t('插件指南','Plugin guide'):t('一句话定制私人桌面组件','Personal desktop widgets in one sentence'));
  const query=t('','?lang=en');
  const home=onGuide?'index.html'+query:'';
  const language=`<button class="lang" data-action="lang">${icon('globe')}${t('EN','中文')}</button>`;
  $('#site').innerHTML=`<header><div class="wrap">${brand}
    <nav><a href="${home}#home">${t('首页','Home')}</a><a href="guide.html${query}" ${onGuide?'class="active" aria-current="page"':''}>${t('插件指南','Plugin guide')}</a>${link(releases,t('版本','Releases'))}<a href="${home}#help">${t('帮助','Help')}</a>${link(repo+'/issues',t('反馈','Feedback'))}${language}</nav>
    <div class="tools"><a class="git" href="${repo}" target="_blank" rel="noopener" aria-label="GitHub">${icon('github')}</a>${language}
    <button class="primary" data-action="download">${icon('download')}${t('下载','Download')}</button>
    <button data-action="menu" aria-label="${t('菜单','Menu')}" aria-expanded="false">${icon('menu')}</button></div></div></header>
    <main>${onGuide?pluginGuide():hero()+guide()+gallery()+bottom()}</main>`;
  if(onGuide){
    $('.brand').href=home+'#home';
    mountFireworks();
  }
  updateHeader();
}
function updateHeader(){
  $('header').classList.toggle('scrolled',scrollY>24);
  if(onGuide){highlightSection();return}
  const help=$('#help').getBoundingClientRect().top<100;
  $('nav a[href="#home"]').classList.toggle('active',!help);
  $('nav a[href="#help"]').classList.toggle('active',help);
}
function popup(content,kind,title){
  modal.className=kind;
  modal.setAttribute('aria-label',title);
  modal.innerHTML=`<button class="close" aria-label="${t('关闭','Close')}" data-action="close">${icon('close')}</button>${content}`;
  modal.showModal();
}
function downloads(){
  const options=[
    [t('Windows EXE 版本','Windows EXE version'),'KongdesktopSetup-1.0.0.exe','EXE · 68.0 MB'],
    [t('Windows ZIP 版本','Windows ZIP version'),'Kongdesktop-1.0.0-win-x64.zip','ZIP · 108.3 MB'],
    ['Widget SDK','KongdesktopWidgetSDK-1.0.0.zip','ZIP · 6.7 MB']
  ];
  popup(`<h3>${t('下载 Kongdesktop','Download Kongdesktop')}</h3><p>${tag}　·　Windows 10 / 11 x64</p>
    ${options.map(([name,file,size])=>`<a class="package" href="${files+file}">${icon('download')}${name}<small>${size}</small></a>`).join('')}
    <p>${t('此版本为未签名构建。EXE 和 ZIP 版本均内置 mpv 动态壁纸播放器及依赖。ZIP 版本需要 WebView2 Runtime。','Unsigned release. Both EXE and ZIP versions include the mpv live wallpaper player and its dependencies. The ZIP version requires WebView2 Runtime.')}</p>
    ${link(releases+'/tag/'+tag,t('发布说明','Release notes'))}　${link(files+'SHA256SUMS.txt','SHA256SUMS')}`,'downloads',t('下载','Download'));
}
function menu(open){
  $('nav').classList.toggle('open',open);
  $('[data-action="menu"]').setAttribute('aria-expanded',String(open));
}
document.addEventListener('click',async event=>{
  const button=event.target.closest('[data-action]');
  if(event.target===modal) modal.close();
  if(button?.dataset.action!=='menu') menu(false);
  if(!button) return;
  const {action,i}=button.dataset;
  switch(action){
    case 'menu': menu(!$('nav').classList.contains('open')); break;
    case 'lang': state.english=!state.english; render(); break;
    case 'download': downloads(); break;
    case 'close': modal.close(); break;
    case 'zoom': {
      const element=button.firstElementChild;
      const kind=element.matches('.sample')?'square':element.matches('img')?'photo':'wide';
      popup(element.outerHTML,kind,t('放大预览','Enlarged preview')); break;
    }
    case 'layout': case 'theme': {
      if(action==='theme') state.light=Boolean(+i);
      else state.layout=+i;
      $('.window').innerHTML=windowContent();
      $(`[data-action="${action}"][data-i="${i}"]`).focus({preventScroll:true});
      break;
    }
    case 'copy': {
      const original=button.innerHTML;
      try{
        await navigator.clipboard.writeText(treePrompt());
        button.textContent=t('已复制','Copied');
      }catch{
        const range=document.createRange();
        range.selectNodeContents($('.prompt span'));
        const selection=getSelection();
        selection.removeAllRanges();selection.addRange(range);
        button.textContent=t('已选中，请手动复制','Selected. Copy manually');
      }
      button.disabled=true;
      setTimeout(()=>{button.innerHTML=original;button.disabled=false},2000);
    }
  }
});
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
window.addEventListener('scroll',updateHeader,{passive:true});
render();
