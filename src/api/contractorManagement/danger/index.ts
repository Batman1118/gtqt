import request from '/@/utils/request';

export function hiddenDangerApi() {
    return {
        getDangerList: (data: object) => {
            return request({
                url: import.meta.env.VITE_API_URL + `/ionformation/problemDanger/list`,
                method: 'post',
                data: data
            });
        },
        addDanger: (data: object) => {
            return request({
                url: import.meta.env.VITE_API_URL + `/ionformation/problemDanger/insert`,
                method: 'post',
                data: data
            });
        },
        updateDanger: (data: object) => {
            return request({
                url: import.meta.env.VITE_API_URL + `/ionformation/problemDanger/update`,
                method: 'post',
                data: data
            });
        },
        delDanger: (data: object) => {
            return request({
                url: import.meta.env.VITE_API_URL + `/ionformation/problemDanger/deleted?id=${data}`,
                method: 'get'
            });
        },

    };
}
