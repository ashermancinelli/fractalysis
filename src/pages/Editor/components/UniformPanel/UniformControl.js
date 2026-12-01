import PropTypes from 'prop-types';
import React, { Component } from 'react';
import Vec2 from './Controls/Vec2';
import { Checkbox } from 'semantic-ui-react';
import { getUniformType, getInputTypeForUniform } from '../../utils/uniforms';
import { floatToHex, hexToFloat } from '../../../../utils/colors';
import './UniformControl.css';

class UniformControl extends Component {
  static propTypes = {
    label: PropTypes.string,
    value: PropTypes.any,
    inputType: PropTypes.string,
    onChange: PropTypes.func.isRequired
  };
  render() {
    const {
      label,
      value,
      defaultValue,
      onChange,
      inputType,
      ...rest
    } = this.props;

    const uniformType = getUniformType(value);
    let type = inputType || getInputTypeForUniform(uniformType);

    if (type === 'range') {
      const { min = 0, max = 10, step = 0.1 } = rest;
      return (
        <div className="uniform-control__slider">
          <label>
            <span>{label}</span>
            <input
              type="number"
              aria-label={label}
              value={value}
              min={min}
              max={max}
              step={step}
              onChange={e => {
                const next = e.target.valueAsNumber;
                if (Number.isFinite(next))
                  onChange(Math.min(max, Math.max(min, next)));
              }}
            />
          </label>
          <div className="uniform-control__range">
            <input
              type="range"
              aria-label={`${label} slider`}
              value={value}
              min={min}
              max={max}
              step={step}
              onChange={e => onChange(Number(e.target.value))}
            />
            <button
              type="button"
              aria-label={`Reset ${label}`}
              title={`Reset ${label}`}
              onClick={() => onChange(defaultValue)}
            >
              ↺
            </button>
          </div>
        </div>
      );
    }
    // Default input types
    else if (['checkbox'].includes(type)) {
      return (
        <div>
          <Checkbox
            label={label}
            checked={value}
            onChange={(_, data) => onChange(data.checked)}
          />
        </div>
      );
    } else if (['color'].includes(inputType)) {
      return (
        <div className="uniform-control__color">
          <input
            type={type}
            value={floatToHex(value)}
            {...rest}
            onChange={e => onChange(hexToFloat(e.target.value))}
          />
          <label>{label}</label>
        </div>
      );
    }

    if (
      uniformType === 'vec2' ||
      (Array.isArray(value) && value.length === 3)
    ) {
      return <Vec2 label={label} value={value} onChange={onChange} />;
    }

    // TODO Support for rest of uniform types
    console.log('Unsupported uniform', this.props, uniformType, type);
    return null;
  }
}

export default UniformControl;
