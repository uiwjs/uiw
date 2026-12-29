import React from 'react';
import TestRenderer, { act } from 'react-test-renderer';
import Drawer from '../';

describe('<Drawer />', () => {
  it('Should render title, body and footer', () => {
    const onClose = jest.fn();
    let component!: TestRenderer.ReactTestRenderer;
    act(() => {
      component = TestRenderer.create(
        <Drawer
          isOpen
          usePortal={false}
          title="抽屉"
          icon="user"
          footer="底部"
          placement="left"
          size={200}
          onClose={onClose}
        >
          内容
        </Drawer>,
      );
    });
    expect(component.root.findByType('h4').children).toEqual(['抽屉']);
    expect(component.root.findByProps({ className: 'w-drawer-body-inner' }).children).toEqual(['内容']);
    act(() => component.root.findByType('button').props.onClick({}));
    expect(onClose).toHaveBeenCalled();
  });

  it('Should use height for top placement', () => {
    let component!: TestRenderer.ReactTestRenderer;
    act(() => {
      component = TestRenderer.create(
        <Drawer isOpen usePortal={false} placement="top" size={120}>
          内容
        </Drawer>,
      );
    });
    const wrapper = component.root.findAll((node) =>
      String(node.props.className || '').includes('w-drawer-wrapper'),
    )[0];
    expect(wrapper.props.style.height).toBe(120);
  });
});
