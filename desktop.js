// The same sample widgets appear in the desktop, the gallery and the prompt examples.
function desktopParts(t) {
  const image = name => `<img alt="" src="assets/${name}.png">`;
  const apps = ['logo','launchpad','home','todo','music','clock','quick-launch','tools','settings','bin'];
  const checklist = [t('整理本周的灵感素材','Collect references'), t('设计天气组件','Design a weather widget'), t('导出桌面布局','Export the layout'), t('和小组分享初稿','Share the first draft')];
  const widgets = {
    todo: `<div class="task-title">${image('todo')} ${t('今天的计划','Today')} <small>1 / 4</small></div>
      ${checklist.map((item,i)=>`<div class="task ${i?'':'done'}"><i>${i?'':'✓'}</i>${item}<small>${['09:30','11:00','14:00','17:30'][i]}</small></div>`).join('')}
      <div class="add">＋　${t('添加待办','Add a task')}</div>`,
    music: `<div class="record">${image('cover')}</div><strong>Midnight Blue</strong><small>Cloud Atlas</small><div class="track"></div><small>01:28 <span>04:12</span></small><div class="controls">⏮　 Ⅱ　 ⏭</div>`,
    weather: `<b>⌖ ${t('上海','Shanghai')}</b><div class="temp">${image('cloud')} 24° <small>${t('多云','Cloudy')}</small></div>
      <div class="forecast">${[23,24,24,22,21].map((deg,i)=>`<div>${i?`${14+i}:00`:t('现在','Now')}${image('cloud')}${deg}°</div>`).join('')}</div>`,
    clock: `<strong>14:26</strong><span>${t('12 月 21 日　星期一','December 21　Mon')}</span>`,
    calendar: `<b>${t('十二月','December')} <small>2026</small></b><div class="month">${[...t('一二三四五六日','MTWTFSS'),' ',...Array.from({length:31},(_,i)=>i+1)].map(n=>`<span class="${n===21?'today':''}">${n}</span>`).join('')}</div>`,
    performance: `<b>${t('系统监测','Performance')}</b><div class="meters">${['CPU','RAM','GPU'].map((name,i)=>`<div><div style="--v:${[32,58,18][i]}%">${[32,58,18][i]}%</div>${name}</div>`).join('')}</div>
      <svg viewBox="0 0 160 38" fill="none"><path stroke="#83ddfa" stroke-width="1.7" d="M0 26 9 23 14 29 24 11 31 16 40 14 45 21 55 18 62 25 74 7 82 24 92 19 96 24 106 21 112 27 119 23 124 25 130 14 135 20 141 17 146 20 153 9 160 19"/></svg><small>↓ 8.6 MB/s　↑ 1.2 MB/s</small>`
  };
  const widget = key => `<div class="widget w-${key}">${widgets[key]}</div>`;
  const dock = `<div class="dock">${apps.map(image).join('')}</div>`;
  function scene(mode,light) {
    const icons = `<div class="shortcuts">${image('home')}${t('此电脑','This PC')}${image('bin')}${t('回收站','Recycle Bin')}${image('logo')}Kongdesktop</div>`;
    const layout = mode===0 ? `<div class="side"><div class="strip">${image('logo')} Kongdesktop <span>●　${t('我的桌面','My desktop')}</span></div>${Object.keys(widgets).map(widget).join('')}</div>` :
      mode===1 ? `<div class="work">${['clock','todo','performance'].map(widget).join('')}</div>` :
      `<div class="focus">${widget('music')}${widget('clock')}</div>`;
    return `<div aria-hidden="true" class="scene ${light?'light':''}">${icons}${layout}${dock}</div>`;
  }
  return {scene,widget};
}
