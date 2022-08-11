<template>
	<div class="system-edit-user-container">
		<el-dialog title="修改应急物资检查" v-model="isShowDialog" @close="resetForm(ruleFormRef)" width="50%" draggable :fullscreen="full">
			<el-button @click="toggleFullscreen" size="small" class="pot" :icon="FullScreen"></el-button>
			<el-form ref="ruleFormRef" :model="ruleForm" :rules="rules" size="default" label-width="120px">
				<el-row :gutter="35">
					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="应急物资">
							<el-input v-model="nameTitle" disabled placeholder="请选择" class="input-with-select">
								<!-- <template #append>
									<el-button :icon="Search" @click="daiInpt" />
								</template> -->
							</el-input>
						</el-form-item>
					</el-col>
					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="检查结果" prop="inspectResult">
							<el-select v-model="ruleForm.inspectResult" class="w100" placeholder="请选择">
								<el-option label="正常" value="1"></el-option>
								<el-option label="异常" value="2"></el-option>
							</el-select>
						</el-form-item>
					</el-col>
					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="创建人" prop="userName">
							<el-input v-model="ruleForm.userName" placeholder="请选择" class="input-with-select">
								<template #append>
									<el-button :icon="Search" @click="openUser(0)" />
								</template>
							</el-input>
						</el-form-item>
					</el-col>
					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="创建时间" prop="inspectTime">
							<el-date-picker
								class="w100"
								v-model="ruleForm.inspectTime"
								type="datetime"
								placeholder="选择日期时间"
								value-format="YYYY-MM-DD HH:mm:ss"
							/>
						</el-form-item>
					</el-col>
				</el-row>
			</el-form>
			<template #footer>
				<span class="dialog-footer">
					<el-button @click="resetForm(ruleFormRef)" size="default">关闭</el-button>
					<el-button size="default" type="primary" @click="submitForm(ruleFormRef)">确定</el-button>
				</span>
			</template>
		</el-dialog>
		<!-- <EmergencySupplies ref="showRef" @SearchUser="onUser"/> -->
		<DailogSearchUser ref="userRef" @SearchUser="onUsers" />
	</div>
</template>

<script lang="ts">
import { ref, defineComponent,reactive } from 'vue';
import DailogSearchUser from '/@/components/DailogSearchUser/index.vue';
import type { FormInstance,FormRules } from 'element-plus';
import { ElMessage } from 'element-plus';
import { Search, FullScreen } from '@element-plus/icons-vue';
import EmergencySupplies from '/@/components/emergencySupplies/index.vue';
import UserSelections from '/@/components/userSelections/index.vue';
import { emergencyMaterialsInspectionApi } from '/@/api/contingencyManagement/emergencyMaterialsInspection';

export default defineComponent({
	name: 'inspect',
	components: {
		UserSelections,
		EmergencySupplies,
		DailogSearchUser,
	},
	setup(props, { emit }) {
		const isShowDialog = ref(false);

		const ruleFormRef = ref<FormInstance>();
		//定义表单
		const ruleForm = ref({
			suppliesId: '', // 物资ID
			inspectResult: '', //保养结果
			inspectTime: '', // 创建时间
			userList: [],
		});
		const disabled = ref();
		// 打开弹窗
		const nameTitle = ref();
		const openDialog = (data: string) => {
			isShowDialog.value = true;
			ruleForm.value.suppliesId = data.id;
			nameTitle.value = data.name;
		};
			const rules = reactive<FormRules>({
			nameTitle: [],
			inspectResult: [
				{
					required: true,
					message: '保养结果不能为空',
					trigger: 'change',
				},
			],
			userName: [
				{
					required: true,
					message: '创建人不能为空',
					trigger: 'change',
				},
			],
      inspectTime: [
				{
					required: true,
					message: '创建时间不能为空',
					trigger: 'blur',
				},
			],
		});
		// 表单提交验证必填项
		const submitForm = async (formEl: FormInstance | undefined) => {
			if (!formEl) return;
			await formEl.validate((valid, fields) => {
				if (valid) {
					isShowDialog.value = false;
					delete ruleForm.value.userName
					emergencyMaterialsInspectionApi()
						.addEmergencyMaterialsInspection(ruleForm.value)
						.then((res) => {
							if (res.data.code == 200) {
								ElMessage({
									showClose: true,
									message: res.data.msg,
									type: 'success',
								});
								emit('myAdd', true);
								formEl.resetFields();
							} else {
								ElMessage({
									showClose: true,
									message: res.data.msg,
									type: 'error',
								});
								emit('myAdd', true);
							}
						});
				} else {
					console.log('error submit!', fields);
				}
			});
		};
		const resetForm = (formEl: FormInstance | undefined) => {
			isShowDialog.value = false;
			if (!formEl) return;
			formEl.resetFields();
		};

		//日期选择器
		const value1 = ref('');

		// 编写人弹窗
		const userRef = ref();
		const openUser = (type: any) => {
			userRef.value.openDailog(type);
		};
		const onUsers = (val: any) => {
			let arr = [];
			for (let i = 0; i < val.length; i++) {
				arr.push(val[i].realName);
				ruleForm.value.userList.push({
					userUid: val[i].uid,
					userName: val[i].realName,
				});
			}
			ruleForm.value.userName = arr.toString();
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
		return {
			nameTitle,
			openDialog,
			isShowDialog,
			resetForm,
			rules,
			Search,
			ruleForm,
			value1,
			onUsers,
			ruleFormRef,
			submitForm,
			openUser,
			userRef,
			toggleFullscreen,
			FullScreen,
			full,
			disabled,
			emit,
		};
	},
});
</script>
<style scoped lang="scss">
.textarea {
	height: 168px !important;
}
.textarea ::v-deep .el-textarea__inner {
	height: 168px !important;
}
::v-deep .el-table__cell {
	font-weight: 400;
}
.el-divider--horizontal {
	height: 0;
	margin: 0;
	border-top: transparent;
}
.el-select {
	width: 100%;
}
</style>