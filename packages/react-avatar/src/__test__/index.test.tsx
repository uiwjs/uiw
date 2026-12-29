import React from 'react';
import TestRenderer, { act } from 'react-test-renderer';
import Avatar from '../';

describe('<Avatar />', () => {
  it('Should output a Avatar', () => {
    const component = TestRenderer.create(<Avatar icon="user" />);
    let tree = component.toJSON();
    if (tree && !Array.isArray(tree)) {
      expect(tree.type).toBe('span');
      expect(tree.props.className).toBe('w-avatar w-avatar-default w-avatar-circle');
      expect(tree.children).toHaveLength(1);
      if (tree.children && tree.children[0]) {
        expect((tree.children[0] as any).type).toBe('span');
        expect((tree.children[0] as any).props.className).toBe('w-icon w-icon-middle');
        expect((tree.children[0] as any).props.style).toEqual({
          fill: 'currentColor',
        });
      }
    }

    expect(component.root.props).toEqual({
      icon: 'user',
    });
    expect(component.root.children).toHaveLength(1);
  });

  it('Should render an image and fall back after an error', () => {
    const onError = jest.fn(() => true);
    let component!: TestRenderer.ReactTestRenderer;
    act(() => {
      component = TestRenderer.create(
        <Avatar src="/avatar.png" alt="头像" size="large" shape="square" onError={onError} />,
      );
    });
    const img = component.root.findByType('img');
    expect(img.props.src).toBe('/avatar.png');
    act(() => img.props.onError({}));
    expect(onError).toHaveBeenCalled();
  });

  it('Should keep the image when onError returns false', () => {
    let component!: TestRenderer.ReactTestRenderer;
    act(() => {
      component = TestRenderer.create(<Avatar src="/avatar.png" onError={() => false} icon={<i>U</i>} />);
    });
    act(() => component.root.findByType('img').props.onError({}));
    expect(component.root.findByType('img')).toBeTruthy();
  });

  it('Should render a custom icon element', () => {
    const component = TestRenderer.create(<Avatar icon={<i>U</i>} />);
    expect(component.root.findByType('i').children).toEqual(['U']);
  });
});
