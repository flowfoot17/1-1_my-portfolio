# 나를 소개하는 포트폴리오 웹사이트 제작 가이드

> **목표:** 제공된 `Daum.html`의 포털형 배치와 정보 밀도를 디자인 참고자료로 삼되, 주제는 **나를 소개하는 개인 포트폴리오**로 구현한다.  
> **진행 방법:** 전체 코드를 한 번에 붙여넣지 않는다. STEP을 순서대로 진행하며 각 단계의 코드만 해당 파일에 추가하고, 브라우저에서 확인한 뒤 다음 단계로 이동한다.

---

## 0. 먼저 이해하기: 어떤 사이트를 만들 것인가?

### 0-1. 디자인 방향

참고 HTML에서 가져올 것은 다음과 같은 **레이아웃 특징**이다.

- 상단에 로고와 메뉴가 있는 헤더
- 페이지 주요 영역으로 이동하는 가로 내비게이션
- 넓은 메인 소개 영역
- 여러 개의 카드가 정돈된 그리드
- 메인 콘텐츠와 보조 정보가 나뉘는 2단 구성
- 흰색 카드, 연한 회색 배경, 얇은 경계선, 둥근 모서리
- 한 화면에서 여러 정보를 빠르게 훑을 수 있는 구성

단, 다음과 같이 개인 포트폴리오에 맞게 바꾼다.

| 포털형 참고 레이아웃 | 개인 소개 웹사이트에서의 역할 |
|---|---|
| 로고·통합 검색 헤더 | 이름/개인 브랜드·내비게이션 |
| 오늘의 소식 메인 영역 | Hero: 인사말·핵심 소개·CTA |
| 주요 서비스 바로가기 | Skills: 기술/역량 카테고리 |
| 뉴스·콘텐츠 카드 | Projects: 내가 만든 프로젝트 |
| 보조 위젯·인기 정보 | About: 프로필·관심사·경험 요약 |
| 하단 링크 | Contact 및 Footer |

**주의:** `Daum.html`의 HTML/CSS/이미지/로고/문구를 복사하지 않는다. 배치와 시각적 분위기만 참고하고, 본인 이름·사진·소개·프로젝트로 새로 만든다.

### 0-2. 최종 페이지 구성

1. Header / Navigation
2. Hero — 이름, 한 줄 소개, CTA 버튼, 프로필 이미지
3. About — 자기소개, 관심 분야, 경험/학습 배경
4. Skills — 기술 스택/역량 카드
5. Projects — GitHub API에서 불러온 저장소 카드
6. Contact — 이름·이메일·메시지 문의 폼
7. Footer — 저작권·GitHub·이메일 등 소셜 링크

### 0-3. 반드시 지킬 기술 조건

- HTML5, CSS3, 순수 JavaScript만 사용한다.
- React, Vue, Angular, jQuery, Bootstrap, Tailwind 등 프레임워크/라이브러리를 사용하지 않는다.
- 외부 CSS 파일 `css/style.css`를 사용한다.
- JavaScript는 `defer` 속성으로 연결한다.
- `var`, HTML의 `onclick`, 인라인 `style=""`을 사용하지 않는다.
- `const`, `let`, `addEventListener`, `querySelector`, `querySelectorAll`을 사용한다.
- Flexbox는 헤더/내비게이션처럼 한 방향 정렬에, Grid는 카드/페이지처럼 행과 열을 함께 배치할 때 사용한다.
- 모바일 퍼스트로 작성하고 768px, 1024px 기준으로 레이아웃을 확장한다.
- GitHub API를 `fetch` + `async/await`로 호출하고 로딩/성공/에러/빈 상태를 모두 표시한다.
- 다크 모드는 `localStorage`에 저장한다.
- GitHub Pages로 배포하고 README에 URL과 스크린샷을 기록한다.

---

## 1. 개발 환경 준비

### STEP 1-1. 프로그램 설치

1. Visual Studio Code 설치
2. Google Chrome 설치
3. Git 설치
4. VS Code에서 `Live Server` 확장 프로그램 설치

### STEP 1-2. 프로젝트 폴더 생성

컴퓨터에 `my-portfolio` 폴더를 만들고 VS Code에서 `File → Open Folder`로 연다.

### STEP 1-3. 아래 구조대로 폴더/파일 생성

```text
my-portfolio/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   ├── main.js
│   ├── navigation.js
│   ├── theme.js
│   ├── github.js
│   └── contact.js
└── images/
    ├── profile.jpg
    └── projects/
```

- `profile.jpg`에는 본인 프로필 사진을 넣는다.
- 사진을 아직 준비하지 못했다면 임시 이미지로 작업하고, 최종 제출 전 본인 이미지로 교체한다.
- 파일명과 경로는 위와 정확히 일치시킨다.

완료 확인:
- [ ] 폴더 구조가 동일하다.
- [ ] 모든 파일이 VS Code 탐색기에 보인다.

---

## 2. HTML 문서와 기본 디자인

### STEP 2-1. `index.html`에 기본 문서 작성

`index.html`을 열고 아래 코드를 **파일 전체에** 붙여넣는다.

