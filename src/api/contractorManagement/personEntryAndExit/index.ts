import request from '/@/utils/request';

export function personEntryAndExitApi() {
    return {
        getPersonList: (data: object) => {
            return request({
                url: import.meta.env.VITE_API_URL + `/person/list`,
                method: 'post',
                data: data
            });
        },
        addPerson: (data: object) => {
            return request({
                url: import.meta.env.VITE_API_URL + `/person/insert`,
                method: 'post',
                data: data
            });
        },
        updatePerson: (data: object) => {
            return request({
                url: import.meta.env.VITE_API_URL + `/person/update`,
                method: 'post',
                data: data
            });
        },
        delPerson: (data: object) => {
            return request({
                url: import.meta.env.VITE_API_URL + `/person/deleted?id=${data}`,
                method: 'get'
            });
        },
        checkPerson: (data: object) => {
            return request({
                url: import.meta.env.VITE_API_URL + `/person/check`,
                method: 'post',
                data: data
            });
        },
       countPerson: () => {
            return request({
                url: import.meta.env.VITE_API_URL + `/person/count`,
                method: 'get'
            });
        },
        exportPerson: (data: object) => {
            return request({
                url: import.meta.env.VITE_API_URL + `/person/import`,
                method: 'post',
                data: data
            });
        },
    };
}
