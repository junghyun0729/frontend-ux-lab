window.labDemo = {
  labels: ["모든 선택지를 한곳에","관련 항목별 분류"],
  runLabel: "탐색 다시 시작",
  controls: [["count","선택지 수",12,6,18,3,"개"]],
  html: (improved,s)=>{
  const categories = [
    ['계정',['프로필','비밀번호','인증','로그인 기록','계정 연결','활성 세션']],
    ['알림',['이메일','푸시','주간 요약','마케팅','활동 내역','진동']],
    ['화면',['글자 크기','색상 모드','언어','텍스트 대비','화면 배율','다크 모드']]
  ];
  const options = items => items.map(item=>`<button type="button" data-choice="${item}">${item}</button>`).join('');
  const lists = categories.map(([name,items])=>[name,items.slice(0,s.count/3)]);
  const mixed = Array.from({length:s.count},(_,i)=>lists[i%3][1][Math.floor(i/3)]);
  return `<p class="search-task">찾을 항목 · <strong>색상 모드</strong></p><div class="choice-list">${improved ?
    lists.map(([group,items])=>`<details><summary>${group}</summary><div>${options(items)}</div></details>`).join('') : options(mixed)}</div>`;
},
  css: ()=>`.search-task { font-size: .9rem; }
.choice-list { width: 100%; display: flex; flex-wrap: wrap; gap: 5px; justify-content: center; }
.choice-list details { width: 100%; padding: 0 9px; border: 1px solid var(--line); border-radius: 7px; background: var(--surface); }
.choice-list summary { min-height: 44px; align-content: center; cursor: pointer; font-weight: 650; }
.choice-list details > div { display: flex; flex-wrap: wrap; gap: 5px; padding-bottom: 7px; }`,
  setup: ({stage,report})=>{
  const buttons = [...stage.querySelectorAll('[data-choice]')];
  let tries = 0;
  for (const button of buttons) {
    button.addEventListener('click',()=>{
      tries++;
      report(button.dataset.choice === '색상 모드' ? '찾았습니다 · 항목 선택 '+tries+'회' : '선택한 항목 · '+button.dataset.choice);
    });
  }
  return ()=>{
    tries=0;
    stage.querySelectorAll('details').forEach(group=>{group.open=false;});
    report('색상 모드를 찾아보세요.');
  };
}
};
