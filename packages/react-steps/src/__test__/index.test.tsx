import React from 'react';
import TestRenderer, { act } from 'react-test-renderer';
import Steps from '../';

describe('<Steps />', () => {
  it('Should render steps with current status', () => {
    let component!: TestRenderer.ReactTestRenderer;
    act(() => {
      component = TestRenderer.create(
        <Steps current={1}>
          <Steps.Step title="第一步" description="完成" />
          <Steps.Step title="第二步" description="进行中" />
          <Steps.Step title="第三步" />
        </Steps>,
      );
    });
    const tree = component.toJSON();
    if (tree && !Array.isArray(tree)) {
      expect(tree.props.className).toBe('w-steps w-steps-horizontal');
    }
    const items = component.root.findAll((node) => String(node.props.className || '').includes('w-steps-item '));
    expect(items[0].props.className).toContain('w-steps-item-finish');
    expect(items[1].props.className).toContain('w-steps-item-process');
    expect(items[2].props.className).toContain('w-steps-item-wait');
  });

  it('Should render dots, icons and error status', () => {
    let component!: TestRenderer.ReactTestRenderer;
    act(() => {
      component = TestRenderer.create(
        <Steps current={1} status="error" progressDot direction="vertical">
          <Steps.Step title="完成" />
          <Steps.Step title="失败" icon="user" />
          <Steps.Step title="自定义" icon={<span>i</span>} status="success" />
        </Steps>,
      );
    });
    expect(component.root.findByProps({ className: 'w-steps w-steps-vertical w-steps-dot' })).toBeTruthy();
  });
});
