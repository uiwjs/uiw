import React from 'react';
import TestRenderer, { act } from 'react-test-renderer';
import Radio from '../Radio';
import RadioGroup from '../RadioGroup';

describe('<RadioGroup />', () => {
  it('Should output a RadioGroup', () => {
    const component = TestRenderer.create(
      <RadioGroup name="other" value="人妖">
        <Radio value="人妖" disabled>
          人妖
        </Radio>
        <Radio value="未知">未知</Radio>
        text
      </RadioGroup>,
    );
    let json = component.toJSON();
    if (json && !Array.isArray(json)) {
      expect(json.type).toBe('div');
      expect(json.props.className).toBe('w-radio-group');
      if (json.children) {
        expect(json.children.length).toBe(1);
      }
    }
    expect(component.root.props.value).toBe('人妖');
  });

  it('Should change the selected radio', () => {
    const onChange = jest.fn();
    let component!: TestRenderer.ReactTestRenderer;
    act(() => {
      component = TestRenderer.create(
        <RadioGroup name="kind" value="a" onChange={onChange}>
          <Radio value="a">A</Radio>
          <Radio value="b">B</Radio>
        </RadioGroup>,
      );
    });
    act(() =>
      component.root.findAllByType('input')[1].props.onChange({ target: { checked: true }, persist: () => {} }),
    );
    expect(onChange).toHaveBeenCalled();
  });
});
