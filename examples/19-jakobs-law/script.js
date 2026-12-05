window.labDemo = {
  labels: ["도구 메뉴에서 검색","노출된 검색창"],
  runLabel: "검색 실습 초기화",
  hint: "두 패널에서 “노트”를 검색해 보세요.",
  html: improved=>{
  const form = '<form><label>문서 제목 <input type="search" placeholder="문서 검색"></label><button type="submit">검색</button></form>';
  return improved ? form : '<details class="unfamiliar"><summary>도구</summary>'+form+'</details>';
},
  css: ()=>`.unfamiliar { width: min(100%,245px); padding: 0 9px; border: 1px solid var(--line); border-radius: 7px; background: var(--surface); }
.unfamiliar summary { min-height: 44px; align-content: center; cursor: pointer; font-weight: 650; }
.unfamiliar form { padding-bottom: 9px; }`,
  setup: ({$,on,report})=>{
  const documents = ['프로젝트 노트','회의 노트','업무 보고서'];
  on('form','submit',event=>{
    event.preventDefault();
    const keyword = $('input').value.trim();
    if (!keyword) { report('문서 제목을 입력하세요.'); return; }
    const matches = documents.filter(name=>name.includes(keyword));
    report(matches.length ? '검색 결과 · '+matches.join(', ') : '일치하는 문서가 없습니다.');
  });
  return ()=>{
    $('form').reset();
    if ($('details')) $('details').open=false;
    report('문서 제목에 “노트”를 찾아보세요.');
  };
}
};
