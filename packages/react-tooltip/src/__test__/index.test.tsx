import React from 'react';
import TestRenderer, { act } from 'react-test-renderer';
import Tooltip from '../';

jest.mock('@uiw/react-overlay', () => ({ __esModule: true, default: () => null }));

describe('<Tooltip />', () => {
  it('Should wrap text children and render content', () => {
    let component!: TestRenderer.ReactTestRenderer;
    act(() => {
      component = TestRenderer.create(
        <Tooltip content="提示" visibleArrow={false} isOpen usePortal={false}>
          悬停
        </Tooltip>,
      );
    });
    expect(component.root.findByType('span').children).toEqual(['悬停']);
  });

  it('Should keep element children', () => {
    let component!: TestRenderer.ReactTestRenderer;
    act(() => {
      component = TestRenderer.create(
        <Tooltip content="提示" isOpen usePortal={false}>
          <button>按钮</button>
        </Tooltip>,
      );
    });
    expect(component.root.findByType('button').children).toEqual(['按钮']);
  });
});
