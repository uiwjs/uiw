import React from 'react';
import { createRoot } from 'react-dom/client';
import { act } from 'react-dom/test-utils';
import Portal from '../';

describe('<Portal />', () => {
  it('Should mount children into the container', () => {
    const mount = document.createElement('div');
    const container = document.createElement('div');
    document.body.appendChild(mount);
    document.body.appendChild(container);
    const root = createRoot(mount);
    act(() => {
      root.render(
        <Portal container={container}>
          <span>portal</span>
        </Portal>,
      );
    });
    expect(container.textContent).toBe('portal');
    act(() => {
      root.unmount();
    });
    expect(container.childNodes).toHaveLength(0);
    mount.remove();
    container.remove();
  });
});
