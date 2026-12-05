window.labDemo = {
  labels: ["기본 버튼","탄성 피드백"],
  controls: [["duration","Duration",480,120,1400,20," ms"],["scale","Scale",1.25,1.05,1.5,0.05,"×"],["delay","Delay",0,0,400,20," ms"]],
  html: ()=>`<button class="primary squash" type="button">클릭하기</button>`,
  css: s=>`.stage { --duration: ${s.duration}ms; --delay: ${s.delay}ms; --stretch: ${s.scale}; --squash: ${(1/s.scale).toFixed(3)}; }
.squash { width: 132px; }
.stage[data-improved="true"] .squash.playing { animation: squash var(--duration) var(--delay) ease-out; }
@keyframes squash {
  0%, 100% { transform: scale(1); }
  30% { transform: scale(var(--stretch), var(--squash)); }
  65% { transform: scale(var(--squash), var(--stretch)); }
}
@media (prefers-reduced-motion: reduce) { .squash.playing { animation: none !important; } }`,
  setup: ({$,on,report,improved})=>{
  const button = $('.squash');
  function run() {
    button.classList.remove('playing');
    // Reflow lets CSS replay even if the previous animation is still running.
    void button.offsetWidth;
    button.classList.toggle('playing', improved);
    report('클릭을 받았습니다.');
  }
  on('.squash','click',run);
  return run;
}
};
