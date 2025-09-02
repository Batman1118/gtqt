import request from '/@/utils/request';

export function contractBasicApi() {
    return {
        getBasicList: (data: object) => {
            return request({
                url: import.meta.env.VITE_API_URL + `/ionformation/contractBasic/list`,
                method: 'post',
                data: data
            });
        },
        addBasic: (data: object) => {
            return request({
                url: import.meta.env.VITE_API_URL + `/ionformation/contractBasic/insert`,
                method: 'post',
                data: data
            });
        },
        updateBasic: (data: object) => {
            return request({
                url: import.meta.env.VITE_API_URL + `/ionformation/contractBasic/update`,
                method: 'post',
                data: data
            });
        },
        delBasic: (data: object) => {
            return request({
                url: import.meta.env.VITE_API_URL + `/ionformation/contractBasic/deleted?id=${data}`,
                method: 'get'
            });
        },
        lockoutBasic: (data: object) => {
            return request({
                url: import.meta.env.VITE_API_URL + `/ionformation/contractBasic/lockout`,
                method: 'post',
                data: data
            });
        },
    };
}
