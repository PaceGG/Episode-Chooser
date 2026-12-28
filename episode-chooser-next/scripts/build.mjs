import { execFileSync } from 'node:child_process'
import { cpSync, existsSync, writeFileSync, rmSync } from 'node:fs'
const desktop = process.argv[2] === 'desktop'
const run = (workspace, task) =>
  execFileSync(process.execPath, [process.env.npm_execpath, 'run', task, '-w', workspace], {
    stdio: 'inherit',
  })
if (desktop) process.env.NEXT_PUBLIC_BASE_PATH = ''
process.env.NEXT_TELEMETRY_DISABLED = '1'
run('frontend', 'build')
const destination = desktop ? 'desktop/web' : 'build/web'
rmSync(destination, { recursive: true, force: true })
cpSync('frontend/out', destination, { recursive: true })
writeFileSync(destination + '/.nojekyll', '')
if (desktop) {
  rmSync('desktop/dist',{recursive:true,force:true})
  run('desktop', 'build')
  if (existsSync('desktop/.env')) process.loadEnvFile('desktop/.env')
  writeFileSync(
    'desktop/dist/desktop/src/oauth.json',
    JSON.stringify({
      clientId: process.env.GOOGLE_DESKTOP_CLIENT_ID,
      clientSecret: process.env.GOOGLE_DESKTOP_CLIENT_SECRET,
    }),
  )
  if (!process.argv.includes('--unpacked-ui')) run('desktop', 'pack')
}
