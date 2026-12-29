import React from 'react';
import TestRenderer, { act } from 'react-test-renderer';
import TreeChecked from '../';

const data = [
  {
    key: '1',
    label: '父节点',
    children: [{ key: '1-1', label: '子节点' }],
  },
];

describe('<TreeChecked />', () => {
  it('Should render checkbox nodes', () => {
    let component!: TestRenderer.ReactTestRenderer;
    act(() => {
      component = TestRenderer.create(<TreeChecked data={data} selectedKeys={['1']} />, {
        createNodeMock: () => document.createElement('ul'),
      });
    });
    expect(component.root.findAllByType('input').length).toBeGreaterThan(0);
    expect(component.root.findByProps({ className: 'w-treechecked' })).toBeTruthy();
  });
});
