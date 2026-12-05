window.labDemo = {
  labels: ["같은 단계의 명령","주 작업 바로가기"],
  runLabel: "선택 횟수 초기화",
  controls: [["task","자주 쓰는 기능","보관",["보관","작성","이동","삭제"]]],
  hint: "설정에서 고른 작업을 두 패널에서 여러 번 실행하며 메뉴, 버튼 조작 횟수를 비교하세요.",
  html: (improved,s)=>{
  const tasks = ['작성','이동','삭제','보관'];
  const command = task=>`<button type="button" data-task="${task}"${improved && task === s.task ? ' class="primary"' : ''}>${task}</button>`;
  return `<div class="command-bar">${improved ? command(s.task) : ''}<details><summary>작업 메뉴</summary><div>${tasks.filter(task=>!improved || task!==s.task).map(command).join('')}</div></details></div>`;
},
  css: ()=>`.command-bar { display: flex; width: min(100%,270px); gap: 6px; align-items: start; justify-content: center; }
.command-bar details { padding-inline: 8px; border: 1px solid var(--line); border-radius: 7px; background: var(--surface); }
.command-bar summary { min-height: 44px; align-content: center; cursor: pointer; font-weight: 650; }
.command-bar details div { display: grid; gap: 5px; padding-bottom: 8px; }`,
  setup: ({$,on,stage,settings,report})=>{
  let clicks = 0;
  let completed = 0;
  const details = $('details');
  function show(prefix) {
    report(prefix+' · 조작 '+clicks+'회 · '+settings.task+' '+completed+'회');
  }
  on('summary','click',()=>{clicks++;show('메뉴 조작');});
  for (const button of stage.querySelectorAll('[data-task]')) {
    button.addEventListener('click',()=>{
      clicks++;
      if (button.dataset.task === settings.task) completed++;
      details.open=false;
      show(button.dataset.task+' 실행');
    });
  }
  show('주 작업 '+settings.task);
  return ()=>{clicks=0;completed=0;details.open=false;show('집계 초기화');};
}
};
