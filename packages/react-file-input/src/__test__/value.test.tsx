import { act, fireEvent, render, screen } from '@testing-library/react';
import FileInput from '../';

describe('<FileInput /> without a value', () => {
  // React only reports an endless update of an effect, so stop it there
  beforeEach(() => {
    jest.spyOn(console, 'error').mockImplementation((message) => {
      throw new Error(message);
    });
  });
  afterEach(() => jest.restoreAllMocks());

  it.each(['text', 'picture', 'card'])('Should keep the selected file, uploadType is %s', async (uploadType) => {
    const onChange = jest.fn();
    const { container } = render(<FileInput uploadType={uploadType as 'text'} onChange={onChange} />);
    const files = [new File(['a'], 'a.png', { type: 'image/png' })];
    const uploaded = new Promise((resolve) => onChange.mockImplementation(resolve));
    await act(async () => {
      fireEvent.change(container.querySelector('input[type=file]')!, { target: { files } });
      await uploaded;
    });
    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onChange.mock.calls[0][0]).toHaveLength(1);
    expect(container.querySelector('img') || screen.queryByText('a.png')).not.toBeNull();
  });
});
