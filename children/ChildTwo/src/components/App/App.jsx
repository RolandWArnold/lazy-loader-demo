import React from 'react';
import { useStateValue } from 'common/lazy/appState';

import { AlertManager } from 'common/components';
import Main from '../Main/Main';

import './App.scss';

const App = props => {
  const [state] = useStateValue();

  return (
    <main className="ai-app" role="main">
      <AlertManager props={state} />
      {state.requestHandler && <Main />}
    </main>
  );
};

export default App;
