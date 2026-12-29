import { fireEvent, render, screen } from '@testing-library/react';
import Checkbox from '@uiw/react-checkbox';
import Form from '../';

it('Should call onChange of a Checkbox.Group in <Form /> with the values', () => {
  const onChange = jest.fn();
  const children = (
    <Checkbox.Group onChange={onChange}>
      <Checkbox value="apple">Apple</Checkbox>
      <Checkbox value="pear">Pear</Checkbox>
    </Checkbox.Group>
  );
  render(
    <Form fields={{ fruit: { initialValue: ['apple'], children } }}>{({ fields }) => <div>{fields!.fruit}</div>}</Form>,
  );
  fireEvent.click(screen.getByLabelText('Pear'));
  expect(onChange).toHaveBeenCalledWith(expect.anything(), ['apple', 'pear']);
});