```html
<!doctype html>
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="나를 소개하는 개인 포트폴리오 웹사이트">
  <title>노민호 | Personal Portfolio</title>
  <link rel="stylesheet" href="./css/style.css">
  <script src="./js/navigation.js" defer></script>
  <script src="./js/theme.js" defer></script>
  <script src="./js/github.js" defer></script>
  <script src="./js/contact.js" defer></script>
  <script src="./js/main.js" defer></script>
</head>
<body>
  <div class="page-shell">
    <header class="site-header" id="top">
      <div class="header-inner">
        <a class="brand" href="#top" aria-label="페이지 맨 위로">
          <span class="brand-mark">하루</span>
          <span class="brand-name">노민호</span>
        </a>

        <nav class="main-nav" id="main-nav" aria-label="주요 메뉴">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>

        <div class="header-actions">
          <button class="theme-toggle" id="theme-toggle" type="button" aria-label="다크 모드 전환">☾</button>
          <button class="menu-toggle" id="menu-toggle" type="button"
            aria-label="메뉴 열기" aria-expanded="false" aria-controls="main-nav">
            <span></span><span></span><span></span>
          </button>
        </div>
      </div>
    </header>

    <main class="main-content">
      <section class="hero panel" id="hero">
        <div class="hero-copy">
          <p class="eyebrow">HELLO, I'M 노민호</p>
          <h1>안녕하세요,<br><span>나는 청년활동가! 열정적인 사람! 입니다.</span></h1>
          <p class="hero-description">난 열정적인 사람이야. 항상 모든 일에 최선을 다하고 성취하려고 노력하고 있어 그리고 난 항상 포기란 없지 오뚝이 처럼 다시 일어나는 사람이야.
          </p>
          <div class="hero-actions">
            <a class="button button-primary" href="#projects">프로젝트 보기</a>
            <a class="button button-secondary" href="#contact">연락하기</a>
          </div>
        </div>
        <div class="hero-profile">
          <img src="./images/profile.jpg" alt="노민호의 프로필 사진">
          <div class="profile-caption">
            <strong>노민호</strong>
            <span>마케팅, 기획, 문화예술, 로컬, 청년정책, 복지, 사회공헌, 도시재생</span>
          </div>
        </div>
      </section>

      <div class="dashboard-grid">
        <div class="content-column">
          <section class="section panel" id="about">
            <div class="section-heading">
              <div><p class="eyebrow">INTRODUCTION</p><h2>About Me</h2></div>
              <span class="section-index">01</span>
            </div>
            <div class="about-layout">
              <div class="about-text">
                <h3>나는 청년활동가! 열정적인 사람!</h3>
                <p>나는 경남에서 주로 활동하고 있는 청년활동가 노민호입니다.</p>
                <p>김미경 강사님 같은 청년들에게 영감을 줄 수 있는 동기부여가</p>
              </div>
              <ul class="about-facts">
                <li><span>NAME</span><strong>노민호</strong></li>
                <li><span>INTEREST</span><strong>마케팅, 기획, 문화예술, 로컬, 청년정책, 복지, 사회공헌, 도시재생</strong></li>
                <li><span>GOAL</span><strong>김미경 강사님 같은 청년들에게 영감을 줄 수 있는 동기부여가</strong></li>
              </ul>
            </div>
          </section>

          <section class="section panel" id="skills">
            <div class="section-heading">
              <div><p class="eyebrow">WHAT I USE</p><h2>Skills</h2></div>
              <span class="section-index">02</span>
            </div>
            <p class="section-description">배우고 있거나 실제로 사용해 본 기술과 역량을 정리했습니다.</p>
            <div class="skills-grid" id="skills-grid">
              <article class="skill-card"><span class="skill-symbol">H</span><h3>HTML5</h3><p>Semantic Markup</p></article>
              <article class="skill-card"><span class="skill-symbol">C</span><h3>CSS3</h3><p>Layout & Responsive</p></article>
              <article class="skill-card"><span class="skill-symbol">JS</span><h3>JavaScript</h3><p>DOM & Interaction</p></article>
              <article class="skill-card"><span class="skill-symbol">G</span><h3>Git / GitHub</h3><p>Version Control</p></article>
            </div>
          </section>

          <section class="section panel" id="projects">
            <div class="section-heading">
              <div><p class="eyebrow">SELECTED WORK</p><h2>Projects</h2></div>
              <a class="text-link" id="github-profile-link" href="https://github.com/" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
            </div>
            <p class="section-description">GitHub 공개 저장소를 불러옵니다.</p>
            <p class="api-status" id="github-status" role="status" aria-live="polite">프로젝트 정보를 준비하고 있습니다.</p>
            <div class="projects-grid" id="projects-grid"></div>
            <button class="button button-secondary retry-button" id="github-retry" type="button" hidden>다시 시도</button>
          </section>
        </div>

        <aside class="side-column" aria-label="추가 소개 정보">
          <section class="panel side-panel">
            <p class="eyebrow">A LITTLE ABOUT ME</p>
            <h2>Beyond Code</h2>
            <p>마케팅, 기획, 문화예술, 로컬, 청년정책, 복지, 사회공헌, 도시재생</p>
          </section>
          <section class="panel side-panel">
            <p class="eyebrow">CURRENT FOCUS</p>
            <h2>요즘의 관심사</h2>
            <ul class="focus-list">
              <li>코딩</li>
              <li>합창단</li>
              <li>공모전 도전</li>
            </ul>
          </section>
          <section class="panel side-panel">
            <p class="eyebrow">MY MOTTO</p>
            <blockquote>“난 항상 포기란 없지 오뚝이 처럼 다시 일어나는 사람이야.”</blockquote>
          </section>
        </aside>
      </div>

      <section class="section panel contact-panel" id="contact">
        <div class="section-heading">
          <div><p class="eyebrow">LET'S CONNECT</p><h2>Contact</h2></div>
          <span class="section-index">03</span>
        </div>
        <p class="section-description">프로젝트나 협업에 대해 이야기하고 싶다면 메시지를 남겨주세요.</p>
        <form id="contact-form" novalidate>
          <div class="form-grid">
            <div class="form-field">
              <label for="contact-name">이름</label>
              <input id="contact-name" name="name" type="text" autocomplete="name" required>
              <small class="field-error" id="name-error"></small>
            </div>
            <div class="form-field">
              <label for="contact-email">이메일</label>
              <input id="contact-email" name="email" type="email" autocomplete="email" required>
              <small class="field-error" id="email-error"></small>
            </div>
          </div>
          <div class="form-field">
            <label for="contact-message">메시지</label>
            <textarea id="contact-message" name="message" rows="5" required></textarea>
            <small class="field-error" id="message-error"></small>
          </div>
          <p id="form-status" class="form-status" role="status" aria-live="polite"></p>
          <button class="button button-primary" type="submit">메시지 확인하기</button>
          <p class="form-note">현재 버전은 입력값 검증 데모입니다. 실제 이메일 전송은 STEP 12에서 별도 연동할 수 있습니다.</p>
        </form>
      </section>
    </main>

    <footer class="site-footer">
      <div class="footer-inner">
        <a class="brand" href="#top"><span class="brand-mark">N</span><span class="brand-name">노민호</span></a>
        <p>© <span id="current-year"></span> 노민호. Built with HTML, CSS & JavaScript.</p>
        <div class="social-links">
          <a href="https://github.com/[본인 GitHub 아이디]" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
          <a href="mailto:[본인 이메일]">Email ↗</a>
        </div>
      </div>
    </footer>
  </div>
</body>
</html>
```

**이 단계에서 직접 바꿀 부분**
- `노민호`, `[이니셜]`
- Hero 한 줄 소개와 설명
- About 문단과 사실 정보
- 취미/관심사/좌우명
- GitHub 아이디와 이메일
- 프로필 사진 파일 `images/profile.jpg`

지금은 문구를 임시로 둬도 된다. 모든 기능이 완성된 뒤 최종적으로 본인 정보로 바꿔도 된다.

### STEP 2-2. `css/style.css`에 기본 디자인 작성

`style.css`에 아래 코드를 붙여넣는다.

