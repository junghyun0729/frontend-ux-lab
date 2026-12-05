window.labDemo = {
  labels: ["Linear 기준","선택한 easing"],
  controls: [["duration","Duration",780,120,1400,20," ms"],["curve","Easing","ease-in-out",["linear","ease-in","ease-out","ease-in-out","cubic-bezier(0.18, 0.72, 0.34, 1)"]],["chart","그래프","progress",[["progress","진행률"],["speed","속도"]]]],
  html: ()=>`<div class="easing-track"><i aria-hidden="true"></i></div><canvas width="240" height="85" role="img"></canvas>`,
  css: ()=>`.easing-track { width: min(100%,240px); border-bottom: 2px dashed var(--line); height: 30px; }
.easing-track i { display: block; width: 21px; height: 21px; border-radius: 50%; background: #805be8; }
.stage canvas { background: #f5efff; border: 1px solid #d8ccf7; border-radius: 5px; }`,
  setup: ({$,settings,improved,motion,report})=>{
  const curve = improved ? settings.curve : 'linear';
  const presets = {linear:[0,0,1,1],'ease-in':[.42,0,1,1],'ease-out':[0,0,.58,1],'ease-in-out':[.42,0,.58,1]};
  const [x1,y1,x2,y2] = presets[curve] || curve.match(/[\d.]+/g).map(Number);
  const cubic = (t,a,b) => 3*(1-t)**2*t*a+3*(1-t)*t*t*b+t**3;
  const derivative = (t,a,b) => 3*(1-t)**2*a+6*(1-t)*t*(b-a)+3*t*t*(1-b);
  const canvas = $('canvas');
  canvas.setAttribute('aria-label', curve+' · '+(settings.chart === 'speed' ? '시간에 따른 속도' : '시간에 따른 진행률'));
  const context = canvas.getContext('2d');
  context.strokeStyle = '#a998ca';
  context.beginPath();
  context.moveTo(12,7);
  context.lineTo(12,74);
  context.lineTo(228,74);
  context.stroke();
  context.strokeStyle = '#6544d4';
  context.lineWidth = 2;
  context.beginPath();
  for (let sample=0; sample<=100; sample++) {
    const t = Math.max(.001,Math.min(.999,sample/100));
    const velocity = derivative(t,y1,y2)/derivative(t,x1,x2);
    const value = settings.chart === 'speed' ? Math.min(3,velocity)/3 : cubic(t,y1,y2);
    context[sample ? 'lineTo' : 'moveTo'](12+216*cubic(t,x1,x2),74-64*value);
  }
  context.stroke();
  report(curve+' · 가로축 시간 / 세로축 '+(settings.chart === 'speed' ? '속도 (0–3)' : '진행률 (0–100%)'));
  return () => motion('i',[{transform:'none'},{transform:'translateX('+($('.easing-track').clientWidth-21)+'px)'}],
    {duration:settings.duration,easing:curve,fill:'forwards'});
}
};
