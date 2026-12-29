import React from 'react';
import TestRenderer, { act } from 'react-test-renderer';
import Pagination from '../';

const create = (element: React.ReactElement) => {
  let component!: TestRenderer.ReactTestRenderer;
  act(() => {
    component = TestRenderer.create(element);
  });
  return component;
};

const getNext = (component: TestRenderer.ReactTestRenderer) => component.root.findAllByType('li').slice(-1)[0];

describe('<Pagination />', () => {
  it('Should disable the next button without any items', () => {
    const onChange = jest.fn();
    const component = create(<Pagination total={0} onChange={onChange} />);
    expect(getNext(component).props.className).toBe('disabled');
    act(() => getNext(component).props.onClick());
    expect(onChange).not.toHaveBeenCalled();
  });

  it('Should disable the next button on the last page only', () => {
    const onChange = jest.fn();
    const component = create(<Pagination total={20} onChange={onChange} />);
    expect(getNext(component).props.className).toBe('');
    act(() => getNext(component).props.onClick());
    expect(onChange).toHaveBeenCalledWith(2, 20, 10);
    expect(getNext(component).props.className).toBe('disabled');
  });
});
