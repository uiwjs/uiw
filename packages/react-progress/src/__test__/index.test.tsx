import React from 'react';
import { createRoot } from 'react-dom/client';
import { act } from 'react-dom/test-utils';
import TestRenderer, { act as rendererAct } from 'react-test-renderer';
import Progress from '../';

describe('<Progress />', () => {
  it('Should render a line progress', () => {
    let component!: TestRenderer.ReactTestRenderer;
    rendererAct(() => {
      component = TestRenderer.create(<Progress.Line percent={40} status="active" />);
    });
    const tree = component.toJSON();
    if (tree && !Array.isArray(tree)) {
      expect(tree.props.className).toContain('w-progress-line');
    }
    expect(component.root.findByProps({ className: 'w-progress-text' }).children.join('')).toBe('40%');
  });

  it('Should render success and exception states', () => {
    let success!: TestRenderer.ReactTestRenderer;
    let exception!: TestRenderer.ReactTestRenderer;
    rendererAct(() => {
      success = TestRenderer.create(<Progress.Line percent={100} />);
      exception = TestRenderer.create(<Progress.Line percent={30} status="exception" format={(p) => `${p} done`} />);
    });
    expect(success.root.findByProps({ className: 'w-progress-text' }).findByType('span')).toBeTruthy();
    expect(exception.root.findByProps({ className: 'w-progress-text' }).children.join('')).toBe('30 done');
  });

  it('Should render a circle progress', () => {
    let component!: TestRenderer.ReactTestRenderer;
    rendererAct(() => {
      component = TestRenderer.create(<Progress.Circle percent={80} width={80} showText />);
    });
    expect(component.root.findByType('svg')).toBeTruthy();
    expect(component.root.findByProps({ className: 'w-progress-text' }).children.join('')).toBe('80%');
  });

  it('Should hide circle text and show status icons', () => {
    let hidden!: TestRenderer.ReactTestRenderer;
    let success!: TestRenderer.ReactTestRenderer;
    rendererAct(() => {
      hidden = TestRenderer.create(<Progress.Circle percent={20} showText={false} />);
      success = TestRenderer.create(<Progress.Circle percent={100} status="success" />);
    });
    expect(hidden.root.findAllByProps({ className: 'w-progress-text' })).toHaveLength(0);
    expect(success.root.findByProps({ className: 'w-progress-text' })).toBeTruthy();
  });

  it('Should measure the circle stroke in the document', () => {
    const container = document.createElement('div');
    document.body.appendChild(container);
    const root = createRoot(container);
    act(() => {
      root.render(<Progress.Circle percent={60} status="exception" format={(p) => `${p}%`} />);
    });
    expect(container.querySelector('svg')).toBeTruthy();
    act(() => {
      root.unmount();
    });
    container.remove();
  });
});
