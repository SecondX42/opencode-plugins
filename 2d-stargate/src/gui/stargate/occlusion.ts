import type { StargateConfig } from "../../config"
import { clamp01 } from "./noise"
import type { Viewport } from "./types"

/**
 * Occlusion by the portal disc. Everything that dips below the disc plane is
 * still in front of the camera unless it also falls inside the disc silhouette;
 * only that intersection is hidden behind the membrane. It is not erased: the
 * emissive art is redrawn there at `film.underOpacity`, so a beam visibly sinks
 * under the translucent disc instead of being painted flat on top of it.
 */

const TAU = Math.PI * 2

export type DiscEllipse = {
  cx: number
  cy: number
  rx: number
  ry: number
}

/** The screen ellipse covered by the membrane, matching `film.spread`. */
export function discEllipse(
  view: Viewport,
  membrane: StargateConfig["film"],
): DiscEllipse {
  const rx = Math.max(0.5, membrane.spread * view.unit)
  return {
    cx: view.cx,
    cy: view.cy,
    rx,
    ry: rx * Math.max(0.02, view.squash),
  }
}

export function insideDisc(ellipse: DiscEllipse, x: number, y: number): boolean {
  const dx = (x - ellipse.cx) / ellipse.rx
  const dy = (y - ellipse.cy) / ellipse.ry
  return dx * dx + dy * dy <= 1
}

/**
 * Light left for a point `height` world units above the disc. Above the plane
 * it is untouched; below it ramps down to `under` over a short band so a head
 * crossing the plane never pops between two brightnesses.
 */
export function throughMembrane(
  height: number,
  under: number,
  band = 0.4,
): number {
  if (height >= 0) return 1
  const depth = Math.min(1, -height / Math.max(0.01, band))
  return 1 - (1 - clamp01(under)) * depth
}

/**
 * Paints something tall that may straddle the disc plane. `paint(scale)` draws
 * the geometry with its base alpha multiplied by `scale`. The lit part is drawn
 * where it is in the open (above the plane, or below it outside the disc), and
 * the part behind the membrane is drawn once more at `film.underOpacity`.
 */
export function paintThroughDisc(
  ctx: CanvasRenderingContext2D,
  view: Viewport,
  membrane: StargateConfig["film"],
  planeY: number,
  straddles: boolean,
  paint: (scale: number) => void,
): void {
  const under = clamp01(membrane.underOpacity)
  if (!straddles || under >= 0.999) {
    paint(1)
    return
  }

  const big = Math.max(view.width, view.height) * 4 + 8
  const ellipse = discEllipse(view, membrane)

  // Above the portal plane: fully lit.
  ctx.save()
  ctx.beginPath()
  ctx.rect(-big, -big, big * 2, planeY + big)
  ctx.clip()
  paint(1)
  ctx.restore()

  // Below the plane but clear of the disc: still in the open, fully lit.
  // The disc is subtracted with the even-odd rule from a rect that fully
  // contains it; a lone reversed ellipse would fill itself instead.
  ctx.save()
  ctx.beginPath()
  ctx.rect(-big, planeY, big * 2, big * 2)
  ctx.clip()
  const open = new Path2D()
  open.rect(-big, -big, big * 2, big * 2)
  open.ellipse(ellipse.cx, ellipse.cy, ellipse.rx, ellipse.ry, 0, 0, TAU)
  ctx.clip(open, "evenodd")
  paint(1)
  ctx.restore()

  // Below the plane and behind the translucent membrane: dimmed.
  ctx.save()
  ctx.beginPath()
  ctx.rect(-big, planeY, big * 2, big * 2)
  ctx.clip()
  ctx.beginPath()
  ctx.ellipse(ellipse.cx, ellipse.cy, ellipse.rx, ellipse.ry, 0, 0, TAU)
  ctx.clip()
  paint(under)
  ctx.restore()
}
