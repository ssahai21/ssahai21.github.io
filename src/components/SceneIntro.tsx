type SceneIntroProps = {
  title: string
  tagline: string
  description?: string
}

export function SceneIntro({ title, tagline, description }: SceneIntroProps) {
  return (
    <header>
      <h1>{title}</h1>
      <p>{tagline}</p>
      {description && <p>{description}</p>}
    </header>
  )
}
