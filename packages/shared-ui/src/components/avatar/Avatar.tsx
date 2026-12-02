import { cx } from "../class-names.ts"

export type AvatarClassNames = {
  image?: string
  name?: string
}

export interface AvatarProps {
  name: string
  imageSrc?: string
  /** Attaches page CSS. It does not change behavior. */
  className?: string
  /** Attaches page CSS to the image and the name. It does not change behavior. */
  classNames?: AvatarClassNames
}

/** Shows an identity the caller already confirmed. The name stays visible with any image. */
export function Avatar({ name, imageSrc, className, classNames }: AvatarProps) {
  const hasImage = imageSrc !== undefined && imageSrc.length > 0
  return (
    <span className={cx("jw-avatar", className)} data-has-image={hasImage ? "true" : undefined}>
      {hasImage ? <img className={classNames?.image} src={imageSrc} alt="" /> : null}
      <span className={classNames?.name}>{name}</span>
    </span>
  )
}
