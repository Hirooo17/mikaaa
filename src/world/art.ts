import { Container, Sprite, Texture } from 'pixi.js'

type Brush = CanvasRenderingContext2D
type Point = [number, number]
const tau = Math.PI * 2
const ink = '#324f49'
const chalk = '#f6e9bc'
const cedar = '#794c3b'

function randomFrom(seed: number) {
  let state = seed >>> 0
  return () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0
    return state / 4294967296
  }
}

function paper(width: number, height: number, scale = 1) {
  const canvas = document.createElement('canvas')
  canvas.width = width * scale
  canvas.height = height * scale
  const brush = canvas.getContext('2d')
  if (!brush) throw new Error('Illustration canvas unavailable')
  brush.scale(scale, scale)
  brush.lineJoin = 'round'
  brush.lineCap = 'round'
  return { canvas, brush }
}

function shape(b: Brush, points: Point[], fill: string, edge?: string) {
  b.beginPath()
  points.forEach(([x, y], i) => (i === 0 ? b.moveTo(x, y) : b.lineTo(x, y)))
  b.closePath()
  b.fillStyle = fill
  b.fill()
  if (edge) {
    b.strokeStyle = edge
    b.lineWidth = 0.8
    b.stroke()
  }
}

function line(b: Brush, points: Point[], color: string, width = 1) {
  b.beginPath()
  points.forEach(([x, y], i) => (i === 0 ? b.moveTo(x, y) : b.lineTo(x, y)))
  b.strokeStyle = color
  b.lineWidth = width
  b.stroke()
}

function oval(
  b: Brush,
  x: number,
  y: number,
  rx: number,
  ry: number,
  fill: string,
) {
  b.beginPath()
  b.ellipse(x, y, rx, ry, 0, 0, tau)
  b.fillStyle = fill
  b.fill()
}

function lamp(b: Brush, x: number, y: number, radius = 9) {
  const glow = b.createRadialGradient(x, y, 0, x, y, radius)
  glow.addColorStop(0, '#fff3aadd')
  glow.addColorStop(0.35, '#fed77f66')
  glow.addColorStop(1, '#fed77f00')
  b.fillStyle = glow
  b.fillRect(x - radius, y - radius, radius * 2, radius * 2)
  oval(b, x, y, 1.6, 2, '#fff1b7')
}

function tree(b: Brush, x: number, y: number, size: number, bloom = false) {
  line(
    b,
    [
      [x, y],
      [x + 0.2, y - size * 0.85],
    ],
    cedar,
    1.6,
  )
  if (bloom) {
    for (const [dx, dy, r] of [
      [-0.2, 0.65, 0.27],
      [0.18, 0.75, 0.3],
      [0, 1, 0.31],
    ] as const) {
      oval(
        b,
        x + dx * size,
        y - dy * size,
        size * r,
        size * r * 0.85,
        '#ab777a',
      )
      oval(
        b,
        x + dx * size - 1,
        y - dy * size - 1.5,
        size * r * 0.88,
        size * r * 0.67,
        '#e8b6a6',
      )
    }
  } else {
    for (let i = 0; i < 3; i++) {
      const base = y - size * (0.13 + i * 0.19)
      const w = size * (0.31 - i * 0.055)
      shape(
        b,
        [
          [x - w, base],
          [x + 1, base - size * 0.52],
          [x + w, base + 1],
        ],
        '#365e51',
      )
      shape(
        b,
        [
          [x - w, base],
          [x + 1, base - size * 0.52],
          [x - 1, base - 2],
        ],
        '#66846a',
      )
    }
  }
}

function beacon(b: Brush, x: number, y: number, s = 1) {
  b.save()
  b.translate(x, y)
  b.scale(s, s)
  shape(
    b,
    [
      [-7, 0],
      [-4, -35],
      [4, -35],
      [8, 0],
    ],
    chalk,
    ink,
  )
  shape(
    b,
    [
      [-5.5, -16],
      [-5, -22],
      [5, -22],
      [6, -16],
    ],
    '#a85c47',
  )
  shape(
    b,
    [
      [2, -35],
      [4, -35],
      [8, 0],
      [4, 0],
    ],
    '#5d625953',
  )
  shape(
    b,
    [
      [-5, -35],
      [-5, -42],
      [5, -42],
      [5, -35],
    ],
    '#e5bc6f',
    ink,
  )
  shape(
    b,
    [
      [-7, -42],
      [0, -49],
      [7, -42],
    ],
    cedar,
    ink,
  )
  line(
    b,
    [
      [-7, -34],
      [7, -34],
    ],
    ink,
    2,
  )
  line(
    b,
    [
      [-1, 0],
      [-1, -5],
    ],
    ink,
    2,
  )
  lamp(b, 0, -38, 17)
  b.restore()
}

