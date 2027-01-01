# 프로젝트 규칙

## 기술 스택
- 단일 HTML5 / CSS3 / Vanilla ES6+ JavaScript (`index.html`, 빌드 도구·외부 패키지 없음)
- 저장소: 브라우저 IndexedDB (상태/벡터 필기 분리 저장) + JSON 내보내기/불러오기(Google Drive 보관용) + 선택적 Firebase Auth & Firestore(Spark 무료 티어) 지연 로드
- 입력: Pointer Events API (`pointerType === 'pen'` 애플펜슬 압력 감지 + 팜 리젝션) + 타이핑/코드 입력 모드

## 폴더 구조
- `index.html`: 전체 앱(UI, 스타일, 마스코트 SVG, 필기 엔진, 룰렛, 저장소 어댑터, 설정·백업)을 담은 단일 실행 파일
- `UI_IDENTIFIERS.md`: 화면 UI 요소 식별자 사전
- `ARCHITECTURE.md`: 상태 구조·데이터 모델·동기화 아키텍처
- `DECISIONS.md`: 설계 결정 로그
- `CHANGELOG.md`: 버전별 변경 이력
- `PROJECT_CONTEXT.md`: 기획 의도, 사용자 원칙, Google Drive·GAS·Vercel 운영 설정 요약 (새 대화 시 필독)

## 네이밍 컨벤션
- DOM `id`: camelCase (`studyFavBtn`, `handwritingCanvas`)
- CSS 클래스: kebab-case (`prob-card`, `grade-btn`)
- JS 함수/변수: camelCase, 상수: UPPER_SNAKE_CASE
- 버전 표기: `v버전코드_날짜_시각_코멘트` (대문 하단 `versionFooter`에 표시)

## 주의사항
- 문제 본문·해설 렌더링 시 반드시 `escapeHtml()`을 거쳐 XSS를 방지할 것 (`renderRichText` 단일 경로 사용).
- 날짜 계산은 UTC `toISOString()` 금지 — 반드시 `getStudyDateKey()`(KST + 설정 마감 시각, 기본 04:00) 사용.
- `정답 확인` 이후에는 `initialText`/최초 필기(`initial` 획)를 덮어쓰지 않고 `revised`로 분리 저장할 것.
- 필기는 base64 PNG가 아니라 델타 양자화 벡터 JSON(`encodeStrokes`)으로 저장해 1년 치 용량을 최소화할 것.
- Firebase 설정/비밀번호는 코드에 하드코딩하지 말 것.
