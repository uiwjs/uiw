import React from 'react';
import TestRenderer, { act } from 'react-test-renderer';
import Table from '../';

const getCells = (render: (text: any) => any) => {
  let component!: TestRenderer.ReactTestRenderer;
  act(() => {
    component = TestRenderer.create(
      <Table columns={[{ title: 'Name', key: 'name', render }]} data={[{ name: 'alice' }]} />,
      // The header measures its cells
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
