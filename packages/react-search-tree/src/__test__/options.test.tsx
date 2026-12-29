import { fireEvent, render, screen } from '@testing-library/react';
import SearchTree from '../';

const options = () => [
  { key: 1, label: 'Fruit', children: [{ key: 2, label: 'Apple' }] },
  { key: 3, label: 'Bread' },
];
const open = (container: Element) => fireEvent.click(container.querySelector('.w-search-tree-inner')!);
// The tree keeps a hidden node in the document
const visible = (text: string) => {
  const node = screen.queryByText(text);
  return !!node && !node.closest('li[style*="display: none"]');
};

describe('<SearchTree /> options', () => {
  it('Should show options that load later', () => {
    const { container, rerender } = render(<SearchTree options={[]} />);
    open(container);
    rerender(<SearchTree options={options()} />);
    expect(visible('Apple')).toBe(true);
    expect(visible('Bread')).toBe(true);
  });

  it('Should keep the search when the options change', () => {
    const { container, rerender } = render(<SearchTree options={options()} />);
    open(container);
    fireEvent.change(container.querySelector('input')!, { target: { value: 'App' } });
    expect(visible('Bread')).toBe(false);
    rerender(<SearchTree options={options()} />);
    expect(visible('Apple')).toBe(true);
    expect(visible('Bread')).toBe(false);
  });

  it('Should show emptyOption only when there is no option', () => {
    const { container } = render(<SearchTree emptyOption="Nothing here" options={options()} />);
    open(container);
    expect(visible('Bread')).toBe(true);
    expect(visible('Nothing here')).toBe(false);
    fireEvent.change(container.querySelector('input')!, { target: { value: 'xyz' } });
    expect(visible('Bread')).toBe(false);
    expect(visible('Nothing here')).toBe(true);
  });

  it('Should show emptyOption without options', () => {
    const { container } = render(<SearchTree emptyOption="Nothing here" />);
    open(container);
    expect(visible('Nothing here')).toBe(true);
  });
});
