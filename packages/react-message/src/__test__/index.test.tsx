import React from 'react';
import { createRoot } from 'react-dom/client';
import { act } from 'react-dom/test-utils';
import TestRenderer, { act as rendererAct } from 'react-test-renderer';
import Message from '../';

describe('<Message />', () => {
  it('Should render a success message with icon', () => {
    let component!: TestRenderer.ReactTestRenderer;
    rendererAct(() => {
      component = TestRenderer.create(<Message type="success" title="成功" description="已保存" showIcon />);
    });
    const tree = component.toJSON();
    if (tree && !Array.isArray(tree)) {
      expect(tree.props.className).toContain('w-message-success');
    }
  });

  it.each(['warning', 'info', 'error'] as const)('Should map the %s icon', (type) => {
    let component!: TestRenderer.ReactTestRenderer;
    rendererAct(() => {
      component = TestRenderer.create(<Message type={type} showIcon description="说明" />);
    });
    expect(
      component.root.findAll((node) => String(node.props.className || '').includes('w-icon')).length,
    ).toBeGreaterThan(0);
  });

  it('Should render the close button', () => {
    const onClose = jest.fn();
    const container = document.createElement('div');
    document.body.appendChild(container);
    const root = createRoot(container);
    act(() => {
      root.render(<Message isCloseButtonShown title="关闭" onClose={onClose} />);
    });
    const button = container.querySelector('button') as HTMLButtonElement;
    expect(button).toBeTruthy();
    act(() => {
      button.click();
    });
    expect(onClose).toHaveBeenCalled();
    act(() => {
      root.unmount();
    });
    container.remove();
  });
});
