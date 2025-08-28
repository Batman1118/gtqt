import request from '/@/utils/request';

export function contractTypeApi() {
    return {
        getContractList: (data: object) => {
            return request({
                url: import.meta.env.VITE_API_URL + `/basic/contractType/list`,
                method: 'post',
                data: data
            });
        },
        addContract: (data: object) => {
            return request({
                url: import.meta.env.VITE_API_URL + `/basic/contractType/insert`,
                method: 'post',
                data: data
            });
        },
        updateContract: (data: object) => {
            return request({
                url: import.meta.env.VITE_API_URL + `/basic/contractType/update`,
                method: 'post',
                data: data
            });
        },
        delContract: (data: object) => {
            return request({
                url: import.meta.env.VITE_API_URL + `/basic/contractType/deleted?id=${data}`,
                method: 'get'
            });
        },
    };
}
