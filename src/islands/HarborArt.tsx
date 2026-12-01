import { useId } from 'react'

// Four engraved planes share a 1440 × 510 plate. Unique IDs allow an inset
// photographic study of the same plate to coexist with the panorama.
export function HarborArt({
  viewBox = '0 0 1440 510',
  parallax = false,
}: {
  viewBox?: string
  parallax?: boolean
}) {
  const id = useId().replace(/:/g, '')
  const name = (part: string) => id + '-' + part
  const paint = (part: string) => 'url(#' + name(part) + ')'
  function pines(x: number, y: number, n: number, spread: number) {
    return Array.from({ length: n }, (_, i) => {
      const scale = 0.39 + ((i * 19) % 41) / 45
      return (
        <use
          key={i}
          href={'#' + name('pine')}
          transform={`translate(${x + ((i * 37) % spread)},${y + Math.sin(i * 24) * 6}) scale(${scale})`}
        />
      )
    })
  }
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox={viewBox}
      preserveAspectRatio="xMidYMid slice"
      className={parallax ? 'harbor-art parallax' : 'harbor-art'}
    >
      <defs>
        <linearGradient
          id={name('sky')}
          x2="0"
          y2="1"
          gradientUnits="objectBoundingBox"
        >
          <stop stopColor="#97b9b0" />
          <stop offset=".55" stopColor="#f1d5a6" />
          <stop offset="1" stopColor="#f5ce94" />
        </linearGradient>
        <linearGradient id={name('water')} x2="0" y2="1">
          <stop stopColor="#a7bc9e" />
          <stop offset=".22" stopColor="#91aea0" />
          <stop offset=".64" stopColor="#5e9893" />
          <stop offset="1" stopColor="#326e72" />
        </linearGradient>
        <radialGradient id={name('sun')}>
          <stop stopColor="#fff7c8" />
          <stop offset=".27" stopColor="#ffdfaa" stopOpacity=".8" />
          <stop offset="1" stopColor="#ffdfaa" stopOpacity="0" />
        </radialGradient>
        <pattern
          id={name('paper')}
          width="19"
          height="13"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="m2 5 1-.4m8 1.4 3-.5m-9 5 1.2-.3"
            fill="none"
            stroke="#4b4937"
            strokeWidth=".8"
            opacity=".15"
          />
        </pattern>
        <pattern
          id={name('cliff')}
          width="30"
          height="29"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(8)"
        >
          <path
            d="M2 0v11m2-2v15m10-18v11m8 4v8"
            fill="none"
            stroke="#756f58"
            opacity=".5"
          />
        </pattern>
        <g id={name('pine')}>
          <path d="M0 1v-36" stroke="#615440" strokeWidth="2.5" />
          <path
            d="m-10-5 5-9-5 1 6-10-3 1 7-17 7 17-3-1 6 10-5-1 6 9Z"
            fill="#3e685a"
          />
          <path
            d="m-10-5 5-9-5 1 6-10-3 1 7-17-1 15-3 5 3-1-4 9 3-1-2 6Z"
            fill="#769079"
          />
        </g>
        <g id={name('house')}>
          <path d="m-22-22 31 1 7 22-37-1Z" fill="#ead6a6" stroke="#726d52" />
          <path d="m8-20 13-6 7 22-12 5Z" fill="#c7b990" />
          <path
            d="m-28-21 12-18 31 3 11 14-17-1Z"
            fill="#ad6d51"
            stroke="#80674f"
          />
          <path d="m-21-23 11-12m-4 13 10-11m-2 10 9-10" stroke="#e4a67b" />
          <path d="M-11-1v-13h7V0" fill="#646c57" />
          <path d="M1-14h6v6H1z" fill="#c99d5d" />
          <path d="M-26 1h45" stroke="#707961" strokeWidth="3" />
        </g>
        <g id={name('boat')}>
          <path d="m-33 0 72-2-17 10-42 1Z" fill="#705642" />
          <path d="m-27 2 58-2" stroke="#e6c890" strokeWidth="2" />
          <path d="M0 1v-54" stroke="#695f4c" strokeWidth="2" />
          <path d="m-2-51-24 44 24-2Z" fill="#ebd8ac" stroke="#aa9876" />
          <path d="m3-47 1 38 28 3Z" fill="#fff0c5" stroke="#af9e76" />
          <path d="m0-53-13 4 13 1Z" fill="#ac6550" />
        </g>
      </defs>
      <g className="harbor-sky">
        <rect x="-500" width="2500" height="315" fill={paint('sky')} />
        <circle cx="575" cy="139" r="130" fill={paint('sun')} />
        <circle cx="575" cy="139" r="35" fill="#fff0b7" />
        {Array.from({ length: 17 }, (_, i) => (
          <path
            key={i}
            d={`M${i * 97 - 45} ${50 + ((i * 37) % 80)}q18-7 34-3 14-10 34 0 25-2 36 4-52 3-104 0Z`}
            fill="#fff5dc"
            opacity={0.21 + (i % 4) * 0.06}
          />
        ))}
        <path
          d="m-400 232 350-70 150 9 74-28 99 42 136-48 71 36 114-17 122 39 137-67 155 40 85-30 156 27 118-55 183 48 174-32v145H-400Z"
          fill="#9aa99a"
        />
        <path
          d="M-450 251 45 201l135 2 122-32 145 40 140-21 121 18 87-33 96 11 170-32 143 23 134-18 198 20 140-53v155H-450Z"
          fill="#869d8c"
        />
        <path
          d="M-400 264q205-20 441-13t437-10 344-5 336 1 303-12 256-9v40H-400Z"
          fill="#d4cfaf"
        />
      </g>
      <g className="harbor-bay">
        <rect
          x="-500"
          y="251"
          width="2500"
          height="280"
          fill={paint('water')}
        />
        {Array.from({ length: 240 }, (_, i) => {
          const x = ((i * 151) % 1880) - 80,
            y = 254 + ((i * 73) % 265)
          const light = Math.abs(x - 575) < (y - 235) * 0.52
          return (
            <path
              key={i}
              d={`M${x} ${y}q8-2 15 0t${8 + ((i * 17) % 35)}-1`}
              stroke={light ? '#ffe4a5' : i % 3 ? '#d0dbbf' : '#386e71'}
              opacity={light ? 0.78 : 0.38}
              strokeWidth={light ? 2 : 1.3}
              fill="none"
            />
          )
        })}
        <use
          href={'#' + name('boat')}
          transform="translate(615 279) scale(.38)"
        />
        <use
          href={'#' + name('boat')}
          transform="translate(792 288) scale(.29)"
        />
        {Array.from({ length: 6 }, (_, i) => (
          <path
            key={i}
            d={`M${360 + i * 28} ${87 + Math.sin(i) * 13}q5-2 8 3 3-6 9-6`}
            stroke="#68796c"
            fill="none"
            strokeWidth="1.5"
          />
        ))}
      </g>
      <g>
        <path
          d="M-50 178q99-6 179 16t159 13l57 15 62 6 68 26 22 14-29 15-91 2-76 24-144-5-104 29-103-3Z"
          fill="#b4a98b"
        />
        <path
          d="m-15 222 138 2 93 20 100-15 103 19 62 21-98 12-72 24-139-5-122 29-69-3Z"
          fill={paint('cliff')}
        />
        <path
          d="M-50 173q110 0 177 16t184 14l52 14 69 18 50 23-45 9-74-14-66-13-95 11-96-20-74 8-82-4Z"
          fill="#a4a373"
        />
        <path
          d="M-45 317q98 8 174-13t147-6 102-19 105-11"
          fill="none"
          stroke="#eee2bb"
          strokeWidth="4"
        />
        {pines(0, 207, 35, 157)}
        {pines(270, 225, 14, 94)}
        <use
          href={'#' + name('house')}
          transform="translate(170 213) scale(.89)"
        />
        <g transform="translate(226 216)">
          <ellipse cx="2" cy="0" rx="28" ry="5" fill="#7f8968" />
          <path
            d="M-15 0-9-94H9L18 0Z"
            fill="#f4e6bb"
            stroke="#726f59"
            strokeWidth="2"
          />
          <path d="m-12-43 1-16h22l2 16Z" fill="#ab654e" />
          <path d="m3-94 6 0L18 0H9Z" fill="#82765b" opacity=".28" />
          <path
            d="M-12-94h24v-20h-24Z"
            fill="#e8bd73"
            stroke="#716b55"
            strokeWidth="2"
          />
          <path d="m-17-114 17-14 17 14Z" fill="#9f6049" stroke="#6a624f" />
          <circle cy="-103" r="5" fill="#fff0ae" />
          <path
            d="M-15-93h30m-27-8v13h23v-13m-17 0v11m11-11v11M-3-2v-12h6v12"
            stroke="#635c4b"
            fill="none"
            strokeWidth="2"
          />
          <path d="m3-105 156-26v41Z" fill="#fff1b6" opacity=".17" />
        </g>
        <path
          d="M512 334q62-4 117-17l53-6 73-20 58 2 58-14 127-58 71-16 82 14 88-13 62-37 139-31 107 27v285H493Z"
          fill="#9d9b74"
        />
        <path
          d="m501 342 154-25 96-23 95 5 171-65 66-10 96 19 64-19 108-45 144-22v185l-249-7-124 29-170-7-132 36-126 13-121-28-77-5Z"
          fill="#c2b594"
        />
        <path
          d="m506 342 149-25 96-23 95 5 170-65 66-10 97 19 64-19 107-45 145-22v185l-249-7-124 29-170-7-132 36-126 13-121-28-77-5Z"
          fill={paint('cliff')}
        />
        <path
          d="m506 342 84-19 80-19 76-21 72 4 79-24 107-50 69-16 100 17 65-16 97-49 163-25v32l-145 22-112 49-64 18-96-16-63 12-171 66-96-2-98 25-116 24Z"
          fill="#a6a779"
        />
        {pines(1015, 221, 31, 171)}
        {pines(1258, 190, 36, 191)}
        <g transform="translate(650 310) rotate(-5)">
          <path d="M-44 9v-44m89 34v-42" stroke="#715542" strokeWidth="5" />
          <path
            d="M-45-28q48 14 91-10"
            fill="none"
            stroke="#5e5a46"
            strokeWidth="2"
          />
          {[-31, -7, 18].map((x, i) => (
            <g
              key={x}
              transform={`translate(${x},${-28 + (i % 2) * 4}) rotate(${i * 4 - 5})`}
            >
              <path d="M0 0h18v22H0Z" fill="#f7eaca" stroke="#ae9677" />
              <path
                d="M2 3h14v14H2Z"
                fill={['#779b91', '#cba581', '#929a83'][i]}
              />
              <path d="M2 15l5-6 3 4 5-3v7H2Z" fill="#5e7970" />
            </g>
          ))}
        </g>
        <use
          href={'#' + name('house')}
          transform="translate(845 295) scale(1.55)"
        />
        <use
          href={'#' + name('house')}
          transform="translate(905 267) scale(.8)"
        />
        <path d="m765 306-40 17 40 5 40-16Z" fill="#a38661" stroke="#766a52" />
        <path
          d="m731 325 1 12m27-9 1 9m40-27 1 10"
          stroke="#726047"
          strokeWidth="3"
        />
        <path
          d="m1023 347 23-15 20 4 14-18 28-4 22 22 31-4 23 16-52 10-49-3Z"
          fill="#7a8b7a"
          stroke="#687c71"
        />
        <path d="m1066 336 14-18 28-4-20 16Z" fill="#a5ac92" />
        <path
          d="M1280 268v-20h5l1 21q10 13 5 20h-14q-5-6 3-21Z"
          fill="#86b5aa"
          stroke="#446e69"
          strokeWidth="2"
          transform="rotate(13 1284 274)"
        />
        <path d="M1280 248h6" stroke="#946f4e" strokeWidth="4" />
        <path
          d="M508 379q44 6 78 22t108 4 118-12 134-29 167-6 121-17 195-6"
          fill="none"
          stroke="#f1e4c0"
          strokeWidth="3"
        />
      </g>
      <g className="harbor-foreground">
        <path
          d="m-50 449 133-46 57 9 51-6 50 15-48 14-108 12-135 46Z"
          fill="#5c7569"
        />
        {pines(-40, 443, 20, 133)}
        <use
          href={'#' + name('boat')}
          transform="translate(345 395) scale(1.4)"
        />
        <path
          d="M287 413q32 3 60 1t42-4"
          stroke="#c5cfac"
          strokeWidth="2"
          fill="none"
        />
        <path
          d="m1136 510 59-32 63-18 44-5 58-19 94-11 70 6v84Z"
          fill="#566e5f"
        />
        {pines(1300, 474, 18, 128)}
      </g>
      <rect
        width="1440"
        height="510"
        fill={paint('paper')}
        pointerEvents="none"
      />
      {parallax && (
        <g className="harbor-motes" fill="#fff1bf">
          {Array.from({ length: 12 }, (_, i) => (
            <circle
              key={i}
              cx={120 + i * 103}
              cy={179 + ((i * 41) % 118)}
              r={i % 3 === 0 ? 2 : 1.4}
            />
          ))}
        </g>
      )}
    </svg>
  )
}
