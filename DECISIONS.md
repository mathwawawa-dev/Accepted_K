# 결정 로그

## 2027-01-01
- 단일 HTML 실행 파일(`index.html`) 채택: 빌드 환경 없이 비공개 호스팅·아이패드 Safari 실행이 즉시 가능하도록 설계 → React/Vite 번들링은 유지·배포 절차만 늘어 초기 MVP에서 제외
- 필기 저장 형식: 델타 양자화 벡터 JSON 채택 → PNG base64 저장은 1년 치 용량(약 580 MB)이 커지고 재편집이 불가하여 제외
- 기본 저장소: IndexedDB + JSON 백업/복원(Google Drive용) + Firebase Auth/Firestore 선택 연동 → 브라우저에서 Google Drive OAuth 직접 연동은 7일 토큰 만료 문제가 있어 제외
- 인증 구조: 로컬 보조 PIN(SHA-256, `file://` 폴백 해시) + 클라우드 연동 시 Firebase Auth UID 규칙 적용 → Apps Script PIN만으로 Firestore를 열어두는 구조는 보안 공백이 있어 제외
- 마감 기준: KST 새벽 04:00 기본값 채택 → 자정 마감 시 야간 학습자가 00:01에 지각 처리되는 감정적 부작용 방지
- 지난 문제 보상 정책: 기본 보상 없음 + 주 1회 바나나 보호권(및 설정에서 50% 완화 선택 가능) → 사용자 요구사항과 감정 보호 균형 유지
- 코드 하이라이터: 단일 패스 정규식 토크나이저 적용 → 다중 `.replace()` 체이닝 시 `class` 키워드가 HTML 태그 속성을 깨뜨리는 버그 방지
- 부담 완화 브랜딩: 앱명과 UI 문구를 `바나나 임용룸` → `미니언즈를 찾아서`로 변경(배경·스티커·칭호·응원 문구·백업 파일명에서 '임용/합격/시험' 제거, 관리자용 AI 프롬프트와 내부 DB 호환 키만 유지) → 시험 압박감을 줄이고 매일 가볍게 접속하도록 유도
- 배포/동기화 아키텍처 확정: Vercel(정적 UI + `characters/*.webp` CDN) + Google Apps Script(PIN 게이트웨이) + Google Drive(`Problem`/`Strokes`/`Records` 폴더) 조합 채택 → 기존 JSON을 수정하지 않고 새 파일만 Drive에 누적 업로드하며, `Characters` Drive 폴더는 불필요해 제외
