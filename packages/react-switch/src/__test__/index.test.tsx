import React from 'react';
import TestRenderer, { act } from 'react-test-renderer';
import Switch from '../';

describe('<Switch />', () => {
  it('Should output a switch checkbox', () => {
    const onChange = jest.fn();
    let component!: TestRenderer.ReactTestRenderer;
    act(() => {
      component = TestRenderer.create(<Switch checked onChange={onChange} />);
    });
    const input = component.root.findByType('input');
    expect(input.props.type).toBe('checkbox');
    expect(input.props.checked).toBe(true);
  });
});
