<template>
	<div class="comp-container">
		<el-form :model="hwForm" label-width="150px" :rules="hwRules" ref="hwRef">
			<div class="homeCard">
				<el-row>
					<el-col :span="8">
						<el-form-item label="申请部门" prop="hwDepartment">
							<el-select v-model="hwForm.hwDepartment" placeholder="请选择部门">
								<el-option label="机修班" value="机修班" />
								<el-option label="火工班" value="火工班" />
							</el-select>
						</el-form-item>
					</el-col>
					<el-col :span="8">
						<el-form-item label="申请人" prop="hwApplyName">
							<el-input
									v-model="hwForm.hwApplyName"
									placeholder="请输入"
									class="input-with-select"
							>
								<template #append>
									<el-button :icon="Search" />
								</template>
							</el-input>
						</el-form-item>
					</el-col>
				</el-row>
				<el-row>
					<el-col :span="8">
						<el-form-item label="作业等级" prop="hwLevel">
							<el-select v-model="hwForm.hwLevel" placeholder="请选择">
								<el-option label="一" value="一" />
								<el-option label="二" value="二" />
							</el-select>
						</el-form-item>
					</el-col>
					<el-col :span="8">
						<el-form-item label="作业高度" prop="hwHeight">
							<el-input
									v-model="hwForm.hwHeight"
									placeholder="请输入"
									class="input-with-select"
							/>
						</el-form-item>
					</el-col>
				</el-row>
			</div>
		</el-form>
	</div>
</template>

<script lang="ts">
	import { toRefs, reactive, defineComponent, ref } from 'vue';
	import { storeToRefs } from 'pinia';
	import { initBackEndControlRoutes } from '/@/router/backEnd';
	import {useUserInfo} from "/@/stores/userInfo";
	import { Session } from '/@/utils/storage';
	import { Search } from '@element-plus/icons-vue'
	import type { FormInstance, FormRules } from 'element-plus'
	let global: any = {
		homeChartOne: null,
		homeChartTwo: null,
		homeCharThree: null,
		dispose: [null, '', undefined],
	};

	interface stateType {
		homeOne: Array <type>
	}
	interface type {

	}
	export default defineComponent({
		name: 'highWorkForm',
		props:{
			hwForm: Object
		},
		setup(props) {
			const userInfo = useUserInfo()
			const { userInfos } = storeToRefs(userInfo);
			const state  = reactive<stateType>({});
			const hwForm1 = reactive(props.hwForm)
			const hwRef = ref<FormInstance>()
			const hwRules = reactive<FormRules>({
				hwDepartment:[{required: true,message: '此处不可为空',trigger: 'blur'}],
				hwApplyName:[{required: true,message: '此处不可为空',trigger: 'blur'}],
				hwLevel: [{required: true,message: '此处不可为空',trigger: 'blur'}],
				hwHeight: [{required: true,message: '此处不可为空',trigger: 'blur'}]
			})
			const validateForm = async () => {
				let flag = null
				await hwRef.value.validate(valid=>{
					if(valid){
						flag = true
					}else{
						flag = false
					}
				})
				return flag
			}
			// 折线图
			const renderMenu = async (value: string) => {
				Session.set('projectId',value)
				userInfos.value.projectId = value
				await initBackEndControlRoutes();
			};
			return {
				renderMenu,
				hwForm1,
				hwRef,
				hwRules,
				validateForm,
				...toRefs(state),
			};
		},
	});
</script>

<style scoped lang="scss">
	.comp-container {
		height: 100%;
		overflow: hidden;
		.homeCard{
			width: 100%;
			padding: 20px;
			background: #fff;
			border-radius: 4px;
			margin-bottom: 20px;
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
		.submitBtn{
			display: flex;
			justify-content: center;
		}
	}
</style>
