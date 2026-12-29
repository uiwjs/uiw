import { act } from '@testing-library/react';
import Notify from '../';

describe('Notify with the same options twice', () => {
  beforeEach(() => jest.useFakeTimers());
  afterEach(() => jest.useRealTimers());

  it('Should not change the options', () => {
    const options = { title: 'Saved', duration: 2 };
    act(() => Notify.success(options));
    expect(options).toEqual({ title: 'Saved', duration: 2 });
    act(() => void jest.advanceTimersByTime(2000));
  });

  it('Should close both after the duration', () => {
    const onClose = jest.fn();
    const options = { title: 'Saved', duration: 2, onClose };
    act(() => Notify.success(options));
    act(() => void jest.advanceTimersByTime(2000));
    expect(onClose).toHaveBeenCalledTimes(1);

    act(() => Notify.error(options));
    act(() => void jest.advanceTimersByTime(1999));
    expect(onClose).toHaveBeenCalledTimes(1);
    act(() => void jest.advanceTimersByTime(1));
    expect(onClose).toHaveBeenCalledTimes(2);
  });
});
