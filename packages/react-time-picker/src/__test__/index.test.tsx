import React from 'react';
import TestRenderer, { act } from 'react-test-renderer';
import TimePicker, { TimePickerTime } from '../';
import TimePickerPanel from '../Panel';

describe('<TimePicker />', () => {
  it('Should format the time value', () => {
    const onChange = jest.fn();
    let component!: TestRenderer.ReactTestRenderer;
    act(() => {
      component = TestRenderer.create(
        <TimePicker
          value={new Date(2023, 0, 1, 8, 9, 10)}
          onChange={onChange}
          popoverProps={{ isOpen: true, usePortal: false }}
        />,
      );
    });
    expect(component.root.findByType('input').props.value).toBe('08:09:10');
    const close = component.root.findAllByType('button');
    if (close[0]) {
      act(() => close[0].props.onClick());
      expect(onChange).toHaveBeenCalled();
    }
  });

  it('Should select a time from the panel', () => {
    const onChange = jest.fn();
    let component!: TestRenderer.ReactTestRenderer;
    act(() => {
      component = TestRenderer.create(
        <TimePicker
          value={new Date(2023, 0, 1, 8, 9, 10)}
          onChange={onChange}
          popoverProps={{ isOpen: true, usePortal: false }}
        />,
      );
    });
    act(() =>
      component.root.findByType(TimePickerTime).props.onSelected('Hours', 9, [], new Date(2023, 0, 1, 9, 9, 10)),
    );
    expect(onChange).toHaveBeenCalled();
  });
});

describe('<TimePickerTime />', () => {
  it('Should render hour, minute and second panels', () => {
    let component!: TestRenderer.ReactTestRenderer;
    act(() => {
      component = TestRenderer.create(<TimePickerTime date={new Date(2023, 0, 1, 1, 2, 3)} />);
    });
    expect(component.root.findAllByType('ul')).toHaveLength(3);
    act(() => component.update(<TimePickerTime date={new Date()} precision="hour" />));
    expect(component.root.findAllByType('ul')).toHaveLength(1);
    act(() => component.update(<TimePickerTime date={new Date()} precision="minute" />));
    expect(component.root.findAllByType('ul')).toHaveLength(2);
  });
});

describe('<TimePickerPanel />', () => {
  it('Should select an enabled hour', () => {
    const onSelected = jest.fn();
    let component!: TestRenderer.ReactTestRenderer;
    act(() => {
      component = TestRenderer.create(
        <TimePickerPanel
          date={new Date(2023, 0, 1, 1, 0, 0)}
          type="Hours"
          onSelected={onSelected}
          disabledHours={(num) => num === 0}
          hideDisabled
        />,
      );
    });
    const items = component.root.findAllByType('li');
    act(() => items[0].props.onClick && items[0].props.onClick({}));
    expect(onSelected).toHaveBeenCalled();
  });
});
