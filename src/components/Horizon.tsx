"use client";
import { useState, useEffect } from "react";
import { Pause, Play, MapPin } from "lucide-react";
import Soundtrack from "./Soundtrack";
export function Atmosphere() {
  const [paused, setPaused] = useState(false);
  const [time, setTime] = useState("");
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
    });
    function update() {
      setTime(fmt.format(new Date()));
    }
    update();
    const id = setInterval(update, 10000);
    return () => clearInterval(id);
  }, []);
  return (
    <>
      <div
        aria-hidden="true"
        className={"twilight" + (paused ? " frozen" : "")}
      >
        {Array.from({ length: 40 }, (_, i) => (
          <i
            key={i}
            style={{
              left: ((i * 43) % 100) + "%",
              top:
                (i < 18 ? (i * i * 7 + 3 * i) % 31 : 80 + ((i * 7) % 20)) + "%",
              animationDelay: -i * 0.94 + "s",
              animationDuration: 4 + (i % 5) + "s",
            }}
          />
        ))}
        <b />
      </div>
      <div className="ambience">
        <span>
          <MapPin size={15} />
          Chandigarh, IN <time>{time}</time>
        </span>
        <button
          className="pause-sky"
          aria-label={paused ? "Animate sky" : "Pause sky"}
          title={paused ? "Animate sky" : "Pause sky"}
          onClick={() => setPaused(!paused)}
        >
          {paused ? <Play /> : <Pause />}
        </button>
        <Soundtrack />
      </div>
    </>
  );
}
