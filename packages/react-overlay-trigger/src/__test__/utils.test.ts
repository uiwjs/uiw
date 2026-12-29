import { getStyle } from '../getStyle';
import getBoundingClientRect from '../util/getBoundingClientRect';
import getOuterSizes from '../util/getOuterSizes';
import getWindowSizes from '../util/getWindowSizes';
import getBordersSize from '../util/getBordersSize';
import getClientRect from '../util/getClientRect';
import getStyleComputedProperty from '../util/getStyleComputedProperty';
import isBrowser from '../util/isBrowser';
import isIE from '../util/isIE';
import contains from '../utils';

const placements = [
  'top',
  'topLeft',
  'topRight',
  'left',
  'leftTop',
  'leftBottom',
  'right',
  'rightTop',
  'rightBottom',
  'bottom',
  'bottomLeft',
  'bottomRight',
] as const;

describe('overlay-trigger utils', () => {
  it('Should measure DOM boxes', () => {
    const element = document.createElement('div');
    element.style.width = '40px';
    element.style.height = '20px';
    element.style.border = '2px solid #000';
    document.body.appendChild(element);
    expect(getBoundingClientRect(element).width).toBeGreaterThanOrEqual(0);
    expect(getBoundingClientRect(document.documentElement).width).toBeGreaterThanOrEqual(0);
    expect(getOuterSizes(element).width).toBeGreaterThanOrEqual(0);
    expect(getWindowSizes(document).width).toBeGreaterThanOrEqual(0);
    expect(getBordersSize(getComputedStyle(element) as any, 'x')).toBeGreaterThanOrEqual(0);
    expect(getBordersSize(getComputedStyle(element) as any, 'y')).toBeGreaterThanOrEqual(0);
    expect(getClientRect({ left: 1, top: 2, width: 3, height: 4 } as DOMRect).right).toBe(4);
    expect(getStyleComputedProperty(element, 'display')).toBeTruthy();
    expect(getStyleComputedProperty(element)).toBeTruthy();
    expect(getStyleComputedProperty(document.createTextNode('x') as any)).toEqual([]);
    expect(isBrowser).toBe(true);
    expect(isIE(10)).toBe(false);
    expect(isIE(11)).toBe(false);
    expect(isIE(9)).toBe(false);
    expect(contains(document.body, element)).toBe(true);
    expect(contains(element, document.body)).toBe(false);
    element.remove();
  });

  it.each(placements)('Should compute overlay style for %s', (placement) => {
    const trigger = document.createElement('button');
    const popup = document.createElement('div');
    trigger.style.position = 'absolute';
    trigger.style.left = '80px';
    trigger.style.top = '80px';
    popup.style.width = '60px';
    popup.style.height = '40px';
    document.body.appendChild(trigger);
    document.body.appendChild(popup);
    const style = getStyle({ trigger, popup, placement, usePortal: true, autoAdjustOverflow: true });
    expect(style.placement).toBeTruthy();
    const noPortal = getStyle({ trigger, popup, placement, usePortal: false, autoAdjustOverflow: false });
    expect(noPortal.left).toBeGreaterThanOrEqual(0);
    trigger.remove();
    popup.remove();
  });

  it('Should return a default style without nodes', () => {
    expect(getStyle({} as any).left).toBe(0);
  });
});
