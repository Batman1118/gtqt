import request from '/@/utils/request';

export function workingHoursApi() {
    return {
        //工作时间组分页列表
        postWorkTimeGroupPage: (data: object)=>{
            return request({
                url: `/workTime/getWorkTimeGroupByPage`,
                method: 'post',
                data: data
            })
        }
    };
}
