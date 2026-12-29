import Progress from '../';

describe('progress barrel', () => {
  it('Should export Line and Circle', () => {
    expect(Progress.Line).toBeTruthy();
    expect(Progress.Circle).toBeTruthy();
  });
});
