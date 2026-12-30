import { fireEvent, render, screen } from '@testing-library/react';
import Transfer from '../';

const fruits = () => [
  { key: 1, label: 'Apple' },
  { key: 2, label: 'Pear' },
  { key: 3, label: 'Plum' },
];

// The labels in the list on the left, a hidden item has display: none
const leftList = (container: HTMLElement) =>
  Array.from(container.querySelector('.w-transfer-cheked-content')!.querySelectorAll('li'))
    .filter((item) => item.style.display !== 'none')
    .map((item) => item.textContent);

describe('<Transfer /> with options that load later', () => {
  it('Should show the new options', () => {
    const onChange = jest.fn();
    const value = [{ key: 1, label: 'Apple' }];
    const { container, rerender } = render(<Transfer options={[]} value={value} onChange={onChange} />);
    rerender(<Transfer options={fruits()} value={value} onChange={onChange} />);

    expect(leftList(container)).toEqual(['Pear', 'Plum']);
    fireEvent.click(screen.getByText('Pear'));
    fireEvent.click(container.querySelectorAll('.w-transfer-arrow')[0]);
    expect(onChange).toHaveBeenCalledWith('left', [
      { key: 1, label: 'Apple' },
      { key: 2, label: 'Pear' },
    ]);
  });

  it('Should keep the search text when the options change', () => {
    const { container, rerender } = render(<Transfer showSearch options={fruits()} />);
    fireEvent.change(container.querySelectorAll('.w-input-inner')[0], { target: { value: 'P' } });
    rerender(<Transfer showSearch options={[...fruits(), { key: 4, label: 'Cherry' }, { key: 5, label: 'Peach' }]} />);

    expect(leftList(container)).toEqual(['Pear', 'Plum', 'Peach']);
  });
});
