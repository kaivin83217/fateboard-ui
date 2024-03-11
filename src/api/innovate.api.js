import request from '../utils/innovate.request'

/**
 * @description 获取FateBoard登陆账号密码
*/
export function getBoardInfo() {
    return request({
        url: '/user/getBoardInfo',
        method: 'post'
    })
}