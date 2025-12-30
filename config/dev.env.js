// 'use strict'
// const merge = require('webpack-merge')
// const prodEnv = require('./prod.env')

// module.exports = merge(prodEnv, {
//   NODE_ENV: '"development"',
//   BASE_API: '"http://1.fateboard.dev.pcp.convcloud.cn:18082"',
//   WEBSOCKET_BASE_API: '"ws://1.fateboard.dev.pcp.convcloud.cn:18082"',
//   CORS: true
// })
'use strict'
const merge = require('webpack-merge')
const prodEnv = require('./prod.env')

module.exports = merge(prodEnv, {
  NODE_ENV: '"development"',
  BASE_API: '"http://localhost:8080"',
  WEBSOCKET_BASE_API: '"ws://localhost:8080"',
  CORS: true,
  FATEBOARD_ACCOUNT: '"admin"',
  FATEBOARD_PASSWORD: '"conv123$"'
})
