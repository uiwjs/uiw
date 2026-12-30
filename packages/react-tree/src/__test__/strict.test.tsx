import { fireEvent, render, screen } from '@testing-library/react';
import Tree from '../';

const data = [
  {
    label: 'Parent',
    key: 'p',
    children: [
      { label: 'One', key: 1 },
      { label: 'Ten', key: 10 },
    ],
  },
  { label: 'Other', key: 20 },
];

describe('<Tree /> checkStrictly', () => {
  it('Should only select the parent when all of its children are selected', () => {
    const onSelected = jest.fn();
    render(<Tree data={data} multiple checkStrictly defaultExpandAll onSelected={onSelected} />);
    fireEvent.click(screen.getByText('Other'));
    fireEvent.click(screen.getByText('Ten'));
    expect(onSelected.mock.lastCall[0]).toEqual([20, 10]);

    fireEvent.click(screen.getByText('One'));
    expect(onSelected.mock.lastCall[0]).toEqual([20, 10, 1, 'p']);
  });
});
