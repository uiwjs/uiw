import React from 'react';
import TestRenderer, { act } from 'react-test-renderer';
import Alert from '../';

describe('<Alert />', () => {
  it('Should render alert content inside a modal', () => {
    let component!: TestRenderer.ReactTestRenderer;
    act(() => {
      component = TestRenderer.create(
        <Alert isOpen usePortal={false} title="提示">
          内容
        </Alert>,
      );
    });
    const tree = component.toJSON();
    expect(tree).toBeTruthy();
    expect(component.root.findByType(Alert).props.children).toBe('内容');
  });
});
