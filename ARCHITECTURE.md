# 아키텍처 문서

## 전체 구조 개요
- 단일 파일 SPA(`index.html`)가 `entryScreen`(입장/보조 PIN)과 `appShell`(홈 · 문제 풀이 · 복습함 · 도감/꾸미기 · 관리/백업) 뷰를 전환하며 동작합니다.
- 데이터 계층은 **로컬 IndexedDB 우선**으로 동작해 오프라인·비공개 환경에서도 즉시 실행되며, Google Drive 보관을 위한 **전체/요약 JSON Export·Import**와 **Firebase Auth + Firestore 선택 연동**을 제공합니다.

## 핵심 파일 역할
- `index.html`: 스타일, DOM 뷰, SVG 마스코트, KST 날짜 로직, 안전 Markdown/코드 하이라이터, 애플펜슬 벡터 캔버스 엔진, 보너스 룰렛, IndexedDB 래퍼, GAS(Google Drive) 자동 동기화 및 정적 캐릭터 manifest 로더 통합.
- `gas/Code.gs`: Google Apps Script 웹 앱 백엔드(POST + SHA-256 PIN 검증 + 30일 세션 토큰 + `Problem` 폴더 신규 JSON 차분 수신 + `Records`/`Strokes` 폴더 백업·복원).
- `build-manifest.js`: Vercel 빌드 시 `characters/` 이미지를 스캔해 `characters/manifest.json` 자동 생성.
- `vercel.json` / `robots.txt`: Vercel 빌드 명령, `manifest.json` 캐시 방지, 검색엔진 크롤링 차단(`noindex`).
- `UI_IDENTIFIERS.md`: 시각 UI 요소 식별자 매핑 사전.

## 상태 관리
- 전역 단일 `state` 객체 (`problems`, `records`, `characters`, `unlockedChars`, `activeCharId`, `unlockedBgs`, `activeBgId`, `unlockedStickers`, `placedStickers`, `bananas`, `xp`, `level`, `streak`, `shields`, `gachaTickets`, `settings`, `firebase`).
- `BananaInformaticsStudyDB` (IndexedDB):
  - `appState` store (`"main"` 키): 필기를 제외한 메타·문제·기록·설정·캐릭터
  - `strokes` store (`"{problemId}::initial"`, `"{problemId}::r1"`~`"r4"` 키, 구버전 `::revised` 호환): 양자화 델타 인코딩된 벡터 필기 배열

## 주요 데이터 모델
- **Problem**: `{ id, date, subject, type, title, body, hint?, answer, explanation?, image?, rubric[] }`
- **Record** (`state.records[problemId]`): `{ favorite, submitted, submittedAt, submittedStudyDate, wasLate, shieldUsed?, revealed, grade("O"|"T"|"X"|"Q"|""), rewarded, rewardSummary, initialText, revisedText, rubricChecks[], codeMode, attempts[] }`
- **Attempt**: `{ key("initial"|"r1"~"r4"), label("최초"|"1차"~"4차"), date, text, submitted, grade("O"|"T"|"X"|"Q"|""), retryBonusGiven }`
- **Stroke (인코딩형)**: `[colorIdx, width, isHighlighter(0|1), isEraser(0|1), [x0,y0,p0, dx1,dy1,p1, ...]]` (좌표 ×10 정수, 압력 ×100 정수)
- **Firebase 경로 (선택 연동 시)**: `users/{uid}/meta/state`, `users/{uid}/strokes/{problemId}__{attemptKey}`
