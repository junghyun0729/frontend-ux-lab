# UX Interaction Lab

애니메이션 원칙과 UX 사용성 법칙 20가지를 한국어로 설명하는 프론트엔드 실습실입니다. 각 페이지에서 Before와 After를 비교하고, 설정을 조정하며, 현재 실습에 쓰인 HTML·CSS·JavaScript를 복사할 수 있습니다. 원리마다 독립 URL이 있어 Velog 글에서 개별 실습을 연결할 수 있습니다.

## 기술과 구조

HTML5, CSS3, Vanilla JavaScript로 작성했습니다. 외부 라이브러리, 패키지 설치, 빌드 작업이 필요 없습니다.

```text
frontend-ux-lab/
├── index.html              실습 카탈로그와 카테고리 필터
├── .nojekyll               GitHub Pages 정적 파일 게시
├── assets/
│   ├── catalog.js          제목, 설명, 배경, 적용 사례
│   ├── theme.css, theme.js 테마 토큰과 환경 설정
│   ├── common.css, common.js 헤더, 테마 전환과 목록
│   └── lab.css, lab.js      공통 레이아웃, 설정, 실습 실행과 코드 패널
└── examples/
    └── 01-squash-stretch/
        ├── index.html
        └── script.js       실습 마크업, 설정별 CSS, 동작
```

각 실습의 `script.js`에 있는 `css(settings)`에서 CSS를 한 번 생성해 비교 영역과 소스 패널 양쪽에 사용합니다. 오프라인 실행에서도 같은 코드를 보여주며, 공통 디자인은 `assets/lab.css`와 `assets/theme.css`에서 관리합니다. 소스 탭은 현재 설정을 고정한 실습 코드입니다. 별도의 페이지로 옮길 때 HTML·CSS·JavaScript를 함께 복사하고 공통 스타일을 연결하면 사이트 안과 같은 기본 레이아웃과 색상을 쓸 수 있습니다.

## 로컬 실행

