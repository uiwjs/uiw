import React from 'react';
import TestRenderer, { act } from 'react-test-renderer';
import DatePicker from '../';
import { DatePickerCaption } from '../DatePickerCaption';
import { DatePickerMonth } from '../DatePickerMonth';
import { DatePickerYear } from '../DatePickerYear';

const create = (date: Date, props = {}) => {
  let component!: TestRenderer.ReactTestRenderer;
  act(() => {
    component = TestRenderer.create(<DatePicker date={date} {...props} />);
  });
  const caption = () => component.root.findByType(DatePickerCaption).props;
  return { root: component.root, caption, select: (type: string) => act(() => caption().onSelected(type)) };
};

describe('<DatePicker /> with a day that the other month does not have', () => {
  it('Should show the next and the previous month', () => {
    const onPanelChange = jest.fn();
    const { caption, select } = create(new Date(2023, 2, 31), { onPanelChange });
    select('next');
    expect(caption().panelDate).toEqual(new Date(2023, 3, 30));
    expect(onPanelChange).toHaveBeenLastCalledWith(new Date(2023, 3, 30), 'next');

    const other = create(new Date(2023, 2, 31));
    other.select('prev');
    expect(other.caption().panelDate).toEqual(new Date(2023, 1, 28));
  });

  it('Should select the month', () => {
    const date = new Date(2023, 0, 31);
    const onChange = jest.fn();
    const { root, caption, select } = create(date, { onChange });
    select('month');
    act(() => root.findByType(DatePickerMonth).props.onSelected(1));
    expect(caption().panelDate).toEqual(new Date(2023, 1, 28));
    expect(onChange).toHaveBeenCalledWith(new Date(2023, 1, 28));
    expect(date).toEqual(new Date(2023, 0, 31));
  });

  it('Should select the year', () => {
    const onChange = jest.fn();
    const { root, select } = create(new Date(2024, 1, 29), { onChange });
    select('year');
    act(() => root.findByType(DatePickerYear).props.onSelected(2023));
    expect(onChange).toHaveBeenCalledWith(new Date(2023, 1, 28));
  });
});
