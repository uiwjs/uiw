import React from 'react';
import TestRenderer from 'react-test-renderer';
import Divider from '../';

describe('<Divider />', () => {
  it('Should output a horizontal divider', () => {
    const component = TestRenderer.create(<Divider />);
    const tree = component.toJSON();
    if (tree && !Array.isArray(tree)) {
      expect(tree.type).toBe('div');
      expect(tree.props.className).toBe('w-divider w-divider-horizontal w-divider-center');
    }
  });

  it('Should render text, dashed and vertical styles', () => {
    const component = TestRenderer.create(
      <Divider dashed type="vertical" align="left">
        文本
      </Divider>,
    );
    const tree = component.toJSON();
    if (tree && !Array.isArray(tree)) {
      expect(tree.props.className).toBe(
        'w-divider w-divider-vertical w-divider-left w-divider-with-text w-divider-dashed',
      );
      expect((tree.children![0] as any).props.className).toBe('w-divider-inner-text');
    }
  });
});
