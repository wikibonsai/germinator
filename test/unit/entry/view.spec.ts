import { describe, expect, it } from 'vitest';
import type { View } from '../../../src/lib/entry/view';
import { fitView, panView, zoomView } from '../../../src/lib/entry/view';

const room = { width: 400, height: 300 };

describe('view', () => {

  for (const drawing of [{ width: 2000, height: 100 }, { width: 100, height: 5000 }, { width: 50, height: 50 }]) {
    it(`fits ${drawing.width} by ${drawing.height}, centred`, () => {
      const v: View = fitView(drawing, room);
      expect(drawing.width * v.k).toBeLessThanOrEqual(400.01);
      expect(drawing.height * v.k).toBeLessThanOrEqual(300.01);
      expect(v.x * 2 + drawing.width * v.k).toBeCloseTo(400);
    });
  }
  it('zooming keeps its point', () => {
    const v: View = { k: 1, x: 10, y: 20 };
    const z: View = zoomView(v, 2, { x: 110, y: 70 });
    expect((110 - z.x) / z.k).toBeCloseTo(100);
    expect((70 - z.y) / z.k).toBeCloseTo(50);
  });

  it('zoom has ends, and a tiny fit is not snapped up', () => {
    expect(zoomView({ k: 3.9, x: 0, y: 0 }, 9, { x: 0, y: 0 }).k).toBe(4);
    expect(zoomView({ k: 0.2, x: 0, y: 0 }, 0.01, { x: 0, y: 0 }).k).toBe(0.15);
    expect(zoomView({ k: 0.05, x: 0, y: 0 }, 0.5, { x: 0, y: 0 }).k).toBe(0.05);
  });

  it('panning never loses the drawing', () => {
    const v: View = panView({ k: 1, x: 0, y: 0 }, -9999, 9999, { width: 500, height: 500 }, room);
    expect(v).toEqual({ k: 1, x: -440, y: 240 });
  });

});
