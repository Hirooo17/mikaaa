import { chapters } from '../content/months'
export interface Point {
  x: number
  y: number
}
export const clamp = (n: number, min: number, max: number) =>
  Math.max(min, Math.min(max, n))
export const CELL = 96,
  HEIGHT = CELL * 18
export const WIDTH = Math.ceil((chapters.length * 460 + 400) / CELL) * CELL
export const ports = chapters.map((chapter, i) => ({
  chapter,
  x: 360 + i * 460,
  y: HEIGHT * 0.5 + Math.sin(i * 1.6) * 430 - Math.cos(i * 0.8) * 150,
}))
export type Port = (typeof ports)[number]
export const berth = (p: Port): Point => ({ x: p.x, y: p.y + 85 })
export const distance = (a: Point, b: Point) => Math.hypot(a.x - b.x, a.y - b.y)
export function normalized(p: Point): Point {
  const length = Math.max(1, Math.hypot(p.x, p.y))
  return { x: p.x / length, y: p.y / length }
}
export function cameraAxis(center: number, view: number, limit: number) {
  return view >= limit
    ? (limit - view) / 2
    : clamp(center - view / 2, 0, limit - view)
}
export function nightAmount(seconds: number) {
  return (1 - Math.cos((seconds * Math.PI) / 240)) / 2
}
export function daysTogether(
  start: string | null,
  timezone: string,
  now = new Date(),
) {
  if (!start) return null
  const today = new Intl.DateTimeFormat('en-CA', {
    timeZone: timezone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(now)
  return Math.max(
    0,
    Math.round((Date.parse(today) - Date.parse(start)) / 86400000),
  )
}
export class Voyage {
  guideLight=false
  ship: Point = berth(ports[0]!)
  heading = 0
  speed = 0
  elapsed = 0
  zoom = 1.12
  stillPreference: boolean | null = null
  anchored = false
  paused = false
  target: Point | null = null
  stick: Point = { x: 0, y: 0 }
  keys = new Set<string>()
  seen = new Set<string>()
  fog = new Set<number>()
  constructor() {
    this.observe()
  }
  get nearest() {
    return ports.reduce((best, p) =>
      distance(this.ship, berth(p)) < distance(this.ship, berth(best))
        ? p
        : best,
    )
  }
  get near() {
    return distance(this.ship, berth(this.nearest)) <= 115
  }
  reveal() {
    const p = this.ship,
      cols = WIDTH / CELL
    for (
      let y = Math.max(0, Math.floor((p.y - 270) / CELL));
      y < Math.min(HEIGHT / CELL, (p.y + 270) / CELL);
      y++
    )
      for (
        let x = Math.max(0, Math.floor((p.x - 270) / CELL));
        x < Math.min(cols, (p.x + 270) / CELL);
        x++
      )
        if (Math.hypot((x + 0.5) * CELL - p.x, (y + 0.5) * CELL - p.y) < 270)
          this.fog.add(y * cols + x)
  }
  observe() {
    this.reveal()
    const p = this.nearest
    if (distance(this.ship, berth(p)) < 230) this.seen.add(p.chapter.id)
  }
  release() {
    this.keys.clear()
    this.stick = { x: 0, y: 0 }
  }
  stop() {
    this.release()
    this.target = null
    this.speed = 0
  }
  travel(p: Port) {
    this.stop()
    this.anchored = false
    this.ship = berth(p)
    this.observe()
  }
  anchor() {
    if (!this.anchored && !this.near) return
    this.stop()
    this.anchored = !this.anchored
  }
  aim(point: Point) {
    this.anchored = false
    const land = ports.find(
      (p) => Math.hypot((point.x - p.x) / 112, (point.y - p.y) / 65) < 1,
    )
    this.target = land
      ? berth(land)
      : {
          x: clamp(point.x, 12, WIDTH - 12),
          y: clamp(point.y, 12, HEIGHT - 12),
        }
  }
  tick(seconds: number) {
    if (this.paused) return
    const dt = clamp(seconds, 0, 0.05)
    this.elapsed += dt
    if (this.anchored) return
    const held = (...keys: string[]) =>
      Number(keys.some((k) => this.keys.has(k)))
    let direction = normalized({
      x: this.stick.x + held('d', 'arrowright') - held('a', 'arrowleft'),
      y: this.stick.y + held('s', 'arrowdown') - held('w', 'arrowup'),
    })
    let power = Math.hypot(direction.x, direction.y)
    if (power > 0.06) this.target = null
    else if (this.target) {
      const delta = {
        x: this.target.x - this.ship.x,
        y: this.target.y - this.ship.y,
      }
      const remaining = Math.hypot(delta.x, delta.y)
      if (remaining < 6) {
        this.stop()
        return
      }
      direction = normalized(delta)
      power = Math.min(1, remaining / 80)
    }
    let turn = 0
    if (power > 0.01) {
      const angle = Math.atan2(direction.y, direction.x) - this.heading
      turn = Math.atan2(Math.sin(angle), Math.cos(angle))
      this.heading += turn * (1 - Math.exp(-5 * dt))
    }
    const desired = 330 * power * Math.max(0.1, Math.cos(turn))
    this.speed += (desired - this.speed) * (1 - Math.exp(-3 * dt))
    const next = {
      x: clamp(
        this.ship.x + Math.cos(this.heading) * this.speed * dt,
        12,
        WIDTH - 12,
      ),
      y: clamp(
        this.ship.y + Math.sin(this.heading) * this.speed * dt,
        12,
        HEIGHT - 12,
      ),
    }
    // Slide along a shoal; keep automatic courses moving around the headland.
    const coast = ports.find(
      (p) => Math.hypot((next.x - p.x) / 101, (next.y - p.y) / 48) < 1,
    )
    if (coast) {
      const angle = Math.atan2(
        (next.y - coast.y) / 48,
        (next.x - coast.x) / 101,
      )
      next.x = coast.x + Math.cos(angle) * 102
      next.y = coast.y + Math.sin(angle) * 49
      if (this.target) next.y += this.target.y >= coast.y ? 2 : -2
    }
    this.ship = next
    this.observe()
  }
}
