import React from 'react';
import { createRoot } from 'react-dom/client';
import { act } from 'react-dom/test-utils';
import TestRenderer, { act as rendererAct } from 'react-test-renderer';
import Menu from '../';

describe('<Menu />', () => {
  it('Should render items, divider and submenu', () => {
    let component!: TestRenderer.ReactTestRenderer;
    rendererAct(() => {
      component = TestRenderer.create(
        <Menu theme="dark" bordered inlineCollapsed={false}>
          <Menu.Item text="首页" icon="home" active />
          <Menu.Divider />
          <Menu.Divider title="分组" />
          <Menu.Item text="禁用" disabled />
          plain
          <Menu.SubMenu text="更多">
            <Menu.Item text="子项" />
          </Menu.SubMenu>
        </Menu>,
      );
    });
    const tree = component.toJSON();
    if (tree && !Array.isArray(tree)) {
      expect(tree.props.className).toContain('w-menu-dark');
    }
    expect(component.root.findAllByType('li').length).toBeGreaterThan(3);
  });

  it('Should render a collapsed submenu', () => {
    let component!: TestRenderer.ReactTestRenderer;
    rendererAct(() => {
      component = TestRenderer.create(
        <Menu inlineCollapsed>
          <Menu.SubMenu text="更多" collapse>
            <Menu.Item text="子项" />
          </Menu.SubMenu>
        </Menu>,
      );
    });
    expect(component.root.findByType('ul').props.className).toContain('w-menu-inline-collapsed');
  });

  it('Should open an inline submenu', () => {
    const container = document.createElement('div');
    document.body.appendChild(container);
    const root = createRoot(container);
    act(() => {
      root.render(
        <Menu>
          <Menu.SubMenu text="更多" overlayProps={{ usePortal: false }}>
            <Menu.Item text="子项" />
          </Menu.SubMenu>
          <Menu.SubMenu text="收起" collapse overlayProps={{ usePortal: false }}>
            <Menu.Item text="弹出" />
          </Menu.SubMenu>
        </Menu>,
      );
    });
    const titles = container.querySelectorAll('.w-menu-subitem-title');
    act(() => {
      (titles[0] as HTMLElement).click();
    });
    act(() => {
      (container.querySelector('.w-menu-item') as HTMLElement)?.click();
    });
    act(() => {
      root.unmount();
    });
    container.remove();
  });
});
