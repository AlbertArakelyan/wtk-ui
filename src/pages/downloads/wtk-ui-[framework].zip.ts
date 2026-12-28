import type { APIRoute } from 'astro'
import { strToU8, zipSync } from 'fflate'
import { frameworks, getKitFiles, type FrameworkId } from '../../lib/kit'

export const getStaticPaths = () => frameworks.map(({ id }) => ({ params: { framework: id } }))

/** All kit files of a framework, laid out so the zip can be extracted into a project's root. */
export const GET: APIRoute = ({ params }) => {
  const files = getKitFiles(params.framework as FrameworkId)
  const entries = Object.fromEntries(files.map(({ path, code }) => [path, strToU8(code)]))
  // A fixed date keeps the zip identical between builds when no file changed.
  const zip = zipSync(entries, { mtime: new Date(2026, 0, 1) })
  return new Response(zip.slice().buffer, { headers: { 'Content-Type': 'application/zip' } })
}
