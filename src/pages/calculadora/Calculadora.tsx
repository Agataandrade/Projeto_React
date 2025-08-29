import { useState } from "react";

function Calculadora() {
  const [num1, setNum1] = useState<number>(0);
  const [num2, setNum2] = useState<number>(0);
  const [resultado, setResultado] = useState<number | string>("");

  function somar() {
    setResultado(num1 + num2);
  }

  function subtrair() {
    setResultado(num1 - num2);
  }

  function multiplicar() {
    setResultado(num1 * num2);
  }

  function dividir() {
    if (num2 === 0) {
      setResultado("Erro: divisão por zero");
    } else {
      setResultado(num1 / num2);
    }
  }

  return (
    <div>
      <h2>Calculadora</h2>
      <input
        type="number"
        value={num1}
        onChange={(e) => setNum1(Number(e.target.value))}
        placeholder="Número 1"
      />
      <input
        type="number"
        value={num2}
        onChange={(e) => setNum2(Number(e.target.value))}
        placeholder="Número 2"
      />
      <div>
        <button onClick={somar}>+</button>
        <button onClick={subtrair}>-</button>
        <button onClick={multiplicar}>×</button>
        <button onClick={dividir}>÷</button>
      </div>
      <h3>Resultado: {resultado}</h3>
    </div>
  );
}

export default Calculadora;
