window.labDemo = {
  labels: ["세 가지 주요 자세","자세 사이 보간"],
  manual: true,
  controls: [["progress","진행률",35,0,100,1,"%"],["duration","Duration",900,120,1400,20," ms"]],
  html: ()=>`<div class="pose-track"><i aria-hidden="true"></i><div class="pose-marks" aria-hidden="true"><span>0%</span><span>50%</span><span>100%</span></div></div>`,
  css: ()=>`.pose-track { position: relative; width: min(100%,245px); height: 95px; border-bottom: 2px dashed var(--line); }
.pose-track i { position: absolute; top: 25px; left: 12%; width: 30px; height: 30px; border-radius: 6px; background: #805be8; }
.pose-marks { position: absolute; inset: auto 5% 0; display: flex; justify-content: space-between; font: .75rem var(--mono); color: var(--muted); }`,
  setup: ({$,settings,improved,motion,report})=>{
  const track = $('.pose-track');
  const pose = progress => 'translateX('+((track.clientWidth-60)*progress)+'px) rotate('+(90*progress)+'deg) scale('+ (1+.4*(1-Math.abs(progress*2-1))) +')';
  const progress = settings.progress/100;
  const step = improved ? progress : Math.round(progress*2)/2;
  $('i').style.transform = pose(step);
  report('표시 중인 자세 · '+Math.round(step*100)+'%');
  return () => {
    // Both tracks share the same key poses. Only After interpolates.
    const frames = improved
      ? [0,.5,1].map(value => ({transform:pose(value)}))
      : [
        {transform:pose(0), offset:0, easing:'steps(1, end)'},
        {transform:pose(.5), offset:.4, easing:'steps(1, end)'},
        {transform:pose(1), offset:.8},
        {transform:pose(1), offset:1}
      ];
    motion('i',frames,{duration:settings.duration});
    report(improved ? '세 자세 사이 보간 재생' : '세 가지 주요 자세 재생');
  };
}
};
