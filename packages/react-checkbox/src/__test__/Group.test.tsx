import React from 'react';
import TestRenderer, { act } from 'react-test-renderer';
import Checkbox from '../';

const create = (element: React.ReactElement) => {
  let component!: TestRenderer.ReactTestRenderer;
  act(() => {
    component = TestRenderer.create(element);
  });
  return component;
};

const check = (component: TestRenderer.ReactTestRenderer, index: number, checked = true) => {
  const evn = { target: { type: 'checkbox', checked }, persist: () => {} };
  act(() => component.root.findAllByType('input')[index].props.onChange(evn));
};

describe('<Checkbox.Group />', () => {
  it('Should not change the value of the caller', () => {
    const value = ['a'];
    const onChange = jest.fn();
    const component = create(
      <Checkbox.Group value={value} onChange={onChange}>
        <Checkbox value="a">A</Checkbox>
        <Checkbox value="b">B</Checkbox>
      </Checkbox.Group>,
    );
    check(component, 1);
    expect(onChange.mock.calls[0][1]).toEqual(['a', 'b']);
    expect(value).toEqual(['a']);
    check(component, 0, false);
    expect(onChange.mock.calls[1][1]).toEqual(['b']);
  });

  it('Should render again when the values are put in a state', () => {
    const Demo = () => {
      const [value, setValue] = React.useState<(string | number)[]>(['a']);
      return (
        <div>
          <Checkbox.Group value={value} onChange={(_, values) => setValue(values)}>
            <Checkbox value="a">A</Checkbox>
            <Checkbox value="b">B</Checkbox>
            text
          </Checkbox.Group>
          <p>{value.join()}</p>
        </div>
      );
    };
    const component = create(<Demo />);
    check(component, 1);
    expect(component.root.findByType('p').children).toEqual(['a,b']);
  });
});
