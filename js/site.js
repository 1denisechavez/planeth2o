// Planet H2O site behaviour: mobile menu, footer year, placeholder hooks.
(function () {
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }


  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // Order Desk: the v2 draft's voice agent is hosted elsewhere and is not wired in yet.
  var call = document.getElementById('start-call');
  var callStatus = document.getElementById('call-status');
  if (call && callStatus) {
    call.addEventListener('click', function () {
      callStatus.textContent = 'The online Order Desk is not connected in this version yet. Please call (702) 903-4812.';
    });
  }

  // Quote form: set data-endpoint on the form (e.g. a Formspree or Netlify Forms URL) to make it send.
  var form = document.getElementById('quote-form');
  var formStatus = document.getElementById('form-status');
  if (form && formStatus) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.checkValidity()) {
        formStatus.textContent = 'Please fill in company, name and a valid email.';
        return;
      }
      var endpoint = form.getAttribute('data-endpoint');
      if (!endpoint) {
        formStatus.textContent = 'This form is not connected yet. Please call (855) 557-0437.';
        return;
      }
      formStatus.textContent = 'Sending…';
      fetch(endpoint, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })
        .then(function (r) {
          formStatus.textContent = r.ok ? 'Thank you. We will be in touch with a quote.' : 'Something went wrong. Please call (855) 557-0437.';
          if (r.ok) form.reset();
        })
        .catch(function () { formStatus.textContent = 'Something went wrong. Please call (855) 557-0437.'; });
    });
  }
})();
