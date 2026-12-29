import React from 'react';
import TestRenderer from 'react-test-renderer';
import Badge from '../';

describe('<Badge />', () => {
  it('Should output a Badge', () => {
    const component = TestRenderer.create(<Badge color="#28a745" />);
    let tree = component.toJSON();
    if (tree && !Array.isArray(tree)) {
      expect(tree.type).toBe('span');
      expect(tree.props.className).toBe('w-badge nowrap w-badge-status');
      expect(tree.children).toHaveLength(1);
      if (tree.children && tree.children[0]) {
        expect((tree.children[0] as any).type).toBe('span');
        expect((tree.children[0] as any).props.className).toBe('w-badge-dot');
        expect((tree.children[0] as any).props.style).toEqual({
          backgroundColor: '#28a745',
        });
      }
    }
  });

  it('Should render a count and overflow text', () => {
    const component = TestRenderer.create(
      <Badge count={120} max={99} processing>
        <span>消息</span>
      </Badge>,
    );
    expect(component.root.findByType('sup').children).toEqual(['99+']);
  });

  it('Should render a dot and a zero count', () => {
    const dot = TestRenderer.create(<Badge dot count={3} />);
    expect(dot.root.findByType('sup').props.className).toContain('dot');
    const zero = TestRenderer.create(<Badge count={0} />);
    expect(zero.root.findAllByType('sup')).toHaveLength(0);
  });
});
