import React from 'react';
import TestRenderer, { act } from 'react-test-renderer';
import Icon from '@uiw/react-icon';
import Calendar, { CalendarProps } from '../';

const getTitle = (component: TestRenderer.ReactTestRenderer) =>
  component.root.findByProps({ className: 'w-calendar-title' }).children.join('');

const create = (props: CalendarProps) => {
  let component!: TestRenderer.ReactTestRenderer;
  act(() => {
    component = TestRenderer.create(<Calendar {...props} />);
  });
  return component;
};

const page = (component: TestRenderer.ReactTestRenderer, type: 'prev' | 'next') =>
  act(() => component.root.findAllByType(Icon)[type === 'prev' ? 0 : 1].props.onClick());

describe('<Calendar />', () => {
  it('Should follow the panelDate', () => {
    const component = create({ panelDate: new Date(2023, 0, 15) });
    expect(getTitle(component)).toBe('2023/01');

    act(() => component.update(<Calendar panelDate={new Date(2023, 5, 15)} />));
    expect(getTitle(component)).toBe('2023/06');
    page(component, 'next');
    expect(getTitle(component)).toBe('2023/07');

    // The same day in a new object does not turn the page back
    act(() => component.update(<Calendar panelDate={new Date(2023, 5, 15)} />));
    expect(getTitle(component)).toBe('2023/07');
  });

  it('Should turn the page from the month of the selected day', () => {
    const component = create({ panelDate: new Date(2023, 0, 15) });
    // The first cell is January 1, the last one February 11
    const cells = component.root.findAll((node) => node.type === 'div' && !!node.props.onClick);
    act(() => cells[cells.length - 1].props.onClick());
    expect(getTitle(component)).toBe('2023/02');
    page(component, 'next');
    expect(getTitle(component)).toBe('2023/03');
  });

  it('Should not skip a month that is too short, or change the panelDate', () => {
    const panelDate = new Date(2023, 0, 31);
    const onPaging = jest.fn();
    const component = create({ panelDate, onPaging });
    page(component, 'next');
    expect(getTitle(component)).toBe('2023/02');
    expect(onPaging).toHaveBeenCalledWith('next', 2, new Date(2023, 1, 28));
    expect(panelDate).toEqual(new Date(2023, 0, 31));
  });

  it('Should render day labels from data', () => {
    const component = create({
      panelDate: new Date(2023, 0, 15),
      data: [
        { date: '15', label: '每天' },
        { date: '01/15', label: '每月' },
        { date: '2023/01/15', label: '当天' },
      ],
    });
    const labels = component.root.findAll((node) => ['每天', '每月', '当天'].includes(node.children?.[0] as string));
    expect(labels.length).toBeGreaterThan(0);
  });
});