```css
:root {
  --bg: #f4f6f9;
  --surface: #ffffff;
  --surface-soft: #f8faff;
  --text: #202633;
  --muted: #788292;
  --line: #e7ebf1;
  --primary: #4268d5;
  --primary-soft: #edf2ff;
  --shadow: 0 8px 28px rgba(31, 48, 82, 0.06);
  --radius: 18px;
  --content-width: 1180px;
  --space: 22px;
}

*,
*::before,
*::after {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
  scroll-padding-top: 110px;
}

body {
  margin: 0;
  min-width: 320px;
  background: var(--bg);
  color: var(--text);
  font-family: Arial, "Noto Sans KR", sans-serif;
  line-height: 1.65;
}

a {
  color: inherit;
  text-decoration: none;
}

button,
input,
textarea {
  font: inherit;
}

button,
a {
  -webkit-tap-highlight-color: transparent;
}

img {
  display: block;
  max-width: 100%;
}

button {
  cursor: pointer;
}

.page-shell {
  width: min(var(--content-width), calc(100% - 40px));
  margin-inline: auto;
}

.panel {
  border: 1px solid var(--line);
  border-radius: var(--radius);
  background: var(--surface);
  box-shadow: var(--shadow);
}

.eyebrow {
  margin: 0 0 7px;
  color: var(--primary);
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 1.7px;
}

.section {
  margin-top: 22px;
  padding: 26px;
  scroll-margin-top: 110px;
}

.section-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 15px;
  margin-bottom: 18px;
}

.section-heading h2 {
  margin: 0;
  font-size: 23px;
  line-height: 1.25;
}

.section-index {
  color: #b5bdca;
  font-size: 22px;
  font-weight: 800;
}

.section-description {
  margin: -5px 0 18px;
  color: var(--muted);
  font-size: 13px;
}

.button {
  display: inline-flex;
  min-height: 43px;
  align-items: center;
  justify-content: center;
  padding: 0 18px;
  border: 1px solid transparent;
  border-radius: 10px;
  font-size: 13px;
  font-weight: 700;
  transition: transform 0.2s, background-color 0.2s, box-shadow 0.2s;
}

.button:hover {
  transform: translateY(-2px);
}

.button-primary {
  background: var(--primary);
  color: #fff;
  box-shadow: 0 5px 14px rgba(66, 104, 213, 0.2);
}

.button-primary:hover {
  box-shadow: 0 8px 18px rgba(66, 104, 213, 0.28);
}

.button-secondary {
  border-color: var(--line);
  background: var(--surface);
  color: var(--text);
}

.text-link {
  color: var(--primary);
  font-size: 12px;
  font-weight: 700;
}
```

완료 확인:
- [ ] 브라우저에서 페이지가 열리고 기본 글꼴/배경이 적용된다.
- [ ] Console에 CSS 경로 오류가 없다.

---

## 3. 헤더와 Hero를 포털형 디자인으로 완성

### STEP 3-1. `css/style.css` 맨 아래에 헤더 스타일 추가

```css
.site-header {
  position: sticky;
  z-index: 100;
  top: 0;
  margin: 0 -20px 22px;
  border: 1px solid var(--line);
  border-top: 0;
  border-radius: 0 0 16px 16px;
  background: var(--surface);
  transition: box-shadow 0.2s, background-color 0.2s;
}

.site-header.is-scrolled {
  box-shadow: 0 7px 24px rgba(31, 48, 82, 0.1);
}

.header-inner {
  display: flex;
  width: min(var(--content-width), calc(100% - 40px));
  min-height: 72px;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  margin: auto;
}

.brand {
  display: inline-flex;
  flex: 0 0 auto;
  align-items: center;
  gap: 9px;
  font-weight: 800;
}

.brand-mark {
  display: grid;
  width: 35px;
  height: 35px;
  place-items: center;
  border-radius: 11px;
  background: var(--primary);
  color: #fff;
  font-size: 12px;
}

.brand-name {
  font-size: 17px;
}

.main-nav {
  display: flex;
  align-items: center;
  gap: 27px;
  margin-left: auto;
}

.main-nav a {
  color: var(--muted);
  font-size: 12px;
  font-weight: 700;
  transition: color 0.2s;
}

.main-nav a:hover,
.main-nav a.is-active {
  color: var(--primary);
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

.theme-toggle,
.menu-toggle {
  display: grid;
  width: 38px;
  height: 38px;
  place-items: center;
  border: 1px solid var(--line);
  border-radius: 10px;
  background: var(--surface);
  color: var(--text);
}

.menu-toggle {
  display: none;
  padding: 8px;
}

.menu-toggle span {
  display: block;
  width: 17px;
  height: 2px;
  margin: 2px 0;
  background: currentColor;
}

.hero {
  display: grid;
  min-height: 320px;
  grid-template-columns: minmax(0, 1.5fr) minmax(210px, 0.8fr);
  align-items: center;
  gap: 30px;
  padding: 38px 42px;
  background: linear-gradient(115deg, var(--surface) 55%, var(--primary-soft));
}

.hero h1 {
  margin: 0;
  font-size: clamp(32px, 4vw, 47px);
  line-height: 1.2;
  letter-spacing: -1.8px;
}

.hero h1 span {
  color: var(--primary);
}

.hero-description {
  max-width: 570px;
  margin: 16px 0 20px;
  color: var(--muted);
  font-size: 14px;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 9px;
}

.hero-profile {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  gap: 12px;
}

.hero-profile img {
  width: 170px;
  height: 170px;
  border: 7px solid var(--surface);
  border-radius: 50%;
  object-fit: cover;
  box-shadow: 0 8px 25px rgba(31, 48, 82, 0.12);
}

.profile-caption {
  display: grid;
  text-align: center;
}

.profile-caption span {
  color: var(--muted);
  font-size: 11px;
}
```

완료 확인:
- [ ] 헤더가 상단에 붙어 있다.
- [ ] 로고는 왼쪽, 메뉴는 오른쪽에 배치된다.
- [ ] Hero는 소개 글과 프로필 이미지가 좌우로 나뉜다.
- [ ] 버튼에 마우스를 올리면 움직임이 보인다.

---

## 4. About와 보조 정보 카드 디자인

### STEP 4-1. `css/style.css` 맨 아래에 추가

