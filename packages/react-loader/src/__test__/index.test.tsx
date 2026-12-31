import React from 'react';
import TestRenderer from 'react-test-renderer';
import Loader from '../';

describe('<Loader />', () => {
  it('Should output a loader with tip', () => {
    const component = TestRenderer.create(
      <Loader tip="加载中" color="#fff" bgColor="#000" size="large" vertical>
        <div>内容</div>
      </Loader>,
    );
    const tree = component.toJSON();
    if (tree && !Array.isArray(tree)) {
      expect(tree.type).toBe('div');
      expect(tree.props.className).toBe('w-loader w-loader-large');
    }
    expect(component.root.findByProps({ className: 'w-loader-text w-loader-vertical' }).children).toEqual(['加载中']);
  });

  it('Should hide the indicator when loading is false', () => {
    const component = TestRenderer.create(
      <Loader loading={false}>
        <div>内容</div>
      </Loader>,
    );
    expect(component.root.findAllByProps({ className: 'w-loader-tips' })).toHaveLength(0);
  });

  it('Should render a custom indicator in fullscreen mode', () => {
    const component = TestRenderer.create(<Loader fullscreen indicator={<span>spin</span>} />);
    expect(component.root.findByType('span').children).toEqual(['spin']);
  });

  it('Should keep the child className when loading is false', () => {
    const component = TestRenderer.create(
      <Loader loading={false}>
        <div className="mine">内容</div>
      </Loader>,
    );
    const child = component.root.findByProps({ children: '内容' });
    expect(child.props.className.split(' ')).toEqual(expect.arrayContaining(['mine', 'w-loader-warp']));
    expect(child.props.className.split(' ')).not.toContain('w-loader-blur');
  });

  it('Should keep the child className together with loader classes when loading is true', () => {
    const component = TestRenderer.create(
      <Loader loading>
        <div className="mine">内容</div>
      </Loader>,
    );
    const child = component.root.findByProps({ children: '内容' });
    expect(child.props.className.split(' ')).toEqual(
      expect.arrayContaining(['mine', 'w-loader-warp', 'w-loader-blur']),
    );
  });
});
