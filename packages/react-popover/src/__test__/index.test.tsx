import React from 'react';
import { createRoot } from 'react-dom/client';
import { act } from 'react-dom/test-utils';
import TestRenderer, { act as rendererAct } from 'react-test-renderer';
import Popover from '../';

describe('<Popover />', () => {
  it('Should render element children', () => {
    let component!: TestRenderer.ReactTestRenderer;
    rendererAct(() => {
      component = TestRenderer.create(
        <Popover content="内容" visibleArrow={false} isOpen usePortal={false}>
          <button>打开</button>
        </Popover>,
      );
    });
    expect(component.root.findByType('button').children).toEqual(['打开']);
  });

  it('Should wrap text children', () => {
    let component!: TestRenderer.ReactTestRenderer;
    rendererAct(() => {
      component = TestRenderer.create(
        <Popover content="内容" isOpen usePortal={false}>
          文本
        </Popover>,
      );
    });
    expect(component.root.findByType('span').children).toEqual(['文本']);
  });
});

describe('<Popover.Confirm />', () => {
  it('Should open from the trigger and confirm', () => {
    const onConfirm = jest.fn();
    const container = document.createElement('div');
    document.body.appendChild(container);
    const root = createRoot(container);
    act(() => {
      root.render(
        <Popover.Confirm title="确认删除？" onConfirm={onConfirm}>
          <button>删除</button>
        </Popover.Confirm>,
      );
    });
    act(() => {
      (container.querySelector('div') as HTMLElement).click();
    });
    const buttons = document.body.querySelectorAll('button');
    expect(buttons.length).toBeGreaterThan(1);
    act(() => {
      (buttons[buttons.length - 1] as HTMLButtonElement).click();
    });
    expect(onConfirm).toHaveBeenCalled();
    act(() => {
      (container.querySelector('div') as HTMLElement).click();
    });
    const cancelButtons = document.body.querySelectorAll('button');
    act(() => {
      (cancelButtons[cancelButtons.length - 2] as HTMLButtonElement).click();
    });
    act(() => {
      root.unmount();
    });
    container.remove();
  });
});
