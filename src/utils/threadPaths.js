const IDEA_PATH =
  'M0.99881 0.0487061C0.99881 23.24 19.76 42.0487 42.9988 42.0487L839.499 42.0487' +
  'C862.69 42.0487 881.499 60.86 881.499 84.0487' +
  'C882.9 152.5 887.399 302.249 888.999 337.049C890.999 380.549 891.999 467.049 895.999 474.549C899.999 482.049 909.499 490.549 920.999 482.549C932.499 474.549 924.499 449.049 931.499 439.049C938.499 429.049 959.999 409.049 966.499 403.549C972.999 398.049 1005 372.549 1015.5 360.049C1026 347.549 1046 313.549 1036.5 279.049C1027 244.549 1007 209.549 972.499 193.549C937.999 177.549 886.999 161.549 838.999 177.549C790.999 193.549 760.999 208.049 742.999 239.049C724.999 270.049 721.999 307.049 726.499 320.549C730.999 334.049 744.999 362.049 762.499 374.549C779.999 387.049 796.999 403.549 804.499 410.549C811.999 417.549 833.499 433.049 832.999 447.549L832.999 534.549' +
  'C832.999 552.222 847.326 566.549 864.999 566.549L963.999 566.549' +
  'C977.53 566.549 988.499 577.518 988.499 591.049C988.499 604.58 977.53 615.549 963.999 615.549L828.999 615.549' +
  'C815.468 615.549 804.499 626.518 804.499 640.049C804.499 653.58 815.468 664.549 828.999 664.549L960.249 664.549' +
  'C975.851 664.549 988.499 677.197 988.499 692.799C988.499 708.401 975.851 721.049 960.249 721.049L914.999 721.049' +
  'C895.669 721.049 879.999 736.719 879.999 756.049V1008.05'

const IDEA_TAIL_PATH = IDEA_PATH.slice(IDEA_PATH.indexOf('C862.69'))

const PROJECTS_RED_PATH =
  'M999.49 0C999.31 18.48 1007.61 54.29 1042.5 53.5' +
  'C1086.5 52.5 1238 86.5 1192 178.5' +
  'C1146 270.5 799.5 364 723 354' +
  'C646.5 344 267 167.5 165.5 274.5' +
  'C64 381.5 159 655 290 724.5' +
  'C421 794 628.5 657 741.5 696' +
  'C854.5 735 1054.5 723.5 1083 748' +
  'C1111.5 772.5 1112.5 875 996 974' +
  'C980.67 987.03 967.42 998.29 955.99 1008'

const PROJECTS_TAIL_PATH = PROJECTS_RED_PATH.slice(PROJECTS_RED_PATH.indexOf('C1086.5'))

const AQUA_RED_PATH =
  'M956.5 0.5C935.667 33.5 864.4 109.3 746 148.5' +
  'C598 197.5 246 359 268 448.5' +
  'C290 538 749 416.5 799 408' +
  'C849 399.5 1068 299 1101 366' +
  'C1134 433 1284.5 970.5 1024 826.5' +
  'C763.5 682.5 715 530 653.5 633.5' +
  'C592 737 575 987 549 1035' +
  'C528.2 1073.4 376.333 1127.67 303 1150'

const AQUA_TAIL_PATH = AQUA_RED_PATH.slice(AQUA_RED_PATH.indexOf('C598'))

const ZIVAN_RED_PATH =
  'M302.5 0.5C210 58 46 142 63 195' +
  'C76 235.5 236 328 418 292.5' +
  'C582 260.5 745 230 855 244' +
  'C965 258 1152 292 1262 290' +
  'C1366 288 1402 566 1290.5 617' +
  'C1179 662.5 755 509 686 553' +
  'C617 597 236 634 302.5 745' +
  'C375 866 915 876 1025 936' +
  'C1069 960 1079 998 1078.5 1026.5'

const ZIVAN_TAIL_PATH = ZIVAN_RED_PATH.slice(ZIVAN_RED_PATH.indexOf('C76 235.5'))

const fmt = (n) => n.toFixed(2)

function transformIdeaSubpath(pathStr, mapX, mapY, mapBottomY) {
  return pathStr.replace(/([MCHVL])([^MCHVL]*)/gi, (_, cmd, rawArgs) => {
    const nums = rawArgs.trim().split(/[\s,]+/).map(Number)
    const upper = cmd.toUpperCase()
    if (upper === 'H') return `H${nums.map((n) => fmt(mapX(n))).join(' ')}`
    if (upper === 'V') return `V${nums.map((n) => fmt(mapBottomY(n))).join(' ')}`
    return `${cmd}${nums
      .map((n, idx) => fmt(idx % 2 === 0 ? mapX(n) : mapY(n)))
      .join(' ')}`
  })
}

function transformProjectsSubpath(pathStr, mapX, mapY) {
  return pathStr.replace(/([MC])([^MC]*)/gi, (_, cmd, rawArgs) => {
    const nums = rawArgs.trim().split(/[\s,]+/).map(Number)
    return `${cmd}${nums
      .map((n, idx) => fmt(idx % 2 === 0 ? mapX(n) : mapY(n)))
      .join(' ')}`
  })
}

function enforceSmoothCubics(startPt, cmdsStr) {
  const segs = []
  cmdsStr.replace(/C([^MC]*)/gi, (_, rawArgs) => {
    const n = rawArgs.trim().split(/[\s,]+/).map(Number)
    if (n.length >= 6) {
      segs.push({
        cp1: { x: n[0], y: n[1] },
        cp2: { x: n[2], y: n[3] },
        end: { x: n[4], y: n[5] },
      })
    }
    return ''
  })

  for (let i = 1; i < segs.length; i += 1) {
    const prev = segs[i - 1]
    const next = segs[i]
    const pPrev = i === 1 ? startPt : segs[i - 2].end
    const p = prev.end
    const pNext = next.end

    const vInX = p.x - prev.cp2.x
    const vInY = p.y - prev.cp2.y
    const lIn = Math.hypot(vInX, vInY)

    const vOutX = next.cp1.x - p.x
    const vOutY = next.cp1.y - p.y
    const lOut = Math.hypot(vOutX, vOutY)

    const uInX = lIn > 1e-3 ? vInX / lIn : 0
    const uInY = lIn > 1e-3 ? vInY / lIn : 1
    const uOutX = lOut > 1e-3 ? vOutX / lOut : uInX
    const uOutY = lOut > 1e-3 ? vOutY / lOut : uInY

    let dx = uInX + uOutX
    let dy = uInY + uOutY
    let dLen = Math.hypot(dx, dy)
    if (dLen < 1e-3) {
      dx = pNext.x - pPrev.x
      dy = pNext.y - pPrev.y
      dLen = Math.hypot(dx, dy) || 1
    }
    const dirX = dx / dLen
    const dirY = dy / dLen

    const cIn = Math.hypot(p.x - pPrev.x, p.y - pPrev.y)
    const cOut = Math.hypot(pNext.x - p.x, pNext.y - p.y)
    const adjIn = Math.min(cIn * 0.44, Math.max(lIn, cIn * 0.22))
    const adjOut = Math.min(cOut * 0.44, Math.max(lOut, cOut * 0.22))

    prev.cp2.x = p.x - dirX * adjIn
    prev.cp2.y = p.y - dirY * adjIn
    next.cp1.x = p.x + dirX * adjOut
    next.cp1.y = p.y + dirY * adjOut
  }

  return segs
    .map(
      (s) =>
        `C${fmt(s.cp1.x)} ${fmt(s.cp1.y)} ${fmt(s.cp2.x)} ${fmt(s.cp2.y)} ${fmt(s.end.x)} ${fmt(s.end.y)}`
    )
    .join('')
}

