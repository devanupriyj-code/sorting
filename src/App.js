import { useEffect, useState } from "react";
import "./App.css";
import CodeViewer from "./components/CodeViewer";
import {
  bubbleCode,
  selectionCode,
  mergeCode
} from "./algorithms/codeSnippets";

export default function App() {
  const [array, setArray] = useState([]);
  const [active, setActive] = useState([]);
  const [sorted, setSorted] = useState([]);
  const [speed, setSpeed] = useState(5); // 1–10 scale
  const [isSorting, setIsSorting] = useState(false);
  const [currentCode, setCurrentCode] = useState(bubbleCode);
  const [activeLine, setActiveLine] = useState(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    generateArray();
  }, []);

  const generateArray = () => {
    if (isSorting) return;
    const arr = [];
    for (let i = 0; i < 20; i++) {
      arr.push(Math.floor(Math.random() * 100) + 10);
    }
    setArray(arr);
    setActive([]);
    setSorted([]);
    setActiveLine(null);
  };

  // higher speed = faster animation
  const delay = () =>
    new Promise((resolve) =>
      setTimeout(resolve, 600 - speed * 50)
    );

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(currentCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      alert("Copy failed");
    }
  };

  /* ================= BUBBLE SORT ================= */
  const bubbleSort = async () => {
    setIsSorting(true);
    setCurrentCode(bubbleCode);
    const arr = [...array];
    const n = arr.length;
    setSorted([]);

    for (let i = 0; i < n; i++) {
      setActiveLine(1);
      for (let j = 0; j < n - i - 1; j++) {
        setActiveLine(2);
        setActive([j, j + 1]);

        if (arr[j] > arr[j + 1]) {
          setActiveLine(3);
          [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
          setArray([...arr]);
        }
        await delay();
      }
      setSorted((prev) => [...prev, n - i - 1]);
    }

    setActive([]);
    setActiveLine(null);
    setIsSorting(false);
  };

  /* ================= SELECTION SORT ================= */
  const selectionSort = async () => {
    setIsSorting(true);
    setCurrentCode(selectionCode);
    const arr = [...array];
    const n = arr.length;
    setSorted([]);

    for (let i = 0; i < n; i++) {
      setActiveLine(1);
      let minIndex = i;

      for (let j = i + 1; j < n; j++) {
        setActiveLine(2);
        setActive([minIndex, j]);
        await delay();

        if (arr[j] < arr[minIndex]) {
          setActiveLine(3);
          minIndex = j;
        }
      }

      if (minIndex !== i) {
        setActiveLine(4);
        [arr[i], arr[minIndex]] = [arr[minIndex], arr[i]];
        setArray([...arr]);
      }

      setSorted((prev) => [...prev, i]);
    }

    setActive([]);
    setActiveLine(null);
    setIsSorting(false);
  };

  /* ================= MERGE SORT ================= */
  const mergeSort = async () => {
    setIsSorting(true);
    setCurrentCode(mergeCode);
    setSorted([]);
    const arr = [...array];
    await mergeSortHelper(arr, 0, arr.length - 1);
    setSorted([...Array(arr.length).keys()]);
    setActive([]);
    setActiveLine(null);
    setIsSorting(false);
  };

  const mergeSortHelper = async (arr, left, right) => {
    if (left >= right) return;
    setActiveLine(1);
    const mid = Math.floor((left + right) / 2);
    await mergeSortHelper(arr, left, mid);
    await mergeSortHelper(arr, mid + 1, right);
    await merge(arr, left, mid, right);
  };

  const merge = async (arr, left, mid, right) => {
    setActiveLine(2);
    const temp = [];
    let i = left,
      j = mid + 1;

    while (i <= mid && j <= right) {
      setActive([i, j]);
      setActiveLine(3);
      await delay();
      if (arr[i] <= arr[j]) temp.push(arr[i++]);
      else temp.push(arr[j++]);
    }

    while (i <= mid) temp.push(arr[i++]);
    while (j <= right) temp.push(arr[j++]);

    for (let k = 0; k < temp.length; k++) {
      arr[left + k] = temp[k];
      setArray([...arr]);
      setActiveLine(4);
      await delay();
    }
  };

  return (
    <div className="app">
      <h1>Sorting Visualizer</h1>

      <div className="main">
        {/* VISUALIZATION */}
        <div className="visualizer">
          <h3>Visualization</h3>
          <div className="bars">
            {array.map((value, index) => {
              let className = "bar";
              if (active.includes(index)) className += " active";
              if (sorted.includes(index)) className += " sorted";

              return (
                <div
                  key={index}
                  className={className}
                  style={{ height: `${value * 3}px` }}
                />
              );
            })}
          </div>
        </div>

        {/* CODE VIEWER */}
        <div className="code-viewer">
          <div className="code-header">
            <h3>Algorithm Code</h3>
            <button className="copy-btn" onClick={copyCode}>
              {copied ? "Copied!" : "Copy"}
            </button>
          </div>
          <CodeViewer code={currentCode} activeLine={activeLine} />
        </div>
      </div>

      {/* CONTROLS */}
      <div className="controls">
        <button onClick={generateArray} disabled={isSorting}>
          New Array
        </button>
        <button onClick={bubbleSort} disabled={isSorting}>
          Bubble Sort
        </button>
        <button onClick={selectionSort} disabled={isSorting}>
          Selection Sort
        </button>
        <button onClick={mergeSort} disabled={isSorting}>
          Merge Sort
        </button>
      </div>

      {/* SPEED SLIDER */}
      <div className="slider">
        <label>
          Speed: {speed <= 3 ? "Slow" : speed <= 7 ? "Medium" : "Fast"}
          <input
            type="range"
            min="1"
            max="10"
            value={speed}
            onChange={(e) => setSpeed(Number(e.target.value))}
            disabled={isSorting}
          />
        </label>
      </div>

    </div>
  );
}
