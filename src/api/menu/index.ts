import request from '/@/utils/request';

/**
 * 后端控制菜单模拟json，路径在 https://gitee.com/lyt-top/vue-next-admin-images/tree/master/menu
 * 后端控制路由，isRequestRoutes 为 true，则开启后端控制路由
 * @method getMenuAdmin 获取后端动态路由菜单(admin)
 * @method getMenuTest 获取后端动态路由菜单(test)
 */
export function useMenuApi() {
	return {
		getMenuAdmin: (value?: string) => {
			return request({
				url: `/auth/menu?projectId= ${value}`,
				method: 'post',
			});
		},
		addMenu: (value?: object) => {
			return request({
				url: `/menu/add`,
				method: 'post',
				data:value
			});
		},
		modMenu: (value?: object) => {
			return request({
				url: `/menu/mod`,
				method: 'post',
				data:value
			});
		},
		deleteMenu: (value?: object) => {
			return request({
				url: `/menu/del`,
				method: 'post',
				data:value,
			});
		},
		getProjectList: () => {
			return request({
				url: `/project/list`,
				method: 'post',
			});
		},
	};
}
