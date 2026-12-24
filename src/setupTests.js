/* Matchers for the DOM, and the parts of a browser the test environment lacks. */
import "@testing-library/jest-dom";

if (!HTMLDialogElement.prototype.showModal) {
  HTMLDialogElement.prototype.showModal = function showModal() {
    this.open = true;
  };
  HTMLDialogElement.prototype.close = function close() {
    this.open = false;
    this.dispatchEvent(new Event("close"));
  };
}
window.scrollTo = () => {};
