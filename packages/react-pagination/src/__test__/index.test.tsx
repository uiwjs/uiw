import React from 'react';
import TestRenderer, { act } from 'react-test-renderer';
import Pagination from '../';

const create = (element: React.ReactElement) => {
  let component!: TestRenderer.ReactTestRenderer;
  act(() => {
    component = TestRenderer.create(element);
  });
  return component;
};

const getNext = (component: TestRenderer.ReactTestRenderer) => component.root.findAllByType('li').slice(-1)[0];

describe('<Pagination />', () => {
  it('Should disable the next button without any items', () => {
    const onChange = jest.fn();
    const component = create(<Pagination total={0} onChange={onChange} />);
    expect(getNext(component).props.className).toBe('disabled');
    act(() => getNext(component).props.onClick());
    expect(onChange).not.toHaveBeenCalled();
  });

  it('Should disable the next button on the last page only', () => {
    const onChange = jest.fn();
    const component = create(<Pagination total={20} onChange={onChange} />);
    expect(getNext(component).props.className).toBe('');
    act(() => getNext(component).props.onClick());
    expect(onChange).toHaveBeenCalledWith(2, 20, 10);
    expect(getNext(component).props.className).toBe('disabled');
  });

  it('Should jump pages and change page size', () => {
    const onChange = jest.fn();
    const onShowSizeChange = jest.fn();
    const component = create(
      <Pagination
        total={120}
        current={6}
        pageSize={10}
        pageSizeOptions={[10, 20]}
        divider
        size="small"
        alignment="center"
        onChange={onChange}
        onShowSizeChange={onShowSizeChange}
      />,
    );
    const clickAll = (renderer: TestRenderer.ReactTestRenderer) => {
      const count = renderer.root.findAllByType('li').length;
      for (let index = 0; index < count; index += 1) {
        const item = renderer.root.findAllByType('li')[index];
        if (item?.props.onClick) {
          act(() => item.props.onClick());
        }
      }
    };
    clickAll(component);
    const select = component.root.findByType('select');
    act(() => select.props.onChange({ target: { value: '20' } }));
    expect(onShowSizeChange).toHaveBeenCalled();
    clickAll(create(<Pagination total={120} current={12} pageSize={10} onChange={onChange} />));
    clickAll(create(<Pagination total={120} current={1} pageSize={10} onChange={onChange} />));
  });
});
