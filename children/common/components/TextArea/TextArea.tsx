import React, { FunctionComponent, useEffect, useRef } from 'react';
import classnames from 'classnames';

import { TextAreaProps } from '../../types/componentTypes';
import './TextArea.scss';

const TextArea: FunctionComponent<TextAreaProps> = ({
  name,
  value,
  onChange,
  id,
  className,
  required,
  label,
  placeholder,
  disabled,
  errorMessage,
  dataId,
  min,
  max,
  initialFocus,
  minLengthMessage,
  maxLengthMessage,
}: TextAreaProps) => {
  const textAreaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (initialFocus && textAreaRef && textAreaRef.current) {
      textAreaRef.current.focus();
    }
  }, []);

  return (
    <div className="ai-textarea">
      {label && (
        <label
          className={classnames({
            'ai-textarea__label': true,
            'ai-textarea__label-required': required,
          })}
          htmlFor={name}
        >
          {label}
        </label>
      )}

      <textarea
        id={id}
        ref={textAreaRef}
        className={classnames({
          'ai-textarea__field': true,
          'ai-textarea__field-error': errorMessage,
          [className as string]: className,
        })}
        required={required}
        data-id={dataId}
        aria-required={required}
        name={name}
        value={value}
        placeholder={placeholder}
        disabled={disabled}
        onChange={event => {
          event.preventDefault();
          onChange(event);
        }}
        minLength={min}
        maxLength={max}
      />

      <div className="ai-textarea__message-container">
        <p className="ai-textarea__error-message">{errorMessage}</p>
        {min && value.length <= min && minLengthMessage && (
          <p className="ai-textarea__length-message">{minLengthMessage}</p>
        )}
        {max && value.length === max && maxLengthMessage && (
          <p className="ai-textarea__length-message">{maxLengthMessage}</p>
        )}
      </div>
    </div>
  );
};

TextArea.defaultProps = {
  required: false,
  label: '',
  placeholder: '',
  errorMessage: '',
};

export default TextArea;
