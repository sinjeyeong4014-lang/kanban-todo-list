# Kanban-todo (칸반보드 투두리스트) - 일정 관리 웹 프로젝트

> **HTML · CSS · Media Queries · JavaScript 기반 웹사이트 프로젝트**
>
> Figma 디자인을 기반으로 HTML5, CSS3(Flexbox, Grid, Media Queries), JavaScript를 활용하여 PC와 모바일 환경에 대응하는 칸반보드 투두리스트입니다.
>
> 일상과 업무의 할 일을 체계적으로 관리하고 싶은 모든 사람을 위한 일정 및 작업(To-Do) 서비스로, 목표 달성률에 따라 변화하는 고양이 UI를 통해 성취감과 재미를 더했습니다.

## 프로젝트 개요

- **프로젝트명**: kanban-todo (칸반보드 투두리스트)
- **개발 기간**: 2026.12.02 ~ 2026.12.08
- **팀명**: 사냥꾼 (4조)
- **참여 인원**: 4명
- **개발 환경**: Visual Studio Code
- **디자인 도구**: Figma
- **협업 도구**: Git, GitHub

## 기술 스택

- **HTML5**: 시맨틱 태그를 활용한 웹 페이지 구조 및 콘텐츠 구성
- **CSS3**: Flexbox, Grid를 활용한 레이아웃 및 디자인
- **Media Queries**: PC·모바일 등 다양한 화면 크기에 대응하는 반응형 웹 구현
- **JavaScript**: DOM 조작, 이벤트 처리, `localStorage` 연동 및 동적 화면 렌더링
- **Git / GitHub**: 버전 관리 및 팀 협업

## 주요 구현 기능

**1. 이름 설정 페이지 (`index.html`)**
- 사용자 이름 입력 및 `localStorage` 저장
- 입력 완료 후 칸반보드 페이지로 이동

**2. 메인페이지 (`board.html`)**
- 칸반보드 3단 구성 (**할 일 / 진행 중 / 완료**)
- 할 일 추가 · 수정 · 삭제 및 모달 처리
- 카드 드래그 앤 드롭으로 상태 이동
- 할 일 달성률에 따른 고양이 SVG 상태 변화
- `localStorage` 기반 데이터 유지 (새로고침 시에도 이름·할 일 데이터 보존)
- PC·모바일 반응형 레이아웃 (`Media Queries`)

## 팀원 역할 및 협업

- **모듈 기반 JS 구조 분리**: `query.js`(DOM 선택), `storage.js`(저장소 관리), `render.js`(화면 렌더링), `todos.js`(할 일 상태·CRUD), `cat.js`(달성률 고양이), `namepage.js`(초기 이름 설정), `main.js`(페이지 진입 및 모달 이벤트)로 역할을 나누어 유지보수와 협업 효율을 높였습니다.
- **담당 파트 (인원별)**:
  - **신제영**: 달성률에 따른 고양이 성장, 진행 상황 개수, 할 일 상세 UI
  - **정고은**: 오늘의 Todo List(카드), 할 일 등록·수정 UI, 시작 페이지(`namepage` HTML·CSS·JS)
  - **정윤서**: 필터 및 검색 기능
  - **박성호**: Todo List 헤더, 삭제 확인 UI

## 프로젝트 폴더 구조 및 실행 방법

```text
kanban-todo/
├── index.html      # 시작(이름 설정) 페이지
├── board.html      # 메인 칸반보드 페이지
├── css/
│   ├── reset.css   # 기본 스타일 초기화
│   └── style.css   # 메인 및 반응형 스타일
├── js/
│   ├── main.js     # 사용자 이름 표시, 할 일 등록 · 수정 모달 처리
│   ├── todos.js    # 할 일 추가 · 수정 · 삭제 · 상태 변경 로직
│   ├── query.js    # DOM 요소 선택 모음 (querySelector)
│   ├── storage.js  # localStorage 데이터 저장 · 불러오기
│   ├── render.js   # 할 일 카드 및 보드 화면 렌더링
│   ├── cat.js      # 달성률별 SVG 변화
│   └── namepage.js # JS 기반 Todo List 스타트 페이지
└── README.md

**실행 방법**

1. GitHub 저장소에서 프로젝트 파일을 다운로드하거나 Clone합니다.
2. VS Code로 'kanban-todo 폴더를 엽니다.
3. index.html 파일을 Live Server로 실행하거나 브라우저에서 바로 엽니다.

## 웹 표준 및 팀 협업

- 시맨틱 태그 사용, CSS reset 적용

**Team HUNTER | 4조**
