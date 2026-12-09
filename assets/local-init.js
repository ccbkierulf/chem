/* Local (no server) mode, after server.js has loaded. */
(function () {
  if (!PropertiesService.getScriptProperties().getProperty('SS_ID')) {
    setup();
    var st = getState_(); st.mode = 'review'; setState_(st);
  }
  if ((window.ANSWER_ALONG_PAGE || 'student') === 'student') {
    // practice site: students always work at their own pace
    var real = getState_;
    getState_ = function () { var s = real(); return { mode: 'review', qid: '', open: false, revealed: false, ver: 1, opened: 0, section: s.section || '' }; };
  }
})();
