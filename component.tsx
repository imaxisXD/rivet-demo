"use client";
import { useState } from "react";
import { useActor } from "@/lib/rivet-client";

export function Counter() {
  const [count, setCount] = useState(0);
  const [counterName, setCounterName] = useState("test-counter");

  const counter = useActor({
    name: "counter",
    key: [counterName],
  });

  counter.useEvent("newCount", (x: number) => setCount(x));

  const increment = async () => {
    console.log("increment");
    try {
      await counter.connection?.increment(1);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div>
      <div>
        <label htmlFor="counterName">Counter Name:</label>
        <input
          id="counterName"
          name="counterName"
          type="text"
          value={counterName}
          onChange={(e) => setCounterName(e.target.value)}
          placeholder="Counter name"
        />
      </div>

      <div>
        <p>
          Counter: <span>{count}</span>
        </p>
      </div>
      <button
        type="button"
        onClick={increment}
        className="border-2 border-black rounded-md p-2"
      >
        Increment
      </button>
    </div>
  );
}
