// Use the desktop plugin's sampled paths and timing with a browser canvas.
function fireworksView(){
  return `<div class="atlas-preview">
    <button class="atlas-sky" aria-label="${t('点击天空放烟花','Click the sky to launch fireworks')}">
      <canvas width="1200" height="1500"></canvas>
    </button>
    <button data-motion="fireworks" aria-pressed="false"><span>▶　${t('播放预览','Play preview')}</span></button>
    <small>${t('点击分界线上方，连续放烟花','Click above the water to launch more')}</small>
  </div>`;
}
function mountFireworks(){
  const root=document.querySelector('.atlas-preview');
  const canvas=root.querySelector('canvas'),ctx=canvas.getContext('2d');
  const sky=root.querySelector('.atlas-sky'),toggle=root.querySelector('[data-motion]');
  const {launch,paint,choose,SHAPES,COLORS,HORIZON,MAX_ROCKETS}=FireworksAtlas;
  const adapter={
    beginPath:()=>ctx.beginPath(),closePath:()=>ctx.closePath(),
    moveTo:(x,y)=>ctx.moveTo(x,y),lineTo:(x,y)=>ctx.lineTo(x,y),
    stroke(color,width){ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke()},
    fill(color){ctx.fillStyle=color;ctx.fill()}
  };
  ctx.scale(2,2);
  let rockets=[],serial=0,frame=0,playing=false,next=0,step=0;
  const shapes=[],colors=[];
  const sequence=[[283,262,0,0],[127,429,0,2],[470,377,1,1],[392,182,0,0],[320,323,3,4],[190,213,2,3]];
  function fire(x,y,shape=choose(shapes,SHAPES),color=choose(colors,COLORS)){
    const r=launch(x,y,++serial,shape,color);
    r.start=performance.now();
    if(rockets.length>=MAX_ROCKETS)rockets.shift();
    rockets.push(r);
    root.classList.add('live');
    if(!frame)frame=requestAnimationFrame(draw);
  }
  function draw(now){
    if(!root.isConnected)return;
    if(playing && now>=next){fire(...sequence[step++%sequence.length]);next=now+(step%6===0?1900:step%6<4?380:850)}
    ctx.clearRect(0,0,600,750);
    rockets=rockets.filter(r=>now-r.start<1000*(r.flight+r.life));
    for(const r of rockets){
      const age=Math.max(0,(now-r.start)/1000),time=age-r.flight;
      if(time>0){
        const radius=r.radius*.96,glow=ctx.createRadialGradient(r.x,r.y,0,r.x,r.y,radius);
        glow.addColorStop(0,r.colors[0]+'68');glow.addColorStop(1,r.colors[0]+'00');
        ctx.globalAlpha=Math.exp(-time*1.9);ctx.fillStyle=glow;ctx.fillRect(r.x-radius,r.y-radius,2*radius,2*radius);ctx.globalAlpha=1;
      }
      paint(adapter,r,age,rockets.length);
    }
    frame=(rockets.length||playing)?requestAnimationFrame(draw):0;
  }
  sky.onclick=e=>{
    const box=canvas.getBoundingClientRect();
    const x=e.detail?(e.clientX-box.left)*600/box.width:300;
    const y=e.detail?(e.clientY-box.top)*750/box.height:270;
    if(y>=0&&y<HORIZON)fire(x,y);
  };
  toggle.onclick=()=>{
    playing=!playing;toggle.setAttribute('aria-pressed',String(playing));
    toggle.querySelector('span').textContent=playing?t('■　停止预览','■　Stop preview'):t('▶　播放预览','▶　Play preview');
    if(playing){step=0;next=0;if(!frame)frame=requestAnimationFrame(draw)}
    else{cancelAnimationFrame(frame);frame=0;rockets=[];ctx.clearRect(0,0,600,750);root.classList.remove('live')}
  };
}
