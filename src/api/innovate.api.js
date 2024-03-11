import deptRequest from '../utils/deptRequest'

/**
 * @description 获取FateBoard登陆账号密码
*/
export function getBoardInfo() {
    return deptRequest({
        url: '/user/getBoardInfo',
        method: 'post'
    })
}