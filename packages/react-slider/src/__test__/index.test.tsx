import React from 'react';
import { createRoot } from 'react-dom/client';
import { act } from 'react-dom/test-utils';
import TestRenderer, { act as rendererAct } from 'react-test-renderer';
import Slider from '../';

const create = (element: React.ReactElement) => {
  let component!: TestRenderer.ReactTestRenderer;
  rendererAct(() => {
    component = TestRenderer.create(element);
  });
  return component;
};

describe('<Slider />', () => {
  it('Should show the label of a mark', () => {
    const marks = { 100: { style: { color: 'red' }, label: 'Max' } };
    const component = create(<Slider min={0} max={100} step={50} value={0} dots marks={marks} />);
    const getMark = () => component.root.findByProps({ style: marks[100].style });
    expect(getMark().children.join('').trim()).toBe('Max');
    expect(marks[100].label).toBe('Max');

    rendererAct(() => component.update(<Slider min={0} max={100} step={50} value={50} dots marks={marks} />));
    expect(getMark().children.join('').trim()).toBe('Max');
  });

  it('Should change the value from click and drag', () => {
    const onChange = jest.fn();
    const container = document.createElement('div');
    document.body.appendChild(container);
    const root = createRoot(container);
    act(() => {
      root.render(
        <Slider value={20} tooltip marks renderMarks={(v) => <span>{v}</span>} onChange={onChange} progress="#09f" />,
      );
    });
    const slider = container.querySelector('.w-slider') as HTMLDivElement;
    slider.getBoundingClientRect = () =>
      ({ x: 0, y: 0, left: 0, top: 0, width: 200, height: 20, right: 200, bottom: 20, toJSON: () => {} }) as DOMRect;
    Object.defineProperty(slider, 'clientWidth', { value: 200, configurable: true });
    act(() => {
      slider.dispatchEvent(new MouseEvent('click', { bubbles: true, clientX: 100, clientY: 0 }));
    });
    expect(onChange).toHaveBeenCalled();
    const handle = container.querySelector('.w-slider-handle') as HTMLDivElement;
    act(() => {
      handle.dispatchEvent(new MouseEvent('mousedown', { bubbles: true, clientX: 40, clientY: 0 }));
    });
    act(() => {
      window.dispatchEvent(new MouseEvent('mousemove', { clientX: 80 }));
      window.dispatchEvent(new MouseEvent('mouseup'));
    });
    act(() => {
      root.unmount();
    });
    container.remove();
  });

  it('Should support range, vertical and disabled states', () => {
    const onChange = jest.fn();
    const container = document.createElement('div');
    document.body.appendChild(container);
    const root = createRoot(container);
    act(() => {
      root.render(<Slider value={[20, 70]} vertical tooltip dots onChange={onChange} />);
    });
    const slider = container.querySelector('.w-slider-vertical') as HTMLDivElement;
    slider.getBoundingClientRect = () =>
      ({ x: 0, y: 0, left: 0, top: 0, width: 20, height: 200, right: 20, bottom: 200, toJSON: () => {} }) as DOMRect;
    Object.defineProperty(slider, 'clientHeight', { value: 200, configurable: true });
    act(() => {
      slider.dispatchEvent(new MouseEvent('click', { bubbles: true, clientX: 0, clientY: 40 }));
    });
    const handle = container.querySelector('.w-slider-handle') as HTMLDivElement;
    act(() => {
      handle.dispatchEvent(new MouseEvent('mousedown', { bubbles: true, clientX: 0, clientY: 40 }));
    });
    act(() => {
      window.dispatchEvent(new MouseEvent('mousemove', { clientY: 80 }));
      window.dispatchEvent(new MouseEvent('mouseup'));
    });
    act(() => {
      root.render(<Slider disabled value={10} />);
    });
    expect(container.querySelector('.w-slider')?.className).toContain('disabled');
    act(() => {
      root.unmount();
    });
    container.remove();
  });

  it('Should move the upper handle when clicking above equal range handles', () => {
    const onChange = jest.fn();
    const container = document.createElement('div');
    document.body.appendChild(container);
    const root = createRoot(container);
    act(() => {
      root.render(<Slider value={[20, 20]} min={0} max={100} onChange={onChange} />);
    });
    const slider = container.querySelector('.w-slider') as HTMLDivElement;
    slider.getBoundingClientRect = () =>
      ({ x: 0, y: 0, left: 0, top: 0, width: 100, height: 20, right: 100, bottom: 20, toJSON: () => {} }) as DOMRect;
    Object.defineProperty(slider, 'clientWidth', { value: 100, configurable: true });
    act(() => {
      slider.dispatchEvent(new MouseEvent('click', { bubbles: true, clientX: 60, clientY: 0 }));
    });
    expect(onChange).toHaveBeenCalledWith([20, 60]);
    act(() => {
      root.unmount();
    });
    container.remove();
  });

  it('Should move the lower handle when clicking below equal range handles', () => {
    const onChange = jest.fn();
    const container = document.createElement('div');
    document.body.appendChild(container);
    const root = createRoot(container);
    act(() => {
      root.render(<Slider value={[20, 20]} min={0} max={100} onChange={onChange} />);
    });
    const slider = container.querySelector('.w-slider') as HTMLDivElement;
    slider.getBoundingClientRect = () =>
      ({ x: 0, y: 0, left: 0, top: 0, width: 100, height: 20, right: 100, bottom: 20, toJSON: () => {} }) as DOMRect;
    Object.defineProperty(slider, 'clientWidth', { value: 100, configurable: true });
    act(() => {
      slider.dispatchEvent(new MouseEvent('click', { bubbles: true, clientX: 10, clientY: 0 }));
    });
    expect(onChange).toHaveBeenCalledWith([10, 20]);
    act(() => {
      root.unmount();
    });
    container.remove();
  });
});
