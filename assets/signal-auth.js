/* Static GitHub Pages build: sign-in is back soon. Same public API, always signed out. */
(function () {
  "use strict";
  var subs = [];
  var API = {
    get user() { return null; },
    onChange: function (fn) { if (typeof fn === "function") { subs.push(fn); try { fn(null); } catch (e) {} } return API; },
    signIn: function () { location.href = "/workspace"; },
    signInWithGoogle: function () { location.href = "/workspace"; },
    completeMfa: function () { return Promise.resolve(null); },
    mfaSdk: function () { return Promise.reject(new Error("unavailable")); },
    signOut: function () { return Promise.resolve(); },
    token: function () { return Promise.resolve(null); },
    setCredits: function () {}
  };
  window.SignalAuth = API;
  document.documentElement.setAttribute("data-auth", "signed-out");
})();
