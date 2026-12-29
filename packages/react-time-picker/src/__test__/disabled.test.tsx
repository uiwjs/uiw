import { fireEvent, render, screen } from '@testing-library/react';
import TimePicker, { TimePickerProps } from '../';

// Before 10:00 the first 30 minutes are not available
const disabledMinutes: TimePickerProps['disabledMinutes'] = (minute, type, date) =>
  date!.getHours() < 10 && minute < 30;
const open = (props: TimePickerProps) => {
  const { container } = render(<TimePicker disabledMinutes={disabledMinutes} {...props} />);
  fireEvent.focus(container.querySelector('input')!);
  const items = (index: number) => [...document.querySelectorAll(`.w-timepicker-spinner:nth-child(${index}) li`)];
  return { hour: (num: number) => items(1)[num], minutes: () => items(2) };
};
const disabled = (items: Element[]) => items.filter((item) => item.classList.contains('disabled')).length;

describe('<TimePicker /> with disabledMinutes that uses the date', () => {
  it('Should disable the minutes for the selected hour', () => {
    const { hour, minutes } = open({ value: new Date(2023, 0, 1, 9, 45) });
    expect(disabled(minutes())).toBe(30);
    fireEvent.click(hour(11));
    expect(disabled(minutes())).toBe(0);
    fireEvent.click(hour(8));
    expect(disabled(minutes())).toBe(30);
  });

  it('Should hide the minutes for the selected hour', () => {
    const { hour, minutes } = open({ value: new Date(2023, 0, 1, 9, 45), hideDisabled: true });
    expect(minutes()).toHaveLength(30);
    fireEvent.click(hour(11));
    expect(minutes()).toHaveLength(60);
  });

  it('Should call onChange with every disabled minute once', () => {
    const onChange = jest.fn();
    const { hour, minutes } = open({ value: new Date(2023, 0, 1, 9, 45), onChange });
    fireEvent.click(hour(8));
    fireEvent.click(minutes()[50]);
    expect(onChange.mock.lastCall[4]).toEqual([...Array(30)].map((_, idx) => idx));
  });
});
