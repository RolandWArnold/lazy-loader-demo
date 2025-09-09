import React from 'react';
import { useLocation } from 'react-router-dom';

import NotFoundGraphic from 'assets/Not-Found-Error.svg';
import Text from 'common/text';

import './PageNotFound404.scss';

const PageNotFound404 = () => {
  const location = useLocation();
  return (
    <div className="ai-page-not-found">
      <img
        className="ai-page-not-found__image"
        src={NotFoundGraphic}
        alt={Text.PageNotFound}
      />

      <h2 className="ai-page-not-found__heading">{Text.pageNotFoundHeading}</h2>

      <p className="ai-page-not-found__description">
        {Text.pageNotFoundDescription1}
      </p>

      <p className="ai-page-not-found__description">
        {Text.pageNotFoundDescription2}
      </p>

      <pre className="ai-page-not-found__url">{location.pathname}</pre>
    </div>
  );
};

export default PageNotFound404;
