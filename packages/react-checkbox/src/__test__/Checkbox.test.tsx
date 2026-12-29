import React from 'react';
import TestRenderer, { act } from 'react-test-renderer';
import Checkbox from '../Checkbox';

describe('<Checkbox />', () => {
  it('Should output a checkbox', () => {
    let component!: TestRenderer.ReactTestRenderer;
    act(() => {
      component = TestRenderer.create(
        <Checkbox indeterminate disabled value="1">
          选项
        </Checkbox>,
      );
    });
    const input = component.root.findByType('input');
    expect(input.props.type).toBe('checkbox');
    expect(input.props.disabled).toBe(true);
    expect(component.root.findByType('label').props.className).toContain('indeterminate');
  });
});
