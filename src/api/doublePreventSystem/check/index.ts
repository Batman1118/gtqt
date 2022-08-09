import request from '/@/utils/request';

export function hiddenCheckApi() {
    return {
        // v1
        getHiddenCheckList: (data: object) => {
            return request({
                url: import.meta.env.VITE_API_URL + `/prevent/dangerRectify/select/getRectifyOverPage`,
                method: 'post',
                data: data
            });
        },
        // v1
        submitHiddenCheck: (data: object) => {
            return request({
                url: import.meta.env.VITE_API_URL + `/prevent/dangerRectify/update/reportRectify`,
                method: 'post',
                data: data
            });
        },
        // v1
        getAllHiddenCheckList: () => {
            return request({
                url: import.meta.env.VITE_API_URL + `/prevent/device/select/listDevices`,
                method: 'post'
            });
        }
    };
}
