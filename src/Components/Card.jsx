import { useEffect, useState } from "react";

export default function Card(){
    const [telemetry, setTelemetry] = useState({
        altitude: 120,
        speed: 14.2,
        battery: 87,
        status: "active"
    });

    useEffect(() => {
        const interval = setInterval(() =>{
            const alt = Math.floor(Math.random() * (201-50)) + 50;
            const spd = Math.floor(Math.random() * 301) / 10;
            const bty = Math.floor(Math.random() * 101);
            const sts = ["active", "standby", "warning"][Math.floor(Math.random() * 3)];
            setTelemetry(prev => ({...prev, altitude: alt, speed: spd, battery: bty, status: sts}));
        }, 1000);

        return() => clearInterval(interval);
    }, []);

    const statusColours = {
        standby: "text-cyan-300/80",
        active: "text-green-400",
        warning: "text-red-400 drop-shadow-[0_0_10px_rgba(255,50,50,0.8)]"
    };

    return(
        <>
            <div className = "min-w-40 min-h-40 md:w-50 md:h-50 lg:w-65 lg:h-65 border border-cyan-400 bg-white/15 backdrop-blur-lg rounded-xl font-mono text-gray-300 shadow-[0_0_10px_rgba(0,245,255,0.3)]">
                <h1 className = "p-1.5 md:p-1.5 lg:p-3 text-center font-bold md:text-lg lg:text-2xl">Telemetry Card</h1>
                <h2 className = "p-1 md:p-1 lg:p-2 pt-3 font-semibold md:text-base lg:text-xl">Altitude: <span className="text-cyan-300/80">{telemetry.altitude}m</span></h2>
                <h2 className = "p-1 md:p-1 lg:p-2 font-semibold md:text-base lg:text-xl">Speed: <span className="text-cyan-300/80">{telemetry.speed}m/s</span> </h2>
                <h2 className = "p-1 md:p-1 lg:p-2 font-semibold md:text-base lg:text-xl">Battery: <span className="text-cyan-300/80">{telemetry.battery}%</span> </h2>
                <h2 className = "p-1 md:p-1 lg:p-2 font-semibold md:text-base lg:text-xl">Status: <span className={statusColours[telemetry.status]}>{telemetry.status}</span> </h2>
            </div>
        </>
    )
}