import { render, screen } from '@testing-library/react'
import { INSTALL_COMMAND, INSTALL_SCRIPT_URL, installRedirect } from '../src/lib/install'
import { InstallLine } from '../src/components/InstallLine'

test('the one-liner fetches the install script from the site', () => {
  expect(INSTALL_COMMAND).toBe('curl -fsSL https://fuxx.fitzfitz.site/install | sh')
})

test('/install redirects to the script on fuxx-cli master', () => {
  const r = installRedirect()
  expect(r.status).toBe(302)
  expect(r.headers.get('location')).toBe(INSTALL_SCRIPT_URL)
  expect(INSTALL_SCRIPT_URL).toBe('https://raw.githubusercontent.com/fitzfitz/fuxx-cli/master/scripts/install.sh')
})

test('the install line shows the command with a copy button', () => {
  render(<InstallLine />)
  expect(screen.getByText(INSTALL_COMMAND)).toBeTruthy()
  expect(screen.getByRole('button', { name: /copy/i })).toBeTruthy()
})
