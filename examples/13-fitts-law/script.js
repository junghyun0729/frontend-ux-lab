window.labDemo = {
  labels: ["작고 먼 목표","크고 가까운 목표"],
  runLabel: "두 측정 시작",
  controls: [["width","After 목표 폭",50,24,70,2," px"],["distance","After 목표 거리",125,80,165,1," px"]],
  hint: "시작 버튼에서 목표로 포인터를 옮겨 누르세요. 동시 시작은 목표 배치 확인에 적합하며, 거리 비교는 각 패널의 시작 버튼을 눌러 주세요.",
  html: ()=>`<div class="fitts-track"><button class="start" type="button">시작</button><button class="target primary" type="button" aria-label="목표 선택" disabled>●</button></div><meter class="difficulty" min="0" max="4" aria-label="조작 난이도 지수"></meter><p class="fitts-formula"></p>`,
  css: s=>`.fitts-track { position: relative; width: min(100%,265px); height: 66px; border-bottom: 2px dashed var(--line); }
.fitts-track button { position: absolute; top: 10px; }
.fitts-track .start { left: 0; width: 56px; padding: 0; }
.fitts-track .target { left: min(calc(100% - var(--w)),calc(28px + var(--d) - var(--w)/2)); width: var(--w); padding: 0; }
.stage[data-improved="false"] .fitts-track { --w: 24px; --d: 190px; }
.stage[data-improved="true"] .fitts-track { --w: ${s.width}px; --d: ${s.distance}px; }
.difficulty { width: min(100%, 220px); height: 16px; }
.fitts-formula { font: .85rem/1.6 var(--mono); text-align: center; }`,
  setup: ({$,on,report})=>{
  const start = $('.start');
  const target = $('.target');
  let started = null;
  let method = '';
  function showFormula() {
    const width = target.offsetWidth;
    const distance = target.offsetLeft + width/2 - (start.offsetLeft + start.offsetWidth/2);
    const difficulty = Math.log2(1+distance/width);
    $('.difficulty').value = difficulty;
    $('.fitts-formula').textContent = 'ID = log₂(1 + '+distance+' / '+width+') = '+difficulty.toFixed(2)+' bits';
  }
  function run(event) {
    showFormula();
    method = event ? (event.detail ? '포인터' : '키보드') : '공통 시작';
    target.disabled = false;
    started = performance.now();
    report('목표를 선택하세요.');
  }
  on('.start','click',run);
  on('.target','click',()=>{
    if (started === null) return;
    const elapsed = Math.round(performance.now()-started);
    started = null;
    start.focus({preventScroll:true});
    target.disabled = true;
    report('선택 시간 '+elapsed+' ms · '+method);
  });
  showFormula();
  report('시작 버튼을 눌러 측정하세요.');
  return ()=>run();
}
};
