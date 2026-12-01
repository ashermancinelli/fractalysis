import React from 'react';
import ReactDOM from 'react-dom';
import { Simulate } from 'react-dom/test-utils';
import Vec2 from './Vec2';

it('accepts zero and decimals while preserving the current other coordinates', () => {
  const div = document.createElement('div');
  let value = [0.36, 0.06, 0.01];
  const render = () =>
    ReactDOM.render(
      <Vec2
        label="Camera"
        value={value}
        onChange={next => {
          value = next;
          render();
        }}
      />,
      div
    );
  render();
  Simulate.change(div.querySelectorAll('input')[0], { target: { value: '0' } });
  Simulate.change(div.querySelectorAll('input')[1], {
    target: { value: '-0.125' }
  });
  expect(value).toEqual([0, -0.125, 0.01]);
  value = [1, 2, 3];
  render();
  Simulate.change(div.querySelectorAll('input')[2], {
    target: { value: '0.02' }
  });
  expect(value).toEqual([1, 2, 0.02]);
  ReactDOM.unmountComponentAtNode(div);
});
