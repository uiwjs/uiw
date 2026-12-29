import React from 'react';
import { createRoot } from 'react-dom/client';
import { act } from 'react-dom/test-utils';
import TestRenderer, { act as rendererAct } from 'react-test-renderer';
import Transfer from '../';

const options = [
  {
    key: '1',
    label: '水果',
    children: [
      { key: '1-1', label: '选项一' },
      { key: '1-2', label: '选项二' },
    ],
  },
];

describe('<Transfer />', () => {
  it('Should render source and target lists', () => {
    const onChange = jest.fn();
    const onSearch = jest.fn();
    let component!: TestRenderer.ReactTestRenderer;
    rendererAct(() => {
      component = TestRenderer.create(
        <Transfer
          options={options}
          value={[{ key: '1-2', label: '选项二' }]}
          showSearch
          selectedAll
          onChange={onChange}
          onSearch={onSearch}
        />,
        { createNodeMock: () => document.createElement('ul') },
      );
    });
    expect(component.root.findAllByType('input').length).toBeGreaterThan(0);
    const textInputs = component.root.findAll((node) => node.type === 'input' && node.props.type !== 'checkbox');
    rendererAct(() => textInputs[0].props.onChange({ target: { value: '一' }, persist: () => {} }));
    expect(onSearch).toHaveBeenCalled();
    rendererAct(() => textInputs[1].props.onChange({ target: { value: '二' }, persist: () => {} }));
    const checks = component.root.findAll((node) => node.type === 'input' && node.props.type === 'checkbox');
    if (checks[0]) {
      rendererAct(() => checks[0].props.onChange({ target: { checked: true }, persist: () => {} }));
      rendererAct(() => checks[0].props.onChange({ target: { checked: false }, persist: () => {} }));
    }
    const clickArrows = () => {
      const arrows = component.root.findAll(
        (node) =>
          String(node.props.className || '').includes('w-transfer-arrow') && typeof node.props.onClick === 'function',
      );
      arrows.forEach((_, index) => {
        const arrow = component.root.findAll(
          (node) =>
            String(node.props.className || '').includes('w-transfer-arrow') && typeof node.props.onClick === 'function',
        )[index];
        if (arrow) {
          rendererAct(() => arrow.props.onClick());
        }
      });
    };
    clickArrows();
    expect(onChange).toHaveBeenCalled();
  });

  it('Should select nodes and move them between lists', () => {
    const onChange = jest.fn();
    const container = document.createElement('div');
    document.body.appendChild(container);
    const root = createRoot(container);
    act(() => {
      root.render(
        <Transfer
          options={options}
          value={[{ key: '1-2', label: '选项二' }]}
          showSearch
          selectedAll
          onChange={onChange}
        />,
      );
    });
    const checks = container.querySelectorAll('input[type="checkbox"]');
    checks.forEach((check) => {
      act(() => {
        (check as HTMLInputElement).click();
      });
    });
    const arrows = container.querySelectorAll('.w-transfer-arrow');
    arrows.forEach((arrow) => {
      act(() => {
        (arrow as HTMLElement).click();
      });
    });
    expect(onChange).toHaveBeenCalled();
    act(() => {
      root.unmount();
    });
    container.remove();
  });
});
