import React from 'react';
import TestRenderer, { act } from 'react-test-renderer';
import SearchSelect, { SearchSelectProps } from '../';

const option = [
  { label: 'Apple', value: 1 },
  { label: 'Banana', value: 2 },
];

// The dropdown is not needed here, and it measures DOM nodes
jest.mock('@uiw/react-dropdown', () => ({ __esModule: true, default: ({ children }: any) => children }));

const create = (props: Partial<SearchSelectProps>) => {
  let component!: TestRenderer.ReactTestRenderer;
  act(() => {
    component = TestRenderer.create(<SearchSelect option={option} {...props} />);
  });
  return component;
};
const getText = (component: TestRenderer.ReactTestRenderer) => component.root.findByType('input').props.value;

describe('<SearchSelect />', () => {
  it('Should select the defaultValue', () => {
    expect(getText(create({ defaultValue: 1 }))).toBe('Apple');
    expect(JSON.stringify(create({ mode: 'multiple', defaultValue: [1, 2] }).toJSON())).toMatch(/Apple.*Banana/);
  });

  it('Should prefer the value, and clear the selection when it is removed', () => {
    const component = create({ value: 2, defaultValue: 1 });
    expect(getText(component)).toBe('Banana');
    act(() => component.update(<SearchSelect option={option} defaultValue={1} />));
    expect(getText(component)).toBe('');
  });
});
