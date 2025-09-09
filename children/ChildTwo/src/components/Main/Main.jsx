import React from 'react';
import { useStateValue } from 'common/lazy/appState';

import { Button } from 'common/components';

import './Main.scss';

const Main = () => {
  const [{ alertHelper, self }] = useStateValue();

  const dirtyHandler = ({ target: { checked } }) => {
    if (checked) {
      self.setDirty();
    } else {
      self.unsetDirty();
    }
  };

  return (
    <div className="child-two-main">
      <div className="child-two-main__wrapper">
        <section className="child-two-main__lhs">
          <div className="child-two-main__row">
            <div className="child-two-main__col" />
            <div className="child-two-main__col">
              <div className="child-two-main__title">Alerts</div>
            </div>
            <div className="child-two-main__col" />
          </div>
          <header className="child-two-main__header">
            <div className="child-two-main__col child-two-main__subheading">
              Global
            </div>
            <div className="child-two-main__col child-two-main__subheading">
              Local
            </div>
            <div className="child-two-main__col child-two-main__subheading">
              Session
            </div>
          </header>
          <div className="child-two-main__row">
            <div className="child-two-main__col">
              <Button
                type="brand"
                className="ai-upload-form__submit-button child-two-main__position-buttons"
                onClick={() => {
                  alertHelper.createGlobalSuccessAlert({
                    title: 'Success!',
                    description: 'This is a global success alert message',
                  });
                }}
              >
                Global Success
              </Button>
            </div>
            <div className="child-two-main__col">
              <Button
                type="brand"
                className="ai-upload-form__submit-button child-two-main__position-buttons"
                onClick={() => {
                  alertHelper.createLocalSuccessAlert({
                    title: 'Success!',
                    description: 'This is a local success alert message',
                  });
                }}
              >
                Local Success
              </Button>
            </div>
            <div className="child-two-main__col">
              <Button
                type="brand"
                className="ai-upload-form__submit-button child-two-main__position-buttons"
                onClick={() => {
                  alertHelper.createSessionSuccessAlert({
                    title: 'Success!',
                    description: 'This is a session success alert message',
                  });
                }}
              >
                Session Success
              </Button>
            </div>
          </div>
          <div className="child-two-main__row">
            <div className="child-two-main__col">
              <Button
                type="brand"
                className="ai-upload-form__submit-button child-two-main__position-buttons"
                onClick={() => {
                  alertHelper.createGlobalInfoAlert({
                    title: 'Information:',
                    description: 'This is a global information alert message',
                  });
                }}
              >
                Global Info
              </Button>
            </div>
            <div className="child-two-main__col">
              <Button
                type="brand"
                className="ai-upload-form__submit-button child-two-main__position-buttons"
                onClick={() => {
                  alertHelper.createLocalInfoAlert({
                    title: 'Information:',
                    description: 'This is a local information alert message',
                  });
                }}
              >
                Local Info
              </Button>
            </div>
            <div className="child-two-main__col">
              <Button
                type="brand"
                className="ai-upload-form__submit-button child-two-main__position-buttons"
                onClick={() => {
                  alertHelper.createSessionInfoAlert({
                    title: 'Information:',
                    description: 'This is a session information alert message',
                  });
                }}
              >
                Session Info
              </Button>
            </div>
          </div>
          <div className="child-two-main__row">
            <div className="child-two-main__col">
              <Button
                type="brand"
                className="ai-upload-form__submit-button child-two-main__position-buttons"
                onClick={() => {
                  alertHelper.createGlobalWarningAlert({
                    title: 'Warning:',
                    description: 'This is a global warning alert message',
                  });
                }}
              >
                Global Warning
              </Button>
            </div>
            <div className="child-two-main__col">
              <Button
                type="brand"
                className="ai-upload-form__submit-button child-two-main__position-buttons"
                onClick={() => {
                  alertHelper.createLocalWarningAlert({
                    title: 'Warning:',
                    description: 'This is a local warning alert message',
                  });
                }}
              >
                Local Warning
              </Button>
            </div>
            <div className="child-two-main__col">
              <Button
                type="brand"
                className="ai-upload-form__submit-button child-two-main__position-buttons"
                onClick={() => {
                  alertHelper.createSessionWarningAlert({
                    title: 'Warning:',
                    description: 'This is a session warning alert message',
                  });
                }}
              >
                Session Warning
              </Button>
            </div>
          </div>
          <div className="child-two-main__row">
            <div className="child-two-main__col">
              <Button
                type="brand"
                className="ai-upload-form__submit-button child-two-main__position-buttons"
                onClick={() => {
                  alertHelper.createGlobalErrorAlert({
                    title: 'Error:',
                    description: 'This is a global error alert message...',
                  });
                }}
              >
                Global Error
              </Button>
            </div>
            <div className="child-two-main__col">
              <Button
                type="brand"
                className="ai-upload-form__submit-button child-two-main__position-buttons"
                onClick={() => {
                  alertHelper.createLocalErrorAlert({
                    title: 'Error:',
                    description: 'This is a local error alert message... ',
                  });
                }}
              >
                Local Error
              </Button>
            </div>
            <div className="child-two-main__col">
              <Button
                type="brand"
                className="ai-upload-form__submit-button child-two-main__position-buttons"
                onClick={() => {
                  alertHelper.createSessionErrorAlert({
                    title: 'Error:',
                    description: 'This is a session error alert message... ',
                  });
                }}
              >
                Session Error
              </Button>
            </div>
          </div>
        </section>
        <section className="child-two-main__rhs">
          <div className="child-two-main__info">
            {/* <div className="child-two-main__title">Dirty flag</div> */}
          </div>
          <div className="child-two-main__row">
            <div className="child-two-main__col">
              {/* <input
                type="checkbox"
                name="dirty"
                value="Bike"
                onClick={dirtyHandler}
              />{' '} */}
              {/* Dirty flag is set */}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

Main.defaultProps = {};

Main.propTypes = {};

export default Main;
