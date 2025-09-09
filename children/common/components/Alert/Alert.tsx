import React, { FunctionComponent, useEffect, useState } from 'react';
import classnames from 'classnames';

import Accordion from '../Accordion/Accordion';
import Button from '../Button/Button';
import { AlertProps } from '../../types/componentTypes';
import Icon from '../Icon/Icon';

import './Alert.scss';

const FADE_IN_DELAY = 0;
const FADE_OUT_DELAY = 500;

const Alert: FunctionComponent<AlertProps> = ({
  type,
  title,
  className,
  description,
  onClose,
  delay,
  details,
  detailsHeight,
}: AlertProps) => {
  const [isShown, toggleIsShown] = useState(false);
  const [areDetailsShown, toggleDetailsShown] = useState(false);
  const [timeouts, updateTimeouts] = useState<number[]>([]);

  const handleClose = () => {
    toggleDetailsShown(false);
    toggleIsShown(false);

    if (delay && onClose) {
      const timeoutHandle = window.setTimeout(() => onClose(), FADE_OUT_DELAY);
      updateTimeouts([...timeouts, timeoutHandle]);
    } else if (onClose) {
      onClose();
    }
  };

  useEffect(() => {
    if (delay) {
      const timeoutHandle = window.setTimeout(() => handleClose(), delay);
      updateTimeouts([...timeouts, timeoutHandle]);
    }

    const timeoutHandle = window.setTimeout(
      () => toggleIsShown(true),
      FADE_IN_DELAY
    );

    updateTimeouts([...timeouts, timeoutHandle]);

    return () => {
      timeouts.forEach(timeout => {
        window.clearTimeout(timeout);
      });
    };
  }, []);

  return (
    <>
      <div
        className={classnames({
          'ai-alert': true,
          [`ai-alert-${type}`]: true,
          'ai-alert-shown': isShown,
          [className as string]: className,
        })}
      >
        <div className="ai-alert__message">
          <Icon
            className={classnames({
              'ai-alert__icon': true,
              [`ai-alert__icon-${type}`]: true,
            })}
            icon={type}
            size="18px"
            title={`ai-alert ${title}`}
          />

          <p className="ai-alert__title">{title}</p>

          {description && (
            <p className="ai-alert__description">{`\u00A0${description}`}</p>
          )}
        </div>

        <div className="ai-alert__controls">
          {details && (
            <Button
              className="ai-alert__button"
              onClick={() => toggleDetailsShown(!areDetailsShown)}
            >
              <Icon
                className={classnames({
                  'ai-alert__details-icon': true,
                  'ai-alert__details-icon-open': areDetailsShown,
                })}
                icon="chevronDown"
                size="18px"
                title="ai-alert__details-icon"
              />
            </Button>
          )}

          {!delay && onClose && (
            <Button className="ai-alert__button" onClick={handleClose}>
              <Icon
                className="ai-alert__close-icon"
                icon="close"
                size="18px"
                title="ai-alert__close-icon"
              />
            </Button>
          )}
        </div>
      </div>

      {details && (
        <Accordion
          className="ai-alert__details-container"
          contentClassName="ai-alert__details-content"
          expanded={areDetailsShown}
          maxHeight={detailsHeight}
        >
          {details}
        </Accordion>
      )}
    </>
  );
};

Alert.defaultProps = {
  description: undefined,
  onClose: undefined,
  delay: undefined,
};

export default Alert;
