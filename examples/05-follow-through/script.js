window.labDemo = {
  labels: ["동시에 정지","부속 요소가 뒤따름"],
  controls: [["duration","Duration",540,120,1400,20," ms"],["lag","부속 지연",150,40,450,10," ms"],["distance","이동 거리",135,50,170,5," px"]],
  html: ()=>`<div class="motion-track follow-track"><i class="body"></i><i class="tail"></i></div>`,
  css: ()=>`.motion-track { width: min(100%,244px); min-height: 75px; position: relative; border-bottom: 2px dashed var(--line); }
.follow-track i { position: absolute; bottom: 8px; width: 30px; height: 30px; border-radius: 50%; background: #805be8; }
.follow-track .body { left: 25px; }
.follow-track .tail { left: 4px; width: 16px; height: 16px; bottom: 13px; background: #a386eb; }`,
  setup: ({$,settings,improved,motion,report})=>()=> {
  const x = Math.min($('.motion-track').clientWidth-56,settings.distance);
  const end = 'translateX('+x+'px)';
  const keyframes = [{transform:'none'},{transform:end}];
  const options = {duration:settings.duration,easing:'ease-out',fill:'forwards'};
  motion('.body',keyframes,options);
  // The tail starts late and overshoots before settling.
  motion('.tail',improved ? [
    {transform:'none'}, {transform:'translateX('+(x+12)+'px)',offset:.82}, {transform:end}
  ] : keyframes, {...options,delay:improved ? settings.lag : 0});
  report(improved ? '본체 이동 → 부속 요소 정착' : '본체와 부속 요소 동시 이동');
}
};
