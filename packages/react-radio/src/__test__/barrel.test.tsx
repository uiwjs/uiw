import { Radio, RadioGroup, RadioButton } from '../';

describe('radio barrel', () => {
  it('Should export radio components', () => {
    expect(Radio).toBeTruthy();
    expect(RadioGroup).toBeTruthy();
    expect(RadioButton).toBeTruthy();
  });
});
