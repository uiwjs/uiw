import React from 'react';
import { AlertProps } from '@uiw/react-alert';
import { randomid } from '@uiw/utils';
import Container, { Placement, ContainerNotifys } from './Container';
import renderRoot from './renderRoot';
import './style/index.less';

export interface NotificationCreateProps extends Omit<AlertProps, 'type' | 'icon'> {
  placement?: Placement;
  description?: React.ReactNode;
  type?: 'primary' | 'danger' | 'open' | 'success' | 'warning' | 'info' | 'error';
  icon?: AlertProps['icon'] | false;
  duration?: number;
  key?: string;
  willUnmount?: (props: NotificationCreateProps, notifys: ContainerNotifys) => void;
}

export type Notifys = { [key: string]: any };
export type NotifysDom = { [key: string]: HTMLDivElement };
export type NotifysUnmount = { [key: string]: () => void };

const notifys: Notifys = {};
const notifysDom: NotifysDom = {};
const notifysUnmount: NotifysUnmount = {};

export interface NotificationProps {
  (props: NotificationCreateProps, type: NotificationCreateProps['type']): void;
  [key: string]: () => void;
}

function NotificationCreate(options: NotificationCreateProps, type: NotificationCreateProps['type'] = 'open') {
  const props = { ...options };
  if (!props.placement) {
    props.placement = 'topRight';
  }
  props.type = type as NotificationCreateProps['type'];
  if (!props.icon && props.icon !== null && props.icon !== false) {
    switch (props.type) {
      case 'success':
        props.icon = 'circle-check';
        break;
      case 'warning':
        props.icon = 'warning';
        break;
      case 'info':
        props.icon = 'information';
        break;
      case 'error':
        props.icon = 'circle-close';
        break;
      default:
        break;
    }
  }
  switch (props.type) {
    case 'info':
      props.type = 'primary';
      break;
    case 'error':
      props.type = 'danger';
      break;
    default:
      break;
  }

  if (props.placement && !notifys[props.placement]) {
    const div = document.createElement('div');
    document.body.appendChild(div);
    div.className = ['w-notify-warpper', props.placement].filter(Boolean).join(' ').trim();
    notifysDom[props.placement] = div;
    let container: Container | null = null;
    notifysUnmount[props.placement] = renderRoot(
      <Container
        ref={(node) => {
          container = node;
        }}
      />,
      div,
    );
    notifys[props.placement] = container;
  }

  if (props.duration !== null) {
    props.duration = (props.duration || 4.5) * 1000;
  }

  if (notifys[props.placement]) {
    notifys[props.placement].create({
      ...props,
      duration: props.duration,
      key: randomid(),
      willUnmount(nprops: any, notifysChild: ContainerNotifys) {
        if (!nprops) return;
        nprops.onClose && nprops.onClose();
        const keys = Object.keys(notifysChild[props.placement as Placement]);
        if (keys.length === 0 && notifys[props.placement as Placement]) {
          const placement = props.placement as Placement;
          const wrapper = notifysDom[placement];
          const unmount = notifysUnmount[placement];
          delete notifys[placement];
          delete notifysUnmount[placement];
          delete notifysDom[placement];
          const cleanup = () => {
            unmount && unmount();
            if (wrapper && wrapper.parentNode) {
              wrapper.parentNode.removeChild(wrapper);
            }
          };
          if (typeof queueMicrotask === 'function') {
            queueMicrotask(cleanup);
          } else {
            setTimeout(cleanup, 0);
          }
        }
      },
    });
  }
}

['open', 'success', 'warning', 'info', 'error'].forEach((type) => {
  (NotificationCreate as NotificationProps)[type] = (options: NotificationCreateProps = {}) => {
    return NotificationCreate(options, type as NotificationCreateProps['type']);
  };
});

export interface NotificationApi {
  open(option: NotificationCreateProps): void;
  success(option: NotificationCreateProps): void;
  warning(option: NotificationCreateProps): void;
  info(option: NotificationCreateProps): void;
  error(option: NotificationCreateProps): void;
}

export default NotificationCreate as unknown as NotificationApi;
