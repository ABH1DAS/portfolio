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
