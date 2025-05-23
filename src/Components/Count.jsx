import React, { useEffect, useState, useRef } from "react";

const Count = () => {
    const [count1, setCount1] = useState(0);
    const [count2, setCount2] = useState(0);
    const [count3, setCount3] = useState(0);
    const [hasAnimated, setHasAnimated] = useState(false); // Animate once
    const sectionRef = useRef(null);

    // Load saved values from localStorage
    useEffect(() => {
        const saved1 = parseInt(localStorage.getItem("count1")) || 0;
        const saved2 = parseInt(localStorage.getItem("count2")) || 0;
        const saved3 = parseInt(localStorage.getItem("count3")) || 0;

        if (saved1 && saved2 && saved3) {
            setCount1(saved1);
            setCount2(saved2);
            setCount3(saved3);
            setHasAnimated(true); // So that animation doesn't run again
        }
    }, []);

    // Run animation only when visible and not already animated
    useEffect(() => {
        if (!sectionRef.current || hasAnimated) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting && !hasAnimated) {
                    setHasAnimated(true); // Prevent rerun
                    animateCount();
                }
            },
            { threshold: 0.5 }
        );

        observer.observe(sectionRef.current);

        return () => {
            if (sectionRef.current) observer.unobserve(sectionRef.current);
        };
    }, [hasAnimated]);

    const animateCount = () => {
        const speed = 500;

        let current1 = 0, current2 = 0, current3 = 0;

        const interval = setInterval(() => {
            let updated = false;

            if (current1 < 700) {
                current1++;
                setCount1(current1);
                localStorage.setItem("count1", current1);
                updated = true;
            }

            if (current2 < 350) {
                current2++;
                setCount2(current2);
                localStorage.setItem("count2", current2);
                updated = true;
            }

            if (current3 < 99) {
                current3++;
                setCount3(current3);
                localStorage.setItem("count3", current3);
                updated = true;
            }

            if (!updated) {
                clearInterval(interval);
            }
        }, speed);
    };

    return (
        <div>
            <h1 className="text-2xl md:text-4xl font-bold text-center mb-3">Our Info</h1>
            <div
                ref={sectionRef}
                className=" md:max-w-10/12 mx-auto rounded-2xl grid grid-cols-1 md:grid-cols-3 gap-6 p-2 bg-gray-100 text-center"
            >
                <div className="bg-white p-6 rounded-lg shadow">
                    <h2 className="text-4xl font-bold text-green-600">{count1}+</h2>
                    <p className="mt-2 text-lg">Total Plants</p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow">
                    <h2 className="text-4xl font-bold text-green-600">{count2}+</h2>
                    <p className="mt-2 text-lg">Total Users</p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow">
                    <h2 className="text-4xl font-bold text-green-600">{count3}+</h2>
                    <p className="mt-2 text-lg">Rare Mango Types</p>
                </div>
            </div>
        </div>
    );
};

export default Count;
