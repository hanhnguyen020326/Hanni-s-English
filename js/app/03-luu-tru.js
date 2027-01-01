/* ---------- trạng thái ---------- */
const KEY = "vo-tieng-anh-1",
  keyOf = (id) => (id === "me" ? KEY : KEY + ":" + id);
/* P: danh sách hồ sơ và số liệu tổng hợp; PID: hồ sơ đang học */
const P = { l: [], st: {} };
try {
  const x = JSON.parse(localStorage.getItem(KEY + "-ho-so") || "{}");
  if (Array.isArray(x.l)) P.l = x.l;
  P.st = x.st || {};
} catch {}
let PID = "me",
  PEND = 0,
  TCH = 0,
  LD = false,
  ROOT = "";
try {
  const w = localStorage.getItem(KEY + "-ai");
  if (P.l.some((p) => p.id === w && !p.off)) PID = w;
} catch {}
const loadS = () => {
  let s = {
    lv: "B1",
    tp: {},
    topic: "w1",
    drafts: {},
    res: {},
    custom: [],
    mode: "nhai",
    si: 0,
    ti: 0,
    talk: {},
    tres: {},
    chat: null,
    r3: null,
    les: null,
    lessons: [],
    voice: true,
    rate: 1,
    log: [],
    notes: [],
  };
  try {
    s = { ...s, ...JSON.parse(localStorage.getItem(keyOf(PID)) || "{}") };
  } catch {}
  /* Bản cũ lưu một đề chung cho mọi trình độ: chuyển sang trình độ đang chọn, một lần */
  if (s.drafts[s.topic] && !s.tp[s.lv + "w"]) s.tp[s.lv + "w"] = s.topic;
  if (s.talk[s.ti] && !s.tp[s.lv + "s"]) s.tp[s.lv + "s"] = String(s.ti);
  s.topic = "";
  s.ti = -1;
  return s;
};
let S = loadS();
let saveT;
const flush = () => {
  try {
    localStorage.setItem(keyOf(PID), JSON.stringify(S));
  } catch {}
};
const save = () => {
  TCH = Date.now();
  clearTimeout(saveT);
  saveT = setTimeout(flush, 300);
};
addEventListener("pagehide", flush);
let tab = "hom-nay",
  AI = null,
  aiOff = false,
  T = null,
  ttsOff = false,
  D = null,
  micOff = false,
  DB = null,
  base = "",
  local = false,
  M = null;
const busy = {};
let toastT;
const toast = (m, act, f) => {
  const t = $("toast");
  t.replaceChildren(
    h("span", {}, m),
    ...(act
      ? [
          btn(act, () => {
            t.hidden = true;
            f();
          }),
        ]
      : []),
  );
  t.hidden = false;
  clearTimeout(toastT);
  toastT = setTimeout(() => (t.hidden = true), act ? 7000 : 4000);
};

/* ---------- lưu trữ ---------- */
const lists = { log: [], notes: [] };
const path = (k) => (k === "log" ? base : base + "/lists/notes");
let readyOK, ready;
const newReady = () => {
  ready = new Promise((r) => (readyOK = r));
};
newReady();
const goLocal = () => {
  if (DB || local) return;
  local = true;
  lists.log = S.log;
  lists.notes = S.notes;
  readyOK();
  if (tab === "so-tay") render();
};
const put = async (k, o) => {
  PEND++;
  try {
    return await put0(k, o);
  } finally {
    PEND--;
    if (k === "log") statLater();
  }
};
const put0 = async (k, o) => {
  await ready;
  o = { ...o };
  const id =
    o.id || Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  delete o.id;
  if (DB) {
    try {
      await DB.doc(path(k) + "/" + id).set(o);
    } catch (e) {
      toast(
        e?.code === "quota_exceeded"
          ? "Bộ nhớ đã đầy. Hãy xóa bớt trong Sổ tay."
          : "Chưa lưu được. Hãy thử lại sau.",
      );
      return false;
    }
  } else {
    const i = lists[k].findIndex((x) => x.id === id);
    i < 0 ? lists[k].unshift({ id, ...o }) : (lists[k][i] = { id, ...o });
    S[k] = lists[k];
    save();
  }
  return true;
};
const drop = async (k, o) => {
  if (DB) {
    try {
      await DB.doc(path(k) + "/" + o.id).delete();
    } catch {
      return toast("Chưa xóa được. Hãy thử lại.");
    }
  } else {
    lists[k] = lists[k].filter((x) => x.id !== o.id);
    S[k] = lists[k];
    save();
    render();
  }
  toast("Đã xóa.", "Hoàn tác", async () => {
    await put(k, o);
    if (!DB) render();
  });
};
const addNotes = async (a) => {
  await ready;
  let n = 0;
  for (const x of a) {
    if (
      !x.front ||
      !x.back ||
      lists.notes.some((y) => y.front === x.front && y.back === x.back)
    )
      continue;
    if (
      !(await put("notes", {
        front: x.front,
        back: x.back,
        why: x.why || "",
        q: !!x.q,
        box: 0,
        due: Date.now(),
        at: Date.now(),
      }))
    )
      return;
    n++;
  }
  toast(
    n ? "Đã thêm " + n + " mục vào Sổ tay." : "Các mục này đã có trong Sổ tay.",
  );
};
