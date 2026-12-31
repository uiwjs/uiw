import React from 'react';
import TestRenderer, { act } from 'react-test-renderer';
import BackTop from '../';
import { getScrollPercent, getScrollTop, scrollToAnimate } from '../utils';

describe('<BackTop />', () => {
  it('Should render content and children', () => {
    let component!: TestRenderer.ReactTestRenderer;
    act(() => {
      component = TestRenderer.create(
        <BackTop content="顶部" showBelow={0}>
          {({ percent }) => <span>{percent}</span>}
        </BackTop>,
      );
    });
    expect(component.root.findByType('span').children).toEqual(['0']);
    act(() => component.root.findByType('div').props.onClick());
  });

  it('Should hide when the page is not scrolled', () => {
    let component!: TestRenderer.ReactTestRenderer;
    act(() => {
      component = TestRenderer.create(<BackTop clickable={false}>返回</BackTop>);
    });
    expect(component.root.findByType('div').props.className).toContain('w-back-top-hide');
    act(() => component.root.findByType('div').props.onClick());
  });

  it('Should update after a scroll', () => {
    Object.defineProperty(document.documentElement, 'scrollTop', { value: 200, configurable: true });
    let component!: TestRenderer.ReactTestRenderer;
    act(() => {
      component = TestRenderer.create(<BackTop showBelow={1} offsetTop={0} />);
    });
    act(() => {
      window.dispatchEvent(new Event('scroll'));
    });
    act(() => component.unmount());
  });

  it('Should scroll to the top and call custom onClick with the event', () => {
    jest.useFakeTimers();
    const scrollTo = jest.fn();
    window.scrollTo = scrollTo;
    Object.defineProperty(document.documentElement, 'scrollTop', { value: 200, configurable: true });
    const onClick = jest.fn();
    const event = { type: 'click' } as React.MouseEvent<HTMLDivElement>;
    let component!: TestRenderer.ReactTestRenderer;
    act(() => {
      component = TestRenderer.create(<BackTop onClick={onClick} offsetTop={0} speed={100} />);
    });
    act(() => {
      window.dispatchEvent(new Event('scroll'));
    });
    act(() => {
      component.root.findByType('div').props.onClick(event);
      jest.runAllTimers();
    });
    expect(scrollTo).toHaveBeenCalledWith(0, 0);
    expect(onClick).toHaveBeenCalledWith(event);
    act(() => component.unmount());
    jest.useRealTimers();
  });

  it('Should call custom onClick without scrolling when clickable is false', () => {
    jest.useFakeTimers();
    const scrollTo = jest.fn();
    window.scrollTo = scrollTo;
    const onClick = jest.fn();
    const event = { type: 'click' } as React.MouseEvent<HTMLDivElement>;
    let component!: TestRenderer.ReactTestRenderer;
    act(() => {
      component = TestRenderer.create(<BackTop clickable={false} onClick={onClick} />);
    });
    act(() => {
      component.root.findByType('div').props.onClick(event);
      jest.runAllTimers();
    });
    expect(scrollTo).not.toHaveBeenCalled();
    expect(onClick).toHaveBeenCalledWith(event);
    act(() => component.unmount());
    jest.useRealTimers();
  });
});

describe('back-top utils', () => {
  it('Should read scroll values and animate to the top', () => {
    jest.useFakeTimers();
    window.scrollTo = jest.fn();
    Object.defineProperty(document.documentElement, 'scrollTop', { value: 0, configurable: true });
    expect(getScrollTop()).toBe(0);
    expect(getScrollPercent()).toBe(0);
    Object.defineProperty(document.documentElement, 'scrollTop', { value: 400, configurable: true });
    Object.defineProperty(document.body, 'scrollHeight', { value: 800, configurable: true });
    expect(getScrollPercent(0)).toBeGreaterThanOrEqual(0);
    scrollToAnimate(0, 100, 250);
    jest.runOnlyPendingTimers();
    jest.useRealTimers();
  });
});
