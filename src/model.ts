/**
 * This file contains the typescript interfaces for the plugin events.
 */

export interface ThemePluginEvent {
  type: 'theme'
  content: string
}

export interface SvgPluginEvent {
  type: 'svg'
  content: string
  name: string
}

export interface GifPluginEvent {
  type: 'gif'
  content: string
  name: string
}

export type ThemeMessage = ThemePluginEvent
export type SvgMessage = SvgPluginEvent
export type GifMessage = GifPluginEvent

// A discriminated union lets `switch (message.type)` narrow each case without casts.
export type RawMessage = ThemeMessage | SvgMessage | GifMessage
