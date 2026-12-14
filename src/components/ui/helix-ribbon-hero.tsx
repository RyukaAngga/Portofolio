"use client"

import * as React from "react"
import ReadingMorphCard from "@/components/ui/reading-morph-card"
import type { ReadingScene, ReadingStat } from "@/components/ui/reading-morph-card"

/**
 * HelixRibbonHero — 3D helix ribbon of project screenshots that spins past on
 * scroll and settles into a 6-card project grid. (Duplicate hero/navbar removed
 * so it pairs directly under the primary hero section.)
 */

export type HelixProject = {
  /** Screenshot or compressed GIF, about 3:2. */
  src: string
  /** Caption under the card in the closing grid. */
  title: string
  /** Short stack subtitle shown on the morph card. */
  stack?: string
  /** Project description shown when the morph card opens. */
  synopsis?: string
  /** Stats shown on the morph card. */
  stats?: ReadingStat[]
  /** Extra carousel scenes shown when the morph card opens. */
  scenes?: ReadingScene[]
  /** Optional Live Demo or GitHub link opened by the card button. */
  href?: string
}

export interface HelixRibbonHeroProps {
  /** Section id for anchor navigation. */
  id?: string
  /** Stage height. Must be a definite length. */
  height?: string
  /** Screen heights of scroll the story takes. */
  screens?: number
  /** Up to twelve ride the ribbon. */
  projects?: HelixProject[]
  /** Six featured builds that fill the closing card grid. */
  cards?: HelixProject[]
  /** Section eyebrow shown before the grid lands. */
  eyebrow?: string
  /** Field colour. */
  background?: string
  /** Type colour. */
  foreground?: string
  autoPlay?: boolean
  /** Google Fonts stylesheet, or null to bring your own Inter Tight. */
  fontHref?: string | null
  className?: string
}

const FONT_HREF = "https://fonts.googleapis.com/css2?family=Inter+Tight:wght@500;600;700&display=swap"

/** 12 items on the 3D helix ribbon ("buletan"): WhisperCart & KOMUNITAS AI swapped, Birthday Scrapbook & Hand Tracking swapped, plus real BUFLY & Avenoir images. */
const DEFAULT_PROJECTS: HelixProject[] = [
  { src: "/projects/gif/komunitasai.gif", title: "KOMUNITAS AI" },
  { src: "/projects/exp-handtracking.webp", title: "Hand Tracking Trend" },
  { src: "/projects/exp-quantforge.webp", title: "QuantForge" },
  { src: "/projects/gif/whispercart.gif", title: "WhisperCart" },
  { src: "/projects/gif/teralio.gif", title: "TERALIO" },
  { src: "/projects/exp-buatsisayang.webp", title: "Birthday Scrapbook" },
  { src: "/projects/exp-bufly.webp", title: "BUFLY Perpustakaan" },
  { src: "/projects/exp-avenoir.webp", title: "Avenoir Kitchen" },
  { src: "/projects/exp-ehs.webp", title: "Emergency Hotline" },
  { src: "/projects/exp-items-inventory.svg", title: "Inventory Management" },
  { src: "/projects/exp-sarpras-dea.svg", title: "Sarpras Purple Portal" },
  { src: "/projects/exp-perpus-siti.svg", title: "Perpus Purple Portal" },
]