```css
.dashboard-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 270px;
  align-items: start;
  gap: 22px;
  margin-top: 22px;
}

.content-column,
.side-column {
  min-width: 0;
}

.about-layout {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 210px;
  gap: 24px;
}

.about-text h3 {
  margin: 0 0 10px;
  font-size: 17px;
}

.about-text p {
  margin: 0 0 10px;
  color: var(--muted);
  font-size: 13px;
}

.about-facts {
  display: grid;
  gap: 8px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.about-facts li {
  display: grid;
  gap: 1px;
  padding: 10px 12px;
  border: 1px solid var(--line);
  border-radius: 10px;
  background: var(--surface-soft);
}

.about-facts span {
  color: var(--muted);
  font-size: 9px;
  font-weight: 800;
  letter-spacing: 1px;
}

.about-facts strong {
  font-size: 12px;
}

.side-column {
  display: grid;
  gap: 16px;
}

.side-panel {
  padding: 20px;
}

.side-panel h2 {
  margin: 0 0 8px;
  font-size: 17px;
}

.side-panel p,
.side-panel blockquote {
  margin: 0;
  color: var(--muted);
  font-size: 12px;
}

.side-panel blockquote {
  color: var(--text);
  font-size: 15px;
  font-weight: 700;
}

.focus-list {
  display: grid;
  gap: 8px;
  margin: 0;
  padding-left: 17px;
  color: var(--muted);
  font-size: 12px;
}
```

완료 확인:
- [ ] About 안에 자기소개와 정보 목록이 좌우로 보인다.
- [ ] 오른쪽에 관심사/좌우명 카드가 세로로 정렬된다.

---

## 5. Skills 카드 만들기

### STEP 5-1. `css/style.css` 맨 아래에 추가

```css
.skills-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 11px;
}

.skill-card {
  min-width: 0;
  padding: 15px 12px;
  border: 1px solid var(--line);
  border-radius: 13px;
  background: var(--surface-soft);
  transition: transform 0.2s, box-shadow 0.2s;
}

.skill-card:hover {
  transform: translateY(-3px);
  box-shadow: var(--shadow);
}

.skill-symbol {
  display: grid;
  width: 35px;
  height: 35px;
  place-items: center;
  margin-bottom: 10px;
  border-radius: 10px;
  background: var(--primary-soft);
  color: var(--primary);
  font-size: 12px;
  font-weight: 900;
}

.skill-card h3 {
  margin: 0;
  font-size: 12px;
}

.skill-card p {
  margin: 3px 0 0;
  color: var(--muted);
  font-size: 10px;
}
```

**직접 수정할 내용:** Skills의 기술 이름/설명은 실제 본인의 수준과 경험에 맞춘다. 사용하지 않은 기술을 능숙하다고 적지 않는다.

완료 확인:
- [ ] 기술 카드 4개가 가로로 정렬된다.
- [ ] 카드 hover 시 살짝 올라간다.

---

## 6. GitHub API로 Projects 자동 출력

### STEP 6-1. `js/github.js`에 아래 코드 작성

`YOUR_GITHUB_USERNAME`을 본인의 GitHub 아이디로 바꾼다.

```javascript
"use strict";

const GITHUB_USERNAME = "YOUR_GITHUB_USERNAME";
const GITHUB_API_URL =
  `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=6`;

let repositories = [];

const renderRepositories = (items) => {
  const container = document.querySelector("#projects-grid");
  if (!container) return;

  container.replaceChildren();

  const cards = items.map((repo) => {
    const article = document.createElement("article");
    article.className = "project-card reveal";

    const title = document.createElement("h3");
    title.textContent = repo.name;

    const description = document.createElement("p");
    description.textContent = repo.description || "프로젝트 설명이 등록되지 않았습니다.";

    const meta = document.createElement("div");
    meta.className = "project-meta";

    const language = document.createElement("span");
    language.textContent = repo.language || "언어 미지정";

    const stars = document.createElement("span");
    stars.textContent = `★ ${repo.stargazers_count}`;

    meta.append(language, stars);

    const link = document.createElement("a");
    link.href = repo.html_url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = "저장소 보기 ↗";

    article.append(title, description, meta, link);
    return article;
  });

  container.append(...cards);
};

const setApiStatus = (message, state) => {
  const status = document.querySelector("#github-status");
  if (!status) return;
  status.textContent = message;
  status.dataset.state = state;
};

const loadRepositories = async () => {
  const retryButton = document.querySelector("#github-retry");
  const container = document.querySelector("#projects-grid");

  if (GITHUB_USERNAME === "YOUR_GITHUB_USERNAME") {
    setApiStatus("github.js에서 본인의 GitHub 아이디를 입력해 주세요.", "error");
    if (retryButton) retryButton.hidden = true;
    return;
  }

  setApiStatus("프로젝트를 불러오는 중입니다...", "loading");
  if (retryButton) retryButton.hidden = true;
  if (container) container.replaceChildren();

  try {
    const response = await fetch(GITHUB_API_URL);

    if (!response.ok) {
      throw new Error(`GitHub API 응답 오류: ${response.status}`);
    }

    const data = await response.json();

    if (!Array.isArray(data) || data.length === 0) {
      repositories = [];
      setApiStatus("표시할 프로젝트가 없습니다.", "empty");
      return;
    }

    repositories = data;
    renderRepositories(repositories);
    setApiStatus(`${repositories.length}개의 공개 저장소를 불러왔습니다.`, "success");
  } catch (error) {
    console.error("GitHub API 오류:", error);
    setApiStatus("프로젝트를 불러올 수 없습니다. 잠시 후 다시 시도해 주세요.", "error");
    if (retryButton) retryButton.hidden = false;
  }
};

const initializeGitHub = () => {
  const retryButton = document.querySelector("#github-retry");
  retryButton?.addEventListener("click", loadRepositories);

  const profileLink = document.querySelector("#github-profile-link");
  if (profileLink && GITHUB_USERNAME !== "YOUR_GITHUB_USERNAME") {
    profileLink.href = `https://github.com/${GITHUB_USERNAME}`;
  }

  loadRepositories();
};
```

### STEP 6-2. `css/style.css` 맨 아래에 카드 스타일 추가

```css
.projects-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(205px, 1fr));
  gap: 13px;
}

.project-card {
  display: flex;
  min-height: 190px;
  flex-direction: column;
  align-items: flex-start;
  padding: 17px;
  border: 1px solid var(--line);
  border-radius: 14px;
  background: var(--surface);
  box-shadow: 0 5px 18px rgba(31, 48, 82, 0.04);
  transition: transform 0.2s, box-shadow 0.2s;
}

.project-card:hover {
  transform: translateY(-3px);
  box-shadow: var(--shadow);
}

.project-card h3 {
  margin: 0 0 8px;
  overflow-wrap: anywhere;
  font-size: 14px;
}

.project-card p {
  margin: 0 0 12px;
  color: var(--muted);
  font-size: 11px;
}

.project-meta {
  display: flex;
  gap: 12px;
  margin-top: auto;
  color: var(--muted);
  font-size: 10px;
}

.project-card a {
  margin-top: 12px;
  color: var(--primary);
  font-size: 11px;
  font-weight: 800;
}

.api-status {
  min-height: 22px;
  color: var(--muted);
  font-size: 12px;
}

