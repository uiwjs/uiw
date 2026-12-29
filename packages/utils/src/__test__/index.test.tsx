import { getScroll, noop, randomid } from '../';
import * as Utils from '../index';

describe('@uiw/utils', () => {
  it('Should return a random id', () => {
    expect(randomid()).toMatch(/^[a-z0-9]+$/);
  });

  it('Should provide a noop function', () => {
    expect(noop()).toBeUndefined();
    expect(Utils.noop).toBe(noop);
    expect(Utils.getScroll).toBe(getScroll);
    expect(Utils.randomid).toBe(randomid);
  });

  it('Should read window and element scroll values', () => {
    expect(getScroll(window, true)).toBe(window.pageYOffset);
    expect(getScroll(window, false)).toBe(window.pageXOffset);
    const element = document.createElement('div');
    element.scrollTop = 12;
    element.scrollLeft = 8;
    expect(getScroll(element, true)).toBe(12);
    expect(getScroll(element, false)).toBe(8);
  });
});
