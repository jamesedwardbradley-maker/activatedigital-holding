 
(function () {
  "use strict";

  var STARTUP_MS = 2500;
  var born = Date.now();
  var PREFIX = "firebase:authUser:";

   
  function appKey() {
    try {
      var f = window.firebase;
      if (f && f.apps && f.apps.length) {
        var k = f.app().options.apiKey;
        if (k) return k;
      }
    } catch (e) {}
    return null;
  }

  function hasSession() {
    var key = appKey();
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (!k || k.indexOf(PREFIX) !== 0) continue;
         
        if (key && k.indexOf(PREFIX + key) !== 0) continue;
        var u = JSON.parse(localStorage.getItem(k) || "null");
        if (u && u.uid) return true;
      }
    } catch (e) {}
    return false;
  }

  window.ADHasSession = hasSession;

  window.ADIsStartupNull = function (user) {
    if (user) return false;
    if (Date.now() - born > STARTUP_MS) return false;
    return hasSession();
  };
})();