function cabin(b: Brush, x: number, y: number, s: number) {
  b.save()
  b.translate(x, y)
  b.scale(s, s)
  shape(
    b,
    [
      [-11, -12],
      [7, -12],
      [7, 0],
      [-11, -2],
    ],
    '#d9bc89',
    ink,
  )
  shape(
    b,
    [
      [7, -12],
      [14, -15],
      [14, -3],
      [7, 0],
    ],
    '#a78b67',
    ink,
  )
  shape(
    b,
    [
      [-15, -12],
      [-6, -24],
      [13, -21],
      [5, -10],
    ],
    '#ac674c',
    ink,
  )
  shape(
    b,
    [
      [5, -10],
      [13, -21],
      [17, -14],
    ],
    '#dfc494',
    ink,
  )
  line(
    b,
    [
      [-4, -22],
      [10, -20],
    ],
    '#ebaf78',
  )
  b.fillStyle = ink
  b.fillRect(-5, -9, 4, 8)
  lamp(b, 3, -7, 6)
  b.restore()
}

function pier(b: Brush, lights: boolean) {
  for (let i = 0; i < 9; i++) {
    const x = 5 + i * 4,
      y = 7 + i * 2
    shape(
      b,
      [
        [x, y],
        [x + 4, y - 2],
        [x + 14, y + 3],
        [x + 10, y + 5],
      ],
      '#b09266',
      cedar,
    )
    if (i % 3 === 0) {
      line(
        b,
        [
          [x + 2, y + 2],
          [x + 2, y - 9],
        ],
        cedar,
        1.8,
      )
      if (lights) lamp(b, x + 2, y - 10, 6)
    }
  }
}

function landmark(b: Brush, index: number) {
  switch (index % 16) {
    case 0:
      cabin(b, -17, 6, 0.8)
      beacon(b, 13, 0, 1.05)
      break
    case 1:
      for (let x = -22; x <= 22; x += 4) {
        const y = 2 - Math.sin(((x + 22) / 44) * Math.PI) * 7
        line(
          b,
          [
            [x, y],
            [x + 4, y],
          ],
          cedar,
          4,
        )
        if ((x + 22) % 12 === 0) {
          line(
            b,
            [
              [x, y],
              [x, y - 10],
            ],
            cedar,
            2,
          )
          lamp(b, x, y - 11)
        }
      }
      break
    case 2:
      for (let i = 0; i < 4; i++) {
        const x = -22 + i * 15,
          h = [22, 41, 32, 16][i]!
        shape(
          b,
          [
            [x - 9, 4],
            [x - 3, -h],
            [x + 2, -h - 3],
            [x + 10, 2],
          ],
          '#889282',
          ink,
        )
        shape(
          b,
          [
            [x - 3, -h],
            [x + 2, -h - 3],
            [x + 10, 2],
            [x + 3, 3],
          ],
          '#626f68',
        )
      }
      break
    case 3:
      cabin(b, -3, -4, 0.85)
      pier(b, true)
      break
    case 4:
    case 5:
    case 6:
    case 10: {
      const colors =
        index === 5
          ? '#ca8879'
          : index === 6
            ? '#ae8586'
            : index === 10
              ? '#65795d'
              : '#8c8374'
      const arch: Point[] = [
        [-23, 5],
        [-19, -15],
        [-11, -25],
        [2, -28],
        [15, -20],
        [23, 3],
        [12, 4],
        [9, -13],
        [0, -18],
        [-9, -14],
        [-12, 4],
      ]
      shape(b, arch, colors, ink)
      if (index === 6 || index === 10) {
        tree(b, -15, -8, 19, index === 6)
        tree(b, 13, -9, 20, index === 6)
      }
      if (index === 5)
        for (let i = 0; i < 5; i++)
          line(
            b,
            [
              [i * 8 - 22, -8],
              [i * 8 - 25, -19],
              [i * 8 - 30, -24],
            ],
            colors,
            3,
          )
      break
    }
    case 7:
      for (const x of [-16, -4, 10, 17])
        line(
          b,
          [
            [x, 2],
            [x, -17],
          ],
          cedar,
          2,
        )
      shape(
        b,
        [
          [-25, -15],
          [-12, -20],
          [0, -30],
          [11, -21],
          [25, -15],
          [2, -12],
        ],
        '#688780',
        ink,
      )
      lamp(b, 0, -14, 8)
      break
    case 8:
      shape(
        b,
        [
          [-8, 3],
          [-4, -27],
          [6, -27],
          [10, 3],
        ],
        '#d6be92',
        ink,
      )
      shape(
        b,
        [
          [-8, -26],
          [1, -37],
          [10, -26],
        ],
        cedar,
        ink,
      )
      for (let i = 0; i < 4; i++) {
        b.save()
        b.translate(1, -24)
        b.rotate((i * Math.PI) / 2 + 0.4)
        shape(
          b,
          [
            [0, 0],
            [1, -21],
            [5, -20],
            [5, -7],
          ],
          chalk,
          cedar,
        )
        b.restore()
      }
      break
    case 9:
      line(
        b,
        [
          [-9, 2],
          [-9, -22],
          [11, -22],
          [11, 2],
        ],
        cedar,
        3,
      )
      shape(
        b,
        [
          [-5, -9],
          [-3, -17],
          [1, -19],
          [4, -17],
          [6, -9],
        ],
        '#b89246',
        ink,
      )
      oval(b, 1, -8, 2, 2, cedar)
      break
    case 11:
      shape(
        b,
        [
          [-16, 2],
          [-16, -15],
          [17, -15],
          [17, 2],
        ],
        '#b9b298',
        ink,
      )
      b.beginPath()
      b.arc(0, -15, 17, Math.PI, 2 * Math.PI)
      b.fillStyle = '#788d91'
      b.fill()
      b.strokeStyle = ink
      b.stroke()
      line(
        b,
        [
          [-7, -29],
          [10, -15],
        ],
        chalk,
        1.6,
      )
      line(
        b,
        [
          [3, -23],
          [19, -38],
        ],
        ink,
        4,
      )
      break
    case 12:
      beacon(b, -17, 1, 0.93)
      beacon(b, 17, -5, 0.76)
      break
    case 13:
      shape(
        b,
        [
          [-21, 2],
          [-15, -4],
          [13, -4],
          [20, 2],
        ],
        '#ba9a72',
        ink,
      )
      b.beginPath()
      b.arc(0, -17, 13, 0.7, 5.45)
      b.quadraticCurveTo(-4, -16, 10, -9)
      b.fillStyle = '#ead39b'
      b.fill()
      break
    case 14:
      cabin(b, -4, 3, 1.5)
      break
    case 15:
      cabin(b, -13, 2, 0.83)
      cabin(b, 5, -8, 0.73)
      pier(b, false)
      beacon(b, 31, 1, 0.5)
      break
  }
}