function catmullRomSegments(pts, startVertical = true, endVertical = true) {
  if (pts.length < 2) return ''
  const n = pts.length
  const d = []
  const dt = []
  for (let i = 0; i < n - 1; i += 1) {
    const dist = Math.hypot(pts[i + 1].x - pts[i].x, pts[i + 1].y - pts[i].y)
    d.push(dist)
    dt.push(Math.max(1e-3, Math.sqrt(Math.max(1, dist))))
  }

  const tangents = pts.map((p, i) => {
    if (i === 0) {
      if (startVertical) return { x: 0, y: (d[0] * 1.15) / dt[0] }
      return {
        x: (pts[1].x - p.x) / dt[0],
        y: (pts[1].y - p.y) / dt[0],
      }
    }
    if (i === n - 1) {
      if (endVertical) return { x: 0, y: (d[n - 2] * 1.15) / dt[n - 2] }
      return {
        x: (p.x - pts[n - 2].x) / dt[n - 2],
        y: (p.y - pts[n - 2].y) / dt[n - 2],
      }
    }
    const pPrev = pts[i - 1]
    const pNext = pts[i + 1]
    const dtPrev = dt[i - 1]
    const dtCurr = dt[i]
    return {
      x: (p.x - pPrev.x) / dtPrev - (pNext.x - pPrev.x) / (dtPrev + dtCurr) + (pNext.x - p.x) / dtCurr,
      y: (p.y - pPrev.y) / dtPrev - (pNext.y - pPrev.y) / (dtPrev + dtCurr) + (pNext.y - p.y) / dtCurr,
    }
  })

  let cmds = ''
  for (let i = 0; i < n - 1; i += 1) {
    const p1 = pts[i]
    const p2 = pts[i + 1]
    const cp1x = p1.x + (tangents[i].x * dt[i]) / 3
    const cp1y = p1.y + (tangents[i].y * dt[i]) / 3
    const cp2x = p2.x - (tangents[i + 1].x * dt[i]) / 3
    const cp2y = p2.y - (tangents[i + 1].y * dt[i]) / 3
    cmds += `C${fmt(cp1x)} ${fmt(cp1y)} ${fmt(cp2x)} ${fmt(cp2y)} ${fmt(p2.x)} ${fmt(p2.y)}`
  }
  return cmds
}

export function buildCapabilitiesSegment({
  x0,
  y0,
  xLeft,
  xRight,
  h1Top,
  yCross,
  yEnd,
  gap,
  scale,
  cueBounds,
  isDesktop,
}) {
  if (!isDesktop) {
    const r = Math.min(24, Math.max(10, gap * 0.4), (xRight - xLeft) * 0.22)
    const k = 0.4477
    const dropEndY = Math.max(y0 + 36, yCross - r)
    const endY = Math.max(yCross + r + 16, yEnd)

    const cueOnRight = cueBounds && cueBounds.left > xLeft + 80 && cueBounds.right > xRight - 140
    if (cueOnRight && y0 < cueBounds.bottom) {
      const bendX = Math.max(xLeft + 48, Math.min(x0, cueBounds.left - 24))
      const bendY = Math.min(dropEndY - 24, Math.max(y0 + 48, cueBounds.bottom + 20))
      const dropStartY = Math.min(dropEndY, Math.max(bendY + 20, h1Top))
      const cp1Y = y0 + (bendY - y0) * 0.45
      const cp2Y = Math.min(cueBounds.top - 14, y0 + (bendY - y0) * 0.65)
      const dy2 = Math.max(20, dropStartY - bendY)

      return {
        d: [
          `M ${fmt(x0)} ${fmt(y0)}`,
          `C ${fmt(x0)} ${fmt(cp1Y)}, ${fmt(bendX)} ${fmt(cp2Y)}, ${fmt(bendX)} ${fmt(bendY)}`,
          `C ${fmt(bendX)} ${fmt(bendY + dy2 * 0.4)}, ${fmt(xRight)} ${fmt(bendY + dy2 * 0.45)}, ${fmt(xRight)} ${fmt(dropStartY)}`,
          `L ${fmt(xRight)} ${fmt(dropEndY)}`,
          `C ${fmt(xRight)} ${fmt(yCross - r * k)}, ${fmt(xRight - r * k)} ${fmt(yCross)}, ${fmt(xRight - r)} ${fmt(yCross)}`,
          `L ${fmt(xLeft + r)} ${fmt(yCross)}`,
          `C ${fmt(xLeft + r * k)} ${fmt(yCross)}, ${fmt(xLeft)} ${fmt(yCross + r * k)}, ${fmt(xLeft)} ${fmt(yCross + r)}`,
          `L ${fmt(xLeft)} ${fmt(endY)}`,
        ].join(' '),
        endX: xLeft,
        endY,
      }
    }

    const dropStartY = Math.min(dropEndY, Math.max(y0 + 28, h1Top))
    const dyCurve = Math.max(24, dropStartY - y0)

    return {
      d: [
        `M ${fmt(x0)} ${fmt(y0)}`,
        `C ${fmt(x0)} ${fmt(y0 + dyCurve * 0.5)}, ${fmt(xRight)} ${fmt(y0 + dyCurve * 0.4)}, ${fmt(xRight)} ${fmt(dropStartY)}`,
        `L ${fmt(xRight)} ${fmt(dropEndY)}`,
        `C ${fmt(xRight)} ${fmt(yCross - r * k)}, ${fmt(xRight - r * k)} ${fmt(yCross)}, ${fmt(xRight - r)} ${fmt(yCross)}`,
        `L ${fmt(xLeft + r)} ${fmt(yCross)}`,
        `C ${fmt(xLeft + r * k)} ${fmt(yCross)}, ${fmt(xLeft)} ${fmt(yCross + r * k)}, ${fmt(xLeft)} ${fmt(yCross + r)}`,
        `L ${fmt(xLeft)} ${fmt(endY)}`,
      ].join(' '),
      endX: xLeft,
      endY,
    }
  }

  const spanY = Math.max(80, yCross - y0)
  const spanX = Math.max(120, xRight - x0)
  const sx = spanX / 360
  const sy = spanY / 581.5
  const r = Math.min(60 * scale, spanY * 0.22, (xRight - xLeft) * 0.2)
  const k = 0.4477

  const maxCueX = cueBounds ? cueBounds.left - 24 : Infinity
  const minCueY = cueBounds ? cueBounds.bottom + 20 : 0

  const bendX = Math.max(xLeft + 60, Math.min(x0 + 63 * sx, maxCueX))
  const bendY = Math.min(yCross - r - 28, Math.max(y0 + 127.5 * sy, minCueY))

  const cp1X = x0 > maxCueX ? x0 : Math.min(x0 + 4.667 * sx, bendX)
  const cp2X = x0 > maxCueX ? bendX : Math.min(x0 + 23.8 * sx, bendX)
  const cp1Y = y0 + (bendY - y0) * 0.28
  const cp2Y =
    cueBounds && x0 > maxCueX
      ? Math.min(cueBounds.top - 14, y0 + (bendY - y0) * 0.65)
      : y0 + (bendY - y0) * 0.69

  const dropStartY = Math.min(yCross - r, Math.max(bendY + 36, y0 + 350.5 * sy))
  const dropEndY = Math.max(dropStartY, yCross - r)
  const dy2 = Math.max(24, dropStartY - bendY)

  const vInX = bendX - cp2X
  const vInY = bendY - cp2Y
  const vInLen = Math.hypot(vInX, vInY) || 1
  const outLen = dy2 * 0.42
  const cp3X = Math.max(bendX, Math.min(xRight, bendX + (vInX / vInLen) * outLen))
  const cp3Y = Math.min(dropStartY, bendY + (vInY / vInLen) * outLen)
  const cp4Y = Math.min(dropStartY, Math.max(cp3Y, bendY + dy2 * 0.56))
  const endY = Math.max(yCross + r + 24, yEnd)

  return {
    d: [
      `M ${fmt(x0)} ${fmt(y0)}`,
      `C ${fmt(cp1X)} ${fmt(cp1Y)}, ${fmt(cp2X)} ${fmt(cp2Y)}, ${fmt(bendX)} ${fmt(bendY)}`,
      `C ${fmt(cp3X)} ${fmt(cp3Y)}, ${fmt(xRight)} ${fmt(cp4Y)}, ${fmt(xRight)} ${fmt(dropStartY)}`,
      `L ${fmt(xRight)} ${fmt(dropEndY)}`,
      `C ${fmt(xRight)} ${fmt(yCross - r * k)}, ${fmt(xRight - r * k)} ${fmt(yCross)}, ${fmt(xRight - r)} ${fmt(yCross)}`,
      `L ${fmt(xLeft + r)} ${fmt(yCross)}`,
      `C ${fmt(xLeft + r * k)} ${fmt(yCross)}, ${fmt(xLeft)} ${fmt(yCross + r * k)}, ${fmt(xLeft)} ${fmt(yCross + r)}`,
      `L ${fmt(xLeft)} ${fmt(endY)}`,
    ].join(' '),
    endX: xLeft,
    endY,
  }
}

