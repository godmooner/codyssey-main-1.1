# Codyssey Main 1-1 — 나를 소개하는 웹페이지

## 1. 프로젝트 개요

HTML, CSS, JavaScript만으로 만든 반응형 포트폴리오 사이트다. 외부 라이브러리는 사용하지 않았다. GitHub API로 내 저장소 목록을 불러와서 Projects 섹션에 카드로 보여준다.

- 배포 URL: https://godmooner.github.io/codyssey-main-1.1/
- 저장소: https://github.com/godmooner/codyssey-main-1.1
- 환경: macOS, Apple Silicon, VS Code, Live Server, Chrome

| 언어 | 역할 | 다크 모드에서 하는 일 |
| --- | --- | --- |
| HTML | 뼈대 | 🌙 버튼이 있다 |
| CSS | 옷 | dark일 때는 이런 색이다 |
| JavaScript | 근육 | 누르면 dark로 바꾼다 |

## 2. 실행 방법

배포 URL로 접속하거나, VS Code에서 폴더를 열고 `index.html`을 Live Server로 실행한다.

GitHub API는 인증 없이 시간당 60회까지만 호출할 수 있어서, 짧은 시간에 반복해서 새로고침하지 않는다.

| 기능 | 설명 |
| --- | --- |
| 다크 모드 | 버튼으로 전환하고, 새로고침해도 유지 |
| 햄버거 메뉴 | 768px 미만에서 ☰ 버튼으로 메뉴를 열고 닫음 |
| 부드러운 스크롤 | 메뉴를 누르면 해당 섹션으로 이동 |
| 맨 위로 버튼 | 누르면 페이지 맨 위로 이동 |
| 스크롤 애니메이션 | 섹션이 화면에 들어오면 떠오르듯 나타남 |
| 문의 폼 | 빈칸과 이메일 형식 검사 (실제 전송은 하지 않음) |
| 프로젝트 목록 | GitHub API 연동, 로딩·성공·에러·빈 상태 표시 |

기준값은 아래와 같이 정했다.

| 항목 | 값 |
| --- | --- |
| 맨 위로 버튼 표시 | 스크롤 300px 이상 |
| 메뉴 배경색 변경 | 스크롤 60px 이상 |
| Intersection Observer threshold | 0.2 |
| 브레이크포인트 | 768px(태블릿), 1024px(데스크톱) |

## 3. 수행 체크리스트

- [x] 시맨틱 태그로 Hero, About, Skills, Projects, Contact, Footer 구성
- [x] 메뉴 앵커 링크, 이미지 `alt`, `label`과 입력칸 연결
- [x] CSS 변수로 색상·폰트·간격 관리, 다크 모드 색상 분리
- [x] 메뉴는 Flexbox, 카드는 Grid로 배치
- [x] 모바일 퍼스트, 768px·1024px 브레이크포인트
- [x] 다크 모드, 햄버거 메뉴, 스크롤 반응, 스크롤 애니메이션
- [x] 폼 필수값·이메일 형식 검사, 에러와 성공 메시지
- [x] GitHub API 연동, 로딩·성공·에러·빈 상태와 재시도 버튼
- [x] GitHub Pages 배포
- [x] 제출용 스크린샷 정리

## 4. 코드 흐름 공부 메모

### 4.1 HTML 뼈대

HTML은 HyperText Markup Language, 글에 이름표를 붙이는 언어다. `<h1>...</h1>`처럼 내용의 앞뒤에 태그를 붙여서 이게 제목인지 본문인지 구분한다.

- `<head>`: 브라우저에게 주는 페이지 정보 (글자 방식, 제목 등)
- `<body>`: 사람 눈에 보이는 실제 화면

`<body>` 안은 이렇게 구획을 나눴다.

- `<header>`: 맨 위 (로고, 메뉴)
- `<main>`: 페이지의 본문
- `<footer>`: 맨 아래 (저작권, 소셜 링크)

**div와 section의 차이**

