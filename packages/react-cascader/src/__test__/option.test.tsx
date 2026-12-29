import { fireEvent, render, screen } from '@testing-library/react';
import Cascader, { CascaderProps } from '../';

const option = [{ value: 1, label: 'Fruit', children: [{ value: 2, label: 'Apple' }] }];
const value = [1, 2];
const create = (props: Partial<CascaderProps>) => {
  const { container, rerender } = render(<Cascader expandTrigger="click" {...props} />);
  rerender(<Cascader expandTrigger="click" {...props} option={option} />);
  return container.querySelector('input')!;
};

describe('<Cascader /> with an option that loads later', () => {
  it('Should show the labels of the value', () => {
    expect(create({ value }).value).toBe('Fruit / Apple');
  });

  it('Should search in the option', () => {
    const input = create({ onSearch: true });
    fireEvent.change(input, { target: { value: 'App' } });
    expect(screen.queryByText('Fruit / Apple')).not.toBeNull();
  });
});
