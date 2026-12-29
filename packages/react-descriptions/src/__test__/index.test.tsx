import React from 'react';
import TestRenderer from 'react-test-renderer';
import Descriptions from '../';

describe('<Descriptions />', () => {
  it('Should render items in a table', () => {
    const component = TestRenderer.create(
      <Descriptions title="用户" bordered size="small" column={2}>
        <Descriptions.Item label="姓名">小明</Descriptions.Item>
        <Descriptions.Item label="电话">123</Descriptions.Item>
        <Descriptions.Item label="地址" span={2}>
          杭州
        </Descriptions.Item>
      </Descriptions>,
    );
    const tree = component.toJSON();
    if (tree && !Array.isArray(tree)) {
      expect(tree.props.className).toBe(
        'w-descriptions w-descriptions-horizontal w-descriptions-bordered w-descriptions-small',
      );
    }
    expect(component.root.findByType('caption').children).toEqual(['用户']);
    expect(component.root.findAllByType('th').length).toBeGreaterThan(0);
  });

  it('Should render a vertical layout without colon', () => {
    const component = TestRenderer.create(
      <Descriptions layout="vertical" colon={false}>
        <Descriptions.Item label="姓名">小明</Descriptions.Item>
      </Descriptions>,
    );
    expect(component.root.findAllByType('tr').length).toBeGreaterThan(1);
  });
});