`index.html`을 브라우저에서 엽니다. 링크와 리소스가 상대 경로로 연결되어 있어 실습을 오프라인으로 열 수 있습니다. 브라우저의 클립보드 권한을 포함해 테스트하려면 저장소 루트에서 다음 명령을 사용하고 [localhost:8000](http://localhost:8000/)을 엽니다.

```bash
python -m http.server 8000
```

## 실습 목록

| 번호 | 카테고리 | 실습 및 상대 경로 | 비교 내용 |
| --- | --- | --- | --- |
| 01 | Animation | [스쿼시 앤 스트레치 · Squash & Stretch](examples/01-squash-stretch/index.html) | 형태의 변형으로 클릭에 탄력과 무게를 더합니다. |
| 02 | Animation | [예비동작 · Anticipation](examples/02-anticipation/index.html) | 작은 준비 동작으로 다음 움직임을 예고합니다. |
| 03 | Animation | [스테이징 · Staging](examples/03-staging/index.html) | 시각적 계층을 만들어 중요한 요소에 집중시킵니다. |
| 04 | Animation | [포즈 투 포즈 · Pose to Pose](examples/04-pose-to-pose/index.html) | 핵심 자세와 그 사이의 보간을 살펴봅니다. |
| 05 | Animation | [팔로우 스루 · Follow Through & Overlapping Action](examples/05-follow-through/index.html) | 본체가 멈춘 뒤 부속 요소가 어떻게 움직이는지 봅니다. |
| 06 | Animation | [슬로우 인·아웃 · Slow In & Slow Out](examples/06-slow-in-out/index.html) | 속도 곡선이 같은 이동을 어떻게 바꾸는지 비교합니다. |
| 07 | Animation | [아크 · Arcs](examples/07-arcs/index.html) | 같은 출발점과 도착점을 잇는 두 경로를 비교합니다. |
| 08 | Animation | [보조동작 · Secondary Action](examples/08-secondary-action/index.html) | 완료 상태를 뒷받침하는 작은 동작을 더합니다. |
| 09 | Animation | [스냅 있는 타이밍 · Timing](examples/09-timing/index.html) | 같은 동작도 지속 시간에 따라 다르게 느껴집니다. |
| 10 | Animation | [과장된 피드백 · Exaggeration](examples/10-exaggeration/index.html) | 오류를 더 빠르게 알아차리도록 피드백을 강조합니다. |
| 11 | Animation | [입체감 · Solid Drawing](examples/11-solid-drawing/index.html) | 원근과 그림자로 요소의 깊이를 전달합니다. |
| 12 | Animation | [어필 · Appeal](examples/12-appeal/index.html) | 일관된 형태와 선택 상태로 UI의 인상을 개선합니다. |
| 13 | Usability | [피츠의 법칙 · Fitts's Law](examples/13-fitts-law/index.html) | 목표의 크기와 거리가 실제 선택 시간에 미치는 영향을 측정합니다. |
| 14 | Usability | [넉넉한 터치 영역 · Generous Touch Targets](examples/14-touch-target/index.html) | 같은 크기의 아이콘을 서로 다른 터치 영역으로 눌러봅니다. |
| 15 | Usability | [힉의 법칙 · Hick's Law](examples/15-hicks-law/index.html) | 같은 선택지를 목록과 그룹에서 찾아봅니다. |
| 16 | Usability | [밀러의 법칙 · Miller's Law](examples/16-millers-law/index.html) | 같은 길이의 숫자를 통째로 또는 묶음으로 기억합니다. |
| 17 | Usability | [도허티 임계값 · Doherty Threshold](examples/17-doherty-threshold/index.html) | 같은 대기 시간에서 즉시 피드백을 제공하는 효과를 비교합니다. |
| 18 | Usability | [포스텔의 법칙 · Postel's Law](examples/18-postels-law/index.html) | 표기가 달라도 같은 전화번호를 입력할 수 있는지 비교합니다. |
| 19 | Usability | [제이콥의 법칙 · Jakob's Law](examples/19-jakobs-law/index.html) | 익숙한 검색 패턴과 낯선 배치에서 같은 작업을 수행합니다. |
| 20 | Usability | [사용빈도 · Frequency of Use](examples/20-frequency-of-use/index.html) | 자주 사용하는 명령을 가까이 배치하는 효과를 체험합니다. |

피츠의 법칙의 난이도 지수는 실제 표시된 목표의 거리와 폭으로 계산합니다. 브라우저는 시작 버튼부터 목표를 선택하기까지 걸린 시간을 별도로 측정합니다. 밀러의 법칙은 무작위로 표시한 숫자와 사용자가 입력한 숫자의 자리별 일치 수를 집계합니다.

## GitHub Pages 배포

1. 저장소의 **Settings → Pages → Build and deployment**에서 **Source**를 **GitHub Actions**로 선택합니다.
2. `.github/workflows/deploy-pages.yml`을 포함해 `master` 브랜치에 푸시합니다. 워크플로가 정적 사이트 파일을 배포합니다.
3. 저장소의 **Actions → Deploy UX Interaction Lab**에서 실행 결과를 확인합니다. 먼저 푸시한 경우에는 Source를 바꾼 후 **Run workflow**에서 `master`를 선택해 수동 실행할 수 있습니다.
4. 배포 후 홈은 `https://USERNAME.github.io/frontend-ux-lab/`에서, 첫 실습은 `https://USERNAME.github.io/frontend-ux-lab/examples/01-squash-stretch/`에서 확인할 수 있습니다. 다른 실습도 같은 방식으로 각 폴더 주소를 블로그에 연결합니다.

[GitHub Pages 공식 배포 안내](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## 실습 추가

1. `assets/catalog.js`에 새 ID, 슬러그, 제목과 설명을 추가합니다.
2. 앞선 실습의 `index.html`을 복제해 제목, 설명, `data-id`를 바꿉니다.
3. 새 `script.js`에 `labels`, `html(improved, settings)`, `setup(context)`를 작성합니다. 필요한 경우 `controls`와 `css(settings)`를 추가합니다. `setup`이 반환한 함수는 공통 실행 버튼에서 호출됩니다.
4. `assets/common.js`의 카탈로그 미리보기와 메인 페이지 실습 개수를 갱신합니다. 비교, 설정 초기화, 코드 복사와 모바일 레이아웃을 확인합니다.

## 참고 자료

- Frank Thomas, Ollie Johnston, *Disney Animation: The Illusion of Life* (1981). 애니메이션 12원칙의 출처.
- [Fitts (1954), The information capacity of the human motor system in controlling the amplitude of movement](https://doi.org/10.1037/h0055392)
- [Hick (1952), On the rate of gain of information](https://www2.psychology.uiowa.edu/faculty/mordkoff/InfoProc/pdfs/Hick%201952.pdf)
- [Miller (1956), The Magical Number Seven, Plus or Minus Two](https://cse.buffalo.edu/~rapaport/575/F01/miller56.html)
- Doherty, Thadani (1982), *The Economic Value of Rapid Response Time*. 빠른 응답 시간 연구.
- [RFC 793, Transmission Control Protocol](https://www.rfc-editor.org/info/rfc793/) 및 [RFC 9413, Maintaining Robust Protocols](https://www.rfc-editor.org/info/rfc9413/)
- [Jakob Nielsen, Jakob’s Law of Internet User Experience](https://www.nngroup.com/videos/jakobs-law-internet-ux/)
- [W3C, WCAG 2.5.8 Target Size (Minimum)](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html)
- [MDN, CSS easing functions](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Easing_functions) 및 [Using the Web Animations API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Animations_API/Using_the_Web_Animations_API)
