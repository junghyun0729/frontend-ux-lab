window.labDemo = {
  labels: ["작은 실제 클릭 영역","넓은 실제 클릭 영역"],
  runLabel: "영역 표시 전환",
  controls: [["size","After 영역",48,28,72,2," px"]],
  hint: "십자 중심에서 약간 벗어난 위치를 눌러 보세요. 작은 버튼은 터치 영역을 설명하기 위한 실습입니다.",
  html: ()=>`<div class="target-area"><button type="button" class="hit-target" aria-label="추가"><span aria-hidden="true">+</span></button></div>`,
  css: s=>`.target-area { display: grid; place-items: center; width: 132px; height: 87px; border: 1px dashed var(--line); border-radius: 8px; }
.target-area button.hit-target { display: grid; place-items: center; width: 24px; height: 24px; min-height: 0; border: 1px solid transparent; padding: 0; background: transparent; }
.stage[data-improved="true"] .target-area button.hit-target { width: ${s.size}px; height: ${s.size}px; }
.target-area.show-area button.hit-target { border: 1px dashed var(--accent); background: var(--accent-soft); }
.hit-target span { display: grid; place-items: center; background: #6746d7; color: white; border-radius: 4px; width: 20px; height: 20px; font: 700 16px var(--mono); pointer-events: none; }`,
  setup: ({$,on,report})=>{
  let hits=0;
  let misses=0;
  const area = $('.target-area');
  area.classList.add('show-area');
  function summary() {
    const size = $('.hit-target').offsetWidth;
    report(size+' × '+size+' px · 성공 '+hits+'회 · 빗나감 '+misses+'회');
  }
  on('.target-area','click',event=>{
    if (event.target.closest('button')) hits++;
    else misses++;
    summary();
  });
  summary();
  return ()=>{area.classList.toggle('show-area');summary();};
}
};
