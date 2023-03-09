import request from '/@/utils/request';

export function specialIndexApi() {
    return {
        analyseType: (startTime: string | null,endTime: string | null,depId: number | null) => {
            return request({
                url: import.meta.env.VITE_API_URL + `specialWork/analyse/everyType/dep?startTime=${startTime == null ? null : startTime}&endTime=${endTime == null ? null : endTime}&depId=${depId == null ? null : depId}`,
                method: 'get'
            });
        }
    };
}
