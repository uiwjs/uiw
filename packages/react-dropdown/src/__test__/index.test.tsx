import React from 'react';
import TestRenderer, { act } from 'react-test-renderer';
import Dropdown from '../';

jest.mock('@uiw/react-overlay', () => ({ __esModule: true, default: () => null }));

describe('<Dropdown />', () => {
  it('Should render the trigger child', () => {
    let component!: TestRenderer.ReactTestRenderer;
    act(() => {
      component = TestRenderer.create(
        <Dropdown menu={<div>菜单</div>} className="custom">
          <button>打开</button>
        </Dropdown>,
      );
    });
    expect(component.root.findByType('button').children).toEqual(['打开']);
  });
});
