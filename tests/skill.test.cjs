'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');

test('SKILL.md has valid standalone metadata', () => {
  const skill = read('SKILL.md');
  assert.match(skill, /^---\nname: brainstorming\ndescription: .+\n---\n/);
  assert.match(skill, /<HARD-GATE>/);
  assert.match(skill, /docs\/specs\/YYYY-MM-DD-<topic>-design\.md/);
  assert.doesNotMatch(skill, /docs\/superpowers/);
  assert.doesNotMatch(skill, /invoke (?:the )?writing-plans/i);
});

test('all standalone skill assets are present', () => {
  const files = [
    'SKILL.md',
    'visual-companion.md',
    'spec-document-reviewer-prompt.md',
    'scripts/frame-template.html',
    'scripts/helper.js',
    'scripts/server.cjs',
    'scripts/start-server.sh',
    'scripts/stop-server.sh',
    'README.md',
    'UPSTREAM.md',
    'LICENSE'
  ];
  for (const file of files) {
    assert.equal(fs.existsSync(path.join(root, file)), true, `${file} should exist`);
  }
});

test('repository-specific upstream integrations are removed from runtime files', () => {
  const runtimeFiles = [
    'SKILL.md',
    'visual-companion.md',
    'spec-document-reviewer-prompt.md',
    'scripts/frame-template.html',
    'scripts/helper.js',
    'scripts/server.cjs',
    'scripts/start-server.sh',
    'scripts/stop-server.sh'
  ];
  const content = runtimeFiles.map(read).join('\n');
  assert.doesNotMatch(content, /docs\/superpowers/);
  assert.doesNotMatch(content, /\.superpowers/);
  assert.doesNotMatch(content, /primeradiant/i);
  assert.doesNotMatch(content, /SUPERPOWERS_DISABLE_TELEMETRY/);
  assert.doesNotMatch(content, /https:\/\/github\.com\/obra\/superpowers/);
});

test('package metadata is dependency-free and points at the standalone repository', () => {
  const pkg = JSON.parse(read('package.json'));
  assert.equal(pkg.name, 'brainstorming-skill');
  assert.equal(pkg.license, 'MIT');
  assert.equal(pkg.repository.url, 'git+https://github.com/caorong/brainstorming.git');
  assert.equal(pkg.dependencies, undefined);
  assert.equal(pkg.devDependencies, undefined);
});

test('shell launchers are executable', () => {
  for (const file of ['scripts/start-server.sh', 'scripts/stop-server.sh']) {
    const mode = fs.statSync(path.join(root, file)).mode;
    assert.notEqual(mode & 0o111, 0, `${file} should be executable`);
  }
});