.api-status[data-state="error"] {
  color: #c34a4a;
}

.retry-button {
  margin-top: 14px;
}
```

### STEP 6-3. API 상태 확인

1. 본인 GitHub 아이디를 `github.js`에 입력한다.
2. Live Server에서 페이지를 연다.
3. Projects 영역에 저장소 카드가 보이는지 확인한다.
4. 존재하지 않는 아이디를 잠시 넣어 에러 메시지/재시도 버튼을 테스트한 뒤 본인 아이디로 되돌린다.
5. 저장소가 하나도 없는 계정이면 빈 상태 문구가 나오는지 확인한다.

**API 주의:** 인증 없이 GitHub API를 호출하면 시간당 요청 제한이 있다. 반복 새로고침을 피한다. 403 등 API 오류가 발생하면 이 가이드의 에러 상태가 표시되어야 한다.

완료 확인:
- [ ] 로딩 중 문구가 보인다.
- [ ] 성공하면 저장소 카드가 생성된다.
- [ ] 에러 시 안내와 재시도 버튼이 보인다.
- [ ] 저장소가 없으면 빈 상태 문구가 보인다.

---

## 7. 다크 모드와 상태 유지

### STEP 7-1. `css/style.css` 맨 위 `:root` 아래에 추가

```css
:root[data-theme="dark"] {
  color-scheme: dark;
  --bg: #151a23;
  --surface: #202735;
  --surface-soft: #252f40;
  --text: #edf1f7;
  --muted: #a4afbf;
  --line: #354153;
  --primary: #91aaff;
  --primary-soft: #303d5d;
  --shadow: 0 8px 28px rgba(0, 0, 0, 0.18);
}
```

### STEP 7-2. `js/theme.js`에 코드 작성

```javascript
"use strict";

const applyTheme = (theme) => {
  document.documentElement.dataset.theme = theme;
  localStorage.setItem("portfolio-theme", theme);

  const button = document.querySelector("#theme-toggle");
  if (button) {
    button.textContent = theme === "dark" ? "☀" : "☾";
    button.setAttribute(
      "aria-label",
      theme === "dark" ? "라이트 모드로 전환" : "다크 모드로 전환"
    );
  }
};

const initializeTheme = () => {
  const savedTheme = localStorage.getItem("portfolio-theme") || "light";
  applyTheme(savedTheme);

  const button = document.querySelector("#theme-toggle");
  button?.addEventListener("click", () => {
    const currentTheme = document.documentElement.dataset.theme;
    const nextTheme = currentTheme === "dark" ? "light" : "dark";
    applyTheme(nextTheme);
  });
};
```

완료 확인:
- [ ] 달 모양 버튼을 누르면 다크 모드로 바뀐다.
- [ ] 다시 누르면 라이트 모드로 바뀐다.
- [ ] 새로고침해도 마지막 테마가 유지된다.

---

## 8. 모바일 햄버거 메뉴와 스크롤 이벤트

### STEP 8-1. `js/navigation.js`에 코드 작성

```javascript
"use strict";

const initializeNavigation = () => {
  const menuButton = document.querySelector("#menu-toggle");
  const navigation = document.querySelector("#main-nav");
  const header = document.querySelector(".site-header");

  menuButton?.addEventListener("click", () => {
    const isActive = navigation.classList.toggle("active");
    menuButton.classList.toggle("active", isActive);
    menuButton.setAttribute("aria-expanded", String(isActive));
    menuButton.setAttribute("aria-label", isActive ? "메뉴 닫기" : "메뉴 열기");
  });

  navigation?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navigation.classList.remove("active");
      menuButton?.classList.remove("active");
      menuButton?.setAttribute("aria-expanded", "false");
    });
  });

  window.addEventListener("scroll", () => {
    header?.classList.toggle("is-scrolled", window.scrollY > 60);
  }, { passive: true });
};
```

### STEP 8-2. `css/style.css`에 모바일 메뉴 버튼 스타일 추가

```css
.menu-toggle {
  display: none;
  align-content: center;
}

.menu-toggle.active {
  background: var(--primary-soft);
}
```

### STEP 8-3. 스크롤 탑 버튼 추가

`index.html`에서 `</main>` 바로 앞, Contact 섹션 뒤에 추가한다.

```html
<button class="scroll-top" id="scroll-top" type="button" aria-label="페이지 맨 위로 이동">↑</button>
```

`js/navigation.js`의 `initializeNavigation` 함수 마지막 부분에 아래 코드를 추가한다.

```javascript
  const scrollTopButton = document.querySelector("#scroll-top");

  window.addEventListener("scroll", () => {
    scrollTopButton?.classList.toggle("visible", window.scrollY > 300);
  }, { passive: true });

  scrollTopButton?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
```

`css/style.css`에 추가한다.

```css
.scroll-top {
  position: fixed;
  right: 25px;
  bottom: 25px;
  z-index: 90;
  width: 44px;
  height: 44px;
  border: 1px solid var(--line);
  border-radius: 50%;
  background: var(--surface);
  color: var(--text);
  opacity: 0;
  pointer-events: none;
  transform: translateY(8px);
  transition: opacity 0.2s, transform 0.2s;
}

.scroll-top.visible {
  opacity: 1;
  pointer-events: auto;
  transform: translateY(0);
}
```

완료 확인:
- [ ] 모바일에서 햄버거 버튼이 보인다.
- [ ] 누르면 메뉴가 열리고 다시 누르면 닫힌다.
- [ ] 메뉴 링크 클릭 후 메뉴가 닫힌다.
- [ ] 60px 이상 스크롤하면 헤더 그림자가 보인다.
- [ ] 300px 이상 스크롤하면 위로 버튼이 보인다.
- [ ] 위로 버튼을 누르면 부드럽게 맨 위로 이동한다.

---

## 9. Contact 폼 유효성 검사

### STEP 9-1. `js/contact.js`에 코드 작성

```javascript
"use strict";

