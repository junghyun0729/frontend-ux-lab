window.labDemo = {
  labels: ["지정된 형식만 허용","입력 정규화"],
  runLabel: "두 번호 확인",
  hint: "01012345678, 010 1234 5678, 010.1234.5678 또는 010-1234-5678을 입력해 보세요.",
  html: ()=>`<form novalidate><label>휴대전화 번호 <input type="tel" value="010 1234 5678" autocomplete="off"></label><button type="submit">확인</button></form>`,
  css: ()=>`.stage input[aria-invalid="true"] { outline: 1px solid var(--danger); }`,
  setup: ({$,on,improved,report})=>{
  const input = $('input');
  function run() {
    const raw = input.value.trim();
    const valid = improved ? /^010(?:\d{8}|([ .-])\d{4}\1\d{4})$/.test(raw) : /^010-\d{4}-\d{4}$/.test(raw);
    input.setAttribute('aria-invalid',String(!valid));
    if (!valid) {
      report(improved ? '010으로 시작하는 11자리 숫자를 확인해 주세요.' : '010-1234-5678 형식으로 입력하세요.');
      return;
    }
    const digits = raw.replace(/[ .-]/g,'');
    report('저장 형식 · '+digits.replace(/(\d{3})(\d{4})(\d{4})/,'$1-$2-$3'));
  }
  on('form','submit',event=>{event.preventDefault();run();});
  return run;
}
};
