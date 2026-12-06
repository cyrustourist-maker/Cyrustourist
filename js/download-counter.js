/*
 * شمارندهٔ دانلود سایروس توریست
 * - ۶۴ بیتی از ۱۰۰۰۰ و ۳۲ بیتی از ۵۰۰۰ شروع می‌شود (عدد پایه + تعداد واقعی ثبت‌شده)
 * - هر بار که کاربر دکمهٔ دانلود را بزند، یک دانلود ثبت می‌شود
 * - دانلودها: شمارندهٔ GitHub Release — بازدیدها: counterapi.dev
 * - اگر اینترنت یا سرویس در دسترس نباشد، آخرین عدد ذخیره‌شده نمایش داده می‌شود
 *   و دانلودِ ثبت‌نشده در همین مرورگر می‌ماند و در بازدید بعدی ارسال می‌شود.
 */
(function () {
  "use strict";

  /* بازدیدها: سرویس رایگان بیرونی (گیت‌هاب فایل ثابت است و نمی‌تواند عدد بازدیدکننده‌ها را ذخیره کند) */
  var API = "https://api.counterapi.dev/v1/cyrustourist-ir-downloads/";
  /* دانلودها: شمارندهٔ خودِ گیت‌هاب برای فایل‌های APK در Release (واقعی و دقیق) */
  var GH_RELEASE = "https://api.github.com/repos/cyrustourist-maker/Cyrustourist/releases/tags/app-latest";
  var BASE = { "64": 10000, "32": 5000, "visits": 10000 };
  var KEYS = { "64": "android64", "32": "android32", "visits": "downloads-visits" };
  var LS_COUNT = "cyrus_dl_count_";
  var LS_PEND = "cyrus_dl_pending_";
  var lastHit = { "64": 0, "32": 0, "visits": 0 };

  function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { localStorage.setItem(k, String(v)); } catch (e) {} }

  function fa(n) {
    try { return Number(n).toLocaleString("fa-IR"); } catch (e) { return String(n); }
  }

  function timeoutFetch(url, ms) {
    var ctl = ("AbortController" in window) ? new AbortController() : null;
    var t = ctl ? setTimeout(function () { ctl.abort(); }, ms) : null;
    return fetch(url, { cache: "no-store", signal: ctl ? ctl.signal : undefined })
      .then(function (r) {
        if (t) clearTimeout(t);
        if (!r.ok) throw new Error("http " + r.status);
        return r.json();
      }, function (e) { if (t) clearTimeout(t); throw e; });
  }

  function real(v) {
    var n = parseInt(lsGet(LS_COUNT + v), 10);
    return isNaN(n) ? 0 : n;
  }

  function paint() {
    var t64 = BASE["64"] + real("64");
    var t32 = BASE["32"] + real("32");
    var tv = BASE["visits"] + real("visits");
    var nodes = document.querySelectorAll("[data-dl]");
    for (var i = 0; i < nodes.length; i++) {
      var w = nodes[i].getAttribute("data-dl");
      var val = w === "64" ? t64 : w === "32" ? t32 : w === "visits" ? tv : t64 + t32;
      nodes[i].textContent = fa(val);
    }
  }

  function remember(v, count) {
    if (typeof count === "number" && count >= 0) {
      /* هرگز کم نشود: بزرگ‌ترین مقدار بین عدد ذخیره‌شده و عدد سرور */
      var pend = parseInt(lsGet(LS_PEND + v), 10) || 0;
      var best = Math.max(real(v), count + pend);
      lsSet(LS_COUNT + v, best);
      paint();
    }
  }

  function fetchGithub() {
    return timeoutFetch(GH_RELEASE, 8000).then(function (rel) {
      var sum = { "64": 0, "32": 0 };
      (rel && rel.assets || []).forEach(function (a) {
        var n = String(a.name || "");
        if (/64/.test(n)) sum["64"] += Number(a.download_count) || 0;
        else if (/32/.test(n)) sum["32"] += Number(a.download_count) || 0;
      });
      remember("64", sum["64"]);
      remember("32", sum["32"]);
    }, function () { /* اینترنت قطع یا محدودیت گیت‌هاب */ });
  }

  function fetchCount(v) {
    if (v === "64" || v === "32") return fetchGithub();
    return timeoutFetch(API + KEYS[v], 6000).then(function (j) {
      remember(v, Number(j && j.count));
    }, function () {
      /* هنوز شمارنده ساخته نشده یا اینترنت قطع است */
    });
  }

  function sendHit(v) {
    /* دانلودها را خودِ گیت‌هاب می‌شمارد؛ چیزی ارسال نمی‌شود */
    if (v === "64" || v === "32") return Promise.resolve(true);
    return timeoutFetch(API + KEYS[v] + "/up", 8000).then(function (j) {
      remember(v, Number(j && j.count));
      return true;
    });
  }

  function flushPending(v) {
    var n = parseInt(lsGet(LS_PEND + v), 10) || 0;
    if (n <= 0) return Promise.resolve();
    lsSet(LS_PEND + v, n - 1);
    return sendHit(v).then(function () { return flushPending(v); }, function () {
      lsSet(LS_PEND + v, n); /* هنوز ارسال نشد */
    });
  }

  function hit(v) {
    if (!BASE[v]) return;
    var now = Date.now();
    if (now - lastHit[v] < 4000) return; /* جلوگیری از دوبار لمس */
    lastHit[v] = now;
    /* نمایش فوری، بدون انتظار برای سرور */
    lsSet(LS_COUNT + v, real(v) + 1);
    paint();
    sendHit(v).catch(function () {
      lsSet(LS_PEND + v, (parseInt(lsGet(LS_PEND + v), 10) || 0) + 1);
    });
  }

  /* ثبت یک بازدید برای بخش دانلودها (با کلیک روی کلید ورود به صفحهٔ دانلود) */
  function visit() {
    var now = Date.now();
    if (now - lastHit["visits"] < 1500) return;
    lastHit["visits"] = now;
    lsSet(LS_COUNT + "visits", real("visits") + 1);
    paint();
    /* اگر ارسال نشد، در صف می‌ماند و بار بعد ارسال می‌شود (۱۰۰۰۰+۱+۱) */
    try {
      fetch(API + KEYS["visits"] + "/up", { cache: "no-store", keepalive: true })
        .then(function (r) {
          if (!r.ok) throw new Error("http");
        })
        .catch(function () {
          lsSet(LS_PEND + "visits", (parseInt(lsGet(LS_PEND + "visits"), 10) || 0) + 1);
        });
    } catch (e) {
      lsSet(LS_PEND + "visits", (parseInt(lsGet(LS_PEND + "visits"), 10) || 0) + 1);
    }
  }

  function bindVisitLinks() {
    document.addEventListener("click", function (ev) {
      var a = ev.target && ev.target.closest ? ev.target.closest("a,button,[data-cyrus-visit]") : null;
      if (!a) return;
      var href = a.getAttribute && a.getAttribute("href") || "";
      if (a.hasAttribute("data-cyrus-visit") || /(^|\/)downloads\/(android\w*\.html|$)/.test(href) || href === "#downloads") {
        visit();
      }
    }, true);
  }

  window.CyrusDL = { hit: hit, visit: visit, refresh: init };

  function init() {
    paint();
    bindVisitLinks();
    ["64", "32", "visits"].forEach(function (v) {
      flushPending(v).then(function () { return fetchCount(v); });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
