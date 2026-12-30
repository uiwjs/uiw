import React from 'react';
import TestRenderer from 'react-test-renderer';
import { Row, Col } from '../';

describe('<Grid />', () => {
  it('Should output a Row with Col children and gutter', () => {
    const component = TestRenderer.create(
      <Row gutter={16} justify="center" align="middle">
        <Col span={12} fixed grow={1} align="top">
          左侧
        </Col>
        <Col span={12}>右侧</Col>
        plain
      </Row>,
    );
    const tree = component.toJSON();
    if (tree && !Array.isArray(tree)) {
      expect(tree.type).toBe('div');
      expect(tree.props.className).toBe('w-row w-row-align-middle w-row-justify-center');
      expect((tree.children![0] as any).props.className).toBe(
        'w-col w-col-12 w-col-fixed w-col-align-top w-col-grow-1',
      );
      expect((tree.children![0] as any).props.style).toEqual({ paddingLeft: 8, paddingRight: 8 });
    }
  });

  it('Should set grow without fixed', () => {
    const className = (col: JSX.Element) => (TestRenderer.create(col).toJSON() as any).props.className;
    expect(className(<Col grow={2} />)).toBe('w-col w-col-grow-2');
    expect(className(<Col fixed />)).toBe('w-col w-col-fixed');
  });
});
