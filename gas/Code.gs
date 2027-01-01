/**
 * 미니언즈를 찾아서 - Google Apps Script 백엔드 (Code.gs)
 *
 * [최초 1회 설정 방법]
 * 1. https://script.google.com 에서 새 프로젝트 생성 후 이 코드를 전체 붙여넣기
 * 2. 왼쪽 톱니바퀴(프로젝트 설정) → 스크립트 속성 → 속성 추가:
 *    - 키: APP_PIN  /  값: 원하는 4~8자리 PIN 번호 (예: 2580)
 * 3. 상단 함수 선택에서 `testAuthorize` 실행 → Google Drive 권한 허용
 * 4. 오른쪽 위 [배포] → [새 배포] → 유형: [웹 앱]
 *    - 실행 사용자: 나
 *    - 액세스 권한: 모든 사용자 (PIN으로 보호됨)
 * 5. 생성된 웹 앱 URL(.../exec)을 앱의 [관리 · 백업] → [Google Drive 자동 연동]에 입력
 */

const FOLDER_IDS = {
  ROOT: "12Cx0kyRmH_WeiRwRKrje9EraT9A8i4Cz",
  PROBLEM: "11Aj5mZ_4PcYwFnYwFfenVOfM2U7g9yu-",
  STROKES: "1i_PXgt9A6N41Ed_cb68KYmxLn-pYE4Ym",
  RECORDS: "1KirFBl8k4GW-R702GFm3VJNkciwq59XR"
};

const TOKEN_TTL_MS = 1000 * 60 * 60 * 24 * 30; // 30일

function doGet() {
  return jsonOut({
    ok: true,
    service: "acceptedk-gas-gateway",
    message: "POST 요청(JSON body)으로만 동작합니다."
  });
}

function doPost(e) {
  try {
    const raw = e && e.postData && e.postData.contents ? e.postData.contents : "{}";
    const body = JSON.parse(raw);
    const action = String(body.action || "");

    if (action === "auth") {
      return handleAuth(body);
    }

    // auth 외 모든 액션은 유효한 세션 토큰 필수
    if (!verifyToken(body.token)) {
      return jsonOut({ ok: false, error: "UNAUTHORIZED", message: "인증이 만료되었거나 PIN이 필요합니다." });
    }

    switch (action) {
      case "sync_problems":
        return handleSyncProblems(body);
      case "save_records":
        return handleSaveRecords(body);
      case "load_records":
        return handleLoadRecords();
      case "save_stroke":
        return handleSaveStroke(body);
      case "load_stroke":
        return handleLoadStroke(body);
      case "list_strokes":
        return handleListStrokes();
      case "ping":
        return jsonOut({ ok: true, serverTime: new Date().toISOString() });
      default:
        return jsonOut({ ok: false, error: "UNKNOWN_ACTION", message: "알 수 없는 요청: " + action });
    }
  } catch (err) {
    return jsonOut({ ok: false, error: "SERVER_ERROR", message: String(err && err.message ? err.message : err) });
  }
}

/* ---------- Auth & Token ---------- */
function getConfiguredPinHash() {
  const props = PropertiesService.getScriptProperties();
  const hash = props.getProperty("APP_PIN_HASH");
  if (hash) return hash;
  const plain = props.getProperty("APP_PIN");
  if (plain) {
    const h = sha256Hex("acceptedk:" + plain.trim());
    props.setProperty("APP_PIN_HASH", h);
    props.deleteProperty("APP_PIN");
    return h;
  }
  return "";
}

function getSecret() {
  const props = PropertiesService.getScriptProperties();
  let secret = props.getProperty("TOKEN_SECRET");
  if (!secret) {
    secret = Utilities.getUuid() + "-" + Utilities.getUuid();
    props.setProperty("TOKEN_SECRET", secret);
  }
  return secret;
}

function sha256Hex(str) {
  const digest = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, str, Utilities.Charset.UTF_8);
  return digest.map((b) => ((b < 0 ? b + 256 : b).toString(16).padStart(2, "0"))).join("");
}

function createToken() {
  const exp = Date.now() + TOKEN_TTL_MS;
  const nonce = Utilities.getUuid().slice(0, 8);
  const payload = exp + "." + nonce;
  const sig = sha256Hex(payload + ":" + getSecret()).slice(0, 32);
  return payload + "." + sig;
}

function verifyToken(token) {
  if (!token || typeof token !== "string") return false;
  const parts = token.split(".");
  if (parts.length !== 3) return false;
  const exp = Number(parts[0]);
  if (!Number.isFinite(exp) || exp < Date.now()) return false;
  const payload = parts[0] + "." + parts[1];
  const expected = sha256Hex(payload + ":" + getSecret()).slice(0, 32);
  return parts[2] === expected;
}

function handleAuth(body) {
  const configuredHash = getConfiguredPinHash();
  if (!configuredHash) {
    return jsonOut({
      ok: false,
      error: "PIN_NOT_CONFIGURED",
      message: "Apps Script 스크립트 속성에 APP_PIN을 먼저 설정해주세요."
    });
  }
  const inputPin = String(body.pin || "").trim();
  const inputHash = sha256Hex("acceptedk:" + inputPin);
  if (inputHash !== configuredHash) {
    Utilities.sleep(400); // 간단한 브루트포스 지연
    return jsonOut({ ok: false, error: "INVALID_PIN", message: "PIN 번호가 일치하지 않습니다." });
  }
  return jsonOut({
    ok: true,
    token: createToken(),
    expiresAt: Date.now() + TOKEN_TTL_MS
  });
}

