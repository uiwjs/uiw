import React from 'react';
import TestRenderer from 'react-test-renderer';
import AutoLink from '../';

describe('<AutoLink />', () => {
  it('Should convert urls into anchors', () => {
    const component = TestRenderer.create(
      <AutoLink text="Visit https://uiwjs.github.io and example.com now" target="_blank" />,
    );
    const links = component.root.findAllByType('a');
    expect(links).toHaveLength(2);
    expect(links[0].props.href).toBe('https://uiwjs.github.io');
    expect(links[1].props.href).toBe('http://example.com');
    expect(links[0].props.target).toBe('_blank');
  });

  it('Should render plain text when there is no url', () => {
    const component = TestRenderer.create(<AutoLink text="hello world" />);
    expect(component.root.findAllByType('a')).toHaveLength(0);
  });
});
