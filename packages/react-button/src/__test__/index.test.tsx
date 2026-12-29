import React from 'react';
import TestRenderer from 'react-test-renderer';
import Button from '../';

describe('<Button />', () => {
  it('Should output a button', () => {
    const component = TestRenderer.create(<Button>按钮</Button>);
    let tree = component.toJSON();
    if (tree && !Array.isArray(tree)) {
      expect(tree.type).toBe('button');
      expect(tree.props.type).toBe('button');
      expect(tree.props.disabled).toBeFalsy();
      expect(tree.props.className).toBe('w-btn w-btn-size-default w-btn-light');
    }
    expect(component.root.props.children).toBe('按钮');
  });

  it('Should apply type, size and state classes', () => {
    const component = TestRenderer.create(
      <Button type="primary" size="large" basic loading block active icon="search" htmlType="submit">
        {null}
        <em>图标</em>
        提交
      </Button>,
    );
    const tree = component.toJSON();
    if (tree && !Array.isArray(tree)) {
      expect(tree.props.type).toBe('submit');
      expect(tree.props.disabled).toBe(true);
      expect(tree.props.className).toContain('w-btn-primary');
      expect(tree.props.className).toContain('w-btn-loading');
      expect(tree.props.className).toContain('block');
    }
  });
});
