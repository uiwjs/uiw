import React from 'react';
import TestRenderer from 'react-test-renderer';
import Empty from '../';

describe('<Empty />', () => {
  it('Should output the default empty state', () => {
    const component = TestRenderer.create(<Empty />);
    const tree = component.toJSON();
    if (tree && !Array.isArray(tree)) {
      expect(tree.type).toBe('div');
      expect(tree.props.className).toBe('w-empty');
      expect((tree.children![1] as any).children).toEqual(['暂无数据']);
    }
  });

  it('Should render a custom icon, description and footer', () => {
    const component = TestRenderer.create(
      <Empty icon={<span>icon</span>} description="没有数据" size={32}>
        <button>刷新</button>
      </Empty>,
    );
    expect(component.root.findByType('span').children).toEqual(['icon']);
    expect(component.root.findByProps({ className: 'w-empty-description' }).children).toEqual(['没有数据']);
    expect(component.root.findByType('button').children).toEqual(['刷新']);
  });
});
