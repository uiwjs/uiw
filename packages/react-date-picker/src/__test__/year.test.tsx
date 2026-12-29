import React from 'react';
import TestRenderer, { act } from 'react-test-renderer';
import { DatePickerYear } from '../DatePickerYear';
import { DatePickerCaption } from '../DatePickerCaption';
import { DatePickerMonth } from '../DatePickerMonth';

describe('<DatePickerYear />', () => {
  it('Should select a year and page the panel', () => {
    const onSelected = jest.fn();
    let component!: TestRenderer.ReactTestRenderer;
    act(() => {
      component = TestRenderer.create(<DatePickerYear panelDate={new Date(2023, 0, 1)} onSelected={onSelected} />);
    });
    const items = component.root.findAllByType('span');
    act(() => items[0].props.onClick());
    act(() => items[5].props.onClick());
    expect(onSelected).toHaveBeenCalled();
    act(() => items[items.length - 1].props.onClick());
  });
});

describe('<DatePickerCaption />', () => {
  it('Should click caption panes', () => {
    const onSelected = jest.fn();
    let component!: TestRenderer.ReactTestRenderer;
    act(() => {
      component = TestRenderer.create(
        <DatePickerCaption panelDate={new Date(2023, 0, 1)} todayButton="今天" onSelected={onSelected} />,
      );
    });
    component.root.findAll((node) => node.props.onClick).forEach((node) => act(() => node.props.onClick()));
    expect(onSelected).toHaveBeenCalled();
  });
});

describe('<DatePickerMonth />', () => {
  it('Should select a month', () => {
    const onSelected = jest.fn();
    let component!: TestRenderer.ReactTestRenderer;
    act(() => {
      component = TestRenderer.create(<DatePickerMonth panelDate={new Date(2023, 5, 1)} onSelected={onSelected} />);
    });
    act(() => component.root.findAllByType('span')[0].props.onClick());
    expect(onSelected).toHaveBeenCalledWith(0, false);
  });
});
