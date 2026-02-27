import { useState, useEffect, useRef } from "react";
import cls from "./clock.module.css";

export const Clock = () => {
  const [time, setTime] = useState(new Date());
  const [is24Hour, setIs24Hour] = useState(true); // true = 24-часовой формат, false = 12-часовой
  const intervalRef = useRef<number>(0);

  useEffect(() => {
    intervalRef.current = window.setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  const formatTime = (date: Date): string => {
    let hours = date.getHours();
    const minutes = date.getMinutes().toString().padStart(2, "0");
    const seconds = date.getSeconds().toString().padStart(2, "0");
    let period = "";

    if (!is24Hour) {
      period = hours >= 12 ? " PM" : " AM";
      hours = hours % 12 || 12; // 0 -> 12
    }

    const hoursStr = hours.toString().padStart(2, "0");
    return `${hoursStr}:${minutes}:${seconds}${period}`;
  };

  const toggleFormat = () => {
    setIs24Hour((prev) => !prev);
  };

  return (
    <div className={cls.clock}>
      <div>{formatTime(time)}</div>
      <button onClick={toggleFormat}>
        Переключить на {is24Hour ? "12-часовой" : "24-часовой"} формат
      </button>
    </div>
  );
};
