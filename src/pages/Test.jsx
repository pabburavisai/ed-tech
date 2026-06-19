// UnifiedTimer.js
import React, { useState, useEffect } from "react";

// Loader component
function Loader({ show, size }) {
  return show ? (
    <span className={`loaderStyle${size || "Medium"}`} />
  ) : (
    <span />
  );
}

// Countdown Timer component
function Countdown({ initialMinutes, initialSeconds, callbackAction }) {
  const [minutes, setMinutes] = useState(initialMinutes || 0);
  const [seconds, setSeconds] = useState(initialSeconds || 0);

  useEffect(() => {
    const timer = setInterval(() => {
      if (seconds > 0) {
        setSeconds(seconds - 1);
      } else if (minutes > 0) {
        setMinutes(minutes - 1);
        setSeconds(59);
      } else {
        clearInterval(timer);
        if (callbackAction) callbackAction();
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [minutes, seconds, callbackAction]);

  return (
    <span>
      {minutes}:{seconds < 10 ? `0${seconds}` : seconds} mins
    </span>
  );
}

// Unified Timer with visibility + loader
export default function UnifiedTimer({
  showTimer = true,
  showLoader = false,
  loaderSize = "Medium",
  initialMinutes = 0,
  initialSeconds = 30,
  callbackAction,
}) {
  if (!showTimer) return null;

  return (
    <div style={{ display: "flex", alignItems: "center", gap: "10px", margin: "90px" }}>
      <Countdown
        initialMinutes={initialMinutes}
        initialSeconds={initialSeconds}
        callbackAction={callbackAction}
      />
      <Loader show={showLoader} size={loaderSize} />
    </div>
  );
}
