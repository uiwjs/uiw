import { createRef } from 'react';
import { act, render } from '@testing-library/react';
import Carousel, { CarouselRef } from '../';

describe('<Carousel /> autoPlay', () => {
  beforeEach(() => jest.useFakeTimers());
  afterEach(() => jest.useRealTimers());

  const setup = (autoPlay: boolean) => {
    const ref = createRef<CarouselRef>();
    const afterChange = jest.fn();
    const getElement = (play: boolean) => (
      <Carousel ref={ref} autoPlay={play} palyTime={1000} afterChange={afterChange}>
        <div>1</div>
        <div>2</div>
        <div>3</div>
      </Carousel>
    );
    const { rerender } = render(getElement(autoPlay));
    rerender(getElement(!autoPlay));
    act(() => ref.current!.nextSlide());
    act(() => void jest.advanceTimersByTime(1000));
    return afterChange;
  };

  it('Should not play again after nextSlide when autoPlay was turned off', () => {
    expect(setup(true)).not.toHaveBeenCalled();
  });

  it('Should keep playing after nextSlide when autoPlay was turned on', () => {
    expect(setup(false)).toHaveBeenCalledTimes(1);
  });
});
