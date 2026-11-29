import { INSTALL_COMMAND } from '../lib/install'
import { CopyButton } from './CopyButton'
import './install-line.css'

/** The one-line install, as you'd type it, with Copy. */
export function InstallLine({ className = '' }: { className?: string }) {
  return (
    <div className={`install-line ${className}`}>
      <span className="install-line__prompt" aria-hidden="true">$</span>
      <code className="install-line__cmd">{INSTALL_COMMAND}</code>
      <CopyButton text={INSTALL_COMMAND} />
    </div>
  )
}
