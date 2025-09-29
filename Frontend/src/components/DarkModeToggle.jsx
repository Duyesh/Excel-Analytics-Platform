import React, {useEffect, useState} from "react";
import "./DarkModeToggle.css";

function DarkModeToggle() {
    const [isDark, setISDark ] = useState(false);

    useEffect(() =>{
        document.body.classList.toggle("dark-mode", isDark);
    }, [isDark]);

    return (
        <button onClick={() => setISDark(!isDark)} title="Toggle Dark Mode" className="dark-toggle">
            <i className={`bx ${isDark ? "bx-sun" : "bx-moon"}`}></i>
        </button>
    );
}

export default DarkModeToggle;