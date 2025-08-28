import request from '/@/utils/request';

export function stopTypeApi() {
    return {
        getStopList: (data: object) => {
            return request({
                url: import.meta.env.VITE_API_URL + `/basic/lockoutType/list`,
                method: 'post',
                data: data
            });
        },
        addStop: (data: object) => {
            return request({
                url: import.meta.env.VITE_API_URL + `/basic/lockoutType/insert`,
                method: 'post',
                data: data
            });
        },
        updateStop: (data: object) => {
            return request({
                url: import.meta.env.VITE_API_URL + `/basic/lockoutType/update`,
                method: 'post',
                data: data
            });
        },
        delStop: (data: object) => {
            return request({
                url: import.meta.env.VITE_API_URL + `/basic/lockoutType/deleted?id=${data}`,
                method: 'get'
            });
        },
    };
}
