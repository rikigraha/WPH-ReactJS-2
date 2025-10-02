import { useState } from 'react';

const HookRules = () => {
  const [count, setCount] = useState(0);
  const [message, setMessage] = useState(""); // ✅ Dipindah ke atas

  if (count > 5) {
    setMessage("hello"); // ✅ Boleh — karena setMessage sudah ada
  }

  return (
    <div>
      <h1>Rules</h1>
      <ul>
        <li>gunakan hooks di top level</li>
        <li>gunakan hooks hanya dalam komponen react/custom hooks</li>
      </ul>
      <p>Count: {count}</p>
      <p>Message: {message}</p> {/* ✅ Ditampilkan agar tidak unused */}
      <button onClick={() => setCount(count + 1)}>Increment Count</button>
    </div>
  );
};

export default HookRules;