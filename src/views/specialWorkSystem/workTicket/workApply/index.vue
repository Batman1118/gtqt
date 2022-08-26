<template>
	<div class="home-container">
		<el-tabs type="border-card">
			<el-tab-pane label="动火作业">
				<fire-form :workerList = allWorkers></fire-form>
			</el-tab-pane>
			<el-tab-pane label="受限空间作业">
				<space-form :workerList = allWorkers :departList = departmentList></space-form>
			</el-tab-pane>
			<el-tab-pane label="吊装作业">
				<hoist-form :workerList = allWorkers></hoist-form>
			</el-tab-pane>
			<el-tab-pane label="动土作业">
				<ground-form :workerList = allWorkers :departList = departmentList></ground-form>
			</el-tab-pane>
			<el-tab-pane label="断路作业">
				<broken-form :workerList = allWorkers :departList = departmentList></broken-form>
			</el-tab-pane>
			<el-tab-pane label="高处作业">
				<height-form :workerList = allWorkers :departList = departmentList></height-form>
			</el-tab-pane>
			<el-tab-pane label="临时用电作业">
				<power-form :workerList = allWorkers></power-form>
			</el-tab-pane>
			<el-tab-pane label="盲板抽堵作业">
				<plate-form :workerList = allWorkers></plate-form>
			</el-tab-pane>
		</el-tabs>
	</div>
</template>

<script lang="ts">
	import {toRefs, reactive, defineComponent, ref, defineAsyncComponent, onMounted} from 'vue';
	import { storeToRefs } from 'pinia';
	import { initBackEndControlRoutes } from '/@/router/backEnd';
	import {useUserInfo} from "/@/stores/userInfo";
	import { Session } from '/@/utils/storage';
	import { Search } from '@element-plus/icons-vue'
	import { ElMessage } from 'element-plus'
	import type { FormInstance, FormRules } from 'element-plus'
	import { workApplyApi } from '/@/api/specialWorkSystem/workApply';
	import {teamManageApi} from "/@/api/systemManage/basicDateManage/personShiftManage/teamManage";

	interface stateType {
		allWorkers: Array<any>
		departmentList: Array<any>
	}
	export default defineComponent({
		name: 'workTicket',
		components: {
			fireForm: defineAsyncComponent(() => import('/@/views/specialWorkSystem/workTicket/workApply/components/fire.vue')),
			spaceForm: defineAsyncComponent(() => import('/@/views/specialWorkSystem/workTicket/workApply/components/space.vue')),
			hoistForm: defineAsyncComponent(() => import('/@/views/specialWorkSystem/workTicket/workApply/components/hoist.vue')),
			groundForm: defineAsyncComponent(() => import('/@/views/specialWorkSystem/workTicket/workApply/components/ground.vue')),
			brokenForm: defineAsyncComponent(() => import('/@/views/specialWorkSystem/workTicket/workApply/components/broken.vue')),
			heightForm: defineAsyncComponent(() => import('/@/views/specialWorkSystem/workTicket/workApply/components/height.vue')),
			powerForm: defineAsyncComponent(() => import('/@/views/specialWorkSystem/workTicket/workApply/components/power.vue')),
			plateForm: defineAsyncComponent(() => import('/@/views/specialWorkSystem/workTicket/workApply/components/plate.vue'))
		},
		setup() {
			const userInfo = useUserInfo()
			const { userInfos } = storeToRefs(userInfo);
			const state  = reactive<stateType>({
				allWorkers: [],
				departmentList: []
			});

			// 获取用户列表
			const getAll = async ()=>{
				const res = await workApplyApi().getAllUsers()
				if (res.data.code === '200') {
					state.allWorkers = JSON.parse(JSON.stringify(res.data.data))
				} else {
					ElMessage({
						type: 'warning',
						message: res.data.msg
					});
				}
			};

			// 获取部门列表
			const getAllDepartment = async () => {
				let res = await teamManageApi().getAllDepartment();
				if (res.data.code === '200') {
					state.departmentList = JSON.parse(JSON.stringify(res.data.data))
				} else {
					ElMessage({
						type: 'warning',
						message: res.data.msg
					});
				}
			};

			// 页面载入时执行方法
			onMounted(() => {
				getAll();
				getAllDepartment();
			});

			return {
				...toRefs(state),
			};
		},
	});
</script>

<style scoped lang="scss">
	.home-container {
		height: 100%;
		overflow: hidden;
		position: relative;
		.homeCard{
			width: 100%;
			padding: 20px;
			box-sizing: border-box;
			background: #fff;
			border-radius: 4px;
			margin-bottom: 20px;
		}
		.applyBtn{
			width: 100%;
			background: #fff;
			height: 80px;
			z-index: 5;
			box-shadow: 0 -3px 8px rgba(150,150,150,.1);
			display: flex;
			align-items: center;
			justify-content: center;
		}
		.el-row{
			margin-bottom: 20px;
		}
		.el-row:last-child {
			margin-bottom: 0;
		}
		.el-input{
			width: 100% !important;
		}
		.el-date-editor::v-deep{
			width: 100%;
		}
		.el-select{
			width: 100%;
		}
		.el-cascader{
			width: 100% !important;
		}
	}
</style>
