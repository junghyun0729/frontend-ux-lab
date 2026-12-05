window.labDemo = {
  labels: ["바로 도약","압축 후 도약"],
  controls: [["duration","Duration",680,120,1400,20," ms"],["height","도약 높이",58,24,78,2," px"]],
  html: ()=>`<div class="jump-pad"><i aria-hidden="true"></i></div><button type="button">점프</button>`,
  css: ()=>`.jump-pad { width: 120px; height: 120px; display: grid; align-items: end; justify-items: center; border-bottom: 2px dashed var(--line); }
.jump-pad i { width: 32px; height: 32px; border-radius: 50%; background: #805be8; transform-origin: bottom; }`,
  setup: ({settings, improved, on, motion, report})=>{
  function run() {
    const rest = {transform:'none'};
    const apex = {transform:'translateY(-'+settings.height+'px)', offset:.55};
    // Hold a low pose briefly before takeoff.
    const crouch = {transform:'scale(1.22,.63)', offset:.23};
    motion('i',improved ? [rest,crouch,apex,rest] : [rest,apex,rest], {duration:settings.duration});
    report(improved ? '압축 → 도약 → 착지' : '도약 → 착지');
  }
  on('button','click',run);
  return run;
}
};
