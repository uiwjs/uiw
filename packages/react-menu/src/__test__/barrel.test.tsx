import Menu from '../';

describe('menu barrel', () => {
  it('Should export Menu parts', () => {
    expect(Menu.Item).toBeTruthy();
    expect(Menu.SubMenu).toBeTruthy();
    expect(Menu.Divider).toBeTruthy();
  });
});
