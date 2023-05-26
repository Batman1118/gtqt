<template>
	<div class="home-container">
		<el-tabs type="border-card" @tab-change="switchTab" v-model="activeName" @tab-click="handleClick">
			<el-tab-pane label="动火作业" name="fire">
				<fire-form ref="fire" :workerList = allWorkers :deviceList = allDevices :departList=departmentList :departList2=departmentList2></fire-form>
			</el-tab-pane>
			<el-tab-pane label="受限空间作业" name="space">
				<space-form ref="space" :workerList = allWorkers :departList = departmentList :departList2=departmentList2 :deviceList = allDevices></space-form>
			</el-tab-pane>
			<el-tab-pane label="吊装作业" name="hoist">
				<hoist-form ref="hoist" :workerList = allWorkers :departList = departmentList :departList2=departmentList2 :deviceList = allDevices></hoist-form>
			</el-tab-pane>
			<el-tab-pane label="动土作业" name="ground">
				<ground-form ref="ground" :workerList = allWorkers :departList = departmentList :departList2=departmentList2 :deviceList = allDevices></ground-form>
			</el-tab-pane>
			<el-tab-pane label="断路作业" name="broken">
				<broken-form ref="broken" :workerList = allWorkers :departList = departmentList :departList2=departmentList2 :deviceList = allDevices></broken-form>
			</el-tab-pane>
			<el-tab-pane label="高处作业" name="height">
				<height-form ref="height" :workerList = allWorkers :departList = departmentList :departList2=departmentList2 :deviceList = allDevices></height-form>
			</el-tab-pane>
			<el-tab-pane label="临时用电作业" name="power">
				<power-form ref="power" :workerList = allWorkers :departList = departmentList :departList2=departmentList2 :deviceList = allDevices></power-form>
			</el-tab-pane>
			<el-tab-pane label="盲板抽堵作业" name="plate">
				<plate-form ref="plate" :workerList = allWorkers :departList = departmentList :departList2=departmentList2 :deviceList = allDevices></plate-form>
			</el-tab-pane>
		</el-tabs>
<!--    <material-dialog ref="material"></material-dialog>-->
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
	import type { FormInstance, FormRules, TabsPaneContext } from 'element-plus'
	import { workApplyApi } from '/@/api/specialWorkSystem/workApply';
	import {teamManageApi} from "/@/api/systemManage/basicDateManage/personShiftManage/teamManage";

	interface stateType {
    activeName: string
		allWorkers: Array<any>
		departmentList: Array<any>
    departmentList2: Array<any>
    allDevices: Array<any>
	}
	export default defineComponent({
		name: 'apply',
		components: {
			fireForm: defineAsyncComponent(() => import('/@/views/newSpecialWorkSystem/workTicket/zysq/components/fire.vue')),
			spaceForm: defineAsyncComponent(() => import('/@/views/newSpecialWorkSystem/workTicket/zysq/components/space.vue')),
			hoistForm: defineAsyncComponent(() => import('/@/views/newSpecialWorkSystem/workTicket/zysq/components/hoist.vue')),
			groundForm: defineAsyncComponent(() => import('/@/views/newSpecialWorkSystem/workTicket/zysq/components/ground.vue')),
			brokenForm: defineAsyncComponent(() => import('/@/views/newSpecialWorkSystem/workTicket/zysq/components/broken.vue')),
			heightForm: defineAsyncComponent(() => import('/@/views/newSpecialWorkSystem/workTicket/zysq/components/height.vue')),
			powerForm: defineAsyncComponent(() => import('/@/views/newSpecialWorkSystem/workTicket/zysq/components/power.vue')),
			plateForm: defineAsyncComponent(() => import('/@/views/newSpecialWorkSystem/workTicket/zysq/components/plate.vue')),
		},
		setup() {
			const userInfo = useUserInfo()
			const { userInfos } = storeToRefs(userInfo);
			const state  = reactive<stateType>({
        activeName: 'fire',
				allWorkers: [],
				departmentList: [],
        departmentList2:[],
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

      const handleClick = (tab: TabsPaneContext, event: Event) => {
        if(tab.index == 0){fire.value.getBasicData()}
        if(tab.index == 1){space.value.getBasicData()}
        if(tab.index == 2){hoist.value.getBasicData()}
        if(tab.index == 3){ground.value.getBasicData()}
        if(tab.index == 4){broken.value.getBasicData()}
        if(tab.index == 5){height.value.getBasicData()}
        if(tab.index == 6){power.value.getBasicData()}
        if(tab.index == 7){plate.value.getBasicData()}
      }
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
          state.departmentList2 = state.departmentList[0].children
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
        // if(name == 'fire'){fire.value.getBasicData()}
        // if(name == 'space'){space.value.getBasicData()}
        // if(name == 'hoist'){hoist.value.getBasicData()}
        // if(name == 'ground'){ground.value.getBasicData()}
        // if(name == 'broken'){broken.value.getBasicData()}
        // if(name == 'height'){height.value.getBasicData()}
        // if(name == 'power'){power.value.getBasicData()}
        // if(name == 'plate'){plate.value.getBasicData()}
      }


			// 页面载入时执行方法
			onMounted(() => {
				getAll();
				getAllDepartment();
        getAllDevice();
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
        switchTab,
        handleClick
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
