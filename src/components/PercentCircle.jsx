import React, { useEffect, useState } from "react";

const PercentCircle = ({ percentage }) => {
    const radius = 50;
    const strokeWidth = 10;
    const normalizedRadius = radius - strokeWidth / 2;

    const circumference = 2 * Math.PI * normalizedRadius;

    // circle animation
    const [progress, setProgress] = useState(circumference);

    // number animation
    const [count, setCount] = useState(0);

    useEffect(() => {
        // Animate circle
        const offset =
            circumference - (percentage / 100) * circumference;

        setTimeout(() => {
            setProgress(offset);
        }, 100);

        // Animate number
        let start = 0;
        const duration = 1000; // total animation time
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

        return () => clearInterval(counter);
    }, [percentage, circumference]);

    return (
        <div className="flex items-center justify-center bg-transparent">
            <div className="relative">
                <svg
                    height={radius * 2}
                    width={radius * 2}
                    className="-rotate-90"
                >
                    {/* Background Circle */}
                    <circle
                        stroke="transparent"
                        fill="transparent"
                        strokeWidth={strokeWidth}
                        r={normalizedRadius}
                        cx={radius}
                        cy={radius}
                    />

                    {/* Progress Circle */}
                    <circle
                        stroke="#67E8F9"
                        fill="transparent"
                        strokeWidth={strokeWidth}
                        strokeLinecap="round"
                        strokeDasharray={circumference}
                        strokeDashoffset={progress}
                        r={normalizedRadius}
                        cx={radius}
                        cy={radius}
                        className="transition-all duration-1000 ease-in-out"
                    />
                </svg>

                {/* Animated Percentage Text */}
                <div className="absolute inset-0 flex items-center justify-center text-xl font-bold">
                    {count}%
                </div>
            </div>
        </div>
    );
};

export default PercentCircle;