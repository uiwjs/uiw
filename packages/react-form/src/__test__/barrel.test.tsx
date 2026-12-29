import Form, { FormItem } from '../';

describe('form barrel', () => {
  it('Should export Form and FormItem', () => {
    expect(Form).toBeTruthy();
    expect(FormItem).toBeTruthy();
  });
});
