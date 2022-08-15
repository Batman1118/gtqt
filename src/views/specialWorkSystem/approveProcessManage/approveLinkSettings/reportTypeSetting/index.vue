<template>
	<div class="home-container">
		<div style="height: 100%">
		<div class="homeCard">
			<div class="main-card">
				<el-row class="cardTop">
					<el-col :span="12" class="mainCardBtn">
						<el-button type="primary" size="default" @click="addReport">新建上报类型</el-button>
					</el-col>
				</el-row>
				<el-table ref="multipleTableRef"
						  :data="tableData"
						  style="width: 100%"
						  height="calc(100% - 100px)"
						  :header-cell-style="{background: '#fafafa'}"
						  @selection-change="handleSelectionChange">
					<el-table-column type="index" label="标识" width="100"/>
					<el-table-column prop="type" label="上报数据类型名称" width="180" />
					<el-table-column prop="founder" label="创建人"/>
					<el-table-column prop="createTime" label="创建时间" width="180" />
					<el-table-column prop="editor" label="最新编辑人" width="180" />
					<el-table-column prop="editeTime" label="最新编辑时间" />
					<el-table-column fixed="right" label="操作" align="center" width="180">
						<template #default="scope">
							<el-button link type="primary" size="small" :icon="Edit" @click="editeRow(scope.$index,scope.row)">编辑</el-button>
							<el-button link type="danger" size="small" :icon="Delete" @click="deleteRow(scope.$index)">删除</el-button>
						</template>
					</el-table-column>
				</el-table>
				<div class="pageBtn">
					<el-pagination
							v-model:currentPage="currentPage"
							v-model:page-size="pageSize"
							:page-sizes="[10, 15]"
							small=false
							background
							layout="total, sizes, prev, pager, next, jumper"
							:total="100"
							@size-change="handleSizeChange"
							@current-change="handleCurrentChange"
					/>
				</div>
			</div>
		</div>
		</div>
		<el-dialog v-model="dialogAddForm" title="新建上报类型" @close="dialogColse">
			<el-form :model="reportForm" label-width="120px" ref="ruleFormRef" :rules="addRules">
				<el-form-item label="上报数据类型" prop="type">
					<el-select v-model="reportForm.type" placeholder="选择上报数据类型">
						<el-option label="上报审批意见" value="上报审批意见" />
						<el-option label="上报气体监测数据" value="上报气体监测数据" />
						<el-option label="上报安全措施确认" value="上报安全措施确认" />
					</el-select>
				</el-form-item>
				<el-form-item label="创建人">
					<el-select v-model="reportForm.founder" property="founder" placeholder="选择创建人">
						<el-option label="创建人1" value="创建人1" />
						<el-option label="创建人2" value="创建人2" />
					</el-select>
				</el-form-item>
				<el-form-item label="最新编辑人" prop="editor">
					<el-input v-model="reportForm.editor" />
				</el-form-item>
				<el-form-item>
					<el-button type="primary" @click="onSubmitAddForm(ruleFormRef)" size="default" v-throttle>确认</el-button>
					<el-button size="default" @click="dialogAddForm = false">取消</el-button>
				</el-form-item>
			</el-form>
		</el-dialog>
	</div>
</template>

