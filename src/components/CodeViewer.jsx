import { useEffect, useRef } from "react";
import Prism from "prismjs";
import "prismjs/themes/prism-tomorrow.css";
import "prismjs/components/prism-javascript";

export default function CodeViewer({ code, activeLine }) {
  const preRef = useRef(null);

  useEffect(() => {
    if (preRef.current) {
      preRef.current.innerHTML = Prism.highlight(
        code,
        Prism.languages.javascript,
        "javascript"
      );
    }
  }, [code]);

  const lines = code.split("\n");

  return (
    <pre ref={preRef} className="code-pre">
      {lines.map((_, index) => (
        <span
          key={index}
          className={
            activeLine === index ? "code-line active-line" : "code-line"
          }
        />
      ))}
    </pre>
  );
}
