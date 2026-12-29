import React from 'react';
import TestRenderer, { act } from 'react-test-renderer';
import DatePicker from '../';
import { DatePickerCaption } from '../DatePickerCaption';
import { DatePickerDay } from '../DatePickerDay';

describe('<DatePicker />', () => {
  it('Should output a DatePicker', () => {
    const component = TestRenderer.create(<DatePicker date={new Date()} todayButton="今天" />);
    let tree = component.toJSON();
    if (tree && !Array.isArray(tree)) {
      expect(tree.type).toBe('div');
      expect(tree.props.className).toBe('w-datepicker');
      expect(tree.children).toHaveLength(2);
    }
  });

  it('Should output a DatePicker of showTime', () => {
    const component = TestRenderer.create(
      <DatePicker showTime date={new Date('2019-06-30T18:19:20')} todayButton="今天" />,
    );
    let tree = component.toJSON();
    if (tree && !Array.isArray(tree)) {
      expect(tree.type).toBe('div');
      expect(tree.props.className).toBe('w-datepicker');
      expect(tree.children).toHaveLength(3);
      if (tree.children && tree.children[2]) {
        const child = tree.children[2] as any;
        expect(child.props.className).toBe('w-datepicker-time-btn');
        expect(child.children).toEqual(['18:19:20']);
      }
    }
  });

  it('Should select today, a day and a time', () => {
    const onChange = jest.fn();
    let component!: TestRenderer.ReactTestRenderer;
    act(() => {
      component = TestRenderer.create(
        <DatePicker
          date={new Date(2023, 0, 2)}
          today={new Date(2023, 0, 10)}
          todayButton="今天"
          showTime
          onChange={onChange}
        />,
      );
    });
    act(() => component.root.findByType(DatePickerCaption).props.onSelected('today'));
    act(() => component.root.findByType(DatePickerDay).props.onSelectDay(new Date(2023, 0, 3), { day: 3 }));
    expect(onChange).toHaveBeenCalled();
    act(() => component.root.findByProps({ className: 'w-datepicker-time-btn' }).props.onClick());
    const time = component.root.findAll((node) => node.props.onSelected && node.props.date);
    if (time[0]) {
      act(() => time[0].props.onSelected('Hours', 9));
    }
    act(() => component.root.findByType(DatePickerCaption).props.onSelected('time'));
  });
});
