import { fireEvent, render } from '@testing-library/react';
import SearchTree from '../';

it('Should not change the value of <SearchTree /> when an item is removed', () => {
  const onChange = jest.fn();
  const [apple, pear] = [
    { key: 1, label: 'Apple' },
    { key: 2, label: 'Pear' },
  ];
  const value = [apple, pear];
  const { container } = render(<SearchTree options={[apple, pear]} value={value} onChange={onChange} />);
  fireEvent.keyDown(container.querySelector('input')!, { keyCode: 8 });
  expect(onChange).toHaveBeenCalledWith(pear, [apple], false);
  expect(value).toEqual([apple, pear]);
});
