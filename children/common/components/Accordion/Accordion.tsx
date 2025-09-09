import React, { FunctionComponent, useState, useEffect } from 'react';
import classnames from 'classnames';

import { AccordionProps } from '../../types/componentTypes';
import Icon from '../Icon/Icon';
import './Accordion.scss';

const Accordion: FunctionComponent<AccordionProps> = ({
  expanded,
  title,
  className,
  contentClassName,
  children,
  maxHeight,
}: AccordionProps) => {
  const [isExpanded, setIsExpanded] = useState(expanded);
  const [isClosing, setIsClosing] = useState(false);
  const [isHidden, setIsHidden] = useState(!expanded);

  useEffect(() => {
    if (expanded !== isExpanded) {
      handleToggleAccordion();
    }
  }, [expanded]);

  const handleToggleAccordion = () => {
    if (isExpanded) {
      setIsClosing(true);
      setTimeout(() => {
        setIsClosing(false);
        setIsHidden(true);
      }, 500);
    } else {
      setIsHidden(false);
    }

    setIsExpanded(!isExpanded);
  };

  return (
    <div
      className={classnames({
        'ai-accordion': true,
        'ai-accordion-with-title': title,
        [className as string]: className,
      })}
      style={{ maxHeight }}
    >
      {title && (
        <button
          className={classnames({
            'ai-accordion__button': true,
            'ai-accordion__button-hidden': !isExpanded,
          })}
          aria-controls="accordion-details-01"
          aria-expanded={isExpanded}
          onClick={handleToggleAccordion}
        >
          <Icon
            className={classnames({
              'ai-accordion__icon': true,
              'ai-accordion__icon-hidden': !isExpanded,
            })}
            icon="chevronDown"
            title="ai-accordion-icon"
            size="0.875rem"
          />

          <span className="ai-accordion__title">{title}</span>
        </button>
      )}

      <div
        aria-hidden={isExpanded}
        className={classnames({
          'ai-accordion__content': true,
          'ai-accordion__content-closing': isClosing,
          'ai-accordion__content-hidden': !isExpanded && isHidden,
          [contentClassName as string]: contentClassName,
        })}
      >
        {children}
      </div>
    </div>
  );
};

Accordion.defaultProps = {
  expanded: false,
  maxHeight: 'unset',
};

export default Accordion;