export function buildIdeaSegment({
  seamX,
  topY,
  width,
  height,
  bulbRect,
  parentLeft,
  parentTop,
  isDesktop,
  isTablet,
}) {
  if (isDesktop) {
    const s = Math.min(height / 1009, (width * 0.24) / 317)
    const entryOff = seamX - 0.99881 * s
    const bulbRightX = (1159 / 1440) * width
    const bulbOff = bulbRightX - 1039 * s

    const bridge =
      `C${fmt(entryOff + 0.99881 * s)} ${fmt(topY + 23.24 * s)} ` +
      `${fmt(entryOff + 19.76 * s)} ${fmt(topY + 42.0487 * s)} ` +
      `${fmt(entryOff + 42.9988 * s)} ${fmt(topY + 42.0487 * s)}` +
      `L${fmt(bulbOff + 839.499 * s)} ${fmt(topY + 42.0487 * s)}`

    const tail = transformIdeaSubpath(
      IDEA_TAIL_PATH,
      (x) => bulbOff + x * s,
      (y) => topY + y * s,
      (y) => topY + Math.max(y * s, height)
    )

    const bottomX = bulbOff + 879.999 * s
    const bottomY = topY + Math.max(1008.05 * s, height)

    return {
      cmds: `${bridge}${tail}`,
      s,
      originX: bulbOff,
      originY: topY,
      bottomX,
      bottomY,
      ideaLeft: bulbRightX + Math.max(18, 20 * s),
      buildRight: width - (bulbOff + 832.999 * s - Math.max(40, 48.5 * s)),
      shipLeft: bulbOff + 988.499 * s + Math.max(20, 23.5 * s),
    }
  }

  const bx = bulbRect.left - parentLeft
  const by = bulbRect.top - parentTop
  const relBy = by - topY

  if (isTablet) {
    const s = bulbRect.width / 1040
    const xOff = bx - 0.99881 * s
    const transformed = transformIdeaSubpath(
      IDEA_PATH,
      (x) => xOff + x * s,
      (y) => by + y * s,
      (y) => topY + Math.max(relBy + y * s, height)
    )
    const dropDown = relBy > 0.5 ? `L${fmt(bx)} ${fmt(by + 0.0487061 * s)}` : ''
    const cIndex = transformed.indexOf('C')
    const bottomX = xOff + 879.999 * s
    const bottomY = topY + Math.max(relBy + 1008.05 * s, height)

    return {
      cmds: `${dropDown}${transformed.slice(cIndex)}`,
      s,
      originX: xOff,
      originY: by,
      bottomX,
      bottomY,
    }
  }

  const s = bulbRect.width / 317
  const entryOff = seamX - 0.99881 * s
  const bulbOff = bx - 722 * s

  const bridge =
    `L${fmt(seamX)} ${fmt(by + 0.0487061 * s)}` +
    `C${fmt(entryOff + 0.99881 * s)} ${fmt(by + 23.24 * s)} ` +
    `${fmt(entryOff + 19.76 * s)} ${fmt(by + 42.0487 * s)} ` +
    `${fmt(entryOff + 42.9988 * s)} ${fmt(by + 42.0487 * s)}` +
    `L${fmt(bulbOff + 839.499 * s)} ${fmt(by + 42.0487 * s)}`

  const tail = transformIdeaSubpath(
    IDEA_TAIL_PATH,
    (x) => bulbOff + x * s,
    (y) => by + y * s,
    (y) => topY + Math.max(relBy + y * s, height)
  )

  return {
    cmds: `${bridge}${tail}`,
    s,
    originX: bulbOff,
    originY: by,
    bottomX: bulbOff + 879.999 * s,
    bottomY: topY + Math.max(relBy + 1008.05 * s, height),
  }
}

function measureCardBoxes(cardEls, parentLeft, parentTop) {
  return cardEls.filter(Boolean).map((el) => {
    const r = el.getBoundingClientRect()
    return {
      left: r.left - parentLeft,
      right: r.right - parentLeft,
      top: r.top - parentTop,
      bottom: r.bottom - parentTop,
      cx: r.left - parentLeft + r.width * 0.5,
      cy: r.top - parentTop + r.height * 0.5,
    }
  })
}

export function buildProjectsSegment({
  seamX,
  topY,
  width,
  height,
  parentLeft,
  parentTop,
  cardEls,
  isDesktop,
  isTablet,
}) {
  if (isDesktop) {
    const sx = width / 1440
    const sy = height / 1008
    const dx = seamX - 999.49 * sx

    const firstSeg =
      `C${fmt(999.31 * sx + dx)} ${fmt(topY + 18.48 * sy)} ` +
      `${fmt(1007.61 * sx + dx * 0.45)} ${fmt(topY + 54.29 * sy)} ` +
      `${fmt(1042.5 * sx)} ${fmt(topY + 53.5 * sy)}`

    const tail = transformProjectsSubpath(
      PROJECTS_TAIL_PATH,
      (x) => x * sx,
      (y) => topY + y * sy
    )

    return {
      cmds: enforceSmoothCubics({ x: seamX, y: topY }, `${firstSeg}${tail}`),
      waypoints: [],
      bottomX: 955.99 * sx,
      bottomY: topY + height,
    }
  }

  const boxes = measureCardBoxes(cardEls, parentLeft, parentTop)

  if (boxes.length === 0) {
    return {
      cmds: `L${fmt(seamX)} ${fmt(topY + height)}`,
      waypoints: [],
      bottomX: seamX,
      bottomY: topY + height,
    }
  }

  const waypoints = boxes.map((b) => ({ x: b.cx, y: b.cy }))
  const endY = topY + height

  if (isTablet && boxes.length >= 6) {
    const [b0, b1, b2, b3, b4, b5] = boxes
    const r1Bottom = Math.max(b0.bottom, b1.bottom)
    const r2Top = Math.min(b2.top, b3.top)
    const r2Bottom = Math.max(b2.bottom, b3.bottom)
    const r3Top = Math.min(b4.top, b5.top)
    const r3Bottom = Math.max(b4.bottom, b5.bottom)

    const gap12Y = (r1Bottom + r2Top) * 0.5
    const gap23Y = (r2Bottom + r3Top) * 0.5
    const leftEdge = Math.max(22, Math.min(b0.left, b2.left, b4.left) * 0.55)
    const maxR = Math.max(b1.right, b3.right, b5.right)
    const rightEdge = Math.min(width - 22, maxR + (width - maxR) * 0.45)
    const exitX = Math.max(48, Math.min(width - 48, b5.left + (b5.right - b5.left) * 0.28))

    const curvePts = [
      { x: seamX, y: topY },
      { x: Math.min(width - 24, b1.right - 14), y: Math.max(topY + 40, b1.top - 12) },
      { x: b1.cx + 12, y: gap12Y },
      { x: b0.cx - 10, y: gap12Y },
      { x: leftEdge, y: (b2.top + b2.bottom) * 0.5 },
      { x: b2.cx + 10, y: gap23Y },
      { x: b3.cx, y: gap23Y },
      { x: rightEdge, y: (b5.top + b5.bottom) * 0.5 },
      { x: b5.cx - 12, y: r3Bottom + 24 },
      { x: exitX, y: endY },
    ]

    return {
      cmds: catmullRomSegments(curvePts, true, true),
      waypoints,
      bottomX: exitX,
      bottomY: endY,
    }
  }

  const curvePts = [{ x: seamX, y: topY }]
  for (let i = 0; i < boxes.length; i += 1) {
    const curr = boxes[i]
    const next = boxes[i + 1]
    const onRight = i % 2 === 0
    const sideX = onRight
      ? Math.min(width - 16, curr.right - 10)
      : Math.max(16, curr.left + 10)

    curvePts.push({ x: sideX, y: curr.cy })
    if (next) {
      curvePts.push({ x: width * 0.5, y: (curr.bottom + next.top) * 0.5 })
    }
  }
  const last = boxes[boxes.length - 1]
  const exitX = Math.max(42, Math.min(width - 42, last.cx + (boxes.length % 2 === 0 ? -40 : 40)))
  curvePts.push({ x: exitX, y: endY })

  return {
    cmds: catmullRomSegments(curvePts, true, true),
    waypoints,
    bottomX: exitX,
    bottomY: endY,
  }
}

