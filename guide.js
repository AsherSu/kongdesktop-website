// Fields and permissions match schema/fields.md in Widget SDK 1.0.0.
function dataSources() {
  const rows = [
    ['CPU','cpu','system.cpu.read',t('处理器使用率','Processor usage'),'usage (%)'],
    [t('内存','Memory'),'memory','system.memory.read',t('内存使用率、已用和总容量','Usage, used and total memory'),'usage (%) · usedBytes · totalBytes'],
    ['GPU','gpu','system.gpu.read',t('显卡使用率','GPU usage'),'usage (%)'],
    [t('网络','Network'),'network','system.network.read',t('实时下载和上传速度，单位为字节每秒','Download and upload rates in bytes per second'),'downloadBytesPerSecond · uploadBytesPerSecond'],
    [t('媒体播放','Media'),'media','media.read',t('曲名、艺人、播放状态和封面句柄','Title, artist, playback status and cover handle'),'title · artist · playing · cover'],
    [t('天气','Weather'),'weather','weather.read',t('气温、天气状况、湿度、城市、来源、更新时间、昼夜和过期状态','Temperature, conditions, humidity, city, source, update time, day and freshness'),'temperature (°C) · condition · humidity (%) · cityName · source · updatedAt (UTC ms) · isDay · stale'],
    [t('日历','Calendar'),'calendar','calendar.read',t('日期和星期，周一为 1，周日为 7','Date and weekday, Monday 1 through Sunday 7'),'date (YYYY-MM-DD) · weekday (1–7)'],
    ['Docker','docker','docker.read',t('容器快照，包含名称、运行状态和端口等信息','Container snapshot including names, status and ports'),'snapshot (JSON)']
  ];
  return `<div class="sources">${rows.map(([name,key,permission,desc,fields])=>`<details>
    <summary><b>${name}</b><code>kong.${key}</code><code>${permission}</code></summary>
    <div><p>${desc}</p><code>${fields}</code></div></details>`).join('')}</div>`;
}
function snippet(title,text){
  const escaped=text.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
  return `<div class="snippet"><div><span>${title}</span><button data-clip>${icon('copy')} ${t('复制','Copy')}</button></div><pre><code>${escaped}</code></pre></div>`;
}
function syntax(){
  const manifest=`{
  "apiVersion": 2,
  "id": "dev.local.cpu-meter",
  "name": "CPU Meter",
  "version": "1.0.0",
  "kind": "widget",
  "entry": "widget.tsx",
  "permissions": ["system.cpu.read"]
}`;
  const widget=`import { widget, kong } from '@kong/widget'

export default widget({ size: [240, 120] }, () => {
  const load = kong.cpu.usage
  return <panel class="p-3 gap-2 rounded-xl bg-[#142232]">
    <text class="h-8">CPU {load == null ? '—' : Math.round(load) + '%'}</text>
    <bar class="h-5" id="load" bind="cpu" />
  </panel>
})`;
  const commands=String.raw`npm ci
node cli.mjs check .\cpu-meter --layout
node cli.mjs preview .\cpu-meter
node cli.mjs pack .\cpu-meter --out .\cpu-meter.kong`;
  return `<p>${t('用一个 CPU 仪表认识插件结构。解压 Widget SDK，在包含 cli.mjs 的目录中新建 cpu-meter 文件夹，把下面两个文件放进去。','Build a CPU meter. Unzip the SDK and create a cpu-meter folder beside cli.mjs. Save both files below in that folder.')}</p>
    <h3>${t('声明插件信息和权限','Declare the plugin and its permissions')}</h3>
    <p>${t('manifest.json 中的 id 是插件的唯一标识，entry 指向入口文件，permissions 列出它要读取的数据权限。','In manifest.json, id identifies the plugin, entry points to its source file, and permissions lists the data access it needs.')}</p>
    ${snippet('manifest.json',manifest)}
    <h3>${t('用 TSX 编写界面','Write the interface in TSX')}</h3>
    <p>${t('widget() 的第一个参数设置初始宽高，第二个参数返回界面。panel 纵向排列子元素，text 显示数值，bar 通过 bind 跟随 CPU 读数变化。','The first argument to widget() defines its initial size. The second returns the interface. A panel stacks its children, text shows the value, and bind updates the bar with CPU usage.')}</p>
    ${snippet('widget.tsx',widget)}
    <p>${t('花括号内可以写表达式。这里用横线表示暂时读不到数据，避免把缺失值显示成 0%。要添加点击交互，可以用 useState 保存状态，再用 onPress 更新它。','Braces contain expressions. A dash indicates missing data so it never looks like 0% load. For click interactions, store state with useState and update it in onPress.')}</p>
    <h3>${t('检查、预览与打包','Check, preview and package')}</h3>
    <p>${t('在 Windows x64 上安装 Node.js 22.13 或更高版本。在 SDK 根目录打开 PowerShell，依次执行下列命令。关闭预览窗口后继续打包。','Install Node.js 22.13 or later on Windows x64. Open PowerShell in the SDK root. Run these commands in order, closing the preview window before packaging.')}</p>
    ${snippet('PowerShell',commands)}
    <p>${t('打开 Kongdesktop → 插件中心 → 安装本地插件，选择生成的 cpu-meter.kong。然后在「已安装」中点击「添加到桌面」。','Open Kongdesktop → Plugin Center → Install local plugin. Choose cpu-meter.kong, then select Add to desktop under Installed.')}</p>`;
}
function naturalLanguageGuide(){
  const prompt=t(
    '请阅读 kong-widget/SKILL.md，帮我做一个叫「金辉圣诞树」的桌面组件。用金色粒子勾勒树身，让树缓慢旋转，树顶的五角星轻轻闪烁。请检查布局，打包成 golden-tree.kong，并告诉我文件的完整路径。',
    'Read kong-widget/SKILL.md and create a desktop widget named Golden Christmas Tree. Shape the tree with golden particles, rotate it slowly and make the star at the top twinkle. Check the layout, package it as golden-tree.kong and give me the full file path.'
  );
  return `<ol class="creation-steps">
    <li><h3>${t('下载 SDK','Download the SDK')}</h3>
      <p><a href="${files}KongdesktopWidgetSDK-1.0.0.zip">${icon('download')} ${t('下载 Widget SDK','Download Widget SDK')}</a>${t(' 并解压。请使用 Windows x64，确保已安装 Node.js 22.13 或更高版本。',' and unzip it on Windows x64. Make sure Node.js 22.13 or later is installed.')}</p></li>
    <li><h3>${t('将 SDK 设为工作目录','Set the SDK as your working directory')}</h3>
      <p>${t('在 Codex 等编程助手中打开解压后的文件夹，选择能直接看到 <code>cli.mjs</code> 和 <code>kong-widget</code> 的那一层。首次使用时，让助手在这里运行 <code>npm ci</code> 安装依赖。','Open the extracted folder in a coding assistant such as Codex. Choose the folder containing both <code>cli.mjs</code> and <code>kong-widget</code>. On first use, ask the assistant to run <code>npm ci</code> there to install dependencies.')}</p></li>
    <li><h3>${t('编写提示词','Write a prompt')}</h3>
      <p>${t('告诉助手你想做什么组件、它长什么样、如何动起来。可以先复制下面的提示词，把金色换成自己喜欢的颜色。','Describe the widget, its appearance and how it should move. Try copying this prompt and replacing gold with your favorite color.')}</p>
      ${snippet(t('示例提示词 · 金辉圣诞树','Sample prompt · Golden Christmas Tree'),prompt)}
      <a href="#tree">${t('查看完整提示词和动态预览','See the full prompt and animated preview')} ↓</a></li>
    <li><h3>${t('获取 .kong 文件','Find the .kong file')}</h3>
      <p>${t('打包完成后，按助手给出的路径找到 <code>golden-tree.kong</code>。这是可以直接安装的组件包，无需解压。','Follow the path the assistant provides to find <code>golden-tree.kong</code>. It’s ready to install. Leave the package intact.')}</p></li>
    <li><h3>${t('加载插件','Load the plugin')}</h3>
      <p>${t('打开 Kongdesktop，进入「插件中心」，点击右上角的「＋ 安装本地插件」，选择刚生成的 <code>golden-tree.kong</code>。','Open Plugins in Kongdesktop, click “＋ Install local plugin” at the top right and select <code>golden-tree.kong</code>.')}</p></li>
    <li><h3>${t('添加到桌面','Add to desktop')}</h3>
      <p>${t('在「已安装」列表中找到「金辉圣诞树」，点击右侧的「添加到桌面」，再把圣诞树拖到喜欢的位置。','Find Golden Christmas Tree under Installed, click “Add to desktop” on the right and drag the tree into place.')}</p></li>
  </ol>`;
}
function guideExamples(){return [
  ['holo',t('皮卡丘闪卡组件','Pikachu holo card'),t('从无到有','From scratch'),null,null,t(
    '用这张皮卡丘图片，借助 holo-card-studio 做一张有立体感的电光全息闪卡，生成 Kongdesktop 桌面组件。鼠标移开时，卡片自动轻轻摆动，彩虹高光扫过卡面。鼠标移入时，卡片跟随指针转动，点击可以翻面。请打包成 .kong 文件。',
    'Use this Pikachu image and holo-card-studio to create a 3D-looking electric holo card for Kongdesktop. Let the card tilt gently with rainbow reflections when idle. Make it follow the pointer on hover and flip on click. Package it as a .kong file.'
  ),holoReference],
  ['monitor',t('系统检测组件','System monitor'),t('一键复刻','Recreate from an image'),null,null,
    t('使用 kong-widget 的 skill，生成和这张图片一样的系统检测组件。','Use the kong-widget skill to create a system monitor widget matching this image.'),monitorReference],
  ['docker',t('Docker · 夜港','Docker · Night Harbor')],
  ['fireworks',t('夜空图鉴 · 烟花','Fireworks, Mapped'),t('一键复刻','Recreate from an image'),null,null,
    t('用 kong-widget 按这张图做一个烟花组件，保留原图的标题、刻度和夜景。点击分界线上方，烟花从地平线升到点击处绽放。支持连续点击，带拖尾和水面反光。','Use kong-widget to recreate this illustrated night sky with its title and border ticks. Click above the horizon to launch fireworks toward the pointer. Support repeated clicks, glowing trails and reflections on the water.'),fireworksReference],
  ['tree',t('金辉圣诞树','Golden Christmas tree')]
]}
function exampleInput(key,title,label,prompt,reference){
  return `<div class="example-input">
    <div class="label">${label}</div><h3>${title}</h3>
    <div class="example-reference">
      <img alt="${title}${t('参考图',' reference')}" src="${reference}">
      <div><b>${t('参考图','Reference image')}</b>
        <button data-material="image">${icon('copy')}${t('复制图片','Copy image')}</button>
      </div>
    </div>
    <div class="prompt-title"><b>${t('提示词','Prompt')}</b>
      <button data-material="text">${icon('copy')}${t('复制提示词','Copy prompt')}</button>
    </div>
    <p class="example-prompt" id="${key}-prompt">${prompt}</p>
    <button class="primary" data-material="both">${icon('copy')}${t('一键复制图文','Copy image and prompt')}</button>
    <div class="copy-status" role="status"></div>
  </div>`;
}
async function copyMaterial(button){
  const mode=button.dataset.material;
  const input=button.closest('.example-input');
  const prompt=input.querySelector('.example-prompt');
  const reference=input.querySelector('img');
  const status=input.querySelector('.copy-status');
  const text=prompt.textContent;
  try{
    if(mode==='text'){
      await navigator.clipboard.writeText(text);
    }else{
      // A single clipboard item lets rich text editors paste the whole example.
      const png=Uint8Array.from(atob(reference.src.split(',')[1]),ch=>ch.charCodeAt(0));
      const formats={'image/png':new Blob([png],{type:'image/png'})};
      if(mode==='both'){
        formats['text/plain']=new Blob([text],{type:'text/plain'});
        formats['text/html']=new Blob([reference.outerHTML,prompt.outerHTML],{type:'text/html'});
      }
      await navigator.clipboard.write([new ClipboardItem(formats)]);
    }
    status.textContent=mode==='both'?t('图文已复制。若只粘贴出一项，可单独复制另一项。','Copied both. If only one appears, copy the other separately.'):
      mode==='text'?t('提示词已复制','Prompt copied'):t('图片已复制','Image copied');
  }catch{
    if(mode==='text'){
      const range=document.createRange();
      range.selectNodeContents(prompt);
      getSelection().removeAllRanges();
      getSelection().addRange(range);
      status.textContent=t('已选中提示词，请手动复制。','Prompt selected. Copy it manually.');
    }else{
      status.textContent=t('请右键或长按参考图复制图片，再单独复制提示词。','Right-click or hold the image to copy it, then copy the prompt separately.');
    }
  }
}
function dockerExample(title){
  const preview=t('我想做一个查看本机 Docker 运行情况的桌面组件。请先用 visualize 技能给我看交互预览。用鲸鱼和集装箱画出夜港，显示运行中的容器数、CPU 和内存趋势。点击容器名可以展开详情。先用示例数据，等我确认设计。','Use the visualize skill to preview a local Docker dashboard with sample data. Illustrate a whale carrying containers in a harbor at night. Show the running count, CPU and memory trends. Let me expand container details. Wait for my design approval.');
  const build=t('就按刚才确认的设计，用 kong-widget 实现组件。结合 create-game-assets 制作插画，用 canvas-design 安排布局，用 motion-design 设计动效。通过 docker.read 读取本机容器状态，检查后打包成 .kong 文件。','Implement the approved design with kong-widget. Use create-game-assets for illustration, canvas-design for layout and motion-design for animation. Read local container status with docker.read, check the widget and package it as a .kong file.');
  return `<div class="example-grid">
    <div class="docker-copy">
      <div class="label">${t('先预览，再实现','Preview before building')}</div>
      <h3>${title}</h3>
      <p>${t('把第一段提示词发给 Codex。试过容器列表的展开效果、确认布局后，在同一对话里发送第二段。','Send the first prompt to Codex. Try expanding a container, refine the layout and send the second prompt in the same chat when ready.')}</p>
      ${snippet(t('01　用 visualize 预览设计','01　Preview with visualize'),preview)}
      ${snippet(t('02　用 kong-widget 生成组件','02　Build with kong-widget'),build)}
    </div>
    <div class="docker-compare">
      <div role="group" aria-label="${t('对比设计与成品','Compare preview and result')}">
        <button data-harbor="design" aria-pressed="true">${t('设计预览','Design')}</button>
        <button data-harbor="built" aria-pressed="false">${t('实际组件','Widget')}</button>
      </div>
      <img src="examples/docker-design.webp" alt="${t('Docker 夜港设计预览','Docker Night Harbor design')}" width="384" height="465">
      <small>${t('两张截图均使用示例数据','Both screenshots use sample data')}</small>
    </div>
  </div>`;
}
function treeExample(title){
  const prompt=treePrompt();
  return `<div class="example-grid">
    <div class="tree-copy"><div class="label">${t('纯文字生成','From a text prompt')}</div><h3>${title}</h3>
    ${snippet(t('完整提示词','Full prompt'),prompt)}</div>
    <img class="tree-loop" width="480" height="600" src="examples/tree-motion.webp" alt="${t('缠绕金色光丝、点缀宝石的圣诞树缓慢旋转','A slowly rotating Christmas tree with golden ribbons and gemstones')}">
  </div>`;
}
function exampleBody([key,title,label,,,prompt,reference]){
  if(key==='docker')return dockerExample(title);
  if(key==='tree')return treeExample(title);
  const preview=key==='fireworks'?fireworksView():`<button data-motion="${key}" aria-pressed="false"><img src="examples/${key}.webp" alt="${title}"><span>▶　${t('播放预览','Play preview')}</span></button>`;
  return `<div class="example-grid">${exampleInput(key,title,label,prompt,reference)}${preview}</div>`;
}
function pluginGuide(){
  const demos=guideExamples();
  const sections=[['data',t('数据来源','Data sources')],['syntax',t('插件语法介绍','Plugin syntax')],['natural-language',t('自然语言创建组件','Create a widget with natural language')],['examples',t('插件示例','Examples')]];
  const heading=i=>`<h2><span>0${i+1}</span>${sections[i][1]}</h2>`;
  return `<div class="docs wrap" id="top">
    <aside><b>${t('目录','Contents')}</b>${[...sections,...demos].map(([key,title],i)=>`<a href="#${key}" class="${i>=sections.length?'sub':''}">${title}</a>`).join('')}
      <a class="sdk" href="${files}KongdesktopWidgetSDK-1.0.0.zip">${icon('download')} Widget SDK</a></aside>
    <article>
      <div class="label">Kongdesktop　/　Widget SDK 1.0.0</div>
      <h1>${t('插件指南','Plugin guide')}</h1>
      <p>${t('从一个 CPU 仪表学会读取数据、编写界面和打包插件。也可以直接下载下面的组件，换上自己的图片和配色。','Learn to read data, build an interface and package a CPU meter, or download a sample and customize its artwork and colors.')}</p>
      <div class="gallery-links">${demos.map(([key,title])=>`<a href="#${key}"><img src="examples/${key}.webp" alt=""><span>${title} <i>↘</i></span></a>`).join('')}</div>
      <section id="data">${heading(0)}<p>${t('展开一行查看可用字段。读取数据前，在 manifest.json 的 permissions 数组里加入对应权限。例如读取 kong.cpu.usage 需要 system.cpu.read。纯视觉组件可以使用空数组 []。','Expand a row to see its fields. Add the permission to the permissions array in manifest.json. For example, kong.cpu.usage requires system.cpu.read. Visual-only widgets can use an empty array [].')}</p>
      <div class="columns"><span>${t('来源','Source')}</span><span>${t('对象','Object')}</span><span>${t('读取权限','Permission')}</span></div>${dataSources()}</section>
      <section id="syntax">${heading(1)}${syntax()}</section>
      <section id="natural-language">${heading(2)}${naturalLanguageGuide()}</section>
      <section id="examples">${heading(3)}<p>${t('下载 .kong 文件可直接导入插件中心。若要修改组件，把源码 ZIP 解压到 SDK 根目录，将上方命令中的 cpu-meter 换成解压后的文件夹名。','Import a .kong file in Plugin Center. To edit it, extract the source ZIP into the SDK root and replace cpu-meter in the commands above with the extracted folder name.')}</p>
        ${demos.map(demo=>{const [key]=demo;return `<section class="example${demo[6]?' with-reference':''}" id="${key}">
          ${exampleBody(demo)}
          ${key==='monitor'?`<p class="preview-note">${t('预览使用模拟数据。安装后，组件会显示本机的 CPU、内存、GPU 使用率和最近 30 秒的下载速度曲线。','The preview uses simulated data. Once installed, the widget shows local CPU, memory and GPU usage and the last 30 seconds of download speeds.')}</p>`:''}
          <div class="get"><a class="primary" href="${pluginAsset(key)}">${icon('download')}${t('下载组件','Download')} .kong</a><a class="secondary" download href="examples/${key}.zip">${t('下载源码','Source')} ZIP</a>${link(pluginSource(key),'GitHub ↗')}</div>
        </section>`}).join('')}
      </section><div class="end"><a href="index.html${t('','?lang=en')}">← ${t('返回首页','Home')}</a><a href="#top">${t('回到顶部','Back to top')} ↑</a></div>
    </article></div>`;
}
function highlightSection(){
  const links=[...document.querySelectorAll('aside a[href^="#"]')];
  let current=links.filter(link=>document.querySelector(link.hash).getBoundingClientRect().top<=154).pop();
  if(window.innerHeight+scrollY>=document.documentElement.scrollHeight-3) current=links.at(-1);
  for(const a of links){
    if(a===current) a.setAttribute('aria-current','location');
    else a.removeAttribute('aria-current');
  }
}
document.addEventListener('click',async event=>{
  const harbor=event.target.closest('[data-harbor]');
  if(harbor){
    const panel=harbor.closest('.docker-compare');
    for(const tab of panel.querySelectorAll('button'))tab.setAttribute('aria-pressed',String(tab===harbor));
    const img=panel.querySelector('img');
    img.src=`examples/docker-${harbor.dataset.harbor}.webp`;
    img.alt=`Docker · ${harbor.textContent}`;
    return;
  }
  const material=event.target.closest('[data-material]');
  if(material)return copyMaterial(material);
  const motion=event.target.closest('[data-motion]');
  if(motion && motion.dataset.motion!=='fireworks'){
    const play=motion.getAttribute('aria-pressed')==='false';
    motion.querySelector('img').src=`examples/${motion.dataset.motion}${play?'-motion':''}.webp`;
    motion.querySelector('span').textContent=play?t('■　停止预览','■　Stop preview'):t('▶　播放预览','▶　Play preview');
    motion.setAttribute('aria-pressed',String(play));
  }
  const copy=event.target.closest('[data-clip]');
  if(!copy)return;
  const code=copy.closest('.snippet').querySelector('code');
  const original=copy.innerHTML;
  copy.disabled=true;
  try{
    await navigator.clipboard.writeText(code.textContent);
    copy.textContent=t('已复制','Copied');
  }catch{
    const range=document.createRange();range.selectNodeContents(code);
    getSelection().removeAllRanges();getSelection().addRange(range);
    copy.textContent=t('已选中，请手动复制','Selected. Copy manually');
  }
  setTimeout(()=>{copy.innerHTML=original;copy.disabled=false},1800);
});
