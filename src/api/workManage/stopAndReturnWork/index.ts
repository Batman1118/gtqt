import request from '/@/utils/request';

export function workStopApi() {
    return {
        getWorkStopList: (data: object) => {
            return request({
                url: import.meta.env.VITE_API_URL + `/ionformation/lockout/list`,
                method: 'post',
                data: data
            });
        },
        checkWorkStop: (data: object) => {
            return request({
                url: import.meta.env.VITE_API_URL + `/ionformation/lockout/check`,
                method: 'post',
                data: data
            });
        },
        applyWorkStop: (data: object) => {
            return request({
                url: import.meta.env.VITE_API_URL + `/ionformation/lockout/apply`,
                method: 'post',
                data: data
            });
        },
    };
}