export function buildAquaPulseSegment({
  seamX,
  topY,
  width,
  height,
  prevHeight,
  parentLeft,
  parentTop,
  cardEls,
  isDesktop,
  isTablet,
}) {
  if (isDesktop) {
    const sx = width / 1440
    const sy = height / 1150
    const projSy = (prevHeight || height) / 1008
    const tx = (955.99 - 967.42) * sx
    const ty = (1008 - 998.29) * projSy

    const firstSeg =
      `C${fmt(seamX + tx * 3.2)} ${fmt(topY + ty * 3.2)} ` +
      `${fmt(864.4 * sx)} ${fmt(topY + 109.3 * sy)} ` +
      `${fmt(746 * sx)} ${fmt(topY + 148.5 * sy)}`

    const tail = transformProjectsSubpath(
      AQUA_TAIL_PATH,
      (x) => x * sx,
      (y) => topY + y * sy
    )

    return {
      cmds: enforceSmoothCubics({ x: seamX, y: topY }, `${firstSeg}${tail}`),
      waypoints: [],
      bottomX: 303 * sx,
      bottomY: topY + height,
    }
  }

  const boxes = measureCardBoxes(cardEls, parentLeft, parentTop)
  if (boxes.length === 0) {
    return {
      cmds: `L${fmt(seamX)} ${fmt(topY + height)}`,
      waypoints: [],
      bottomX: seamX,
      bottomY: topY + height,
    }
  }

  const waypoints = boxes.map((b) => ({ x: b.cx, y: b.cy }))
  const endY = topY + height

  if (isTablet && boxes.length >= 5) {
    const [b0, b1, b2, b3, b4] = boxes
    const r2Bottom = Math.max(b2.bottom, b3.bottom)

    const gap23Y = (r2Bottom + b4.top) * 0.5
    const leftEdge = Math.max(24, b0.left * 0.65)
    const rightEdge = Math.min(width - 24, b3.right + (width - b3.right) * 0.45)
    const exitX = Math.max(48, b4.left - 36)

    const curvePts = [
      { x: seamX, y: topY },
      { x: leftEdge, y: b0.cy - 20 },
      { x: b1.cx, y: b1.cy + 20 },
      { x: rightEdge, y: b3.cy },
      { x: b2.cx - 10, y: gap23Y },
      { x: b4.cx, y: b4.cy },
      { x: exitX, y: endY },
    ]

    return {
      cmds: catmullRomSegments(curvePts, true, true),
      waypoints,
      bottomX: exitX,
      bottomY: endY,
    }
  }

  const curvePts = [{ x: seamX, y: topY }]
  for (let i = 0; i < boxes.length; i += 1) {
    const curr = boxes[i]
    const next = boxes[i + 1]
    const onRight = i % 2 === 1
    const sideX = onRight
      ? Math.min(width - 16, curr.right - 10)
      : Math.max(16, curr.left + 10)

    curvePts.push({ x: sideX, y: curr.cy })
    if (next) {
      curvePts.push({ x: width * 0.5, y: (curr.bottom + next.top) * 0.5 })
    }
  }
  const last = boxes[boxes.length - 1]
  const exitX = Math.max(42, Math.min(width - 42, last.left - 18))
  curvePts.push({ x: exitX, y: endY })

  return {
    cmds: catmullRomSegments(curvePts, true, true),
    waypoints,
    bottomX: exitX,
    bottomY: endY,
  }
}

export function buildZivanSegment({
  seamX,
  topY,
  width,
  height,
  prevHeight,
  parentLeft,
  parentTop,
  cardEls,
  isDesktop,
  isTablet,
}) {
  if (isDesktop) {
    const sx = width / 1440
    const sy = height / 1024
    const prevSy = (prevHeight || height) / 1150
    const tx = (303 - 376.333) * sx
    const ty = (1150 - 1127.67) * prevSy

    const firstSeg =
      `C${fmt(seamX + tx * 1.45)} ${fmt(topY + ty * 1.45)} ` +
      `${fmt(46 * sx)} ${fmt(topY + 142 * sy)} ` +
      `${fmt(63 * sx)} ${fmt(topY + 195 * sy)}`

    const tail = transformProjectsSubpath(
      ZIVAN_TAIL_PATH,
      (x) => x * sx,
      (y) => topY + y * sy
    )

    return {
      cmds: enforceSmoothCubics({ x: seamX, y: topY }, `${firstSeg}${tail}`),
      waypoints: [],
      bottomX: 1078.5 * sx,
      bottomY: topY + height,
    }
  }

  const boxes = measureCardBoxes(cardEls, parentLeft, parentTop)
  if (boxes.length === 0) {
    return {
      cmds: `L${fmt(seamX)} ${fmt(topY + height)}`,
      waypoints: [],
      bottomX: seamX,
      bottomY: topY + height,
    }
  }

  const waypoints = boxes.map((b) => ({ x: b.cx, y: b.cy }))
  const endY = topY + height

  if (isTablet && boxes.length >= 5) {
    const [b0, b1, b2, b3, b4] = boxes
    const leftEdge = Math.max(24, b0.left * 0.65)
    const rightEdge = Math.min(width - 24, Math.max(b1.right, b3.right) + 12)
    const exitX = Math.min(width - 48, b4.right - 24)

    const curvePts = [
      { x: seamX, y: topY },
      { x: leftEdge, y: b0.cy - 18 },
      { x: b1.cx + 12, y: b1.cy + 18 },
      { x: b2.cx - 10, y: b2.cy - 12 },
      { x: rightEdge, y: b3.cy + 16 },
      { x: b4.cx, y: b4.cy },
      { x: exitX, y: endY },
    ]

    return {
      cmds: catmullRomSegments(curvePts, true, true),
      waypoints,
      bottomX: exitX,
      bottomY: endY,
    }
  }

  const curvePts = [{ x: seamX, y: topY }]
  for (let i = 0; i < boxes.length; i += 1) {
    const curr = boxes[i]
    const next = boxes[i + 1]
    const onRight = i % 2 === 1
    const sideX = onRight
      ? Math.min(width - 16, curr.right - 10)
      : Math.max(16, curr.left + 10)

    curvePts.push({ x: sideX, y: curr.cy })
    if (next) {
      curvePts.push({ x: width * 0.5, y: (curr.bottom + next.top) * 0.5 })
    }
  }
  const last = boxes[boxes.length - 1]
  const exitX = Math.max(42, Math.min(width - 42, last.right - 20))
  curvePts.push({ x: exitX, y: endY })

  return {
    cmds: catmullRomSegments(curvePts, true, true),
    waypoints,
    bottomX: exitX,
    bottomY: endY,
  }
}

