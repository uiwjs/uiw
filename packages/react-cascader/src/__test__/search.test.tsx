import { fireEvent, render } from '@testing-library/react';
import Cascader from '../';

const option = [{ value: 1, label: 'Fruit', children: [{ value: 2, label: 'Apple' }] }];

it('Should call the onSearch function of <Cascader /> with the text', () => {
  const onSearch = jest.fn();
  const { container } = render(<Cascader expandTrigger="click" option={option} onSearch={onSearch} />);
  expect(onSearch).not.toHaveBeenCalled();
  fireEvent.change(container.querySelector('input')!, { target: { value: 'App' } });
  expect(onSearch.mock.calls).toEqual([['App']]);
});
