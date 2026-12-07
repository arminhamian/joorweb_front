import { createContext, createElement, useContext, type ReactNode } from 'react'
import type { LoginUser } from '../api/authLogin.ts'

/** Parsed login user plus the username typed on the form. Memory only. */
export type PanelViewer = {
  username: string
  user: LoginUser | null
}

const PanelViewerContext = createContext<PanelViewer | null>(null)

function compact(value: string | null | undefined): string {
  return (value ?? '').trim().replace(/\s+/g, ' ')
}

/**
 * display_name when it has text; otherwise first and last name with one space;
 * otherwise the login username. Null, empty, and extra spaces are skipped.
 */
export function panelViewerName(viewer: PanelViewer | null | undefined): string {
  const display = compact(viewer?.user?.display_name)
  if (display !== '') return display
  const given = [compact(viewer?.user?.first_name), compact(viewer?.user?.last_name)].filter((part) => part !== '')
  if (given.length > 0) return given.join(' ')
  return compact(viewer?.username)
}

export function PanelViewerProvider({ viewer, children }: { viewer: PanelViewer | null; children: ReactNode }) {
  return createElement(PanelViewerContext.Provider, { value: viewer }, children)
}

export function usePanelViewerName(): string {
  return panelViewerName(useContext(PanelViewerContext))
}