const ABOUT_FP_FULL_TAIL =
  'C648.834 38.9167 654.067 117.05 657.667 128.25' +
  'C662.167 142.25 688.167 152.75 685.167 157.75' +
  'C682.167 162.75 699.667 164.25 721.167 162.75C742.667 161.25 772.667 164.25 779.667 167.25C786.667 170.25 802.667 178.75 809.667 184.75C816.667 190.75 822.167 198.75 823.667 201.25C825.167 203.75 831.167 215.75 830.667 217.75C830.167 219.75 831.167 232.25 820.667 223.25C810.167 214.25 788.167 190.75 769.167 184.75C750.167 178.75 729.167 173.25 692.667 177.75C656.167 182.25 618.667 208.75 618.167 209.75C617.667 210.75 605.167 225.75 605.167 229.75C605.167 233.75 602.667 238.25 620.167 220.25C637.667 202.25 667.167 193.75 682.667 192.25C698.167 190.75 734.167 189.25 755.167 198.25C776.167 207.25 813.167 229.75 826.167 245.75C839.167 261.75 852.667 281.75 857.167 293.25C861.667 304.75 860.167 321.75 851.667 309.25C843.167 296.75 834.667 271.25 803.167 245.75C771.667 220.25 738.167 199.75 692.667 204.75C656.267 208.75 623.501 230.083 611.667 240.25C605.001 245.917 591.267 258.15 589.667 261.75C587.667 266.25 581.167 282.25 611.667 254.75C642.167 227.25 686.167 220.25 694.667 220.25C703.167 220.25 749.667 225.75 779.667 250.25C809.667 274.75 838.667 309.25 857.167 343.25C871.967 370.45 869.334 385.583 866.167 389.75C864.334 390.917 856.967 384.35 842.167 348.75C823.667 304.25 769.667 255.75 743.667 245.75C717.667 235.75 684.167 225.25 639.167 250.25C594.167 275.25 578.667 304.25 576.667 305.25C574.667 306.25 555.667 348.75 595.667 305.25C635.667 261.75 678.667 254.25 691.167 253.25C703.667 252.25 741.167 250.25 779.667 290.25C818.167 330.25 821.167 336.25 845.667 381.75C870.167 427.25 869.667 445.25 866.167 451.25C862.667 457.25 859.667 458.75 848.667 427.75C837.667 396.75 823.667 360.25 787.167 316.75C750.667 273.25 725.667 269.938 685.167 268.75C644.667 267.562 571.167 346.75 568.167 351.75C565.167 356.75 546.667 399.75 568.167 381.75C589.667 363.75 609.167 332.75 630.667 316.75C652.167 300.75 676.667 289.25 694.667 286.25C712.667 283.25 737.167 289.75 751.167 300.75C765.167 311.75 769.667 316.25 766.667 319.25C763.667 322.25 761.667 322.25 728.167 305.25C694.667 288.25 662.667 322.75 648.667 335.75C634.667 348.75 636.667 354.25 624.167 348.75C611.667 343.25 578.667 396.75 571.167 399.75C563.667 402.75 554.167 415.25 557.167 418.75C560.167 422.25 574.167 421.75 589.667 403.75C605.167 385.75 613.667 363.75 620.167 365.25C626.667 366.75 632.667 366.75 615.667 392.75C598.667 418.75 570.167 436.25 568.167 443.75C566.167 451.25 557.167 497.75 584.167 529.25C611.167 560.75 650.667 533.75 655.667 529.25C660.667 524.75 716.167 467.75 716.167 451.25C716.167 434.75 722.667 415.25 710.167 414.75C697.667 414.25 708.667 428.75 705.167 443.75C701.667 458.75 667.167 498.25 653.167 507.75C639.167 517.25 619.167 524.25 615.667 523.75C612.167 523.25 600.167 520.75 613.667 507.75C627.167 494.75 666.167 491.75 679.167 457.25C692.167 422.75 685.167 403.75 699.167 395.25C713.167 386.75 726.167 390.75 729.667 404.75C733.167 418.75 733.167 459.75 720.667 474.75C708.167 489.75 706.667 505.75 720.667 500.25C734.667 494.75 749.167 448.75 747.667 427.75C746.167 406.75 738.667 383.75 723.667 373.75C708.667 363.75 691.167 379.75 685.167 386.25C679.167 392.75 673.167 418.75 668.167 431.25C663.167 443.75 654.167 456.75 645.667 465.75C637.167 474.75 615.667 492.75 605.667 492.25C595.667 491.75 593.667 486.75 601.667 478.75C609.667 470.75 645.167 447.75 653.167 414.75C661.167 381.75 687.667 353.75 708.667 352.75C729.667 351.75 751.167 371.75 755.667 399.75C760.167 427.75 757.667 471.25 747.667 487.75C737.667 504.25 724.667 519.75 716.167 523.75C707.667 527.75 694.667 524.75 668.167 534.75C641.667 544.75 628.167 553.75 624.167 556.25C620.167 558.75 617.667 572.25 636.667 565.75C655.667 559.25 679.167 544.75 694.667 544.75C710.167 544.75 730.167 537.75 740.667 529.25C751.167 520.75 769.667 496.25 772.167 463.75C774.667 431.25 773.667 391.25 755.667 361.75C737.667 332.25 705.167 328.25 679.167 346.75C653.167 365.25 647.667 399.75 636.667 414.75C625.667 429.75 609.667 459.75 595.667 461.75C581.667 463.75 578.667 463.25 584.167 451.25C589.667 439.25 598.667 445.75 620.167 409.75C641.667 373.75 657.667 329.25 688.167 324.25C718.667 319.25 739.167 321.25 755.667 343.25C772.167 365.25 798.667 421.25 790.167 470.25C781.667 519.25 768.167 542.75 733.667 554.25C699.167 565.75 660.667 568.25 653.167 575.25C645.667 582.25 631.167 594.75 661.167 592.25C691.167 589.75 739.667 574.75 747.667 569.25C755.667 563.75 797.167 529.75 799.667 497.75C802.167 465.75 801.167 449.25 803.667 448.25C806.167 447.25 805.667 445.25 809.167 451.25C812.667 457.25 819.167 498.25 814.167 512.25C809.167 526.25 786.167 556.25 775.667 565.75C765.167 575.25 773.667 587.25 783.167 579.75C792.667 572.25 826.667 536.75 829.667 507.75C832.667 478.75 831.167 462.25 823.667 448.25C816.167 434.25 799.667 401.75 799.667 397.25C799.667 392.75 772.167 345.75 772.167 340.75C772.167 335.75 772.167 324.75 783.167 335.75C794.167 346.75 829.667 426.25 831.167 428.75C832.667 431.25 849.167 462.75 845.667 497.75C842.167 532.75 822.167 560.75 809.167 573.25C796.167 585.75 762.167 600.75 720.667 611.25' +
  'C679.167 621.75 457.167 688.75 386.667 809.25C316.167 929.75 168.167 926.25 134.167 926.25C100.167 926.25 15.6672 950.25 5.66721 992.25C-2.33279 1025.85 2.33388 1040.25 5.66721 1043.25'

const ABOUT_FP_ENTRY_SLICE = ABOUT_FP_FULL_TAIL.slice(
  0,
  ABOUT_FP_FULL_TAIL.indexOf('C662.167')
)

const ABOUT_FP_WHORL_SLICE = ABOUT_FP_FULL_TAIL.slice(
  ABOUT_FP_FULL_TAIL.indexOf('C662.167'),
  ABOUT_FP_FULL_TAIL.indexOf('C679.167 621.75')
)

const ABOUT_FP_EXIT_SLICE = ABOUT_FP_FULL_TAIL.slice(
  ABOUT_FP_FULL_TAIL.indexOf('C679.167 621.75')
)

/**
 * Builds the continuous ScrollThread path segment for the About section (`#about`),
 * connecting from `Zivan`'s exit seam into the user's anatomical red fingerprint SVG
 * and sweeping down-left through the bottom row.
 */
export function buildAboutSegment({
  seamX,
  topY,
  width,
  height,
  parentLeft,
  parentTop,
  isDesktop,
  stageEl,
}) {
  const endY = topY + height
  const sx = width / 1440

  if (isDesktop) {
    // Keep the main fingerprint uniformly scaled (no X/Y stretching) while letting
    // only the entry stem and exit sweep adapt cleanly to the section bounds.
    const fpScale = Math.min(sx, height / 1025)
    const fpCx = seamX + (713 - 646.667) * sx
    const fpCy = topY + (372 / 1025) * height

    const mapFpX = (x) => fpCx + (x - 713) * fpScale
    const mapFpY = (y) => fpCy + (y - 372) * fpScale

    const crownJoinX = mapFpX(657.667)
    const crownJoinY = mapFpY(128.25)
    const bottomJoinX = mapFpX(720.667)
    const bottomJoinY = mapFpY(611.25)
    const exitX = seamX + (5.66721 - 646.667) * sx
    const exitY = endY - 2

    const mapEntryX = (x) =>
      seamX + ((x - 646.667) / (657.667 - 646.667)) * (crownJoinX - seamX)
    const mapEntryY = (y) =>
      topY + ((y - 1.25) / (128.25 - 1.25)) * (crownJoinY - topY)

    const mapExitX = (x) =>
      bottomJoinX + ((x - 720.667) / (5.66721 - 720.667)) * (exitX - bottomJoinX)
    const mapExitY = (y) =>
      bottomJoinY + ((y - 611.25) / (1043.25 - 611.25)) * (exitY - bottomJoinY)

    return {
      cmds:
        transformProjectsSubpath(ABOUT_FP_ENTRY_SLICE, mapEntryX, mapEntryY) +
        transformProjectsSubpath(ABOUT_FP_WHORL_SLICE, mapFpX, mapFpY) +
        transformProjectsSubpath(ABOUT_FP_EXIT_SLICE, mapExitX, mapExitY),
      bottomX: exitX,
      bottomY: exitY,
    }
  }

  // Tablet / mobile: fit the exact whorl slice uniformly inside `[data-about-fingerprint]`
  const stageRect = stageEl?.getBoundingClientRect()
  const box = stageRect
    ? {
        cx: stageRect.left - parentLeft + stageRect.width * 0.5,
        cy: stageRect.top - parentTop + stageRect.height * 0.5,
        w: stageRect.width,
        h: stageRect.height,
      }
    : {
        cx: width * 0.5,
        cy: topY + height * 0.52,
        w: width - 48,
        h: 290,
      }

  const fitScale = Math.min((box.w - 32) / 326, (box.h - 24) / 486)
  const mapX = (x) => box.cx + (x - 713) * fitScale
  const mapY = (y) => box.cy + (y - 372) * fitScale

  const crownJoinX = mapX(657.667)
  const crownJoinY = mapY(128.25)
  const bottomJoinX = mapX(720.667)
  const bottomJoinY = mapY(611.25)
  const rightLaneX = Math.max(seamX, width - 22)
  const exitX = Math.round(width * 0.52)

  const stageTopY = box.cy - box.h * 0.5
  const preCrownY = Math.max(topY + 96, crownJoinY - 22 * fitScale)
  const laneTurnY = Math.min(preCrownY - 12, Math.max(topY + 120, stageTopY - 8))
  const entryCmds = catmullRomSegments(
    [
      { x: seamX, y: topY },
      { x: rightLaneX, y: laneTurnY },
      { x: Math.min(rightLaneX, crownJoinX + 78 * fitScale), y: preCrownY },
      { x: mapX(646.667), y: crownJoinY - 34 * fitScale },
      { x: crownJoinX, y: crownJoinY },
    ],
    true,
    false
  )
  const whorlCmds = transformProjectsSubpath(ABOUT_FP_WHORL_SLICE, mapX, mapY)
  const exitCmds = catmullRomSegments(
    [
      { x: bottomJoinX, y: bottomJoinY },
      { x: mapX(605), y: mapY(656) },
      { x: exitX + (bottomJoinX - exitX) * 0.35, y: bottomJoinY + (endY - bottomJoinY) * 0.52 },
      { x: exitX, y: endY - 2 },
    ],
    false,
    true
  )

  return {
    cmds: `${entryCmds}${whorlCmds}${exitCmds}`,
    bottomX: exitX,
    bottomY: endY - 2,
  }
}

