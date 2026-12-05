window.labDemo = {
  labels: ["기본 선택 UI","상태와 시각적 일관성"],
  runLabel: "선택 상태 비교",
  manual: true,
  html: (improved)=>`<div class="plans"><button type="button" data-plan="기본" aria-pressed="false">기본</button><button type="button" data-plan="프로" aria-pressed="false">프로</button></div>${improved ? '<p class="plan-help">이용할 요금제를 골라 주세요.</p>' : ''}`,
  css: ()=>`.plans { display:flex; flex-wrap:wrap; gap:8px; justify-content:center; }
.stage[data-improved="true"] .plans button { min-width:90px; border-radius:10px; }
.stage .plans button[aria-pressed="true"] { border-color: var(--accent); }
.stage[data-improved="true"] .plans button[aria-pressed="true"] { color:var(--accent); background: var(--accent-soft); box-shadow:inset 0 0 0 1px var(--accent); }
.plan-help { font-size:.875rem; color:var(--muted); }`,
  setup: ({stage,improved,report,motion})=>{
  const plans = [...stage.querySelectorAll('[data-plan]')];
  function select(button) {
    for (const plan of plans) {
      plan.setAttribute('aria-pressed',String(button === plan));
      plan.textContent = plan.dataset.plan + (improved && button === plan ? ' ✓' : '');
    }
    if (improved) motion(button,[{transform:'scale(.96)'},{transform:'none'}],{duration:160});
    report(improved ? '선택한 요금제 · '+button.dataset.plan : button.dataset.plan+' 선택됨');
  }
  plans.forEach(button=>button.addEventListener('click',()=>select(button)));
  return ()=>select(plans[1]);
}
};
