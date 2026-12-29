import React from 'react';
import TestRenderer, { act } from 'react-test-renderer';
import DateInput, { DateInputRange } from '../';
import DatePicker from '@uiw/react-date-picker';

describe('<DateInput />', () => {
  it('Should format the selected date', () => {
    const onChange = jest.fn();
    let component!: TestRenderer.ReactTestRenderer;
    act(() => {
      component = TestRenderer.create(
        <DateInput
          value={new Date(2023, 0, 2)}
          onChange={onChange}
          autoClose
          popoverProps={{ isOpen: true, usePortal: false }}
        />,
      );
    });
    expect(component.root.findByType('input').props.value).toBe('2023/01/02');
    const close = component.root.findAll((node) =>
      String(node.props.className || '').includes('w-dateinput-close-btn'),
    );
    if (close[0]) {
      act(() => close[0].props.onClick());
      expect(onChange).toHaveBeenCalledWith(undefined);
    }
  });

  it('Should stay closed when disabled', () => {
    let component!: TestRenderer.ReactTestRenderer;
    act(() => {
      component = TestRenderer.create(
        <DateInput disabled value="2023/01/02" allowClear={false} popoverProps={{ usePortal: false }} />,
      );
    });
    expect(component.root.findByType('input').props.disabled).toBe(true);
  });

  it('Should change the date from the picker', () => {
    const onChange = jest.fn();
    let component!: TestRenderer.ReactTestRenderer;
    act(() => {
      component = TestRenderer.create(
        <DateInput
          value={new Date(2023, 0, 2)}
          onChange={onChange}
          autoClose
          popoverProps={{ isOpen: true, usePortal: false }}
        />,
      );
    });
    act(() => component.root.findByType(DatePicker).props.onChange(new Date(2023, 0, 3)));
    expect(onChange).toHaveBeenCalled();
  });
});

describe('<DateInputRange />', () => {
  it('Should render a date range', () => {
    const onChange = jest.fn();
    let component!: TestRenderer.ReactTestRenderer;
    act(() => {
      component = TestRenderer.create(
        <DateInputRange
          value={[new Date(2023, 0, 1), '2023/01/05']}
          onChange={onChange}
          popoverProps={{ isOpen: true, usePortal: false }}
        />,
      );
    });
    const inputs = component.root.findAllByType('input');
    expect(inputs).toHaveLength(2);
    const pickers = component.root.findAllByType(DatePicker);
    act(() => pickers[0].props.onChange(new Date(2023, 0, 2)));
    act(() => pickers[1].props.onChange(new Date(2023, 0, 6)));
    const close = component.root.findAll((node) => String(node.props.className || '').includes('close-btn'));
    if (close[0]) {
      act(() => close[0].props.onClick());
      expect(onChange).toHaveBeenCalled();
    }
  });
});
