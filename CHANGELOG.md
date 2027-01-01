# 변경 이력

| 버전 | 주요 변경 내역 |
|------|--------------|
| v1.3.13_20270102_0108_홈응원문구확장 | `CHEER_QUOTES.home` 개편: 기존 3문구 → 수정 2문구(`완벽하지 않아도 괜찮아요.`, `여기까지 온 것만으로 이미 잘하고 있는 거야.`) + 신규 15문구 반영(총 17문구) |
| v1.3.12_20270102_0100_홈날짜형식_레벨이동 | 홈 히어로 카드 3안 적용: 날짜 배지·`이날 N/M 완료` 제거, 레벨(`#homeTitleBadge`)을 경험치 바 우측 상단 텍스트로 이동, 날짜 형식 `YYYY.MM.DD.(요일)`(`formatDotDateWithDay`) 적용 |
| v1.3.11_20270102_0049_오늘의퀴즈_방라벨툴팁 | 홈 화면 섹션 제목 `문제 목록` → `오늘의 퀴즈` 변경, `#homeRoomLabel`(`~의 방 꾸미기 →`) 제거 및 `#homeRoomPreview` `title` 툴팁으로 대체, 날짜 중복 표시 개선 샘플(`sample_home_date.html`) 추가 |
| v1.3.10_20270102_0042_복습탭목록변경 | 상단 메뉴 `복습` → `목록` 변경, 해당 화면 제목 `전체 목록 · 기록 모아보기`로 변경 |
| v1.3.9_20270102_0025_도감스티커제거 | 도감 화면에서 스티커 배치·해금 UI(`#stickerPicker`, `#clearStickersBtn`) 및 드래그 렌더링 제거, `배경 & 뽑기` · 대표 캐릭터 · 도감 카드 중심으로 단순화 |
| v1.3.8_20270102_0023_도감렌더링경량화 | 스티커 기능 유지하면서 도감 화면 렌더링 경량화(`.room-partner`의 `drop-shadow`/`will-change`, `.room-stage`·`.char-card`의 `box-shadow` 제거) |
| v1.3.7_20270102_0018_도감선로딩_대문단축키 | `도감` 탭 첫 클릭 딜레이 제거(입장 직후 백그라운드 선렌더링 + `.char-card.locked`/`.room-sticker` 무거운 `filter` 제거), 대문 화면에서 `Enter`/`Space`로 `#entryStartBtn` 눌림 효과(`.is-pressed`)와 함께 입장 지원 |
| v1.3.6_20270102_0016_도감탭딜레이최적화 | `renderCollection()` 상태 시그니처 캐싱(`lastCollectionSig`) 적용으로 변경 없을 시 SVG/DOM 재생성 생략, `.char-card`에 `contain: layout style paint` 및 `.room-partner` 레이어 경량화(`will-change: transform`) 적용 |
| v1.3.5_20270102_0012_학습탭제거_복습책SVG | 중복된 `학습` 탭 제거하고 좌측 `#brandHomeBtn`(홈)만 유지(`[홈] [복습] [도감] [관리]`, `home`/`study` 활성 표시), `복습` 아이콘을 기존 책 SVG로 교체 |
| v1.3.4_20270102_0009_헤더D3클리어데님 | 헤더 버튼 활성/클릭 색상을 D3 클리어 데님(`active rgba(44,91,138,0.34)`, `press 0.42`, `active press 0.48`, 글씨 `#122d4a`)으로 조정 |
| v1.3.3_20270102_0006_헤더밀착_진한스카이데님 | 헤더 배경 `#ffffff` 유지, 전 버튼(홈·`학습~관리`·숨김/보이기) 46px 전체 높이 클릭 + 좌우 벽 밀착 적용, 진한 스카이 데님(`#2c5b8a`/active `#1f4469`, hover `rgba(44,91,138,0.14)`, press `0.34`) 적용 |
| v1.3.2_20270101_2352_헤더복원버튼_상태SVG | `#headerShowBtn`을 `#headerHideBtn`과 동일한 28×28 아이콘 꺾쇠 버튼으로 통일, 상단 `D-Day`/`연속`/`바나나`/`보호`에 `sample_header.html` 플랫 미니멀(A안) SVG 아이콘 적용 |
| v1.3.1_20270101_2347_슬림원라인헤더_홈SVG | 상단 헤더를 `sample_header.html` D안(46px 슬림 원라인, 아이콘+`학습/복습/도감/관리`, 테두리 없는 수치 스트립, 꺾쇠 숨김 버튼)으로 교체하고 좌측 홈 버튼에 `SET 게임` 홈 SVG(`img/home.svg` 복사 보관) 적용 |
| v1.3.0_20270101_2324_다회독4차_물음표SVG | `sample_attempts.html` 검증 결과를 `index.html`에 반영: 다회독 동적 탭(`최초`+`1차`~`4차`, `+ 다시 풀기` 시 정답 자동 숨김, 히스토리 트레일, `회차 삭제` 및 순번/IndexedDB 키 재정렬, 재도전 성공 보너스 `+3 바나나`), `○/△/×/?` 4열 채점 및 균일 굵기 SVG 아이콘(`stroke-width: 1.75`/`1.9`), 복습함 `?` 필터·전체 회차 검색, 구버전 `::revised` 호환 |
| v1.2.5_20270101_2240_최초답안수정허용 | 제출·정답 확인 이후에도 `답안 수정` 버튼으로 최초 답안(`initial`) 잠금을 해제해 빨간펜 표시·수정 및 `수정 저장`이 가능하도록 변경 (최초 제출 시각·`wasLate` 유지) |
| v1.2.4_20270101_2228_루브릭라벨_줄노트기본 | 셀프 채점 체크리스트 항목을 `<label>`로 감싸 텍스트/행 전체 클릭 시 체크 토글, 캔버스 배경 기본값을 `줄노트`로 변경하고 `모눈` 옵션 제거(`줄노트`/`백지`) |
| v1.2.3_20270101_2217_지우개SVG | `#toolEraserBtn`을 Lucide `eraser` SVG 아이콘 버튼(`icon-only`)으로 교체 및 `.tool-chip.icon-only.active` 활성 색상 보정 |
| v1.2.2_20270101_2213_지우기SVG_확인창제거 | `clearCanvasBtn` 확인창(`confirm`) 제거 및 즉시 실행(Undo 복구 가능 토스트 안내·`redoStack` 초기화), 휴지통 SVG 아이콘(`icon-only`) 및 비활성화 상태 동기화 적용 |
| v1.2.1_20270101_2210_되돌리기비활성화_SVG중앙정렬 | Undo/Redo 스택 및 제출 잠금 상태에 따른 `disabled` 비활성화 동기화(`updateUndoRedoButtons`), `.tool-chip.icon-only`를 `inline-grid` 정중앙 정렬·`line-height: 0`·`:disabled` 스타일로 보정 |
| v1.2.0_20270101_2206_가독성_헤더숨김_SVG아이콘 | 전체 가독성 개선(대비·폰트·줄간격·`keep-all`·코드/표 여백·컨테이너 폭 확장), 아이패드용 상단 헤더 숨김/복원 플로팅 버튼(`headerHideBtn`/`headerShowBtn`, 상태 저장), `참고1.ahk` 기준 Undo/Redo SVG 아이콘 적용 |
| v1.1.2_20270101_2153_프로젝트맥락문서흡수 | 이전 대화 맥락·운영 설정을 `PROJECT_CONTEXT.md`로 문서화(공개 저장소 고려 표현 완화), `AGENTS.md` 참조 추가, 중복 `app/` 폴더 제거 |
| v1.1.1_20270101_2139_GAS웹앱URL기본연결 | 배포된 `AcceptedK_GAS_서버(삭제금지)` 웹 앱 URL을 `index.html` 기본값(`DEFAULT_GAS_URL`)으로 연결 (PIN은 코드에 미포함) |
| v1.1.0_20270101_2128_GAS드라이브연동 | Google Apps Script 게이트웨이(`gas/Code.gs`, PIN+세션 토큰, `Problem` 신규 JSON 차분 수신, `Records`/`Strokes` 백업·복원), `gas/sample_problem.json`, Vercel `characters/*.webp` 자동 매니페스트(`build-manifest.js`, `vercel.json`, `robots.txt`), `index.html` Drive 연동 UI·자동 동기화·`noindex` 적용 |
| v1.0.1_20270101_2049_브랜드명완화 | 앱 이름 및 부담감 유발 문구(바나나 임용룸·임용·합격·시험장 등)를 '미니언즈를 찾아서' 등 가벼운 표현으로 변경, 백업 파일명 변경 |
| v1.0.0_20270101_2030_초기HTML제작 | 공립 중등 정보교과 임용 맞춤형 단일 HTML 앱 제작(대문·보조 PIN, 아이패드 애플펜슬 벡터 필기+코드/타이핑, 제출·수정 이력 분리·정답 확인·루브릭·○/△/× 셀프 채점, 보너스 룰렛·위로 보상, 미니언즈 도감/방 꾸미기/AI 이미지 압축 추가, JSON 백업·복원, 선택적 Firebase 연동, 샘플 6문항 및 프로젝트 문서 생성) |
