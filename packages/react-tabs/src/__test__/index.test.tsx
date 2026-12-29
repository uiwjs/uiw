import React from 'react';
import { createRoot } from 'react-dom/client';
import { act } from 'react-dom/test-utils';
import TestRenderer, { act as rendererAct } from 'react-test-renderer';
import Tabs from '../';

describe('<Tabs />', () => {
  it('Should render the active pane and switch tabs', () => {
    const onTabClick = jest.fn();
    let component!: TestRenderer.ReactTestRenderer;
    rendererAct(() => {
      component = TestRenderer.create(
        <Tabs activeKey="1" type="line" onTabClick={onTabClick}>
          <Tabs.Pane key="1" label="一">
            内容一
          </Tabs.Pane>
          <Tabs.Pane key="2" label="二">
            内容二
          </Tabs.Pane>
          <Tabs.Pane key="3" label="三" disabled>
            内容三
          </Tabs.Pane>
        </Tabs>,
      );
    });
    expect(component.root.findByProps({ className: 'w-tabs-pane' }).children).toEqual(['内容一']);
    const items = component.root.findAll((node) => String(node.props.className || '').startsWith('w-tabs-item'));
    rendererAct(() => items[1].props.onClick({}));
    expect(onTabClick).toHaveBeenCalled();
    expect(component.root.findByProps({ className: 'w-tabs-pane' }).children).toEqual(['内容二']);
    expect(items[2].props.onClick).toBeUndefined();
  });

  it('Should measure the nav in the document', () => {
    const container = document.createElement('div');
    document.body.appendChild(container);
    const root = createRoot(container);
    act(() => {
      root.render(
        <Tabs activeKey="1" type="card">
          {Array.from({ length: 12 }).map((_, index) => (
            <Tabs.Pane key={String(index + 1)} label={`标签${index + 1}`}>
              内容{index + 1}
            </Tabs.Pane>
          ))}
        </Tabs>,
      );
    });
    const bar = container.querySelector('.w-tabs-bar') as HTMLDivElement;
    Object.defineProperty(bar, 'clientWidth', { value: 80, configurable: true });
    act(() => {
      bar.dispatchEvent(new Event('scroll'));
    });
    const items = container.querySelectorAll('.w-tabs-item');
    act(() => {
      (items[1] as HTMLElement).click();
    });
    act(() => {
      root.unmount();
    });
    container.remove();
  });
});
