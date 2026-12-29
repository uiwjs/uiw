import React from 'react';
import { createRoot } from 'react-dom/client';
import { act } from 'react-dom/test-utils';
import TestRenderer, { act as rendererAct } from 'react-test-renderer';
import SearchTree from '../';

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

const options = [
  {
    key: '1',
    label: '水果',
    children: [
      { key: '1-1', label: '苹果' },
      { key: '1-2', label: '香蕉' },
    ],
  },
];

const create = (element: React.ReactElement) => {
  let component!: TestRenderer.ReactTestRenderer;
  rendererAct(() => {
    component = TestRenderer.create(element, { createNodeMock: () => document.createElement('ul') });
  });
  return component;
};

const getSearchInput = (component: TestRenderer.ReactTestRenderer) =>
  component.root.findAll((node) => node.type === 'input' && node.props.type !== 'checkbox')[0];

describe('<SearchTree />', () => {
  it('Should render a searchable tree', () => {
    const onSearch = jest.fn();
    const component = create(<SearchTree options={options} placeholder="搜索" onSearch={onSearch} allowClear />);
    const input = getSearchInput(component);
    expect(input).toBeTruthy();
    rendererAct(() => input.props.onChange({ target: { value: '苹' } }));
    expect(getSearchInput(component).props.value).toBe('苹');
    rendererAct(() => input.props.onChange({ target: { value: '没有' } }));
    rendererAct(() => component.root.findByProps({ className: 'visible' }).props.onClick());
  });

  it('Should render a multiple checked tree and remove a tag', () => {
    const onChange = jest.fn();
    const component = create(
      <SearchTree options={options} multiple values={[{ key: '1-1', label: '苹果' }]} onChange={onChange} />,
    );
    expect(component.root.findAllByType('input').length).toBeGreaterThan(0);
    const close = component.root.findAll((node) => node.props.onClose);
    if (close[0]) {
      rendererAct(() => close[0].props.onClose({ stopPropagation: () => {} }));
      expect(onChange).toHaveBeenCalled();
    }
    const checks = component.root.findAll((node) => node.type === 'input' && node.props.type === 'checkbox');
    if (checks[0]) {
      rendererAct(() => checks[0].props.onChange({ target: { checked: true }, persist: () => {} }));
    }
    const input = getSearchInput(component);
    if (input) {
      rendererAct(() => input.props.onKeyDown({ keyCode: 8 }));
    }
    const wrapper = component.root.findAll((node) => node.props.onMouseOver)[0];
    if (wrapper) {
      rendererAct(() => wrapper.props.onMouseOver());
      rendererAct(() => wrapper.props.onMouseLeave());
    }
  });

  it('Should render a single tree and empty options', () => {
    const onChange = jest.fn();
    const component = create(
      <SearchTree options={options} multiple={false} values={[{ key: '1-1', label: '苹果' }]} onChange={onChange} />,
    );
    expect(getSearchInput(component)).toBeTruthy();
    const titles = component.root.findAll((node) => String(node.props.className || '').startsWith('w-tree-title'));
    if (titles[1]) {
      rendererAct(() => titles[1].props.onClick({ currentTarget: { className: '' } }));
    }
    const empty = create(<SearchTree options={[]} />);
    expect(getSearchInput(empty)).toBeTruthy();
  });

  it('Should select tree nodes from the document', () => {
    const onChange = jest.fn();
    const container = document.createElement('div');
    document.body.appendChild(container);
    const root = createRoot(container);
    act(() => {
      root.render(<SearchTree options={options} onChange={onChange} />);
    });
    const titles = container.querySelectorAll('.w-tree-title, .w-treechecked-title, label');
    titles.forEach((title) => {
      act(() => {
        (title as HTMLElement).click();
      });
    });
    const checks = container.querySelectorAll('input[type="checkbox"]');
    checks.forEach((check) => {
      act(() => {
        (check as HTMLInputElement).click();
      });
    });
    act(() => {
      root.render(<SearchTree options={options} multiple={false} onChange={onChange} />);
    });
    const singleTitles = container.querySelectorAll('.w-tree-title');
    singleTitles.forEach((title) => {
      act(() => {
        (title as HTMLElement).click();
      });
    });
    act(() => {
      root.unmount();
    });
    container.remove();
  });
});
