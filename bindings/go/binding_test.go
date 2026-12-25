package tree_sitter_conao3_bash_test

import (
	"testing"

	tree_sitter_conao3_bash "github.com/conao3/tree-sitter-conao3-bash/bindings/go"
	tree_sitter "github.com/tree-sitter/go-tree-sitter"
)

func TestCanLoadGrammar(t *testing.T) {
	language := tree_sitter.NewLanguage(tree_sitter_conao3_bash.Language())
	if language == nil {
		t.Fatal("Error loading Conao3Bash grammar")
	}

	parser := tree_sitter.NewParser()
	defer parser.Close()
	if err := parser.SetLanguage(language); err != nil {
		t.Fatal(err)
	}
	tree := parser.Parse([]byte("(+ 1 2)"), nil)
	defer tree.Close()
	want := "(source_file (list (symbol) (number) (number)))"
	if got := tree.RootNode().ToSexp(); got != want {
		t.Errorf("got %s, want %s", got, want)
	}
}
