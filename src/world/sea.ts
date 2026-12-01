import {
  Application,
  Container,
  Graphics,
  Sprite,
  Texture,
  TilingSprite,
} from 'pixi.js'
import { makeWater, makeIsland, makeShip } from './art'
import {
  WIDTH,
  HEIGHT,
  CELL,
  cameraAxis,
  clamp,
  berth,
  ports,
  nightAmount,
  type Point,
  type Voyage,
} from './voyage'

export async function mountSea(
  host: HTMLElement,
  v: Voyage,
  signal: AbortSignal,
  onLost: () => void,
  report: (ms: number) => void,
) {
  const app = new Application()
  const canvas = document.createElement('canvas')
  const resolution = Math.min(window.devicePixelRatio || 1, 1.6)
  await app.init({
    canvas,
    preference: ['webgl'],
    background: 0x3c8485,
    autoDensity: true,
    resolution,
    antialias: true,
    autoStart: false,
    width: host.clientWidth,
    height: host.clientHeight,
  })
  const dispose = () =>
    app.destroy(
      { removeView: true },
      { children: true, texture: true, textureSource: true },
    )
  if (signal.aborted) {
    dispose()
    return
  }
  signal.addEventListener('abort', dispose, { once: true })
  host.append(canvas)
  const world = new Container()
  app.stage.addChild(world)
  const sea = new TilingSprite({
    texture: makeWater(),
    width: WIDTH,
    height: HEIGHT,
  })
  world.addChild(sea)
  const current = new Graphics()
  world.addChild(current)
  for (let i = 1; i < ports.length; i++) {
    const a = berth(ports[i - 1]!),
      b = berth(ports[i]!)
    for (let t = 0; t < 1; t += 0.026) {
      current.circle(
        a.x + (b.x - a.x) * t,
        a.y + (b.y - a.y) * t + Math.sin(t * Math.PI * 2) * 35,
        2,
      )
    }
  }
  current.fill({ color: 0xf9d78c, alpha: 0.58 })
  const islands = ports.map((p, i) => {
    const island = makeIsland(i, p.chapter.theme.palette)
    island.position.set(p.x, p.y)
    world.addChild(island)
    return island
  })
  const wake = new Graphics(),
    course = new Graphics(),
    ship = makeShip()
  world.addChild(wake, course, ship.hull)
  const fogCanvas = document.createElement('canvas')
  fogCanvas.width = WIDTH / CELL
  fogCanvas.height = HEIGHT / CELL
  const brush = fogCanvas.getContext('2d')!
  brush.fillStyle = 'rgba(210,228,218,.42)'
  brush.fillRect(0, 0, fogCanvas.width, fogCanvas.height)
  const fog = new Sprite(Texture.from(fogCanvas))
  fog.width = WIDTH
  fog.height = HEIGHT
  world.addChild(fog)
  const sky = new Graphics(),
    weather = new Graphics()
  app.stage.addChild(sky, weather)
  let fogSize = -1,
    frameSum = 0,
    frames = 0,
    lastWake = -1,
    lastHud = -1
  let weatherMix = 0,
    oldWeather = '',
    localWeather = ''
  let camera = { x: 0, y: 0 },
    scale = 1
  const trail: Point[] = []
  const paint = () => {
    const w = app.screen.width,
      h = app.screen.height,
      t = v.elapsed
    scale = v.zoom * clamp(w / 850, 0.7, 1.4)
    camera = {
      x: cameraAxis(v.ship.x, w / scale, WIDTH),
      y: cameraAxis(v.ship.y, h / scale, HEIGHT),
    }
    world.scale.set(scale)
    world.position.set(-camera.x * scale, -camera.y * scale)
    if(host.parentElement?.closest('.guided')){
      const frame=host.parentElement
      for(const [key,point] of [['ship',v.ship],['harbor',ports[0]!]] as const){
        frame.style.setProperty('--'+key+'-x',clamp((point.x-camera.x)*scale,32,w-32)+'px')
        frame.style.setProperty('--'+key+'-y',clamp((point.y-camera.y)*scale,28,h-28)+'px')
      }
    }
    for (const [i, island] of islands.entries()) {
      const p = ports[i]!
      island.visible =
        p.x > camera.x - 170 &&
        p.x < camera.x + w / scale + 170 &&
        p.y > camera.y - 160 &&
        p.y < camera.y + h / scale + 160
    }
    sea.tilePosition.set(Math.sin(t * 0.16) * 4, (t * 0.8) % 512)
    ship.hull.position.set(v.ship.x, v.ship.y + Math.sin(t * 1.6) * 1.7)
    ship.hull.rotation = v.heading
    ship.sail.scale.y = 0.85 + (0.15 * v.speed) / 330 + 0.012 * Math.sin(t * 3)
    if (t - lastWake > 0.075) {
      if (
        trail.length &&
        Math.hypot(v.ship.x - trail[0]!.x, v.ship.y - trail[0]!.y) > 100
      )
        trail.length = 0
      trail.unshift({ ...v.ship })
      trail.length = Math.min(24, trail.length)
      lastWake = t
    }
    wake.clear()
    trail.forEach((p, i) =>
      wake
        .ellipse(p.x, p.y, 3 + i * 0.45, 2 + i * 0.25)
        .stroke({ color: 0xf7edc7, width: 1.5, alpha: 0.43 * (1 - i / 24) }),
    )
    course.clear()
    if(v.guideLight){
      const end=berth(ports[0]!)
      for(let i=1;i<=12;i++){const f=((i+t*.7)%12)/12
        course.circle(v.ship.x+(end.x-v.ship.x)*f,v.ship.y+(end.y-v.ship.y)*f+Math.sin(f*7+t)*5,3+Math.sin(f*9+t)).fill({color:0xffdc85,alpha:.85})
      }
    }
    if (v.target)
      course
        .circle(v.target.x, v.target.y, 12)
        .stroke({ color: 0xffdf97, width: 2 })
    if (fogSize !== v.fog.size) {
      for (const id of v.fog)
        brush.clearRect(
          id % fogCanvas.width,
          Math.floor(id / fogCanvas.width),
          1,
          1,
        )
      fog.texture.source.update()
      fogSize = v.fog.size
    }
    sky
      .clear()
      .rect(0, 0, w, h)
      .fill({ color: 0x142345, alpha: nightAmount(t) * 0.55 })
    const nearest = v.nearest
    const mood =
      nearest.chapter.theme.weather === 'drizzle' && Math.sin(t / 31) > 0.55
        ? 'gentle storm'
        : nearest.chapter.theme.weather
    if (mood !== localWeather) {
      oldWeather = localWeather
      localWeather = mood
      weatherMix = 0
    }
    weather.clear()
    function weatherLayer(kind: string, alpha: number) {
      if (kind === 'mist' || kind === 'gentle storm')
        weather
          .rect(0, 0, w, h)
          .fill({
            color: kind === 'mist' ? 0xc8d9cd : 0x304858,
            alpha: 0.22 * alpha,
          })
      for (let i = 0; i < 36; i++) {
        const x = (i * 139.7 + t * (kind === 'drizzle' ? 12 : 4)) % (w + 20),
          y = (i * 79 + t * (kind === 'fireflies' ? 4 : 115)) % (h + 20)
        if (kind === 'drizzle' || kind === 'gentle storm')
          weather
            .moveTo(x, y)
            .lineTo(x - 4, y + 9)
            .stroke({ width: 1, color: 0xe0eeec, alpha: 0.42 * alpha })
        if (kind === 'fireflies')
          weather
            .circle(x, y, 2)
            .fill({
              color: 0xffdc78,
              alpha: (0.5 + 0.35 * Math.sin(i + t)) * alpha,
            })
        if (kind === 'aurora' && i < 12)
          weather
            .moveTo(0, 30 + i * 4)
            .bezierCurveTo(
              w * 0.3,
              160 + i * 4,
              w * 0.7,
              -80 + i * 4,
              w,
              60 + i * 4,
            )
            .stroke({ width: 7, color: 0x9eefbf, alpha: 0.08 * alpha })
      }
    }
    weatherLayer(oldWeather, 1 - weatherMix)
    weatherLayer(localWeather, weatherMix)
  }
  canvas.tabIndex = 0
  canvas.setAttribute(
    'aria-label',
    'Sailing waters. Use arrow keys or WASD to steer, or use Destinations.',
  )
  canvas.addEventListener(
    'pointerdown',
    (e) => {
      if (v.paused || e.button !== 0) return
      canvas.focus({ preventScroll: true })
      const rect = canvas.getBoundingClientRect()
      v.aim({
        x: camera.x + (e.clientX - rect.left) / scale,
        y: camera.y + (e.clientY - rect.top) / scale,
      })
    },
    { signal },
  )
  canvas.addEventListener(
    'wheel',
    (e) => {
      if (e.ctrlKey || e.metaKey) return
      e.preventDefault()
      v.zoom = clamp(v.zoom * Math.exp(-e.deltaY * 0.001), 0.65, 2.2)
    },
    { passive: false, signal },
  )
  canvas.addEventListener(
    'webglcontextlost',
    (e) => {
      e.preventDefault()
      onLost()
    },
    { signal },
  )
  const resize = new ResizeObserver(() => {
    app.renderer.resize(host.clientWidth, host.clientHeight)
    paint()
  })
  resize.observe(host)
  signal.addEventListener('abort', () => resize.disconnect(), { once: true })
  app.ticker.add((ticker) => {
    if (v.paused) return
    v.tick(ticker.deltaMS / 1000)
    weatherMix = Math.min(1, weatherMix + ticker.deltaMS / 1800)
    paint()
    frames++
    frameSum += ticker.elapsedMS
    if (v.elapsed - lastHud > 0.2) {
      report(frameSum / frames)
      frames = 0
      frameSum = 0
      lastHud = v.elapsed
    }
  })
  const visibility = () => {
    v.release()
    if (document.hidden) app.stop()
    else app.start()
  }
  document.addEventListener('visibilitychange', visibility, { signal })
  paint()
  visibility()
}
