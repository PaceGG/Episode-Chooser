export function Landscape() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 560 380"
      preserveAspectRatio="xMidYMid slice"
      width="100%"
      height="100%"
    >
      <defs>
        <linearGradient id="sky" x2="0" y2="1">
          <stop stopColor="#222448" />
          <stop offset=".48" stopColor="#926cc2" />
          <stop offset=".73" stopColor="#fdac86" />
          <stop offset="1" stopColor="#563b78" />
        </linearGradient>
        <linearGradient id="star" x2="0" y2="1">
          <stop stopColor="#fff7cf" />
          <stop offset="1" stopColor="#ffaf7a" />
        </linearGradient>
        <path id="pine" d="M0 0l-7 26 3-1-8 19 6-2-10 21 13-2v9h6v-9l13 2-10-21 6 2-8-19 3 1z" />
      </defs>
      <path fill="url(#sky)" d="M0 0h560v380H0z" />
      {Array.from({ length: 68 }, (_, i) => (
        <circle
          key={i}
          cx={(i * 211) % 557}
          cy={(i * i * 37) % 163}
          r={i % 5 === 1 ? 1.2 : 0.55}
          fill="#fff"
          opacity=".75"
        />
      ))}
      <circle cx="311" cy="179" r="101" fill="#ffdbac" opacity=".09" />
      <circle cx="311" cy="179" r="77" fill="url(#star)" />
      <path fill="#886592" d="M0 172l75-47 75 64 43-22 90 68 96-47 51-57 18 5 44-47 68 27v166H0" />
      <path fill="#584576" d="M0 150l78 36 44-10 43 33 52-6 104 62 98-64 34 3 107-72v154H0" />
      <path fill="#b187b7" d="M0 259h560v121H0z" />
      <path fill="#ffd5aa" d="M270 259h90l-57 6 30 3-31 5 45 3-66 4 44-7-42-4 23-5z" />
      {[0, 1].map((i) => (
        <g
          key={i}
          transform={i ? 'translate(560 21) scale(-1 1)' : ''}
          fill={i ? '#211f39' : '#302b51'}
        >
          <path d="M0 177l126 82 121 34H118l47 10 138 47v30H0Z" />
          {Array.from({ length: 24 }, (_, j) => (
            <use
              key={j}
              href="#pine"
              transform={
                'translate(' +
                j * 8 +
                ' ' +
                (110 + ((j * 23) % 37) + j * 6) +
                ') scale(' +
                (1.7 - j * 0.055) +
                ')'
              }
            />
          ))}
        </g>
      ))}
      <path fill="#121628" d="M0 346l127-43 43 2 34 22 78 7 39 21 239-57v82H0" />
      <g fill="#14152a">
        <path d="M142 310l5-95h7l6 95zm-12-83v-32h42v32zm-7-32 28-17 28 17z" />
        <path
          stroke="#14152a"
          strokeWidth="3"
          d="M150 192v-36m-12 70v84m27-84v84m-27-85 27 40-27 40m27-80-27 40 27 40"
        />
        <path fill="#ffd99a" d="M133 200h10v12h-10zm14 0h10v12h-10zm14 0h8v12h-8z" />
      </g>
    </svg>
  )
}
