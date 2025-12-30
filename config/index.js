'use strict'
// Template version: 1.2.6
// see http://vuejs-templates.github.io/webpack for documentation.

const path = require('path')
const ltFateboardUi = '112.74.40.78:5600'
// const url = 'http://119.23.69.219:3071'
const url = 'http://112.74.40.78:5600'
module.exports = {
  dev: {
    // Paths
    httpsProxy: false,
    assetsSubDirectory: 'static',
    assetsPublicPath: '/',
    proxyTable: {
      '/fate-api/api': {
        // target: 'http://1.fate-api.dev.pcp.convcloud.cn:18082',
        target: `${url}`,
        changeOrigin: true,
      },
    
      '/fateboard-ui/api': {
        // target: 'http://1.hz.fateboard.test.pcp.convcloud.cn:18082',
        target: `${url}`,
        changeOrigin: true,
        ws: true
      },
      '/fateboard-ui/websocket': {
        // target: 'ws://1.dept-ui.dev.pcp.convcloud.cn:18082',
        target: `ws://${ltFateboardUi}`,
        changeOrigin: true,
        ws: true,
        // pathRewrite: { '/fateboard-ui/websocket': '/websocket' },
         configure: (proxy, options) => {
          // 监听代理连接建立
          proxy.on('proxyReqWs', (proxyReq, req, socket, options, head) => {
            console.log('🔗 WebSocket代理请求建立:', {
              target: options.target,
              url: req.url,
              headers: req.headers
            });
          });
          
          // 监听代理连接成功
          proxy.on('open', (socket) => {
            console.log('✅ WebSocket代理连接已建立',{socket});
          });
          
          // 监听代理错误
          proxy.on('error', (err, req, socket) => {
            console.error('❌ WebSocket代理错误:', err.message);
          });
          
          // 监听代理关闭
          proxy.on('close', (req, socket, head) => {
            console.log('🔌 WebSocket代理连接已关闭');
          });
        },
      },
      '/fateboard-ui/log': {
        // target: 'ws://1.dept-ui.dev.pcp.convcloud.cn:18082',
        target: `ws://${ltFateboardUi}`,
        changeOrigin: true,
        ws: true,
        // pathRewrite: { '/fateboard-ui/log': '/log' },
         configure: (proxy, options) => {
          // 监听代理连接建立
          proxy.on('proxyReqWs', (proxyReq, req, socket, options, head) => {
            console.log('🔗 WebSocket代理请求建立:', {
              target: options.target,
              url: req.url,
              headers: req.headers
            });
          });
          
          // 监听代理连接成功
          proxy.on('open', (socket) => {
            console.log('✅ WebSocket代理连接已建立',{socket});
          });
          
          // 监听代理错误
          proxy.on('error', (err, req, socket) => {
            console.error('❌ WebSocket代理错误:', err.message);
          });
          
          // 监听代理关闭
          proxy.on('close', (req, socket, head) => {
            console.log('🔌 WebSocket代理连接已关闭');
          });
        },
      },
      '/manager-api/api': {
        // target: 'http://192.168.50.122:7072',
        // target: 'http://1.org.manager-api.test.pcp.convcloud.cn:18082',
        target: `${url}`,
        changeOrigin: true
      },
      '/innovate-api/api': {
        // target: 'http://192.168.50.122:7060',
        // target: 'http://1.org.innovate-api.test.pcp.convcloud.cn:18082',
        target: `${url}`,
        changeOrigin: true
      },
      '/auth/api': {
        // target: 'http://192.168.50.122:7060',
        // target: 'http://1.org.auth-api.test.pcp.convcloud.cn:18082',
        target: `${url}`,
        changeOrigin: true
      }
    },

    // Various Dev Server settings
    host: '0.0.0.0', // can be overwritten by process.env.HOST
    port: 8082, // can be overwritten by process.env.PORT, if port is in use, a free one will be determined
    autoOpenBrowser: false,
    errorOverlay: true,
    notifyOnErrors: false,
    poll: false, // https://webpack.js.org/configuration/dev-server/#devserver-watchoptions-

    // Use Eslint Loader?
    // If true, your code will be linted during bundling and
    // linting errors and warnings will be shown in the console.
    useEslint: true,
    // If true, eslint errors and warnings will also be shown in the error overlay
    // in the browser.
    showEslintErrorsInOverlay: false,

    /**
     * Source Maps
     */

    // https://webpack.js.org/configuration/devtool/#development
    devtool: 'cheap-source-map',

    // CSS Sourcemaps off by default because relative paths are "buggy"
    // with this option, according to the CSS-Loader README
    // (https://github.com/webpack/css-loader#sourcemaps)
    // In our experience, they generally work as expected,
    // just be aware of this issue when enabling this option.
    cssSourceMap: false
  },

  build: {
    // Template for index.html
    index: path.resolve(__dirname, '../dist/index.html'),

    // Paths
    assetsRoot: path.resolve(__dirname, '../dist'),
    assetsSubDirectory: 'static',

    /**
     * You can set by youself according to actual condition
     * You will need to set this if you plan to deploy your site under a sub path,
     * for example GitHub pages. If you plan to deploy your site to https://foo.github.io/bar/,
     * then assetsPublicPath should be set to "/bar/".
     * In most cases please use '/' !!!
     */
    assetsPublicPath: './',

    /**
     * Source Maps
     */

    productionSourceMap: false,
    // https://webpack.js.org/configuration/devtool/#production
    devtool: 'source-map',

    // Gzip off by default as many popular static hosts such as
    // Surge or Netlify already gzip all static assets for you.
    // Before setting to `true`, make sure to:
    // npm install --save-dev compression-webpack-plugin
    productionGzip: false,
    productionGzipExtensions: ['js', 'css'],

    // Run the build command with an extra argument to
    // View the bundle analyzer report after build finishes:
    // `npm run build --report`
    // Set to `true` or `false` to always turn it on or off
    bundleAnalyzerReport: process.env.npm_config_report || false,

    // `npm run build:prod --generate_report`
    generateAnalyzerReport: process.env.npm_config_generate_report || false
  }
}
