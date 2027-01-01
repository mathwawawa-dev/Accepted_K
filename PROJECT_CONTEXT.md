# 프로젝트 맥락 및 이전 요청 이력 (흡수본)

> 이전 대화(`7e603bdc-c2a6-4521-8e9e-0461a61dc02c`, 2027-01-01 20:16~21:39)의 핵심 요청·기획 의도·운영 설정을 프로젝트 문서로 통합한 파일입니다.
> 이전 대화 폴더를 삭제해도 새 대화에서 이 파일을 읽으면 맥락을 그대로 이어갈 수 있습니다.

## 1. 기획 의도 및 사용자 요청 원칙
- **대상 사용자**: 학습자 1인 전용 (비공개 운영). 부담감과 죄책감을 최소화하는 UX 최우선.
- **목표 시험**: 공립 중등 정보교과 임용 시험 (단, UI 텍스트에는 `임용·합격·시험장` 등 압박감 있는 단어를 쓰지 않고 `미니언즈를 찾아서` 같은 가벼운 표현 사용).
- **사용 기기**: **iPad Air 5** (애플펜슬 필기 + 타이핑/코드 입력 병행).
- **일일 루틴**: 매일 **3~4문제** (AI로 사전 생성 후 검수하여 업로드).
- **채점 및 보상 흐름**:
  1. 작성(펜/타이핑) → `답안 제출` → `정답 확인` 활성화 → 셀프 채점(`○ / △ / ×`) + 즐겨찾기
  2. `정답 확인` 전/후의 답안·필기를 분리 저장(`initial` 보존, `revised` 별도 기록)
  3. 정답(`○`): 보너스 룰렛 기회 (더 나은 보상 선택)
  4. 오답(`×`)·부분(`△`): 기분 나쁘지 않은 위로 보상 + 복습 큐 자동 등록
  5. 전날 문제를 다음날 풀면 기본 보상 없음 (단, 감정 보호를 위해 주 1회 바나나 보호권 및 설정에서 50% 완화 선택 가능)
- **마감 시각**: 자정(00:00)이 아닌 **KST 새벽 04:00** 기준 (`getStudyDateKey()`).
- **미니언즈 동기부여**: 학습 보상으로 미니언즈 캐릭터 성장·꾸미기·획득. 캐릭터 이미지는 AI로 수시 제작하여 `characters/*.webp`로 추가.
- **문제 추가 편의성**: 기존 JSON 파일을 매번 수정하지 않고, 날짜가 포함된 **신규 JSON 파일을 Google Drive `Problem` 폴더에 누적 업로드**하면 앱 새로고침 시 차분 수신.

## 2. 인프라 및 운영 설정 (민감 키/PIN 미포함)
- **호스팅**: Vercel (정적 `index.html` + `characters/*.webp` 자동 매니페스트 `build-manifest.js`, 검색엔진 차단 `robots.txt` / `noindex`) — **현재 배포 보류 (요청 시 진행)**.
- **GitHub 저장소**: `https://github.com/mathwawawa-dev/Accepted_K.git` (`main` 브랜치, 버전 태그 커밋 규칙 준수).
- **Google Apps Script (컨테이너 바인드)**
  - Google Drive `AcceptedK` 폴더 내 구글 시트명: **`AcceptedK_GAS_서버(삭제금지)`**
  - 코드: `gas/Code.gs` (POST + SHA-256 PIN 검증 + 30일 세션 토큰)
  - 웹 앱 배포 URL (`DEFAULT_GAS_URL`): `https://script.google.com/macros/s/AKfycbw7gQ-Czt64-wDmC9zbjKTjJgoQfzGknpiwLqeWRKVCQtLFgFLswBJWVQ_bPTVXTrIlww/exec`
  - **주의**: PIN 번호(`APP_PIN` → `APP_PIN_HASH` 자동 전환)는 GAS 스크립트 속성에만 보관하며 코드·문서·GitHub에 절대 포함하지 않음.
- **Google Drive 폴더 ID**
  - `ROOT` (`AcceptedK`): `12Cx0kyRmH_WeiRwRKrje9EraT9A8i4Cz`
  - `PROBLEM` (`Problem` — 신규 문제 JSON 누적 업로드): `11Aj5mZ_4PcYwFnYwFfenVOfM2U7g9yu-`
  - `STROKES` (`Strokes` — 델타 양자화 벡터 필기): `1i_PXgt9A6N41Ed_cb68KYmxLn-pYE4Ym`
  - `RECORDS` (`Records` — 학습·채점·보상 기록 JSON): `1KirFBl8k4GW-R702GFm3VJNkciwq59XR`
  - `Characters` 드라이브 폴더는 불필요 (Vercel `characters/*.webp` 정적 자산 사용).

## 3. 버전 히스토리 요약
- `v1.0.0_20270101_2030_초기HTML제작` (`1b0c048`): 단일 `index.html` 및 기본 문서 생성 (`Accepted` → `AcceptedK`로 폴더명 변경)
- `v1.0.1_20270101_2049_브랜드명완화` (`dac76c1`): `바나나 임용룸` → `미니언즈를 찾아서` 등 부담 완화 문구 교체
- `v1.1.0_20270101_2128_GAS드라이브연동`: `gas/Code.gs`, `gas/sample_problem.json`, `build-manifest.js`, `vercel.json`, `robots.txt`, `characters/README.md` 추가 및 `index.html` 연동 UI
- `v1.1.1_20270101_2139_GAS웹앱URL기본연결` (`1f40bcc`): `DEFAULT_GAS_URL` 기본 연결 (아이패드에서 PIN만 입력하면 연결)
