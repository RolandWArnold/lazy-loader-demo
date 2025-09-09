import React, { FunctionComponent } from 'react';
import classnames from 'classnames';

import Button from '../Button/Button';
import { DeleteConfirmationDrawerProps } from '../../types/componentTypes';
import { generateColorContrast } from '../../utilities';
import Text from '../../text';

import './DeleteConfirmationDrawer.scss';

const DeleteConfirmationDrawer: FunctionComponent<DeleteConfirmationDrawerProps> = ({
  className,
  isShown,
  onConfirm,
  onCancel,
  backgroundColor,
  origin,
  loading,
}: DeleteConfirmationDrawerProps) => {
  const {
    deleteCancel,
    deleteConfirm,
    deleteConfirmPrompt,
  } = Text.deleteConfirmationDrawer;

  const color = generateColorContrast(backgroundColor);

  return (
    <div
      className={classnames({
        'ai-blueprint-delete-drawer': true,
        [`ai-blueprint-delete-drawer__${origin}`]: true,
        [`ai-blueprint-delete-drawer__${origin}-shown`]: isShown,
        [className as string]: className,
      })}
      style={{ backgroundColor, color }}
    >
      <p>{deleteConfirmPrompt}</p>

      <div className="ai-blueprint-delete-drawer__confirmation-controls">
        <Button
          className="ai-blueprint-delete-drawer__button"
          type="brand"
          onClick={event => {
            event.preventDefault();
            onConfirm();
          }}
          loading={loading}
          disabled={loading}
        >
          {deleteConfirm}
        </Button>

        <Button
          className="ai-blueprint-delete-drawer__button"
          type="outline-brand"
          onClick={event => {
            event.preventDefault();
            onCancel();
          }}
          disabled={loading}
        >
          {deleteCancel}
        </Button>
      </div>
    </div>
  );
};

DeleteConfirmationDrawer.defaultProps = {
  className: undefined,
  backgroundColor: '#454d54',
  origin: 'right',
  loading: false,
};

export default DeleteConfirmationDrawer;
