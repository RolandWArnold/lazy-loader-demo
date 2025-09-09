import { string } from 'prop-types';
import ReactLazyLoader from 'common/lazy/ReactLazyLoader';
import { globalStore } from 'common/lazy/appState';

import { makeRequest } from 'common/util';

import './SplitPage.scss';

const SplitPage = ({ pathPrefix }) => {
  return (
    <div className="split-page">
      <ReactLazyLoader
        appName="childThree"
        endpoint="/children/childThree.bundle.js"
        makeRequest={makeRequest}
        pathPrefix={pathPrefix}
        mountProps={{ globalStore }}
      />
      <ReactLazyLoader
        appName="childFour"
        endpoint="/children/childFour.bundle.js"
        makeRequest={makeRequest}
        pathPrefix={pathPrefix}
        mountProps={{ globalStore }}
      />
    </div>
  );
};

SplitPage.propTypes = {
  pathPrefix: string.isRequired,
};

export default SplitPage;
