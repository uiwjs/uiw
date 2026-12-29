import { render } from '@testing-library/react';
import Steps from '../';

it('Should add the className to <Steps />', () => {
  const { container } = render(
    <Steps className="custom" progressDot>
      <Steps.Step title="One" />
    </Steps>,
  );
  expect((container.firstChild as HTMLElement).className).toBe('w-steps custom w-steps-horizontal w-steps-dot');
});