const CONTACT_RAW_KNOT_PATH =
  'M1.00006 1' +
  'C3.5721 43.3147 9.7388 55.6946 17.5014 64.2396' +
  'C24.2798 71.7013 39.6736 76.8907 49.5124 82.0657' +
  'C55.4432 85.1852 68.5548 92.3694 89.4178 100.876' +
  'C110.237 109.364 130.547 112.032 146.274 114.348' +
  'C167.115 117.418 191.393 120.817 220.816 121.847' +
  'C231.838 122.233 234.901 122.877 269.972 123.141' +
  'C305.043 123.404 372.024 123.404 409.598 123.916' +
  'C453.33 124.511 467.298 127.014 481.731 128.3' +
  'C494.199 129.411 512.185 132.174 531.545 133.979' +
  'C548.652 135.574 570.072 141.471 584.814 145.336' +
  'C605.524 150.767 617.639 157.987 626.656 160.831' +
  'C650.358 168.303 668.677 179.648 693.746 195.127' +
  'C726.528 215.367 743.142 229.757 751.919 239.828' +
  'C763.632 253.267 770.536 271.591 773.89 279.609' +
  'C776.799 286.562 779.832 293.81 782.156 301.557' +
  'C786.391 315.671 792.228 336.14 795.326 351.611' +
  'C797.95 364.709 796.365 375.929 797.139 390.036' +
  'C798.782 419.951 795.357 446.133 791.492 457.483' +
  'C789.866 462.256 788.137 464.742 784.79 466.826' +
  'C776.98 471.689 764.927 472.024 754.608 471.257' +
  'C735.335 469.825 716.399 436.976 709.101 428.408' +
  'C706.265 425.078 705.987 414.262 706.498 400.588' +
  'C707.054 385.73 721.45 376.518 729.197 369.53' +
  'C736.704 362.759 744.164 358.947 754.484 356.081' +
  'C764.37 353.335 779.755 358.374 796.504 363.782' +
  'C812.04 368.797 822.674 375.418 828.608 381.081' +
  'C834.027 386.252 833.039 410.373 832.528 441.849' +
  'C831.993 474.797 813.95 493.685 808.791 501.176' +
  'C802.119 510.863 792.785 511.782 783.497 513.595' +
  'C773.318 515.581 764.896 510.76 752.26 504.849' +
  'C737.272 497.837 721.512 479.306 710.17 462.294' +
  'C701.119 448.716 695.683 432.328 691.81 416.369' +
  'C687.311 397.835 691.004 382.204 693.824 369.863' +
  'C698.18 350.801 707.505 335.721 712.665 327.471' +
  'C716.346 321.584 725.014 307.383 739.199 288.805' +
  'C754.241 269.105 773.077 263.906 786.766 263.108' +
  'C794.624 262.65 804.561 276.704 814.927 297.102' +
  'C823.566 314.104 824.765 335.582 826.315 354.64' +
  'C827.943 374.661 826.33 389.347 822.999 403.726' +
  'C816.723 430.814 806.219 453.88 800.029 464.719' +
  'C794.55 474.312 787.61 476.146 783.233 477.439' +
  'C778.54 478.827 766.507 472.582 746.682 461.015' +
  'C721.758 446.474 706.049 422.536 695.985 407.824' +
  'C686.759 394.337 678.128 382.189 667.809 358.769' +
  'C661.403 344.231 661.054 322.381 662.332 299.426' +
  'C663.208 283.692 670.846 274.767 679.569 262.186' +
  'C696.328 238.014 710.62 222.583 713.966 218.98' +
  'C718.066 214.568 723.511 208.142 730.212 202.208' +
  'C735.159 197.827 741.593 197.777 746.752 198.543' +
  'C755.643 199.865 759.659 227.061 764.338 258.072' +
  'C767.71 280.424 763.331 304.067 758.195 328.253' +
  'C751.407 360.215 740.616 383.134 735.976 392.934' +
  'C730.005 405.542 721.512 413.115 711.193 420.095' +
  'C707.058 422.892 700.858 422.443 694.413 421.931' +
  'C684.948 421.181 667.917 403.447 641.36 381.546' +
  'C619.387 363.424 608.42 343.5 600.936 330.345' +
  'C592.953 316.313 592.352 283.769 597.504 264.688' +
  'C598.693 260.284 604.221 258.219 609.109 255.384' +
  'C623.463 247.059 647.016 255.074 669.754 267.965' +
  'C674.668 270.751 677.013 273.14 688.3 285.443' +
  'C699.588 297.745 719.529 320.243 732.102 336.434' +
  'C744.676 352.626 749.278 361.829 753.949 373.984' +
  'C758.621 386.14 763.222 400.968 768.661 423.946' +
  'C774.099 446.923 780.235 477.602 783.396 494.429' +
  'C787.887 518.336 788.106 531.351 786.317 541.678' +
  'C783.096 560.261 742.212 545.374 727.469 540.478' +
  'C717.263 537.088 698.364 524.271 682.784 510.287' +
  'C674.142 502.53 666.26 480.918 660.558 465.121' +
  'C658.483 459.374 656.963 449.496 655.654 435.287' +
  'C654.345 421.079 653.833 402.672 655.104 385.264' +
  'C656.374 367.857 659.442 352.006 664.602 334.637' +
  'C675.376 298.366 686.851 276.828 692.515 269.368' +
  'C707.39 249.771 719.374 238.092 744.598 230.082' +
  'C753.08 227.389 763.625 228.765 779.886 234.645' +
  'C796.148 240.525 818.134 252.285 836.107 264.479' +
  'C854.08 276.673 867.374 288.944 876.013 297.823' +
  'C888.965 311.136 897.03 332.421 906.311 365.633' +
  'C911.251 383.308 913.547 403.447 915.128 429.57' +
  'C916.708 455.693 916.708 487.394 916.452 505.515' +
  'C916.146 527.226 909.534 544.196 899.479 566.64' +
  'C893.074 580.933 883.705 590.756 874.68 600.045' +
  'C868.897 605.997 854.328 608.358 835.495 610.682' +
  'C824.388 612.053 808.373 609.938 787.479 606.591' +
  'C773.876 604.413 763.377 595.002 752.036 583.156' +
  'C741.057 571.69 735.968 557.816 730.049 542.647' +
  'C726.371 533.22 722.597 519.808 719.211 505.546' +
  'C715.826 491.283 713.269 476.455 711.696 459.613' +
  'C708.413 424.455 711.131 398.241 714.741 386.628' +
  'C716.678 380.398 719.916 377.525 723.007 374.945' +
  'C725.664 372.727 730.235 372.35 735.643 371.575' +
  'C753.144 369.068 783.83 393.933 795.319 411.023' +
  'C801.844 420.729 799.463 446.505 799.727 482.87' +
  'C799.905 507.507 795.357 525.65 791.747 540.098' +
  'C789.637 548.544 785.55 554.624 780.398 560.814' +
  'C776.168 565.896 765.965 566.539 750.525 565.005' +
  'C730.558 563.021 705.615 551.107 681.111 540.02' +
  'C664.742 532.615 657.459 526.781 653.337 523.697' +
  'C648.069 519.756 639.439 505.693 622.705 482.026' +
  'C613.1 468.44 603.415 450.177 597.124 437.123' +
  'C587.427 417.001 586.681 399.294 586.937 384.327' +
  'C587.071 376.481 589.765 372.365 593.111 368.244' +
  'C602.228 357.017 618.661 349.651 639.005 344.212' +
  'C653.679 340.29 665.671 343.933 679.267 347.52' +
  'C689.873 350.318 707.691 356.22 723.046 362.441' +
  'C738.401 368.662 750.672 375.309 763.129 383.335' +
  'C775.587 391.361 787.858 400.565 802.105 417.577' +
  'C816.352 434.59 832.203 459.133 840.624 473.054' +
  'C850.325 489.092 851.617 496.257 854.452 504.5' +
  'C857.238 512.599 858.853 534.853 860.146 565.803' +
  'C861.012 586.51 855.8 599.541 849.61 608.056' +
  'C845.821 613.268 841.329 615.082 836.177 615.857' +
  'C831.076 616.624 822.767 613.564 806.32 603.299' +
  'C795.048 596.264 779.646 582.808 769.691 573.922' +
  'C759.736 565.036 756.157 560.434 747.666 543.491' +
  'C739.175 526.548 725.881 497.404 715.709 469.863' +
  'C705.537 442.322 698.89 417.268 694.955 391.834' +
  'C691.019 366.4 689.997 341.346 689.981 322.303' +
  'C689.966 303.261 690.988 290.99 694.327 271.885' +
  'C697.666 252.781 703.291 227.216 706.444 206.887' +
  'C711.784 172.46 710.124 154.424 708.071 148.497' +
  'C702.247 131.686 674.022 129.617 664.733 127.293' +
  'C661.097 126.383 659.535 126.503 656.7 130.594' +
  'C653.864 134.684 649.774 142.865 642.298 163.953' +
  'C634.822 185.04 624.084 218.787 618.553 242.818' +
  'C606.71 294.268 615.594 303.602 621.768 313.17' +
  'C633 330.575 653.275 333.087 679.399 343.577' +
  'C702.711 352.938 745.404 372.985 769.319 384.528' +
  'C797.36 398.062 802.035 404.345 806.916 411.79' +
  'C815.927 425.536 822.689 439.951 827.066 454.601' +
  'C829.877 464.008 831.955 477.943 833.272 492.724' +
  'C835.947 522.755 833.055 542.228 829.708 548.674' +
  'C823.811 560.031 806.265 563.936 787.409 565.764' +
  'C775.82 566.888 766.957 562.417 757.714 556.01' +
  'C738.766 542.876 727.183 527.323 723.061 519.599' +
  'C718.51 511.069 715.299 494.351 712.975 473.976' +
  'C710.241 450.011 721.946 428.237 739.222 408.823' +
  'C758.337 387.343 786.96 383.738 802.516 382.413' +
  'C810.242 381.755 826.718 391.377 847.356 405.298' +
  'C868.97 419.878 869.699 435.303 872.542 452.556' +
  'C876.166 474.549 870.752 493.158 867.925 502.935' +
  'C864.156 515.966 859.395 524.689 856.304 527.524' +
  'C854.808 528.896 853.213 529.848 820.21 513.502' +
  'C787.207 497.156 722.783 463.409 687.037 445.002' +
  'C646.416 424.084 638.355 421.931 633.714 421.157' +
  'C625.963 419.863 611.565 434.745 597.566 452.083' +
  'C587.866 464.096 598.023 487.983 608.582 506.809' +
  'C617.792 523.228 625.386 526.75 636.728 530.375' +
  'C654.268 535.982 673.387 515.439 683.474 508.219' +
  'C703.862 493.624 711.1 486 725.54 483.389' +
  'C761.226 476.937 791.189 493.189 794.025 495.506' +
  'C804.279 503.883 807.722 525.696 808.504 534.481' +
  'C810.197 553.492 808.775 576.331 806.203 580.453' +
  'C804.832 582.65 802.609 584.574 799.254 585.628' +
  'C780.287 591.585 755.661 580.484 741.461 581.251' +
  'C736.413 581.523 735.953 583.551 735.434 585.364' +
  'C730.676 601.981 735.922 628.485 738.517 634.69' +
  'C741.041 640.725 742.646 647.078 744.97 653.283' +
  'C746.768 656.374 749.355 659.489 752.446 662.324' +
  'C754.003 663.626 755.537 664.648 760.216 667.251'

