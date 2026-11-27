import base from '@lnu/eslint-config'
import jsdoc from '@lnu/eslint-config/jsdoc'
import node from '@lnu/eslint-config/node'
import security from '@lnu/eslint-config/security'

export default [...base, ...node, ...jsdoc, ...security]
