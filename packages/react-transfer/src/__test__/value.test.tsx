import { fireEvent, render, screen } from '@testing-library/react';
import Transfer from '../';

const options = () => [
  { key: 1, label: 'Apple' },
  { key: 2, label: 'Pear' },
];

describe('<Transfer /> with a value that changes', () => {
  it('Should not return an item that was removed from the value', () => {
    const onChange = jest.fn();
    const props = { options: options(), onChange };
    const { container, rerender } = render(<Transfer {...props} value={[{ key: 1, label: 'Apple' }]} />);
    rerender(<Transfer {...props} value={[]} />);

    fireEvent.click(screen.getByText('Pear'));
    fireEvent.click(container.querySelectorAll('.w-transfer-arrow')[0]);
    expect(onChange).toHaveBeenCalledWith('left', [{ key: 2, label: 'Pear' }]);
  });
});
