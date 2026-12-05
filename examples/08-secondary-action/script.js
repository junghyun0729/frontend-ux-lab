window.labDemo = {
  labels: ["완료 체크","체크와 파동"],
  controls: [["duration","Duration",560,120,1400,20," ms"],["spread","파동 배율",2,1.3,2.6,0.1,"×"]],
  html: ()=>`<div class="success-mark" aria-hidden="true"><span></span><b>✓</b></div><button type="button">완료 처리</button>`,
  css: ()=>`.success-mark { display: grid; place-items: center; width: 50px; height: 50px; position: relative; margin: 16px; }
.success-mark b, .success-mark span { grid-area: 1/1; width: 100%; height: 100%; border-radius: 50%; }
.success-mark b { display: grid; place-items: center; background: #21735e; color: white; font-size: 1.4rem; opacity: .58; }
.success-mark span { border: 2px solid #40a786; opacity: 0; }`,
  setup: ({settings,improved,on,motion,report})=>{
  function run() {
    motion('b',[{opacity:.58,transform:'scale(.8)'},{opacity:1,transform:'none'}],{duration:settings.duration*.55,fill:'forwards'});
    if (improved) motion('span',[{opacity:.8,transform:'scale(1)'},{opacity:0,transform:'scale('+settings.spread+')'}],{duration:settings.duration});
    report('완료되었습니다.');
  }
  on('button','click',run);
  return run;
}
};
