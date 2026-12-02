import type { JSX, ReactNode } from 'react'
import type { TimerStatus } from '../timer/engine'

export interface ControlsProps {
  status: TimerStatus
  canStart: boolean
  onStart: () => void
  onPause: () => void
  onResume: () => void
  onReset: () => void
  onRestart: () => void
  className?: string
  children?: ReactNode
}

export function Controls({
  status,
  canStart,
  onStart,
  onPause,
  onResume,
  onReset,
  onRestart,
  className = '',
  children
}: ControlsProps): JSX.Element {
  const isInline = children !== undefined

  const renderPrimaryButton = (): JSX.Element => {
    switch (status) {
      case 'idle':
        return (
          <button
            type="button"
            className="control-button primary-button no-drag"
            onClick={onStart}
            disabled={!canStart}
            aria-label="Go timer"
          >
            Go
          </button>
        )
      case 'running':
        return (
          <button
            type="button"
            className={`control-button${isInline ? ' icon-button' : ' primary-button'} no-drag`}
            onClick={onPause}
            aria-label="Pause timer"
          >
            {isInline ? (
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M8 5v14M16 5v14" />
              </svg>
            ) : (
              'Pause'
            )}
          </button>
        )
      case 'paused':
        return (
          <button
            type="button"
            className={`control-button${isInline ? ' icon-button' : ' primary-button'} no-drag`}
            onClick={onResume}
            aria-label="Resume timer"
          >
            {isInline ? (
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="m8 5 11 7-11 7Z" />
              </svg>
            ) : (
              'Resume'
            )}
          </button>
        )
      case 'finished':
        return (
          <button
            type="button"
            className="control-button primary-button no-drag"
            onClick={onRestart}
            aria-label="Restart timer"
          >
            Restart
          </button>
        )
    }
  }

  return (
    <div className={`controls-row ${className}`.trim()} role="group" aria-label="Timer controls">
      <button
        type="button"
        className={`control-button${isInline ? ' icon-button' : ' secondary-button'} no-drag`}
        onClick={onReset}
        aria-label="Reset timer"
      >
        {isInline ? (
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 8V4m0 4h4M5.5 7.5A8 8 0 1 1 4 14" />
          </svg>
        ) : (
          'Reset'
        )}
      </button>
      {children}
      {renderPrimaryButton()}
    </div>
  )
}
