import { useState } from "react";
import Editor from "@monaco-editor/react";

const customSyntaxHighlighter = (monaco) => {
  // 1. Register the language
  monaco.languages.register({ id: "lql" });

  // 2. Tokenizer rules
  monaco.languages.setMonarchTokensProvider("lql", {
    keywords: [
      "list",
      "filter",
      "sort",
      "asc",
      "desc",
      "map",
      "print",
      "mean",
      "sum",
      "median",
      "variance",
      "std",
      "min",
      "max",
      "count",
      "union",
      "intersection",
      "difference",
    ],

    operators: [
      "=",
      ">=",
      "<=",
      ">",
      "<",
      "==",
      "+",
      "-",
      "*",
      "/",
      "=>",
      "and",
      "or",
      "xor",
    ],

    tokenizer: {
      root: [
        // --- Comments starting with @ till end of line ---
        [/@.*$/, "comment"],

        // --- Keywords ---
        [
          /\b(list|filter|sort|asc|desc|map|print|mean|sum|median|variance|std|min|max|count|union|intersection|difference)\b/,
          "keyword",
        ],

        // --- Logical operators ---
        [/\b(and|or|xor)\b/, "operator"],

        // --- Numbers ---
        [/\b\d+(\.\d+)?\b/, "number"],

        // --- Operators ---
        [/(>=|<=|==|=>|\+|-|\*|\/|=|>|<|%)/, "operator"],

        // --- Identifiers ---
        [/[a-zA-Z_][a-zA-Z0-9_]*/, "identifier"],

        // --- Brackets ---
        [/\[|\]/, "delimiter.square"],
        [/\(|\)/, "delimiter.parenthesis"],
        [/\{|\}/, "delimiter.brace"],

        // --- Whitespace ---
        [/\s+/, "white"],
      ],
    },
  });

  // 3. Dark theme
  monaco.editor.defineTheme("lql-modern", {
    base: "vs-dark",
    inherit: true,
    rules: [
      { token: "keyword", foreground: "60a5fa", fontStyle: "bold" },
      { token: "number", foreground: "fbbf24" },
      { token: "operator", foreground: "34d399" },
      { token: "identifier", foreground: "d1d5db" },
      { token: "delimiter.square", foreground: "f97316" },
      { token: "comment", foreground: "6b7280", fontStyle: "italic" },
    ],
    colors: {
      "editor.background": "#1a1a1a",
      "editor.foreground": "#e8e8e8",
      "editor.lineHighlightBackground": "#2d2d2d",
      "editorLineNumber.foreground": "#555555",
      "editorCursor.foreground": "#60a5fa",
    },
  });
};

export default function LQLEditor({ onRun, isLoading }) {
  const [code, setCode] = useState(`@ Example Code:
list data = [1, 2, 3, 4, 5]
list big = filter data >= 3
list sq = map data $0 => $0 * $0
print sq
print mean sq
list l1 = [2,4,5,6]
list l2 = [3,3]
list res = l1 union l2 union [0,9,8,7]
print res
sort res desc
print res`);

  const handleRun = () => onRun(code);

  return (
    <div className="editor-panel">
      <div className="editor-header">
        <span className="editor-title">Code Editor</span>
        <button
          onClick={handleRun}
          disabled={isLoading}
          className="run-button-header"
        >
          {isLoading ? "⟳ COMPILING..." : "▶ RUN"}
        </button>
      </div>

      <Editor
        height="100%"
        width="100%"
        value={code}
        theme="lql-modern"
        language="lql"
        onChange={(v) => setCode(v || "")}
        beforeMount={(monaco) => customSyntaxHighlighter(monaco)}
        options={{
          fontSize: 13,
          minimap: { enabled: false },
          scrollBeyondLastLine: false,
          wordWrap: "on",
          padding: { top: 10, bottom: 10 },
          lineNumbersMinChars: 3,
          fontFamily: '"Courier New", monospace',
          renderWhitespace: "none",
          smoothScrolling: true,
        }}
      />
    </div>
  );
}
