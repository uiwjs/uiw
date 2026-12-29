import { fireEvent, render, screen } from '@testing-library/react';
import MonthPicker from '../';

const open = (now: Date) => {
  jest.useFakeTimers().setSystemTime(now);
  const onChange = jest.fn();
  render(<MonthPicker placeholder="month" onChange={onChange} />);
  fireEvent.focus(screen.getByPlaceholderText('month'));
  return onChange;
};

describe('<MonthPicker /> on a day that the other month does not have', () => {
  afterEach(() => jest.useRealTimers());

  it('Should select the month', () => {
    const onChange = open(new Date(2023, 0, 31));
    fireEvent.click(screen.getByText('二月'));
    expect(onChange).toHaveBeenCalledWith(new Date(2023, 1, 28), '2023/02');
    expect(screen.getByPlaceholderText('month')).toHaveProperty('value', '2023/02');
  });

  it('Should select the year', () => {
    const onChange = open(new Date(2024, 1, 29));
    fireEvent.click(document.querySelector('.w-datepicker-caption .year')!);
    fireEvent.click(screen.getByText('2023'));
    expect(onChange).toHaveBeenCalledWith(new Date(2023, 1, 28), '2023/02');
  });

  it('Should show the next year', () => {
    open(new Date(2024, 1, 29));
    fireEvent.click(document.querySelector('.w-datepicker-caption .next')!);
    expect(document.querySelector('.w-datepicker-caption')!.textContent).toBe('二月2025');
  });
});
