window.labDemo = {
  labels: ["연속된 숫자","세 자리씩 묶은 숫자"],
  runLabel: "두 실습 시작",
  controls: [["length","숫자 길이",9,6,15,3,"자리"],["exposure","표시 시간",2500,1000,6000,250," ms"]],
  hint: "각 패널에서 숫자를 보고 기억한 뒤 입력하세요. 공통 시작은 두 숫자를 동시에 표시합니다. 개별 점수를 비교하려면 패널별로 시작하세요.",
  html: ()=>`<p class="digits" aria-live="off">숫자 기억하기</p><button type="button" class="memory-start">숫자 보기</button><form><label>기억한 숫자 <input autocomplete="off" inputmode="numeric" disabled></label><button type="submit" disabled>채점</button></form>`,
  css: ()=>`.digits { min-height: 32px; max-width: 100%; overflow-wrap: anywhere; text-align: center; color: var(--accent); font: 700 clamp(.9rem,4vw,1.2rem)/1.5 var(--mono); }`,
  setup: ({$,on,settings,improved,later,clear,report})=>{
  let digits = '';
  const input = $('input');
  const submit = $('button[type=submit]');
  function run(focusInput = false) {
    clear();
    digits = Array.from({length:settings.length},()=>Math.floor(Math.random()*10)).join('');
    $('.digits').textContent = improved ? digits.match(/.{1,3}/g).join(' ') : digits;
    input.value = '';
    input.disabled = submit.disabled = true;
    report('표시된 숫자를 기억하세요.');
    later(()=>{
      $('.digits').textContent = '표시 종료';
      input.disabled = submit.disabled = false;
      if (focusInput && document.activeElement === $('.memory-start')) input.focus();
      report('기억한 숫자를 입력하세요.');
    },settings.exposure);
  }
  on('.memory-start','click',()=>run(true));
  on('form','submit',event=>{
    event.preventDefault();
    const answer = input.value.replace(/\s/g,'');
    if (!/^\d+$/.test(answer)) { report('기억한 숫자를 입력하세요.'); return; }
    const score = [...digits].filter((digit,index)=>digit===answer[index]).length;
    report(score+' / '+digits.length+'자리 일치 · 정답 '+digits+' · 입력 '+answer);
  });
  return ()=>run();
}
};
