import React from "react";
import Typewriter from "typewriter-effect";

export default function TypewriterApp () {
    return (
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600 inline-block">
            <Typewriter
                options = {{
                    strings: [
                        'Website',
                        'Web App',
                        'Program',
                        'Application'
                    ],
                    autoStart: true,
                    loop: true,
                    deleteSpeed: 50,
                    delay: 80
                }}
            />
        </span>
    )
}