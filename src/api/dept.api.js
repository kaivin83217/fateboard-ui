import deptRequest from '../utils/deptRequest'

export function getBoardInfo() {
    return deptRequest({
        url: '/workspace/api/user/getBoardInfo',
        method: 'post'
    })
}