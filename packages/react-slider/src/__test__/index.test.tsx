import React from 'react';
import TestRenderer, { act } from 'react-test-renderer';
import Slider from '../';

const create = (element: React.ReactElement) => {
  let component!: TestRenderer.ReactTestRenderer;
  act(() => {
    component = TestRenderer.create(element);
  });
  return component;
};

describe('<Slider />', () => {
  it('Should show the label of a mark', () => {
    const marks = { 100: { style: { color: 'red' }, label: 'Max' } };
    const component = create(<Slider min={0} max={100} step={50} value={0} dots marks={marks} />);
    const getMark = () => component.root.findByProps({ style: marks[100].style });
    expect(getMark().children.join('').trim()).toBe('Max');
    expect(marks[100].label).toBe('Max');

    act(() => component.update(<Slider min={0} max={100} step={50} value={50} dots marks={marks} />));
    expect(getMark().children.join('').trim()).toBe('Max');
  });
});
