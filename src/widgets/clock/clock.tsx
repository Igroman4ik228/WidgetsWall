import { useState, useEffect, useRef } from "react";
import cls from "./clock.module.css";

export const Clock = () => {
  const [time, setTime] = useState(new Date());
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
    const hours = date.getHours();
    const minutes = date.getMinutes().toString().padStart(2, "0");
    const seconds = date.getSeconds().toString().padStart(2, "0");
    const period = "";

    const hoursStr = hours.toString().padStart(2, "0");
    return `${hoursStr}:${minutes}:${seconds}${period}`;
  };

  return (
    <div className={cls.clock}>
      <p>{formatTime(time)}</p>
    </div>
  );
};
