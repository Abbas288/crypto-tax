import base from '@lnu/eslint-config'
import browser from '@lnu/eslint-config/browser'
import jsdoc from '@lnu/eslint-config/jsdoc'
import node from '@lnu/eslint-config/node'
import security from '@lnu/eslint-config/security'

// Browser globals such as document only for the page in ui/.
const browserForUi = browser.map((config) => ({ ...config, files: ['ui/**/*.js'] }))

export default [{ ignores: ['dist/'] }, ...base, ...node, ...jsdoc, ...security, ...browserForUi]
