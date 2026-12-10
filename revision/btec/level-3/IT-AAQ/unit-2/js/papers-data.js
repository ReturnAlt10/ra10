/* BTEC Level 3 IT Unit 2 — levels-based marking descriptors for the 9-mark evaluation questions
   (window.BIZ_LEVELS[9], used by the RA10 papers and the AI Examiner).
   No exam-board questions are published on RA10: the Pearson sample assessment that used to be reproduced here
   was removed (copyright). The papers are RA10 practice papers in js/papers-ra10.js. */
(function () {
  'use strict';
  const L9 = [
    { level: 1, marks: '1–3', descriptor: '• Demonstrates basic application of knowledge and understanding that is partially relevant to the context of the question and may consider only one side of the context (AO2) • Demonstrates a basic analysis of the situation by superficially breaking down the different aspects into their component parts. (AO3a) • Demonstrates a basic evaluation which partially considers different factors/events and competing points, leading to a conclusion which is superficial or unsupported. (AO3b)' },
    { level: 2, marks: '4–6', descriptor: '• Demonstrates good application of knowledge and understanding that is relevant to the context of the question and considers both sides of the context. (AO2) • Demonstrates a good analysis of the situation by breaking down the different aspects into their component parts. (AO3a) • Demonstrates a good evaluation which considers different factors/events and competing points, leading to a conclusion which is partially supported. (AO3b)' },
    { level: 3, marks: '7–9', descriptor: '• Demonstrates comprehensive application of knowledge and understanding that is consistently relevant to the context of the question and considers both sides of the context in a balanced way. (AO2) • Demonstrates a thorough analysis of the situation by comprehensively breaking down the different aspects into their component parts. (AO3a) • Demonstrates a thorough evaluation which comprehensively considers different factors/events and competing points, leading to a conclusion which is well supported. (AO3b)' }
  ];
  window.BIZ_LEVELS = Object.assign(window.BIZ_LEVELS || {}, { 9: L9 });
})();
