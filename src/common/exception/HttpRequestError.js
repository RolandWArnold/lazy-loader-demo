class HttpRequestError extends Error {
  constructor(responseObject, errorMessage = '') {
    super();
    this.responseObject = responseObject;
    this.status = responseObject.status;
    this.errorMessage = errorMessage;
  }

  toString() {
    return this.errorMessage;
  }
}

export default HttpRequestError;