function parseCubicSegments(pathStr) {
  const mMatch = pathStr.match(/M\s*([-\d.]+)\s+([-\d.]+)/i)
  const startPt = mMatch
    ? { x: Number(mMatch[1]), y: Number(mMatch[2]) }
    : { x: 0, y: 0 }
  const segs = []
  pathStr.replace(/C([^MC]*)/gi, (_, rawArgs) => {
    const n = rawArgs.trim().split(/[\s,]+/).map(Number)
    if (n.length >= 6) {
      segs.push({
        cp1: { x: n[0], y: n[1] },
        cp2: { x: n[2], y: n[3] },
        end: { x: n[4], y: n[5] },
      })
    }
    return ''
  })
  return { startPt, segs }
}

function serializeCubics(segs) {
  return segs
    .map(
      (s) =>
        `C${fmt(s.cp1.x)} ${fmt(s.cp1.y)} ${fmt(s.cp2.x)} ${fmt(s.cp2.y)} ${fmt(s.end.x)} ${fmt(s.end.y)}`
    )
    .join('')
}

function lerpPt(a, b, t) {
  return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t }
}

function splitCubicAt(p0, cp1, cp2, p3, t) {
  const q0 = lerpPt(p0, cp1, t)
  const q1 = lerpPt(cp1, cp2, t)
  const q2 = lerpPt(cp2, p3, t)
  const r0 = lerpPt(q0, q1, t)
  const r1 = lerpPt(q1, q2, t)
  const s = lerpPt(r0, r1, t)
  return [
    { cp1: q0, cp2: r0, end: s },
    { start: s, cp1: r1, cp2: q2, end: p3 },
  ]
}

/**
 * Splits a single target cubic curve into N contiguous sub-cubics matching
 * proportional arc-length weights so morphing from a tangled N-segment knot
 * collapses cleanly onto a single smooth S-curve.
 */
export function buildUntangledCubics(p0, cp1, cp2, p3, weights) {
  const n = weights.length
  if (n === 0) return []
  const totalW = weights.reduce((acc, w) => acc + w, 0) || n
  let acc = 0
  let curStart = p0
  let curCp1 = cp1
  let curCp2 = cp2
  const out = []

  for (let i = 0; i < n - 1; i += 1) {
    const step = weights[i]
    const remaining = totalW - acc
    const localT = Math.min(0.999, Math.max(0.001, step / Math.max(1e-6, remaining)))
    const [left, right] = splitCubicAt(curStart, curCp1, curCp2, p3, localT)
    out.push(left)
    acc += step
    curStart = right.start
    curCp1 = right.cp1
    curCp2 = right.cp2
  }
  out.push({ cp1: curCp1, cp2: curCp2, end: p3 })
  return out
}

const CONTACT_PARSED_RAW = parseCubicSegments(CONTACT_RAW_KNOT_PATH)

/**
 * Computes per-handle tail flexibility weights covering only the trailing ~3cm
 * (~115px) of the loose thread end so dragging/waving keeps upper circles still.
 */
function computeTailFlexWeights(startPt, segs, maxFlexPx) {
  const n = segs.length
  const segLens = []
  let totalLen = 0
  let prev = startPt
  for (let i = 0; i < n; i += 1) {
    const curr = segs[i].end
    const d = Math.max(2, Math.hypot(curr.x - prev.x, curr.y - prev.y))
    segLens.push(d)
    totalLen += d
    prev = curr
  }

  const smoothstep = (v) => v * v * (3 - 2 * v)
  const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v)
  const flexSpan = Math.min(maxFlexPx, totalLen * 0.16)

  const weights = []
  let acc = 0
  for (let i = 0; i < n; i += 1) {
    const len = segLens[i]
    const s1 = clamp01(1 - (totalLen - (acc + len * 0.25)) / flexSpan)
    const s2 = clamp01(1 - (totalLen - (acc + len * 0.72)) / flexSpan)
    const sEnd = clamp01(1 - (totalLen - (acc + len)) / flexSpan)
    weights.push({
      w1: smoothstep(s1),
      w2: smoothstep(s2),
      wEnd: smoothstep(sEnd),
    })
    acc += len
  }

  return { segLens, weights }
}

/**
 * Morphs the tangled Contact knot smoothly into its single hanging S-curve
 * while restricting interactive pull + ambient wave strictly to the last ~3cm tail.
 */
