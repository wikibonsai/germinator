// a pan and zoom view: the drawing's scale, and where its corner sits in the room

import type { Point } from './draw';

export interface View { k: number; x: number; y: number }
export interface Size { width: number; height: number }

const ZOOM: { least: number; most: number } = { least: 0.15, most: 4 };
const FIT_MOST: number = 1.15;
// how much of the drawing stays in the room, however far it is dragged
const KEEP: number = 60;

/** the whole drawing, centred, as large as the room allows */
export function fitView(drawing: Size, room: Size): View {
  const k: number = Math.min(FIT_MOST, room.width / drawing.width, room.height / drawing.height);
  return { k, x: (room.width - drawing.width * k) / 2, y: (room.height - drawing.height * k) / 2 };
}

/** zoomed about a point, which stays where it is */
export function zoomView(view: View, by: number, at: Point): View {
  const k: number = Math.min(ZOOM.most, Math.max(Math.min(ZOOM.least, view.k), view.k * by));
  return { k, x: at.x - (at.x - view.x) * (k / view.k), y: at.y - (at.y - view.y) * (k / view.k) };
}

/** moved, but never out of sight */
export function panView(view: View, dx: number, dy: number, drawing: Size, room: Size): View {
  const hold = (at: number, length: number, space: number): number => Math.min(space - KEEP, Math.max(KEEP - length, at));
  return { k: view.k, x: hold(view.x + dx, drawing.width * view.k, room.width), y: hold(view.y + dy, drawing.height * view.k, room.height) };
}
