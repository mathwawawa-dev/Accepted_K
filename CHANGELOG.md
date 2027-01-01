# 변경 이력

| 버전 | 주요 변경 내역 |
|------|--------------|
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
