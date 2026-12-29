import React from 'react';
import TestRenderer, { act } from 'react-test-renderer';
import Cascader from '../';

jest.mock('@uiw/react-dropdown', () => ({
  __esModule: true,
  default: ({ children, menu, onVisibleChange }: any) => (
    <div>
      {children}
      {menu}
      <button className="visible" onClick={() => onVisibleChange?.(false)} />
    </div>
  ),
}));

const option = [
  {
    value: 'zhejiang',
    label: '浙江',
    children: [{ value: 'hangzhou', label: '杭州' }],
  },
];

describe('<Cascader />', () => {
  it('Should render the cascader input', () => {
    const onChange = jest.fn();
    let component!: TestRenderer.ReactTestRenderer;
    act(() => {
      component = TestRenderer.create(
        <Cascader
          option={option}
          expandTrigger="click"
          placeholder="请选择"
          onChange={onChange}
          allowClear
          value={['zhejiang']}
        />,
      );
    });
    expect(component.root.findByType('input').props.placeholder).toBe('请选择');
    const items = component.root.findAll((node) => node.props.text);
    items.forEach((item) => {
      if (item.props.onClick) act(() => item.props.onClick());
    });
    expect(onChange).toHaveBeenCalled();
    act(() => component.root.findByProps({ className: 'visible' }).props.onClick());
    const wrapper = component.root.findAll((node) => node.props.onMouseOver)[0];
    act(() => wrapper.props.onMouseOver());
    const close = component.root.findAll((node) => String(node.props.className || '').includes('w-cascader-close'));
    if (close[0]) {
      act(() => close[0].props.onClick({ stopPropagation: () => {} }));
    }
  });

  it('Should support search and disabled states', () => {
    const onChange = jest.fn();
    let component!: TestRenderer.ReactTestRenderer;
    act(() => {
      component = TestRenderer.create(<Cascader option={option} expandTrigger="hover" onSearch disabled />);
    });
    expect(component.root.findByType('input').props.disabled).toBe(true);
    act(() => component.update(<Cascader option={option} expandTrigger="click" onSearch onChange={onChange} />));
    act(() => component.root.findByType('input').props.onFocus());
    act(() => component.root.findByType('input').props.onChange({ target: { value: '杭' } }));
    const searchItems = component.root.findAll((node) => node.props.onClick && node.props.text);
    if (searchItems[0]) {
      act(() => searchItems[0].props.onClick());
    }
    act(() => component.root.findByType('input').props.onBlur());
    const hover = createHover();
    expect(hover.root.findByType('input')).toBeTruthy();
    const empty = TestRenderer.create(<Cascader option={[]} expandTrigger="click" />);
    expect(JSON.stringify(empty.toJSON())).toContain('没有数据');
  });
});

function createHover() {
  let component!: TestRenderer.ReactTestRenderer;
  act(() => {
    component = TestRenderer.create(<Cascader option={option} expandTrigger="hover" />);
  });
  const items = component.root.findAll((node) => node.props.onMouseOver);
  items.forEach((item) => {
    if (item.props.onMouseOver) act(() => item.props.onMouseOver());
  });
  return component;
}
