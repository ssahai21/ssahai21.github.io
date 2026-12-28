type SceneIntroProps = {
  title: string
  tagline: string
}

export function SceneIntro({ title, tagline }: SceneIntroProps) {
  return (
    <header>
      <h1>{title}</h1>
      <p>{tagline}</p>
    </header>
  )
}
