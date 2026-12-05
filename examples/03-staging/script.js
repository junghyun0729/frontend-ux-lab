window.labDemo = {
  labels: ["배경 그대로","배경 강조"],
  manual: true,
  runLabel: "대화상자 비교",
  controls: [["dim","배경 어둡기",48,20,75,1,"%"]],
  html: ()=>`<div class="workspace"><div class="workspace-content"><strong>파일 목록</strong><span>프로젝트 노트</span><span>업무 보고서</span><button class="open" type="button">삭제 요청</button></div><dialog aria-label="삭제 확인"><strong>파일을 삭제할까요?</strong><button class="close" type="button">닫기</button></dialog></div>`,
  css: s=>`.workspace { position: relative; width: min(100%,270px); min-height: 158px; overflow: hidden; background: var(--surface); border-radius: 10px; }
.workspace-content { padding: 9px; display: grid; gap: 4px; justify-items: start; }
.workspace-content span { font-size: .82rem; }
.workspace dialog { position: absolute; inset: 0; margin: auto; width: 84%; padding: 12px; border: 1px solid var(--line); border-radius: 10px; background: var(--surface); color: var(--ink); box-shadow: var(--shadow); z-index: 1; }
.workspace dialog[open] { display: grid; gap: 7px; }
.stage[data-improved="true"] .workspace:has(dialog[open])::after { content: ''; position: absolute; inset: 0; background: rgb(15 10 32 / ${s.dim}%); backdrop-filter: blur(2px); }`,
  setup: ({$,on,report})=>{
  const dialog = $('dialog');
  const content = $('.workspace-content');
  function run(focus = false) {
    if (dialog.open) return;
    dialog.setAttribute('open','');
    content.inert = true;
    if (focus) $('.close').focus();
    report('삭제 확인 대화상자가 열렸습니다.');
  }
  function close() {
    dialog.removeAttribute('open');
    content.inert = false;
    $('.open').focus();
    report('대화상자가 닫혔습니다.');
  }
  on('.open','click',()=>run(true));
  on('.close','click',close);
  on('dialog','keydown',event=>{ if (event.key === 'Escape') close(); });
  return ()=>run();
}
};
