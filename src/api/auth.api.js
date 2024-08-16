import request from '../utils/authRequest'

/**
 * @description 获取用户信息
*/
export function getDetailInfo() {
    return request({
        url: '/user/getDetail',
        method: 'post'
    })
}