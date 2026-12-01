(function () {
  window.explorerCtaRun = function (e, fn) {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    if (typeof fn === 'function') fn();
  };

  window.explorerBridgeSignal = function (signal) {
    return signal && signal !== 'MAJOR MATCH';
  };
})();
