import { act, fireEvent, render, screen } from '@testing-library/react';
import OverlayTrigger from '../';

describe('<OverlayTrigger /> handlers of the child', () => {
  beforeEach(() => jest.useFakeTimers());
  afterEach(() => jest.useRealTimers());

  it('Should call onFocus', () => {
    const onFocus = jest.fn();
    render(
      <OverlayTrigger trigger="focus" overlay={<div>Popup</div>}>
        <input onFocus={onFocus} />
      </OverlayTrigger>,
    );
    fireEvent.focus(screen.getByRole('textbox'));
    act(() => void jest.runOnlyPendingTimers());
    expect(onFocus).toHaveBeenCalledTimes(1);
    expect(screen.getByText('Popup')).toBeTruthy();
  });

  it('Should call each mouse handler once', () => {
    const handlers = {
      onMouseOver: jest.fn(),
      onMouseEnter: jest.fn(),
      onMouseOut: jest.fn(),
      onMouseLeave: jest.fn(),
    };
    render(
      <OverlayTrigger trigger="hover" overlay={<div>Tip</div>}>
        <button {...handlers}>Button</button>
      </OverlayTrigger>,
    );
    fireEvent.mouseOver(screen.getByText('Button'));
    act(() => void jest.runOnlyPendingTimers());
    expect(screen.getByText('Tip')).toBeTruthy();
    fireEvent.mouseOut(screen.getByText('Button'));
    for (const handler of Object.values(handlers)) {
      expect(handler).toHaveBeenCalledTimes(1);
    }
  });
});
