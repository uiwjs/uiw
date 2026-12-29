import React from 'react';
import TestRenderer, { act } from 'react-test-renderer';
import Table from '../';
import { getAllColumnsKeys, getLevelItems, locationFixed } from '../util';

const getCells = (render: (text: any) => any) => {
  let component!: TestRenderer.ReactTestRenderer;
  act(() => {
    component = TestRenderer.create(
      <Table columns={[{ title: 'Name', key: 'name', render }]} data={[{ name: 'alice' }]} />,
      { createNodeMock: () => document.createElement('th') },
    );
  });
  return component.root.findByType('tbody').findAllByType('td');
};
const getText = (render: (text: any) => any) => getCells(render)[0].findByType('span').children.join('');

describe('<Table /> render of a column', () => {
  it('Should show text and numbers', () => {
    expect(getText((text) => text.toUpperCase())).toBe('ALICE');
    expect(getText((text) => text.length)).toBe('5');
    expect(getText(() => 0)).toBe('0');
    expect(getText((text) => [text, '!'])).toBe('alice!');
    expect(getText(() => ({ children: 0 }))).toBe('0');
  });

  it('Should show an empty cell', () => {
    for (const value of ['', null, undefined, false]) {
      expect(getText(() => value)).toBe('');
    }
  });

  it('Should show an element, or an object with the props of the cell', () => {
    expect(getCells((text) => <a>{text}</a>)[0].findByType('a').children).toEqual(['alice']);
    const [cell] = getCells((text) => ({ children: `${text}!`, props: { rowSpan: 2 } }));
    expect(cell.props.rowSpan).toBe(2);
    expect(cell.findByType('span').children).toEqual(['alice!']);
    expect(getText(() => ({ props: { rowSpan: 2 } }))).toBe('alice');
    expect(getCells(() => ({ props: { rowSpan: 0 } }))).toHaveLength(0);
  });
});

describe('<Table /> expandable and nested columns', () => {
  it('Should expand rows and nested tree data', () => {
    const onExpand = jest.fn();
    const onExpandedRowsChange = jest.fn();
    const onCell = jest.fn();
    const onCellHead = jest.fn();
    let component!: TestRenderer.ReactTestRenderer;
    act(() => {
      component = TestRenderer.create(
        <Table
          bordered
          rowKey="id"
          scroll={{ x: 400, y: 200 }}
          onCell={onCell}
          onCellHead={onCellHead}
          columns={[
            {
              title: (col) => <span>{col.key}</span>,
              key: 'group',
              children: [
                { title: 'Name', key: 'name', ellipsis: true, fixed: true },
                { title: 'Age', key: 'age', fixed: 'right' },
              ],
            },
          ]}
          data={[{ id: 1, name: 'alice', age: 18, children: [{ id: 2, name: 'bob', age: 12 }] }]}
          expandable={{
            expandedRowRender: (record) => <div>{record.name}</div>,
            defaultExpandAllRows: true,
            onExpand,
            onExpandedRowsChange,
            rowExpandable: () => true,
          }}
        />,
        { createNodeMock: () => document.createElement('th') },
      );
    });
    const expanders = component.root.findAll((node) => node.props.onClick && node.type === 'div');
    if (expanders[0]) {
      act(() => expanders[0].props.onClick());
    }
    expect(component.root.findAllByType('tr').length).toBeGreaterThan(1);
  });

  it('Should compute nested column helpers', () => {
    const columns = [
      { title: 'A', children: [{ title: 'B', key: 'b', render: () => 'x', ellipsis: true }] },
      { title: 'C' },
    ];
    expect(getLevelItems(columns).header.length).toBeGreaterThan(1);
    expect(getAllColumnsKeys(columns).length).toBeGreaterThan(1);
    expect(locationFixed(false, {}, '00')).toEqual({});
    expect(locationFixed('right', { '00': { right: 8 } as any }, '00')).toEqual({ right: 8 });
    expect(locationFixed('left', { '00': { left: 4 } as any }, '00')).toEqual({ left: 4 });
  });
});
