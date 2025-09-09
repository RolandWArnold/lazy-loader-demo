import React, { useState } from 'react';
import { useStateValue } from 'common/lazy/appState';

import { Input } from 'common/components';

import './Main.scss';

const Main = () => {
  const [{ globalStore }] = useStateValue();

  const globalMsgSubscribe = { text: undefined };
  const globalMsgDefault = { text: '' };
  const { text } = globalStore.subscribe(
    useState(globalStore.initialize(globalMsgSubscribe, globalMsgDefault)),
    globalMsgSubscribe
  );

  const handleTextInputUpdate = ({ target: { value } }) => {
    globalStore.publish({ text: value });
  };

  return (
    <div className="child-three-main">
      <div className="child-three-main__wrapper">
        <Input
          name="name"
          label="Broadcasting Input"
          placeholder="Type something..."
          onChange={handleTextInputUpdate}
          maxInput={2000}
          value={text}
        />
        <div className="child-three-main__title">Super-sized:</div>
        <div className="child-three-main__big-writing">{text}</div>
      </div>
    </div>
  );
};

Main.defaultProps = {};

Main.propTypes = {};

export default Main;
