import React, { useState } from 'react';
import { object } from 'prop-types';

import Alert from '../Alert/Alert.tsx';

const AlertManager = ({ props: { globalStore, localStore, sessionStore } }) => {
  const globalMsgSubscribe = { messages: undefined };
  const globalMsgDefault = { messages: {} };
  const globalMsgs = globalStore.subscribe(
    useState(globalStore.initialize(globalMsgSubscribe, globalMsgDefault)),
    globalMsgSubscribe
  );

  const localMsgSubscribe = { messages: undefined };
  const localMsgDefault = { messages: {} };
  const localMsgs = localStore.subscribe(
    useState(localStore.initialize(localMsgSubscribe, localMsgDefault)),
    localMsgSubscribe
  );

  const sessionMsgSubscribe = { messages: undefined };
  const sessionMsgDefault = { messages: {} };
  const sessionMsgs = sessionStore.subscribe(
    useState(sessionStore.initialize(sessionMsgSubscribe, sessionMsgDefault)),
    sessionMsgSubscribe
  );

  const alerts = Object.entries(globalMsgs.messages)
    .map(([key, { alertType, title, description, delay, onClose }]) => {
      return (
        <Alert
          key={`global-${key}`}
          type={alertType}
          title={title}
          description={description}
          onClose={onClose}
          delay={delay}
        />
      );
    })
    .concat(
      Object.entries(localMsgs.messages).map(
        ([key, { alertType, title, description, delay, onClose }]) => {
          return (
            <Alert
              key={`local-${key}`}
              type={alertType}
              title={title}
              description={description}
              onClose={onClose}
              delay={delay}
            />
          );
        }
      )
    )
    .concat(
      Object.entries(sessionMsgs.messages).map(
        ([key, { alertType, title, description, delay, onClose }]) => {
          return (
            <Alert
              key={`session-${key}`}
              type={alertType}
              title={title}
              description={description}
              onClose={onClose}
              delay={delay}
            />
          );
        }
      )
    );
  return <>{alerts}</>;
};

AlertManager.defaultProps = {};

AlertManager.propTypes = {
  props: object.isRequired,
};

export default AlertManager;
