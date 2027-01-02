// Small drawings for Jordan's inventions, one per invention id. Shown on inventions.html.
// Inventions Jordan adds himself get the light-bulb drawing (INVENTION_ART._default).
(function () {
  var K = 'stroke="#2B2350" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"';
  var Y = '#FFD166', M = '#4ECDC4', P = '#A78BFA', R = '#FF8FA3', B = '#8ECAE6', G = '#D9D4EA', W = '#FFFFFF', O = '#FFA94D', D = '#2B2350';
  function svg(body, label) {
    return '<svg viewBox="0 0 160 110" role="img" aria-label="' + label + '" xmlns="http://www.w3.org/2000/svg">' + body + '</svg>';
  }
  function sun(x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="10" fill="' + Y + '" ' + K + '/><path d="M' + (x - 17) + ' ' + y + 'h-5M' + (x + 17) + ' ' + y + 'h5M' + x + ' ' + (y - 17) + 'v-5M' + x + ' ' + (y + 17) + 'v5" ' + K + '/>'; }
  function waves(x, y) { return '<path d="M' + x + ' ' + (y - 10) + 'q8 10 0 20M' + (x + 8) + ' ' + (y - 16) + 'q12 16 0 32" fill="none" ' + K + '/>'; }
  function solar(x, y, w) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="12" fill="' + B + '" ' + K + ' transform="skewX(-20)"/>'; }

  window.INVENTION_ART = {
    _default: svg('<path d="M80 18a26 26 0 0 0-15 47v12h30v-12a26 26 0 0 0-15-47z" fill="' + Y + '" ' + K + '/><path d="M68 84h24M71 92h18" ' + K + '/><path d="M80 8v-4M48 20l-4-4M112 20l4-4M38 46h-6M122 46h6" ' + K + '/>', 'Light bulb idea'),

    'seed-pods': svg('<path d="M8 84h144" ' + K + '/><path d="M8 92h144" stroke="#2B2350" stroke-width="2" stroke-dasharray="6 6"/>' +
      '<rect x="18" y="52" width="46" height="24" rx="12" fill="' + M + '" ' + K + '/><rect x="80" y="52" width="46" height="24" rx="12" fill="' + P + '" ' + K + '/>' +
      '<path d="M22 80c4 4 34 4 38 0M84 80c4 4 34 4 38 0" fill="none" stroke="#8ECAE6" stroke-width="3"/>' +
      '<rect x="136" y="18" width="14" height="34" rx="5" fill="' + G + '" ' + K + '/><circle cx="143" cy="28" r="4" fill="#ddd"/><circle cx="143" cy="42" r="4" fill="#3BB273"/><path d="M143 52v32" ' + K + '/>', 'Floating pods on a track with a smart green light'),

    'seed-robotpet': svg('<rect x="40" y="40" width="60" height="34" rx="12" fill="' + G + '" ' + K + '/><rect x="88" y="22" width="34" height="30" rx="10" fill="' + G + '" ' + K + '/>' +
      '<circle cx="99" cy="36" r="4" fill="' + M + '"/><circle cx="112" cy="36" r="4" fill="' + M + '"/><path d="M96 18l-4-10M114 18l4-10" ' + K + '/>' +
      '<path d="M50 74v18M90 74v18M40 50l-14-8" ' + K + '/><rect x="10" y="64" width="34" height="24" fill="' + R + '" ' + K + '/><path d="M27 64v24" ' + K + '/>', 'Robot pet with a book'),

    'seed-doorbell': svg('<rect x="58" y="14" width="44" height="80" rx="12" fill="' + G + '" ' + K + '/><circle cx="80" cy="38" r="12" fill="' + D + '"/><circle cx="80" cy="38" r="5" fill="' + B + '"/>' +
      '<circle cx="80" cy="72" r="10" fill="' + Y + '" ' + K + '/><text x="120" y="40" font-size="14" font-weight="800" fill="#2B2350">zzz</text><path d="M36 40l-12-6M36 54h-14M36 68l-12 6" ' + K + '/>', 'Doorbell camera that sleeps until pressed'),

    'seed-printer': svg('<rect x="30" y="40" width="100" height="40" rx="8" fill="' + G + '" ' + K + '/><rect x="48" y="16" width="64" height="26" fill="' + W + '" ' + K + '/>' +
      '<rect x="48" y="76" width="64" height="24" fill="' + W + '" ' + K + '/><path d="M58 86h44M58 93h30" stroke="#A78BFA" stroke-width="3"/>' +
      '<circle cx="120" cy="56" r="4" fill="' + M + '"/><path d="M136 50q10 6 0 12M142 44q16 12 0 24" fill="none" ' + K + '/>', 'Printer pushing out stuck paper'),

    'seed-octopus': svg('<ellipse cx="80" cy="40" rx="26" ry="22" fill="' + P + '" ' + K + '/><circle cx="71" cy="38" r="4" fill="' + W + '"/><circle cx="89" cy="38" r="4" fill="' + W + '"/>' +
      '<path d="M58 54q-20 10-34 4M62 60q-14 18-28 22M74 62q-4 20-10 30M86 62q4 20 10 30M98 60q14 18 28 22M102 54q20 10 34 4" fill="none" ' + K + '/>' +
      '<ellipse cx="22" cy="58" rx="12" ry="4" fill="' + W + '" ' + K + '/><ellipse cx="138" cy="58" rx="12" ry="4" fill="' + W + '" ' + K + '/><circle cx="34" cy="86" r="6" fill="' + B + '" ' + K + '/>', 'Octopus robot washing plates'),

    'seed-brain': svg('<path d="M50 96v-20a30 30 0 1 1 52 0v20" fill="' + R + '" ' + K + '/><path d="M54 40c6-14 40-14 46 0" fill="none" stroke="#2B2350" stroke-width="8" stroke-linecap="round"/>' +
      '<circle cx="62" cy="34" r="4" fill="' + Y + '" ' + K + '/><circle cx="92" cy="34" r="4" fill="' + Y + '" ' + K + '/>' + waves(118, 40) + '<text x="16" y="44" font-size="22" font-weight="800" fill="#2B2350">?</text>', 'Brain sensor'),

    'seed-crank': svg('<path d="M20 96h120" ' + K + '/><path d="M60 96v-46M100 96v-46" ' + K + '/><circle cx="80" cy="48" r="24" fill="' + Y + '" ' + K + '/>' +
      '<path d="M80 48l18-14" ' + K + '/><circle cx="98" cy="34" r="5" fill="' + R + '" ' + K + '/><path d="M126 30l-8 14h8l-6 14" fill="none" stroke="#FFA94D" stroke-width="4" stroke-linejoin="round"/>' +
      '<path d="M126 58v38" stroke="#2B2350" stroke-width="2" stroke-dasharray="4 4"/>', 'Playground hand crank making electricity'),

    'seed-solarhdb': svg('<rect x="40" y="38" width="70" height="62" fill="' + G + '" ' + K + '/>' +
      '<path d="M52 52h10M72 52h10M92 52h8M52 68h10M72 68h10M92 68h8M52 84h10M72 84h10M92 84h8" stroke="#8ECAE6" stroke-width="6"/>' +
      solar(52, 24, 22) + solar(80, 24, 22) + sun(132, 24), 'HDB block with solar panels'),

    'seed-mining': svg('<path d="M6 96h148" ' + K + '/><rect x="30" y="56" width="70" height="28" rx="6" fill="' + O + '" ' + K + '/><rect x="76" y="40" width="24" height="18" fill="' + B + '" ' + K + '/>' +
      '<circle cx="46" cy="88" r="9" fill="' + D + '"/><circle cx="86" cy="88" r="9" fill="' + D + '"/><path d="M100 70h20l14 6-14 6h-20" fill="' + G + '" ' + K + '/>' + solar(40, 40, 28) + sun(136, 22), 'Solar-powered mining truck'),

    'seed-headphones': svg('<path d="M42 66a38 38 0 0 1 76 0" fill="none" stroke="#2B2350" stroke-width="7" stroke-linecap="round"/>' +
      '<rect x="30" y="58" width="24" height="36" rx="10" fill="' + P + '" ' + K + '/><rect x="106" y="58" width="24" height="36" rx="10" fill="' + P + '" ' + K + '/>' +
      '<rect x="36" y="64" width="8" height="24" rx="3" fill="' + G + '"/><rect x="116" y="64" width="8" height="24" rx="3" fill="' + G + '"/>' +
      '<path d="M8 42q8 8 0 16M150 42q-8 8 0 16" fill="none" ' + K + '/><path d="M4 36l14 28M156 36l-14 28" stroke="#FF8FA3" stroke-width="4"/>', 'Quiet headphones blocking noise'),

    'seed-desk': svg('<rect x="24" y="28" width="112" height="12" rx="4" fill="' + O + '" ' + K + '/><rect x="44" y="40" width="12" height="56" fill="' + G + '" ' + K + '/><rect x="104" y="40" width="12" height="56" fill="' + G + '" ' + K + '/>' +
      '<path d="M44 52h12M44 64h12M44 76h12M44 88h12" stroke="#A78BFA" stroke-width="3"/><path d="M30 96h40M90 96h40" ' + K + '/><circle cx="64" cy="64" r="4" fill="' + M + '" ' + K + '/><path d="M70 60q6 4 0 8" fill="none" ' + K + '/>', 'Desk with height markers'),

    'seed-grip': svg('<rect x="58" y="10" width="44" height="88" rx="10" fill="' + D + '"/><rect x="62" y="18" width="36" height="70" rx="4" fill="' + B + '"/>' +
      '<circle cx="70" cy="78" r="6" fill="' + R + '" ' + K + '/><path d="M102 40c12 0 22 6 22 18v20c0 10-8 16-22 16" fill="' + Y + '" ' + K + '/><path d="M92 54h-14l6-5M78 54l6 5" fill="none" ' + K + '/>', 'Phone moving a button away from your hand'),

    'seed-lamphand': svg('<path d="M10 10v90" ' + K + '/><rect x="10" y="40" width="14" height="24" fill="' + G + '" ' + K + '/>' +
      '<path d="M24 52h40" stroke="#2B2350" stroke-width="5" stroke-linecap="round"/><path d="M64 44v-6M70 44v-8M76 46v-6M64 60c6 6 14 6 16-4" fill="none" ' + K + '/>' +
      '<g transform="rotate(25 110 50)"><path d="M96 26h28l-6 22h-16z" fill="' + Y + '" ' + K + '/><path d="M110 48v34" ' + K + '/><path d="M98 84h24" ' + K + '/></g>', 'Robot hand catching a falling lamp'),

    'seed-curtain': svg('<path d="M10 20h140" stroke="#2B2350" stroke-width="5" stroke-linecap="round"/><path d="M70 14v12" ' + K + '/>' +
      '<path d="M18 20c0 24 6 50 0 80h40c-6-30 0-56 0-80z" fill="' + P + '" ' + K + '/><rect x="80" y="12" width="24" height="16" rx="4" fill="' + M + '" ' + K + '/>' +
      '<path d="M112 20h28l-6-5M140 20l-6 5" fill="none" ' + K + '/>', 'Curtain helper pushing a stuck curtain'),

    'seed-puddle': svg('<path d="M6 70h148" ' + K + '/><path d="M14 70v-10h24v10M44 70v-10h24v10M92 70v-10h24v10M122 70v-10h24v10" fill="' + G + '" ' + K + '/>' +
      '<ellipse cx="80" cy="66" rx="12" ry="4" fill="' + B + '"/><path d="M80 70v14h50v-8" fill="none" stroke="#8ECAE6" stroke-width="6" stroke-linecap="round"/>' +
      '<rect x="120" y="76" width="30" height="24" rx="4" fill="' + M + '" ' + K + '/><path d="M60 20l-4 10M80 14l-4 10M100 22l-4 10" ' + K + '/>', 'Street that sucks up puddles'),

    'seed-smartnail': svg('<rect x="34" y="34" width="92" height="64" fill="' + Y + '" ' + K + '/><rect x="44" y="44" width="72" height="44" fill="' + B + '"/><path d="M44 88l22-22 14 14 12-10 24 18" fill="' + M + '"/>' +
      '<path d="M34 34l46-22 46 22" fill="none" ' + K + '/><circle cx="80" cy="12" r="5" fill="' + R + '" ' + K + '/>' + waves(92, 14), 'Painting with a beeping smart nail'),

    'seed-smartlamp': svg('<path d="M20 98h120" ' + K + '/><path d="M40 98v-8h20v8M50 90l16-40 24 6" fill="none" ' + K + '/><path d="M86 44l26 4-8 18-24-6z" fill="' + Y + '" ' + K + '/>' +
      '<path d="M96 66l-18 32M106 68l20 30" stroke="#FFD166" stroke-width="3" stroke-dasharray="4 4"/><rect x="78" y="88" width="50" height="8" fill="' + W + '" ' + K + '/>', 'Study lamp that brightens on shadows'),

    'seed-glare': svg('<path d="M20 98h120" ' + K + '/><path d="M30 98v-8h20v8M40 90l14-40 22 6" fill="none" ' + K + '/><path d="M72 44l24 4-8 16-22-6z" fill="' + Y + '" ' + K + '/>' +
      '<path d="M104 60h26l-4 38h-18z" fill="' + B + '" ' + K + '/><path d="M112 66v20" stroke="#FFFFFF" stroke-width="4"/><path d="M134 50l6-6M138 62h8" ' + K + '/>', 'Lamp that dims when a shiny cup reflects light'),

    'seed-toothpaste': svg('<rect x="44" y="12" width="72" height="56" rx="10" fill="' + G + '" ' + K + '/><rect x="56" y="22" width="48" height="16" rx="6" fill="' + R + '" ' + K + '/>' +
      '<path d="M76 68v8" ' + K + '/><path d="M60 82c6-4 14 0 20-4" fill="none" stroke="#4ECDC4" stroke-width="6" stroke-linecap="round"/>' +
      '<rect x="20" y="86" width="96" height="8" rx="4" fill="' + P + '" ' + K + '/><path d="M58 82v4M66 82v4M74 82v4" ' + K + '/>', 'Automatic toothpaste machine'),

    'seed-treecam': svg('<path d="M80 100v-34" stroke="#2B2350" stroke-width="7" stroke-linecap="round"/><circle cx="80" cy="44" r="32" fill="#7BD389" ' + K + '/>' +
      '<rect x="90" y="40" width="22" height="14" rx="4" fill="' + D + '"/><circle cx="108" cy="47" r="4" fill="' + B + '"/>' + solar(86, 22, 20) + sun(30, 22), 'Solar camera in a tree'),

    'seed-grillmat': svg('<rect x="26" y="50" width="108" height="16" rx="4" fill="' + G + '" ' + K + '/><path d="M40 66l-8 30M120 66l8 30" ' + K + '/>' +
      '<rect x="34" y="42" width="92" height="8" rx="3" fill="' + M + '" ' + K + '/><path d="M60 34q-4-8 0-16M80 34q-4-8 0-16M100 34q-4-8 0-16" fill="none" stroke="#FFA94D" stroke-width="3"/>' +
      '<path d="M140 22a10 10 0 1 1-6-9" fill="none" stroke="#3BB273" stroke-width="4" stroke-linecap="round"/><path d="M134 8v6h6" fill="none" stroke="#3BB273" stroke-width="4" stroke-linecap="round"/>', 'Reusable barbecue grill mat'),

    'seed-sealcurtain': svg('<rect x="40" y="12" width="80" height="88" fill="' + P + '" ' + K + '/><path d="M40 12h80M40 100h80M40 12v88M120 12v88" stroke="#4ECDC4" stroke-width="6"/>' +
      '<path d="M60 12v88M80 12v88M100 12v88" stroke="#2B2350" stroke-width="2" opacity=".4"/><path d="M8 44q10 12 0 24M18 38q14 18 0 36" fill="none" ' + K + '/><path d="M136 46l14 14M150 46l-14 14" stroke="#FF8FA3" stroke-width="4" stroke-linecap="round"/>', 'Curtain sealed all round to block sound'),

    'seed-firedrones': svg('<rect x="0" y="0" width="160" height="110" rx="14" fill="#2B2350"/>' +
      '<text x="80" y="62" text-anchor="middle" font-size="34" font-weight="800" fill="#FFD166" letter-spacing="4">2027</text>' +
      '<path d="M20 20l4 4M24 20l-4 4M136 18l4 4M140 18l-4 4M30 88l4 4M34 88l-4 4M128 86l4 4M132 86l-4 4" stroke="#FF8FA3" stroke-width="3"/>' +
      '<circle cx="80" cy="14" r="3" fill="#4ECDC4"/><circle cx="52" cy="20" r="3" fill="#A78BFA"/><circle cx="108" cy="20" r="3" fill="#A78BFA"/>' +
      '<path d="M66 82h28" stroke="#8ECAE6" stroke-width="3"/><circle cx="66" cy="82" r="4" fill="#8ECAE6"/><circle cx="94" cy="82" r="4" fill="#8ECAE6"/>', 'Firework drones spelling 2027'),

    'seed-preheat': svg('<rect x="46" y="14" width="68" height="86" rx="10" fill="' + G + '" ' + K + '/><rect x="56" y="24" width="48" height="22" rx="6" fill="' + B + '" ' + K + '/>' +
      '<circle cx="66" cy="58" r="7" fill="' + B + '" ' + K + '/><circle cx="94" cy="58" r="7" fill="' + R + '" ' + K + '/><path d="M94 54q4 4 0 8q-4-4 0-8z" fill="' + Y + '"/>' +
      '<path d="M80 66v10" ' + K + '/><path d="M68 80h24l-3 16h-18z" fill="' + W + '" ' + K + '/><path d="M74 76q2-6 0-10M86 76q2-6 0-10" fill="none" stroke="#FFA94D" stroke-width="2"/>', 'Water dispenser with a pre-heat button'),

    'seed-grandmamode': svg('<rect x="38" y="12" width="84" height="90" rx="10" fill="' + G + '" ' + K + '/><path d="M38 30h84" ' + K + '/>' +
      '<circle cx="80" cy="66" r="26" fill="' + B + '" ' + K + '/><circle cx="80" cy="66" r="16" fill="' + W + '" opacity=".6"/>' +
      '<circle cx="104" cy="21" r="7" fill="' + M + '" ' + K + '/><text x="104" y="25" text-anchor="middle" font-size="9" font-weight="800" fill="#2B2350">GO</text>', 'Washing machine with one big button'),

    'seed-cranksharpener': svg('<rect x="40" y="40" width="70" height="52" rx="10" fill="' + M + '" ' + K + '/><circle cx="75" cy="62" r="8" fill="' + D + '"/>' +
      '<path d="M8 62h58" stroke="#FFD166" stroke-width="8" stroke-linecap="round"/><path d="M8 62l-6 0" stroke="#FF8FA3" stroke-width="8" stroke-linecap="round"/>' +
      '<path d="M110 60h16v-22" fill="none" ' + K + '/><circle cx="126" cy="34" r="6" fill="' + R + '" ' + K + '/><circle cx="92" cy="82" r="6" fill="' + Y + '" ' + K + '/>' +
      '<path d="M132 74l-6 10h6l-5 10" fill="none" stroke="#FFA94D" stroke-width="3" stroke-linejoin="round"/>', 'Pencil sharpener charged by a hand crank'),

    'seed-tinypc': svg('<rect x="30" y="30" width="100" height="56" rx="8" fill="' + D + '" ' + K + '/>' +
      '<rect x="40" y="40" width="80" height="30" rx="3" fill="' + G + '"/>' +
      '<path d="M45 44v22M51 44v22M57 44v22M63 44v22M69 44v22M75 44v22M81 44v22M87 44v22M93 44v22M99 44v22M105 44v22M111 44v22M117 44v22" stroke="' + M + '" stroke-width="3"/>' +
      '<circle cx="118" cy="78" r="4" fill="#4C8DFF"/><rect x="40" y="75" width="14" height="6" rx="2" fill="' + W + '"/>' +
      '<text x="80" y="22" text-anchor="middle" font-size="13" font-weight="800" fill="#2B2350">25 disks!</text>', 'Tiny desktop PC packed with 25 disks')
  };
})();
