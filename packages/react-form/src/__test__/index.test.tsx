import React from 'react';
import TestRenderer, { act } from 'react-test-renderer';
import Form from '../';
import Input from '@uiw/react-input';
import Checkbox from '@uiw/react-checkbox';
import { Radio } from '@uiw/react-radio';

describe('<Form />', () => {
  it('Should render fields and submit values', () => {
    const onSubmit = jest.fn();
    const onChange = jest.fn();
    const afterSubmit = jest.fn();
    const ref = React.createRef<any>();
    let component!: TestRenderer.ReactTestRenderer;
    act(() => {
      component = TestRenderer.create(
        <Form
          ref={ref}
          onSubmit={onSubmit}
          onChange={onChange}
          afterSubmit={afterSubmit}
          fields={{
            name: {
              label: '姓名',
              required: true,
              initialValue: 'uiw',
              children: <Input />,
            },
            agree: {
              label: '同意',
              initialValue: false,
              children: <Checkbox />,
            },
            group: {
              label: '多选',
              initialValue: ['a'],
              children: <Checkbox.Group options={[{ label: 'A', value: 'a' }]} />,
            },
            kind: {
              label: '单选',
              initialValue: 'a',
              children: <Radio value="a">A</Radio>,
            },
          }}
        >
          {({ fields, canSubmit, resetForm }) => (
            <div>
              {fields!.name}
              {fields!.agree}
              {fields!.group}
              {fields!.kind}
              <button type="submit" disabled={!canSubmit!()}>
                提交
              </button>
              <button type="button" onClick={resetForm}>
                重置
              </button>
            </div>
          )}
        </Form>,
      );
    });
    const inputs = component.root.findAllByType('input');
    act(() => inputs[0].props.onChange({ target: { value: 'hello' }, persist: () => {} }));
    expect(onChange).toHaveBeenCalled();
    act(() => inputs[1].props.onChange({ target: { type: 'checkbox', checked: true }, persist: () => {} }));
    act(() =>
      inputs[inputs.length - 1].props.onChange({
        target: { type: 'radio', value: 'a', checked: true },
        persist: () => {},
      }),
    );
    act(() => component.root.findByType('form').props.onSubmit({ preventDefault: () => {} }));
    expect(onSubmit).toHaveBeenCalled();
    expect(afterSubmit).toHaveBeenCalled();
    expect(ref.current.getFieldValues()).toBeTruthy();
    expect(ref.current.getError()).toBeTruthy();
    act(() => ref.current.setFieldValue('name', 'reset'));
    act(() => ref.current.setFields({ name: 'next' }));
    act(() => ref.current.resetForm());
    act(() => ref.current.onSubmit({ preventDefault: () => {} }));
  });

  it('Should keep all values when setFieldValue is called more than once', () => {
    const ref = React.createRef<any>();
    let component!: TestRenderer.ReactTestRenderer;
    act(() => {
      component = TestRenderer.create(
        <Form
          ref={ref}
          fields={{
            province: {
              initialValue: 'a',
              children: <Input onChange={() => ref.current.setFieldValue('city', '')} />,
            },
            city: { initialValue: 'a1', children: <Input /> },
          }}
        >
          {({ fields }) => (
            <div>
              {fields!.province}
              {fields!.city}
            </div>
          )}
        </Form>,
      );
    });
    act(() => {
      ref.current.setFieldValue('province', 'b');
      ref.current.setFieldValue('city', 'b1');
    });
    expect(ref.current.getFieldValues()).toEqual({ province: 'b', city: 'b1' });
    // Another field is reset in the onChange of a field
    act(() => component.root.findAllByType('input')[0].props.onChange({ target: { value: 'c' } }));
    expect(ref.current.getFieldValues()).toEqual({ province: 'c', city: '' });
  });

  it('Should show validation errors and inline labels', () => {
    const onSubmitError = jest.fn(() => ({ name: '必填' }));
    let component!: TestRenderer.ReactTestRenderer;
    act(() => {
      component = TestRenderer.create(
        <Form
          onSubmit={() => {
            throw new Error('fail');
          }}
          onSubmitError={onSubmitError}
          fields={{
            name: {
              label: '姓名',
              inline: true,
              help: '帮助',
              initialValue: '',
              validator: (value) => (!value ? '必填' : undefined),
              children: ({ onChange }) => <input name="name" onChange={onChange} />,
            },
          }}
        >
          {({ fields, canSubmit }) => (
            <div>
              {fields!.name}
              <span>{String(canSubmit!())}</span>
            </div>
          )}
        </Form>,
      );
    });
    expect(component.root.findByType('span').children).toEqual(['false']);
    act(() => component.root.findByType('form').props.onSubmit({ preventDefault: () => {} }));
    expect(onSubmitError).toHaveBeenCalled();
  });

  it('Should wait for async submit', async () => {
    const onSubmit = jest.fn(() => Promise.resolve('ok'));
    const afterSubmit = jest.fn();
    let component!: TestRenderer.ReactTestRenderer;
    act(() => {
      component = TestRenderer.create(
        <Form
          resetOnSubmit
          onSubmit={onSubmit}
          afterSubmit={afterSubmit}
          fields={{ name: { initialValue: 'a', children: <input /> } }}
        >
          {({ fields }) => <div>{fields!.name}</div>}
        </Form>,
      );
    });
    await act(async () => {
      await component.root.findByType('form').props.onSubmit({ preventDefault: () => {} });
    });
    expect(afterSubmit).toHaveBeenCalled();
  });

  it('Should handle a rejected submit', async () => {
    const onSubmit = jest.fn(() => Promise.reject(new Error('no')));
    const onSubmitError = jest.fn(() => ({ name: '失败' }));
    let component!: TestRenderer.ReactTestRenderer;
    act(() => {
      component = TestRenderer.create(
        <Form
          onSubmit={onSubmit}
          onSubmitError={onSubmitError}
          fields={{ name: { initialValue: 'a', children: <input /> } }}
        >
          {({ fields }) => <div>{fields!.name}</div>}
        </Form>,
      );
    });
    await act(async () => {
      await component.root.findByType('form').props.onSubmit({ preventDefault: () => {} });
    });
    expect(onSubmitError).toHaveBeenCalled();
  });
});
