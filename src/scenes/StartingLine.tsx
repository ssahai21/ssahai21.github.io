import { SceneIntro } from '../components/SceneIntro'
import './StartingLine.css'

export function StartingLine() {
    return (
        <main className="starting-line">
            <div className="environment" aria-hidden="true">
                <div className="landscape" />
                <div className="road" />
            </div>

            <div className="cockpit" aria-hidden="true">
                <div className="interior" />
                <div className="steering-wheel" />
            </div>

            <div className="interface">
                <SceneIntro title="Shreya Sahai" tagline="Driven by curiosity" />
            </div>
        </main>
    )
}