import { describe, it, expect } from 'vitest'
import {
  Voyage,
  ports,
  berth,
  distance,
  normalized,
  WIDTH,
  HEIGHT,
  CELL,
  cameraAxis,
  nightAmount,
  daysTogether,
} from '../src/world/voyage'
describe('sailing navigation', () => {
  it('keeps diagonal input normalized and turns with inertia', () => {
    expect(
      Math.hypot(...Object.values(normalized({ x: 1, y: 1 }))),
    ).toBeCloseTo(1)
    const v = new Voyage(),
      initial = { ...v.ship }
    v.keys.add('arrowdown')
    v.tick(1 / 60)
    expect(v.heading).toBeGreaterThan(0)
    expect(v.heading).toBeLessThan(Math.PI / 2)
    expect(v.speed).toBeLessThan(100)
    for (let i = 0; i < 150; i++) v.tick(1 / 60)
    expect(v.ship.y - initial.y).toBeGreaterThan(400)
    expect(v.near).toBe(false)
    v.anchor()
    expect(v.anchored).toBe(false)
    v.release()
    const speed = v.speed
    v.tick(0.02)
    expect(v.speed).toBeLessThan(speed)
  })
  it('reaches every mooring and clears nearby fog without duplicating discoveries', () => {
    const v = new Voyage()
    for (const p of ports) {
      v.travel(p)
      expect(v.nearest).toBe(p)
      expect(v.near).toBe(true)
      expect(
        v.fog.has(
          (Math.floor(v.ship.y / CELL) * WIDTH) / CELL +
            Math.floor(v.ship.x / CELL),
        ),
      ).toBe(true)
      v.anchor()
      const before = { ...v.ship }
      v.keys.add('d')
      v.tick(0.05)
      expect(v.ship).toEqual(before)
      v.anchor()
    }
    v.travel(ports[0]!)
    expect(v.seen.size).toBe(ports.length)
  })
  it('follows an automatic course across the archipelago', () => {
    const v = new Voyage()
    for (const from of ports)
      for (const destination of ports) {
        v.travel(from)
        const to = berth(destination)
        v.aim(to)
        for (let i = 0; i < 2200 && v.target; i++) v.tick(0.04)
        expect(
          distance(v.ship, to),
          from.chapter.title + ' to ' + destination.chapter.title,
        ).toBeLessThan(8)
      }
  })
  it('clamps the camera, pauses simulation and bounds movement', () => {
    expect(cameraAxis(0, 300, WIDTH)).toBe(0)
    expect(cameraAxis(WIDTH, 300, WIDTH)).toBe(WIDTH - 300)
    const v = new Voyage()
    v.ship = { x: WIDTH - 12, y: HEIGHT - 12 }
    v.keys.add('d')
    v.paused = true
    v.tick(1)
    expect(v.elapsed).toBe(0)
    v.paused = false
    v.tick(1)
    expect(v.ship.x).toBe(WIDTH - 12)
  })
  it('separates an eight-minute sea clock from calendar days in Manila', () => {
    expect(nightAmount(240)).toBe(1)
    expect(nightAmount(480)).toBe(0)
    expect(daysTogether(null, 'Asia/Manila')).toBeNull()
    expect(
      daysTogether(
        '2026-01-31',
        'Asia/Manila',
        new Date('2026-02-01T16:01:00Z'),
      ),
    ).toBe(2)
  })
})
