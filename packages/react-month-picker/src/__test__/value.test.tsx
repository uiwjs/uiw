import { fireEvent, render, screen } from '@testing-library/react';
import MonthPicker, { MonthPickerProps } from '../';

const open = (props: MonthPickerProps) => {
  const view = render(<MonthPicker placeholder="month" {...props} />);
  fireEvent.focus(screen.getByPlaceholderText('month'));
  return view;
};
const caption = () => document.querySelector('.w-datepicker-caption')!.textContent;

describe('<MonthPicker /> with a value', () => {
  it.each([
    ['2019/04', undefined],
    ['2019-04', 'YYYY-MM'],
    ['2019年04月', 'YYYY年MM月'],
    [new Date(2019, 3, 12), undefined],
  ])('Should open the panel on the month of %s', (value, format) => {
    open({ value, ...(format && { format }) });
    expect(caption()).toBe('四月2019');
  });

  it('Should select a month of the same year', () => {
    const onChange = jest.fn();
    open({ value: '2019/04', onChange });
    fireEvent.click(screen.getByText('六月'));
    expect(onChange).toHaveBeenCalledWith(new Date(2019, 5, 1), '2019/06');
  });

  it('Should follow the value', () => {
    const { rerender } = open({ value: '2019/04' });
    rerender(<MonthPicker placeholder="month" value="2021/05" />);
    expect(caption()).toBe('五月2021');
  });

  it.each(['', 'soon'])('Should open the panel on the current month for the text "%s"', (value) => {
    open({ value });
    expect(caption()).toContain(`${new Date().getFullYear()}`);
  });
});
