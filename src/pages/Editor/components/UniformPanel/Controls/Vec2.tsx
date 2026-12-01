import React, { Component } from 'react';
import { Input } from 'semantic-ui-react';
import './Vec2.css';

interface IProps {
  label: string;
  value: Array<number>;
  onChange: (value: Array<number>) => void;
}

class Vec2 extends Component<IProps> {
  handleChange(index: number, next: number) {
    if (!Number.isFinite(next)) return;
    const values = this.props.value.map((value, i) =>
      i === index ? next : value
    );
    this.props.onChange(values);
  }
  render() {
    const { label, value } = this.props;

    return (
      <div className="uniform-control__vec2">
        <strong>{label}</strong>
        <div>
          {value.map((coordinate, index) => (
            <Input
              key={index}
              type="number"
              step="any"
              aria-label={`${label} ${['X', 'Y', 'Z'][index]}`}
              value={coordinate}
              onChange={e => this.handleChange(index, Number(e.target.value))}
            />
          ))}
        </div>
      </div>
    );
  }
}

export default Vec2;
