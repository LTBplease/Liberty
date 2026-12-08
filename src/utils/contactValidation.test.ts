import test from 'node:test';
import assert from 'node:assert/strict';
import { CONTENT_BY_LANG } from '../data/brandData';
import { filterProjectStudies, validateContactForm } from './contactValidation';

test('validateContactForm defaults to French error messages for empty fields', () => {
  const result = validateContactForm({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  assert.equal(result.isValid, false);
  assert.match(result.errors.name ?? '', /Veuillez saisir votre nom/);
  assert.match(result.errors.email ?? '', /adresse e-mail/);
  assert.match(result.errors.subject ?? '', /objet/);
  assert.match(result.errors.message ?? '', /message/);
});

test('validateContactForm returns English error messages when lang is en', () => {
  const result = validateContactForm(
    {
      name: 'Julien Laurent',
      email: 'julien@invalid',
      subject: 'General Correspondence',
      message: 'Hello',
    },
    'en'
  );

  assert.equal(result.isValid, false);
  assert.equal(result.errors.name, undefined);
  assert.match(result.errors.email ?? '', /valid email address/);
  assert.match(result.errors.message ?? '', /at least 10 characters/);
});

test('validateContactForm accepts valid input and trims whitespace', () => {
  const result = validateContactForm(
    {
      name: '  Claire Vermeulen  ',
      email: '  claire@example.be ',
      subject: ' Héritage Mazda MX-5 ',
      message: '  Magnifique hommage au British Racing Green et à la MX-5 NB.  ',
    },
    'fr'
  );

  assert.equal(result.isValid, true);
  assert.deepEqual(result.errors, {});
  assert.equal(result.sanitized.name, 'Claire Vermeulen');
  assert.equal(result.sanitized.email, 'claire@example.be');
});

test('filterProjectStudies filters accurately across French and English study arrays', () => {
  const frStudies = CONTENT_BY_LANG.fr.projects.studies;
  const enStudies = CONTENT_BY_LANG.en.projects.studies;

  assert.equal(filterProjectStudies(frStudies, 'all').length, 4);
  assert.equal(filterProjectStudies(frStudies, 'touring').length, 2);
  assert.equal(filterProjectStudies(enStudies, 'cockpit')[0]?.id, 'study-cockpit-craft');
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
  fr.expertise.items.forEach((item, idx) => {
    assert.equal(item.id, en.expertise.items[idx].id);
    assert.equal(item.focusPoints.length, en.expertise.items[idx].focusPoints.length);
  });
  assert.equal(fr.cars.items.length, en.cars.items.length);
  fr.cars.items.forEach((car, idx) => {
    assert.equal(car.id, en.cars.items[idx].id);
    assert.equal(car.image, en.cars.items[idx].image);
    assert.equal(car.specs.length, en.cars.items[idx].specs.length);
  });
  assert.equal(fr.projects.categories.length, en.projects.categories.length);
  assert.equal(fr.projects.studies.length, en.projects.studies.length);
  fr.projects.studies.forEach((study, idx) => {
    assert.equal(study.id, en.projects.studies[idx].id);
    assert.equal(study.categoryId, en.projects.studies[idx].categoryId);
    assert.equal(study.image, en.projects.studies[idx].image);
  });
  assert.equal(fr.contact.form.subjectOptions.length, en.contact.form.subjectOptions.length);
  assert.equal(fr.footer.links.length, en.footer.links.length);
  assert.equal(
    fr.modals.legalDocs['legal-notice'].paragraphs.length,
    en.modals.legalDocs['legal-notice'].paragraphs.length
  );
  assert.equal(
    fr.modals.legalDocs['privacy-policy'].paragraphs.length,
    en.modals.legalDocs['privacy-policy'].paragraphs.length
  );
});
