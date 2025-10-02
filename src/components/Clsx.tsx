import clsx from "clsx";
import { useState } from "react";

const Clsx = () => {
  const [isActive, setIsActive] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  return (
    <div>
      {/* Tanpa clsx — pakai string template dengan spasi */}
      <button
        className={`${isActive ? "active " : ""}${isLoading ? "loading" : ""}`.trim()}
      >
        Click
      </button>

      {/* Dengan clsx — lebih bersih dan aman */}
      <button
        className={clsx({
          active: isActive,
          loading: isLoading,
        })}
      >
        click with clsx
      </button>
    </div>
  );
};

export default Clsx;