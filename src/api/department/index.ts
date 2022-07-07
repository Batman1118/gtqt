import request from '/@/utils/request';

export function departmentApi() {
    return {
        // v1
        getDepartmentList: () => {
            return request({
                url: `/department/list`,
                method: 'post'
            });
        },
        // v1
        addDepartment: (data: object) => {
            return request({
                url: `/department/add`,
                method: 'post',
                data: data
            });
        },
        // v1
        modDepartment: (data: object) => {
            return request({
                url: `/department/mod`,
                method: 'post',
                data: data
            });
        }
    };
}
