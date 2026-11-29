import "./Avatar.css"

export interface AvatarProps {
  name: string
  imageSrc?: string
}

/** Shows an identity the caller already confirmed. The name stays visible with any image. */
export function Avatar({ name, imageSrc }: AvatarProps) {
  return (
    <span className="jw-avatar">
      {imageSrc ? <img src={imageSrc} alt="" /> : null}
      <span>{name}</span>
    </span>
  )
}
