import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');

describe('Trirope EMS Tokens & Accessibility Spec', () => {
  it('validates EMS role tokens and hex palette', () => {
    const tokens = JSON.parse(fs.readFileSync(path.join(root, 'tokens', 'design-tokens.json'), 'utf8'));
    assert.ok(Array.isArray(tokens.roles) && tokens.roles.includes('hr_admin') && tokens.roles.includes('employee'));
    for (const [k, hex] of Object.entries(tokens.color)) {
      assert.match(String(hex), /^#[0-9A-Fa-f]{6}$/, `Invalid hex token ${k}`);
    }
  });

  it('verifies audit & governance files exist', () => {
    assert.ok(fs.existsSync(path.join(root, 'ACCESSIBILITY_AUDIT.md')));
    assert.ok(fs.existsSync(path.join(root, 'SECURITY.md')));
  });
});
