import registerChild from 'common/lazy/registerChild';
import { withAppState } from 'common/lazy/appState';
import { buildPropDependentStateValues } from 'common/utilities';
import { App } from './components';

registerChild('childOne', {
  app: withAppState(App),
  generatePropDependentState: buildPropDependentStateValues,
});
