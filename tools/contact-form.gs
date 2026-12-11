/**
 * Verberant Core — contact form backend (Google Apps Script web app).
 *
 * Receives the site's contact form, emails the message to David, and sends the
 * visitor a short confirmation (fixed text only, never their message, so the form
 * can't be used to send someone else arbitrary text).
 *
 * SETUP (once)
 * 1. Go to https://script.google.com and create a New project. Name it
 *    "Verberant Core contact form". Replace the contents of Code.gs with this file.
 * 2. Project Settings (gear icon) > Script properties > Add script property:
 *      NOTIFY_TO = the address that should receive messages (your David@ address)
 *    Optional:
 *      FROM_ALIAS = an address set up in Gmail under Settings > Accounts >
 *                   "Send mail as". If present, mail is sent from it; otherwise
 *                   it is sent from this Google account's own address.
 * 3. Deploy > New deployment > type "Web app".
 *      Execute as: Me.  Who has access: Anyone.
 *    Authorize when asked (Google will warn that the app is unverified, because
 *    it is your own script: choose Advanced > Go to project).
 * 4. Copy the Web app URL (ends in /exec) and put it in index.html, in the form's
 *    data-endpoint="" attribute, then run tools/make-pages.sh.
 *
 * After editing this script later: Deploy > Manage deployments > edit (pencil) >
 * Version: New version > Deploy. The URL stays the same.
 *
 * The address lives in Script properties, not in this file, so it never appears
 * in the public repository.
 */

var LIMITS = {
  perHour: 30,          // total messages accepted per hour, across all visitors
  confirmPerDay: 3,     // confirmations sent to any one address per day
  minSeconds: 3         // forms submitted faster than this are treated as bots
};

function doPost(e) {
  try {
    var p = (e && e.parameter) || {};

    // Bots: the hidden "website" field is filled, or the form was submitted instantly.
    // Answer as if it worked, so they learn nothing.
    if (p.website) return reply_({ ok: true });
    var started = Number(p.started || 0);
    if (started && Date.now() - started < LIMITS.minSeconds * 1000) return reply_({ ok: true });

    var name = clean_(p.name, 120);
    var method = p.method === 'phone' ? 'phone' : 'email';
    var email = clean_(p.email, 200);
    var phone = clean_(p.phone, 40);
    var message = clean_(p.message, 5000, true);
    var page = clean_(p.page, 300);

    if (!name || !message) return reply_({ ok: false, error: 'missing' });
    if (method === 'email' && !/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(email)) {
      return reply_({ ok: false, error: 'email' });
    }
    if (method === 'phone' && phone.replace(/\D/g, '').length < 7) {
      return reply_({ ok: false, error: 'phone' });
    }

    var cache = CacheService.getScriptCache();
    var hourKey = 'n:' + Utilities.formatDate(new Date(), 'UTC', 'yyyyMMddHH');
    var count = Number(cache.get(hourKey) || 0);
    if (count >= LIMITS.perHour) return reply_({ ok: false, error: 'busy' });
    cache.put(hourKey, String(count + 1), 3600);

    var props = PropertiesService.getScriptProperties();
    var to = props.getProperty('NOTIFY_TO');
    if (!to) return reply_({ ok: false, error: 'not configured' });
    var from = props.getProperty('FROM_ALIAS');
    var canUseAlias = from && GmailApp.getAliases().indexOf(from) > -1;

    // 1. The message, to David
    var contactLine = method === 'email' ? 'Email: ' + email : 'Phone: ' + phone;
    var body =
      'New message from the Verberant Core website\n\n' +
      'Name: ' + name + '\n' +
      'Prefers: ' + method + '\n' +
      contactLine + '\n\n' +
      message + '\n\n' +
      '—\nSent from ' + (page || 'the contact form') + ' at ' + new Date().toString();
    var notifyOpts = { name: 'Verberant Core website' };
    if (method === 'email') notifyOpts.replyTo = email;
    if (canUseAlias) notifyOpts.from = from;
    GmailApp.sendEmail(to, 'Website message from ' + name, body, notifyOpts);

    // 2. A confirmation to the visitor (fixed text only)
    if (method === 'email') {
      var cKey = 'c:' + email.toLowerCase();
      var sent = Number(cache.get(cKey) || 0);
      if (sent < LIMITS.confirmPerDay) {
        cache.put(cKey, String(sent + 1), 21600); // the cache keeps entries at most 6 hours
        var confirm =
          'Hello,\n\n' +
          'Thank you for getting in touch with Verberant Core. Your message has arrived, ' +
          'and David will reply personally.\n\n' +
          'If you didn’t send a message through verberantcore.com, you can ignore this email.\n\n' +
          'Verberant Core LLC';
        var confirmOpts = { name: 'Verberant Core', replyTo: to };
        if (canUseAlias) confirmOpts.from = from;
        GmailApp.sendEmail(email, 'We received your message', confirm, confirmOpts);
      }
    }

    return reply_({ ok: true });
  } catch (err) {
    console.error(err);
    return reply_({ ok: false, error: 'server' });
  }
}

// Opening the URL in a browser shows this, which confirms the deployment is live.
function doGet() {
  return ContentService.createTextOutput('Verberant Core contact form is running.');
}

function clean_(v, max, multiline) {
  var s = String(v || '').replace(/\r\n?/g, '\n');
  s = multiline ? s.replace(/[^\S\n]+/g, ' ') : s.replace(/\s+/g, ' ');
  return s.trim().slice(0, max);
}

function reply_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
