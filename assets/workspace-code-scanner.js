 
(function () {
  'use strict';
  var closeActive;
  function open(options) {
    if (closeActive) closeActive();
    var words = options.words, dialog = document.createElement('dialog'), stream, timer, closed = false, epoch = 0;
    var previous = document.activeElement;
    dialog.className = 'cs-scanner';
    function node(tag, text) { var n = document.createElement(tag); if (text) n.textContent = text; return n; }
    var title = node('h2', words.service_scan); title.id = 'cs-scan-title';
    dialog.setAttribute('aria-labelledby', title.id);
    var label = node('label', words.service_code), input = node('input');
    input.autocomplete = 'off'; input.spellcheck = false; label.append(input);
    var video = node('video'); video.autoplay = true; video.muted = true; video.playsInline = true; video.hidden = true;
    var status = node('p'); status.setAttribute('role', 'status');
    var actions = node('div'); actions.className = 'cs-actions';
    function button(key, fn) { var b = node('button', words[key]); b.type = 'button'; b.onclick = fn; actions.append(b); return b; }
    function stop() {
      epoch++; clearTimeout(timer);
      if (stream) stream.getTracks().forEach(function (track) { track.stop(); });
      stream = null; video.srcObject = null; video.hidden = true;
      if (camera) camera.disabled = false;
    }
    function close() {
      if (closed) return; closed = true; stop(); dialog.close(); dialog.remove();
      document.removeEventListener('visibilitychange', visibility);
      if (closeActive === close) closeActive = null;
      if (previous && previous.isConnected) previous.focus();
    }
    function submit(value) {
      value = String(value || '').trim(); if (!value || closed) return;
      close(); options.onValue(value);
    }
    button('service_open', function () { submit(input.value); });
    var camera = button('service_camera', async function () {
      stop(); var turn = epoch; camera.disabled = true; status.textContent = '';
      try {
        var next = await navigator.mediaDevices.getUserMedia({video: {facingMode: {ideal: 'environment'}}, audio: false});
        if (closed || turn !== epoch) { next.getTracks().forEach(function (t) { t.stop(); }); return; }
        stream = next; video.srcObject = next; video.hidden = false; await video.play();
        if (closed || turn !== epoch) return;
        var detector = new BarcodeDetector({formats: ['qr_code']});
        async function detect() {
          if (closed || turn !== epoch) return;
          try {
            var codes = await detector.detect(video);
            if (closed || turn !== epoch) return;
            if (codes.length === 1) { submit(codes[0].rawValue); return; }
            timer = setTimeout(detect, 250);
          } catch (_) { if (!closed && turn === epoch) { stop(); status.textContent = words.operation_failed; } }
        }
        detect();
      } catch (_) { if (!closed && turn === epoch) { stop(); status.textContent = words.operation_failed; } }
    });
    camera.hidden = true;
    if (window.isSecureContext && window.BarcodeDetector && navigator.mediaDevices) {
      BarcodeDetector.getSupportedFormats().then(function (formats) {
        if (!closed && formats.indexOf('qr_code') >= 0) camera.hidden = false;
      }).catch(function () {});
    }
    var stopBtn = button('service_stop_camera', stop);
    var v2 = document.documentElement.classList.contains('ui-v2');
    if (v2) { stopBtn.hidden = true; new MutationObserver(function () { stopBtn.hidden = video.hidden; }).observe(video, {attributes: true, attributeFilter: ['hidden']}); }
    button('cancel', close);
    input.onkeydown = function (event) { if (event.key === 'Enter') { event.preventDefault(); submit(input.value); } };
    dialog.addEventListener('cancel', function (event) { event.preventDefault(); close(); });
    function visibility() { if (document.hidden) stop(); }
    document.addEventListener('visibilitychange', visibility);
    dialog.append(title, label, video, status, actions); document.body.append(dialog);
    closeActive = close; dialog.showModal(); input.focus();
    return close;
  }
  window.ADCodeScanner = {open: open, close: function () { if (closeActive) closeActive(); }};
})();
