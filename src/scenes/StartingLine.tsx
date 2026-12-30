import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { SceneIntro } from '../components/SceneIntro'
import './StartingLine.css'

export function StartingLine() {
    const [engine, setEngine] = useState<'parked' | 'starting' | 'ready'>('parked')
    const cockpit = useRef<HTMLDivElement>(null)

    useEffect(() => {
        if (engine !== 'starting') return
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            setEngine('ready')
            return
        }

        const animation = gsap.context(() => {
            gsap.timeline({ onComplete: () => setEngine('ready') })
                .to('.interior', { filter: 'brightness(1.45)', duration: 0.35 })
                .to('.steering-wheel', { y: 2, duration: 0.07, repeat: 5, yoyo: true })
                .to('.interior', { filter: 'brightness(1.15)', duration: 0.55 }, '<')
        }, cockpit)
        return () => animation.revert()
    }, [engine])

    return (
        <main className="starting-line" data-engine={engine}>
            <div className="environment" aria-hidden="true">
                <div className="landscape" />
                <div className="road" />
            </div>

            <div ref={cockpit} className="cockpit" aria-hidden="true">
                <div className="interior" />
                <div className="steering-wheel" />
            </div>

            <div className="interface">
                <SceneIntro title="Shreya Sahai" tagline="Driven by curiosity" />
            </div>
            <button
                className="ignition"
                type="button"
                aria-disabled={engine !== 'parked'}
                onClick={() => engine === 'parked' && setEngine('starting')}
            >
                <span aria-hidden="true">{engine === 'ready' ? '✓' : '⏻'}</span>
                <span role="status">
                    {engine === 'parked' ? 'Start engine' : engine === 'starting' ? 'Starting…' : 'Engine ready'}
                </span>
            </button>
        </main>
    )
}
