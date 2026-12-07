// Line-art for each product, keyed by the `image` column.
const ART = {
  controller: '<path d="M62 66h76c18 0 28 14 34 40l6 24c3 12-5 22-16 22-8 0-13-4-18-12l-8-11H64l-8 11c-5 8-10 12-18 12-11 0-19-10-16-22l6-24c6-26 16-40 34-40z"/><path d="M58 90v18M49 99h18"/><circle cx="142" cy="91" r="4"/><circle cx="152" cy="101" r="4"/><circle cx="132" cy="101" r="4"/><circle cx="84" cy="116" r="7"/><circle cx="116" cy="116" r="7"/>',
  console: '<rect x="18" y="58" width="164" height="84" rx="26"/><rect x="58" y="68" width="84" height="64" rx="6"/><circle cx="38" cy="86" r="8"/><path d="M38 108v14M31 115h14"/><circle cx="162" cy="114" r="8"/><circle cx="162" cy="86" r="4"/>',
  headphones: '<path d="M42 122V98a58 58 0 0 1 116 0v24"/><rect x="30" y="108" width="34" height="54" rx="16"/><rect x="136" y="108" width="34" height="54" rx="16"/><path d="M56 98a44 44 0 0 1 88 0"/>',
  headset: '<path d="M42 112V94a58 58 0 0 1 116 0v18"/><rect x="32" y="100" width="30" height="48" rx="10"/><rect x="138" y="100" width="30" height="48" rx="10"/><path d="M47 148c0 18 16 24 40 24"/><rect x="87" y="164" width="22" height="14" rx="7"/>',
  keyboard: '<rect x="16" y="64" width="168" height="74" rx="12"/><path d="M32 82h6M52 82h6M72 82h6M92 82h6M112 82h6M132 82h6M152 82h16M32 101h14M60 101h6M80 101h6M100 101h6M120 101h6M140 101h28M32 120h14M60 120h80M154 120h14"/>',
  mouse: '<rect x="62" y="34" width="76" height="132" rx="38"/><path d="M62 90h76M100 34v56"/><rect x="94" y="54" width="12" height="22" rx="6"/>',
  monitor: '<rect x="22" y="40" width="156" height="98" rx="8"/><path d="M22 122h156M88 138l-6 24M112 138l6 24M66 162h68"/><path d="M44 100l28-30 20 18 24-28 40 40"/>',
  speaker: '<rect x="54" y="32" width="92" height="136" rx="42"/><ellipse cx="100" cy="56" rx="28" ry="10"/><path d="M54 92h92M70 108v34M85 108v44M100 108v46M115 108v44M130 108v34"/>',
};
const art = (key) => `<svg viewBox="0 0 200 200" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ART[key] || ART.console}</svg>`;
