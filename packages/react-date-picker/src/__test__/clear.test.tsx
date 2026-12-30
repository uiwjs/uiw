import { render } from '@testing-library/react';
import DatePicker from '../';

const getSelected = () => Array.from(document.querySelectorAll('.selected')).map((node) => node.textContent);

describe('<DatePicker /> clear', () => {
  it('Should not keep the selected day when date is cleared', () => {
    const { rerender } = render(<DatePicker date={new Date(2024, 5, 15)} />);
    expect(getSelected()).toEqual(['15']);
    rerender(<DatePicker />);
    expect(getSelected()).toEqual([]);
  });
});
