// Shared behaviour for the 2027 Atlantic AI Summit pages.
// Features are guarded so pages without a countdown, filter, tabs, or form
// can load this file safely.
(function () {
  'use strict';

  // Mobile menu (present on every page).
  var burger = document.getElementById('burger');
  var links = document.getElementById('links');
  if (burger && links) {
    burger.addEventListener('click', function () {
      var open = links.classList.toggle('open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    links.addEventListener('click', function (event) {
      if (event.target.tagName === 'A') {
        links.classList.remove('open');
        burger.setAttribute('aria-expanded', 'false');
      }
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && links.classList.contains('open')) {
        links.classList.remove('open');
        burger.setAttribute('aria-expanded', 'false');
        burger.focus();
      }
    });
  }

  // Countdown to May 26, 2027 (Atlantic time, UTC-3 in May). Home page only.
  var countdown = {
    days: document.getElementById('cd-d'),
    hours: document.getElementById('cd-h'),
    minutes: document.getElementById('cd-m'),
    seconds: document.getElementById('cd-s')
  };
  if (countdown.days && countdown.hours && countdown.minutes && countdown.seconds) {
    var target = new Date('2027-05-26T09:00:00-03:00').getTime();
    var pad = function (number) { return (number < 10 ? '0' : '') + number; };
    var tick = function () {
      var diff = Math.max(0, target - Date.now());
      countdown.days.textContent = Math.floor(diff / 86400000);
      countdown.hours.textContent = pad(Math.floor(diff / 3600000) % 24);
      countdown.minutes.textContent = pad(Math.floor(diff / 60000) % 60);
      countdown.seconds.textContent = pad(Math.floor(diff / 1000) % 60);
    };
    tick();
    window.setInterval(tick, 1000);
  }

  // Focus-area filter. Home page only.
  var chips = document.querySelectorAll('.chip[data-filter]');
  var focusCards = document.querySelectorAll('.focus-card[data-cat]');
  if (chips.length && focusCards.length) {
    chips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        chips.forEach(function (item) { item.setAttribute('aria-pressed', 'false'); });
        chip.setAttribute('aria-pressed', 'true');
        var filter = chip.getAttribute('data-filter');
        focusCards.forEach(function (card) {
          var categories = card.getAttribute('data-cat').split(' ');
          card.hidden = !(filter === 'all' || categories.indexOf(filter) > -1);
        });
      });
    });
  }

  // Program day tabs. Program page only.
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.tab[aria-controls]'));
  if (tabs.length) {
    var activateTab = function (tab, moveFocus) {
      tabs.forEach(function (item) {
        var selected = item === tab;
        item.setAttribute('aria-selected', selected ? 'true' : 'false');
        item.tabIndex = selected ? 0 : -1;
        var panel = document.getElementById(item.getAttribute('aria-controls'));
        if (panel) panel.hidden = !selected;
      });
      if (moveFocus) tab.focus();
    };

    tabs.forEach(function (tab, index) {
      tab.tabIndex = tab.getAttribute('aria-selected') === 'true' ? 0 : -1;
      tab.addEventListener('click', function () { activateTab(tab, false); });
      tab.addEventListener('keydown', function (event) {
        var nextIndex = null;
        if (event.key === 'ArrowRight') nextIndex = (index + 1) % tabs.length;
        if (event.key === 'ArrowLeft') nextIndex = (index - 1 + tabs.length) % tabs.length;
        if (event.key === 'Home') nextIndex = 0;
        if (event.key === 'End') nextIndex = tabs.length - 1;
        if (nextIndex !== null) {
          event.preventDefault();
          activateTab(tabs[nextIndex], true);
        }
      });
    });
  }

  // Register-interest form -> the visitor's email app. Register page only.
  var form = document.getElementById('interestForm');
  if (form) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var nameField = document.getElementById('f-name');
      var roleField = document.getElementById('f-role');
      var orgField = document.getElementById('f-org');
      var noteField = document.getElementById('f-note');
      var name = nameField ? nameField.value.trim() : '';
      var role = roleField ? roleField.value : '';
      var org = orgField ? orgField.value.trim() : '';
      var note = noteField ? noteField.value.trim() : '';
      var lines = [
        'Hello AI Atlantic team,',
        '',
        'I would like to register my interest in the 2027 Atlantic AI Summit (May 26-28, 2027, Acadia University, Wolfville).',
        ''
      ];
      if (name) lines.push('Name: ' + name);
      if (role) lines.push('Attending as: ' + role);
      if (org) lines.push('Organization: ' + org);
      if (note) lines.push('', 'Note: ' + note);
      lines.push('', 'Please let me know when registration opens. Thank you!');
      window.location.href = 'mailto:admin@aiarc.ca?subject=' +
        encodeURIComponent('2027 Atlantic AI Summit — registration interest') +
        '&body=' + encodeURIComponent(lines.join('\n'));
    });
  }
}());
