(function () {
  'use strict';
  function open() {
    return new Promise(function (resolve, reject) {
      var request = indexedDB.open('activate-component-service', 1);
      request.onupgradeneeded = function () { request.result.createObjectStore('drafts'); };
      request.onsuccess = function () { resolve(request.result); };
      request.onerror = function () { reject(request.error); };
      request.onblocked = function () { reject(new Error('draft_store_blocked')); };
    });
  }
  async function run(scope, mode, value, remove) {
    if (!scope) throw new Error('draft_scope_required');
    var database = await open();
    return new Promise(function (resolve, reject) {
      var transaction = database.transaction('drafts', mode), store = transaction.objectStore('drafts');
      var request = mode === 'readonly' ? store.get(scope) : remove ? store.delete(scope) : store.put(value, scope);
      var result;
      request.onsuccess = function () { result = request.result; };
      transaction.oncomplete = function () { database.close(); resolve(result); };
      transaction.onabort = transaction.onerror = function () { database.close(); reject(transaction.error); };
    });
  }
  window.ADServiceDrafts = {
    load: function (scope) { return run(scope, 'readonly'); },
    save: function (scope, draft) { return run(scope, 'readwrite', draft); },
    remove: function (scope) { return run(scope, 'readwrite', null, true); }
  };
})();
