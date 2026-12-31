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

  it('Should hide the icon when icon is false', () => {
    act(() => {
      Notify.success({ title: 'T', icon: false, duration: 1 });
    });
    const inner = document.body.querySelector('.w-modal-inner');
    expect(inner).toBeTruthy();
    expect(inner?.className).not.toContain('w-modal-shown-icon');
    expect(document.body.querySelector('.w-modal-header > .w-icon')).toBeNull();
  });

  it('Should keep the default icon when icon is omitted', () => {
    act(() => {
      Notify.success({ title: 'T', duration: 1 });
    });
    const inner = document.body.querySelector('.w-modal-inner');
    expect(inner).toBeTruthy();
    expect(inner?.className).toContain('w-modal-shown-icon');
    expect(document.body.querySelector('.w-modal-header > .w-icon')).toBeTruthy();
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