<script lang="ts">
	import { toRefs, reactive, defineComponent, ref } from 'vue';
	import { storeToRefs } from 'pinia';
	import { initBackEndControlRoutes } from '/@/router/backEnd';
	import {useUserInfo} from "/@/stores/userInfo";
	import { Session } from '/@/utils/storage';
	import { Edit, Delete } from '@element-plus/icons-vue'
	import { FormInstance, FormRules } from 'element-plus'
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
	interface User {
		type: string,
		founder: string,
		editor: string
	}
	export default defineComponent({
		name: 'reportTypeSetting',
		setup() {
			const userInfo = useUserInfo()
			const { userInfos } = storeToRefs(userInfo);
			const state  = reactive<stateType>({});
			const tableData =reactive([
				{
					type: '上报审批意见',
					founder: '',
					createTime: '',
					editor: '',
					editeTime: ''
				},
				{
					type: '上报气体检测数据',
					founder: '',
					createTime: '',
					editor: '',
					editeTime: ''
				},
				{
					type: '上报安全措施确认',
					founder: '',
					createTime: '',
					editor: '',
					editeTime: ''
				}
			])
			const dialogAddForm = ref(false);

			// 判断新增修改参数
			const rowIndex = ref(-1)

			const reportForm = ref({
				type: '',
				founder: '',
				createTime: '',
				editor: '',
				editeTime: ''
			})

			// 时间格式化
			const timeForm = {
				hour12: false,
				year: 'numeric',
				month: '2-digit',
				day: '2-digit',
				hour: '2-digit',
				minute: '2-digit',
				second: '2-digit'
			}

			// 新增记录
			const addReport = ()=>{
				dialogAddForm.value = true
			};

			const ruleFormRef = ref<FormInstance>()
			const addRules = reactive<FormRules>({
				type:[{required: true, message: '该内容不能为空',trigger:'blur'}],
				founder:[{required: true, message: '该内容不能为空',trigger:'blur'}],
				editor:[{required: true, message: '该内容不能为空',trigger:'blur'}]
			})

			// 新增修改记录确认
			const onSubmitAddForm = async (formEl: FormInstance | undefined) => {
				if (!formEl) return
				await formEl.validate((valid, fields) => {
					if (valid) {
						if(rowIndex.value == -1){
							reportForm.value.createTime = new Date().toLocaleString('zh', timeForm).replace(/\//g,'-')
							reportForm.value.editeTime = new Date().toLocaleString('zh', timeForm).replace(/\//g,'-')
							tableData.unshift(reportForm.value)
						}else{
							reportForm.value.editeTime = new Date().toLocaleString('zh', timeForm).replace(/\//g,'-')
							tableData[rowIndex.value] = reportForm.value
						}
						dialogAddForm.value = false
					} else {
						console.log('error submit!', fields)
					}
				})
			}

			// 修改记录
			const editeRow = (index: number, row: User) =>{
				dialogAddForm.value = true
				rowIndex.value = index
				reportForm.value = JSON.parse(JSON.stringify(row))
			}

			// 删除记录
			const deleteRow = (index)=>{
				tableData.splice( index,1)
			}

			// 弹窗关闭数据初始化
			const dialogColse = () =>{
				reportForm.value = {
					type: '',
					founder: '',
					createTime: '',
					editor: '',
					editeTime: ''
				}
				rowIndex.value = -1
			}
			// 折线图
			const renderMenu = async (value: string) => {
				Session.set('projectId',value)
				userInfos.value.projectId = value
				await initBackEndControlRoutes();
			};
			return {
				renderMenu,
				tableData,
				dialogAddForm,
				reportForm,
				ruleFormRef,
				addRules,
				timeForm,
				dialogColse,
				editeRow,
				deleteRow,
				addReport,
				onSubmitAddForm,
				...toRefs(state),
			};
		},
	});
</script>

<style scoped lang="scss">
	$homeNavLengh: 8;
	.home-container {
		height: calc(100vh - 144px);
		box-sizing: border-box;
		overflow: hidden;

		.homeCard{
			width: 100%;
			padding: 20px;
			box-sizing: border-box;
			background: #fff;
			border-radius: 4px;

			.main-card{
				width: 100%;
				height: 100%;
				.cardTop{
					display: flex;
					align-items: center;
					justify-content: space-between;
					margin-bottom: 20px;
					.mainCardBtn{
						margin: 0;
					}
				}
				.pageBtn{
					height: 60px;
					display: flex;
					align-items: center;
					justify-content: right;

					.demo-pagination-block + .demo-pagination-block {
						margin-top: 10px;
					}
					.demo-pagination-block .demonstration {
						margin-bottom: 16px;
					}
				}
			}

			&:last-of-type{
				height: 100%;
			}

		}
		.el-row{
			display: flex;
			align-items: center;
			margin-bottom: 20px;
			&:last-child {
				margin-bottom: 0;
			}
			.grid-content{
				align-items: center;
				min-height: 36px;
			}

			.topInfo {
				display: flex;
				align-items: center;
				font-size: 16px;
				font-weight: bold;

				&>div{
					white-space: nowrap;
					margin-right: 20px;
				}
			}
		}
	}
</style>
