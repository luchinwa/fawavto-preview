// Варианты логотипа ФавАвто: общие для сайта (index.html) и страницы logo.html
const Y = '#F2A900', K = '#161a1f';
// каждый вариант: знак (40×40) и слово; f — цвет текста, s — цвет подписи
// Кириллические буквы для широкого наклонного начертания
const glyphs = {
  Ф:'M9 0H15V2H20L24 6V14L20 18H15V20H9V18H4L0 14V6L4 2H9ZM6 7V13H9V7ZM15 7V13H18V7Z',
  А:'M0 20L6 0H15L21 20H14.5L13.6 16H7.4L6.5 20ZM8.5 11H12.5L10.5 4Z',
  В:'M0 0H16L19 3V8L17 10L20 12V17L17 20H0ZM6 4.5V8H13V4.5ZM6 12V15.5H14V12Z',
  Т:'M0 0H19V5.5H12.5V20H6.5V5.5H0Z',
  О:'M4 0H16L20 4V16L16 20H4L0 16V4ZM6 5V15H14V5Z'
};
// Индивидуальное начертание «Тяги». Внутренние срезы повторяют внешние.
const traction = {
  Ф:'M9.25 -1H14.75V1.5H20L24 5.5V14.5L20 18.5H14.75V21H9.25V18.5H4L0 14.5V5.5L4 1.5H9.25ZM9.25 6H6.75L5.5 7.25V12.75L6.75 14H9.25ZM14.75 6V14H17.25L18.5 12.75V7.25L17.25 6Z',
  А:'M0 20L6.4 0H14.6L21 20H14.8L13.7 16H7.3L6.2 20ZM8.4 11.6H12.6L10.5 4.4Z',
  В:'M0 0H16L19.25 3.25V7.6L17 9.85L20 12.5V16.5L16.5 20H0ZM5.8 4.4V8H12.7L13.5 7.2V5.2L12.7 4.4ZM5.8 12V15.6H13.3L14.1 14.8V12.8L13.3 12Z',
  Т:'M0 0H19L17.4 5.3H12.5V20H6.5V5.3H0Z',
  О:'M4 0H16L20 4V16L16 20H4L0 16V4ZM7.2 5L5.9 6.3V13.7L7.2 15H12.8L14.1 13.7V6.3L12.8 5Z'
};
const lettering = (word, offsets, color, face=glyphs) => [...word].map((c,i) =>
  `<path transform="translate(${offsets[i]} 0)" fill="${color}" fill-rule="evenodd" d="${face[c]}"/>`).join('');
