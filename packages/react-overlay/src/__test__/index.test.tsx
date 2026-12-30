import React from 'react';
import { createRoot } from 'react-dom/client';
import { act } from 'react-dom/test-utils';
import TestRenderer, { act as rendererAct } from 'react-test-renderer';
import Overlay from '../';

describe('<Overlay />', () => {
  it('Should render inline overlay content', () => {
    const onClose = jest.fn();
    let component!: TestRenderer.ReactTestRenderer;
    rendererAct(() => {
      component = TestRenderer.create(
        <Overlay isOpen usePortal={false} onClose={onClose}>
          <div className="dialog">内容</div>
        </Overlay>,
      );
    });
    expect(component.root.findByProps({ className: 'dialog w-overlay-content' }).children).toEqual(['内容']);
  });

  it('Should wrap text children and hide the backdrop', () => {
    let component!: TestRenderer.ReactTestRenderer;
    rendererAct(() => {
      component = TestRenderer.create(
        <Overlay isOpen usePortal={false} hasBackdrop={false}>
          文本
        </Overlay>,
      );
    });
    expect(component.root.findByProps({ className: 'w-overlay-content' }).children).toEqual(['文本']);
  });

  it('Should close from the backdrop', () => {
    const onClose = jest.fn();
    let component!: TestRenderer.ReactTestRenderer;
    rendererAct(() => {
      component = TestRenderer.create(
        <Overlay isOpen usePortal={false} onClose={onClose}>
          <div>内容</div>
        </Overlay>,
      );
    });
    const backdrop = component.root.findByProps({ className: 'w-overlay-backdrop' });
    rendererAct(() => backdrop.props.onMouseDown({ target: backdrop }));
    expect(onClose).toHaveBeenCalled();
  });

  it('Should open again while it is still closing', () => {
    jest.useFakeTimers();
    const container = document.createElement('div');
    document.body.appendChild(container);
    const root = createRoot(container);
    const render = (isOpen: boolean) => {
      act(() => {
        root.render(
          <Overlay isOpen={isOpen} timeout={300}>
            <div className="reopen">内容</div>
          </Overlay>,
        );
      });
    };
    const wait = (ms: number) => {
      act(() => {
        jest.advanceTimersByTime(ms);
      });
    };
    render(true);
    wait(1000);
    render(false);
    wait(100);
    render(true);
    wait(1000);
    expect(document.querySelector('.reopen')).not.toBeNull();
    expect(document.body.className).toContain('w-overlay-open');
    render(false);
    wait(1000);
    expect(document.querySelector('.reopen')).toBeNull();
    expect(document.body.className).not.toContain('w-overlay-open');
    act(() => {
      root.unmount();
    });
    container.remove();
    jest.useRealTimers();
  });

  it('Should keep the overlay open when the mask is not closable', () => {
    const onClose = jest.fn();
    let component!: TestRenderer.ReactTestRenderer;
    rendererAct(() => {
      component = TestRenderer.create(
        <Overlay isOpen usePortal={false} maskClosable={false} onClose={onClose}>
          <div>内容</div>
        </Overlay>,
      );
    });
    const backdrop = component.root.findByProps({ className: 'w-overlay-backdrop' });
    rendererAct(() => backdrop.props.onMouseDown({ target: backdrop }));
    expect(onClose).not.toHaveBeenCalled();
    rendererAct(() =>
      component.update(
        <Overlay isOpen={false} usePortal={false}>
          <div>内容</div>
        </Overlay>,
      ),
    );
  });

  it('Should render through a portal', () => {
    const onClosed = jest.fn();
    const container = document.createElement('div');
    document.body.appendChild(container);
    const root = createRoot(container);
    act(() => {
      root.render(
        <Overlay isOpen usePortal onClosed={onClosed}>
          <div className="dialog">内容</div>
        </Overlay>,
      );
    });
    expect(document.body.textContent).toContain('内容');
    const backdrop = document.body.querySelector('.w-overlay-backdrop') as HTMLElement;
    act(() => {
      backdrop.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }));
    });
    act(() => {
      root.render(
        <Overlay isOpen={false} usePortal onClosed={onClosed}>
          <div className="dialog">内容</div>
        </Overlay>,
      );
    });
    act(() => {
      root.unmount();
    });
    container.remove();
  });

  it('Should remove the class of the body when it is unmounted while open', () => {
    const container = document.createElement('div');
    document.body.appendChild(container);
    const root = createRoot(container);
    act(() => {
      root.render(
        <Overlay isOpen>
          <div>内容</div>
        </Overlay>,
      );
    });
    expect(document.body.className).toContain('w-overlay-open');
    act(() => {
      root.unmount();
    });
    expect(document.body.className).not.toContain('w-overlay-open');
    container.remove();
  });
});
