import { useEffect, useState } from "react";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";

const StarBackground = () => {
    const [init, setInit] = useState(false);

    useEffect(() => {
        initParticlesEngine(async (engine: any) => {
            await loadSlim(engine);
        }).then(() => {
            setInit(true);
        });
    }, []);

    if (!init) return null;

    return (
        <Particles
            id="tsparticles"
            options={{
                background: { color: { value: "transparent" } },
                fpsLimit: 60,
                interactivity: {
                    events: { onHover: { enable: true, mode: "grab" } },
                    modes: { grab: { distance: 160, links: { opacity: 0.2 } } }
                },
                particles: {
                    color: { value: "#f1c40f" },
                    links: { color: "#ffffff", distance: 150, enable: true, opacity: 0.05 },
                    move: { enable: true, speed: 0.4 },
                    number: { value: 90 },
                    size: { value: { min: 1, max: 2 } },
                    opacity: { value: 0.5 }
                }
            }}
        />
    );
};

export default StarBackground;