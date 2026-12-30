import { act, fireEvent } from '@testing-library/react';
import Notify from '../';

const getButtons = () => document.querySelectorAll('.w-notify-warpper button');

const clickClose = async (index: number) => {
  await act(async () => void fireEvent.click(getButtons()[index]));
  act(() => void jest.advanceTimersByTime(500));
  act(() => jest.runAllTicks());
};

describe('Notify close button', () => {
  beforeEach(() => jest.useFakeTimers());
  afterEach(() => jest.useRealTimers());

  it('Should call onClose once and remove the last notification', async () => {
    const onClose = jest.fn();
    const onCloseSecond = jest.fn();
    act(() => Notify.success({ title: 'First', duration: 2, onClose }));
    act(() => Notify.success({ title: 'Second', duration: null as any, onClose: onCloseSecond }));

    await clickClose(0);
    expect(onClose).toHaveBeenCalledTimes(1);
    expect(onCloseSecond).not.toHaveBeenCalled();
    act(() => void jest.advanceTimersByTime(3000));
    expect(onClose).toHaveBeenCalledTimes(1);

    await clickClose(getButtons().length - 1);
    expect(onCloseSecond).toHaveBeenCalledTimes(1);
    expect(document.querySelector('.w-notify-warpper')).toBeNull();
  });
});
