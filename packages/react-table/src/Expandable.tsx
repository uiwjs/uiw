import React from 'react';

interface ExpandableProps {
  onClick: (expand: boolean) => void;
  expandIcon: (expanded: boolean) => React.ReactNode;
  expand: boolean;
}
/**
 * 可展开配置
 */
export default function ExpandableComponent({ expand, onClick, expandIcon }: ExpandableProps) {
  return (
    <div
      style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}
      onClick={() => onClick(!expand)}
      children={expandIcon(expand)}
    />
  );
}
