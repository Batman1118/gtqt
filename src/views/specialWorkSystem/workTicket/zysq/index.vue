<template>
	<div class="home-container">
		<el-tabs type="border-card" @tab-change="switchTab">
			<el-tab-pane label="动火作业">
				<fire-form ref="fire" :workerList = allWorkers :deviceList = allDevices></fire-form>
			</el-tab-pane>
			<el-tab-pane label="受限空间作业">
				<space-form ref="space" :workerList = allWorkers :departList = departmentList :deviceList = allDevices></space-form>
			</el-tab-pane>
			<el-tab-pane label="吊装作业">
				<hoist-form ref="hoist" :workerList = allWorkers :deviceList = allDevices></hoist-form>
			</el-tab-pane>
			<el-tab-pane label="动土作业">
				<ground-form ref="ground" :workerList = allWorkers :departList = departmentList :deviceList = allDevices></ground-form>
			</el-tab-pane>
			<el-tab-pane label="断路作业">
				<broken-form ref="broken" :workerList = allWorkers :departList = departmentList :deviceList = allDevices></broken-form>
			</el-tab-pane>
			<el-tab-pane label="高处作业">
				<height-form ref="height" :workerList = allWorkers :departList = departmentList :deviceList = allDevices></height-form>
			</el-tab-pane>
			<el-tab-pane label="临时用电作业">
				<power-form ref="power" :workerList = allWorkers :deviceList = allDevices></power-form>
			</el-tab-pane>
			<el-tab-pane label="盲板抽堵作业">
				<plate-form ref="plate" :workerList = allWorkers :deviceList = allDevices></plate-form>
			</el-tab-pane>
		</el-tabs>
    <material-dialog ref="material"></material-dialog>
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
    allDevices: Array<any>
	}
	export default defineComponent({
		name: 'apply',
		components: {
			fireForm: defineAsyncComponent(() => import('/@/views/specialWorkSystem/workTicket/zysq/components/fire.vue')),
			spaceForm: defineAsyncComponent(() => import('/@/views/specialWorkSystem/workTicket/zysq/components/space.vue')),
			hoistForm: defineAsyncComponent(() => import('/@/views/specialWorkSystem/workTicket/zysq/components/hoist.vue')),
			groundForm: defineAsyncComponent(() => import('/@/views/specialWorkSystem/workTicket/zysq/components/ground.vue')),
			brokenForm: defineAsyncComponent(() => import('/@/views/specialWorkSystem/workTicket/zysq/components/broken.vue')),
			heightForm: defineAsyncComponent(() => import('/@/views/specialWorkSystem/workTicket/zysq/components/height.vue')),
			powerForm: defineAsyncComponent(() => import('/@/views/specialWorkSystem/workTicket/zysq/components/power.vue')),
			plateForm: defineAsyncComponent(() => import('/@/views/specialWorkSystem/workTicket/zysq/components/plate.vue')),
      materialDialog: defineAsyncComponent(() => import('/@/views/specialWorkSystem/workTicket/zysq/components/materialDialog.vue'))
		},
		setup() {
			const userInfo = useUserInfo()
			const { userInfos } = storeToRefs(userInfo);
			const state  = reactive<stateType>({
				allWorkers: [],
				departmentList: [],
        allDevices: []
			});
      const fire = ref()
      const space = ref()
      const hoist = ref()
      const ground = ref()
      const broken = ref()
      const height = ref()
      const power = ref()
      const plate = ref()
      const material = ref()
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

      // 获取设备列表
      const getAllDevice = async ()=>{
        const res = await workApplyApi().getAllDevices()
        if (res.data.code === '200') {
          state.allDevices = JSON.parse(JSON.stringify(res.data.data))
        } else {
          ElMessage({
            type: 'warning',
            message: res.data.msg
          });
        }
      };

      const switchTab = (name)=>{
        console.log(name,'name')
        fire.value.form.resetFields()
        material.value.maBaseId = null
        material.value.receiveUids = []
      }


			// 页面载入时执行方法
			onMounted(() => {
				getAll();
				getAllDepartment();
        getAllDevice()
			});

			return {
				...toRefs(state),
        fire,
        space,
        broken,
        ground,
        height,
        hoist,
        plate,
        power,
        material,
        switchTab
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
