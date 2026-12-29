import React from 'react';
import TestRenderer from 'react-test-renderer';
import List from '../';

describe('<List />', () => {
  it('Should render children items with header and footer', () => {
    const component = TestRenderer.create(
      <List header="头部" footer="底部" striped noHover active size="small" bordered={false}>
        <List.Item extra="更多">第一项</List.Item>
        <List.Item disabled active>
          第二项
        </List.Item>
        <List.Item href="https://uiwjs.github.io">链接</List.Item>
      </List>,
    );
    const tree = component.toJSON();
    if (tree && !Array.isArray(tree)) {
      expect(tree.props.className).toBe('w-list w-list-striped w-list-no-hover w-list-active w-list-size-small');
    }
    expect(component.root.findByProps({ className: 'w-list-header' }).children).toEqual(['头部']);
    expect(component.root.findByType('a').props.href).toBe('https://uiwjs.github.io');
  });

  it('Should render items from dataSource', () => {
    const component = TestRenderer.create(
      <List dataSource={['A', 'B']} renderItem={(item) => <List.Item>{item}</List.Item>} />,
    );
    expect(component.root.findAllByProps({ className: 'w-list-item' })).toHaveLength(2);
  });
});
