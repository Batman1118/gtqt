<template>
	<div style="height: 100%">
		<el-form :model="details" label-width="150px">
			<el-form-item label="作业申请单号">
				<el-input v-model="details.workPermitNo" readonly />
			</el-form-item>
			<el-form-item label="申请人">
				<el-input v-model="details.applyUname" readonly />
			</el-form-item>
			<el-form-item label="部门名称">
				<el-input v-model="details.depName" readonly />
			</el-form-item>
			<el-form-item label="作业人">
				<el-input v-model="details.operators" readonly type="textarea" />
			</el-form-item>
			<el-form-item label="作业类型">
				<el-input v-model="details.workTypeDesc" readonly />
			</el-form-item>
			<el-form-item label="作业等级">
				<el-input v-model="details.workLevelDesc" readonly />
			</el-form-item>
			<el-form-item label="作业内容">
				<el-input v-model="details.workContent" readonly type="textarea" />
			</el-form-item>
			<el-form-item label="作业地址">
				<el-input v-model="details.workLocation" readonly type="textarea" />
			</el-form-item>
			<el-form-item label="盲板编号">
				<el-input v-model="details.workDetail.bpCode" readonly type="textarea" />
			</el-form-item>
			<el-form-item label="主要介质">
				<el-input v-model="details.workDetail.mainMedia" readonly type="textarea" />
			</el-form-item>
			<el-form-item label="温度">
				<el-input v-model="details.workDetail.temperature" readonly type="textarea"><template #append>摄氏度(℃)</template></el-input>
			</el-form-item>
			<el-form-item label="压力">
				<el-input v-model="details.workDetail.pressure" readonly type="textarea"><template #append>千帕(kPa)</template></el-input>
			</el-form-item>
			<el-form-item label="盲板材质">
				<el-input v-model="details.workDetail.bpMaterialQuality" readonly type="textarea"/>
			</el-form-item>
			<el-form-item label="盲板规格">
				<el-input v-model="details.workDetail.bpSpecification" readonly type="textarea"/>
			</el-form-item>
			<el-form-item label="盲板位置">
				<el-input v-model="details.workDetail.bpLocation" readonly type="textarea"/>
			</el-form-item>
			<el-form-item label="装盲板时间">
				<el-input v-model="details.workDetail.installBpTime" readonly/>
			</el-form-item>
			<el-form-item label="拆盲板时间">
				<el-input v-model="details.workDetail.uninstallBpTime" readonly/>
			</el-form-item>
			<el-form-item label="关联其他作业">
				<el-input v-model="details.workDetail.otherSpecialWork" readonly type="textarea"/>
			</el-form-item>
			<el-form-item label="盲板位置图">
				<el-image v-for="item in details.workDetail.bpLocationMapPath" :preview-src-list="details.workDetail.bpLocationMapPath" style="width: 150px; height: 150px;margin-right: 50px;margin-bottom: 20px" :src="item" fit="cover" />
			</el-form-item>
			<el-form-item label="期望开始时间">
				<el-input v-model="details.expStartTime" readonly />
			</el-form-item>
			<el-form-item label="期望结束时间">
				<el-input v-model="details.expEndTime" readonly />
			</el-form-item>
			<el-form-item label="申请时间">
				<el-input v-model="details.applyTime" readonly />
			</el-form-item>
<!--			<el-form-item label="当前层级">-->
<!--				<el-input v-model="details.stepId" readonly />-->
<!--			</el-form-item>-->
<!--			<el-form-item label="上一层级">-->
<!--				<el-input v-model="details.preStepId" readonly />-->
<!--			</el-form-item>-->
<!--			<el-form-item label="下一层级">-->
<!--				<el-input v-model="details.nextStepId" readonly />-->
<!--			</el-form-item>-->
			<el-form-item label="层级审批类型">
				<el-input v-model="details.stepTypeDesc" readonly />
			</el-form-item>
			<el-form-item v-if="details.stepSerial && details.stepSerial!=null" label="层级排序号">
				<el-input v-model="details.stepSerial" readonly />
			</el-form-item>
			<el-form-item v-if="details.stepStartApprovalTime && details.stepStartApprovalTime!=null" label="层级预期开始审批时间">
				<el-input v-model="details.stepStartApprovalTime" readonly />
			</el-form-item>
			<el-form-item v-if="details.stepFinishApprovalTime && details.stepFinishApprovalTime!=null" label="层级预期结束审批时间">
				<el-input v-model="details.stepFinishApprovalTime" readonly />
			</el-form-item>
			<el-form-item label="审批人姓名">
				<el-input v-model="details.unitApprovalUname" readonly />
			</el-form-item>
			<el-form-item v-if="details.unitApprovalStartTime && details.unitApprovalStartTime!=null"  label="单元审批开始时间">
				<el-input v-model="details.unitApprovalStartTime" readonly />
			</el-form-item>
			<el-form-item v-if="details.unitApprovalEndTime && details.unitApprovalEndTime!=null" label="单元审批结束时间">
				<el-input v-model="details.unitApprovalEndTime" readonly />
			</el-form-item>
			<el-form-item v-if="details.unitResultDesc && details.unitResultDesc!=null" label="单元审批结果">
				<el-input v-model="details.unitResultDesc" readonly />
			</el-form-item>
			<el-form-item v-if="details.statusDesc && details.statusDesc!=null" label="当前状态">
				<el-input v-model="details.statusDesc" readonly />
			</el-form-item>
			<el-form-item v-if="details.stepApprovalResultDesc && details.stepApprovalResultDesc!=null" label="审批结果">
				<el-input v-model="details.stepApprovalResultDesc" readonly />
			</el-form-item>
		</el-form>
	</div>
</template>

<script lang="ts">
	import { toRefs, reactive, defineComponent, ref, defineAsyncComponent } from 'vue';
	import { storeToRefs } from 'pinia';
	import { initBackEndControlRoutes } from '/@/router/backEnd';
	import {useUserInfo} from "/@/stores/userInfo";
	import { Session } from '/@/utils/storage';
	import { Search } from '@element-plus/icons-vue'
	import { ElMessage } from 'element-plus'
	import type { FormInstance, FormRules } from 'element-plus'
	import { workApplyApi } from '/@/api/specialWorkSystem/workApply';


	interface stateType {
		form: Object,
		workerList: Array<any>,
		workTypeList: Array<any>,
		workLevelList: Array<any>,
		otherWorkList: Array<any>
	}
	export default defineComponent({
		name: 'space',
		components: {},
		props:['details'],
		setup() {
			const userInfo = useUserInfo()
			const { userInfos } = storeToRefs(userInfo);
			return {
				Search
			};
		},
	});
</script>

<style scoped lang="scss">
	.home-container {
		height: 100%;
		overflow: hidden;
		position: relative;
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
