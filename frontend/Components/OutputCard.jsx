import { useState } from "react";

export default function OutputCard({ panel }) {
  const [isCopied, setIsCopied] = useState(false);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(panel.content);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  // Get the Icon component from panel
  const IconComponent = panel.icon;

  return (
    <div className="output-card">
      <div className="output-card-header">
        <div className="output-card-title-group">
          <div className="output-card-icon">
            <IconComponent size={18} strokeWidth={2} />
          </div>
          <div>
            <h3 className="output-card-title">{panel.title}</h3>
            <p className="output-card-description">{panel.description}</p>
          </div>
        </div>
        <button
          onClick={copyToClipboard}
          className="copy-button"
          title="Copy to clipboard"
        >
          {isCopied ? "✓" : "⎘"}
        </button>
      </div>
      <pre className="output-card-content">
        <code>{panel.content || "▸ Run code to view output"}</code>
      </pre>
    </div>
  );
}
