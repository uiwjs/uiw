import React from 'react';
import { createRoot, Root } from 'react-dom/client';
import { act } from 'react-dom/test-utils';
import Collapse from '../Collapse';

describe('<Collapse />', () => {
  let container: HTMLDivElement;
  let root: Root;

  beforeEach(() => {
    container = document.createElement('div');
    document.body.appendChild(container);
    root = createRoot(container);
  });

  afterEach(() => {
    act(() => {
      root.unmount();
    });
    container.remove();
  });

  it('Should output a Collapse', () => {
    act(() => {
      root.render(
        <Collapse activeKey={['1']}>
          <Collapse.Panel header="大话西游" key="1">
            <div>一万年</div>
          </Collapse.Panel>
          <Collapse.Panel header="西游·降魔篇" key="2">
            <div>曾经牵挂，才能了无牵挂。</div>
          </Collapse.Panel>
          <Collapse.Panel header="国产零零漆" key="3" disabled>
            <div>古有关云长全神贯注下象棋刮骨疗毒，今有我零零漆聚精会神看A片挖骨取弹头。</div>
          </Collapse.Panel>
        </Collapse>,
      );
    });
    const collapse = container.firstElementChild as HTMLElement;
    expect(collapse.tagName).toBe('DIV');
    expect(collapse.className).toBe('w-collapse');
    expect(container.querySelectorAll('.w-collapse-item')).toHaveLength(3);
    expect(container.querySelector('.w-collapse-title')?.textContent).toBe('大话西游');
    expect(container.querySelector('.w-collapse-item')?.className).toContain('w-collapse-active');
    expect(container.querySelectorAll('.w-collapse-disabled')).toHaveLength(1);
  });

  it('Should toggle panels and support accordion mode', () => {
    const onChange = jest.fn();
    act(() => {
      root.render(
        <Collapse accordion bordered showArrow={false} onChange={onChange}>
          <Collapse.Panel header="一" extra="更多">
            内容一
          </Collapse.Panel>
          <Collapse.Panel header="二">内容二</Collapse.Panel>
        </Collapse>,
      );
    });
    expect((container.firstElementChild as HTMLElement).className).toContain('w-noborder');
    expect(container.querySelector('.w-collapse-extra')?.textContent).toBe('更多');
    act(() => {
      (container.querySelectorAll('.w-collapse-header')[0] as HTMLElement).click();
    });
    expect(onChange).toHaveBeenCalled();
    act(() => {
      (container.querySelectorAll('.w-collapse-header')[1] as HTMLElement).click();
    });
    expect(container.querySelectorAll('.w-collapse-active')).toHaveLength(1);
    act(() => {
      (container.querySelectorAll('.w-collapse-header')[1] as HTMLElement).click();
    });
    expect(container.querySelectorAll('.w-collapse-active')).toHaveLength(0);
  });

  it('Should call onChange only when a panel is clicked', () => {
    const onChange = jest.fn();
    let setKeys!: (keys: string[]) => void;
    const Demo = () => {
      const [keys, set] = React.useState(['1']);
      setKeys = set;
      return (
        <Collapse
          activeKey={keys}
          onChange={(value) => {
            onChange(value);
            // Without the limit, a failure is an endless loop
            if (onChange.mock.calls.length < 10) set(value);
          }}
        >
          <Collapse.Panel header="一" key="1">
            内容一
          </Collapse.Panel>
          <Collapse.Panel header="二" key="2">
            内容二
          </Collapse.Panel>
        </Collapse>
      );
    };
    const getActive = () =>
      Array.from(container.querySelectorAll('.w-collapse-active .w-collapse-title')).map((node) => node.textContent);
    act(() => {
      root.render(<Demo />);
    });
    act(() => setKeys(['2']));
    expect(onChange).not.toHaveBeenCalled();
    expect(getActive()).toEqual(['二']);
    act(() => {
      (container.querySelectorAll('.w-collapse-header')[0] as HTMLElement).click();
    });
    expect(onChange.mock.calls).toEqual([[['2', '1']]]);
    expect(getActive()).toEqual(['一', '二']);
  });

  it('Should not call onChange for the first render', () => {
    const onChange = jest.fn();
    act(() => {
      root.render(
        <Collapse activeKey="1" onChange={onChange}>
          <Collapse.Panel header="一" key="1">
            内容一
          </Collapse.Panel>
        </Collapse>,
      );
    });
    expect(container.querySelectorAll('.w-collapse-active')).toHaveLength(1);
    expect(onChange).not.toHaveBeenCalled();
  });

  it('Should toggle more than one panel', () => {
    const onChange = jest.fn();
    act(() => {
      root.render(
        <Collapse onChange={onChange}>
          <Collapse.Panel header="一">内容一</Collapse.Panel>
          <Collapse.Panel header="二">内容二</Collapse.Panel>
        </Collapse>,
      );
    });
    act(() => {
      (container.querySelectorAll('.w-collapse-header')[0] as HTMLElement).click();
    });
    act(() => {
      (container.querySelectorAll('.w-collapse-header')[1] as HTMLElement).click();
    });
    expect(container.querySelectorAll('.w-collapse-active')).toHaveLength(2);
    act(() => {
      (container.querySelectorAll('.w-collapse-header')[0] as HTMLElement).click();
    });
    expect(container.querySelectorAll('.w-collapse-active')).toHaveLength(1);
    expect(onChange).toHaveBeenCalled();
  });
});
