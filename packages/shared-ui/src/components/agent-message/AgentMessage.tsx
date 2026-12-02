import { cx } from "../class-names.ts"

export interface AgentMessageProps {
  author: string
  text: string
  onVoice?: () => void
  voiceLabel?: string
  className?: string
}

/** Text the platform supplied. Proposed: voice is an optional caller adapter, not a pipeline. */
export function AgentMessage({ author, text, onVoice, voiceLabel = "Play", className }: AgentMessageProps) {
  return (
    <article className={cx("jw-agent-message", className)}>
      <p>{author}</p>
      <p>{text}</p>
      {onVoice ? (
        <button type="button" onClick={onVoice}>
          {voiceLabel}
        </button>
      ) : null}
    </article>
  )
}
