import React, { FunctionComponent, useEffect, useState } from 'react';
import classnames from 'classnames';

import { LoadingSpinnerProps } from '../../types/componentTypes';
import './LoadingSpinner.scss';

const LoadingSpinner: FunctionComponent<LoadingSpinnerProps> = ({
  className,
  size,
  type,
  delayMilliseconds,
}: LoadingSpinnerProps) => {
  const [isVisible, setVisible] = useState(delayMilliseconds === 0);

  useEffect(() => {
    if (delayMilliseconds && delayMilliseconds > 0) {
      const timeoutHandle = setTimeout(
        () => setVisible(true),
        delayMilliseconds
      );
      return () => clearTimeout(timeoutHandle);
    }
    return () => {};
  });

  return isVisible ? (
    <div
      className={classnames({
        'ai-loader': true,
        [className as string]: className,
      })}
    >
      <div
        className={classnames({
          'ai-loader__image': true,
          [`ai-loader__image-${type}`]: true,
        })}
        style={{ width: `${size}`, height: `${size}` }}
      />
    </div>
  ) : null;
};

LoadingSpinner.defaultProps = {
  size: '100px',
  type: 'large',
  delayMilliseconds: 1000, // https://uxmovement.com/navigation/progress-bars-vs-spinners-when-to-use-which/
};

export default LoadingSpinner;
