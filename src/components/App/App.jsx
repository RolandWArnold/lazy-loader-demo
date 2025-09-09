
import { Routes as RouterRoutes, Route } from 'react-router-dom';
import ReactLazyLoader from 'common/lazy/ReactLazyLoader';
import AppRoutes from 'common/routes';
import { makeRequest } from 'common/util';
import NavigationHeader from 'components/NavigationHeader/NavigationHeader';
import SplitPage from 'components/SplitPage/SplitPage';
import PageNotFound404 from 'components/PageNotFound404/PageNotFound404';
import { globalStore } from 'common/lazy/appState';

import '@salesforce-ux/design-system/assets/styles/salesforce-lightning-design-system.min.css';

// const { home, childOne, childTwo, childThree } = Routes;
const { home, childOne, childTwo, childThree } = AppRoutes;

const App = () => {
  const pathPrefix = 'http://localhost:8000';
  const trackingIdPrefix = 'tracking-id-prefix';

  return (
    <>
      <NavigationHeader trackingIdPrefix={trackingIdPrefix} />
      <div className="ai-navigation-container">
        <RouterRoutes>
          <Route
            path={home}
            element={
              <ReactLazyLoader
                appName="childOne"
                endpoint="/children/childOne.bundle.js"
                makeRequest={makeRequest}
                pathPrefix={pathPrefix}
                mountProps={{ trackingIdPrefix, globalStore }}
              />
            }
          />
          <Route
            path={childOne}
            element={
              <ReactLazyLoader
                appName="childOne"
                endpoint="/children/childOne.bundle.js"
                makeRequest={makeRequest}
                pathPrefix={pathPrefix}
                mountProps={{ trackingIdPrefix, globalStore }}
              />
            }
          />
          <Route
            path={childTwo}
            element={
              <ReactLazyLoader
                appName="childTwo"
                endpoint="/children/childTwo.bundle.js"
                makeRequest={makeRequest}
                pathPrefix={pathPrefix}
                mountProps={{ trackingIdPrefix, globalStore }}
              />
            }
          />
          <Route
            path={childThree}
            element={<SplitPage pathPrefix={pathPrefix} />}
          />
          <Route path="*" element={<PageNotFound404 />} />
        </RouterRoutes>
      </div>
    </>
  );
};

export default App;
