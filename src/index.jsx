import ReactDOM from 'react-dom';
import { unstable_HistoryRouter as HistoryRouter } from 'react-router-dom';
import { withAppState } from 'common/lazy/appState';
import { App } from './components';
import { history } from 'common/util/history';
import './index.scss';

const AppWithState = withAppState(App);

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <HistoryRouter history={history}>
    <AppWithState />
  </HistoryRouter>
);