/** Local origin sits at the grassy crest. Navigation owns the mooring below it. */
export function makeIsland(index: number, palette: string): Container {
  const { canvas, brush: b } = paper(280, 190, 2)
  b.translate(140, 105)
  const random = randomFrom(index + 1536)
  const points: Point[] = []
  const size = index === 12 ? 1.18 : 1
  for (let i = 0; i < 48; i++) {
    const angle = (tau * i) / 48
    const radius = 0.91 + 0.08 * Math.sin(angle * 3 + index) + random() * 0.08
    points.push([
      Math.cos(angle) * 92 * radius * size,
      Math.sin(angle) * 33 * radius * size,
    ])
  }
  function layer(scale: number, dy: number, fill: string) {
    shape(
      b,
      points.map(([x, y]) => [x * scale, y * scale + dy]),
      fill,
    )
  }
  layer(1.25, 12, '#b1ddbc32')
  layer(1.14, 11, '#c5e5bb55')
  layer(1.09, 10, '#f9efc7ba')
  layer(1.06, 10, '#88b5a4')
  layer(1.02, 8, '#d9c699')
  layer(1, 7, '#948c70')
  for (let i = 0; i < 24; i++) {
    const [x, y] = points[i]!,
      [nx, ny] = points[i + 1]!
    shape(
      b,
      [
        [x, y],
        [nx, ny],
        [nx - 1, ny + 6],
        [x - 1, y + 7],
      ],
      i % 3 === 0 ? '#8c846a' : '#c6b489',
    )
  }
  layer(1, 0, '#ceb990')
  layer(0.93, -1, '#96a279')
  b.save()
  b.globalAlpha = 0.19
  layer(0.92, -1, palette)
  b.restore()
  for (let i = 0; i < 250; i++) {
    const a = random() * tau,
      r = Math.sqrt(random())
    const x = Math.cos(a) * r * 80,
      y = Math.sin(a) * r * 25
    line(
      b,
      [
        [x, y],
        [x + random() * 2 + 0.4, y - 0.3],
      ],
      i % 3 === 0 ? '#f1ddad88' : '#4a695739',
      0.7,
    )
  }
  for (let i = 0; i < 22; i++) {
    const x = (random() - 0.5) * 135,
      y = (random() - 0.5) * 23
    if (Math.abs(x) < 27) continue
    if (index === 2 || index === 9) oval(b, x, y, 3, 1.6, '#9d9a7a')
    else tree(b, x, y, 8 + random() * 15, index === 6)
  }
  landmark(b, index)
  const sprite = Sprite.from(canvas)
  sprite.anchor.set(0.5, 105 / 190)
  sprite.scale.set(0.5)
  const land = new Container()
  land.addChild(sprite)
  return land
}

