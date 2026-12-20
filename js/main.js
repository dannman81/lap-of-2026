/* Lap of 2026 — 시작 */
'use strict';
document.documentElement.lang = S.lang;
document.fonts.ready.then(() => {});
if (S.step === 'story') S.step = S.done ? 'summary' : 'cover';
if (S.step === 'lights') S.step = 'cover';
if (S.step === 'ready') S.step = 'q';
go(S.step === 'q' || S.step === 'summary' || S.step === 'save' ? S.step : 'cover');
player.muted = !!S.mute;
