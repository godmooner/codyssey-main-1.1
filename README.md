# 나를 소개하는 웹페이지

외부 라이브러리 없이 HTML, CSS, JavaScript만으로 만든 반응형 포트폴리오 사이트입니다.
GitHub API로 저장소 목록을 불러와 Projects 섹션에 보여줍니다.

- 배포 URL: https://godmooner.github.io/codyssey-main-1.1/
- 저장소: https://github.com/godmooner/codyssey-main-1.1

## 1. 사용 기술

- HTML: 시맨틱 태그(`header`, `nav`, `main`, `section`, `article`, `footer`)
- CSS: CSS 변수, Flexbox, Grid, 미디어 쿼리
- JavaScript: DOM 조작, 이벤트 처리, `fetch`, `async/await`, `localStorage`, `IntersectionObserver`
- 배포: GitHub Pages

## 2. 폴더 구조

```
├── index.html
├── css/style.css
├── js/main.js
├── images/profile.jpg
├── screenshots/
└── README.md
```

## 3. 주요 기능

| 기능 | 설명 |
|---|---|
| 다크 모드 | 버튼으로 전환, `localStorage`에 저장해 새로고침 후에도 유지 |
| 햄버거 메뉴 | 768px 미만에서 버튼으로 메뉴를 열고 닫음 |
| 부드러운 스크롤 | 메뉴 클릭 시 해당 섹션으로 이동 |
| 스크롤 탑 버튼 | 클릭 시 맨 위로 이동 |
| 스크롤 애니메이션 | 섹션이 화면에 들어오면 나타남 |
| 문의 폼 | 필수값과 이메일 형식 검사, 입력칸 아래에 에러 표시 (실제 전송은 하지 않음) |
| 프로젝트 목록 | GitHub API 연동, 로딩·성공·에러·빈 상태 표시와 재시도 버튼 |

## 4. 기준값

| 항목 | 값 |
|---|---|
| 스크롤 탑 버튼 표시 | 300px 이상 |
| 네비게이션 배경색 변경 | 60px 이상 |
| Intersection Observer threshold | 0.2 |
| 브레이크포인트 | 768px(태블릿), 1024px(데스크톱) |

## 5. 이벤트 → 상태 → 렌더링

| 이벤트 | 상태 | 화면 변화 |
|---|---|---|
| 다크 모드 버튼 클릭 | `theme` | `data-theme` 속성이 바뀌어 전체 색상 변경 |
| 페이지 로드, 재시도 클릭 | `projects.status`, `projects.repos` | 로딩, 카드 목록, 에러, 빈 화면 중 하나 표시 |
| 폼 제출, 입력 | `errors` | 에러 메시지 표시 또는 숨김 |

## 6. 설계 기준

- **Flexbox와 Grid**: 메뉴처럼 한 줄로 놓는 곳은 Flexbox, 카드처럼 칸을 맞춰 여러 줄로 놓는 곳은 Grid를 사용했습니다.
- **모바일 퍼스트**: 좁은 화면을 기본으로 작성하고 `min-width` 미디어 쿼리로 넓은 화면 규칙을 추가했습니다.
- **403 처리**: `fetch`는 403 응답을 에러로 처리하지 않으므로 `response.ok`를 확인해 직접 에러를 발생시킵니다.

## 7. 실행 방법

VS Code에서 폴더를 열고 `index.html`을 Live Server로 실행합니다.
GitHub API는 인증 없이 시간당 60회까지만 호출할 수 있어 반복 새로고침은 피해야 합니다.

## 8. 스크린샷

### 데스크톱

![데스크톱 화면](screenshots/desktop.png)

### 모바일

![모바일 화면](screenshots/mobile.png)

### 다크 모드

![다크 모드 화면](screenshots/dark.png)