function shipLayer(draw: (b: Brush) => void) {
  const { canvas, brush } = paper(88, 64, 3)
  brush.translate(44, 32)
  draw(brush)
  const sprite = Sprite.from(canvas)
  sprite.anchor.set(0.5)
  sprite.scale.set(1 / 3)
  const container = new Container()
  container.addChild(sprite)
  return container
}

export function makeShip(): { hull: Container; sail: Container } {
  const hull = shipLayer((b) => {
    oval(b, -2, 5, 31, 8, '#0a424c66')
    shape(
      b,
      [
        [-31, -7],
        [-15, -10],
        [9, -9],
        [33, -2],
        [24, 5],
        [8, 10],
        [-20, 9],
        [-31, 5],
      ],
      cedar,
      ink,
    )
    shape(
      b,
      [
        [-27, -5],
        [-12, -8],
        [10, -7],
        [29, -2],
        [7, 5],
        [-19, 6],
      ],
      '#c39867',
      ink,
    )
    for (let x = -21; x <= 13; x += 5)
      line(
        b,
        [
          [x, -6],
          [x + 2, 5],
        ],
        '#846a4e',
        0.8,
      )
    line(
      b,
      [
        [-28, 6],
        [-18, 8],
        [8, 8],
        [25, 3],
      ],
      '#e2bc7a',
      1.5,
    )
    line(
      b,
      [
        [19, 0],
        [40, -3],
      ],
      cedar,
      1.8,
    )
  })
  const sail = shipLayer((b) => {
    line(
      b,
      [
        [-25, 4],
        [-3, -27],
        [37, -3],
      ],
      '#605641',
      0.8,
    )
    line(
      b,
      [
        [-3, 4],
        [-3, -28],
      ],
      cedar,
      2,
    )
    shape(
      b,
      [
        [-3, -26],
        [-3, 1],
        [-24, 4],
        [-18, -4],
      ],
      '#ead9ae',
      ink,
    )
    shape(
      b,
      [
        [-1, -23],
        [0, 1],
        [22, -3],
        [12, -9],
      ],
      '#fff1ca',
      ink,
    )
    line(
      b,
      [
        [1, -15],
        [5, -7],
        [13, -2],
      ],
      '#cebb90',
      0.75,
    )
    line(
      b,
      [
        [-5, -19],
        [-10, -6],
        [-17, 1],
      ],
      '#c7b286',
      0.75,
    )
    shape(
      b,
      [
        [-3, -29],
        [-13, -30],
        [-17, -26],
        [-4, -27],
      ],
      '#bb674a',
    )
  })
  hull.addChild(sail)
  return { hull, sail }
}

/** Wrapped pigments and engraved wavelets avoid visible tile boundaries. */
export function makeWater(): Texture {
  const side = 512
  const { canvas, brush: b } = paper(side, side)
  const random = randomFrom(90625)
  b.fillStyle = '#377f83'
  b.fillRect(0, 0, side, side)
  for (let i = 0; i < 44; i++) {
    const x = random() * side,
      y = random() * side,
      r = 25 + random() * 94
    for (const dx of [-side, 0, side])
      for (const dy of [-side, 0, side]) {
        const cx = x + dx,
          cy = y + dy
        const wash = b.createRadialGradient(cx, cy, 0, cx, cy, r)
        wash.addColorStop(0, i % 2 === 0 ? '#9abeb52b' : '#164d661f')
        wash.addColorStop(1, '#80aaa000')
        b.fillStyle = wash
        b.fillRect(cx - r, cy - r, 2 * r, 2 * r)
      }
  }
  for (let i = 0; i < 560; i++) {
    const x = random() * side,
      y = random() * side,
      w = 2 + random() ** 3 * 24
    for (const dx of [0, -side]) {
      b.beginPath()
      b.moveTo(x + dx, y)
      b.bezierCurveTo(
        x + dx + w * 0.33,
        y - 1.7,
        x + dx + w * 0.68,
        y + 1.7,
        x + dx + w,
        y,
      )
      b.strokeStyle = i % 4 === 0 ? '#d7e8c844' : '#183f561f'
      b.lineWidth = 0.6 + random() * 0.45
      b.stroke()
    }
  }
  return Texture.from(canvas)
}
