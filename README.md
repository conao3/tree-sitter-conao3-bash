<p align="center"><img src="docs/assets/banner.png" alt="tree-sitter-conao3-bash: An early tree-sitter grammar that still parses only Lisp-like forms, with Bash planned" width="880"></p>

<p align="center"><strong>An early tree-sitter grammar that still parses only Lisp-like forms, with Bash planned</strong></p>

<p align="center"><a href="https://github.com/conao3/tree-sitter-conao3-bash/stargazers"><img src="https://img.shields.io/github/stars/conao3/tree-sitter-conao3-bash?style=flat" alt="GitHub stars"></a></p>

<p align="center"><a href="#installation">Installation</a> | <a href="#usage">Usage</a> | <a href="#license">License</a></p>

<h1>tree-sitter-conao3-bash</h1>

A [Tree-sitter](https://tree-sitter.github.io/tree-sitter/) grammar for Conao3Bash, an experimental Lisp-like language. It does not parse Bash scripts.

## Overview

The parser recognizes lists, vectors, maps, sets, strings, signed integers and decimals, characters, booleans, nil, symbols, and keywords. For example:

```clojure
; A comment ends at the next line break.
(print-value! {:max-value (+ 1 2) :label "say \"hello\""})
```

A comment is a named `comment` node but does not count as a form (including between map keys and values). Strings remain a single `string` node: a backslash escapes the next character on the same line, but the parser does not decode escape sequences. Operators such as `+` and `>=` use the existing `symbol` node type.

## Installation

### Node.js

```bash
npm install tree-sitter@^0.25.1 tree-sitter-conao3-bash
```

### Rust

Add to your `Cargo.toml`:

```toml
[dependencies]
tree-sitter-conao3-bash = "0.1"
```

### Python

```bash
pip install tree-sitter-conao3-bash
```

### Go

```bash
go get github.com/conao3/tree-sitter-conao3-bash
```

## Usage

### Node.js

```javascript
const Parser = require('tree-sitter');
const Conao3Bash = require('tree-sitter-conao3-bash');

const parser = new Parser();
parser.setLanguage(Conao3Bash);

const sourceCode = '(+ 1 2)';
const tree = parser.parse(sourceCode);

console.log(tree.rootNode.toString());
```

### Rust

```rust
use tree_sitter::Parser;

fn main() {
    let mut parser = Parser::new();
    parser.set_language(&tree_sitter_conao3_bash::LANGUAGE.into()).unwrap();

    let source_code = "(+ 1 2)";
    let tree = parser.parse(source_code, None).unwrap();

    println!("{}", tree.root_node().to_sexp());
}
```

## Syntax highlighting

Tree-sitter editors can use `queries/highlights.scm` for scope
`source.conao3_bash`. The CLI recognizes files ending in `.conao3_bash`:

```bash
tree-sitter highlight --grammar-path . path/to/example.conao3_bash
```

Rust consumers can access the query as `tree_sitter_conao3_bash::HIGHLIGHTS_QUERY`.

## Development

Use an active Node.js LTS release, a C/C++ toolchain, and Python for node-gyp.
From the repository root:

```bash
npm ci
npm run generate
npm test
```

The checked-in parser uses ABI 15. Commit updates to the generated files in
`src/` when changing the grammar. `npm test` runs the parser corpus,
highlighting assertions, and Node binding tests. With a local Tree-sitter CLI
and C compiler, `make test` runs the corpus and highlighting assertions without
installing Node dependencies.

## Language Bindings

This grammar provides bindings for the following languages:

- C
- Go
- Node.js
- Python
- Rust
- Swift

## License

Apache-2.0

## Author

Naoya Yamashita (conao3@gmail.com)
