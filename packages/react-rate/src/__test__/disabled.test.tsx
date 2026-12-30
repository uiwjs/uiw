import { fireEvent, render } from '@testing-library/react';
import Rate from '../';

describe('<Rate disabled />', () => {
  it('Should not change the value', () => {
    const onChange = jest.fn();
    const onHoverChange = jest.fn();
    const { container } = render(<Rate disabled value={2} onChange={onChange} onHoverChange={onHoverChange} />);
    const star = container.querySelectorAll('.w-rate > span')[3];
    fireEvent.mouseMove(star);
    fireEvent.click(star);
    expect(onHoverChange).not.toHaveBeenCalled();
    expect(onChange).not.toHaveBeenCalled();
    expect(container.querySelectorAll('.star-on')).toHaveLength(2);
  });
});
