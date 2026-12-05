function bindDemo(stage, settings, improved, setup) {
  const animations = new Map();
  const timers = new Set();
  const $ = selector => stage.querySelector(selector);
  const on = (selector, type, handler) => $(selector)?.addEventListener(type, handler);
  const report = message => { $('[role="status"]').textContent = message; };
  const motion = (selector, keyframes, options) => {
    if (typeof selector === 'string') selector = $(selector);
    animations.get(selector)?.cancel();
    // Reduced motion preserves the outcome without showing extra movement.
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const animation = selector.animate(keyframes, reduced ? { ...options, duration: 1, delay: 0 } : options);
    animations.set(selector, animation);
    return animation;
  };
  const later = (handler, delay) => {
    const timer = setTimeout(() => { timers.delete(timer); handler(); }, delay);
    timers.add(timer);
    return timer;
  };
  function clear() {
    timers.forEach(timer => clearTimeout(timer));
    timers.clear();
    animations.forEach(animation => animation.cancel());
    animations.clear();
  }
  return { run: setup({ stage, settings, improved, $, on, report, motion, later, clear }), clear };
}

const definition = window.labDemo;
const index = labCatalog.findIndex(item => item.id === document.body.dataset.id);
const item = labCatalog[index];
const controls = definition.controls || [];
const animation = item.group === 'Animation';
const [beforeTitle, afterTitle] = definition.labels;
const markup = side => definition.html(side === 1 && settings.applied, settings);
const defaults = () => Object.fromEntries([
  ['applied', true], ...controls.map(control => [control[0], control[2]])
]);
let settings = defaults();
const main = document.querySelector('#main');
const linkTo = target => `../${target.id}-${target.slug}/index.html`;
const neighbor = (target, label) => target
  ? `<a class="neighbor" href="${linkTo(target)}"><span>${label}</span><strong>${target.id} · ${target.ko}</strong></a>`
  : '<span></span>';
main.innerHTML = `
  <div class="breadcrumbs"><a class="crumb" href="../../index.html#experiments">실습 목록</a><span aria-hidden="true">/</span><span>${item.group}</span><span aria-hidden="true">/</span><span>${item.id}</span></div>
  <header class="lesson-header"><p class="lesson-tag ${item.group.toLowerCase()}">${item.id} / ${item.group}</p><h1>${item.ko}</h1><p class="lesson-english" lang="en">${item.en}</p><p class="lesson-lead">${item.description}</p></header>
  <section class="concept" aria-label="원리 개요"><div><h2>개념과 배경</h2><p>${item.background}</p></div><div><h2>UX에서 중요한 이유</h2><p>${item.why}</p></div></section>
  <section class="lesson-section" aria-labelledby="comparison-title"><div class="lab-section-title"><div><p class="section-kicker">LIVE DEMO</p><h2 id="comparison-title">Before / After 비교</h2></div><button class="button primary" id="play" type="button">${definition.runLabel || '동시 재생'}</button></div>
    <div class="comparison">${[beforeTitle, afterTitle].map((title, side) => `
      <article class="panel"><div class="panel-header"><span class="panel-badge ${side ? 'after' : ''}">${side ? 'AFTER' : 'BEFORE'}</span><h3 id="side-${side}">${title}</h3></div>
      <div class="stage" data-side="${side}" aria-labelledby="side-${side}"></div></article>`).join('')}</div>
    <div class="settings"><div class="settings-header"><h3>실습 설정</h3><button type="button" class="button quiet" id="reset">초기화</button></div>
      <div class="control-grid">${controls.map(([key,label,value,min,max,step,unit]) => `
        <label class="control"><span>${label} <output for="control-${key}" data-value="${key}"></output></span>
        ${Array.isArray(min) ? `<select id="control-${key}" data-control="${key}">${min.map(entry => {
          const [option, text] = Array.isArray(entry) ? entry : [entry, entry];
          return `<option value="${option}">${text}</option>`;
        }).join('')}</select>` : `<input id="control-${key}" type="range" min="${min}" max="${max}" step="${step}" data-control="${key}">`}</label>`).join('')}
        <label class="toggle"><input type="checkbox" data-control="applied"> After에 원리 적용</label>
      </div>${definition.hint ? `<p class="hint">${definition.hint}</p>` : ''}</div>
  </section>
  <section class="lesson-section" aria-labelledby="source-title"><div class="lab-section-title"><div><p class="section-kicker">SOURCE CODE</p><h2 id="source-title">동작 코드</h2></div><button type="button" class="button" id="copy">코드 복사</button></div>
    <p class="source-intro">${item.code}</p><div class="code-tabs" role="group" aria-label="코드 언어">${['HTML','CSS','JavaScript'].map((language, tab) => `<button type="button" data-language="${language}" aria-pressed="${tab === 0}">${language}</button>`).join('')}</div>
    <pre class="source" tabindex="0"><code id="source"></code></pre><p class="copy-status" id="copy-status" aria-live="polite"></p>
  </section>
  <section class="concept" aria-label="적용 가이드"><div><h2>서비스 적용 사례</h2><p>${item.example}</p>${item.exampleSource ? `<a class="example-source" href="${item.exampleSource}">공식 자료 보기</a>` : ''}</div><div><h2>적용 시 주의점</h2><p>${item.caution}</p></div></section>
  <nav class="lesson-nav" aria-label="실습 이동">${neighbor(labCatalog[index - 1],'이전 실습')}<a class="button" href="../../index.html#experiments">전체 실습</a>${neighbor(labCatalog[index + 1],'다음 실습')}</nav>`;

