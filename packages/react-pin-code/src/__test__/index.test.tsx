import React from 'react';
import TestRenderer, { act } from 'react-test-renderer';
import PinCode from '../';

const create = (element: React.ReactElement) => {
  let component!: TestRenderer.ReactTestRenderer;
  act(() => {
    component = TestRenderer.create(element);
  });
  return component;
};

const getValues = (component: TestRenderer.ReactTestRenderer) =>
  component.root.findAllByType('input').map((input) => input.props.value);

const type = (component: TestRenderer.ReactTestRenderer, index: number, value: string) => {
  const target = { value };
  act(() => component.root.findAllByType('input')[index].props.onChange({ target, currentTarget: target }));
};

describe('<PinCode />', () => {
  it('Should show a new value', () => {
    const onChange = jest.fn();
    const component = create(<PinCode value={['1', '2']} onChange={onChange} />);
    act(() => component.update(<PinCode value={['5', '6']} onChange={onChange} />));
    expect(getValues(component)).toEqual(['5', '6']);
    expect(onChange).not.toHaveBeenCalled();
  });

  it('Should clear the inputs when the value is reset', () => {
    const Demo = () => {
      const [value, setValue] = React.useState(['', '']);
      return (
        <div>
          <PinCode value={value} onChange={setValue} />
          <button onClick={() => setValue(['', ''])} />
        </div>
      );
    };
    const component = create(<Demo />);
    type(component, 0, '1');
    type(component, 1, '2');
    expect(getValues(component)).toEqual(['1', '2']);
    act(() => component.root.findByType('button').props.onClick());
    expect(getValues(component)).toEqual(['', '']);
  });

  it('Should keep what was typed when the same value is rendered again', () => {
    const component = create(<PinCode value={['', '']} />);
    type(component, 0, '1');
    act(() => component.update(<PinCode value={['', '']} />));
    expect(getValues(component)).toEqual(['1', '']);
  });

  it('Should handle empty input, focus, blur and backspace', () => {
    const onBlur = jest.fn();
    const onFocus = jest.fn();
    const component = create(
      <PinCode value={['1', '']} autoFocus disabled={false} onBlur={onBlur} onFocus={onFocus} />,
    );
    const inputs = component.root.findAllByType('input');
    act(() => inputs[0].props.onFocus({}));
    act(() => inputs[0].props.onBlur({}));
    expect(onFocus).toHaveBeenCalled();
    expect(onBlur).toHaveBeenCalled();
    act(() => inputs[1].props.onKeyDown({ currentTarget: { value: '' }, key: 'Backspace' }));
    type(component, 0, '');
    expect(getValues(component)[0]).toBe('');
  });
});
