<template>
	<div class="comp-container">
		<el-form :model="hlForm" label-width="180px" :rules="hlFormRules" ref="hlRef">
			<div class="homeCard">
				<el-row>
					<el-col :span="8">
						<el-form-item label="申请部门" prop="hlDepartment">
							<el-select v-model="hlForm.hlDepartment" placeholder="请选择部门">
								<el-option label="机修班" value="机修班" />
								<el-option label="火工班" value="火工班" />
							</el-select>
						</el-form-item>
					</el-col>
					<el-col :span="8">
						<el-form-item label="申请人" prop="hlApplyName">
							<el-input
									v-model="hlForm.hlApplyName"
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
						<el-form-item label="作业等级" prop="hlLevel">
							<el-select v-model="hlForm.hlLevel" placeholder="请选择等级">
								<el-option label="等级一" value="等级一" />
								<el-option label="等级二" value="等级二" />
							</el-select>
						</el-form-item>
					</el-col>
					<el-col :span="8">
						<el-form-item label="起吊重物质量" prop="hlWeight">
							<el-input
									v-model="hlForm.hlWeight"
									placeholder="请输入"
									class="input-with-select"
							/>
						</el-form-item>
					</el-col>
				</el-row>
				<el-row>
					<el-col :span="24">
						<el-form-item label="吊装工具名称" prop="hlToolsName">
							<el-input
									v-model="hlForm.hlToolsName"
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
		name: 'hangLoadForm',
		props: {
			hlForm: Object
		},
		setup(props) {
			const userInfo = useUserInfo()
			const { userInfos } = storeToRefs(userInfo);
			const state  = reactive<stateType>({});
			const hlForm1 = reactive(props.hlForm)
			const hlRef = ref<FormInstance>()
			const hlFormRules = reactive<FormRules>({
				hlDepartment:[{required: true,message: '此处不可为空',trigger: 'blur'}],
				hlApplyName:[{required: true,message: '此处不可为空',trigger: 'blur'}],
				hlLevel: [{required: true,message: '此处不可为空',trigger: 'blur'}],
				hlWeight: [{required: true,message: '此处不可为空',trigger: 'blur'}],
				hlToolsName: [{required: true,message: '此处不可为空',trigger: 'blur'}]
			})
			const validateForm = async () => {
				let flag = null
				await hlRef.value.validate(valid=>{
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
				hlForm1,
				hlFormRules,
				hlRef,
				validateForm,
				...toRefs(state),
			};
		},
	});
</script>

<style scoped lang="scss">
	.home-container {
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
