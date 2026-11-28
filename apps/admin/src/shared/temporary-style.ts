import { tokenLayerOrder } from '@joorweb/design-tokens'
import { semanticTokens } from '@joorweb/shared-ui'

/** Semantic colors are not assigned yet, so the shell keeps its own temporary CSS. */
export const temporaryShellStyle =
  semanticTokens.length === 0 && tokenLayerOrder[0] === 'reference'
