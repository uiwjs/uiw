import React from 'react';
import TestRenderer, { act } from 'react-test-renderer';
import FileInput from '../';
import { getAcceptTypeString, getBase64, getListFiles, isUploadType, openFileDialog } from '../utils';

const fileItem = { name: 'a.png', dataURL: 'data:image/png;base64,aaa' };

describe('<FileInput />', () => {
  it('Should render the default file input', () => {
    let component!: TestRenderer.ReactTestRenderer;
    act(() => {
      component = TestRenderer.create(<FileInput dataLabel="选择文件" />);
    });
    expect(component.root.findByType('input').props.type).toBe('file');
  });

  it('Should render picture, text and card lists', async () => {
    const onChange = jest.fn();
    const onPreview = jest.fn();
    let picture!: TestRenderer.ReactTestRenderer;
    let text!: TestRenderer.ReactTestRenderer;
    let card!: TestRenderer.ReactTestRenderer;
    act(() => {
      picture = TestRenderer.create(
        <FileInput uploadType="picture" value={[fileItem]} onChange={onChange} onPreview={onPreview}>
          <button>添加</button>
        </FileInput>,
      );
      text = TestRenderer.create(<FileInput uploadType="text" value={[fileItem]} />);
      card = TestRenderer.create(
        <FileInput uploadType="card" value={[fileItem]} maxNumber={2} onChange={onChange} onPreview={onPreview}>
          上传
        </FileInput>,
      );
    });
    act(() => picture.root.findByType('button').props.onClick());
    const preview = picture.root.findByProps({ className: 'w-fileinput-list-actions-search' });
    act(() => preview.props.onClick());
    expect(onPreview).toHaveBeenCalled();
    const remove = picture.root.findByProps({ className: 'w-fileinput-list-picture-icon' });
    act(() => remove.props.onClick());
    expect(onChange).toHaveBeenCalled();
    expect(text.root.findByProps({ className: 'w-fileinput-list-text-text' }).children).toEqual(['a.png']);
    expect(card.root.findByProps({ className: 'w-fileinput-card-box w-fileinput-card-btn' })).toBeTruthy();
    const cardPreview = card.root.findAll((node) =>
      String(node.props.className || '').includes('w-fileinput-card-actions-remove'),
    );
    act(() => cardPreview[0].props.onClick());
    act(() => cardPreview[1].props.onClick());
    act(() => card.root.findByProps({ className: 'w-fileinput-card-box w-fileinput-card-btn' }).props.onClick());
    const file = new File(['hello'], 'hello.png', { type: 'image/png' });
    const files = { 0: file, length: 1, item: () => file };
    await act(async () => {
      await card.root.findByType('input').props.onChange({ target: { files } });
    });
  });

  it('Should ignore unknown upload types', () => {
    let component!: TestRenderer.ReactTestRenderer;
    act(() => {
      component = TestRenderer.create(<FileInput uploadType={'other' as any} />);
    });
    expect(component.toJSON()).toBeNull();
  });
});

describe('file-input utils', () => {
  it('Should build accept strings and detect upload types', async () => {
    expect(getAcceptTypeString(['png', 'jpg'])).toBe('.png, .jpg');
    expect(getAcceptTypeString()).toBe('image/*');
    expect(isUploadType('card')).toBe(true);
    expect(isUploadType('input')).toBe(false);
    const click = jest.fn();
    openFileDialog({ current: { click } });
    expect(click).toHaveBeenCalled();
    const file = new File(['hello'], 'hello.txt', { type: 'text/plain' });
    await expect(getBase64(file)).resolves.toContain('data:');
    const files = {
      0: file,
      length: 1,
      item: () => file,
    } as unknown as FileList;
    const list = await getListFiles(files, 'dataURL');
    expect(list[0].name).toBe('hello.txt');
  });
});
