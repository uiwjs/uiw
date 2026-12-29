import { fireEvent, render, screen } from '@testing-library/react';
import SearchTree from '../';

it('Should call onSearch of <SearchTree /> when the text changes', () => {
  const onSearch = jest.fn();
  const { container } = render(<SearchTree options={[{ key: 1, label: 'Apple' }]} onSearch={onSearch} />);
  fireEvent.click(container.querySelector('.w-search-tree-inner')!);
  expect(onSearch).not.toHaveBeenCalled();
  fireEvent.change(container.querySelector('input')!, { target: { value: 'App' } });
  expect(onSearch.mock.calls).toEqual([['App']]);
  // Selecting an item clears the text
  fireEvent.click(screen.getByText('Apple'));
  expect(onSearch.mock.calls).toEqual([['App'], ['']]);
});
