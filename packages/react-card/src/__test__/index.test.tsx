import React from 'react';
import TestRenderer, { act } from 'react-test-renderer';
import Card from '../';

describe('<Card />', () => {
  it('Should output a Card with title, extra, body and footer', () => {
    const component = TestRenderer.create(
      <Card title="标题" extra="更多" footer="底部" bodyClassName="body" bodyStyle={{ padding: 8 }} active noHover>
        内容
      </Card>,
    );
    const tree = component.toJSON();
    if (tree && !Array.isArray(tree)) {
      expect(tree.type).toBe('div');
      expect(tree.props.className).toBe('w-card w-card-bordered w-card-no-hover active');
      expect(tree.children).toHaveLength(3);
    }
  });

  it('Should hide the border when bordered is false', () => {
    const component = TestRenderer.create(<Card bordered={false} />);
    const tree = component.toJSON();
    if (tree && !Array.isArray(tree)) {
      expect(tree.props.className).toBe('w-card');
    }
  });

  it('Should update the active class when the active prop changes', () => {
    let component!: TestRenderer.ReactTestRenderer;
    act(() => {
      component = TestRenderer.create(<Card active={false} noHover />);
    });
    let tree = component.toJSON();
    if (tree && !Array.isArray(tree)) {
      expect(tree.props.className).toBe('w-card w-card-bordered w-card-no-hover');
    }
    act(() => {
      component.update(<Card active noHover />);
    });
    tree = component.toJSON();
    if (tree && !Array.isArray(tree)) {
      expect(tree.props.className).toBe('w-card w-card-bordered w-card-no-hover active');
    }
    act(() => {
      component.update(<Card active={false} noHover />);
    });
    tree = component.toJSON();
    if (tree && !Array.isArray(tree)) {
      expect(tree.props.className).toBe('w-card w-card-bordered w-card-no-hover');
    }
  });
});
