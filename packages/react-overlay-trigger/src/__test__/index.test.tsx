import React from 'react';
import TestRenderer, { act } from 'react-test-renderer';
import OverlayTrigger, { OverlayTriggerProps, OverlayTriggerRef } from '../';

const create = (props: Partial<OverlayTriggerProps>, disabled = false) => {
  const onVisibleChange = jest.fn();
  let component!: TestRenderer.ReactTestRenderer;
  act(() => {
    component = TestRenderer.create(
      <OverlayTrigger trigger="hover" overlay={<div />} onVisibleChange={onVisibleChange} usePortal={false} {...props}>
        <button disabled={disabled} />
      </OverlayTrigger>,
      { createNodeMock: () => document.createElement('button') },
    );
  });
  onVisibleChange.mockClear();
  const evn = { currentTarget: document.createElement('button'), nativeEvent: {} };
  const call = (name: string) => act(() => component.root.findByType('button').props[name](evn));
  return { component, onVisibleChange, enter: () => call('onMouseOver'), leave: () => call('onMouseOut') };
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

describe('<OverlayTrigger /> interactions', () => {
  it('Should toggle from click and focus', () => {
    const onVisibleChange = jest.fn();
    let clicker!: TestRenderer.ReactTestRenderer;
    let focuser!: TestRenderer.ReactTestRenderer;
    act(() => {
      clicker = TestRenderer.create(
        <OverlayTrigger trigger="click" overlay={<div />} onVisibleChange={onVisibleChange} usePortal={false}>
          <button />
        </OverlayTrigger>,
        { createNodeMock: () => document.createElement('button') },
      );
      focuser = TestRenderer.create(
        <OverlayTrigger trigger="focus" overlay={<div />} onVisibleChange={onVisibleChange} usePortal={false}>
          <button />
        </OverlayTrigger>,
        { createNodeMock: () => document.createElement('button') },
      );
    });
    act(() => clicker.root.findByType('button').props.onClick({}));
    act(() => clicker.root.findByType('button').props.onClick({}));
    act(() => focuser.root.findByType('button').props.onFocus({}));
    expect(onVisibleChange).toHaveBeenCalled();
  });

  it('Should expose show and hide from the ref', () => {
    const ref = React.createRef<OverlayTriggerRef>();
    let component!: TestRenderer.ReactTestRenderer;
    act(() => {
      component = TestRenderer.create(
        <OverlayTrigger ref={ref} overlay={<div />} usePortal={false} isOpen>
          <button />
        </OverlayTrigger>,
        { createNodeMock: () => document.createElement('button') },
      );
    });
    act(() => ref.current!.hide());
    act(() => ref.current!.show());
    act(() => {
      window.dispatchEvent(new Event('resize'));
    });
    act(() => component.unmount());
  });
});
