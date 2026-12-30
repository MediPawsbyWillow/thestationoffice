document.addEventListener('DOMContentLoaded', () => {
  const menu = document.querySelector('.menu');
  const links = document.querySelector('.links');
  if (menu && links) menu.addEventListener('click', () => {
    links.classList.toggle('open');
    menu.setAttribute('aria-expanded', String(links.classList.contains('open')));
  });
  const form = document.querySelector('#contact-form');
  if (!form) return;
  const service = form.querySelector('#service');
  const submit = form.querySelector('#send-enquiry');
  const status = form.querySelector('#form-status');
  if (service && new URLSearchParams(window.location.search).get('service') === 'website-design') {
    service.value = 'Website Design & Digital Presence';
  }
  const packageOptions = {'station-starter':'Station Starter package','station-support':'Station Support package','station-operations':'Station Operations package'};
  const selectedPackage = new URLSearchParams(window.location.search).get('package');
  if (service && Object.prototype.hasOwnProperty.call(packageOptions, selectedPackage)) service.value = packageOptions[selectedPackage];
  const showStatus = (message, state, focus = false) => {
    status.hidden = false;
    status.dataset.state = state;
    status.textContent = message;
    if (focus) status.focus();
  };
  let sending = false;
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (sending || !form.reportValidity()) return;
    const data = new FormData(form);
    if (data.has('botcheck')) {
      showStatus('We could not submit your enquiry. Please contact us by email if this continues.', 'error', true);
      return;
    }
    if (!data.get('h-captcha-response')) {
      showStatus('Please complete the anti-spam check before sending your enquiry. If it does not load, contact us directly by email.', 'error', true);
      return;
    }
    sending = true;
    submit.disabled = true;
    submit.textContent = 'Sending…';
    form.setAttribute('aria-busy', 'true');
    showStatus('Sending your enquiry…', 'pending');
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 25000);
    try {
      const response = await fetch(form.action, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(Object.fromEntries(data)),
        signal: controller.signal
      });
      const result = await response.json();
      if (!response.ok || result.success !== true) throw new Error('Submission not confirmed');
      form.reset();
      showStatus('Thank you for your enquiry! We have received your submission and will be in touch to discuss your requirements.', 'success', true);
    } catch (error) {
      showStatus('We could not confirm that your enquiry was sent. Please try again, or contact us by email or phone. Your details have been kept in the form.', 'error', true);
    } finally {
      clearTimeout(timer);
      try { if (window.hcaptcha && typeof window.hcaptcha.reset === 'function') window.hcaptcha.reset(); } catch (_) {}
      sending = false;
      submit.disabled = false;
      submit.textContent = 'Send enquiry';
      form.removeAttribute('aria-busy');
    }
  });
});
