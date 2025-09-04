import request from '/@/utils/request';

export function toolsApi() {
    return {
        getToolsList: (data: object) => {
            return request({
                url: import.meta.env.VITE_API_URL + `/ionformation/toolsManage/list`,
                method: 'post',
                data: data
            });
        },
        addTools: (data: object) => {
            return request({
                url: import.meta.env.VITE_API_URL + `/ionformation/toolsManage/insert`,
                method: 'post',
                data: data
            });
        },
        updateTools: (data: object) => {
            return request({
                url: import.meta.env.VITE_API_URL + `/ionformation/toolsManage/update`,
                method: 'post',
                data: data
            });
        },
        delTools: (data: object) => {
            return request({
                url: import.meta.env.VITE_API_URL + `/ionformation/toolsManage/deleted?id=${data}`,
                method: 'get'
            });
        },

    };
}
