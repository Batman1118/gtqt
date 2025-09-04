import request from '/@/utils/request';

export function projectManageApi() {
    return {
        getProjectList: (data: object) => {
            return request({
                url: import.meta.env.VITE_API_URL + `/ionformation/projectManage/list`,
                method: 'post',
                data: data
            });
        },
        addProject: (data: object) => {
            return request({
                url: import.meta.env.VITE_API_URL + `/ionformation/projectManage/insert`,
                method: 'post',
                data: data
            });
        },
        updateProject: (data: object) => {
            return request({
                url: import.meta.env.VITE_API_URL + `/ionformation/projectManage/update`,
                method: 'post',
                data: data
            });
        },
        delProject: (data: object) => {
            return request({
                url: import.meta.env.VITE_API_URL + `/ionformation/projectManage/deleted?id=${data}`,
                method: 'get'
            });
        },
    };
}
