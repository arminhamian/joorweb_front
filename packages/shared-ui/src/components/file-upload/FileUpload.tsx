import { cx } from "../class-names.ts"

export interface FileUploadProps {
  label: string
  onFiles: (files: FileList | null) => void
  accept?: string
  multiple?: boolean
  disabled?: boolean
  id?: string
  className?: string
}

/** Proposed owner: Shared UI. A native file control. The page owns the drop surface. */
export function FileUpload({ label, onFiles, accept, multiple = false, disabled = false, id, className }: FileUploadProps) {
  return (
    <input
      className={cx("jw-file-upload", className)}
      id={id}
      type="file"
      accept={accept}
      multiple={multiple}
      disabled={disabled}
      aria-label={label}
      data-multiple={multiple ? "true" : undefined}
      onChange={(event) => onFiles(event.target.files)}
    />
  )
}