/** 6 closing cards in Section 2: Birthday Scrapbook top-left, WhisperCart top-center, Avenoir Kitchen & BUFLY Perpustakaan included. */
const DEFAULT_CARDS: HelixProject[] = [
  {
    src: "/projects/exp-buatsisayang.webp",
    title: "Birthday Scrapbook",
    stack: "Khusus HP · HTML5 · CSS3 · JS",
    synopsis: "Website scrapbook ulang tahun khusus tampilan mobile (usahakan buka lewat HP) dengan tekstur kertas, stiker animasi, piringan vinyl interaktif, dan polaroid.",
    href: "https://hbdsayanggkuuu-arlo.vercel.app/",
    stats: [
      { value: "Khusus HP", label: "Buka di HP" },
      { value: "Vanilla", label: "No Build" },
      { value: "Audio", label: "Vinyl UI" },
      { value: "Live", label: "Vercel", restOnly: true },
    ],
    scenes: [
      { src: "/projects/exp-buatsisayang.webp", alt: "Birthday Scrapbook preview" },
    ],
  },
  {
    src: "/projects/gif/whispercart.gif",
    title: "WhisperCart",
    stack: "Intent AI · Express · Supabase",
    synopsis: "Platform e-commerce berbasis Intent-Based AI (Juara 1 Se-Jawa Barat di UNIKOM) yang menyusun keranjang belanja otomatis dari kebutuhan dan anggaran pengguna.",
    href: "https://whisper-cart.vercel.app/",
    stats: [
      { value: "Juara 1", label: "UNIKOM" },
      { value: "Intent AI", label: "Engine" },
      { value: "Supabase", label: "Database" },
      { value: "Live", label: "Vercel", restOnly: true },
    ],
    scenes: [
      { src: "/projects/gif/whispercart.gif", alt: "WhisperCart live preview" },
      { src: "/projects/exp-whispercart.svg", alt: "WhisperCart architecture" },
    ],
  },
  {
    src: "/projects/exp-quantforge.webp",
    title: "QuantForge",
    stack: "TypeScript 5.7 · SQLite · Local ML",
    synopsis: "Terminal trading multi-aset real-time & laboratorium riset kuantitatif 100% lokal dengan 482/482 automated tests dan mesin paper-trading deterministik.",
    href: "https://github.com/RyukaAngga/quantforge",
    stats: [
      { value: "482/482", label: "Tests" },
      { value: "Local ML", label: "Zero API" },
      { value: "1s-1d", label: "Candles" },
      { value: "Paper", label: "Engine", restOnly: true },
    ],
    scenes: [
      { src: "/projects/exp-quantforge.webp", alt: "QuantForge terminal preview" },
    ],
  },
  {
    src: "/projects/exp-avenoir.webp",
    title: "Avenoir Kitchen",
    stack: "Laravel 12 · MySQL · QR Order",
    synopsis: "Sistem pemesanan restoran mandiri via QR Code per meja dengan Kitchen Display System real-time, dual-payment (Tunai & QRIS), dan verifikasi kasir anti-fraud.",
    href: "https://web-production-f8d4b.up.railway.app/",
    stats: [
      { value: "Laravel", label: "12 MVC" },
      { value: "QR Code", label: "Self-Order" },
      { value: "KDS", label: "Realtime" },
      { value: "QRIS", label: "Payment", restOnly: true },
    ],
    scenes: [
      { src: "/projects/exp-avenoir.webp", alt: "Avenoir Kitchen hero" },
      { src: "/projects/exp-avenoir-mid.webp", alt: "Avenoir Kitchen menu & ordering flow" },
    ],
  },
  {
    src: "/projects/gif/teralio.gif",
    title: "TERALIO",
    stack: "React 19 · OpenAI Voice · PostGIS",
    synopsis: "Smart kos finder berbasis OpenAI Full-Duplex WebRTC Voice, Agentic MCP Tools, dan Google Maps interaktif (Juara 5 Hackathon di UTB).",
    href: "https://teralio-project.vercel.app/",
    stats: [
      { value: "Juara 5", label: "UTB" },
      { value: "WebRTC", label: "Voice AI" },
      { value: "104/104", label: "Tests" },
      { value: "PostGIS", label: "Maps", restOnly: true },
    ],
    scenes: [
      { src: "/projects/gif/teralio.gif", alt: "TERALIO live preview" },
      { src: "/projects/exp-teralio.webp", alt: "TERALIO dashboard showcase" },
    ],
  },
  {
    src: "/projects/exp-bufly.webp",
    title: "BUFLY Perpustakaan",
    stack: "Laravel 12 · PHP · MySQL",
    synopsis: "Website perpustakaan digital sekolah multi-role (Siswa & Admin) dengan katalog buku interaktif, filter kategori, peminjaman online, dan pengembalian mandiri.",
    href: "https://github.com/RyukaAngga/BUFLY_PerpustakaanDigitalSekolah",
    stats: [
      { value: "Laravel", label: "12 MVC" },
      { value: "2 Roles", label: "Siswa/Admin" },
      { value: "MySQL", label: "Realtime" },
      { value: "Library", label: "UJIKOM", restOnly: true },
    ],
    scenes: [
      { src: "/projects/exp-bufly.webp", alt: "BUFLY Perpustakaan hero" },
      { src: "/projects/exp-bufly-mid.webp", alt: "BUFLY Perpustakaan catalog & highlights" },
    ],
  },
]