const stages = [...document.querySelectorAll('.stage')];
const play = document.querySelector('#play');
const style = document.createElement('style');
document.head.append(style);
const inputs = [...document.querySelectorAll('[data-control]')];
const tabs = [...document.querySelectorAll('[data-language]')];
let demos = [];
let language = 'HTML';

function stageHTML(side) {
  return markup(side) + '<p class="demo-status" role="status"></p>';
}
const cssForSettings = () => (definition.css ? definition.css(settings) : '');
function updateSource() {
  const html = stages.map((stage, side) =>
    `<section class="stage" data-side="${side}" data-improved="${stage.dataset.improved}">\n  ${stageHTML(side).replaceAll('><', '>\n  <')}\n</section>`).join('\n\n') +
    '\n\n<button id="play" type="button">' + play.textContent + '</button>';
  const setup = definition.setup.toString();
  const js = `const settings = ${JSON.stringify(settings, null, 2)};\n\nconst setup = ${setup};\n\n${bindDemo.toString()}\n\nconst demos = [...document.querySelectorAll('.stage')].map(stage =>\n  bindDemo(stage, settings, stage.dataset.improved === 'true', setup));\ndocument.querySelector('#play').addEventListener('click',\n  () => demos.forEach(demo => demo.run?.()));`;
  const css = style.textContent || '/* 이 실습의 핵심 동작은 JavaScript에서 제어합니다. */';
  document.querySelector('#source').textContent = { HTML: html, CSS: css, JavaScript: js }[language];
}
function synchronize() {
  for (const input of inputs) {
    const key = input.dataset.control;
    if (input.type === 'checkbox') { input.checked = settings[key]; continue; }
    input.value = settings[key];
    const output = document.querySelector(`[data-value="${key}"]`);
    const control = controls.find(entry => entry[0] === key);
    output.textContent = input.tagName === 'SELECT'
      ? input.selectedOptions[0]?.textContent : settings[key] + (control[6] || '');
  }
}
function render(replay = false) {
  demos.forEach(demo => demo.clear());
  style.textContent = cssForSettings();
  demos = stages.map((stage, side) => {
    const improved = side === 1 && settings.applied;
    stage.dataset.improved = improved;
    stage.innerHTML = stageHTML(side);
    return bindDemo(stage, settings, improved, definition.setup);
  });
  synchronize();
  updateSource();
  if (replay && animation && !definition.manual) play.click();
}
play.addEventListener('click', () => demos.forEach(demo => demo.run?.()));
for (const input of inputs) {
  input.addEventListener('input', () => {
    settings = { ...settings, [input.dataset.control]: input.type === 'checkbox'
      ? input.checked : input.type === 'range' ? input.valueAsNumber : input.value };
    render(true);
  });
}
document.querySelector('#reset').addEventListener('click', () => {
  settings = defaults();
  render();
  document.querySelector('#copy-status').textContent = '';
});
for (const tab of tabs) {
  tab.addEventListener('click', () => {
    language = tab.dataset.language;
    tabs.forEach(button => button.setAttribute('aria-pressed', button === tab));
    document.querySelector('#copy-status').textContent = '';
    updateSource();
  });
}
document.querySelector('#copy').addEventListener('click', async () => {
  const source = document.querySelector('#source').textContent;
  const status = document.querySelector('#copy-status');
  try {
    await navigator.clipboard.writeText(source);
    status.textContent = language + ' 코드 복사 완료';
  } catch {
    const input = document.createElement('textarea');
    const focus = document.activeElement;
    input.value = source;
    input.style.cssText = 'position:fixed;top:0;left:0;opacity:0';
    document.body.append(input);
    input.select();
    let copied = false;
    try { copied = document.execCommand('copy'); } catch {}
    input.remove();
    focus?.focus();
    status.textContent = copied ? language + ' 코드 복사 완료' : '코드 영역에서 직접 선택해 복사해 주세요.';
  }
});
render();
