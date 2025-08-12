import { useEffect, useRef, useState } from 'react';

export const usePerformanceMonitor = () => {
    const [metrics, setMetrics] = useState({
        loadTime: 0,
        renderTime: 0,
        memoryUsage: 0,
        fps: 0
    });

    const frameCount = useRef(0);
    const lastTime = useRef(performance.now());
    const renderStart = useRef(performance.now());

    useEffect(() => {
        // Monitor page load time using modern Performance API
        const getLoadTime = () => {
            if ('performance' in window && 'getEntriesByType' in performance) {
                const navigationEntries = performance.getEntriesByType('navigation');
                if (navigationEntries.length > 0) {
                    const navEntry = navigationEntries[0];
                    return navEntry.loadEventEnd - navEntry.fetchStart;
                }
            }
            // Fallback to performance.now() for initial load
            return performance.now();
        };

        // Monitor memory usage (if available)
        const getMemoryUsage = () => {
            if ('memory' in performance) {
                return Math.round(performance.memory.usedJSHeapSize / 1048576);
            }
            return 0;
        };

        // Monitor FPS
        const measureFPS = () => {
            frameCount.current++;
            const currentTime = performance.now();

            if (currentTime >= lastTime.current + 1000) {
                const fps = Math.round((frameCount.current * 1000) / (currentTime - lastTime.current));
                setMetrics(prev => ({ ...prev, fps }));
                frameCount.current = 0;
                lastTime.current = currentTime;
            }

            requestAnimationFrame(measureFPS);
        };

        // Start FPS monitoring
        const fpsId = requestAnimationFrame(measureFPS);

        // Set initial metrics
        setMetrics(prev => ({
            ...prev,
            loadTime: getLoadTime() / 1000,
            memoryUsage: getMemoryUsage()
        }));

        // Cleanup function
        return () => {
            if (fpsId) {
                cancelAnimationFrame(fpsId);
            }
        };
    }, []);

    const startRenderMeasure = () => {
        renderStart.current = performance.now();
    };

    const endRenderMeasure = () => {
        const renderTime = performance.now() - renderStart.current;
        setMetrics(prev => ({ ...prev, renderTime: Math.round(renderTime) }));
    };

    return { metrics, startRenderMeasure, endRenderMeasure };
};