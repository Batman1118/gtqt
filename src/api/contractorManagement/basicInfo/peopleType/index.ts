import request from '/@/utils/request';

export function personTypeApi() {
    return {
        getPersonList: (data: object) => {
            return request({
                url: import.meta.env.VITE_API_URL + `/basic/userType/list`,
                method: 'post',
                data: data
            });
        },
        addPerson: (data: object) => {
            return request({
                url: import.meta.env.VITE_API_URL + `/basic/userType/insert`,
                method: 'post',
                data: data
            });
        },
        updatePerson: (data: object) => {
            return request({
                url: import.meta.env.VITE_API_URL + `/basic/userType/update`,
                method: 'post',
                data: data
            });
        },
        delPerson: (data: object) => {
            return request({
                url: import.meta.env.VITE_API_URL + `/basic/userType/deleted?id=${data}`,
                method: 'get'
            });
        },
    };
}