const initializeContactForm = () => {
  const form = document.querySelector("#contact-form");
  const status = document.querySelector("#form-status");

  if (!form || !status) return;

  const nameInput = document.querySelector("#contact-name");
  const emailInput = document.querySelector("#contact-email");
  const messageInput = document.querySelector("#contact-message");

  const fields = [
    {
      input: nameInput,
      error: document.querySelector("#name-error"),
      validate: (value) => value.length > 0 ? "" : "이름을 입력해 주세요."
    },
    {
      input: emailInput,
      error: document.querySelector("#email-error"),
      validate: (value) => {
        if (!value) return "이메일을 입력해 주세요.";
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
          ? ""
          : "올바른 이메일 형식으로 입력해 주세요.";
      }
    },
    {
      input: messageInput,
      error: document.querySelector("#message-error"),
      validate: (value) => value.length > 0 ? "" : "메시지를 입력해 주세요."
    }
  ];

  fields.forEach(({ input, error, validate }) => {
    input.addEventListener("input", () => {
      const message = validate(input.value.trim());
      error.textContent = message;
      input.setAttribute("aria-invalid", String(Boolean(message)));
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    let isValid = true;

    fields.forEach(({ input, error, validate }) => {
      const message = validate(input.value.trim());
      error.textContent = message;
      input.setAttribute("aria-invalid", String(Boolean(message)));
      if (message) isValid = false;
    });

    if (!isValid) {
      status.textContent = "입력 내용을 확인해 주세요.";
      return;
    }

    status.textContent = "입력이 확인되었습니다. (현재 데모에서는 실제 전송되지 않습니다.)";
    form.reset();

    fields.forEach(({ input, error }) => {
      error.textContent = "";
      input.setAttribute("aria-invalid", "false");
    });
  });
};
```

### STEP 9-2. `css/style.css`에 폼 스타일 추가

```css
.contact-panel {
  margin-top: 22px;
  margin-bottom: 30px;
}

#contact-form {
  display: grid;
  gap: 14px;
}

.form-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
}

.form-field {
  display: grid;
  gap: 6px;
}

.form-field label {
  font-size: 12px;
  font-weight: 700;
}

.form-field input,
.form-field textarea {
  width: 100%;
  padding: 11px 12px;
  border: 1px solid var(--line);
  border-radius: 9px;
  outline: none;
  background: var(--surface-soft);
  color: var(--text);
  transition: border-color 0.2s, box-shadow 0.2s;
}

.form-field input:focus,
.form-field textarea:focus {
  border-color: var(--primary);
  box-shadow: 0 0 0 3px var(--primary-soft);
}

.field-error {
  min-height: 16px;
  color: #d34e58;
  font-size: 10px;
}

.form-field [aria-invalid="true"] {
  border-color: #d34e58;
}

.form-status,
.form-note {
  margin: 0;
  color: var(--muted);
  font-size: 11px;
}

#contact-form .button {
  justify-self: start;
}
```

완료 확인:
- [ ] 이름/이메일/메시지를 비워서 제출하면 각 필드 아래 오류가 나온다.
- [ ] 잘못된 이메일 형식을 검사한다.
- [ ] 입력하는 동안 오류 메시지가 갱신된다.
- [ ] 정상 제출 시 성공 메시지가 나온다.
- [ ] `event.preventDefault()`로 새로고침이 발생하지 않는다.

---

## 10. Footer와 전체 페이지 마무리

### STEP 10-1. `css/style.css`에 Footer 스타일 추가

```css
.site-footer {
  margin: 0 -20px;
  padding: 22px 20px;
  border-top: 1px solid var(--line);
  background: var(--surface);
}

.footer-inner {
  display: flex;
  width: min(var(--content-width), 100%);
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
  margin: auto;
}

.footer-inner p,
.social-links {
  margin: 0;
  color: var(--muted);
  font-size: 10px;
}

.social-links {
  display: flex;
  gap: 14px;
}

.social-links a:hover {
  color: var(--primary);
}
```

### STEP 10-2. `js/main.js` 작성

```javascript
"use strict";

document.addEventListener("DOMContentLoaded", () => {
  initializeNavigation();
  initializeTheme();
  initializeGitHub();
  initializeContactForm();

  const year = document.querySelector("#current-year");
  if (year) {
    year.textContent = String(new Date().getFullYear());
  }
});
```

완료 확인:
- [ ] Footer에 이름/저작권/소셜 링크가 보인다.
- [ ] 연도가 자동으로 표시된다.
- [ ] 모든 JS 기능이 페이지 로드 후 실행된다.

---

## 11. 반응형 디자인 적용

**중요:** 모바일 퍼스트를 기준으로 한다. 기본 스타일은 작은 화면에서 먼저 읽기 편하도록 작성하고, 아래 미디어 쿼리로 태블릿과 데스크톱을 확장한다.

### STEP 11-1. `css/style.css` 맨 아래에 추가

```css
/* 태블릿: 768px 이상 */
@media (min-width: 768px) {
  .page-shell {
    width: min(var(--content-width), calc(100% - 48px));
  }
}

/* 데스크톱: 1024px 이상 */
@media (min-width: 1024px) {
  .hero {
    grid-template-columns: minmax(0, 1.5fr) minmax(230px, 0.8fr);
  }

  .dashboard-grid {
    grid-template-columns: minmax(0, 1fr) 270px;
  }
}

/* 모바일: 767px 이하 */
@media (max-width: 767px) {
  .page-shell {
    width: calc(100% - 28px);
  }

  .site-header {
    margin-inline: -14px;
    border-radius: 0 0 12px 12px;
  }

  .header-inner {
    width: calc(100% - 28px);
    min-height: 64px;
    gap: 10px;
  }

  .brand-name {
    font-size: 14px;
  }

  .main-nav {
    position: absolute;
    top: 64px;
    right: 14px;
    left: 14px;
    display: none;
    align-items: stretch;
    flex-direction: column;
    gap: 0;
    padding: 8px;
    border: 1px solid var(--line);
    border-radius: 12px;
    background: var(--surface);
    box-shadow: var(--shadow);
  }

  .main-nav.active {
    display: flex;
  }

  .main-nav a {
    padding: 10px;
  }

  .menu-toggle {
    display: grid;
  }

  .hero {
    grid-template-columns: 1fr;
    gap: 22px;
    padding: 25px 20px;
  }

  .hero h1 {
    font-size: 34px;
  }

  .hero-profile {
    flex-direction: row;
    justify-content: flex-start;
  }

  .hero-profile img {
    width: 86px;
    height: 86px;
    border-width: 4px;
  }

  .profile-caption {
    text-align: left;
  }

  .dashboard-grid {
    grid-template-columns: 1fr;
    gap: 0;
  }

  .section {
    padding: 20px 16px;
  }

  .about-layout {
    grid-template-columns: 1fr;
  }

  .skills-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .form-grid {
    grid-template-columns: 1fr;
  }

  .footer-inner {
    align-items: flex-start;
    flex-direction: column;
  }

  .scroll-top {
    right: 14px;
    bottom: 14px;
  }
}
```

### STEP 11-2. 반응형 확인

Chrome 개발자 도구에서 기기 툴바를 켜고 다음 폭을 확인한다.

- 모바일: 390px
- 태블릿: 768px
- 데스크톱: 1280px

완료 확인:
- [ ] 모바일에서 가로 스크롤이 생기지 않는다.
- [ ] 모바일에서 햄버거 메뉴가 작동한다.
- [ ] 태블릿에서 카드가 적절히 줄바꿈된다.
- [ ] 데스크톱에서 Hero와 사이드바가 좌우로 배치된다.

---

## 12. 스크롤 애니메이션 적용

### STEP 12-1. 애니메이션을 적용할 HTML 섹션에 `reveal` 클래스 추가

예시:

```html
<section class="section panel reveal" id="about">
```

같은 방식으로 Skills, Projects, Contact 섹션에도 `reveal`을 추가한다.

### STEP 12-2. `js/main.js`의 DOMContentLoaded 안 마지막에 함수 호출 추가

```javascript
  initializeScrollReveal();