// #region motion
export const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v)
/** 0 before a, 1 after b, linear between. */
export const seg = (p: number, a: number, b: number) => clamp01((p - a) / (b - a))
export const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
export const easeOut = (t: number) => 1 - Math.pow(1 - t, 3)
export const easeSine = (t: number) => 0.5 - 0.5 * Math.cos(Math.PI * t)

/** Scroll windows of the story, 0 to 1 over the pin. */
export const PHASE = {
  helix: [0.0, 0.58],
  grid: [0.5, 0.62],
  gridStagger: 0.026,
  gridScroll: [0.78, 1],
  calmIn: [0.35, 0.55],
}

/** Cards per helix turn, and the turn's rise in card heights. */
export const HELIX = { perTurn: 7, slices: 4, pitch: 1.34, tiltZ: -17, tiltX: -9 }

/** Where the ribbon is: rise 0 = hidden below, 1 = gone above; spin in radians. */
export function helix(p: number) {
  const t = seg(p, PHASE.helix[0], PHASE.helix[1])
  return { rise: easeSine(t) * 0.35 + t * 0.65, spin: -0.85 * Math.PI + t * 2.1 * Math.PI, t }
}

/** Landing progress of grid card i. */
export function gridCard(p: number, i: number) {
  const a = PHASE.grid[0] + i * PHASE.gridStagger
  return easeOut(seg(p, a, a + (PHASE.grid[1] - PHASE.grid[0])))
}

export function gridScroll(p: number) {
  return easeInOut(seg(p, PHASE.gridScroll[0], PHASE.gridScroll[1]))
}

/** Autoplay: play forward, hold on the grid, rewind, rest, repeat. */
export const AUTO = { play: 9000, hold: 2400, rewind: 3000, rest: 1200 }
export function autoProgress(ms: number) {
  const cycle = AUTO.play + AUTO.hold + AUTO.rewind + AUTO.rest
  const m = ((ms % cycle) + cycle) % cycle
  if (m < AUTO.play) return easeSine(m / AUTO.play)
  if (m < AUTO.play + AUTO.hold) return 1
  if (m < AUTO.play + AUTO.hold + AUTO.rewind) return 1 - easeSine((m - AUTO.play - AUTO.hold) / AUTO.rewind)
  return 0
}
// #endregion

