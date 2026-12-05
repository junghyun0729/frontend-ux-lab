window.labDemo = {
  labels: ["느린 전환","짧은 전환"],
  controls: [["slow","Before 지속 시간",850,320,1500,10," ms"],["fast","After 지속 시간",180,80,700,10," ms"]],
  html: ()=>`<div class="timing-track"><span>개요</span><span>상세</span><i aria-hidden="true"></i></div>`,
  css: ()=>`.timing-track { display: grid; grid-template-columns: repeat(2,1fr); width: min(100%,220px); position: relative; text-align: center; padding-block: 8px 12px; border-bottom: 1px solid var(--line); }
.timing-track i { position: absolute; bottom: 0; left: 0; width: 50%; height: 4px; background: #805be8; border-radius: 4px; }`,
  setup: ({settings,improved,motion,report})=>()=>{
  const duration = improved ? settings.fast : settings.slow;
  motion('i',[{transform:'none'},{transform:'translateX(100%)'}],{duration,easing:'ease-out',fill:'forwards'});
  report('상세 탭 전환 · '+duration+' ms');
}
};
