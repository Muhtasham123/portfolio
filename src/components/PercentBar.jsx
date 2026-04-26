import React, { useEffect, useState } from "react";

const PercentBar = ({ percentage }) => {
    const [progress, setProgress] = useState(0);
    const [count, setCount] = useState(0);

    useEffect(() => {
        // animate bar width
        const timeout = setTimeout(() => {
            setProgress(percentage);
        }, 100);

        // animate number count
        let start = 0;
        const duration = 1000;
        const intervalTime = 20;
        const increment = percentage / (duration / intervalTime);

        const counter = setInterval(() => {
            start += increment;

            if (start >= percentage) {
                start = percentage;
                clearInterval(counter);
            }

            setCount(Math.round(start));
        }, intervalTime);

        return () => {
            clearTimeout(timeout);
            clearInterval(counter);
        };
    }, [percentage]);

    return (
        <div className="w-full max-w-md">
            {
            <div className="flex justify-between mb-2 font-semibold text-white">
                <span>Skill Progress</span>
                <span>{count}%</span>
            </div>
            }

            {/* Progress Bar Background */}
            <div className="w-full h-2 bg-gray-500 rounded-full overflow-hidden drop-shadow-[0_0_10px_cyan]">
                {/* Progress Fill */}
                <div
                    className="h-full bg-cyan-300 rounded-full transition-all duration-1000 ease-in-out animate-pulse"
                    style={{ width: `${progress}%` }}
                />
            </div>
        </div>
    );
};

export default PercentBar;