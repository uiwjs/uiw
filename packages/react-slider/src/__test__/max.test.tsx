import { fireEvent, render } from '@testing-library/react';
import Slider from '../';

describe('<Slider /> max', () => {
  it.each([
    [200, 10],
    [180, 8],
    [0, 0],
  ])('Should not go over max when it is not a multiple of step, click at %i', (clientX, value) => {
    const onChange = jest.fn();
    const { container } = render(<Slider min={0} max={10} step={4} value={4} onChange={onChange} />);
    const slider = container.querySelector('.w-slider')!;
    Object.defineProperty(slider, 'clientWidth', { value: 200 });
    slider.getBoundingClientRect = () => ({ x: 0, y: 0 }) as DOMRect;
    fireEvent.click(slider, { clientX });
    expect(onChange).toHaveBeenCalledWith(value);
  });
});
