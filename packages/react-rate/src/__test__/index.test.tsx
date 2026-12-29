import React from 'react';
import TestRenderer, { act } from 'react-test-renderer';
import Rate from '../';

const starEvent = (left = 0, width = 20, clientX = 18) => ({
  persist: () => {},
  clientX,
  currentTarget: {
    getBoundingClientRect: () => ({ left, width }),
  },
});

describe('<Rate />', () => {
  it('Should render stars and change the value', () => {
    const onChange = jest.fn();
    const onHoverChange = jest.fn();
    let component!: TestRenderer.ReactTestRenderer;
    act(() => {
      component = TestRenderer.create(
        <Rate value={2} color="#f90" onChange={onChange} onHoverChange={onHoverChange} />,
      );
    });
    const stars = component.root.findAll((node) => node.type === 'span' && node.props.onClick);
    expect(stars).toHaveLength(5);
    act(() => stars[3].props.onMouseMove(starEvent()));
    expect(onHoverChange).toHaveBeenCalledWith(4);
    act(() => stars[3].props.onClick(starEvent()));
    expect(onChange).toHaveBeenCalledWith(4);
    act(() => component.root.findByType('div').props.onMouseLeave());
  });

  it('Should support half values and ignore clicks when readOnly', () => {
    const onChange = jest.fn();
    let component!: TestRenderer.ReactTestRenderer;
    act(() => {
      component = TestRenderer.create(<Rate value={1.5} allowHalf count={3} character="♥" />);
    });
    const stars = component.root.findAll((node) => node.type === 'span' && node.props.onClick);
    act(() => stars[1].props.onClick(starEvent(0, 20, 2)));
    act(() => component.update(<Rate readOnly disabled onChange={onChange} />));
    expect(component.root.findByType('div').props.className).toContain('disabled');
    expect(component.root.findAll((node) => node.type === 'span' && node.props.onClick)).toHaveLength(0);
  });
});
