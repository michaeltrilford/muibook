// Keep the illustrations in the story. Reveal accepts any slotted content.
const collections = {
  mui: ["arcade", "star", "tape", "camera", "sun", "pencil", "cloud", "cherry"],
  paperclip: ["notes", "pencil", "tape", "star", "camera", "arcade", "cherry", "sun"],
  sensei: ["tea", "rice", "cherry", "sun", "mountain", "notes", "pencil", "star"],
  jal: ["mountain", "cherry", "rice", "flight", "camera", "tea", "cloud", "sun"],
  ana: ["flight", "cloud", "sun", "camera", "mountain", "star", "tape", "rice"],
};

const ink = "var(--ink)";
const accent = "var(--accent)";
// Keep the foil's shadows distinct from white highlights even on a white primary theme.
const foilShadow = "color-mix(in srgb, var(--ink) 72%, var(--accent))";
const foilTint = "color-mix(in srgb, var(--feedback-info-seed, var(--accent)) 46%, white)";
const pop = "var(--pop)";
const paper = "var(--white)";

// Each drawing shares a die cut, foil edge and face. Coordinates use a 100-unit square.
const drawings = {
  arcade: ["Pocket Player", "M26 11H74Q82 11 82 20V70Q82 89 63 89H26Q18 89 18 81V19Q18 11 26 11Z", 50, 38,
    `<rect x="25" y="19" width="50" height="36" rx="5" fill="${ink}"/>
    <rect x="30" y="24" width="40" height="26" rx="2" fill="${paper}" stroke="none"/>
    <path d="M36 62v14m-7-7h14" stroke-width="6"/><circle cx="60" cy="71" r="4" fill="${pop}"/><circle cx="72" cy="65" r="4" fill="${paper}"/>
    <path d="M55 81l2 3m4-4 2 3m4-5 2 3" stroke-width="2"/>`],
  star: ["Lucky Star", "M45 13Q50 4 55 13L66 33L87 36Q97 38 89 46L74 61L78 82Q79 92 69 87L50 77L31 87Q21 92 22 82L26 61L11 46Q3 38 13 36L34 33Z", 50, 51,
    `<path d="M44 32l5-10M21 44l7-1" stroke="${paper}" stroke-width="4"/>`],
  tape: ["Side A", "M16 19H84Q92 19 92 28V72Q92 81 84 81H16Q8 81 8 72V28Q8 19 16 19Z", 50, 43,
    `<rect x="15" y="27" width="70" height="31" rx="7" fill="${paper}"/>
    <path d="M21 81l7-15h44l7 15Z" fill="${pop}"/><path d="M35 74h1m28 0h1" stroke-width="5"/>
    <circle cx="26" cy="42" r="6"/><circle cx="74" cy="42" r="6"/>`],
  camera: ["Snapshot", "M16 26H34L40 17H60L66 26H84Q92 26 92 34V75Q92 83 84 83H16Q8 83 8 75V34Q8 26 16 26Z", 50, 55,
    `<path d="M9 43h82v22H9Z" fill="${pop}"/><circle cx="50" cy="54" r="24" fill="${ink}"/>
    <circle cx="50" cy="54" r="19" fill="${paper}"/><rect x="72" y="31" width="12" height="6" rx="2" fill="${paper}"/>`],
  sun: ["Daybreak", "M50 7L61 20L78 17L79 34L94 43L84 57L89 73L71 76L63 91L50 82L36 91L28 76L11 73L16 57L6 43L21 34L22 17L39 20Z", 50, 51,
    `<circle cx="50" cy="50" r="27" fill="${pop}"/><path d="M31 42q3-7 11-10" fill="none" stroke="${paper}" stroke-width="4"/>`],
  pencil: ["Sharp Start", "M37 10H63Q69 10 69 17V68L50 93L31 68V17Q31 10 37 10Z", 50, 49,
    `<path d="M31 22h38v9H31Z" fill="${paper}"/><path d="M31 68l10-6 9 6 9-6 10 6-19 25Z" fill="${pop}"/><path d="M44 85h12l-6 8Z" fill="${ink}"/>`],
  notes: ["Field Notes", "M25 12H76Q84 12 84 20V80Q84 88 76 88H25Q17 88 17 80V20Q17 12 25 12Z", 55, 50,
    `<path d="M30 12v76M13 28h10m-10 15h10m-10 15h10m-10 15h10" stroke-width="4"/>
    <rect x="37" y="34" width="36" height="30" rx="4" fill="${paper}"/><path d="M59 12v14l6-4 6 4V12Z" fill="${pop}"/>`],
  tea: ["Matcha Break", "M12 32H88Q87 67 63 76V83H37V76Q13 67 12 32Z", 50, 55,
    `<ellipse cx="50" cy="32" rx="38" ry="10" fill="${paper}"/><ellipse cx="50" cy="33" rx="28" ry="5" fill="${accent}" stroke="none"/>
    <path d="M37 76h26M43 17q-5-5 1-10m12 10q-5-5 1-10" fill="none"/>`],
  rice: ["Onigiri", "M11 64L35 22Q50 0 65 22L89 64Q99 85 77 85H23Q1 85 11 64Z", 50, 47,
    `<path d="M37 85V62H63V85Z" fill="${ink}"/><path d="M44 67v10" stroke="${accent}"/>`, paper],
  cherry: ["Cherry Pop", "M50 8Q60 15 64 32Q82 22 91 36Q100 52 81 60Q92 79 74 87Q58 94 50 76Q42 94 26 87Q8 79 19 60Q0 52 9 36Q18 22 36 32Q40 15 50 8Z", 50, 53,
    `<path d="M50 22v9M19 44l9 3m53-3-9 3M32 74l5-6m31 6-5-6" stroke="${paper}" stroke-width="4"/>`],
  mountain: ["Fuji", "M10 76L37 24Q39 19 45 19H55Q61 19 63 24L90 76Q93 82 85 82H15Q7 82 10 76Z", 50, 62,
    `<path d="M26 45l11-21q2-5 8-5h10q6 0 8 5l11 21-13-6-11 9-11-9Z" fill="${paper}"/>`],
  flight: ["Takeoff", "M43 14Q50 3 57 14L61 39L91 54V64L60 58L57 75L69 83V90L50 86L31 90V83L43 75L40 58L9 64V54L39 39Z", 50, 50,
    `<path d="M44 30q6-5 12 0M17 55v6m66-6v6" stroke="${ink}" stroke-width="4" fill="none"/><path d="M49 66h2v11h-2Z" fill="${pop}"/>`],
  cloud: ["Cloud Nine", "M25 78C1 78 1 45 22 43C24 12 65 10 71 38C98 34 102 78 76 78Z", 50, 56,
    `<path d="M31 39q3-10 14-11" fill="none" stroke="${paper}" stroke-width="5"/>`],
};

