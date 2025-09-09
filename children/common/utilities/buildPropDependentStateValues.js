import { AlertHelper } from 'common/components';

const buildPropDependentStateValues = props => {
  const alertHelper = new AlertHelper(props);

  return {
    alertHelper,
  };
};

export default buildPropDependentStateValues;
