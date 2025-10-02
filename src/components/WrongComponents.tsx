import { useState } from "react";

// ✅ Ubah nama fungsi ke PascalCase — ini adalah komponen React
function WrongComponents() {
  const [count, setCount] = useState(0); // ✅ Sekarang valid!

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  );
}

export default WrongComponents;