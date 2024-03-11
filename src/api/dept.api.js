import { method } from 'lodash';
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
/**
 * @description 获取当前项目所有job列表
*/
export function getProjectJobList(projectId, currentPage = 1, size = 10) {
    return deptRequest({
        url: `/project/pageJobByProjectId`,
        method: 'post',
        data: {
            "pageRequest": {
                "pageNumber": currentPage,
                "pageSize": size
            },
            "requestData": {
                projectId: projectId
            }
        },
    });
}
/**
 * @description 获取所有项目列表
*/
export function getProjectList(data) {
    return deptRequest({
        url: `/project/page`,
        method: 'post',
        data,
    });
}