화면에는 똑같은 결과가 나온다. 하지만 `<div>`는 아무런 이름이 없는 상자이고, `<section>`은 이름이 붙은 상자다. `<main>`, `<header>`도 마찬가지다. 그래서 검색엔진, 화면 낭독기, 코드를 읽는 사람이 구조를 알아볼 수 있다. 이런 이름표를 semantic tag라고 한다.

구조는 페이지에서 맡은 역할을 기준으로 나눴다. 주제 하나마다 `<section>`을 쓰고, 따로 떼어놔도 뜻이 통하는 프로젝트 카드는 `<article>`로 만들었다.

### 4.2 메뉴 링크 — href와 id

메뉴의 글자를 누르면 `main`의 지정된 위치로 이동한다.

```html
<a href="#about">About</a>
<section id="about">
```

`href`가 목적지를 적고, `id`가 이름표를 달고 있으면, 브라우저가 둘을 맞춰서 이동시켜준다. 도착지(`id`)는 하나지만 출발지(`href`)는 여러 개 만들 수 있다. Hero의 "프로젝트 보기", "연락하기"도 같은 방식이다.

`#`을 빼고 `href="about"`이라고 써봤더니 `Cannot GET /about`이 나왔다. 페이지 안에서 찾는 게 아니라 서버에서 `about`이라는 다른 페이지를 찾기 때문이다.

### 4.3 사진과 문의 폼

```html
<img class="profile" src="images/profile.jpg" alt="하늘의 프로필 사진">
```

사진을 불러오지 못하면 `alt`에 적은 글자가 대신 나온다. 화면 낭독기도 이 글자를 읽는다.

폼은 이름, 이메일, 메시지를 입력받는다. `label`의 `for`와 입력칸의 `id`를 맞추면 이름표를 눌러도 입력칸이 선택된다. 메시지는 여러 줄이 필요해서 `<input>` 대신 `<textarea>`를 썼다.

### 4.4 CSS 연결 — id와 class

CSS는 Cascading Style Sheets다. 아래 한 줄로 디자인 규칙이 적힌 `css/style.css`를 적용한다.

```html
<link rel="stylesheet" href="css/style.css">
```

파일을 나누면 구조(HTML)와 생김새(CSS)를 따로 고칠 수 있다.

특정 요소만 꾸미려면 `id`를 써도 되지만, `id`는 한 페이지에 하나만 쓸 수 있다. 버튼 여러 개를 같은 모양으로 꾸밀 때도 쓸 수 있는 `class`를 사용했다. 이동할 곳은 `id`, 꾸밀 것은 `class`로 나눴다.

### 4.5 Flexbox와 Grid

한 줄로 세우면 Flexbox, 칸을 맞춰 여러 줄로 깔면 Grid다.

```css
.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: var(--space);
}
```

- Flexbox: `header`(로고와 메뉴), `nav ul`(메뉴 4개), `form`(세로로 정리)
- Grid: `.cards`(프로젝트 카드)
- `minmax(240px, 1fr)`: 한 칸은 최소 240px, 자리가 남으면 똑같이 나눠 갖는다
- `repeat(auto-fit, ...)`: 들어갈 수 있는 만큼 칸을 자동으로 만든다

그래서 창을 좁히면 카드가 3칸, 2칸, 1칸으로 알아서 바뀐다.

**padding과 margin**

버튼의 `padding`을 `margin`으로 바꿔보니 차이가 보였다.

- `padding`: 상자 안쪽이 넓어져서 버튼 자체가 커진다
- `margin`: 상자 바깥이 넓어져서 버튼은 글자 크기만큼 작아지고 옆과의 거리가 벌어진다

### 4.6 색 변수와 다크 모드 색상

```css
:root {
  --bg: #ffffff;
  --text: #222222;
}

[data-theme="dark"] {
  --bg: #15181e;
  --text: #f0f0f0;
}
```

