import React from 'react';
import TestRenderer, { act } from 'react-test-renderer';
import OverlayTrigger, { OverlayTriggerProps } from '../';

// The overlay is not needed here, and it measures DOM nodes
jest.mock('@uiw/react-overlay', () => ({ __esModule: true, default: () => null }));

const create = (props: Partial<OverlayTriggerProps>, disabled = false) => {
  const onVisibleChange = jest.fn();
  let component!: TestRenderer.ReactTestRenderer;
  act(() => {
    component = TestRenderer.create(
      <OverlayTrigger trigger="hover" overlay={<div />} onVisibleChange={onVisibleChange} {...props}>
        <button disabled={disabled} />
      </OverlayTrigger>,
      { createNodeMock: () => document.createElement('button') },
    );
  });
  onVisibleChange.mockClear();
  const evn = { currentTarget: document.createElement('button'), nativeEvent: {} };
  const call = (name: string) => act(() => component.root.findByType('button').props[name](evn));
  return { onVisibleChange, enter: () => call('onMouseOver'), leave: () => call('onMouseOut') };
};
const wait = (time: number) => act(() => void jest.advanceTimersByTime(time));

describe('<OverlayTrigger /> with a delay', () => {
  beforeEach(() => jest.useFakeTimers());
  afterEach(() => jest.useRealTimers());

  it.each([{ show: 200, hide: 0 }, 200])('Should show the overlay after the delay %j', (delay) => {
    const { onVisibleChange, enter } = create({ delay });
    enter();
    wait(199);
    expect(onVisibleChange).not.toHaveBeenCalled();
    wait(1);
    expect(onVisibleChange).toHaveBeenCalledWith(true);
  });

  it('Should not show the overlay when the mouse left before', () => {
    const { onVisibleChange, enter, leave } = create({ delay: 200 });
    enter();
    wait(100);
    leave();
    wait(1000);
    expect(onVisibleChange).not.toHaveBeenCalled();
  });

  it.each([0, 200])('Should not show the overlay of a disabled child, the delay is %i', (delay) => {
    const { onVisibleChange, enter } = create({ delay }, true);
    enter();
    wait(1000);
    expect(onVisibleChange).not.toHaveBeenCalled();
  });
});
