import React from 'react';
import ReactDOM from 'react-dom';

type Root = {
  render: (children: React.ReactNode) => void;
  unmount: () => void;
};

type CreateRoot = (container: Element | DocumentFragment) => Root;

function getCreateRoot(): CreateRoot | undefined {
  try {
    // React 18+ 提供 react-dom/client；React 16/17 没有这个入口。
    // eslint-disable-next-line global-require, @typescript-eslint/no-var-requires
    const client = require('react-dom/client') as { createRoot?: CreateRoot };
    return client.createRoot;
  } catch (error) {
    return undefined;
  }
}

export default function renderRoot(element: React.ReactElement, container: Element) {
  const createRoot = getCreateRoot();
  if (createRoot) {
    const root = createRoot(container);
    ReactDOM.flushSync(() => {
      root.render(element);
    });
    return () => {
      root.unmount();
    };
  }
  ReactDOM.render(element, container);
  return () => {
    ReactDOM.unmountComponentAtNode(container);
  };
}
