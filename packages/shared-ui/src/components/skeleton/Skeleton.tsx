import "./Skeleton.css"

/** A loading placeholder. It does not invent the missing content and it is not success. */
export function Skeleton() {
  return <div className="jw-skeleton" aria-hidden="true" aria-busy="true" />
}
