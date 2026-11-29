// The one-line install (fuxx-cli chore 39): `curl … /install | sh` fetches fuxx-cli's install script.
// /install redirects to the script on fuxx-cli's master, so the site never holds a stale copy.

export const INSTALL_SCRIPT_URL = 'https://raw.githubusercontent.com/fitzfitz/fuxx-cli/master/scripts/install.sh'
export const INSTALL_COMMAND = 'curl -fsSL https://fuxx.fitzfitz.site/install | sh'

/** What /install answers: a redirect to the script (curl's -L follows it). */
export function installRedirect(): Response {
  return new Response(null, { status: 302, headers: { location: INSTALL_SCRIPT_URL, 'cache-control': 'public, max-age=300' } })
}
