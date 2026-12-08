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
