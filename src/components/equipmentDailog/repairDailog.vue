<template>
	<el-dialog v-model="dialogVisible" :fullscreen="full" :before-close="resetForm" :title="titles" width="50%" draggable>
		<el-button @click="toggleFullscreen" size="small" class="pot" :icon="FullScreen"></el-button>
		<el-form :model="form" :disabled="disabled" label-width="120px">
			<el-row>
				<el-col :span="11">
					<el-form-item label="设施异常项" size="default">
						<el-input v-model="form.exceptionInfo" placeholder="请填写设施异常项" />
					</el-form-item>
				</el-col>
				<el-col :span="11" :offset="2">
					<el-form-item label="维修状态" size="default">
						<el-select v-model="form.repairStatus" placeholder="请选择" style="width: 100%">
							<el-option label="维修中" value="1" />
							<el-option label="已修好" value="2" />
						</el-select>
					</el-form-item>
				</el-col>
			</el-row>
			<el-row>
				<el-col :span="11">
					<el-form-item label="维修情况" size="default">
						<el-input v-model="form.repairMemo" placeholder="请填写维修情况" />
					</el-form-item>
				</el-col>
				<el-col :span="11" :offset="2">
					<el-form-item label="维修负责人" size="default">
						<el-input v-model="form.repairPersonName" placeholder="请选择">
							<template #append> <el-button :icon="Search" @click="openUser" /> </template
						></el-input>
					</el-form-item>
				</el-col>
			</el-row>
			<el-row>
				<el-col :span="11">
					<el-form-item label="维修负责人单位" size="default">
						<el-tree-select v-model="form.repairPersonDepartmentId" :data="data" check-strictly="true" class="w100" :props="propse" placeholder="请选择" />
					</el-form-item>
				</el-col>
				<el-col :span="11" :offset="2">
					<el-form-item label="维修开始日期" size="default">
						<el-date-picker v-model="form.repairStartDate" format="YYYY-MM-DD HH:mm:ss" type="datetime" placeholder="选择日期时间" style="width: 100%" />
					</el-form-item>
				</el-col>
			</el-row>
			<el-row>
				<el-col :span="11">
					<el-form-item label="维修结束日期" size="default">
						<el-date-picker v-model="form.repairEndDate" format="YYYY-MM-DD HH:mm:ss" type="datetime" placeholder="选择日期时间" style="width: 100%" />
					</el-form-item>
				</el-col>
			</el-row>
		</el-form>
		<template #footer>
			<span class="dialog-footer">
				<!-- <el-button type="primary" @click="dialogVisible = false" size="default">继续添加</el-button> -->
				<el-button @click="resetForm" size="default">关闭</el-button>
				<el-button type="primary" @click="submitForm" size="default">确定</el-button>
			</span>
		</template>
	</el-dialog>
	<DailogSearchUser ref="Show" @SearchUser="User"></DailogSearchUser>
</template>
<script lang="ts">
import { defineComponent, ref, reactive } from 'vue';
import { ElMessage, ElMessageBox} from 'element-plus';
import { Search, FullScreen } from '@element-plus/icons-vue';
import DailogSearchUser from '/@/components/DailogSearchUser/index.vue';
import { goalManagementApi } from '/@/api/goalManagement';
export default defineComponent({
	components: { DailogSearchUser },
	setup(props, { emit }) {
		const form = ref({
			exceptionInfo: '',
			repairStatus: '',
			repairMemo: '',
			repairPersonId: '',
			repairPersonName:'',
			repairPersonDepartmentId: "",
			repairStartDate: '',
			repairEndDate: '',
		});
		// 开启弹窗
		const titles = ref();
		const disabled = ref(false);
		const dialogVisible = ref(false);
		const openDailog = (title: string, data: any) => {
			department()
			dialogVisible.value = true;
			titles.value = `${title}设备维修`;
			if (title == '查看') {
				disabled.value = true;
				form.value = data;
			} else if(title == '修改') {
				disabled.value = false;
				form.value = data;
			}
		};
		// 开启用户弹窗
		const Show = ref();
		const openUser = () => {
			Show.value.openDailog();
		};
		const User = (val: any) => {
			form.value.repairPersonId = val.uid;
			form.value.repairPersonName = val.realName;
		};
		// 提交
		const submitForm = () => {
			dialogVisible.value = false;
			emit('onRepair', form.value);
			form.value = {
				exceptionInfo: '',
				repairStatus: '',
				repairMemo: '',
				repairPersonId: '',
				repairPersonName:'',
				repairPersonDepartmentId: "",
				repairStartDate: '',
				repairEndDate: '',
			};
			disabled.value = false;
		};
		//  取消
		const resetForm = () => {
			dialogVisible.value = false;
			form.value = {
				exceptionInfo: '',
				repairStatus: '',
				repairMemo: '',
				repairPersonId: '',
				repairPersonName:"",
				repairPersonDepartmentId: "",
				repairStartDate: '',
				repairEndDate: '',
			};
			disabled.value = false;
		};
		//全屏
		const full = ref(false);
		const toggleFullscreen = () => {
			if (full.value == false) {
				full.value = true;
			} else {
				full.value = false;
			}
		};
				//部门树
		const department = () => {
			goalManagementApi()
				.getTreedepartment()
				.then((res) => {
					if (res.data.code == 200) {
						data.value = res.data.data;
					} else {
						ElMessage.error(res.data.msg);
					}
				});
		};
		const propse = {
			label: 'depName',
			children: 'children',
			value: 'depId',
		};
		const data = ref();
		return {
			department,
			propse,
			data,
			form,
			titles,
			disabled,
			dialogVisible,
			openDailog,
			Show,
			User,
			openUser,
			submitForm,
			resetForm,
			Search,
			full,
			toggleFullscreen,
			FullScreen,
		};
	},
});
</script>
<style scoped>
.el-row {
	padding: 0 0 20px 0;
}
</style>