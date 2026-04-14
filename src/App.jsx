import { useState } from "react";

const operators = ["+", "-", "×", "÷"];
const operatorMap = { "×": "*", "÷": "/" };

export default function Calculator() {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [operator, setOperator] = useState(null);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [history, setHistory] = useState([]);

  const calculate = () => {
    setError(null);
    setResult(null);
    const a = parseFloat(num1);
    const b = parseFloat(num2);
    if (isNaN(a) || isNaN(b)) { setError("Ingresa numeros validos."); return; }
    if (!operator) { setError("Elegi un operador."); return; }
    const op = operatorMap[operator] || operator;
    let res;
    if (op === "+") res = a + b;
    else if (op === "-") res = a - b;
    else if (op === "*") res = a * b;
    else if (op === "/") {
      if (b === 0) { setError("Error: division por cero."); return; }
      res = a / b;
    }
    const rounded = Math.round(res * 1000000) / 1000000;
    setResult(rounded);
    setHistory((prev) => [{ expr: `${a} ${operator} ${b}`, res: rounded }, ...prev.slice(0, 9)]);
  };

  const reset = () => { setNum1(""); setNum2(""); setOperator(null); setResult(null); setError(null); };

  const inputStyle = {
    flex: 1, background: "#111", border: "1px solid #222", borderRadius: 2,
    color: "#e0e0e0", padding: "14px 16px", fontSize: 16, fontFamily: "inherit", outline: "none"
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center",
      fontFamily: "'JetBrains Mono', 'Fira Code', monospace", background: "#0a0a0a", color: "#e0e0e0", padding: 20 }}>
      <div style={{ width: "100%", maxWidth: 420 }}>
        <h1 style={{ fontSize: 14, fontWeight: 400, letterSpacing: 6, textTransform: "uppercase",
          color: "#555", margin: 0, textAlign: "center", marginBottom: 32 }}>calculadora</h1>
        <div style={{ background: "#111", border: "1px solid #222", borderRadius: 2,
          padding: "24px 20px", marginBottom: 24, minHeight: 80, display: "flex",
          flexDirection: "column", justifyContent: "center", alignItems: "flex-end" }}>
          {error ? <span style={{ color: "#e85d4a", fontSize: 14 }}>{error}</span>
           : result !== null ? <>
              <span style={{ color: "#666", fontSize: 13, marginBottom: 6 }}>{num1} {operator} {num2}</span>
              <span style={{ color: "#4ae88a", fontSize: 32, fontWeight: 700 }}>{result}</span>
            </> : <span style={{ color: "#333", fontSize: 18 }}>{num1 || "0"} {operator || ""} {num2 || ""}</span>}
        </div>
        <div style={{ display: "flex", gap: 12, marginBottom: 16 }}>
          <input type="number" placeholder="Primer numero" value={num1}
            onChange={(e) => { setNum1(e.target.value); setResult(null); setError(null); }} style={inputStyle} />
          <input type="number" placeholder="Segundo numero" value={num2}
            onChange={(e) => { setNum2(e.target.value); setResult(null); setError(null); }} style={inputStyle} />
        </div>
        <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
          {operators.map((op) => (
            <button key={op} onClick={() => { setOperator(op); setResult(null); setError(null); }}
              style={{ flex: 1, padding: "14px 0", fontSize: 20, fontFamily: "inherit",
                background: operator === op ? "#e0e0e0" : "#161616",
                color: operator === op ? "#0a0a0a" : "#888",
                border: `1px solid ${operator === op ? "#e0e0e0" : "#222"}`,
                borderRadius: 2, cursor: "pointer", fontWeight: operator === op ? 700 : 400 }}>{op}</button>
          ))}
        </div>
        <div style={{ display: "flex", gap: 8, marginBottom: 32 }}>
          <button onClick={calculate} style={{ flex: 2, padding: "14px 0", fontSize: 14, fontFamily: "inherit",
            letterSpacing: 3, textTransform: "uppercase", background: "#e0e0e0", color: "#0a0a0a",
            border: "none", borderRadius: 2, cursor: "pointer", fontWeight: 700 }}>Calcular</button>
          <button onClick={reset} style={{ flex: 1, padding: "14px 0", fontSize: 14, fontFamily: "inherit",
            letterSpacing: 2, textTransform: "uppercase", background: "transparent", color: "#555",
            border: "1px solid #222", borderRadius: 2, cursor: "pointer" }}>Reset</button>
        </div>
        {history.length > 0 && <div>
          <div style={{ fontSize: 11, letterSpacing: 4, textTransform: "uppercase", color: "#333", marginBottom: 12 }}>historial</div>
          {history.map((item, i) => (
            <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0",
              borderBottom: "1px solid #151515", fontSize: 13, color: "#444" }}>
              <span>{item.expr}</span><span style={{ color: "#4ae88a" }}>= {item.res}</span>
            </div>
          ))}
        </div>}
      </div>
    </div>
  );
}
