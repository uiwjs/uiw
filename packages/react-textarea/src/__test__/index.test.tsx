import React from 'react';
import TestRenderer from 'react-test-renderer';
import Textarea from '../';

describe('<Textarea />', () => {
  it('Should output a textarea', () => {
    const component = TestRenderer.create(
      <Textarea className="custom" placeholder="请输入">
        内容
      </Textarea>,
    );
    const tree = component.toJSON();
    if (tree && !Array.isArray(tree)) {
      expect(tree.type).toBe('textarea');
      expect(tree.props.className).toBe('w-textarea custom');
      expect(tree.props.placeholder).toBe('请输入');
    }
  });
});
