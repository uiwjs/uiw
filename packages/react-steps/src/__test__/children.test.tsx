import { render } from '@testing-library/react';
import Steps from '../';

describe('<Steps /> with a step that is not rendered', () => {
  it.each([null, undefined, false])('Should skip the child %s', (child) => {
    const { container } = render(
      <Steps current={1}>
        <Steps.Step title="One" />
        {child}
        <Steps.Step title="Two" />
        <Steps.Step title="Three" />
      </Steps>,
    );
    const steps = [...container.querySelectorAll('.w-steps-item')];
    expect(steps.map((step) => step.querySelector('.w-steps-item-title')!.textContent)).toEqual([
      'One',
      'Two',
      'Three',
    ]);
    expect(steps.map((step) => /w-steps-item-(\w+)/.exec(step.className)![1])).toEqual(['finish', 'process', 'wait']);
    expect(steps.map((step) => step.querySelector('.w-steps-item-head')!.textContent)).toEqual(['', '2', '3']);
  });
});
