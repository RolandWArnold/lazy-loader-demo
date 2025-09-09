import React, { FunctionComponent, useEffect, useRef } from 'react';
import classnames from 'classnames';

import { SelectProps } from '../../types/componentTypes';
import './Select.scss';

const Select: FunctionComponent<SelectProps> = ({
  name,
  value,
  children,
  onChange,
  id,
  className,
  required,
  label,
  placeholder,
  multiple,
  errorMessage,
  disabled,
  dataId,
  initialFocus,
}: SelectProps) => {
  const selectRef = useRef<HTMLSelectElement>(null);

  useEffect(() => {
    if (initialFocus && selectRef && selectRef.current) {
      selectRef.current.focus();
    }
  }, []);

  return (
    <div className="ai-select">
      {label && (
        <label
          className={classnames({
            'ai-input__label': true,
            'ai-input__label-required': required,
            [className as string]: className,
          })}
          htmlFor={name}
        >
          {label}
        </label>
      )}

      <select
        id={id}
        ref={selectRef}
        className={classnames({
          'ai-select__field': true,
          'ai-select__field-multiple': multiple,
          'ai-select__field-error': errorMessage,
        })}
        required={required}
        aria-required={required}
        multiple={multiple}
        name={name}
        value={value}
        disabled={disabled}
        data-id={dataId}
        onChange={event => {
          event.preventDefault();
          onChange(event);
        }}
      >
        {placeholder && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}
        {children}
      </select>

      <p className="ai-input__error-message">{errorMessage}</p>
    </div>
  );
};

Select.defaultProps = {
  className: undefined,
  required: false,
  label: '',
  placeholder: '',
  multiple: false,
  errorMessage: '',
  disabled: false,
};

export default Select;
