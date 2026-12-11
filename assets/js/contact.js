// Verberant Core — contact form and bot-resistant email address.
(function () {
  'use strict';

  // ---------- Email address: never in the page source as plain text ----------
  // The address is stored reversed and base64-encoded in data-x, and assembled
  // here for people. It is shown as text with a Copy button, not a mailto link,
  // so nobody is thrown into a desktop mail app they don't use.
  function decode(x) {
    try { return atob(x).split('').reverse().join(''); } catch (e) { return ''; }
  }

  function revealEmails() {
    Array.prototype.forEach.call(document.querySelectorAll('.email[data-x]'), function (el) {
      var addr = decode(el.getAttribute('data-x'));
      if (!addr) return;
      el.textContent = '';
      var text = document.createElement('span');
      text.className = 'email-text';
      text.textContent = addr;
      el.appendChild(text);
      if (navigator.clipboard && window.isSecureContext) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'copy-btn';
        btn.textContent = 'Copy';
        btn.setAttribute('aria-label', 'Copy email address');
        btn.addEventListener('click', function () {
          navigator.clipboard.writeText(addr).then(function () {
            btn.textContent = 'Copied';
            setTimeout(function () { btn.textContent = 'Copy'; }, 2000);
          });
        });
        el.appendChild(document.createTextNode(' '));
        el.appendChild(btn);
      }
    });
  }

  // ---------- Contact form ----------
  function setupForm(form) {
    var status = form.querySelector('.form-status');
    var button = form.querySelector('button[type="submit"]');
    var started = Date.now();
    var email = form.querySelector('[name="email"]');
    var phone = form.querySelector('[name="phone"]');

    function method() {
      var checked = form.querySelector('[name="method"]:checked');
      return checked ? checked.value : 'email';
    }

    // Show only the field for the chosen way to reach the visitor
    function syncMethod() {
      var m = method();
      Array.prototype.forEach.call(form.querySelectorAll('[data-for]'), function (f) {
        f.hidden = f.getAttribute('data-for') !== m;
      });
      email.required = m === 'email';
      phone.required = m === 'phone';
    }
    Array.prototype.forEach.call(form.querySelectorAll('[name="method"]'), function (r) {
      r.addEventListener('change', syncMethod);
    });
    syncMethod();

    function say(msg, kind) {
      status.textContent = msg;
      status.className = 'form-status' + (kind ? ' is-' + kind : '');
    }

    function problem() {
      var name = form.querySelector('[name="name"]');
      var message = form.querySelector('[name="message"]');
      if (!name.value.trim()) return [name, 'Please add your name.'];
      if (method() === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
        return [email, 'Please check your email address.'];
      }
      if (method() === 'phone' && phone.value.replace(/\D/g, '').length < 7) {
        return [phone, 'Please check your phone number.'];
      }
      if (!message.value.trim()) return [message, 'Please write a message.'];
      return null;
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var p = problem();
      if (p) { say(p[1], 'error'); p[0].focus(); return; }

      var endpoint = form.getAttribute('data-endpoint');
      if (!endpoint) {
        say('Sorry, the form isn’t connected yet. Please use the email address on this page.', 'error');
        return;
      }

      var data = new URLSearchParams();
      ['name', 'email', 'phone', 'message', 'website'].forEach(function (k) {
        var f = form.querySelector('[name="' + k + '"]');
        // send only the contact detail for the chosen method
        var unused = (k === 'email' && method() !== 'email') || (k === 'phone' && method() !== 'phone');
        data.append(k, f && !unused ? f.value.trim() : '');
      });
      data.append('method', method());
      data.append('started', String(started));
      data.append('page', location.href);

      button.disabled = true;
      say('Sending…');
      // A plain urlencoded POST with no custom headers: Apps Script answers it with CORS allowed
      fetch(endpoint, { method: 'POST', body: data })
        .then(function (r) { return r.json(); })
        .then(function (res) {
          if (!res || !res.ok) throw new Error(res && res.error || 'failed');
          var sent = data.get('method');
          form.reset();
          syncMethod();
          say(sent === 'email'
            ? 'Thank you. Your message is on its way, and a confirmation is heading to your inbox.'
            : 'Thank you. Your message is on its way, and David will call you.', 'ok');
        })
        .catch(function () {
          say('Sorry, something went wrong sending that. Please try again, or use the email address on this page.', 'error');
        })
        .then(function () { button.disabled = false; });
    });
  }

  revealEmails();
  Array.prototype.forEach.call(document.querySelectorAll('.contact-form'), setupForm);
})();