const concepts = [
  {t:'Тяга', d:'Основной логотип ФавАвто. Для маленьких иконок и аватаров используется отдельная буква Ф.', w:171, noMark:true,
   mark:(bg,fg)=>`<path fill="${bg}" d="M6 2H40L34 38H0Z"/><path fill="${fg}" fill-rule="evenodd" transform="translate(7.7 8) skewX(-10) scale(1.2)" d="M9 0H15V2H20L24 6V14L20 18H15V20H9V18H4L0 14V6L4 2H9ZM5 6V14H9V6ZM15 6V14H19V6Z"/>`,
   word:(f,s,a=Y,ai=K)=>`<g transform="translate(6 10) skewX(-10)"><path fill="${a}" d="M-1 -7H76V27H-1Z"/>${lettering('ФАВ',[4.5,28.5,50.75],ai,traction)}${lettering('АВТО',[80,102.25,124,144],f,traction)}</g>`},
  {t:'ФА', d:'Буквы объединены общей перекладиной. Знак можно использовать отдельно на технике и в иконке сайта.', w:172,
   mark:(bg,fg)=>`<path fill="${bg}" d="M0 8L8 0H40V32L32 40H0Z"/><path fill="${fg}" fill-rule="evenodd" d="M11 7H16V10H19L23 14V22L19 26H16V32H11V26H8L4 22V14L8 10H11ZM9 15V21H11V15ZM16 15V21H18V15Z"/><path fill="${fg}" d="M18 32L26 8H31L38 32H32L28.5 16L24 32ZM23 23H33V27H23Z"/>`,
   word:f=>`<g transform="translate(47 12) scale(.785 .8)">${lettering('ФАВАВТО',[0,26,49,71,94,116,137],f)}</g>`},
  {t:'Ось', d:'Две дуги образуют букву Ф вокруг наклонной оси. Скругления повторяются в написании названия.', w:164,
   mark:(bg,fg)=>`<path fill="none" stroke="${fg}" stroke-width="6" d="M18 8H15A12 12 0 0 0 15 32M22 32H25A12 12 0 0 0 25 8"/><path fill="${bg}" d="M21 0H28L19 40H12Z"/>`,
   word:f=>`<text x="46" y="29" textLength="116" lengthAdjust="spacingAndGlyphs" font-family="Onest,Arial,sans-serif" font-weight="800" font-size="26" letter-spacing="-1" fill="${f}">ФавАвто</text>`}
];
const V = [
  {t: 'Стрела', d: 'Знак — стрела манипулятора или бетононасоса, поднятая вверх: техника и рост.',
   mark: (bg, fg) => `<rect width="40" height="40" rx="9" fill="${bg}"/><path d="M8 31 17 15l9 6 7-12" fill="none" stroke="${fg}" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/><rect x="6" y="29" width="15" height="5" rx="1.5" fill="${fg}"/>`,
   word: (f, s, a = Y, ai = K) => `<text x="52" y="22" font-family="Onest" font-weight="800" font-size="21" letter-spacing="1.3" fill="${f}">ФАВАВТО</text><text x="52" y="37" font-family="Onest" font-size="11" fill="${s}">спецтехника из Китая</text>`, w: 200},
  {t: 'Монограмма ФА', d: 'Буквы Ф и А в шестиграннике-гайке. Строгий «промышленный» знак, хорошо читается мелко — на технике, наклейках, в фавиконе.',
   mark: (bg, fg) => `<path d="M20 1.5 36.5 11v18L20 38.5 3.5 29V11z" fill="${bg}"/><text x="20" y="27" text-anchor="middle" font-family="Unbounded" font-weight="800" font-size="15" fill="${fg}" letter-spacing="-1">ФА</text>`,
   word: (f, s, a = Y, ai = K) => `<text x="52" y="22" font-family="Unbounded" font-weight="800" font-size="18" fill="${f}">ФавАвто</text><text x="52" y="37" font-family="Onest" font-size="11" letter-spacing="1.6" fill="${s}">СПЕЦТЕХНИКА</text>`, w: 200},
  {t: 'Сигнальная полоса', d: 'Знак из диагональных полос, как на ограждениях и бортах спецтехники. Курсивное слово — движение и поставка.',
   mark: (bg, fg) => `<path d="M10 4h28L30 36H2z" fill="${bg}"/><path d="M14 4h7L12 36H5zM27 4h7l-9 32h-7z" fill="${fg}"/>`,
   word: (f, s, a = Y, ai = K) => `<text x="50" y="25" font-family="Onest" font-weight="900" font-style="italic" font-size="24" fill="${f}" transform="skewX(-8)" transform-origin="50 25">ФАВАВТО</text><rect x="51" y="31" width="128" height="3" fill="${a}"/>`, w: 190},
  {t: 'Из Китая в Россию', d: 'Буква Ф в форме стрелки вправо: поставка напрямую с завода. Подходит, если делать акцент на «под заказ».',
   mark: (bg, fg) => `<rect width="40" height="40" rx="20" fill="${bg}"/><path d="M18 7h4v26h-4z" fill="${fg}"/><path d="M20 13h-5a7 7 0 0 0 0 14h5M20 13h5l6 7-6 7h-5" fill="none" stroke="${fg}" stroke-width="4" stroke-linejoin="round"/>`,
   word: (f, s, a = Y, ai = K) => `<text x="52" y="21" font-family="Onest" font-weight="800" font-size="20" fill="${f}">ФавАвто</text><text x="52" y="36" font-family="Onest" font-weight="500" font-size="11" fill="${s}">техника с заводов Китая</text>`, w: 200},
  {t: 'Шрифтовой', d: 'Без отдельного знака: широкий шрифт и жёлтая плашка на «АВТО». Самый простой вариант, хорошо смотрится на бортах и баннерах.',
   mark: (bg, fg) => `<rect width="40" height="40" rx="6" fill="${bg}"/><text x="20" y="28" text-anchor="middle" font-family="Unbounded" font-weight="800" font-size="20" fill="${fg}">Ф</text>`,
   word: (f, s, a = Y, ai = K) => `<text x="0" y="27" font-family="Unbounded" font-weight="800" font-size="22" fill="${f}">ФАВ</text><rect x="62" y="5" width="96" height="30" rx="4" fill="${a}"/><text x="68" y="27" font-family="Unbounded" font-weight="800" font-size="22" fill="${ai}">АВТО</text>`, w: 162, noMark: true},
  ...concepts
];
const logo = (v, f, s, bg, fg, a, ai) => `<svg viewBox="0 0 ${v.w} 40" width="${v.w * 1.2}" height="48">${v.noMark ? '' : v.mark(bg, v === concepts[2] ? (bg === Y ? f : '#fff') : fg)}${v.word(f, s, a, ai)}</svg>`;

// логотип в шапке/подвале сайта: dark — на тёмном фоне
const siteLogo = (v, dark) => logo(v, dark ? '#fff' : K, dark ? '#a9b1bb' : '#66707c', Y, K);
const favicon = v => 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40">${v.mark(Y, K)}</svg>`);
