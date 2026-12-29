import React from 'react';
import TestRenderer from 'react-test-renderer';
import Select from '../';

describe('<Select />', () => {
  it('Should output a select with option and group', () => {
    const component = TestRenderer.create(
      <Select size="large" defaultValue="2">
        <Select.Group label="组">
          <Select.Option value="1">一</Select.Option>
          <Select.Option value="2">二</Select.Option>
        </Select.Group>
      </Select>,
    );
    const tree = component.toJSON();
    if (tree && !Array.isArray(tree)) {
      expect(tree.type).toBe('select');
      expect(tree.props.className).toBe('w-select w-select-large');
    }
    expect(component.root.findAllByType('option')).toHaveLength(2);
    expect(component.root.findByType('optgroup').props.label).toBe('组');
  });
});