/* ---------- Problem Sync (Cumulative JSON Drop) ---------- */
function handleSyncProblems(body) {
  const known = body.knownFiles && typeof body.knownFiles === "object" ? body.knownFiles : {};
  const folder = DriveApp.getFolderById(FOLDER_IDS.PROBLEM);
  const files = folder.getFiles();

  const updated = [];
  const allFileIds = [];

  while (files.hasNext()) {
    const file = files.next();
    if (file.isTrashed()) continue;
    const name = file.getName();
    if (!name.toLowerCase().endsWith(".json")) continue;

    const id = file.getId();
    const modified = file.getLastUpdated().getTime();
    allFileIds.push(id);

    if (known[id] && Number(known[id]) >= modified) {
      continue; // 이미 최신 버전을 받아간 파일은 건너뜀
    }

    try {
      const content = JSON.parse(file.getBlob().getDataAsString("UTF-8"));
      updated.push({
        fileId: id,
        fileName: name,
        modified: modified,
        content: content
      });
    } catch (parseErr) {
      updated.push({
        fileId: id,
        fileName: name,
        modified: modified,
        error: "JSON 파싱 실패: " + parseErr.message
      });
    }
  }

  return jsonOut({
    ok: true,
    updatedFiles: updated,
    totalCount: allFileIds.length,
    allFileIds: allFileIds,
    syncedAt: new Date().toISOString()
  });
}

/* ---------- Records Backup / Restore ---------- */
function upsertJsonFile(folder, fileName, jsonString) {
  const existing = folder.getFilesByName(fileName);
  if (existing.hasNext()) {
    const file = existing.next();
    file.setContent(jsonString);
    return { fileId: file.getId(), fileName: fileName, updated: true };
  }
  const created = folder.createFile(fileName, jsonString, MimeType.PLAIN_TEXT);
  return { fileId: created.getId(), fileName: fileName, updated: false };
}

function handleSaveRecords(body) {
  const folder = DriveApp.getFolderById(FOLDER_IDS.RECORDS);
  const data = body.data;
  if (!data || typeof data !== "object") {
    return jsonOut({ ok: false, error: "INVALID_DATA", message: "저장할 기록 데이터가 없습니다." });
  }
  const jsonStr = JSON.stringify(data);
  const res = upsertJsonFile(folder, "records_latest.json", jsonStr);

  // 선택적으로 월별 스냅샷도 함께 보관
  if (body.monthKey && /^\d{4}-\d{2}$/.test(String(body.monthKey))) {
    upsertJsonFile(folder, "records_" + body.monthKey + ".json", jsonStr);
  }

  return jsonOut({ ok: true, saved: res, savedAt: new Date().toISOString() });
}

function handleLoadRecords() {
  const folder = DriveApp.getFolderById(FOLDER_IDS.RECORDS);
  const files = folder.getFilesByName("records_latest.json");
  if (!files.hasNext()) {
    return jsonOut({ ok: true, found: false, data: null });
  }
  const file = files.next();
  const data = JSON.parse(file.getBlob().getDataAsString("UTF-8"));
  return jsonOut({
    ok: true,
    found: true,
    modified: file.getLastUpdated().getTime(),
    data: data
  });
}

/* ---------- Strokes Vector JSON Storage ---------- */
function sanitizeStrokeFileName(key) {
  return String(key || "stroke")
    .replace(/[^a-zA-Z0-9._-]/g, "_")
    .slice(0, 120) + ".json";
}

function handleSaveStroke(body) {
  const folder = DriveApp.getFolderById(FOLDER_IDS.STROKES);
  const key = String(body.key || "");
  if (!key) {
    return jsonOut({ ok: false, error: "MISSING_KEY", message: "필기 키(key)가 필요합니다." });
  }
  const fileName = sanitizeStrokeFileName(key);
  const payload = JSON.stringify({
    key: key,
    updatedAt: new Date().toISOString(),
    data: body.data || []
  });
  const res = upsertJsonFile(folder, fileName, payload);
  return jsonOut({ ok: true, saved: res });
}

function handleLoadStroke(body) {
  const folder = DriveApp.getFolderById(FOLDER_IDS.STROKES);
  const fileName = sanitizeStrokeFileName(body.key);
  const files = folder.getFilesByName(fileName);
  if (!files.hasNext()) {
    return jsonOut({ ok: true, found: false, data: null });
  }
  const file = files.next();
  const parsed = JSON.parse(file.getBlob().getDataAsString("UTF-8"));
  return jsonOut({ ok: true, found: true, data: parsed.data || [] });
}

function handleListStrokes() {
  const folder = DriveApp.getFolderById(FOLDER_IDS.STROKES);
  const files = folder.getFiles();
  const list = [];
  while (files.hasNext()) {
    const f = files.next();
    if (f.isTrashed() || !f.getName().toLowerCase().endsWith(".json")) continue;
    list.push({ name: f.getName(), modified: f.getLastUpdated().getTime(), size: f.getSize() });
  }
  return jsonOut({ ok: true, count: list.length, files: list });
}

/* ---------- Helper & Setup Test ---------- */
function jsonOut(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

/**
 * 최초 1회 Drive 권한 승인을 위한 테스트 함수
 */
function testAuthorize() {
  Object.keys(FOLDER_IDS).forEach((k) => {
    const f = DriveApp.getFolderById(FOLDER_IDS[k]);
    Logger.log(k + ": " + f.getName() + " (" + FOLDER_IDS[k] + ")");
  });
  Logger.log("APP_PIN 설정 여부: " + (getConfiguredPinHash() ? "완료" : "미설정 (스크립트 속성에 APP_PIN 추가 필요)"));
}