const CSS = [
  ".hrh-root{position:relative;z-index:10;width:100%;isolation:isolate}",
  ".hrh-root img{max-width:none;display:block}",
  ".hrh-stage{position:sticky;top:0;overflow-x:clip;overflow-y:visible;color:var(--hrh-fg);background:transparent;--hrh-g:clamp(16px,2.2vw,32px);font-family:'Inter Tight','Figtree',ui-sans-serif,system-ui,sans-serif}",
  ".hrh-view{position:absolute;inset:0;z-index:20;pointer-events:none;perspective-origin:50% 50%}",
  ".hrh-scene{position:absolute;left:50%;top:50%;width:0;height:0;transform-style:preserve-3d}",
  ".hrh-screw,.hrh-group{position:absolute;left:0;top:0;width:0;height:0;transform-style:preserve-3d}",
  ".hrh-slice{position:absolute;left:0;top:0;transform-origin:0 0;background-repeat:no-repeat;backface-visibility:hidden}",
  ".hrh-eyebrow{position:absolute;left:var(--hrh-g);top:12px;z-index:24;font-size:12px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;line-height:1;opacity:.75}",
  ".hrh-grid{position:absolute;inset:0;z-index:5;pointer-events:none}",
  ".hrh-card{position:absolute;left:0;top:0;opacity:0}",
  ".hrh-card-img{position:relative;overflow:visible;border-radius:22px}",
  ".hrh-card-img img{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover}",
  ".hrh-cap{display:flex;justify-content:space-between;gap:8px;padding-top:10px;font-size:12px;font-weight:700;letter-spacing:.03em;text-transform:uppercase;line-height:1}",
  "@media (max-width:719px){.hrh-root{height:calc(var(--hrh-h, 100svh) * 3.4) !important}.hrh-cap{padding-top:7px;font-size:10px;gap:6px}.hrh-cap span:first-child{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}}",
].join("\n")

const px = (v: number) => v.toFixed(2) + "px"

function prefersReduced() {
  return typeof window !== "undefined" && !!window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches
}

