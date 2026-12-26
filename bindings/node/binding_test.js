const assert = require("node:assert/strict");
const { test } = require("node:test");
const Parser = require("tree-sitter");

const language = require("../..");

test("the package entry point exposes the language and matching node metadata", () => {
  const parser = new Parser();
  parser.setLanguage(language);

  assert.equal(language.name, "conao3_bash");
  const list = language.nodeTypeInfo.find(node => node.type === "list");
  assert.equal(list.children.multiple, true);
  assert.ok(list.children.types.some(node => node.type === "symbol"));
  assert.equal(language.nodeTypeInfo.find(node => node.type === "comment").extra, true);
});

test("parses the documented operator form and preserves escaped strings", () => {
  const parser = new Parser();
  parser.setLanguage(language);
  const tree = parser.parse('; header\r\n(+ 1 -2 "a\\";b")');

  assert.equal(tree.rootNode.hasError, false);
  assert.equal(
    tree.rootNode.toString(),
    "(source_file (comment) (list (symbol) (number) (number) (string)))"
  );
  assert.equal(tree.rootNode.namedChild(0).text, "; header");
  assert.equal(tree.rootNode.namedChild(1).namedChild(3).text, '"a\\";b"');
});

test("does not accept unterminated strings or collections", () => {
  const parser = new Parser();
  parser.setLanguage(language);
  assert.equal(parser.parse('"unterminated').rootNode.hasError, true);
  assert.equal(parser.parse("[1 2").rootNode.hasError, true);
});

test("does not accept a line break as a character", () => {
  const parser = new Parser();
  parser.setLanguage(language);
  for (const lineBreak of ["\n", "\r\n", "\r"]) {
    assert.equal(parser.parse(`\\${lineBreak}a`).rootNode.hasError, true);
  }
  const tree = parser.parse("\\a\r\nb");
  assert.equal(tree.rootNode.toString(), "(source_file (character) (symbol))");
  assert.equal(tree.rootNode.namedChild(0).text, "\\a");
});
