import React, { FunctionComponent, useEffect, useRef } from 'react';
import classnames from 'classnames';

import CircleLoader from '../CircleLoader/CircleLoader';
import Icon from '../Icon/Icon';
import { InputProps } from '../../types/componentTypes';
import './Input.scss';

const Input: FunctionComponent<InputProps> = ({
  name,
  value,
  onChange,
  id,
  className,
  required,
  type,
  label,
  placeholder,
  disabled,
  icon,
  errorMessage,
  canHaveErrorMessage,
  min,
  max,
  loading,
  onBlur,
  onKeyDown,
  onKeyUp,
  dataId,
  initialFocus,
}: InputProps) => {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (initialFocus && inputRef && inputRef.current) {
      inputRef.current.focus();
    }
  }, [initialFocus]);

  return (
    <div
      className={classnames({
        'ai-input': true,
        [className as string]: className,
      })}
    >
      {label && (
        <label
          className={classnames({
            'ai-input__label': true,
            'ai-input__label-required': required,
          })}
          htmlFor={name}
        >
          {label}
        </label>
      )}

      <input
        id={id}
        ref={inputRef}
        className={classnames({
          'ai-input__field': true,
          'ai-input__field-error': errorMessage,
        })}
        required={required}
        data-id={dataId}
        aria-required={required}
        type={type}
        name={name}
        value={value}
        placeholder={placeholder}
        disabled={disabled}
        min={min}
        max={max}
        onChange={event => {
          event.preventDefault();
          onChange(event);
        }}
        onBlur={event => {
          if (onBlur) {
            event.preventDefault();
            onBlur(event);
          }
        }}
        onKeyDown={event => {
          if (onKeyDown) {
            event.preventDefault();
            onKeyDown(event);
          }
        }}
        onKeyUp={event => {
          if (onKeyUp) {
            event.preventDefault();
            onKeyUp(event);
          }
        }}
      />

      {icon && !loading && (
        <Icon
          className={classnames({
            'ai-input__icon': true,
            [icon.className as string]: icon.className,
          })}
          icon={icon.icon}
          color={icon.color}
          designSystem={icon.designSystem}
        />
      )}

      {loading && (
        <CircleLoader
          className="ai-input__loader"
          size="1.25rem"
          color="#0070d2"
        />
      )}

      {canHaveErrorMessage && (
        <p className="ai-input__error-message">{errorMessage}</p>
      )}
    </div>
  );
};

Input.defaultProps = {
  className: undefined,
  required: false,
  type: 'text',
  label: '',
  placeholder: '',
  errorMessage: '',
  canHaveErrorMessage: true,
  min: undefined,
  max: undefined,
  onBlur: () => {},
};

export default Input;
