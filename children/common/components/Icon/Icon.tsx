import React, { FunctionComponent } from 'react';
import classnames from 'classnames';

import * as UtilityIcons from './Utility/Utility';
import { IconProps } from '../../types/componentTypes';

import './Icon.scss';

const Icon: FunctionComponent<IconProps> = ({
  title,
  className,
  onClick,
  size,
  color,
  icon,
  designSystem,
  dataId,
}: IconProps) => {
  const path = UtilityIcons[icon];
  if (designSystem === 'lightning') {
    return (
      <svg
        viewBox="0 0 52 52"
        width={size}
        height={size}
        className={`ai-icon ${className}`}
        onClick={onClick}
        style={{
          minWidth: size,
          minHeight: size,
        }}
        data-id={dataId}
      >
        <title>{title}</title>
        <g fill={color}>{path}</g>
      </svg>
    );
  }

  return (
    <i
      className={classnames({
        'material-icons': true,
        'ai-icon': true,
        [className as string]: className,
      })}
      onClick={onClick}
      data-id={dataId}
      style={{
        fontSize: size,
        color: color,
      }}
    >
      {icon}
    </i>
  );
};

Icon.defaultProps = {
  className: '',
  size: '24px',
  designSystem: 'lightning',
};

export default Icon;
