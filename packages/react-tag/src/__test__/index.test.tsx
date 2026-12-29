import React from 'react';
import TestRenderer, { act } from 'react-test-renderer';
import Tag from '../';

describe('<Tag />', () => {
  it('Should output a Tag', () => {
    const component = TestRenderer.create(<Tag title="成功-绿色" color="#28a745" />);
    expect(component.root.props.title).toEqual('成功-绿色');
    expect(component.root.props.color).toEqual('#28a745');
  });

  it('Should render light, closable and hidden states', () => {
    const onClose = jest.fn();
    const light = TestRenderer.create(
      <Tag light color="#28a745" closable onClose={onClose}>
        标签
      </Tag>,
    );
    const tree = light.toJSON();
    if (tree && !Array.isArray(tree)) {
      expect(tree.props.className).toContain('w-tag-light');
    }
    act(() => light.root.findByType('svg').props.onClick({}));
    expect(onClose).toHaveBeenCalled();

    const hidden = TestRenderer.create(<Tag visible={false}>隐藏</Tag>);
    expect(hidden.toJSON()).toBeNull();

    const disabled = TestRenderer.create(
      <Tag disabled closable bordered={false} light>
        禁用
      </Tag>,
    );
    expect(disabled.root.findAllByType('svg')).toHaveLength(0);
  });
});
