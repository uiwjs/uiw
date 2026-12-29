import React from 'react';
import TestRenderer from 'react-test-renderer';
import Icon from '../';

describe('<Icon />', () => {
  it('Should output an icon svg', () => {
    const component = TestRenderer.create(<Icon type="user" spin color="#f00" />);
    const tree = component.toJSON();
    if (tree && !Array.isArray(tree)) {
      expect(tree.type).toBe('span');
      expect(tree.props.className).toBe('w-icon w-icon-middle w-icon-spin');
      expect((tree.children![0] as any).type).toBe('svg');
    }
  });

  it('Should render a custom tag and ignore unknown types', () => {
    const component = TestRenderer.create(<Icon type={'unknown' as any} tagName="i" verticalAlign="baseline" />);
    const tree = component.toJSON();
    if (tree && !Array.isArray(tree)) {
      expect(tree.type).toBe('i');
      expect(tree.props.className).toBe('w-icon w-icon-baseline');
    }
  });
});
