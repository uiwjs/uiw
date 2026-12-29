import React from 'react';
import TestRenderer, { act } from 'react-test-renderer';
import MonthPicker from '../';
import { DatePickerCaption } from '@uiw/react-date-picker';
import { DatePickerMonth } from '@uiw/react-date-picker';
import { DatePickerYear } from '@uiw/react-date-picker';

describe('<MonthPicker />', () => {
  it('Should format the month value', () => {
    const onChange = jest.fn();
    let component!: TestRenderer.ReactTestRenderer;
    act(() => {
      component = TestRenderer.create(
        <MonthPicker
          value={new Date(2023, 5, 1)}
          onChange={onChange}
          popoverProps={{ isOpen: true, usePortal: false }}
        />,
      );
    });
    expect(component.root.findByType('input').props.value).toBe('2023/06');
    const close = component.root.findAllByType('button');
    if (close[0]) {
      act(() => close[0].props.onClick());
      expect(onChange).toHaveBeenCalled();
    }
  });

  it('Should close when disabled', () => {
    let component!: TestRenderer.ReactTestRenderer;
    act(() => {
      component = TestRenderer.create(<MonthPicker disabled value="2023/01" allowClear={false} />);
    });
    expect(component.root.findByType('input').props.disabled).toBe(true);
  });

  it('Should select month, year and paging from the panel', () => {
    const onChange = jest.fn();
    let component!: TestRenderer.ReactTestRenderer;
    act(() => {
      component = TestRenderer.create(
        <MonthPicker
          value={new Date(2023, 5, 1)}
          onChange={onChange}
          popoverProps={{ isOpen: true, usePortal: false }}
        />,
      );
    });
    act(() => component.root.findByType(DatePickerMonth).props.onSelected(2));
    expect(onChange).toHaveBeenCalled();
    act(() => component.root.findByType(DatePickerCaption).props.onSelected('year'));
    act(() => component.root.findByType(DatePickerYear).props.onSelected(2022));
    act(() => component.root.findByType(DatePickerCaption).props.onSelected('next'));
    act(() => component.root.findByType(DatePickerCaption).props.onSelected('prev'));
  });
});
