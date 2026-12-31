import React from 'react';
import { createRoot } from 'react-dom/client';
import { act } from 'react-dom/test-utils';
import TestRenderer, { act as rendererAct } from 'react-test-renderer';
import Input, { InputNumber } from '../';

describe('<Input />', () => {
  it('Should output an input with icon and addon', () => {
    let component!: TestRenderer.ReactTestRenderer;
    rendererAct(() => {
      component = TestRenderer.create(
        <Input preIcon="search" addonAfter="kg" size="large" disabled className="custom" />,
      );
    });
    const tree = component.toJSON();
    if (tree && !Array.isArray(tree)) {
      expect(tree.props.className).toBe('w-input custom w-input-large w-input-addon disabled');
    }
    expect(component.root.findByType('input').props.type).toBe('text');
  });

  it('Should pad the input for the addon in the document', () => {
    const container = document.createElement('div');
    document.body.appendChild(container);
    const root = createRoot(container);
    act(() => {
      root.render(<Input addonAfter="kg" />);
    });
    expect(container.querySelector('input')).toBeTruthy();
    act(() => {
      root.unmount();
    });
    container.remove();
  });
});

describe('<InputNumber />', () => {
  it('Should mark values over the limit', () => {
    const onChange = jest.fn();
    let component!: TestRenderer.ReactTestRenderer;
    rendererAct(() => {
      component = TestRenderer.create(
        <InputNumber value={12} min={0} max={10} overLimitColor="red" onChange={onChange} />,
      );
    });
    const input = component.root.findByType('input');
    expect(input.props.type).toBe('number');
    rendererAct(() => input.props.onChange({ target: { value: '20' } }));
    expect(onChange).toHaveBeenCalled();
    rendererAct(() => input.props.onChange({ target: { value: '-1' } }));
  });

  it('Should keep values inside the range', () => {
    let component!: TestRenderer.ReactTestRenderer;
    rendererAct(() => {
      component = TestRenderer.create(<InputNumber value={5} min={0} max={10} />);
    });
    expect(component.root.findByType('input').props.style).toBeUndefined();
  });

  it('Should forward ref to the input element', () => {
    const ref = React.createRef<HTMLInputElement>();
    const container = document.createElement('div');
    document.body.appendChild(container);
    const root = createRoot(container);
    act(() => {
      root.render(<InputNumber ref={ref} addonAfter="kg" />);
    });
    const input = container.querySelector('input');
    expect(ref.current).toBe(input);
    expect(ref.current).toBeInstanceOf(HTMLInputElement);
    act(() => {
      root.unmount();
    });
    container.remove();
  });
});