```

### STEP 12-3. `js/main.js`의 DOMContentLoaded 이벤트 위에 함수 추가

```javascript
const initializeScrollReveal = () => {
  const targets = document.querySelectorAll(".reveal");

  if (!("IntersectionObserver" in window)) {
    targets.forEach((target) => target.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  targets.forEach((target) => observer.observe(target));
};
```

### STEP 12-4. `css/style.css`에 추가

```css
.reveal {
  opacity: 0;
  transform: translateY(16px);
  transition: opacity 0.55s ease, transform 0.55s ease;
}

.reveal.is-visible {
  opacity: 1;
  transform: translateY(0);
}

@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }

  .reveal,
  .button,
  .skill-card {
    transition: none;
  }

  .reveal {
    opacity: 1;
    transform: none;
  }
}
```

완료 확인:
- [ ] 화면을 아래로 스크롤하면 섹션이 나타난다.
- [ ] IntersectionObserver threshold가 0.2로 설정되어 있다.
- [ ] 모션 감소 설정에서도 콘텐츠가 보인다.

---

## 13. 최종 점검: 과제 요구사항 전부 확인

### 필수 기능 체크리스트

| 요구사항 | 구현 위치 | 확인 |
|---|---|---|
| Hero 섹션 | `index.html` | [ ] |
| About 섹션 | `index.html` | [ ] |
| Skills 섹션 | `index.html` | [ ] |
| Projects 섹션 | `index.html`, `github.js` | [ ] |
| Contact 폼 | `index.html`, `contact.js` | [ ] |
| Footer | `index.html`, `style.css` | [ ] |
| 시맨틱 태그 | header/nav/main/section/article/footer | [ ] |
| 이미지 alt | 프로필 이미지 | [ ] |
| label-for/id 연결 | Contact 폼 | [ ] |
| Flexbox | 헤더/내비게이션 | [ ] |
| Grid | Hero/콘텐츠/프로젝트 카드 | [ ] |
| CSS 변수 | `:root` | [ ] |
| 다크 CSS 변수 | `[data-theme="dark"]` | [ ] |
| 모바일 퍼스트 반응형 | 미디어 쿼리 | [ ] |
| 768px/1024px | 미디어 쿼리 | [ ] |
| hover/transition/shadow | 버튼·카드 | [ ] |
| defer | script 태그 | [ ] |
| const/let | JS 전체 | [ ] |
| addEventListener | JS 전체 | [ ] |
| querySelector | JS 전체 | [ ] |
| click/submit/scroll/input | JS 전체 | [ ] |
| preventDefault | Contact submit | [ ] |
| 화살표 함수 | JS 전체 | [ ] |
| 템플릿 리터럴 | GitHub API URL/카드 메타 | [ ] |
| 구조분해 할당 | 아래 보완 STEP | [ ] |
| map | GitHub 카드 생성 | [ ] |
| filter | 아래 보완 STEP | [ ] |
| forEach | 폼/내비게이션/애니메이션 | [ ] |
| fetch/async/await | `github.js` | [ ] |
| try/catch | `github.js` | [ ] |
| API 로딩/성공/에러/빈 상태 | `github.js` | [ ] |
| localStorage 테마 유지 | `theme.js` | [ ] |
| IntersectionObserver ≥ 0.2 | `main.js` | [ ] |
| GitHub Pages | 배포 단계 | [ ] |

### STEP 13-1. 구조분해 할당 사용 확인

`js/github.js`의 `renderRepositories` 함수 안에서 `items.map((repo) => {` 부분을 다음과 같이 바꾼다.

기존:
```javascript
const cards = items.map((repo) => {
```

변경:
```javascript
const cards = items.map(({ name, description, language, stargazers_count, html_url }) => {
```

그리고 함수 안의 `repo.name`, `repo.description`, `repo.language`, `repo.stargazers_count`, `repo.html_url`을 각각 `name`, `description`, `language`, `stargazers_count`, `html_url`로 바꾼다.

### STEP 13-2. filter 사용 추가

`js/github.js`에서 `renderRepositories` 함수 아래에 다음 함수를 추가한다.

```javascript
const getJavaScriptRepositories = (items) => {
  return items.filter((repo) => repo.language === "JavaScript");
};
```

이 함수는 선택 보너스 필터에서 사용할 수 있다. 최소 필수 조건은 `map`으로 카드 생성, `forEach`로 이벤트 연결, 구조분해 할당 사용까지 확인한다. 필터 UI를 추가하고 싶다면 버튼을 별도로 만들어 이 함수를 호출한다.

---

## 14. README에 실제 결과물 기록하기

이 문서는 개발 지침이다. 프로젝트 저장소의 `README.md`에는 아래 항목을 **본인이 개발한 결과로 채워서** 별도로 작성한다.

```markdown
# 노민호 - Personal Portfolio

## 프로젝트 소개
[이 사이트를 만든 목적과 본인 소개]

## 사용 기술
- HTML5
- CSS3
- Vanilla JavaScript
- GitHub API
- GitHub Pages

## 주요 기능
- 반응형 개인 포트폴리오
- 다크 모드 및 localStorage 저장
- 모바일 햄버거 내비게이션
- GitHub API 프로젝트 목록
- Contact 폼 유효성 검사
- 스크롤 애니메이션

## 배포 주소
[GitHub Pages URL 붙여넣기]

## GitHub 저장소
[GitHub Repository URL 붙여넣기]

## 스크린샷
### Desktop
[데스크톱 스크린샷 삽입]

### Mobile
[모바일 스크린샷 삽입]

### Dark Mode
[다크 모드 스크린샷 삽입]
```

**직접 넣어야 하는 결과물 표시**
- `[본인 이름/소개]`: 실제 본인 정보
- `[프로필 이미지]`: `images/profile.jpg`
- `[GitHub 아이디]`: API 사용자명
- `[GitHub URL]`: 저장소 링크
- `[배포 URL]`: GitHub Pages 주소
- `[스크린샷 삽입]`: 개발 완료 후 실제 캡처 이미지

---

## 15. GitHub Pages 배포

### STEP 15-1. GitHub 저장소 생성

1. GitHub에 로그인한다.
2. New repository를 선택한다.
3. 저장소 이름을 `my-portfolio`로 입력한다.
4. Public으로 생성한다.

### STEP 15-2. 로컬 프로젝트에서 Git 명령 실행

VS Code의 Terminal을 열고 프로젝트 폴더 위치에서 실행한다.

```bash
git init
git add .
git commit -m "Build personal portfolio website"
git branch -M main
git remote add origin https://github.com/[본인 GitHub 아이디]/my-portfolio.git
git push -u origin main
```

`[본인 GitHub 아이디]`를 실제 아이디로 바꾼다. 이미 remote가 연결되어 있다면 `git remote add origin`은 반복 실행하지 않는다.

### STEP 15-3. GitHub Pages 설정

1. GitHub 저장소에서 Settings를 연다.
2. 왼쪽 메뉴 Pages를 선택한다.
3. Build and deployment에서 `Deploy from a branch`를 선택한다.
4. Branch는 `main`, 폴더는 `/ (root)`로 설정한다.
5. Save를 누른다.
6. 배포 완료 후 표시되는 주소를 연다.

### STEP 15-4. 배포 URL에서 반드시 재검사

- [ ] 프로필 사진이 보인다.
- [ ] CSS가 적용된다.
- [ ] 메뉴 앵커가 올바른 섹션으로 이동한다.
- [ ] 모바일 메뉴가 열린다.
- [ ] 다크 모드와 새로고침 후 유지가 동작한다.
- [ ] GitHub API가 저장소를 불러온다.
- [ ] Contact 폼 유효성 검사가 동작한다.
- [ ] 브라우저 Console에 치명적 오류가 없다.

---

## 16. 제출 전 스크린샷과 개인 정보 입력

아래 파일을 직접 캡처해서 `images/` 폴더에 저장한다.

```text
images/
├── profile.jpg
├── desktop.png
├── mobile.png
└── dark-mode.png
```

직접 작성:

```text
프로젝트명:
본인 이름:
한 줄 소개:
GitHub 사용자명:
GitHub 저장소 URL:
GitHub Pages URL:

개발 중 가장 어려웠던 점:
그 문제를 해결한 방법:
이번 프로젝트에서 배운 점:
다음에 개선하고 싶은 기능:
```

---

## 17. 내가 설명할 수 있어야 하는 핵심 개념

완성만 하는 것이 아니라 아래 질문에 본인 말로 답할 수 있어야 한다.

1. 왜 `header`, `nav`, `main`, `section`, `footer` 같은 시맨틱 태그를 사용했는가?
2. 헤더에서 Flexbox를 선택한 이유는 무엇인가?
3. 프로젝트 카드에서 Grid를 선택한 이유는 무엇인가?
4. `querySelector`로 요소를 찾고 `addEventListener`로 이벤트를 연결하는 과정은?
5. `const`와 `let`의 차이는?
6. 화살표 함수는 어떻게 작성하고 어떤 곳에 사용했는가?
7. 구조분해 할당은 GitHub 데이터에서 어떻게 사용했는가?
8. `map`과 `filter`는 어떤 차이가 있는가?
9. `fetch`와 `async/await`는 왜 필요한가?
10. API 로딩/성공/에러/빈 상태를 어떤 UI로 표현했는가?
11. 다크 모드 클릭 → 상태 변경 → 화면 업데이트 흐름은?
12. Contact 입력 → 검증 → 오류 메시지 표시 흐름은?
13. IntersectionObserver의 threshold 0.2는 어떤 의미인가?

### 이벤트 → 상태 → 화면 업데이트 예시

| 기능 | 이벤트 | 상태 변화 | 화면 업데이트 |
|---|---|---|---|
| 다크 모드 | 버튼 click | theme light/dark | `data-theme` 변경 |
| GitHub | fetch 요청 | loading/success/error/empty | 프로젝트 상태 문구/카드 변경 |
| Contact | input/submit | 유효/오류 | 필드별 에러 문구 변경 |
| 메뉴 | 버튼 click | active 여부 | 메뉴 표시/숨김 |
| 스크롤 | scroll | scrollY 기준 통과 | 헤더/위로 버튼 클래스 변경 |

---

## 18. 문제 발생 시 확인할 것

| 증상 | 확인할 내용 |
|---|---|
| CSS가 적용되지 않음 | `./css/style.css` 경로와 파일명 확인 |
| JS 기능이 작동하지 않음 | script 경로, `defer`, Console 오류 확인 |
| 프로필 이미지가 안 보임 | `images/profile.jpg` 파일명/확장자 확인 |
| GitHub 저장소가 안 보임 | GitHub 아이디, 공개 저장소 여부, API 제한 확인 |
| 다크 모드가 저장되지 않음 | localStorage 키와 Console 오류 확인 |
| 모바일 메뉴가 안 열림 | `menu-toggle`, `main-nav` id가 HTML과 JS에서 같은지 확인 |
| 폼 오류가 표시되지 않음 | label/input id와 error id 확인 |
| 배포 페이지에서만 깨짐 | 파일명 대소문자와 상대경로 확인 |

---

## 최종 완료 판정

다음 조건을 전부 만족해야 제출 가능한 완성본이다.

- [ ] 참고 HTML의 포털형 배치에서 영감을 받은 개인 소개 디자인이다.
- [ ] Hero, About, Skills, Projects, Contact, Footer가 모두 있다.
- [ ] 시맨틱 HTML을 사용했다.
- [ ] 모바일/태블릿/데스크톱에서 레이아웃이 정상이다.
- [ ] 다크 모드가 동작하고 새로고침 후에도 유지된다.
- [ ] 햄버거 메뉴, 부드러운 스크롤, 스크롤 탑, 헤더 변화가 동작한다.
- [ ] IntersectionObserver 애니메이션이 동작한다.
- [ ] Contact 폼의 필수값과 이메일 형식 검사가 동작한다.
- [ ] GitHub API Projects가 동작하고 로딩/성공/에러/빈 상태가 모두 구현되어 있다.
- [ ] 순수 HTML/CSS/JavaScript만 사용했다.
- [ ] GitHub Pages로 배포했다.
- [ ] 저장소 URL, 배포 URL, 데스크톱/모바일/다크모드 스크린샷을 준비했다.
- [ ] 핵심 개념 질문에 본인 말로 설명할 수 있다.

**진행 원칙:** 각 STEP이 끝날 때마다 저장 → 브라우저 새로고침 → 완료 항목 확인을 반복한다. 오류가 있으면 다음 단계로 넘어가지 말고 현재 단계에서 해결한다.
