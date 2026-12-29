import React from 'react';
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

  it('Should show a modal from the imperative API', () => {
    act(() => {
      Modal.show({ title: '提示', children: '内容', usePortal: false });
    });
    const node = document.getElementById('uiw-modal-call-show-element');
    expect(node).toBeTruthy();
    node?.remove();
  });
});
