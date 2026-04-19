const React = require("react");

/** Minimal stub so Jest does not load react-markdown’s ESM bundle. */
function ReactMarkdown({ children }) {
  return React.createElement("div", { className: "react-markdown-mock" }, children);
}

module.exports = ReactMarkdown;
