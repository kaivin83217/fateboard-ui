import deptRequest from '../utils/deptRequest'

export function getBoardInfo() {
    return deptRequest({
        url: '/user/getBoardInfo',
        method: 'post'
    })
}