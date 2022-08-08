<template>
	<div class="system-edit-user-container">
		<el-dialog :title="titles" v-model="isShowDialog" @close="resetForm(ruleFormRef)" width="50%" draggable :fullscreen="full">
			<el-button @click="toggleFullscreen" size="small" class="pot" :icon="FullScreen"></el-button>
			<el-form ref="ruleFormRef" :rules="rules" :model="ruleForm" size="default" label-width="120px" :disabled="disabled">
				<el-row :gutter="35">
					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="物资名称" prop="name">
							<el-input v-model="ruleForm.name" placeholder="请填写物资名称"></el-input>
						</el-form-item>
					</el-col>
					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="物资编号" prop="number">
							<el-input v-model="ruleForm.number" placeholder="请填写物资编号"></el-input>
						</el-form-item>
					</el-col>
					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="物资用途" prop="use">
							<el-input v-model="ruleForm.use" placeholder="请填写物资用途"></el-input>
						</el-form-item>
					</el-col>
					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="投用日期" prop="useDate">
							<el-date-picker v-model="ruleForm.useDate" type="datetime" class="w100" placeholder="选择日期时间" value-format="YYYY-MM-DD HH:mm:ss" />
						</el-form-item>
					</el-col>
					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="物资型号" prop="model">
							<el-input v-model="ruleForm.model" placeholder="请填写物资型号"></el-input>
						</el-form-item>
					</el-col>
					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="负责部门" prop="departmentId">
							<el-tree-select v-model="ruleForm.departmentId" :data="data" class="w100" :props="propse" placeholder="请选择" />
						</el-form-item>
					</el-col>
					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="物资分类" prop="classification">
							<el-select v-model="ruleForm.classification" class="w100" placeholder="请选择">
								<el-option label="事故气体吸收装置" value="1"></el-option>
								<el-option label="通讯设施" value="2"></el-option>
								<el-option label="交通运输工具" value="3"></el-option>
								<el-option label="照明装置" value="4"></el-option>
								<el-option label="防护器材" value="5"></el-option>
								<el-option label="其它" value="6"></el-option>
							</el-select>
						</el-form-item>
					</el-col>
					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="存放位置" prop="place">
							<el-input v-model="ruleForm.place" placeholder="请填写存放位置"></el-input>
						</el-form-item>
					</el-col>
					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="存储数量" prop="count">
							<el-input v-model.number="ruleForm.count" maxlength="6" placeholder="请填写存储数量"></el-input>
						</el-form-item>
					</el-col>
					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="生产日期" prop="productionDate">
							<el-date-picker
								v-model="ruleForm.productionDate"
								type="datetime"
								class="w100"
								placeholder="选择日期时间"
								value-format="YYYY-MM-DD HH:mm:ss"
							/>
						</el-form-item>
					</el-col>
					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="使用期限(天)" prop="usePeriod">
							<el-input v-model.number="ruleForm.usePeriod" maxlength="6" placeholder="请填写使用期限"></el-input>
						</el-form-item>
					</el-col>
					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="物资状态" prop="status">
							<el-select v-model="ruleForm.status" class="w100" placeholder="请选择">
								<el-option label="完好" value="1"></el-option>
								<el-option label="维修" value="2"></el-option>
							</el-select>
						</el-form-item>
					</el-col>
					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="检查周期月" prop="inspectPeriod">
							<el-input v-model.number="ruleForm.inspectPeriod" type="" maxlength="4" placeholder="请填写使用期限"></el-input>
						</el-form-item>
					</el-col>
					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20"> </el-col>
					<el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24" class="mb20">
						<el-form-item label="使用说明">
							<el-input v-model="ruleForm.useExplain" type="textarea" placeholder="请填写使用说明"></el-input>
						</el-form-item>
					</el-col>
					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="检查日期" prop="inspectDate">
							<el-date-picker
								v-model="ruleForm.inspectDate"
								type="datetime"
								class="w100"
								placeholder="选择日期时间"
								value-format="YYYY-MM-DD HH:mm:ss"
							/>
						</el-form-item>
					</el-col>
					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="下次检查日期" prop="nextInspectDate">
							<el-date-picker
								v-model="ruleForm.nextInspectDate"
								type="datetime"
								value-format="YYYY-MM-DD HH:mm:ss"
								class="w100"
								placeholder="选择日期时间"
							/>
						</el-form-item>
					</el-col>
					<!--					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">-->
					<!--						<el-form-item label="经度（度）">-->
					<!--							<el-input v-model="ruleForm.longitude" placeholder="请填写经度（度）"></el-input>-->
					<!--						</el-form-item>-->
					<!--					</el-col>-->
					<!--					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">-->
					<!--						<el-form-item label="纬度（度）">-->
					<!--							<el-input v-model="ruleForm.latitude" placeholder="请填写纬度（度）"></el-input>-->
					<!--						</el-form-item>-->
					<!--					</el-col>-->
					<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
						<el-form-item label="负责人" prop="principalUserName">
							<el-input v-model="ruleForm.principalUserName" placeholder="请选择" class="input-with-select">
								<template #append>
									<el-button :icon="Search" @click="daiInpt" />
								</template>
							</el-input>
						</el-form-item>
					</el-col>
				</el-row>
				<el-row>
					<el-col :span="24">
								<el-form-item label="保养记录">
							<el-table :data="ruleForm.maintainList" highlight-current-row>
								<el-table-column align="center" label="保养结果" prop="maintainResult">
									<template #default="scope">
										<el-select size="mini" disabled v-model="scope.row.maintainResult">
											<el-option label="正常" value="1"></el-option>
											<el-option label="异常" value="2"></el-option>
										</el-select>
									</template>
								</el-table-column>
								<el-table-column align="center" label="创建人" prop="userName"></el-table-column>
								<el-table-column align="center" label="创建时间" prop="maintainTime"></el-table-column>
							</el-table>
						</el-form-item>
					</el-col>
				</el-row>
				<el-row>
					<el-col :span="24">
								<el-form-item label="检查记录">
							<el-table :data="ruleForm.inspectList" highlight-current-row>
								<el-table-column align="center" label="检查结果" prop="maintainResult">
									<template #default="scope">
										<el-select size="mini" disabled v-model="scope.row.inspectResult">
											<el-option label="正常" value="1"></el-option>
											<el-option label="异常" value="2"></el-option>
										</el-select>
									</template>
								</el-table-column>
								<el-table-column align="center" label="创建人" prop="userName"></el-table-column>
								<el-table-column align="center" label="创建时间" prop="inspectTime"></el-table-column>
							</el-table>
						</el-form-item>
					</el-col>
				</el-row>
			</el-form>
			<template #footer>
				<span class="dialog-footer">
					<el-button @click="resetForm(ruleFormRef)" size="default">关闭</el-button>
					<el-button size="default" type="primary" v-if="disabled == true ? false : true" @click="submitForm(titles, ruleFormRef)">确定</el-button>
				</span>
			</template>
		</el-dialog>
		<DailogSearchUser ref="Shows" @SearchUser="onUser"></DailogSearchUser>
		<userSelections ref="userRef" />
		<RegionsCheckbox ref="openRef" />
	</div>
