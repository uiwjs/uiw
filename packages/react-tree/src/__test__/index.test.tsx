import React from 'react';
import TestRenderer, { act } from 'react-test-renderer';
import Tree, { TreeProps } from '../';

const create = (props: TreeProps) => {
  let component!: TestRenderer.ReactTestRenderer;
  act(() => {
    // The transition of the children sets the height of the list
    component = TestRenderer.create(<Tree {...props} />, { createNodeMock: () => document.createElement('ul') });
  });
  const evn = { currentTarget: { className: '' } };
  const click = (className: string, index: number) =>
    act(() => component.root.findAll((node) => node.props.className?.startsWith(className))[index].props.onClick(evn));
  return {
    select: (index: number) => click('w-tree-title', index),
    expand: (index: number) => click('w-tree-switcher', index),
  };
};

describe.each([0, 1])('<Tree /> with a node that has the key %i', (key) => {
  it('Should deselect the node', () => {
    const onSelected = jest.fn();
    const { select } = create({ data: [{ label: 'Node', key }], selectedKeys: [key], onSelected });
    select(0);
    expect(onSelected.mock.calls[0].slice(0, 3)).toEqual([[], key, false]);
    select(0);
    expect(onSelected.mock.calls[1].slice(0, 3)).toEqual([[key], key, true]);
  });

  it('Should close and open the node', () => {
    const onExpand = jest.fn();
    const data = [{ label: 'Node', key, children: [{ label: 'Child', key: 'child' }] }];
    const { expand } = create({ data, openKeys: [key], autoExpandParent: false, onExpand });
    expand(0);
    expand(0);
    expect(onExpand.mock.calls.map((args) => args.slice(0, 2))).toEqual([
      [key, false],
      [key, true],
    ]);
  });

  it('Should select and deselect the children and the parent with checkStrictly', () => {
    const onSelected = jest.fn();
    const data = [{ label: 'Node', key, children: [{ label: 'Child', key: 'child' }] }];
    const { select } = create({ data, multiple: true, checkStrictly: true, onSelected });
    select(0);
    expect(onSelected.mock.calls[0][0]).toEqual([key, 'child']);
    select(1);
    expect(onSelected.mock.calls[1][0]).toEqual([]);
    select(1);
    expect(onSelected.mock.calls[2][0]).toEqual(['child', key]);
    select(0);
    expect(onSelected.mock.calls[3][0]).toEqual([]);
  });
});
