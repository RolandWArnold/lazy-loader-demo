import React, { FunctionComponent, useEffect, useRef } from 'react';
import classnames from 'classnames';

import CircleLoader from '../CircleLoader/CircleLoader';
import { ButtonProps } from '../../types/componentTypes';
import './Button.scss';

const Button: FunctionComponent<ButtonProps> = ({
  children,
  onClick,
  id,
  className,
  type,
  dataId,
  disabled,
  loading,
  initialFocus,
}: ButtonProps) => {
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (initialFocus && buttonRef && buttonRef.current) {
      buttonRef.current.focus();
    }
  }, []);

  const buttonClassNames = classnames({
    'ai-button': true,
    'ai-button-loading': loading,
    [`ai-button-${type}`]: type,
    [className as string]: className,
  });

  return (
    <button
      id={id}
      ref={buttonRef}
      data-id={dataId}
      className={buttonClassNames}
      onClick={(event): void => {
        if (!loading) {
          onClick(event);
        }
      }}
      disabled={disabled}
      type="button"
    >
      {loading && (
        <div className="ai-button__loader-container">
          <CircleLoader size="1.5rem" />
        </div>
      )}

      <span className="ai-button__value">{children}</span>
    </button>
  );
};

Button.defaultProps = {
  type: 'default',
};

export default Button;
