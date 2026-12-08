// Focus 페이지 본문. 마크다운 일부 문법(#, ##, -, **굵게**, 빈 줄 = 단락)을 지원합니다.
// D-15 UK 확정 (2026-09-22): Oxygen vacancy gradient VO₂.  D-16(설명 2~3문장)·D-17(찾는 것)은 대기 중.
// 2026-10-14 UK: "What I am looking for"는 내용이 정해질 때까지 페이지에서 뺀다. 채울 때 아래 본문 끝에 다시 붙이면 된다.
window.SITE = window.SITE || {};
window.SITE.focusLine = "Oxygen-vacancy-gradient VO₂";
// 2026-12-08 UK: link the live calculation monitor from the Focus page and the home Focus tile (plan A).
// Link only, opening in a new tab: that site sends frame-ancestors 'none', so it cannot be shown inside
// this one. Empty url = no link anywhere.
window.SITE.focusLive = {
  url: "https://vo2-research-live.aowlr8945.chatgpt.site/",
  label: "Live calculation monitor"
};
window.SITE.focusMarkdown = `
# Oxygen-vacancy-gradient VO₂

Studying how spatial oxygen-vacancy gradients reshape electrical transport in vanadium dioxide.

VO₂ switches between an insulator and a metal close to room temperature. Oxygen vacancies shift
that switch; a **gradient** of vacancies across a film means the switch happens at different
places at different temperatures. I grow such films by PLD and follow the transition with
transport measurements in the PPMS.

`;