</template>

<script lang="ts">
import { reactive, ref, defineComponent } from 'vue';
import DailogSearchUser from '/@/components/DailogSearchUser/index.vue';
import type { FormInstance, FormRules } from 'element-plus';
import { ElMessage } from 'element-plus';

import { Search, FullScreen } from '@element-plus/icons-vue';
import UserSelections from '../../../../../components/userSelections/index.vue';
import PersonInCharge from '../component/personInCharge.vue';
import RegionsCheckbox from '../component/regionsCheckbox.vue';
import { emergencySuppliesApi } from '../../../../../api/contingencyManagement/emergencyResources';
import { goalManagementApi } from '/@/api/goalManagement';
import { AnyAaaaRecord } from 'dns';
export default defineComponent({
	name: 'openAdd',
	components: {
		DailogSearchUser,
		UserSelections,
		RegionsCheckbox,
	},
	setup(props, { emit }) {
		const isShowDialog = ref(false);

		const ruleFormRef = ref<FormInstance>();
		//定义表单
		const ruleForm = ref({
			productionDate: '',
			useDate: '',
			inspectDate: '',
			nextInspectDate: '',
			inspectPeriod: '',
			count: '',
			usePeriod: '',
			departmentId: '',
			principalUserUid: '',
			principalUserName:"",
			status: '',
			classification: '',
			name: '',
			number: '',
			model: '',
			longitude: '',
			latitude: '',
			use: '',
			areaId: null,
			place: '',
			useExplain: '',
		});
		const titles = ref();
		const disabled = ref();
		// 打开弹窗
		const openDialog = (title: string, id: number, type: boolean) => {
			department()
			isShowDialog.value = true;
			titles.value = title;
			disabled.value = type;
			if (title == '查看应急物资代码' || title == '修改应急物资代码') {
				emergencySuppliesApi()
					.seeEmergencySupplies(id)
					.then((res) => {
						if (res.data.code == 200) {
							ruleForm.value = res.data.data;
							userNames(res.data.data.maintainList)
							userNames(res.data.data.inspectList)
						}
					});
			}
		};
		const userNames=(data:AnyAaaaRecord)=>{
			for(let i=0;i<data.length;i++){
				let arr=[]
				for(let s=0;s<data[i].userList.length;s++){
					arr.push(data[i].userList[s].userName)
				}
				
				data[i].userName=arr.toString()
			}
		}
		//日期选择器
		const value1 = ref('');
		// 可选择树
		const treeSelect = ref();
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
		//定义树形下拉框
		const responsibleDepartment = ref();
		const data = ref();
		const propse = {
			label: 'depName',
			children: 'children',
			value: 'depId',
		};
		// 必填项提示
		const rules = reactive<FormRules>({
			name: [
				{
					required: true,
					message: '物资名称不能为空',
					trigger: 'change',
				},
			],
			number: [
				{
					required: true,
					message: '物资编号不能为空',
					trigger: 'change',
				},
			],
			use: [
				{
					required: true,
					message: '物资用途不能为空',
					trigger: 'change',
				},
			],
			model: [
				{
					required: true,
					message: '物资型号不能为空',
					trigger: 'change',
				},
			],
			departmentId: [
				{
					required: true,
					message: '负责部门不能为空',
					trigger: 'change',
				},
			],
			classification: [
				{
					required: true,
					message: '物资分类不能为空',
					trigger: 'change',
				},
			],
			place: [
				{
					required: true,
					message: '存放位置不能为空',
					trigger: 'change',
				},
			],
			count: [
				{
					required: true,
					message: '存储数量不能为空',
					trigger: 'change',
				},
				{ type: 'number', message: '请输入数字类型', trigger: 'change' },
			],
			productionDate: [
				{
					required: true,
					message: '生产日期不能为空',
					trigger: 'blur',
				},
			],
			usePeriod: [
				{
					required: true,
					message: '使用期限不能为空',
					trigger: 'blur',
				},
				{ type: 'number', message: '请输入数字类型', trigger: 'change' },
			],
			status: [
				{
					required: true,
					message: '物资状态不能为空',
					trigger: 'change',
				},
			],
			inspectPeriod: [
				{
					required: true,
					message: '检查周期月不能为空',
					trigger: 'change',
				},
				{ type: 'number', message: '请输入数字类型', trigger: 'change' },
			],
			useDate: [
				{
					required: true,
					message: '投用日期不能为空',
					trigger: 'blur',
				},
			],
			inspectDate: [
				{
					required: true,
					message: '检查日期不能为空',
					trigger: 'blur',
				},
			],
			nextInspectDate: [
				{
					required: true,
					message: '下次检查日期不能为空',
					trigger: 'blur',
				},
			],
			principalUserName:[],
		});
		// 表单提交验证必填项
		const submitForm = async (title: string, formEl: FormInstance | undefined) => {
			if (title == '新建应急物资代码') {
				if (!formEl) return;
				await formEl.validate((valid, fields) => {
					if (valid) {
						isShowDialog.value = false;
						emergencySuppliesApi()
							.addEmergencySupplies(ruleForm.value)
							.then((res) => {
								if (res.data.code == 200) {
									ElMessage({
										showClose: true,
										message: res.data.msg,
										type: 'success',
									});
									emit('myAdd', true);
								} else {
									ElMessage({
										showClose: true,
										message: res.data.msg,
										type: 'error',
									});
									emit('myAdd', true);
								}
								formEl.resetFields();
							});
					} else {
						console.log('error submit!', fields);
					}
				});
			} else if (title == '修改应急物资代码') {
				if (!formEl) return;
				await formEl.validate((valid, fields) => {
					if (valid) {
						isShowDialog.value = false;
						emergencySuppliesApi()
							.editEmergencySupplies(ruleForm.value)
							.then((res) => {
								if (res.data.code == 200) {
									ElMessage({
										showClose: true,
										message: '修改成功',
										type: 'success',
									});
									emit('myAdd', true);
								} else {
									ElMessage({
										showClose: true,
										message: res.data.msg,
										type: 'error',
									});
									emit('myAdd', true);
								}
								formEl.resetFields();
							});
					} else {
						console.log('error submit!', fields);
					}
				});
				formEl.resetFields();
			}
		};
		const resetForm = (formEl: FormInstance | undefined) => {
			isShowDialog.value = false;
			if (!formEl) return;
			formEl.resetFields();
		};
		// 人名
		const Shows = ref();
		const daiInpt = () => {
			Shows.value.openDailog();
		};
		// 选择区域弹窗
		const openRef = ref();
		const regionsDialog = () => {
			openRef.value.openDailog();
		};
		// 打开用户选择弹窗
		const userRef = ref();
		const openUser = () => {
			userRef.value.openDialog();
		};
		const dataList = ref();
		//全屏
		const full = ref(false);
		const toggleFullscreen = () => {
			if (full.value == false) {
				full.value = true;
			} else {
				full.value = false;
			}
		};
		const onUser = (e: any) => {
			ruleForm.value.principalUserUid = e.uid;
			ruleForm.value.principalUserName = e.realName;
		};
		return {
			onUser,
			userNames,
			openDialog,
			isShowDialog,
			responsibleDepartment,
			data,
			Search,
			ruleForm,
			value1,
			treeSelect,
			daiInpt,
			Shows,
			ruleFormRef,
			submitForm,
			rules,
			openUser,
			userRef,
			regionsDialog,
			openRef,
			toggleFullscreen,
			FullScreen,
			full,
			resetForm,
			titles,
			disabled,
			emit,
			dataList,
			propse,
			department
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