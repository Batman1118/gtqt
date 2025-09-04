import request from '/@/utils/request';

export function breakRecordApi() {
    return {
        getBreakRecordList: (data: object) => {
            return request({
                url: import.meta.env.VITE_API_URL + `/ionformation/endorsement/list`,
                method: 'post',
                data: data
            });
        },
        addBreakRecord: (data: object) => {
            return request({
                url: import.meta.env.VITE_API_URL + `/ionformation/endorsement/insert`,
                method: 'post',
                data: data
            });
        },
        updateBreakRecord: (data: object) => {
            return request({
                url: import.meta.env.VITE_API_URL + `/ionformation/endorsement/update`,
                method: 'post',
                data: data
            });
        },
        delBreakRecord: (data: object) => {
            return request({
                url: import.meta.env.VITE_API_URL + `/ionformation/endorsement/deleted?id=${data}`,
                method: 'get'
            });
        },

    };
}
