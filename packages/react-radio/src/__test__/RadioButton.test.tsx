import React from 'react';
import TestRenderer, { act } from 'react-test-renderer';
import RadioButton from '../RadioButton';

describe('<RadioButton />', () => {
  it('Should toggle the checked state', () => {
    const onChange = jest.fn();
    let component!: TestRenderer.ReactTestRenderer;
    act(() => {
      component = TestRenderer.create(
        <RadioButton value="a" onChange={onChange}>
          按钮
        </RadioButton>,
      );
    });
    const button = component.root.findByType('button');
    expect(button.props.className).toContain('w-btn-light');
    act(() => button.props.onClick({ persist: () => {} }));
    expect(onChange).toHaveBeenCalledWith('a');
    expect(component.root.findByType('button').props.className).toContain('w-btn-primary');
  });

  it('Should follow the checked prop', () => {
    let component!: TestRenderer.ReactTestRenderer;
    act(() => {
      component = TestRenderer.create(<RadioButton value="b" checked disabled />);
    });
    expect(component.root.findByType('button').props.disabled).toBe(true);
    act(() => component.update(<RadioButton value="b" checked={false} />));
    expect(component.root.findByType('button').props.className).toContain('w-btn-light');
  });
});
