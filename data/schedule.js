// 월간 달력 일정. start/end는 "YYYY-MM-DD"(end 포함). kind: beamtime(보라) | measurement(초록, 외부 기관 측정) | conference(주황) | personal(슬레이트, 연구 외 개인 일정) | travel(회색) | event (색만 다름)
// confirmed: ["시작","끝"] (선택) — 본 일정 범위. 범위 밖의 날은 예비일로 반투명 표시. 없으면 전체가 본 일정.
// time: "HH:MM–HH:MM" (선택, 24시간제) — 시각이 있는 하루 일정. 목록(홈 타일·Upcoming)과 달력 띠의 툴팁에 표시.
// 2026-09-24 UK 지시: 주간 요일표 → 월간 달력. 첫 일정: PAL 4D PES 빔타임 (10/4–7, UK 수정 지시).
window.SITE = window.SITE || {};
window.SITE.schedule = {
  weekStart: 0,                                // 0 = 일요일 시작, 1 = 월요일 시작
  events: [
    // 2026-09-25 UK 지시: 10/1 하루, 충남대 Raman 측정
    { start: "2026-10-01", title: "Chungnam Univ. : Raman", kind: "measurement", note: "Chungnam National University · Raman measurement" },
    // confirmed: 본 일정 범위. 그 밖의 날(10/4, 10/7)은 예비일로 달력에서 반투명하게 그린다 (2026-09-25 UK 지시)
    { start: "2026-10-04", end: "2026-10-07", confirmed: ["2026-10-05", "2026-10-06"], title: "PAL : 4D PES", kind: "beamtime", note: "Pohang Accelerator Laboratory" },
    // 2026-09-25 UK 지시: 본 일정 10/20–22, 예비일 10/19·10/23
    // 2026-09-25 UK 지시: 10/13 하루, 가천대 TEM 측정 (외부 기관 측정 = measurement, 초록)
    { start: "2026-10-13", title: "Gachon Univ. : TEM", kind: "measurement", note: "Gachon University · TEM measurement" },
    { start: "2026-10-19", end: "2026-10-23", confirmed: ["2026-10-20", "2026-10-22"], title: "PAL : 3A XRS", kind: "beamtime", note: "Pohang Accelerator Laboratory" },
    // 2026-09-25 UK 지시: 본 일정 10/27–30, 예비일 10/26·10/31
    { start: "2026-10-26", end: "2026-10-31", confirmed: ["2026-10-27", "2026-10-30"], title: "PAL : 2A MS_MPK", kind: "beamtime", note: "Pohang Accelerator Laboratory" },
    // 2026-10-10 UK 지시: 11/20 하루, 예비군 훈련 (연구 외 개인 일정 = personal, 슬레이트)
    { start: "2026-11-20", title: "Military Service", kind: "personal", note: "Reserve forces training" },
    // 2026-12-14 UK 지시: 이번 주 수요일 12/16 15:30–16:30, 인하대 SEM (교내 장비지만 측정 일정이라 measurement, 초록)
    { start: "2026-12-16", time: "15:30–16:30", title: "SEM (Inha Univ.)", kind: "measurement", note: "Inha University · SEM measurement" },
    // 2026-12-21 UK 지시(예약 확정 문자): 12/23(수) 13:30, 인하대 표준분석연구원 쇼트키 고분해능 SEM. 끝 시각은 문자에 없어 시작 시각만.
    { start: "2026-12-23", time: "13:30", title: "SEM (Inha Univ.)", kind: "measurement", note: "Inha University · Schottky high-resolution SEM" }
  ]
};
