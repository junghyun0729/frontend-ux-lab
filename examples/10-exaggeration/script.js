window.labDemo = {
  labels: ["오류 문구","오류 문구와 흔들림"],
  manual: true,
  runLabel: "두 입력 검사",
  controls: [["strength","흔들림 강도",7,2,14,1," px"]],
  html: ()=>`<form novalidate><label>인증 코드 <input inputmode="numeric" value="12" autocomplete="off"></label><button type="submit">검사</button></form>`,
  css: ()=>`.stage input[aria-invalid="true"] { outline: 1px solid var(--danger); }`,
  setup: ({$,on,settings,improved,motion,report})=>{
  const input = $('input');
  function run() {
    const valid = /^\d{4}$/.test(input.value);
    input.setAttribute('aria-invalid',String(!valid));
    if (!valid && improved) {
      motion(input,[0,-1,1,-.6,.6,0].map(amount=>({transform:'translateX('+amount*settings.strength+'px)'})),{duration:280});
    } else {
      clearShake();
    }
    report(valid ? '코드를 받았습니다.' : '숫자 4자리를 입력하세요.');
  }
  function clearShake() { input.getAnimations().forEach(animation=>animation.cancel()); }
  on('form','submit',event=>{event.preventDefault();run();});
  return run;
}
};
