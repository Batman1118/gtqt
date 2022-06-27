import request from '/@/utils/request';

export function useRoleApi() {
    return {
        getRoleList: () => {
            return request({
                url: `/role/list`,
                method: 'post',
            });
        },
    };
}
