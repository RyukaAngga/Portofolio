"use client"

import { useEffect, useId, useState } from "react"
import { motion } from "motion/react"
import { parse as parseFont } from "opentype.js"

type SignatureGlyph = {
  advanceWidth?: number
  getPath: (
    x: number,
    y: number,
    fontSize: number
  ) => {
    toPathData: (decimalPlaces?: number) => string
  }
}

type SignatureFont = {
  unitsPerEm: number
  charToGlyph: (char: string) => SignatureGlyph
}

const SVG_HEIGHT = 56
const PATH_DELAY_STEP = 0.08
const OPACITY_DELAY_OFFSET = 0.01
const fontCache = new Map<string, SignatureFont>()

function getFontCacheKey(path: string): string {
  try {
    return new URL(path, window.location.origin).href
  } catch {
    return path
  }
}

function getPathTransition(index: number, duration: number, delay: number) {
  const pathDelay = delay + index * PATH_DELAY_STEP
  return {
    pathLength: {
      delay: pathDelay,
      duration,
      ease: "easeInOut" as const,
    },
    opacity: {
      delay: pathDelay + OPACITY_DELAY_OFFSET,
      duration: 0.01,
    },
  }
}

async function loadFontFromPaths(fontPaths: string[]): Promise<SignatureFont> {
  for (const path of fontPaths) {
    try {
      const cacheKey = getFontCacheKey(path)
      const cachedFont = fontCache.get(cacheKey)
      if (cachedFont) return cachedFont

      const response = await fetch(path)
      if (!response.ok) continue

      const fontBuffer = await response.arrayBuffer()
      const font = parseFont(fontBuffer) as unknown as SignatureFont
      fontCache.set(cacheKey, font)
      return font
    } catch {
      // Try next path
    }
  }
  throw new Error("Font could not be loaded")
}

async function buildSignaturePaths({
  text,
  fontSize,
  baseline,
  horizontalPadding,
}: {
  text: string
  fontSize: number
  baseline: number
  horizontalPadding: number
}): Promise<{ paths: string[]; width: number }> {
  const font = await loadFontFromPaths([
    "https://cdn.21st.dev/assets/mirror/ea/ea10671acddc81fd2249abd93465cf056b157d688cfb1a860adb18e00a6162b4.ttf",
  ])

  let x = horizontalPadding
  const nextPaths: string[] = []

  for (const char of text) {
    const glyph = font.charToGlyph(char)
    const path = glyph.getPath(x, baseline, fontSize)
    nextPaths.push(path.toPathData(3))

    const advanceWidth = glyph.advanceWidth ?? font.unitsPerEm
    x += advanceWidth * (fontSize / font.unitsPerEm)
  }

  return {
    paths: nextPaths,
    width: x + horizontalPadding,
  }
}

const PATH_VARIANTS = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: { pathLength: 1, opacity: 1 },
}

function renderMotionPaths({
  paths,
  stroke,
  strokeWidth,
  strokeLinecap,
  strokeLinejoin,
  duration,
  delay,
}: {
  paths: string[]
  stroke: string
  strokeWidth: number
  strokeLinecap: "round" | "butt"
  strokeLinejoin: "round"
  duration: number
  delay: number
}) {
  return paths.map((d, index) => (
    <motion.path
      key={index}
      d={d}
      stroke={stroke}
      strokeWidth={strokeWidth}
      fill="none"
      variants={PATH_VARIANTS}
      transition={getPathTransition(index, duration, delay)}
      vectorEffect="non-scaling-stroke"
      strokeLinecap={strokeLinecap}
      strokeLinejoin={strokeLinejoin}
    />
  ))
}

export interface SignatureProps {
  text?: string
  color?: string
  fontSize?: number
  duration?: number
  delay?: number
  className?: string
  inView?: boolean
  once?: boolean
}

export function Signature({
  text = "Fachri Angga",
  color = "#075BE8",
  fontSize = 18,
  duration = 0.9,
  delay = 0,
  className,
  inView = true,
  once = true,
}: SignatureProps) {
  const [paths, setPaths] = useState<string[]>([])
  const [width, setWidth] = useState<number>(200)
  const horizontalPadding = fontSize * 0.55
  const topMargin = Math.max(4, (SVG_HEIGHT - fontSize) / 2)
  const baseline = Math.min(SVG_HEIGHT - 8, topMargin + fontSize * 0.9)
  const maskId = `signature-reveal-${useId().replace(/:/g, "")}`

  useEffect(() => {
    let isCancelled = false

    async function loadSignaturePaths() {
      try {
        const { paths: nextPaths, width: nextWidth } = await buildSignaturePaths({
          text,
          fontSize,
          baseline,
          horizontalPadding,
        })
        if (isCancelled) return
        setPaths(nextPaths)
        setWidth(nextWidth)
      } catch {
        if (isCancelled) return
        setPaths([])
        setWidth(text.length * fontSize * 0.6)
      }
    }

    void loadSignaturePaths()
    return () => {
      isCancelled = true
    }
  }, [text, fontSize, baseline, horizontalPadding])

  return (
    <motion.svg
      key={paths.length}
      width={width}
      height={SVG_HEIGHT}
      viewBox={`0 0 ${width} ${SVG_HEIGHT}`}
      fill="none"
      aria-label={text}
      className={className}
      initial="hidden"
      whileInView={inView ? "visible" : undefined}
      animate={inView ? undefined : "visible"}
      viewport={{ once }}
    >
      <defs>
        <mask id={maskId} maskUnits="userSpaceOnUse">
          {renderMotionPaths({
            paths,
            stroke: "white",
            strokeWidth: fontSize * 0.25,
            strokeLinecap: "round",
            strokeLinejoin: "round",
            duration,
            delay,
          })}
        </mask>
      </defs>

      {renderMotionPaths({
        paths,
        stroke: color,
        strokeWidth: 2,
        strokeLinecap: "butt",
        strokeLinejoin: "round",
        duration,
        delay,
      })}

      <g mask={`url(#${maskId})`}>
        {paths.map((d, index) => (
          <path key={index} d={d} fill={color} />
        ))}
      </g>
    </motion.svg>
  )
}

export default Signature