`:root`에 적은 변수는 어디서든 `var(--bg)`처럼 꺼내 쓸 수 있다. `<html>`에 `data-theme="dark"`가 붙으면 변수의 값만 바뀌고, 그 변수를 쓴 곳의 색이 전부 바뀐다.

### 4.7 모바일 퍼스트와 @media

좁은 화면을 기본으로 쓰고, 넓은 화면일 때의 규칙을 `@media (min-width: 768px)`로 덧붙였다. 좁은 화면에서는 메뉴를 숨기고 ☰ 버튼만 보여준다.

`@media`는 파일 아래쪽에 둬야 한다. 다른 조건이 같으면 CSS는 아래에 쓴 게 이긴다. `@media`가 맨 위에 있으면 "넓으니까 메뉴를 보여줘"를 읽은 다음 "메뉴를 숨겨"를 읽어서, 넓은 화면에서도 메뉴가 안 나온다. 파이썬에서 `x = 1` 다음에 `x = 2`를 쓰면 `x`가 2인 것과 같다.

### 4.8 JavaScript 연결과 이벤트

```html
<script src="js/main.js" defer></script>
```

`js` 폴더의 `main.js`를 불러온다. `defer`는 미룬다는 뜻으로, 버튼이 생기기도 전에 버튼을 찾다가 실패하는 에러를 막아준다.

모든 기능은 **찾고 → 기다리고 → 바꾼다**의 순서다.

```js
const menuBtn = document.querySelector('.menu-btn');
const nav = document.querySelector('nav');

menuBtn.addEventListener('click', () => {
  nav.classList.toggle('active');
});
```

`querySelector`로 요소를 찾고, `addEventListener`로 클릭을 기다렸다가, `classList`로 이름표를 바꾼다. 모양은 `nav.active`라는 CSS 규칙이 바꿔준다.

화면이 바로 바뀌는 건 새로고침이 아니다. 브라우저가 HTML을 읽고 메모리에 만들어둔 객체(DOM)를 JavaScript가 고치면, 브라우저가 바뀐 부분만 다시 그린다.

### 4.9 다크 모드 — 값과 화면은 별개

```js
let theme = localStorage.getItem('theme') || 'light';
document.documentElement.dataset.theme = theme;

themeBtn.addEventListener('click', () => {
  theme = theme === 'light' ? 'dark' : 'light';
  document.documentElement.dataset.theme = theme;
  localStorage.setItem('theme', theme);
});
```

새로고침하면 변수는 처음 값으로 돌아간다. 그래서 브라우저 안의 작은 저장소인 `localStorage`에 테마를 저장하고, 페이지가 열릴 때 다시 꺼낸다.

둘째 줄을 지우고 다크 모드에서 새로고침한 뒤 버튼을 눌러보니, 첫 번째 클릭에는 화면이 그대로였고 두 번째 클릭에 바뀌었다. `theme` 값은 `dark`인데 화면에는 반영되지 않은 채로 시작했기 때문이다. 값을 바꾸는 것과 화면을 바꾸는 것은 별개라서 항상 같이 해줘야 한다.

### 4.10 스크롤 반응과 애니메이션

```js
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY >= 60);
  topBtn.classList.toggle('show', window.scrollY >= 300);
});
```

`scrollY`는 세로로 내려온 거리다. `toggle('이름', 조건)`은 뒤집는 게 아니라 조건이 맞으면 붙이고 아니면 뗀다. 스크롤 이벤트는 스크롤하는 동안 계속 일어나서, 조건이 없으면 붙였다 뗐다를 반복하며 깜빡인다.

섹션이 나타나는 효과는 `IntersectionObserver`를 썼다. 요소가 화면에 들어왔는지 지켜보다가, 20% 이상 보이면 `show` 클래스를 붙인다.

### 4.11 문의 폼 검사

```
보내기 클릭 → validate() → renderErrors()
 (이벤트)     errors 변경    에러 메시지 표시
```

`event.preventDefault()`로 새로고침을 막는다. 없으면 폼을 제출할 때 페이지가 다시 열려서 입력한 내용이 사라진다.

