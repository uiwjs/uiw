import React from 'react';
import TestRenderer, { act } from 'react-test-renderer';
import { DatePickerDay } from '../DatePickerDay';

const create = (element: React.ReactElement) => {
  let component!: TestRenderer.ReactTestRenderer;
  act(() => {
    component = TestRenderer.create(element);
  });
  return component;
};

describe('<DatePickerDay />', () => {
  it.each([
    [0, 1],
    [1, 2],
    [11, 12],
  ])('Should return the month of a day, getMonth() is %i', (month, expected) => {
    const onSelectDay = jest.fn();
    const date = new Date(2023, month, 15);
    const component = create(<DatePickerDay date={date} panelDate={date} onSelectDay={onSelectDay} />);
    act(() => component.root.find((node) => /selected/.test(node.props.className)).props.onClick());
    expect(onSelectDay).toHaveBeenCalledWith(date, { year: 2023, month: expected, day: 15 });
  });
});
