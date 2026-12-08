import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const appCode = fs.readFileSync(new URL('./app.js', import.meta.url), 'utf8');
const mod = { exports: {} };
vm.runInNewContext(appCode, { module: mod, exports: mod.exports });
const {
  CONTENT_BY_LANG,
  validateContactForm,
  filterProjectStudies,
} = mod.exports;

test('validateContactForm defaults to French error messages for empty fields', () => {
  const result = validateContactForm(
    { name: '', email: 'invalid-email', message: 'short' },
    'fr'
  );
  assert.equal(result.isValid, false);
  assert.equal(result.errors.name, 'Veuillez indiquer votre nom.');
  assert.equal(result.errors.email, 'Veuillez saisir une adresse e-mail valide.');
  assert.equal(
    result.errors.message,
    'Veuillez détailler légèrement votre message (au moins 10 caractères).'
  );
});

test('validateContactForm returns English error messages when lang is en', () => {
  const result = validateContactForm({ name: '', email: '', message: '' }, 'en');
  assert.equal(result.isValid, false);
  assert.equal(result.errors.name, 'Please provide your name.');
  assert.equal(result.errors.email, 'Please enter a valid email address.');
  assert.equal(result.errors.message, 'Please enter an inquiry message.');
});

test('validateContactForm accepts valid trimmed input', () => {
  const result = validateContactForm(
    {
      name: '  Henri Van Der Berg  ',
      email: 'henri@example.be',
      message: 'Looking forward to reading more about Destiny and Liberty.',
    },
    'fr'
  );
  assert.equal(result.isValid, true);
  assert.equal(Object.keys(result.errors).length, 0);
});

test('filterProjectStudies filters accurately in both FR and EN', () => {
  assert.equal(filterProjectStudies(CONTENT_BY_LANG.fr.projects.studies, 'all').length, 4);
  assert.equal(filterProjectStudies(CONTENT_BY_LANG.fr.projects.studies, 'touring').length, 2);
  assert.equal(filterProjectStudies(CONTENT_BY_LANG.en.projects.studies, 'cockpit').length, 1);
  assert.equal(filterProjectStudies(CONTENT_BY_LANG.en.projects.studies, 'preservation').length, 1);
});

test('FR and EN dictionaries maintain exact 1-to-1 structural parity', () => {
  const fr = CONTENT_BY_LANG.fr;
  const en = CONTENT_BY_LANG.en;

  assert.equal(fr.nav.links.length, en.nav.links.length);
  assert.deepEqual(
    fr.nav.links.map((l) => l.href),
    en.nav.links.map((l) => l.href)
  );
  assert.equal(fr.story.paragraphs.length, en.story.paragraphs.length);
  assert.equal(fr.expertise.items.length, en.expertise.items.length);
  assert.equal(fr.cars.items.length, en.cars.items.length);
  assert.equal(fr.projects.categories.length, en.projects.categories.length);
  assert.equal(fr.projects.studies.length, en.projects.studies.length);
  assert.equal(fr.partners.paragraphs.length, en.partners.paragraphs.length);
  assert.equal(fr.contact.form.subjectOptions.length, en.contact.form.subjectOptions.length);
  assert.equal(fr.footer.links.length, en.footer.links.length);
  assert.deepEqual(
    Object.keys(fr.modals.legalDocs),
    Object.keys(en.modals.legalDocs)
  );
});
