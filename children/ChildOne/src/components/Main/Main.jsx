/* eslint-disable no-param-reassign */
import React from 'react';

import './Main.scss';

const Main = () => {
  return (
    <div id="child-one-main" className="child-one-main">
      <div className="child-one-main__wrapper">
        <div className="child-one-main__background">
          <div className="child-one-main__text">
            <div className="child-one-main__center">Lazy-Loader Demo...</div>
          </div>
        </div>
      </div>
    </div>
  );
};

Main.defaultProps = {};

Main.propTypes = {};

export default Main;
