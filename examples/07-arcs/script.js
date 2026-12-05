window.labDemo = {
  labels: ["직선 경로","곡선 경로"],
  controls: [["duration","Duration",740,120,1400,20," ms"],["distance","이동 거리",135,50,170,5," px"],["height","곡선 높이",50,15,70,5," px"]],
  html: (improved,s)=>`<div class="arc-track"><svg viewBox="0 0 200 90" aria-hidden="true"><path d="M 0 77 Q ${s.distance/2} ${improved ? 77-2*s.height : 77} ${s.distance} 77"/></svg><i aria-hidden="true"></i></div>`,
  css: ()=>`.arc-track { position: relative; width: 200px; height: 96px; }
.arc-track svg { display: block; width: 200px; height: 90px; overflow: visible; }
.arc-track path { stroke: #805be8; stroke-width: 2; stroke-dasharray: 4 4; fill: none; }
.arc-track i { position: absolute; top: 68px; left: 0; width: 18px; height: 18px; border-radius: 50%; background: #805be8; transform: translateX(-50%); }`,
  setup: ({settings,improved,motion,report})=>()=>{
  // A parabolic path shares the same endpoints as the straight path.
  const frames = Array.from({length:25},(_,index)=>{
    const t = index/24;
    const y = improved ? -4*settings.height*t*(1-t) : 0;
    return {transform:'translate(calc('+settings.distance*t+'px - 50%), '+y+'px)'};
  });
  motion('i',frames,{duration:settings.duration,fill:'forwards'});
  report(improved ? '곡선을 따라 이동' : '직선을 따라 이동');
}
};
