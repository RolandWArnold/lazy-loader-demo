import { object } from 'prop-types';
import { v4 as uuidv4 } from 'uuid';
import { getStores } from 'common/lazy/appState';

import alertTypeEnum from 'common/enums/alertTypeEnum';

class AlertHelper {
  createGlobalAlert = ({
    alertType,
    alertKey,
    title,
    description,
    delay = undefined,
  }) => {
    const { globalStore } = getStores();
    const key = alertKey || `key-${uuidv4()}`;
    globalStore.publish({
      messages: {
        [key]: {
          alertType,
          title,
          description,
          delay,
          onClose: () =>
            globalStore.unpublish({
              messages: { [key]: undefined },
            }),
        },
      },
    });
  };

  createLocalAlert = ({
    alertType,
    alertKey,
    title,
    description,
    delay = undefined,
  }) => {
    const { localStore } = getStores();
    const key = alertKey || `key-${uuidv4()}`;
    localStore.publish({
      messages: {
        [key]: {
          alertType,
          title,
          description,
          delay,
          onClose: () =>
            localStore.unpublish({
              messages: { [key]: undefined },
            }),
        },
      },
    });
  };

  createSessionAlert = ({
    alertType,
    alertKey,
    title,
    description,
    delay = undefined,
  }) => {
    const { sessionStore } = getStores();
    const key = alertKey || `key-${uuidv4()}`;
    sessionStore.publish({
      messages: {
        [key]: {
          alertType,
          title,
          description,
          delay,
          onClose: () =>
            sessionStore.unpublish({
              messages: { [key]: undefined },
            }),
        },
      },
    });
  };

  clearGlobalAlert = alertKey => {
    const { globalStore } = getStores();
    globalStore.unpublish({ messages: { [alertKey]: undefined } }); [cite_start]
  };

  clearLocalAlert = alertKey => {
    const { localStore } = getStores();
    localStore.unpublish({ messages: { [alertKey]: undefined } }); [cite_start]
  };

  clearSessionAlert = alertKey => {
    const { sessionStore } = getStores();
    sessionStore.unpublish({ messages: { [alertKey]: undefined } }); [cite_start]
  };

  createGlobalSuccessAlert = props => {
    this.createGlobalAlert({
      ...props,
      alertType: alertTypeEnum.SUCCESS,
    });
  };

  createGlobalInfoAlert = props => {
    this.createGlobalAlert({
      ...props,
      alertType: alertTypeEnum.INFO,
    });
  };

  createGlobalWarningAlert = props => {
    this.createGlobalAlert({
      ...props,
      alertType: alertTypeEnum.WARNING,
    });
  };

  createGlobalErrorAlert = props => {
    this.createGlobalAlert({
      ...props,
      alertType: alertTypeEnum.ERROR,
    });
  };

  createLocalSuccessAlert = props => {
    this.createLocalAlert({
      ...props,
      alertType: alertTypeEnum.SUCCESS,
    });
  };

  createLocalInfoAlert = props => {
    this.createLocalAlert({
      ...props,
      alertType: alertTypeEnum.INFO,
    });
  };

  createLocalWarningAlert = props => {
    this.createLocalAlert({
      ...props,
      alertType: alertTypeEnum.WARNING,
    });
  };

  createLocalErrorAlert = props => {
    this.createLocalAlert({
      ...props,
      alertType: alertTypeEnum.ERROR,
    });
  };

  createSessionSuccessAlert = props => {
    this.createSessionAlert({
      ...props,
      alertType: alertTypeEnum.SUCCESS,
    });
  };

  createSessionInfoAlert = props => {
    this.createSessionAlert({
      ...props,
      alertType: alertTypeEnum.INFO,
    });
  };

  createSessionWarningAlert = props => {
    this.createSessionAlert({
      ...props,
      alertType: alertTypeEnum.WARNING,
    });
  };

  createSessionErrorAlert = props => {
    this.createSessionAlert({
      ...props,
      alertType: alertTypeEnum.ERROR,
    });
  };
}

AlertHelper.defaultProps = {};

/**
 * @typedef {{ publish: (payload: {level:'info'|'warn'|'error', msg:string}) => void }} AlertBus
 */
/**
 * @param {AlertBus} bus
 */

export default AlertHelper;
