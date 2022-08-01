import request from '/@/utils/request';

export function workApi() {
    return {
        // v1
        getWorkList: (data: object) => {
            return request({
                url: `/prevent/checkWork/select/getCheckWorkPage`,
                method: 'post',
                data: data
            });
        },
        // v1
        addWork: (data: object) => {
            return request({
                url: `/prevent/checkWork/insert/saveCheckWork`,
                method: 'post',
                data: data
            });
        },
        // v1
        modWork: (data: object) => {
            return request({
                url: `/prevent/checkTask/update/updateCheckWork`,
                method: 'post',
                data: data
            });
        },
        // v1
        deleteWork: (data: object) => {
            return request({
                url: `/prevent/checkWork/delete/deleteCheckWork`,
                method: 'post',
                data: data
            });
        }
    };
}