export function stickerSet(brand) {
  return (collections[brand] ?? collections.mui).map(key => {
    const [name, cut, x, y, detail, fill = "var(--paint)"] = drawings[key];
    return {
      name,
      render: (id) => `<svg data-motif="${key}" viewBox="0 0 100 100" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round">
        <defs>
          <linearGradient id="${id}" x2="1" y2=".6">
            <stop stop-color="${foilTint}"/>
            <stop offset=".12" stop-color="white"/>
            <stop offset=".22" stop-color="${foilShadow}"/>
            <stop offset=".31" stop-color="${foilTint}"/>
            <stop offset=".38" stop-color="white"/>
            <stop offset=".52" stop-color="${pop}"/>
            <stop offset=".61" stop-color="white"/>
            <stop offset=".73" stop-color="${foilShadow}"/>
            <stop offset=".84" stop-color="${foilTint}"/>
            <stop offset=".92" stop-color="white"/>
            <stop offset="1" stop-color="${pop}"/>
          </linearGradient>
          ${id === "preview" ? '<radialGradient id="glint" r=".48"><stop stop-color="white" stop-opacity=".6"/><stop offset="1" stop-color="white" stop-opacity="0"/></radialGradient>' : ""}
        </defs>
        <path d="${cut}" stroke="white" stroke-width="10"/>
        <path d="${cut}" stroke="url(#${id})" stroke-width="8"/>
        <g stroke="${ink}" stroke-width="3" fill="${fill}">
          <path d="${cut}"/>${detail}
        </g>
        <g transform="translate(${x} ${y})" fill="${ink}">
          <ellipse cx="-9" cy="-2" rx="2.2" ry="3.2"/><ellipse cx="9" cy="-2" rx="2.2" ry="3.2"/>
          <path d="M-4 1q4 6 8 0" stroke="${ink}" stroke-width="2.5" fill="none"/>
          <path d="M-13 3h3m20 0h3" stroke="var(--blush)" stroke-width="3"/>
        </g>
        <path d="M80 9l2 6 6 2-6 2-2 6-2-6-6-2 6-2Z" fill="${pop}" stroke="${ink}" stroke-width="1.8"/>
        ${id === "preview" ? `<path class="shine" d="${cut}" fill="url(#glint)"/>` : ""}
      </svg>`,
    };
  });
}
