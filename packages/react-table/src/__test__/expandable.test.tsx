import { useState } from 'react';
import { fireEvent, render } from '@testing-library/react';
import Table from '../';

const data = [
  { id: 'a', name: 'alice' },
  { id: 'b', name: 'bob' },
];
const onExpand = jest.fn();
const expandable = {
  onExpand,
  expandedRowRender: (record: any) => record.name,
  expandIcon: (expanded: boolean) => <i>{expanded ? '-' : '+'}</i>,
};
const Controlled = () => {
  const [keys, setKeys] = useState<any[]>(['a']);
  return (
    <Table
      rowKey="id"
      columns={[{ title: 'ID', key: 'id' }]}
      data={data}
      expandable={{ ...expandable, expandedRowKeys: keys, onExpandedRowsChange: setKeys }}
    />
  );
};
const getIcons = (container: HTMLElement) => Array.from(container.querySelectorAll('i'));
const getText = (container: HTMLElement) => getIcons(container).map((node) => node.textContent);

describe('<Table expandable />', () => {
  beforeEach(() => onExpand.mockClear());

  it('Should follow expandedRowKeys', () => {
    const { container } = render(<Controlled />);
    expect(getText(container)).toEqual(['-', '+']);

    fireEvent.click(getIcons(container)[0]);
    expect(getText(container)).toEqual(['+', '+']);
    expect(onExpand).toHaveBeenLastCalledWith(false, data[0], 0);

    fireEvent.click(getIcons(container)[1]);
    expect(getText(container)).toEqual(['+', '-']);
    expect(onExpand).toHaveBeenLastCalledWith(true, data[1], 1);
  });

  it.each([
    [{ defaultExpandAllRows: true }, ['-', '-'], ['+', '-']],
    [{ defaultExpandedRowKeys: ['b'] }, ['+', '-'], ['-', '-']],
    [{}, ['+', '+'], ['-', '+']],
  ])('Should start with %j', (options, before, after) => {
    const { container } = render(
      <Table
        rowKey="id"
        columns={[{ title: 'ID', key: 'id' }]}
        data={data}
        expandable={{ ...expandable, ...(options as object) }}
      />,
    );
    expect(getText(container)).toEqual(before);
    fireEvent.click(getIcons(container)[0]);
    expect(getText(container)).toEqual(after);
    expect(onExpand).toHaveBeenLastCalledWith(after[0] === '-', data[0], 0);
  });
});
