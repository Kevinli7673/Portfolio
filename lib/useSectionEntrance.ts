import { useLayoutEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

export function useSectionEntrance(selector: string, stagger = 0.3) {
    const sectionRef = useRef<HTMLDivElement>(null);

    useLayoutEffect(() => {
        const motion = gsap.matchMedia();
        motion.add("(prefers-reduced-motion: no-preference)", context => {
            const items = gsap.utils.toArray<HTMLElement>(selector, sectionRef.current)
                .filter(item => item.getClientRects().length > 0);

            gsap.set(items, { opacity: 0, y: 30 });
            ScrollTrigger.batch(items, {
                start: "top 95%",
                once: true,
                onEnter: batch => context.add(() => {
                    gsap.to(batch, {
                        opacity: 1,
                        y: 0,
                        duration: 0.8,
                        ease: "power3.out",
                        stagger,
                        clearProps: "opacity,transform",
                    });
                }),
            });
        });
        return () => motion.revert();
    }, [selector, stagger]);

    return sectionRef;
}
