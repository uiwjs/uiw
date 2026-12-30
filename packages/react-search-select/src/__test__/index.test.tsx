import React from 'react';
import TestRenderer, { act } from 'react-test-renderer';
import Tag from '@uiw/react-tag';
import SearchSelect, { SearchSelectProps } from '../';

const option = [
  { label: 'Apple', value: 1 },
  { label: 'Banana', value: 2 },
  { label: 'Cherry', value: 3 },
];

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

const create = (props: Partial<SearchSelectProps>) => {
  let component!: TestRenderer.ReactTestRenderer;
  act(() => {
    component = TestRenderer.create(<SearchSelect option={option} {...props} />);
  });
  return component;
};
const getText = (component: TestRenderer.ReactTestRenderer) => component.root.findByType('input').props.value;
const getTags = (component: TestRenderer.ReactTestRenderer) =>
  component.root.findAllByType(Tag).map((tag) => tag.findAllByType('span')[1].children.join(''));

describe('<SearchSelect />', () => {
  it('Should select the defaultValue', () => {
    expect(getText(create({ defaultValue: 1 }))).toBe('Apple');
    expect(JSON.stringify(create({ mode: 'multiple', defaultValue: [1, 2] }).toJSON())).toMatch(/Apple.*Banana/);
  });

  it('Should prefer the value, and clear the selection when it is removed', () => {
    const component = create({ value: 2, defaultValue: 1 });
    expect(getText(component)).toBe('Banana');
    act(() => component.update(<SearchSelect option={option} defaultValue={1} />));
    expect(getText(component)).toBe('');
  });

  it('Should show the value when its options load later', () => {
    const single = create({ option: [], value: 1 });
    expect(getText(single)).toBe('');
    act(() => single.update(<SearchSelect option={option} value={1} />));
    expect(getText(single)).toBe('Apple');

    const multiple = create({ option: [], mode: 'multiple', value: [1, 3] });
    act(() => multiple.update(<SearchSelect option={option} mode="multiple" value={[1, 3]} />));
    expect(getTags(multiple)).toEqual(['Apple', 'Cherry']);
  });

  it('Should keep the selected items when a search changes the options', () => {
    const onChange = jest.fn();
    const props: Partial<SearchSelectProps> = { mode: 'multiple', showSearch: true, onChange };
    const component = create({ ...props, value: [1] });
    act(() => component.root.findByType('input').props.onChange({ target: { value: 'Ban' } }));
    act(() => component.update(<SearchSelect {...props} option={[option[1]]} value={[1]} />));
    expect(getText(component)).toBe('Ban');
    act(() => component.root.findAll((node) => node.props.text === 'Banana')[0].props.onClick());
    expect(onChange).toHaveBeenLastCalledWith([1, 2]);
    act(() => component.update(<SearchSelect {...props} option={[option[1]]} value={[1, 2]} />));
    expect(getTags(component)).toEqual(['Apple', 'Banana']);
  });

  it('Should not replace the typed text when the options change', () => {
    const component = create({ showSearch: true, value: 1 });
    act(() => component.root.findByType('input').props.onChange({ target: { value: 'Ban' } }));
    act(() => component.update(<SearchSelect showSearch option={[option[1]]} value={1} />));
    expect(getText(component)).toBe('Ban');
  });

  it('Should search, select, clear and remove tags', () => {
    const onChange = jest.fn();
    const onSearch = jest.fn();
    const onSelect = jest.fn();
    const single = create({ showSearch: true, allowClear: true, onChange, onSearch, onSelect, defaultValue: 1 });
    const input = single.root.findByType('input');
    act(() => input.props.onChange({ target: { value: 'Ban' } }));
    expect(onSearch).toHaveBeenCalledWith('Ban');
    const items = single.root.findAll((node) => node.props.text);
    act(() => items[1].props.onClick());
    expect(onSelect).toHaveBeenCalled();
    act(() => single.root.findByProps({ className: 'visible' }).props.onClick());
    const wrapper = single.root.findAll((node) => node.props.onMouseOver)[0];
    act(() => wrapper.props.onMouseOver());
    const close = single.root.findAll(
      (node) => node.props.onClick && String(node.props.className || '').includes('colse'),
    );
    if (close[0]) {
      act(() => close[0].props.onClick({ stopPropagation: () => {} }));
    }
    act(() => wrapper.props.onMouseLeave());

    const multiple = create({
      mode: 'multiple',
      defaultValue: [1, 2, 3],
      maxTagCount: 1,
      showSearch: true,
      allowClear: true,
      onChange,
    });
    const tags = multiple.root.findAll((node) => node.props.onClose);
    if (tags[0]) {
      act(() => tags[0].props.onClose({ stopPropagation: () => {} }));
    }
    const multiInput = multiple.root.findByType('input');
    act(() => multiInput.props.onKeyDown({ keyCode: 8 }));
    const multiItems = multiple.root.findAll((node) => node.props.text);
    act(() => multiItems[0].props.onClick());
    const empty = create({ option: [], loading: true });
    expect(JSON.stringify(empty.toJSON())).toContain('正在加载数据');
    const none = create({ option: [] });
    expect(JSON.stringify(none.toJSON())).toContain('没有数据');
    const labeled = create({ labelInValue: true, value: option[0] as any });
    expect(getText(labeled)).toBe('Apple');
    const disabled = create({ disabled: true, defaultValue: 1 });
    expect(disabled.root.findByType('input').props.disabled).toBe(true);
  });
});