export function buildMorphedContactPath({
  startPt,
  tangledSegs,
  untangledSegs,
  tailWeights,
  staticPrefixCmd,
  flexStartIdx = 0,
  untangleT,
  pullDx = 0,
  pullDy = 0,
  waveDx = 0,
  waveDy = 0,
}) {
  const n = tangledSegs.length
  if (n === 0 || untangledSegs.length !== n) return { d: '', handlePt: startPt }

  const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v)
  const smoothstep = (v) => v * v * (3 - 2 * v)
  const t = clamp01(untangleT)

  const spread = 0.24
  const startFrom = t === 0 && staticPrefixCmd ? flexStartIdx : 0
  let d =
    startFrom > 0 ? staticPrefixCmd : `M${fmt(startPt.x)} ${fmt(startPt.y)}`
  let lastEnd = startFrom > 0 ? tangledSegs[startFrom - 1].end : startPt

  for (let i = startFrom; i < n; i += 1) {
    const tang = tangledSegs[i]
    const unt = untangledSegs[i]
    const tw = tailWeights[i] ?? { w1: 0, w2: 0, wEnd: 0 }

    const fracCurr = (i + 1) / n
    const fracPrev = i / n
    const tOut = smoothstep(clamp01(t * (1 + spread) - (1 - fracPrev) * spread))
    const tIn = smoothstep(clamp01(t * (1 + spread) - (1 - fracCurr) * spread))

    const cp1 = t > 0 ? lerpPt(tang.cp1, unt.cp1, tOut) : { x: tang.cp1.x, y: tang.cp1.y }
    const cp2 = t > 0 ? lerpPt(tang.cp2, unt.cp2, tIn) : { x: tang.cp2.x, y: tang.cp2.y }
    const end = t > 0 ? lerpPt(tang.end, unt.end, tIn) : { x: tang.end.x, y: tang.end.y }

    // Only the trailing ~3cm tail moves with pull & ambient wave while loops stay anchored.
    const dxTail = pullDx + waveDx
    const dyTail = pullDy + waveDy
    cp1.x += dxTail * tw.w1
    cp1.y += dyTail * tw.w1
    cp2.x += dxTail * tw.w2
    cp2.y += dyTail * tw.w2
    end.x += dxTail * tw.wEnd
    end.y += dyTail * tw.wEnd

    d += `C${fmt(cp1.x)} ${fmt(cp1.y)} ${fmt(cp2.x)} ${fmt(cp2.y)} ${fmt(end.x)} ${fmt(end.y)}`
    lastEnd = end
  }

  return { d, handlePt: lastEnd }
}

function buildCleanedKnotAnchors(rawSegs) {
  const out = []
  const loopSegs = rawSegs.slice(11, 156)
  for (let i = 0; i < loopSegs.length; i += 1) {
    const pt = loopSegs[i].end
    if (out.length === 0) {
      out.push({ x: pt.x, y: pt.y })
      continue
    }
    const prev = out[out.length - 1]
    const dist = Math.hypot(pt.x - prev.x, pt.y - prev.y)
    // Merge tight pinch/corner pairs (< 25px) into their smooth midpoint
    if (dist < 25) {
      out[out.length - 1] = { x: (prev.x + pt.x) * 0.5, y: (prev.y + pt.y) * 0.5 }
    } else {
      out.push({ x: pt.x, y: pt.y })
    }
  }
  return out
}

const CONTACT_CLEAN_LOOP_ANCHORS = buildCleanedKnotAnchors(CONTACT_PARSED_RAW.segs)

/**
 * Builds the continuous ScrollThread path segment + interactive morph data
 * for the Contact section (`#contact`), using a unified Catmull-Rom spline
 * so entry, loops, and the exposed bottom tail have silky G1 continuity.
 */
export function buildContactSegment({
  seamX,
  seamY,
  topY,
  width,
  height,
  stageRect,
  parentLeft,
  parentTop,
  isDesktop,
}) {
  const entryY = seamY ?? topY - 2
  const startPt = { x: seamX, y: entryY }

  let allPts
  let untangleControl
  let flexSpanPx

  if (isDesktop) {
    const scale = Math.min((width - seamX - 24) / 924, Math.max(380, height - 110) / 720)
    const mapX = (x) => seamX + (x - 1) * scale
    const mapY = (y) => entryY + (y - 1) * scale

    const entryPts = [
      startPt,
      { x: mapX(58), y: mapY(84) },
      { x: mapX(190), y: mapY(118) },
      { x: mapX(405), y: mapY(125) },
      { x: mapX(585), y: mapY(146) },
    ]
    const loopPts = CONTACT_CLEAN_LOOP_ANCHORS.map((p) => ({ x: mapX(p.x), y: mapY(p.y) }))
    const tailPts = [
      { x: mapX(746), y: mapY(662) },
      { x: mapX(754), y: mapY(684) },
      { x: mapX(762), y: mapY(704) },
    ]
    allPts = [...entryPts, ...loopPts, ...tailPts]

    const tailPt = allPts[allPts.length - 1]
    flexSpanPx = Math.max(96, Math.min(132, 118 * scale))
    untangleControl = {
      cp1: { x: seamX + (tailPt.x - seamX) * 0.34, y: entryY + (tailPt.y - entryY) * 0.42 },
      cp2: { x: tailPt.x + 76 * scale, y: tailPt.y - (tailPt.y - entryY) * 0.34 },
    }
  } else {
    const box = stageRect
      ? {
          left: stageRect.left - parentLeft,
          top: stageRect.top - parentTop,
          width: stageRect.width,
          height: stageRect.height,
        }
      : {
          left: 20,
          top: topY + height * 0.42,
          width: width - 40,
          height: Math.max(320, height * 0.52),
        }

    const fitScale = Math.min((box.width - 32) / 360, Math.max(240, box.height - 64) / 605)
    const cx = box.left + box.width * 0.5
    const knotTopY = box.top + 24

    const mapX = (x) => Math.max(16, Math.min(width - 16, cx + (x - 752) * fitScale))
    const mapY = (y) => knotTopY + (y - 126) * fitScale

    const gutterX = width - 20
    const yTopCurve = Math.min(topY + 84, box.top - 96)
    const yMidCurve = Math.max(yTopCurve + 52, (yTopCurve + (box.top - 8)) * 0.5)
    const yLowCurve = Math.max(yMidCurve + 44, box.top - 6)

    // Skip first 2 upper-left loop anchors so the right-gutter curve flows directly downward into loop peak
    const loopPts = CONTACT_CLEAN_LOOP_ANCHORS.slice(2).map((p) => ({
      x: mapX(p.x),
      y: mapY(p.y),
    }))
    const entryPts = [
      startPt,
      { x: seamX + (gutterX - seamX) * 0.7, y: entryY + (yTopCurve - entryY) * 0.75 },
      { x: gutterX, y: yMidCurve },
      { x: gutterX - 8, y: yLowCurve },
      { x: mapX(740), y: mapY(196) },
    ]
    const tailPts = [
      { x: mapX(746), y: mapY(662) },
      { x: mapX(754), y: mapY(684) },
      { x: mapX(762), y: mapY(704) },
    ]
    allPts = [...entryPts, ...loopPts, ...tailPts]

    const tailPt = allPts[allPts.length - 1]
    flexSpanPx = Math.max(68, Math.min(108, 118 * fitScale))
    untangleControl = {
      cp1: { x: seamX + (tailPt.x - seamX) * 0.28, y: entryY + (tailPt.y - entryY) * 0.46 },
      cp2: { x: tailPt.x + 46 * fitScale, y: tailPt.y - (tailPt.y - entryY) * 0.32 },
    }
  }

  const smoothCmds = catmullRomSegments(allPts, true, true)
  const tangledSegs = parseCubicSegments(`M${fmt(startPt.x)} ${fmt(startPt.y)}${smoothCmds}`).segs

  const tailPt = tangledSegs[tangledSegs.length - 1]?.end ?? startPt
  const toLocalPt = (pt) => ({ x: pt.x, y: pt.y - topY })
  const localStartPt = toLocalPt(startPt)
  const localTailPt = toLocalPt(tailPt)
  const localSegs = tangledSegs.map((s) => ({
    cp1: toLocalPt(s.cp1),
    cp2: toLocalPt(s.cp2),
    end: toLocalPt(s.end),
  }))

  const { segLens, weights: tailWeights } = computeTailFlexWeights(
    localStartPt,
    localSegs,
    flexSpanPx
  )
  const foundFlex = tailWeights.findIndex(
    (w) => w.w1 > 0.001 || w.w2 > 0.001 || w.wEnd > 0.001
  )
  const flexStartIdx = foundFlex >= 0 ? foundFlex : localSegs.length
  const staticPrefixCmd =
    `M${fmt(localStartPt.x)} ${fmt(localStartPt.y)}` +
    serializeCubics(localSegs.slice(0, flexStartIdx))

  const untangledLocalSegs = buildUntangledCubics(
    localStartPt,
    toLocalPt(untangleControl.cp1),
    toLocalPt(untangleControl.cp2),
    localTailPt,
    segLens
  )

  return {
    cmds: serializeCubics(tangledSegs),
    bottomX: tailPt.x,
    bottomY: tailPt.y,
    contactMeta: {
      localStartPt,
      localTailPt,
      localSegs,
      untangledLocalSegs,
      tailWeights,
      flexStartIdx,
      staticPrefixCmd,
    },
  }
}
