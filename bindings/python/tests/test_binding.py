from unittest import TestCase

import tree_sitter
import tree_sitter_conao3_bash


class TestLanguage(TestCase):
    def setUp(self):
        self.language = tree_sitter.Language(tree_sitter_conao3_bash.language())

    def test_parses_a_form(self):
        tree = tree_sitter.Parser(self.language).parse(b"(+ 1 2)")
        self.assertEqual(
            str(tree.root_node),
            "(source_file (list (symbol) (number) (number)))",
        )

    def test_highlights_query_compiles(self):
        query = tree_sitter.Query(
            self.language, tree_sitter_conao3_bash.HIGHLIGHTS_QUERY
        )
        self.assertGreater(query.pattern_count, 0)

    def test_unknown_attribute_is_rejected(self):
        with self.assertRaises(AttributeError):
            tree_sitter_conao3_bash.UNKNOWN_QUERY