`validate()`는 틀린 내용을 `errors`에 담고, `renderErrors()`는 `errors`를 보고 화면에 표시한다. 둘로 나눈 이유는 화면에 표시하는 일이 두 군데서 필요하기 때문이다. 보내기를 누르면 검사하고 표시하지만, 글자를 입력할 때는 검사 없이 그 칸의 에러만 지운다.

`trim()`으로 앞뒤 공백을 떼서, 스페이스만 입력한 경우도 빈칸으로 처리한다.

```js
const { name, email, message } = Object.fromEntries(new FormData(form));
```

폼에 적힌 값을 모아서 세 값을 한 번에 꺼낸다. 이걸 구조분해 할당이라고 한다.

### 4.12 GitHub API — 프로젝트 목록

```
loadProjects() → projects 변경 → renderProjects()
```

`projects`에는 지금 상황(`status`)과 받아온 저장소 목록(`repos`)이 들어 있다.

| 상태 | 화면 |
| --- | --- |
| `loading` | 로딩 중... |
| `success` | 카드 목록 |
| `success`인데 목록이 비어 있음 | 표시할 프로젝트가 없습니다 |
| `error` | 프로젝트를 불러올 수 없습니다 + 다시 시도 버튼 |

```js
const response = await fetch(API_URL);
if (!response.ok) {
  throw new Error(`GitHub API 오류: ${response.status}`);
}
const data = await response.json();
```

`fetch`로 데이터를 요청하고, `await`로 답이 올 때까지 기다린다. 기다리는 동안 다른 기능은 멈추지 않는다.

`fetch`는 403을 받아도 에러로 처리하지 않는다. 그래서 `response.ok`를 확인하고 직접 에러를 낸다. 그러면 `catch`에서 상태를 `error`로 바꾼다.

받아온 목록은 `filter`로 fork한 저장소를 빼고, `map`으로 하나씩 카드 HTML로 바꾼다.

### 4.13 이벤트 → 상태 → 화면

| 이벤트 | 상태 | 화면 |
| --- | --- | --- |
| 다크 모드 버튼 클릭 | `theme` | 전체 색상 변경 |
| 페이지 열기, 다시 시도 클릭 | `projects` | 로딩, 카드, 에러, 빈 화면 중 하나 표시 |
| 폼 제출, 입력 | `errors` | 에러 메시지 표시·숨김 |

## 5. 문제 해결 기록

**Live Server 자동 새로고침이 안 됨**

주소와 삽입된 코드는 정상이었다. 폴더를 한글이 없는 경로로 복사했더니 바로 작동했다. 경로에 있던 한글 폴더 이름이 원인으로 보여서, 폴더 이름을 영어로 바꿨다.

**push할 때 `Repository not found`**

만든 저장소 이름은 `codyssey-main-1.1`인데 `codyssey-main-1-1`로 연결해서 생긴 에러였다. `origin`은 이미 등록되어 있어서 `add` 대신 `set-url`로 주소를 바꿨다.

```bash
git remote set-url origin https://github.com/godmooner/codyssey-main-1.1.git
```

**`<form>` 중첩**

`<form>` 안에 `<form novalidate>`를 또 넣어서 `novalidate`가 적용되지 않는 상태였다. 폼 안에는 폼을 넣을 수 없어서 하나만 남겼다.

## 6. 파일 구조

| 파일·폴더 | 역할 |
| --- | --- |
| `index.html` | 페이지 구조 |
| `css/style.css` | 디자인 규칙 |
| `js/main.js` | 동작과 API 연동 |
| `images/` | 프로필 사진 |
| `screenshots/` | 제출용 화면 캡처 |
| `README.md` | 프로젝트 설명과 공부 기록 |

## 7. 제출용 스크린샷

### 데스크톱

![데스크톱 화면](screenshots/desktop.png)

### 모바일

![모바일 화면](screenshots/mobile.png)

### 다크 모드

![다크 모드 화면](screenshots/dark.png)
