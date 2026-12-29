import React from 'react';
import Modal, { ModalProps } from './';
import renderRoot from './renderRoot';

export default function CallShow(props?: Omit<ModalProps, 'onClosed' | 'isOpen'> & { children?: React.ReactNode }) {
  const { title = '提示框', children, ...other } = props || {};
  const dv = document.createElement('div');
  dv.id = 'uiw-modal-call-show-element';
  document.body.appendChild(dv);
  let unmount = () => {};
  unmount = renderRoot(
    <Modal
      {...other}
      title={title}
      isOpen={true}
      onClosed={() => {
        unmount();
        dv.remove();
      }}
    >
      {children}
    </Modal>,
    dv,
  );
}