export default function HelixRibbonHero({
  id = "projects",
  height = "100svh",
  screens = 4,
  projects = DEFAULT_PROJECTS,
  cards: cardProjects = DEFAULT_CARDS,
  eyebrow = "Selected Builds · Full Stack Projects",
  background = "#f6f4f0",
  foreground = "#171412",
  autoPlay = false,
  fontHref = FONT_HREF,
  className,
}: HelixRibbonHeroProps) {
  const rootRef = React.useRef<HTMLElement | null>(null)
  const stageRef = React.useRef<HTMLDivElement | null>(null)
  const viewRef = React.useRef<HTMLDivElement | null>(null)
  const groupRef = React.useRef<HTMLDivElement | null>(null)
  const screwRef = React.useRef<HTMLDivElement | null>(null)
  const gridRef = React.useRef<HTMLDivElement | null>(null)

  const ribbon = projects.slice(0, 12).reverse()
  const tiles = cardProjects.slice(0, 6)
  const [reduced, setReduced] = React.useState(false)

  React.useEffect(() => {
    setReduced(prefersReduced())
  }, [])

  React.useEffect(() => {
    const root = rootRef.current
    const stage = stageRef.current
    const view = viewRef.current
    const group = groupRef.current
    const screw = screwRef.current
    const grid = gridRef.current
    if (!root || !stage || !view || !group || !screw || !grid) return

    const slices = Array.from(screw.children) as HTMLDivElement[]
    const cards = Array.from(grid.children) as HTMLDivElement[]
    const n = ribbon.length
    const S = HELIX.slices

    const L = {
      W: 0,
      H: 0,
      R: 0,
      cw: 0,
      ch: 0,
      pitch: 0,
      dTheta: 0,
      persp: 0,
      cols: 3,
      slot: [] as { x: number; y: number }[],
      tw: 0,
      th: 0,
      gridH: 0,
      top: 0,
      g: 0,
    }

    const layout = () => {
      const W = stage.clientWidth
      const H = stage.clientHeight
      if (!W || !H) return
      L.W = W
      L.H = H
      const mobile = W < 720
      const g = Math.max(16, Math.min(32, W * 0.022))
      L.g = g

      // helix — keep desktop exact, scale up generously on mobile portrait so there is no tiny helix or empty gap
      const U = mobile ? Math.max(W * 1.58, H * 0.86) : Math.max(Math.min(W, H * 1.6), H * 0.62)
      L.cw = U * (mobile ? 0.44 : 0.4)
      L.ch = L.cw / 1.5
      L.dTheta = (Math.PI * 2) / HELIX.perTurn
      L.R = L.cw / L.dTheta
      L.pitch = L.ch * HELIX.pitch
      L.persp = U * 1.05
      view.style.perspective = px(L.persp)
      const sw = 2 * L.R * Math.sin(L.dTheta / S / 2)
      const dy = (L.pitch * (L.dTheta / S)) / (Math.PI * 2)
      const skew = (Math.atan2(dy, sw) * 180) / Math.PI

      for (let k = 0; k < slices.length; k++) {
        const back = k % 2
        const i = Math.floor(k / (2 * S))
        const j = Math.floor(k / 2) % S
        const a = i * L.dTheta + (j + 0.5) * (L.dTheta / S)
        const y = -(L.pitch * a) / (Math.PI * 2)
        const el = slices[k]
        el.style.width = px(sw + 2)
        el.style.height = px(L.ch)
        el.style.backgroundSize = px(sw * S) + " " + px(L.ch)
        el.style.backgroundPosition = px(1 - (back ? S - 1 - j : j) * sw) + " 0px"
        el.style.transform =
          "rotateY(" +
          ((a * 180) / Math.PI).toFixed(3) +
          "deg) translate3d(" +
          px(-sw / 2 - 1) +
          "," +
          px(y - L.ch / 2 + dy / 2) +
          "," +
          px(L.R) +
          ") skewY(" +
          (-skew).toFixed(3) +
          "deg)" +
          (back ? " translateX(" + px(sw + 2) + ") rotateY(180deg)" : "")
      }

      // grid — restore ReadingMorphCard's original 460:544 portrait proportion (2 columns on mobile, 3 on desktop)
      const cols = mobile ? 2 : 3
      const gx = mobile ? 12 : Math.round(g * 1.0)
      const gy = mobile ? 16 : Math.round(g * 1.2)
      L.cols = cols
      L.tw = Math.min((W - 2 * g - (cols - 1) * gx) / cols, 460)
      L.th = Math.round(L.tw * (544 / 460))
      const capRow = 24
      const rows = Math.ceil(tiles.length / cols)
      L.top = mobile ? 44 : g * 2.0
      L.gridH = rows * (L.th + capRow) + (rows - 1) * gy
      const gridTotalW = cols * L.tw + (cols - 1) * gx
      const startX = (W - gridTotalW) / 2
      L.slot = tiles.map((_, i) => ({
        x: startX + (i % cols) * (L.tw + gx),
        y: Math.floor(i / cols) * (L.th + capRow + gy),
      }))
      cards.forEach((c) => {
        const img = c.firstElementChild as HTMLElement
        img.style.width = px(L.tw)
        img.style.height = px(L.th)
        c.style.width = px(L.tw)
      })
      draw(true)
    }

    let cur = 0
    let goal = 0
    const shade = new Float32Array(slices.length).fill(-1)

    const draw = (force?: boolean) => {
      const p = cur
      const { W, H } = L
      if (!W) return
      const calm = reduced

      const mobile = W < 720

      // helix
      const hx = mobile
        ? (() => {
            const t = seg(p, 0.0, 0.5)
            return { rise: easeSine(t) * 0.35 + t * 0.65, spin: -0.85 * Math.PI + t * 2.1 * Math.PI, t }
          })()
        : helix(p)
      if (calm || hx.t >= 1) {
        group.style.visibility = "hidden"
      } else {
        group.style.visibility = "visible"
        const span = (L.pitch * ((n - 1) * L.dTheta)) / (Math.PI * 2)
        const reach = H / 2 + span / 2 + L.ch * (mobile ? 0.95 : 1.6)
        const startRise = Math.max(L.ch * 0.6, span / 2 - H / 2 + L.ch * (mobile ? 0.85 : 1.3))
        const rise = startRise + (-reach - startRise) * hx.rise
        const phi = hx.spin
        const screwY = -(L.pitch * phi) / (Math.PI * 2)
        const centre = -(span / 2) + screwY
        group.style.transform =
          "translate3d(" +
          px(mobile ? 0 : -W * 0.04) +
          "," +
          px(rise - centre) +
          "," +
          px(-L.R) +
          ") rotateZ(" +
          HELIX.tiltZ +
          "deg) rotateX(" +
          HELIX.tiltX +
          "deg)"
        screw.style.transform = "rotateY(" + ((phi * 180) / Math.PI).toFixed(3) + "deg) translateY(" + px(screwY) + ")"
        for (let k = 0; k < slices.length; k++) {
          const i = Math.floor(k / (2 * S))
          const j = Math.floor(k / 2) % S
          const a = i * L.dTheta + (j + 0.5) * (L.dTheta / S) + phi
          const c = k % 2 ? -Math.cos(a) : Math.cos(a)
          if (c < -0.05) continue
          const b = 0.66 + 0.34 * Math.max(0, c)
          if (force || Math.abs(b - shade[k]) > 0.015) {
            shade[k] = b
            slices[k].style.filter = "brightness(" + b.toFixed(3) + ")"
          }
        }
      }

      // grid
      const scrollY = mobile ? easeInOut(seg(p, 0.56, 0.94)) : gridScroll(p)
      const avail = H - L.top - L.g
      const landY = mobile ? L.top + 14 : H * 0.4
      const endY = L.gridH <= avail ? L.top + (avail - L.gridH) / 2 : H - L.g - L.gridH
      const baseY = landY + (endY - landY) * scrollY
      for (let i = 0; i < cards.length; i++) {
        const el = cards[i]
        const slot = L.slot[i]
        const t = calm
          ? seg(p, PHASE.calmIn[0], PHASE.calmIn[1])
          : mobile
            ? easeOut(seg(p, 0.34 + i * 0.024, 0.48 + i * 0.024))
            : gridCard(p, i)
        if (t <= 0) {
          el.style.opacity = "0"
          continue
        }
        const img = el.firstElementChild as HTMLElement
        const cap = el.lastElementChild as HTMLElement
        if (calm) {
          el.style.opacity = String(t)
          el.style.transform = "translate(" + px(slot.x) + "," + px(baseY + slot.y) + ")"
          img.style.width = px(L.tw)
          img.style.height = px(L.th)
          cap.style.opacity = "1"
          continue
        }
        const k = 1 - t
        const grow = 1 + 0.4 * k
        const row = Math.floor(i / L.cols)
        const col = i % L.cols
        const sx = slot.x
        const sy = baseY + slot.y
        let fromX = sx
        let fromY = sy
        if (row > 0) fromY = H + L.th * 0.1
        else if (col === 0) fromX = -L.tw * 1.05
        else if (col === L.cols - 1) fromX = W + L.tw * 0.05
        else fromY = -L.th * 1.05
        const x = sx + (fromX - sx) * k
        const y = sy + (fromY - sy) * k
        el.style.opacity = String(Math.min(1, t * 3))
        el.style.pointerEvents = t > 0.85 ? "auto" : "none"
        img.style.filter = k > 0.01 ? "blur(" + (k * 7).toFixed(2) + "px)" : ""
        el.style.transform =
          "translate(" + px(x) + "," + px(y) + ") perspective(" + px(L.persp) + ") rotateX(" + (k * 16).toFixed(2) + "deg) scale(" + grow.toFixed(4) + ")"
        cap.style.opacity = String(seg(t, 0.8, 1))
      }
    }

    const target = () => {
      const r = root.getBoundingClientRect()
      const H = stage.offsetHeight
      const run = r.height - H
      const enter = H * 0.85
      return run + enter > 0 ? clamp01((enter - r.top) / (run + enter)) : 0
    }

    let auto = autoPlay && !reduced && target() < 0.002
    let autoT0 = -1
    const INTRO = 1400
    const stop = () => {
      if (!auto) return
      auto = false
      goal = target()
    }
    let raf = 0
    let last = performance.now()
    const start = last
    const tick = (now: number) => {
      const dt = Math.min(64, now - last)
      last = now
      if (auto) {
        if (now - start > INTRO) {
          if (autoT0 < 0) autoT0 = now
          goal = autoProgress(now - autoT0)
        } else goal = 0
      } else goal = target()
      if (reduced) cur = goal
      else {
        const tau = auto ? 40 : L.W < 720 ? 50 : 110
        const k = 1 - Math.exp(-dt / tau)
        cur += (goal - cur) * k
        if (Math.abs(goal - cur) < 0.00005) cur = goal
      }
      draw()
      raf = visible ? requestAnimationFrame(tick) : 0
    }

    let visible = true
    const io = new IntersectionObserver((es) => {
      visible = es[es.length - 1].isIntersecting
      if (visible && !raf) {
        last = performance.now()
        raf = requestAnimationFrame(tick)
      }
    })
    io.observe(root)
    const onUser = () => stop()
    const onScroll = () => {
      if (auto && Math.abs(target() - 0) > 0.002) stop()
    }
    window.addEventListener("wheel", onUser, { passive: true })
    window.addEventListener("touchstart", onUser, { passive: true })
    window.addEventListener("keydown", onUser)
    window.addEventListener("scroll", onScroll, { passive: true })
    const ro = new ResizeObserver(() => layout())
    ro.observe(stage)
    layout()
    cur = auto ? 0 : target()
    draw(true)
    raf = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      window.removeEventListener("wheel", onUser)
      window.removeEventListener("touchstart", onUser)
      window.removeEventListener("keydown", onUser)
      window.removeEventListener("scroll", onScroll)
    }
  }, [reduced, autoPlay, ribbon.length, tiles.length])

  return (
    <section
      id={id}
      ref={rootRef}
      className={"hrh-root" + (className ? " " + className : "")}
      style={{
        height: "calc(" + height + " * " + (screens + 1) + ")",
        ["--hrh-h" as string]: height,
        ["--hrh-bg" as string]: background,
        ["--hrh-fg" as string]: foreground,
      }}
      aria-label={eyebrow}
    >
      {fontHref && <link rel="stylesheet" href={fontHref} />}
      <style>{CSS}</style>
      <div ref={stageRef} className="hrh-stage" style={{ height, width: "100%" }}>
        <div className="hrh-eyebrow">{eyebrow}</div>
        <div ref={viewRef} className="hrh-view">
          <div className="hrh-scene">
            <div ref={groupRef} className="hrh-group" aria-hidden="true" style={{ visibility: "hidden" }}>
              <div ref={screwRef} className="hrh-screw">
                {ribbon.flatMap((pr, i) =>
                  Array.from({ length: HELIX.slices * 2 }, (_, j) => (
                    <div key={i + "-" + j} className="hrh-slice" style={{ backgroundImage: "url(" + JSON.stringify(pr.src) + ")" }} />
                  )),
                )}
              </div>
            </div>
          </div>
        </div>

        <div ref={gridRef} className="hrh-grid">
          {tiles.map((pr, i) => (
            <div key={i} className="hrh-card">
              <div className="hrh-card-img">
                <ReadingMorphCard
                  title={pr.title}
                  author={pr.stack ?? "Full Stack Build"}
                  synopsis={pr.synopsis}
                  stats={pr.stats}
                  scenes={pr.scenes ?? [{ src: pr.src, alt: pr.title }]}
                  resumeLabel="Open"
                  onResume={pr.href ? () => window.open(pr.href, "_blank", "noopener,noreferrer") : undefined}
                  width="100%"
                  height="100%"
                  fontHref={null}
                />
              </div>
              <div className="hrh-cap" style={{ opacity: 0 }}>
                <span>{pr.title}</span>
                <span>
                  {i + 1}/{tiles.length}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
