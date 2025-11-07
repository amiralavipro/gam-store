import React, { useEffect, useState } from "react";
import "./CountdownTimer.css";

function CountdownTimer({ targetDate }) {
  const [timeLeft, setTimeLeft] = useState(getTimeRemaining(targetDate));

  function getTimeRemaining(endTime) {
    const total = Date.parse(endTime) - Date.parse(new Date());
    const seconds = Math.floor((total / 1000) % 60);
    const minutes = Math.floor((total / 1000 / 60) % 60);
    const hours = Math.floor((total / (1000 * 60 * 60)) % 24);
    const days = Math.floor(total / (1000 * 60 * 60 * 24));
    return { total, days, hours, minutes, seconds };
  }

  useEffect(() => {
    const timer = setInterval(() => {
      const remaining = getTimeRemaining(targetDate);
      if (remaining.total <= 0) {
        clearInterval(timer);
      } else {
        setTimeLeft(remaining);
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  return (
    <div className="countdown-box">
      <div className="countdown-item">
        <span>{String(timeLeft.days).padStart(2, "0")}</span>
        <small>روز</small>
      </div>
      <div className="countdown-item">
        <span>{String(timeLeft.hours).padStart(2, "0")}</span>
        <small>ساعت</small>
      </div>
      <div className="countdown-item">
        <span>{String(timeLeft.minutes).padStart(2, "0")}</span>
        <small>دقیقه</small>
      </div>
      <div className="countdown-item">
        <span>{String(timeLeft.seconds).padStart(2, "0")}</span>
        <small>ثانیه</small>
      </div>
    </div>
  );
}

export default CountdownTimer