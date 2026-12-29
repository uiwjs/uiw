import React from 'react';
import TestRenderer, { act } from 'react-test-renderer';
import Notify from '../';
import Container from '../Container';

describe('Notify', () => {
  beforeEach(() => jest.useFakeTimers());
  afterEach(() => {
    act(() => {
      jest.runOnlyPendingTimers();
    });
    jest.useRealTimers();
    document.body.innerHTML = '';
  });

  it.each(['open', 'success', 'warning', 'info', 'error'] as const)('Should create a %s notification', (type) => {
    act(() => {
      Notify[type]({ title: type, description: '内容', duration: 1 });
    });
    expect(document.body.querySelector('.w-notify-warpper')).toBeTruthy();
  });
});

describe('<Container />', () => {
  it('Should create and close a notification', () => {
    let component!: TestRenderer.ReactTestRenderer;
    act(() => {
      component = TestRenderer.create(<Container />);
    });
    const instance = component.getInstance() as any;
    act(() => {
      instance.create({
        placement: 'topRight',
        key: '1',
        title: '通知',
        description: '内容',
        type: 'open',
        isOpen: true,
      });
    });
    act(() => instance.closed('1', 'topRight'));
    act(() => instance.closed('', 'topRight'));
  });
});
