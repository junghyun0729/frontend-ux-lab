window.labDemo = {
  labels: ["완료 때만 표시","접수 즉시 표시"],
  runLabel: "두 요청 실행",
  controls: [["wait","처리 시간",1350,200,3500,50," ms"]],
  html: ()=>`<button class="primary request" type="button">파일 저장</button><div class="feedback" aria-hidden="true"></div>`,
  css: ()=>`.feedback { width: 104px; height: 4px; background: var(--line); border-radius: 4px; overflow: hidden; }
.feedback.loading::after { content: ''; display: block; width: 45%; height: 100%; background: var(--accent); animation: wait-slide .85s ease-in-out infinite alternate; }
@keyframes wait-slide { to { transform: translateX(120%); } }
@media (prefers-reduced-motion: reduce) { .feedback.loading::after { animation: none; } }`,
  setup: ({$,on,settings,improved,report,later,clear})=>{
  const feedback = $('.feedback');
  function run() {
    clear();
    const started = performance.now();
    report(improved ? '저장 중…' : '');
    feedback.classList.toggle('loading',improved);
    later(()=>{
      feedback.classList.remove('loading');
      report('저장 완료 · 실제 대기 '+Math.round(performance.now()-started)+' ms');
    },settings.wait);
  }
  on('.request','click',run);
  return run;
}
};
