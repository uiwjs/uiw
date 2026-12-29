import Checkbox, { CheckboxGroup } from '../';

describe('checkbox barrel', () => {
  it('Should export Checkbox and Group', () => {
    expect(Checkbox).toBeTruthy();
    expect(CheckboxGroup).toBeTruthy();
  });
});
