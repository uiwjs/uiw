import React, { useState } from 'react';
import { act as domAct, fireEvent, render, screen } from '@testing-library/react';
import TestRenderer, { act } from 'react-test-renderer';
import Modal from '../';

describe('<Modal />', () => {
  it('Should render title, content and buttons', async () => {
    const onConfirm = jest.fn();
    const onCancel = jest.fn();
    let component!: TestRenderer.ReactTestRenderer;
    act(() => {
      component = TestRenderer.create(
        <Modal
          isOpen
          usePortal={false}
          title="标题"
          icon="user"
          cancelText="取消"
          onConfirm={onConfirm}
          onCancel={onCancel}
        >
          内容
        </Modal>,
      );
    });
    expect(component.root.findByType('h4').children).toEqual(['标题']);
    const buttons = component.root.findAllByType('button');
    await act(async () => {
      await buttons[buttons.length - 2].props.onClick({});
    });
    expect(onConfirm).toHaveBeenCalled();
    let cancelModal!: TestRenderer.ReactTestRenderer;
    act(() => {
      cancelModal = TestRenderer.create(
        <Modal
          isOpen
          usePortal={false}
          title="标题"
          icon="user"
          cancelText="取消"
          onConfirm={onConfirm}
          onCancel={onCancel}
        >
          内容
        </Modal>,
      );
    });
    const cancelButtons = cancelModal.root.findAllByType('button');
    await act(async () => {
      await cancelButtons[cancelButtons.length - 1].props.onClick({});
    });
    expect(onCancel).toHaveBeenCalled();
  });

  it('Should hide footer buttons', () => {
    let component!: TestRenderer.ReactTestRenderer;
    act(() => {
      component = TestRenderer.create(<Modal isOpen usePortal={false} useButton={false} content="仅内容" />);
    });
    expect(component.root.findByProps({ className: 'w-modal-body' }).children).toEqual(['仅内容']);
  });

  it('Should call onClose for a click on the backdrop', () => {
    jest.useFakeTimers();
    const onClose = jest.fn();
    function Demo() {
      const [isOpen, setIsOpen] = useState(false);
      return (
        <div>
          <button onClick={() => setIsOpen(true)}>打开</button>
          <Modal
            isOpen={isOpen}
            onClose={(evn) => {
              onClose(evn.type);
              setIsOpen(false);
            }}
          >
            内容
          </Modal>
        </div>
      );
    }
    render(<Demo />);
    fireEvent.click(screen.getByText('打开'));
    fireEvent.mouseDown(document.querySelector('.w-overlay-container')!);
    expect(onClose.mock.calls).toEqual([['mousedown']]);
    domAct(() => {
      jest.runAllTimers();
    });
    expect(screen.queryByText('内容')).toBeNull();

    fireEvent.click(screen.getByText('打开'));
    expect(screen.getByText('内容')).toBeTruthy();
    jest.useRealTimers();
  });

  it('Should show a modal from the imperative API', () => {
    act(() => {
      Modal.show({ title: '提示', children: '内容', usePortal: false });
    });
    const node = document.getElementById('uiw-modal-call-show-element');
    expect(node).toBeTruthy();
    node?.remove();
  });
});
