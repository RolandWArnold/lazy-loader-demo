import { useState, useRef } from 'react';
import { string } from 'prop-types';
import { NavLink } from 'react-router-dom';

import useOutsideClick from 'common/hooks/useOutsideClick';
import ROUTES from 'common/routes';
import Text from 'common/text';

import './NavigationHeader.scss';

const { home, childOne, childTwo, childThree } = ROUTES;

const { childTwoTitle, childOneTitle, childThreeTitle } = Text;

const tabs = [
  {
    value: childOneTitle,
    path: childOne,
  },
  {
    value: childTwoTitle,
    path: childTwo,
  },
  {
    value: childThreeTitle,
    path: childThree,
  },
];

const NavLinkTab = ({ className, path, value, trackingIdPrefix, dataId }) => (
  <NavLink
    key={value}
    to={path}
    className={className}
    data-id={dataId || `${trackingIdPrefix}-${value}`}
  >
    {value}
  </NavLink>
);

NavLinkTab.propTypes = {
  className: string.isRequired,
  path: string.isRequired,
  value: string.isRequired,
  trackingIdPrefix: string.isRequired,
  dataId: string.isRequired,
};

const AnchorTab = ({ className, href, value, trackingIdPrefix, dataId }) => (
  <a
    key={value}
    href={href}
    className={className}
    data-id={dataId || `${trackingIdPrefix}-${value}`}
  >
    {value}
  </a>
);

AnchorTab.propTypes = {
  className: string.isRequired,
  href: string.isRequired,
  value: string.isRequired,
  trackingIdPrefix: string.isRequired,
  dataId: string.isRequired,
};

const NavigationHeader = props => {
  const [isLogoutShown, toggleIsLogoutShown] = useState(false);
  const dropDownElement = useRef();
  const { trackingIdPrefix } = props;

  useOutsideClick(dropDownElement, 'navigationHeaderOutsideClick', () => {
    if (isLogoutShown) {
      toggleIsLogoutShown(false);
    }
  });

  return (
    <header className="ai-navigation-header">
      <div className="ai-navigation-header__right">
        <nav className="ai-navigation-header__tabs-container">
          {tabs &&
            tabs.map(({ value, path, href }) =>
              path
                ? NavLinkTab({
                    path,
                    value,
                    className: 'ai-navigation-header__tab',
                    trackingIdPrefix,
                  })
                : AnchorTab({
                    href,
                    value,
                    className: 'ai-navigation-header__tab',
                    trackingIdPrefix,
                  })
            )}
        </nav>
      </div>
    </header>
  );
};

NavigationHeader.propTypes = {
  trackingIdPrefix: string.isRequired,
};

export default NavigationHeader;
