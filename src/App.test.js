import React from 'react';
import ReactDOM from 'react-dom';
import App from './App';
import Fractal from './components/Fractal/Fractal';

// WebGL is verified in the browser; jsdom only exercises the layout lifecycle.
jest.mock('./components/Fractal/Fractal', () => jest.fn(() => null));

it('sizes the scene to its container and disconnects when unmounted', () => {
  let notifyResize;
  const observe = jest.fn();
  const disconnect = jest.fn();
  global.ResizeObserver = jest.fn(callback => {
    notifyResize = callback;
    return { observe, disconnect };
  });
  const div = document.createElement('div');
  ReactDOM.render(<App />, div);
  expect(observe).toHaveBeenCalledWith(div.querySelector('.scene'));
  notifyResize([{ contentRect: { width: 640.5, height: 480.5 } }]);
  const props = Fractal.mock.calls[Fractal.mock.calls.length - 1][0];
  expect(props.width).toBe(640);
  expect(props.height).toBe(480);
  ReactDOM.unmountComponentAtNode(div);
  expect(disconnect).toHaveBeenCalledTimes(1);
  delete global.ResizeObserver;
});
