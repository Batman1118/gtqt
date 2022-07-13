<template>
	<div class="comp-container">
		<el-form :model="bpForm" label-width="180px" :rules="bpFormRules" ref="bpRef">
			<div class="homeCard">
				<el-row>
					<el-col :span="8">
						<el-form-item label="申请部门" prop="bpDepartment">
							<el-select v-model="bpForm.bpDepartment" placeholder="请选择部门">
								<el-option label="机修班" value="机修班" />
								<el-option label="火工班" value="火工班" />
							</el-select>
						</el-form-item>
					</el-col>
					<el-col :span="8">
						<el-form-item label="申请人" prop="bpApplyName">
							<el-input
								v-model="bpForm.bpApplyName"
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
					<el-col :span="24">
						<el-form-item label="设备管道名称" prop="bpTubeName">
							<el-input
								v-model="bpForm.bpTubeName"
								placeholder="请输入"
								class="input-with-select"
							/>
						</el-form-item>
					</el-col>
				</el-row>
				<el-row>
					<el-col :span="24">
						<el-form-item label="主要介质" prop="bpMainMatter">
							<el-input
								v-model="bpForm.bpMainMatter"
								placeholder="请输入"
								class="input-with-select"
							/>
						</el-form-item>
					</el-col>
				</el-row>
				<el-row>
					<el-col :span="8">
						<el-form-item label="温度" prop="bpTemperature">
							<el-input
								v-model="bpForm.bpTemperature"
								placeholder="请输入"
								class="input-with-select"
							/>
						</el-form-item>
					</el-col>
					<el-col :span="8">
						<el-form-item label="压力" prop="bpPressure">
							<el-input
								v-model="bpForm.bpPressure"
								placeholder="请输入"
								class="input-with-select"
							/>
						</el-form-item>
					</el-col>
				</el-row>
				<el-row>
					<el-col :span="24">
						<el-form-item label="盲板材质" prop="bpMaterial">
							<el-input
								v-model="bpForm.bpMaterial"
								placeholder="请输入"
								class="input-with-select"
							/>
						</el-form-item>
					</el-col>
				</el-row>
				<el-row>
					<el-col :span="24">
						<el-form-item label="盲板规格" prop="bpFormat">
							<el-input
								v-model="bpForm.bpFormat"
								placeholder="请输入"
								class="input-with-select"
							/>
						</el-form-item>
					</el-col>
				</el-row>
				<el-row>
					<el-col :span="24">
						<el-form-item label="盲板编号" prop="bpNum">
							<el-input
								v-model="bpForm.bpNum"
								placeholder="请输入"
								class="input-with-select"
							/>
						</el-form-item>
					</el-col>
				</el-row>
				<el-row>
					<el-col :span="24">
						<el-form-item label="盲板位置" prop="bpLocation">
							<el-input
								v-model="bpForm.bpLocation"
								placeholder="请输入"
								class="input-with-select"
								type="textarea"
							/>
						</el-form-item>
					</el-col>
				</el-row>
				<el-row>
					<el-col :span="24">
						<el-form-item label="盲板位置图">
							<el-upload
								v-model:file-list="bpForm.picList"
								class="upload-demo"
								action="https://run.mocky.io/v3/9d059bf9-4660-45f2-925d-ce80ad6c4d15"
								multiple
								:on-preview="handlePreview"
								:on-remove="handleRemove"
								:before-remove="beforeRemove"
								:limit="3"
								:on-exceed="handleExceed"
							>
								<el-button type="primary">上传附件</el-button>
								<template #tip>
									<div class="el-upload__tip">
										jpg/png 文件大小须在500k以内.
									</div>
								</template>
							</el-upload>
						</el-form-item>
					</el-col>
				</el-row>
				<el-row>
					<el-col :span="24">
						<el-form-item label="装盲板负责人" prop="bpPrincipals">
							<el-select v-model="bpForm.bpPrincipals" placeholder="请选择" multiple>
								<el-option label="负责人一" value="负责人一" />
								<el-option label="负责人二" value="负责人二" />
							</el-select>
						</el-form-item>
					</el-col>
				</el-row>
				<el-row>
					<el-col :span="24">
						<el-form-item label="装盲板时间" prop="bpInstallTime">
						<el-date-picker
							v-model="bpForm.bpInstallTime"
							type="datetime"
							placeholder="请选择"
						/>
						</el-form-item>
					</el-col>
				</el-row>
				<el-row>
					<el-col :span="24">
						<el-form-item label="拆盲板负责人" prop="bpDePrincipals">
							<el-select v-model="bpForm.bpDePrincipals" placeholder="请选择" multiple>
								<el-option label="负责人一" value="负责人一" />
								<el-option label="负责人二" value="负责人二" />
							</el-select>
						</el-form-item>
					</el-col>
				</el-row>
				<el-row>
					<el-col :span="24">
						<el-form-item label="拆盲板时间" prop="bpUninstallTime">
							<el-date-picker
									v-model="bpForm.bpUninstallTime"
									type="datetime"
									placeholder="请选择"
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
	import { ElMessage, ElMessageBox } from 'element-plus'
	import type { FormInstance, FormRules, UploadProps, UploadUserFile } from 'element-plus'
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
		name: 'blindPanelForm',
		props: {
			bpForm: Object,
		},
		setup(props) {
			const userInfo = useUserInfo()
			const { userInfos } = storeToRefs(userInfo);
			const state  = reactive<stateType>({});
			const bpForm1 = reactive(props.bpForm)
			// const bpForm = reactive({
			// 	bpDepartment: '',
			// 	bpApplyName: '',
			// 	bpTubeName: '',
			// 	bpMainMatter: '',
			// 	bpTemperature: '',
			// 	bpPressure: '',
			// 	bpMaterial: '',
			// 	bpFormat: '',
			// 	bpNum: '',
			// 	bpLocation: '',
			// 	fileList: [],
			// 	bpPrincipals: [],
			// 	bpInstallTime: '',
			// 	bpDePrincipals: [],
			// 	bpUninstallTime: ''
			// })
			const bpRef = ref<FormInstance>()
			const bpFormRules = reactive<FormRules>({
				bpDepartment:[{required: true,message: '此处不可为空'}],
				bpApplyName:[{required: true,message: '此处不可为空'}],
				bpTubeName: [{required: true,message: '此处不可为空'}],
				bpMainMatter: [{required: true,message: '此处不可为空'}],
				bpTemperature: [{required: true,message: '此处不可为空'}],
				bpPressure: [{required: true,message: '此处不可为空'}],
				bpMaterial: [{required: true,message: '此处不可为空'}],
				bpFormat: [{required: true,message: '此处不可为空'}],
				bpNum: [{required: true,message: '此处不可为空'}],
				bpLocation: [{required: true,message: '此处不可为空'}],
				bpPrincipals: [{type: 'array',required: true,message: '此处不可为空',trigger:'blur'}],
				bpInstallTime: [{required: true,message: '此处不可为空'}],
				bpDePrincipals: [{type: 'array',required: true,message: '此处不可为空',trigger:'blur'}],
				bpUninstallTime: [{required: true,message: '此处不可为空'}]
			})
			const fileList = ref<UploadUserFile[]>([
				{
					name: 'element-plus-logo.svg',
					url: 'https://element-plus.org/images/element-plus-logo.svg',
				}
			])

			const handleRemove: UploadProps['onRemove'] = (file, uploadFiles) => {
				console.log(file, uploadFiles)
			}

			const handlePreview: UploadProps['onPreview'] = (uploadFile) => {
				console.log(uploadFile)
			}

			const handleExceed: UploadProps['onExceed'] = (files, uploadFiles) => {
				ElMessage.warning(
						// `The limit is 3, you selected ${files.length} files this time, add up to ${
						// 		files.length + uploadFiles.length
						// } totally`
						'文件总数超出限制'
				)
			}

			const beforeRemove: UploadProps['beforeRemove'] = (uploadFile, uploadFiles) => {
				return ElMessageBox.confirm(
						`取消上传 ${uploadFile.name} ?`
				).then(
						() => true,
						() => false
				)
			}

			const validateForm = async () => {
				let flag = null
				await bpRef.value.validate(valid=>{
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
				bpForm1,
				bpFormRules,
				bpRef,
				fileList,
				Search,
				validateForm,
				handleRemove,
				handlePreview,
				handleExceed,
				beforeRemove,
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
