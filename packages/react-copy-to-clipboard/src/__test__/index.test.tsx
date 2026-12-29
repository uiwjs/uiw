import React from 'react';
import TestRenderer, { act } from 'react-test-renderer';
import CopyToClipboard from '../';

jest.mock('@uiw/copy-to-clipboard', () => ({
  __esModule: true,
  default: (text: string, cb: (ok: boolean) => void) => cb(true),
}));

describe('<CopyToClipboard />', () => {
  it('Should copy the text on click', () => {
    const onClick = jest.fn();
    const component = TestRenderer.create(
      <CopyToClipboard text="hello" onClick={onClick}>
        复制
      </CopyToClipboard>,
    );
    act(() => component.root.findByType('span').props.onClick({}));
    expect(onClick).toHaveBeenCalledWith('hello', true, {});
  });

  it('Should report a failed copy when text is empty', () => {
    const onClick = jest.fn();
    const component = TestRenderer.create(<CopyToClipboard onClick={onClick} />);
    act(() => component.root.findByType('span').props.onClick({}));
    expect(onClick).toHaveBeenCalledWith('', false, {});
  });
});
