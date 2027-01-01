# 변경 이력

| 버전 | 주요 변경 내역 |
|------|--------------|
| v1.1.2_20270101_2153_프로젝트맥락문서흡수 | 이전 대화 맥락·운영 설정을 `PROJECT_CONTEXT.md`로 문서화(공개 저장소 고려 표현 완화), `AGENTS.md` 참조 추가, 중복 `app/` 폴더 제거 |
| v1.1.1_20270101_2139_GAS웹앱URL기본연결 | 배포된 `AcceptedK_GAS_서버(삭제금지)` 웹 앱 URL을 `index.html` 기본값(`DEFAULT_GAS_URL`)으로 연결 (PIN은 코드에 미포함) |
| v1.1.0_20270101_2128_GAS드라이브연동 | Google Apps Script 게이트웨이(`gas/Code.gs`, PIN+세션 토큰, `Problem` 신규 JSON 차분 수신, `Records`/`Strokes` 백업·복원), `gas/sample_problem.json`, Vercel `characters/*.webp` 자동 매니페스트(`build-manifest.js`, `vercel.json`, `robots.txt`), `index.html` Drive 연동 UI·자동 동기화·`noindex` 적용 |
| v1.0.1_20270101_2049_브랜드명완화 | 앱 이름 및 부담감 유발 문구(바나나 임용룸·임용·합격·시험장 등)를 '미니언즈를 찾아서' 등 가벼운 표현으로 변경, 백업 파일명 변경 |
| v1.0.0_20270101_2030_초기HTML제작 | 공립 중등 정보교과 임용 맞춤형 단일 HTML 앱 제작(대문·보조 PIN, 아이패드 애플펜슬 벡터 필기+코드/타이핑, 제출·수정 이력 분리·정답 확인·루브릭·○/△/× 셀프 채점, 보너스 룰렛·위로 보상, 미니언즈 도감/방 꾸미기/AI 이미지 압축 추가, JSON 백업·복원, 선택적 Firebase 연동, 샘플 6문항 및 프로젝트 문서 생성) |
