window.labDemo = {
  labels: ["평면 카드","원근이 있는 카드"],
  controls: [["tilt","기울기",24,0,40,1,"°"],["depth","레이어 깊이",14,0,28,1," px"]],
  html: ()=>`<div class="depth-wrap"><div class="depth-card"><b>LAB PASS</b><span>회원 카드</span></div></div><button type="button">카드 기울이기</button>`,
  css: s=>`.depth-wrap { perspective: 420px; }
.depth-card { width: 152px; padding: 12px; border: 1px solid var(--line); border-radius: 10px; background: var(--surface); display: grid; transform-style: preserve-3d; }
.stage[data-improved="true"] .depth-card { background: var(--accent-soft); box-shadow: 8px 11px 16px #52309745; }
.stage[data-improved="true"] .depth-card b { transform: translateZ(${s.depth}px); }
.stage[data-improved="true"] .depth-card.is-tilted { transform: rotateY(${s.tilt}deg); }`,
  setup: ({$,on,improved,motion,report})=>{
  function run() {
    const card = $('.depth-card');
    const start = getComputedStyle(card).transform;
    card.getAnimations().forEach(animation => animation.cancel());
    card.classList.toggle('is-tilted');
    const end = getComputedStyle(card).transform;
    if (improved) motion(card,[{transform:start},{transform:end}],{duration:350,easing:'ease-out'});
    report(improved && card.classList.contains('is-tilted') ? '기울인 카드' : '평면 방향');
  }
  on('button','click',run);
  return run;
}
};
