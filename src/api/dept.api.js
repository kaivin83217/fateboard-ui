import { method } from 'lodash';
import deptRequest from '../utils/deptRequest'

export function getBoardInfo() {
    return deptRequest({
        url: '/user/getBoardInfo',
        method: 'post'
    })
}

export function getProjectJobList(projectId, currentPage = 1, size = 10) {
    return deptRequest({
        url: `/project/status/${projectId}`,
        method: 'post',
        data: { params: { currentPage, size } },
    });
}