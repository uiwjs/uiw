import React from 'react';
import TestRenderer, { act } from 'react-test-renderer';
import Carousel, { CarouselRef } from '../';

describe('<Carousel />', () => {
  beforeEach(() => jest.useFakeTimers());
  afterEach(() => jest.useRealTimers());

  it('Should render slides and move with the ref API', () => {
    const ref = React.createRef<CarouselRef>();
    const afterChange = jest.fn();
    const beforeChange = jest.fn();
    let component!: TestRenderer.ReactTestRenderer;
    act(() => {
      component = TestRenderer.create(
        <Carousel
          ref={ref}
          autoPlay={false}
          afterChange={afterChange}
          beforeChange={beforeChange}
          width={200}
          height={80}
        >
          <div>1</div>
          <div>2</div>
        </Carousel>,
      );
    });
    const tree = component.toJSON();
    if (tree && !Array.isArray(tree)) {
      expect(tree.props.className).toBe('w-carousel');
    }
    act(() => ref.current!.nextSlide());
    act(() => ref.current!.prevSlide());
    act(() => ref.current!.gotoSlide(1));
    act(() => ref.current!.gotoSlide(9));
    act(() => ref.current!.gotoSlide(-1));
    act(() => ref.current!.stopPlay());
  });

  it('Should auto play vertically', () => {
    let component!: TestRenderer.ReactTestRenderer;
    act(() => {
      component = TestRenderer.create(
        <Carousel direction="vertical" palyTime={100} scrollTime={50}>
          <div>1</div>
          <div>2</div>
        </Carousel>,
      );
    });
    act(() => {
      jest.advanceTimersByTime(400);
    });
    act(() => component.unmount());
  });
});
