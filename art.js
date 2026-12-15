// Original inline illustrations. Repeated marks share the same print grid.
const artwork = (() => {
  const ink = '#161711', paper = '#fffbeb';
  const series = (count, mark) => Array.from({ length: count }, (_, i) => mark(i)).join('');
  const star = (x,y,r) => `<path fill="${ink}" transform="translate(${x} ${y}) scale(${r/20})"
    d="M0-20C1.6-4 4-2 18 0 4 2 1.6 4 0 20-1.6 4-4 2-18 0-4-2-1.6-4 0-20Z"/>`;
  const cross = (x,y) => `<path d="M${x-6} ${y}h12m-6-6v12" stroke="${ink}" stroke-width="1.4"/>`;
  const frame = (id, body) => `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" fill="none" stroke-linejoin="round" stroke-linecap="round">
    <defs>
      <pattern id="dot-${id}" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(28)"><circle cx="2" cy="2" r="1.05" fill="${ink}"/></pattern>
      <pattern id="line-${id}" width="3" height="3" patternUnits="userSpaceOnUse" patternTransform="rotate(32)"><path d="M1 0v3" stroke="${ink}" stroke-width="1.1"/></pattern>
    </defs>${body}</svg>`;

  const flight = `<svg viewBox="0 0 500 220" xmlns="http://www.w3.org/2000/svg" fill="none">
    <defs>
      <pattern id="grain" width="3" height="3" patternUnits="userSpaceOnUse" patternTransform="rotate(22)"><circle cx="1" cy="1" r=".85" fill="#542408"/></pattern>
      <filter id="fiber" x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency=".65" numOctaves="3" stitchTiles="stitch"/>
        <feColorMatrix type="saturate" values="0"/>
        <feComposite in2="SourceGraphic" operator="in"/>
        <feBlend in2="SourceGraphic" mode="multiply"/>
      </filter>
    </defs>
    <path d="M4 154C67 211 220 167 190 109 163 57 73 153 182 168Q236 175 298 126" stroke="#22231f" stroke-width="1.85" stroke-dasharray="6.5 7" stroke-linecap="round"/>
    <g>
      <path fill="#ff622a" d="M235 78 464 23 313 108Z"/>
      <path fill="#c1370c" d="M313 108 464 23 323 155Z"/>
      <path fill="url(#grain)" d="M313 108 464 23 323 155Z"/>
      <path fill="#872607" d="m323 155 15-43 42-8Z"/>
      <path fill="#ff501a" d="M337 112 464 23 407 166Z"/>
      <path fill="#ffb182" d="M234 78 464 23 258 79Z"/>
      <path fill="#ff9261" d="M337 112 464 23 348 112Z"/>
      <path filter="url(#fiber)" fill="#ffb783" opacity=".55" style="mix-blend-mode:multiply" d="M235 78 464 23 407 166 355 126 323 155 313 108Z"/>
    </g>
  </svg>`;

  const dev = frame('dev', `
    <g stroke="#26559a" opacity=".75" stroke-width="1.1" stroke-dasharray="4 6">
      <path d="m0 89 480-65M0 244l480-65M135 260 102 0M343 260 310 0"/>
    </g>
    ${cross(109,74)}${cross(332,199)}${star(67,145,17)}${star(376,76,22)}${star(402,52,8)}
    <g transform="translate(112 62) rotate(-8)" stroke="${ink}" stroke-width="2.8">
      <rect x="8" y="11" width="220" height="149" rx="12" fill="${ink}"/>
      <rect x="5" y="7" width="220" height="149" rx="11" fill="#2058db"/>
      <rect width="220" height="149" rx="10" fill="${paper}"/>
      <path fill="#497fff" d="M0 31V10Q0 0 10 0H210Q220 0 220 10V31Z"/>
      <g fill="${paper}" stroke-width="2.1"><circle cx="17" cy="15.5" r="4.4"/><circle cx="33" cy="15.5" r="4.4"/><circle cx="49" cy="15.5" r="4.4"/></g>
      <path d="M188 15h18" stroke-width="2.2"/>
      <path fill="url(#dot-dev)" stroke="none" opacity=".52" d="M2 33h216v5H8v109H2Z"/>
      <path d="m79 72-24 18 24 18m56-36 24 18-24 18m-20-46-17 57" stroke-width="10" stroke-linejoin="miter" stroke-linecap="square"/>
      <path d="M162 83l58 35v22q0 9-10 9h-48Z" fill="url(#dot-dev)" stroke="none"/>
    </g>
    <g transform="translate(300 125) rotate(-12)" stroke="${ink}" stroke-width="3.2">
      <path fill="${ink}" d="M0 0 5 91 27 72 41 108 62 100 48 63 79 60Z"/>
      <path fill="#3265ff" d="m0 0 71 52 8 8-34 1 14 33 3 6-21 8-5-8-12-31L5 91 0 85Z"/>
      <path fill="${paper}" d="M0 0v85l23-22 14 37 20-8-15-37 30-2Z"/>
    </g>
    <path d="m299 110-5-15m20 18 8-13m-39 16-11-9" stroke="${ink}" stroke-width="3.5"/>
  `);

  const business = frame('business', `
    <g transform="translate(14 8) scale(.94)">
    ${star(80,127,18)}${star(98,102,8)}${star(377,65,16)}
    <g transform="rotate(-9 222 140)" stroke="${ink}" stroke-width="2.7">
      <path d="M119 213 101 64q-1-10 10-10h60l18 17h118q10 0 11 10l13 124Z" fill="#ff622c"/>
      <path d="m118 207-13-130 84 61Z" fill="url(#dot-business)" stroke="none"/>
      <g transform="rotate(15 229 121)">
        <rect x="139" y="39" width="166" height="159" rx="3" fill="#ffdeac"/>
        <rect x="149" y="27" width="163" height="163" rx="3" fill="${paper}"/>
        <path d="M164 45h48v10h-48Z" fill="${ink}" stroke="none"/>
        <path d="M165 69h119M165 79h104M165 89h113M165 99h74M165 109h116M165 119h120" stroke-width="2.3"/>
      </g>
      <path d="M112 214 129 107q2-10 13-10h188q10 0 8 12l-17 104q-2 11-13 11H123q-13 0-11-10Z" fill="${ink}"/>
      <path d="M112 208 127 104q2-10 13-10h188q10 0 8 12l-17 104q-2 10-13 10H123q-13 0-11-12Z" fill="#ff6e33"/>
      <path d="m123 201 14-94h103" stroke="#ffc483" stroke-width="3"/>
      <path d="M146 121h51l-3 16h-51Z" fill="${paper}" stroke-width="2"/>
      <path d="M323 187q-40 44-93 2-36-32-7-85l7-10h98q10 0 8 12Z" fill="url(#dot-business)" stroke="none"/>
    </g>
    <g transform="translate(278 115) rotate(-43)" stroke="${ink}" stroke-width="3">
      <path d="M-9 56H9v34H-9Z" fill="${paper}"/>
      <rect x="-14" y="77" width="28" height="80" rx="10" fill="${ink}"/>
      <rect x="-10" y="77" width="22" height="78" rx="9" fill="#ff5d21"/>
      <path d="M-12 90h25m-25 51h25"/>
      <path d="M6 96v39" stroke="#ffcc94" stroke-width="3.5"/>
      <circle cx="-5" cy="4" r="65" fill="${ink}"/>
      <circle r="65" fill="${paper}"/>
      <circle r="57" fill="${ink}"/>
      <circle r="51" fill="#fff4d7"/>
      <g transform="rotate(39)" stroke-width="4">
        <path d="M-31-23h49m-58 15h73m-69 15h70m-61 15h42"/>
        <path d="M-49 7A50 50 0 0 1 41-29Q0-59-49 7Z" fill="url(#line-business)" stroke="none"/>
        <path d="M-30 35 16-41m-33 81 39-64" stroke="white" stroke-width="7" opacity=".82"/>
      </g>
    </g>
    </g>
  `);

  const education = frame('education', `
    ${star(79,81,21)}${star(118,56,9)}${star(394,150,15)}
    <g transform="rotate(-7 228 152)" stroke="${ink}" stroke-width="2.6">
      <path d="M85 94q74-26 139 12 51-36 133-17l18 124q-89-17-139 16-67-39-144-17Z" fill="${ink}"/>
      <path d="M85 87q74-26 139 12 51-36 133-17l18 125q-87-17-138 16-68-39-145-17Z" fill="#398556"/>
      <path d="M98 84Q167 66 224 99q51-34 123-18l16 116q-67-14-127 19-63-36-133-19Z" fill="#fff4ca"/>
      ${series(3, i=>`<path d="M104 ${192-i*4}q69-16 132 19 56-32 125-19" stroke-width="1.25"/>`)}
      <path d="M108 69q67-17 116 30 54-46 112-37l20 121q-68-8-121 22-55-37-127-23Z" fill="${paper}"/>
      <path d="m224 99 11 106"/>
      <path d="M199 80q18 9 25 19l11 106q-5-3-22-11Zm25 19 17-12 13 108-19 10Z" fill="url(#dot-education)" stroke="none" opacity=".65"/>
      <g stroke-width="2.15">
        ${series(7,i=>`<path d="M129 ${92+i*11}q43-5 75 17m44 ${-2+i*.35}q36-21 72-18" transform="translate(${i*.45} 0)"/>`)}
      </g>
      <path d="M153 179q12 0 23 3l1 50-12-12-12 9Z" fill="#f35e2c" stroke-width="2.2"/>
    </g>
    <g stroke="${ink}" stroke-width="2.7" transform="translate(254 145) rotate(-45) scale(.88 1)">
      <path d="M0 0 38-14h139q9 0 9 9V5q0 9-9 9H38Z" fill="#ffbd28"/>
      <path d="M38 6h111v8H38Z" fill="#ef7f17" stroke="none"/>
      <path d="M38-5h110M38 6h110" stroke-width="2"/>
      <path d="M0 0 38-14q-6 6 0 9-6 6 0 11-6 4 0 8Z" fill="#ffefc1"/>
      <path d="M0 0 14-5v10Z" fill="${ink}"/>
      <path d="M147-14h18v28h-18Z" fill="${paper}"/>
      <path d="M153-13v26m6-26v26" stroke-width="1.5"/>
      <path d="M165-14h12q9 0 9 9V5q0 9-9 9h-12Z" fill="#ff7044"/>
    </g>
  `);

  // A small, deterministic ink texture shared by the covers.
  const tile = document.createElement('canvas');
  tile.width = tile.height = 180;
  const ctx = tile.getContext('2d');
  const pixels = ctx.createImageData(180, 180);
  let seed = 892;
  for (let i = 0; i < pixels.data.length; i += 4) {
    seed = (seed * 16807) % 2147483647;
    pixels.data[i + 3] = (seed % 256) ** 2 / 1350;
  }
  ctx.putImageData(pixels, 0, 0);
  document.documentElement.style.setProperty('--texture', `url(${tile.toDataURL()})`);
  document.querySelector('#flight').innerHTML = flight;
  return { dev, business, education };
})();
