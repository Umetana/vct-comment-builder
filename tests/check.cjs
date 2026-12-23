const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');
const read = name => fs.readFileSync(path.join(root, name), 'utf8');
const app = read('app.js');
const version = /const templateVersion = '(\d+\.\d+\.\d+)';/.exec(app)?.[1];
assert.ok(version, 'Builderの版番号が見つかりません');
assert.ok(read('README.md').includes('対応する正式版 ' + version), 'READMEの対応版が一致しません');
assert.match(read('README.md'), /コミット \x60[0-9a-f]{40}\x60/, '同期元のコミットが記録されていません');

for (const page of ['index.html', 'builder.html']) {
  const html = read(page);
  for (const match of html.matchAll(/(?:src|href)="([^"]+)"/g)) {
    const reference = match[1];
    if (/^(?:[a-z]+:|#|\/\/)/i.test(reference)) continue;
    const file = reference.split(/[?#]/, 1)[0];
    if (!file) continue;
    assert.ok(fs.existsSync(path.resolve(root, file)), page + ' の参照先がありません ' + file);
    if (file.endsWith('.js')) new vm.Script(read(file), { filename: file });
  }
}
assert.ok(read('index.html').includes('./builder.html'), '案内ページのBuilderリンクがありません');
assert.ok(read('index.html').includes('https://umetana.github.io/vct-v4-catalog/'), 'カタログリンクがありません');
const example = JSON.parse(read('examples/green-text-rain.json'));
assert.equal(example.layout, 'motion', '縦書きモーション作例の形式が一致しません');
console.log('Web版の参照先と設定を確認しました ' + version);
