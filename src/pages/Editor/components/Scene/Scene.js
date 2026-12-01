import PropTypes from 'prop-types';
import React, { Component } from 'react';
import withScene from '../../hocs/withScene';

class Scene extends Component {
  static propTypes = {
    children: PropTypes.node.isRequired
  };

  state = { width: 1, height: 1 };
  sceneRef = React.createRef();

  componentDidMount() {
    this.observer = new ResizeObserver(entries => {
      const { width, height } = entries[0].contentRect;
      this.setState({
        width: Math.max(1, Math.floor(width)),
        height: Math.max(1, Math.floor(height))
      });
    });
    this.observer.observe(this.sceneRef.current);
  }

  componentWillUnmount() {
    this.observer.disconnect();
  }

  render() {
    const { children, shader, uniforms } = this.props;

    // Pass the props to children and render
    const childProps = {
      width: this.state.width,
      height: this.state.height,
      shader,
      uniforms
    };
    const childrenWithProps = React.Children.map(children, child =>
      React.cloneElement(child, childProps)
    );
    return (
      <div className="scene" ref={this.sceneRef}>
        {childrenWithProps}
      </div>
    );
  }
}

export default withScene(Scene);
