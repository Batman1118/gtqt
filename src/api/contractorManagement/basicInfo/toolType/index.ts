import request from '/@/utils/request';

export function toolTypeApi() {
    return {
        getToolList: (data: object) => {
            return request({
                url: import.meta.env.VITE_API_URL + `/basic/toolType/list`,
                method: 'post',
                data: data
            });
        },
        addTool: (data: object) => {
            return request({
                url: import.meta.env.VITE_API_URL + `/basic/toolType/insert`,
                method: 'post',
                data: data
            });
        },
        updateTool: (data: object) => {
            return request({
                url: import.meta.env.VITE_API_URL + `/basic/toolType/update`,
                method: 'post',
                data: data
            });
        },
        delTool: (data: object) => {
            return request({
                url: import.meta.env.VITE_API_URL + `/basic/toolType/deleted?id=${data}`,
                method: 'get'
            });
        },
    };
}
