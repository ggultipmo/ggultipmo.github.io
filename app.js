/* =========================================================
   꿀팁모의 직장인·자취생 툴킷 — app.js
   노동법 계산기 4종 (2026년 근로기준법·고용보험 기준)
   의존성 없음 · file:// 에서도 동작
   ========================================================= */
(function () {
  "use strict";

  /* ---------- 2026 기준 상수 ---------- */
  var MIN_WAGE_2026 = 10320;          // 2026년 최저시급 (고용노동부 고시)
  var ORDINARY_MONTH_HOURS = 209;      // 주 40h + 주휴 8h 기준 월 소정근로시간
  var UNEMP_MAX_BASE = 113500;         // 2026년 이직자 급여기초임금일액 상한
  var UNEMP_MAX_DAILY = 68100;         // 113,500 × 60%
  var WEEKS_PER_MONTH = 365 / 12 / 7;  // 월 평균 4.345주

  /* =====================================================
     날짜 유틸
     ===================================================== */
  function parseISO(s) {
    if (typeof s !== "string") return null;
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s);
    if (!m) return null;
    var y = +m[1], mo = +m[2], d = +m[3];
    var dt = new Date(y, mo - 1, d);
    if (dt.getFullYear() !== y || dt.getMonth() !== mo - 1 || dt.getDate() !== d) return null;
    return dt;
  }

  function toISO(d) {
    function p(n) { return String(n).padStart(2, "0"); }
    return d.getFullYear() + "-" + p(d.getMonth() + 1) + "-" + p(d.getDate());
  }

  function todayISO() { return toISO(new Date()); }

  function utcDays(d) {
    return Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000;
  }

  // b - a (일수). 자정 기준으로 계산해 서머타임 영향을 받지 않음.
  function dayDiff(a, b) { return Math.round(utcDays(b) - utcDays(a)); }

  function addDays(d, n) {
    return new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
  }

  // 월 이동 (말일은 해당 월 말일로 보정: 5/31 - 3개월 → 2/28)
  function addMonthsClamped(d, n) {
    var y = d.getFullYear(), m = d.getMonth(), day = d.getDate();
    var first = new Date(y, m + n, 1);
    var lastDay = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate();
    return new Date(first.getFullYear(), first.getMonth(), Math.min(day, lastDay));
  }

  // hire 기준으로 ref까지 지난 "꽉 찬 개월 수"
  function fullMonths(hire, ref) {
    var k = 0;
    while (k < 1200 && addMonthsClamped(hire, k + 1) <= ref) k++;
    return k;
  }

  // 근속기간 (년/개월/일) — ref 당일 포함
  function tenureParts(hire, ref) {
    var months = fullMonths(hire, ref);
    var years = Math.floor(months / 12);
    var remMonths = months % 12;
    var anniv = addMonthsClamped(hire, months);
    var days = dayDiff(anniv, addDays(ref, 1));
    return { years: years, months: remMonths, days: days, totalMonths: months };
  }

  function tenureText(t) {
    var parts = [];
    if (t.years) parts.push(t.years + "년");
    if (t.months) parts.push(t.months + "개월");
    if (t.days || !parts.length) parts.push(t.days + "일");
    return parts.join(" ");
  }

  /* =====================================================
     숫자·표시 유틸
     ===================================================== */
  function fmt(n) {
    if (!isFinite(n)) return "0";
    return Math.floor(n + 1e-9).toLocaleString("ko-KR");
  }

  function won(n) { return fmt(n) + "원"; }

  function numOf(el) {
    if (!el) return 0;
    var v = String(el.value || "").replace(/[^\d]/g, "");
    return v ? Number(v) : 0;
  }

  function clampInt(v, min, max) {
    var n = Math.floor(Number(v) || 0);
    if (n < min) n = min;
    if (n > max) n = max;
    return n;
  }

  /* =====================================================
     순수 계산 함수 (테스트 가능하도록 분리)
     ===================================================== */

  /* 1) 퇴직금
     퇴직금 = 1일 평균임금 × 30일 × (재직일수 ÷ 365)
     1일 평균임금 = 퇴직 전 3개월 임금총액 ÷ 그 3개월의 총일수
     조건: 1년 이상 계속근로 + 4주 평균 주 15시간 이상 (수습기간도 재직기간에 포함) */
  function calcSeverance(o) {
    var hire = parseISO(o.hireISO), leave = parseISO(o.leaveISO);
    if (!hire || !leave) return { ok: false, message: "날짜를 다시 확인해 주세요." };
    if (leave < hire) return { ok: false, message: "퇴사일이 입사일보다 빠릅니다. 날짜를 확인해 주세요." };

    var workedDays = dayDiff(hire, leave) + 1;
    var hours = Math.max(0, Number(o.weeklyHours) || 0);
    var salary = Math.max(0, Number(o.monthlySalary) || 0);

    var yearOK = workedDays >= 365;
    var hourOK = hours >= 15;
    var eligible = yearOK && hourOK;

    var start3 = addMonthsClamped(leave, -3);
    var periodDays = dayDiff(start3, leave);
    if (!(periodDays > 0)) periodDays = 92;

    var totalPay3 = salary * 3;
    var avgDaily = totalPay3 / periodDays;
    var amount = avgDaily * 30 * workedDays / 365;
    var tenure = tenureParts(hire, leave);

    var reasons = [];
    if (!yearOK) reasons.push("계속근로기간이 1년 미만(" + fmt(workedDays) + "일)이라 법정 퇴직금 대상이 아닙니다.");
    if (!hourOK) reasons.push("4주 평균 1주 소정근로시간이 15시간 미만(" + fmt(hours) + "시간)이라 법정 퇴직금 대상이 아닙니다.");

    return {
      ok: true, eligible: eligible, workedDays: workedDays, periodDays: periodDays,
      totalPay3: totalPay3, avgDaily: avgDaily, amount: amount, tenure: tenure,
      reasons: reasons, hours: hours, salary: salary
    };
  }

  /* 2) 주휴수당
     조건: 4주 평균 1주 소정근로시간 15시간 이상 + 소정근로일 개근
     주휴수당 = (1주 소정근로시간 ÷ 40) × 8시간 × 시급  (40시간 이상은 8시간 × 시급) */
  function calcWeekly(o) {
    var wage = Math.max(0, Number(o.hourlyWage) || 0);
    var hours = Math.max(0, Number(o.weeklyHours) || 0);
    var eligible = hours >= 15;
    var capped = Math.min(hours, 40);
    var weeklyAllowance = eligible ? (capped / 40) * 8 * wage : 0;
    var weeklyPay = wage * hours + weeklyAllowance;
    var effectiveHourly = hours > 0 ? weeklyPay / hours : 0;
    var monthlyPay = weeklyPay * WEEKS_PER_MONTH;
    var monthlyAllowance = weeklyAllowance * WEEKS_PER_MONTH;
    return {
      ok: true, eligible: eligible, wage: wage, hours: hours, capped: capped,
      weeklyAllowance: weeklyAllowance, weeklyPay: weeklyPay,
      effectiveHourly: effectiveHourly, monthlyPay: monthlyPay,
      monthlyAllowance: monthlyAllowance
    };
  }

  /* 3) 연차 개수·연차수당
     - 1년 미만: 1개월 개근 시 1일 (최대 11일)
     - 1년 이상: 15일 + 3년 이상부터 최초 1년 초과 매 2년마다 1일 가산 (최대 25일)
     1일 통상임금 = 월 통상임금 ÷ 209 × 8 (주 40시간 기준) */
  function calcAnnual(o) {
    var hire = parseISO(o.hireISO), ref = parseISO(o.refISO);
    if (!hire || !ref) return { ok: false, message: "날짜를 다시 확인해 주세요." };
    if (ref < hire) return { ok: false, message: "기준일이 입사일보다 빠릅니다. 날짜를 확인해 주세요." };

    var months = fullMonths(hire, ref);
    var accrued, basis;
    if (months < 12) {
      accrued = Math.min(11, months);
      basis = "1년 미만 · " + months + "개월 개근";
    } else {
      var years = Math.floor(months / 12);
      accrued = Math.min(25, 15 + Math.floor((years - 1) / 2));
      basis = "근속 " + years + "년차";
    }

    var monthlyWage = Math.max(0, Number(o.monthlyWage) || 0);
    var dailyOrdinary = Math.floor(monthlyWage / ORDINARY_MONTH_HOURS * 8);
    var unused;
    if (o.unusedDays === null || o.unusedDays === undefined || isNaN(o.unusedDays)) {
      unused = accrued;
    } else {
      unused = Math.max(0, Math.floor(o.unusedDays));
    }
    var amount = Math.floor(dailyOrdinary * unused);
    var tenure = tenureParts(hire, ref);

    return {
      ok: true, months: months, accrued: accrued, basis: basis,
      dailyOrdinary: dailyOrdinary, unused: unused, amount: amount, tenure: tenure,
      underOneYear: months < 12
    };
  }

  /* 4) 실업급여(구직급여) 모의 계산 — 2026년 이직 기준
     구직급여일액 = 기초일액 × 60% (상한 68,100원, 하한 최저시급×1일 소정근로시간×80%) */
  function calcUnemployment(o) {
    var age = Math.max(0, Math.floor(Number(o.age) || 0));
    var years = Math.max(0, Math.floor(Number(o.joinYears) || 0));
    var mos = Math.max(0, Math.floor(Number(o.joinMonths) || 0));
    var totalMonths = years * 12 + mos;
    var senior = age >= 50 || !!o.disabled;

    var days;
    if (totalMonths < 12) days = 120;
    else if (totalMonths < 36) days = senior ? 180 : 150;
    else if (totalMonths < 60) days = senior ? 210 : 180;
    else if (totalMonths < 120) days = senior ? 240 : 210;
    else days = senior ? 270 : 240;

    var leave = parseISO(o.leaveISO) || new Date();
    var start3 = addMonthsClamped(leave, -3);
    var periodDays = dayDiff(start3, leave);
    if (!(periodDays > 0)) periodDays = 92;

    var salary = Math.max(0, Number(o.monthlySalary) || 0);
    var avgDaily = (salary * 3) / periodDays;

    var rawHours = Math.floor(Number(o.dailyHours) || 8);
    var hours = Math.min(8, Math.max(1, rawHours));
    var minBase = MIN_WAGE_2026 * hours;
    var minDaily = Math.floor(minBase * 0.8);

    var baseUsed, daily, applied;
    if (avgDaily < minBase) {
      baseUsed = minBase;
      daily = minDaily;
      applied = "하한액 적용";
    } else {
      baseUsed = Math.min(avgDaily, UNEMP_MAX_BASE);
      daily = Math.floor(baseUsed * 0.6);
      if (avgDaily >= UNEMP_MAX_BASE) {
        daily = UNEMP_MAX_DAILY;
        applied = "상한액 적용";
      } else if (daily < minDaily) {
        daily = minDaily;
        applied = "하한액 적용";
      } else {
        applied = "기본 60% 적용";
      }
    }

    var total = daily * days;
    return {
      ok: true, age: age, totalMonths: totalMonths, senior: senior, days: days,
      leave: leave, periodDays: periodDays, avgDaily: avgDaily,
      hours: hours, minBase: minBase, minDaily: minDaily,
      baseUsed: baseUsed, daily: daily, applied: applied, total: total,
      salary: salary, hoursClamped: rawHours !== hours
    };
  }

  /* =====================================================
     DOM 렌더링
     ===================================================== */
  function $(id) { return document.getElementById(id); }

  function setText(id, text) {
    var el = $(id);
    if (el) el.textContent = text;
  }

  function setAlert(el, messages, kind) {
    if (!el) return;
    if (!messages || !messages.length) {
      el.hidden = true;
      el.textContent = "";
      el.classList.remove("is-warn");
      return;
    }
    el.hidden = false;
    el.textContent = Array.isArray(messages) ? messages.join(" ") : messages;
    el.classList.toggle("is-warn", kind === "warn");
  }

  function setNote(el, text) {
    if (!el) return;
    if (!text) { el.hidden = true; el.textContent = ""; return; }
    el.hidden = false;
    el.textContent = text;
  }

  /* ---------- 1) 퇴직금 렌더 ---------- */
  function renderSeverance() {
    var res = calcSeverance({
      hireISO: $("sev-hire").value,
      leaveISO: $("sev-leave").value,
      monthlySalary: numOf($("sev-salary")),
      weeklyHours: numOf($("sev-hours"))
    });
    var alertEl = $("sev-alert"), noteEl = $("sev-note");

    if (!res.ok) {
      setAlert(alertEl, res.message);
      setText("sev-result", "—");
      setText("sev-avg", "—"); setText("sev-days", "—"); setText("sev-period", "—");
      setNote(noteEl, "");
      return;
    }

    setAlert(alertEl, res.reasons);
    setText("sev-result", res.eligible ? won(res.amount) : "대상 아님");
    setText("sev-avg", won(res.avgDaily));
    setText("sev-days", fmt(res.workedDays) + "일 (" + tenureText(res.tenure) + ")");
    setText("sev-period", res.periodDays + "일");

    if (res.eligible) {
      setNote(noteEl, "퇴직소득세 공제 전 금액 · 수습기간 포함");
    } else {
      setNote(noteEl, "1년 이상 계속근로 + 4주 평균 주 15시간 이상이면 퇴직금이 발생해요.");
    }
  }

  /* ---------- 2) 주휴수당 렌더 ---------- */
  function renderWeekly() {
    var res = calcWeekly({
      hourlyWage: numOf($("wk-wage")),
      weeklyHours: numOf($("wk-hours"))
    });
    var alertEl = $("wk-alert"), noteEl = $("wk-note");
    var alerts = [], kind = "";

    if (!res.eligible) {
      alerts.push("4주 평균 1주 소정근로시간이 15시간 미만(" + fmt(res.hours) + "시간)이면 주휴수당 대상이 아닙니다.");
    }
    if (res.wage > 0 && res.wage < MIN_WAGE_2026) {
      alerts.push("시급이 2026년 최저시급(" + fmt(MIN_WAGE_2026) + "원)보다 낮아요. 최저임금 미달 여부를 확인하세요.");
      kind = "warn";
    }
    setAlert(alertEl, alerts, kind);

    if (!res.eligible) {
      setText("wk-result", "대상 아님");
      setText("wk-effective", "—"); setText("wk-monthly", "—"); setText("wk-monthly-allow", "—");
      setNote(noteEl, "주 15시간 이상 근무하면 주휴수당이 붙어요.");
      return;
    }

    setText("wk-result", won(res.weeklyAllowance));
    setText("wk-effective", fmt(Math.round(res.effectiveHourly)) + "원");
    setText("wk-monthly", won(res.monthlyPay));
    setText("wk-monthly-allow", won(res.monthlyAllowance));

    if (res.hours > 40) {
      setNote(noteEl, "주 40시간을 넘는 근무시간은 주휴수당 산정에서 제외돼요(최대 8시간 × 시급). 월 예상액은 월 평균 4.345주 기준이에요.");
    } else {
      setNote(noteEl, "월 예상액은 월 평균 4.345주 기준이며 세전 금액이에요.");
    }
  }

  /* ---------- 3) 연차수당 렌더 ---------- */
  var unusedEdited = false;

  function renderAnnual(syncUnusedInput) {
    var refEl = $("an-ref"), hireEl = $("an-hire");
    var unusedEl = $("an-unused");
    var unusedRaw = unusedEl.value.replace(/[^\d]/g, "");
    var unusedVal = unusedRaw === "" ? null : Number(unusedRaw);

    var res = calcAnnual({
      hireISO: hireEl.value,
      refISO: refEl.value,
      monthlyWage: numOf($("an-wage")),
      unusedDays: unusedVal
    });
    var alertEl = $("an-alert"), noteEl = $("an-note");

    if (!res.ok) {
      setAlert(alertEl, res.message);
      setText("an-result", "—");
      setText("an-accrued", "—"); setText("an-daily", "—"); setText("an-tenure", "—");
      setNote(noteEl, "");
      return;
    }

    // 날짜를 바꾸면 "미사용 연차일수"를 발생 연차로 자동 동기화 (사용자가 직접 고친 적 없을 때만)
    if (syncUnusedInput && !unusedEdited) {
      unusedEl.value = res.accrued ? Number(res.accrued).toLocaleString("ko-KR") : "";
    }

    if (res.underOneYear) {
      setAlert(alertEl, "1년 미만 근로자예요. 1개월 개근하면 1일씩, 지금까지 " + res.accrued + "일이 발생했어요(최대 11일).", "warn");
    } else {
      setAlert(alertEl, null);
    }

    setText("an-result", won(res.amount));
    setText("an-accrued", res.accrued + "일 (" + res.basis + ")");
    setText("an-daily", won(res.dailyOrdinary));
    setText("an-tenure", tenureText(res.tenure));

    if (res.underOneYear) {
      setNote(noteEl, "1년 미만 기간의 연차는 최초 1년 근로가 끝날 때까지 사용해야 하고, 미사용 시 소멸해요.");
    } else {
      setNote(noteEl, "미사용 연차수당은 세전 금액이에요. 1년 이상 80% 이상 출근 기준이에요.");
    }
  }

  /* ---------- 4) 실업급여 렌더 ---------- */
  function renderUnemp() {
    var leaveISO = $("un-leave").value;
    var res = calcUnemployment({
      age: numOf($("un-age")),
      joinYears: numOf($("un-years")),
      joinMonths: numOf($("un-months")),
      monthlySalary: numOf($("un-salary")),
      dailyHours: numOf($("un-hours")),
      leaveISO: leaveISO,
      disabled: $("un-disabled").checked
    });
    var alertEl = $("un-alert"), noteEl = $("un-note");
    var alerts = [];

    var leaveYear = res.leave ? res.leave.getFullYear() : 2026;
    if (leaveYear !== 2026) {
      alerts.push("이 계산기는 2026년 이직 기준이에요(이직일 " + leaveYear + "년). 이직 연도가 다르면 최저임금·상한액이 달라질 수 있어요.");
    }
    if (res.hoursClamped) {
      alerts.push("1일 소정근로시간은 1~8시간 범위로 계산했어요.");
    }
    setAlert(alertEl, alerts, "warn");

    setText("un-result", won(res.total));
    setText("un-daily", won(res.daily));
    setText("un-days", fmt(res.days) + "일");
    setText("un-base", won(res.baseUsed));
    setText("un-applied", res.applied);

    var note = "실업 신고일부터 7일은 대기기간(미지급)이고, 수급기간은 이직일 다음 날부터 12개월이에요.";
    if (res.senior) note = "만 50세 이상·장애인 기준을 적용했어요. " + note;
    setNote(noteEl, note);
  }

  function recalcAll() {
    renderSeverance();
    renderWeekly();
    renderAnnual(true);
    renderUnemp();
  }

  /* =====================================================
     입력·탭 동작
     ===================================================== */
  function bindNumber(el) {
    if (!el) return;
    el.addEventListener("input", function () {
      var digits = el.value.replace(/[^\d]/g, "").replace(/^0+(?=\d)/, "").slice(0, 12);
      el.value = digits ? Number(digits).toLocaleString("ko-KR") : "";
    });
  }

  function onCalcInput(card, handler) {
    if (!card) return;
    card.addEventListener("input", handler);
    card.addEventListener("change", handler);
  }

  function bindTablist(buttons, onSelect) {
    buttons.forEach(function (btn, i) {
      btn.addEventListener("click", function () { onSelect(btn); });
      btn.addEventListener("keydown", function (e) {
        if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
        e.preventDefault();
        var next = buttons[(i + (e.key === "ArrowRight" ? 1 : -1) + buttons.length) % buttons.length];
        next.focus();
        onSelect(next);
      });
    });
  }

  function init() {
    var today = todayISO();
    ["sev-leave", "an-ref", "un-leave"].forEach(function (id) {
      var el = $(id);
      if (el && !el.value) el.value = today;
    });

    // 숫자 콤마 포맷
    ["sev-salary", "sev-hours", "wk-wage", "wk-hours", "an-wage", "an-unused",
      "un-age", "un-years", "un-months", "un-salary", "un-hours"].forEach(function (id) {
      bindNumber($(id));
    });

    // 최저시급 넣기 버튼
    var minBtn = $("wk-minwage");
    if (minBtn) {
      minBtn.addEventListener("click", function () {
        $("wk-wage").value = Number(MIN_WAGE_2026).toLocaleString("ko-KR");
        renderWeekly();
      });
    }

    // 메인 탭 (계산기 / 추천 꿀템)
    var mainTabs = Array.prototype.slice.call(document.querySelectorAll(".main-tab"));
    var mainPanels = Array.prototype.slice.call(document.querySelectorAll("[data-panel]"));
    bindTablist(mainTabs, function (tab) {
      var key = tab.getAttribute("data-tab");
      mainTabs.forEach(function (t) {
        var on = t === tab;
        t.classList.toggle("is-active", on);
        t.setAttribute("aria-selected", on ? "true" : "false");
        t.tabIndex = on ? 0 : -1;
      });
      mainPanels.forEach(function (p) { p.hidden = p.getAttribute("data-panel") !== key; });
      try { window.scrollTo({ top: 0, behavior: "smooth" }); } catch (e) { window.scrollTo(0, 0); }
    });

    // 계산기 4종 선택
    var calcBtns = Array.prototype.slice.call(document.querySelectorAll(".calc-nav-btn"));
    var calcPanels = Array.prototype.slice.call(document.querySelectorAll("[data-calc-panel]"));
    bindTablist(calcBtns, function (btn) {
      var key = btn.getAttribute("data-calc");
      calcBtns.forEach(function (b) {
        var on = b === btn;
        b.classList.toggle("is-active", on);
        b.setAttribute("aria-selected", on ? "true" : "false");
        b.tabIndex = on ? 0 : -1;
      });
      calcPanels.forEach(function (p) { p.hidden = p.getAttribute("data-calc-panel") !== key; });
      var card = document.getElementById("calc-" + key);
      if (card && typeof card.scrollIntoView === "function" && window.matchMedia("(max-height: 500px)").matches) {
        card.scrollIntoView({ block: "start" });
      }
    });

    // 각 계산기 입력 이벤트
    var sevCard = $("calc-severance");
    onCalcInput(sevCard, renderSeverance);

    var wkCard = $("calc-weekly");
    onCalcInput(wkCard, renderWeekly);

    var anCard = $("calc-annual");
    anCard.addEventListener("input", function (e) {
      if (e.target && e.target.id === "an-unused") unusedEdited = true;
    });
    onCalcInput(anCard, function (e) {
      var sync = !(e && e.target && e.target.id === "an-unused");
      renderAnnual(sync);
    });

    var unCard = $("calc-unemp");
    onCalcInput(unCard, renderUnemp);

    // 첫 렌더 (연차 미사용 일수는 발생 연차로 자동 채움)
    renderSeverance();
    renderWeekly();
    renderAnnual(true);
    renderUnemp();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

  // 테스트·확장용 (전역 노출, UI에는 영향 없음)
  window.GGULTIP = {
    MIN_WAGE_2026: MIN_WAGE_2026,
    UNEMP_MAX_BASE: UNEMP_MAX_BASE,
    UNEMP_MAX_DAILY: UNEMP_MAX_DAILY,
    parseISO: parseISO,
    toISO: toISO,
    dayDiff: dayDiff,
    addMonthsClamped: addMonthsClamped,
    fullMonths: fullMonths,
    tenureParts: tenureParts,
    calcSeverance: calcSeverance,
    calcWeekly: calcWeekly,
    calcAnnual: calcAnnual,
    calcUnemployment: calcUnemployment
  };
})();
