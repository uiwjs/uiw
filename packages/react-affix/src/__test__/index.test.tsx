import React from 'react';
import { createRoot } from 'react-dom/client';
import { act } from 'react-dom/test-utils';
import { fireEvent, render } from '@testing-library/react';
import TestRenderer, { act as rendererAct } from 'react-test-renderer';
import Affix from '../';
import { getDefaultTarget, getOffset, getTargetRect } from '../utils';

describe('<Affix />', () => {
  beforeEach(() => jest.useFakeTimers());
  afterEach(() => jest.useRealTimers());

  it('Should render children and bind target events', () => {
    let component!: TestRenderer.ReactTestRenderer;
    rendererAct(() => {
      component = TestRenderer.create(
        <Affix offsetTop={10}>
          <span>固定</span>
        </Affix>,
      );
    });
    rendererAct(() => {
      jest.runOnlyPendingTimers();
    });
    expect(component.root.findByType('span').children).toEqual(['固定']);
    rendererAct(() => component.unmount());
  });

  it('Should update the affixed position from the window', () => {
    const onChange = jest.fn();
    const container = document.createElement('div');
    document.body.appendChild(container);
    const root = createRoot(container);
    act(() => {
      root.render(
        <Affix offsetTop={0} onChange={onChange}>
          <span>固定</span>
        </Affix>,
      );
    });
    act(() => {
      jest.runOnlyPendingTimers();
    });
    const box = container.firstElementChild as HTMLDivElement;
    Object.defineProperty(box, 'offsetParent', { value: document.body, configurable: true });
    box.getBoundingClientRect = () =>
      ({ x: 0, y: -20, left: 0, top: -20, width: 100, height: 20, right: 100, bottom: 0, toJSON: () => {} }) as DOMRect;
    act(() => {
      window.dispatchEvent(new Event('scroll'));
    });
    act(() => {
      root.render(
        <Affix offsetBottom={0} onChange={onChange}>
          <span>底部</span>
        </Affix>,
      );
    });
    act(() => {
      jest.runOnlyPendingTimers();
    });
    const bottomBox = container.firstElementChild as HTMLDivElement;
    Object.defineProperty(bottomBox, 'offsetParent', { value: document.body, configurable: true });
    bottomBox.getBoundingClientRect = () =>
      ({
        x: 0,
        y: window.innerHeight + 20,
        left: 0,
        top: window.innerHeight + 20,
        width: 100,
        height: 20,
        right: 100,
        bottom: window.innerHeight + 40,
        toJSON: () => {},
      }) as DOMRect;
    act(() => {
      window.dispatchEvent(new Event('scroll'));
    });
    act(() => {
      root.unmount();
    });
    container.remove();
  });

  it('Should call onChange with the new state, only when it changes', () => {
    const onChange = jest.fn();
    const { container } = render(<Affix onChange={onChange}>固定</Affix>);
    act(() => {
      jest.runOnlyPendingTimers();
    });
    const box = container.firstElementChild as HTMLDivElement;
    Object.defineProperty(box, 'offsetParent', { value: document.body });
    const scrollTo = (y: number) => {
      box.getBoundingClientRect = () => ({ y, top: y, left: 0, width: 100, height: 20 }) as DOMRect;
      fireEvent.scroll(window);
    };

    scrollTo(50);
    expect(onChange.mock.calls).toEqual([]);
    scrollTo(-10);
    scrollTo(-20);
    expect(onChange.mock.calls).toEqual([[true]]);
    scrollTo(30);
    scrollTo(50);
    expect(onChange.mock.calls).toEqual([[true], [false]]);
  });
});

describe('affix utils', () => {
  it('Should measure offsets against the window', () => {
    const element = document.createElement('div');
    document.body.appendChild(element);
    expect(getDefaultTarget()).toBe(window);
    expect(getTargetRect(window)).toEqual({ top: 0, left: 0, bottom: 0 });
    expect(getTargetRect(element).width).toBeGreaterThanOrEqual(0);
    expect(getOffset(element, window).width).toBe(element.getBoundingClientRect().width);
    expect(getOffset(element, document.body).width).toBeGreaterThanOrEqual(0);
    element.remove();
  });
});
