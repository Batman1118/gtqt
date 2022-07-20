<template>
	<div class="home-container">
		<el-scrollbar height="100%">
		<el-row class="homeCard">
			<el-col :span="8">
				<div class="grid-content topInfo">
					<el-input v-model="searchWord" placeholder="排班名称"></el-input>
					<el-button type="primary">查询</el-button>
					<el-button plain>重置</el-button>
				</div>
			</el-col>
		</el-row>
		<div class="homeCard">
			<div class="main-card">
				<el-row class="cardTop">
					<el-col :span="12" class="mainCardBtn">
						<el-button type="primary" :icon="Plus" size="default" @click="dialogAddRecord=true">新建</el-button>
<!--						<el-button type="warning" :icon="Edit" size="default" plain>修改</el-button>-->
						<el-button type="danger" :icon="Delete" size="default" plain>删除</el-button>
					</el-col>
					<el-button type="primary" :icon="Refresh" size="default"/>
				</el-row>
				<el-table
						ref="multipleTableRef"
						:data="tableData"
						style="width: 100%"
						:header-cell-style="{background: '#fafafa'}"
						@selection-change="handleSelectionChange"
				>
					<el-table-column type="selection" width="55" />
					<el-table-column property="schedName" label="排班名称"/>
					<el-table-column property="schedPlan" label="排班方案"/>
					<el-table-column property="restType" label="休息类型"/>
					<el-table-column property="team" label="班组"/>
					<el-table-column property="startTime" label="排班开始时间"/>
					<el-table-column property="endTime" label="排班结束时间"/>
					<el-table-column fixed="right" label="操作" align="center" width="250">
						<template #default="scope">
							<el-button link type="primary" size="small" :icon="View" @click="viewRecord(scope.row)">查看</el-button>
							<el-button link type="primary" size="small" :icon="Edit" @click="editRecord(scope.$index ,scope.row)">修改</el-button>
							<el-button link type="danger" size="small" :icon="Delete" @click="deleteRecord(scope.$index)">删除</el-button>
						</template>
					</el-table-column>
				</el-table>
			</div>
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
		</el-scrollbar>
		<el-dialog v-model="dialogDetails" title="人员排班">
			<el-form :model="details" label-width="120px">
				<el-form-item label="排班名称">
					<el-input
							v-model="details.schedName"
							readonly
					/>
				</el-form-item>
				<el-form-item label="排班方案">
					<el-input v-model="details.schedPlan" readonly/>
				</el-form-item>
				<el-form-item label="休息类型">
					<el-input v-model="details.restType" type="textarea" readonly/>
				</el-form-item>
				<el-form-item label="班组选择">
					<el-input v-model="details.team" readonly/>
				</el-form-item>
				<el-form-item label="排班开始时间">
					<el-input v-model="details.startTime" readonly/>
				</el-form-item>
				<el-form-item label="排班结束时间">
					<el-input v-model="details.endTime" readonly/>
				</el-form-item>
				<el-form-item>
					<el-button type="primary" @click="dialogDetails = false" size="default">确认</el-button>
				</el-form-item>
			</el-form>
		</el-dialog>
		<el-dialog v-model="dialogAddRecord" title="人员排班编辑" @close="closeAdd">
			<el-form :model="addRecord" label-width="120px" ref="addRef" :rules="addRules">
				<el-form-item label="排班名称" prop="schedName">
					<el-input
							v-model="addRecord.schedName"
					>
					</el-input>
				</el-form-item>
				<el-form-item label="排班方案" prop="schedPlan">
					<el-select v-model="addRecord.schedPlan">
						<el-option label="三班三倒" value="三班三倒" />
						<el-option label="常白班" value="常白班" />
					</el-select>
				</el-form-item>
				<el-form-item label="休息类型" prop="restType">
					<el-select v-model="addRecord.restType" multiple>
						<el-option label="每周公休假日" value="每周公休假日" />
						<el-option label="自定义/每月" value="自定义/每月" />
					</el-select>
				</el-form-item>
				<el-form-item label="班组选择" prop="team">
					<el-select v-model="addRecord.team">
						<el-option label="A车间班组" value="A车间班组" />
						<el-option label="B车间班组" value="B车间班组" />
					</el-select>
				</el-form-item>
				<el-form-item label="排班时间段" prop="timeRange">
					<el-date-picker
						v-model="addRecord.timeRange"
						format="YYYY-MM-DD"
						value-format="YYYY-MM-DD"
						type="daterange"
						range-separator="至"
						start-placeholder="开始时间"
						end-placeholder="结束时间"
						size="large"
					/>
				</el-form-item>
				<el-form-item>
					<el-button type="warning" @click="dialogAddRecord = false" size="default" plain>取消</el-button>
					<el-button type="primary" @click="confirmAddRecord(addRef)" size="default">确认</el-button>
				</el-form-item>
			</el-form>
		</el-dialog>
		<el-dialog v-model="deleteDialog" title="提示" width="30%" center @close="indexClear">
			<span>您确定要删除该条记录吗？</span>
			<template #footer>
		  <span class="dialog-footer">
			  <el-button @click="deleteDialog = false" size="default">取消</el-button>
			<el-button type="primary" @click="conFirmDelete" size="default">确认</el-button>
		  </span>
			</template>
		</el-dialog>
	</div>
</template>

<script lang="ts" setup>
	import { toRefs, reactive, ref } from 'vue';
	import { storeToRefs } from 'pinia';
	import { initBackEndControlRoutes } from '/@/router/backEnd';
	import {useUserInfo} from "/@/stores/userInfo";
	import { Session } from '/@/utils/storage';
	import { Edit, View, Plus, Delete, Refresh, Search, Download } from '@element-plus/icons-vue'
	import { ElTable } from 'element-plus'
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
	// export default defineComponent({
	// 	name: 'workCheckinRecord',
	// 	setup() {
			const userInfo = useUserInfo()
			const { userInfos } = storeToRefs(userInfo);
			const state  = reactive<stateType>({});
			const currentPage = ref(1)
			const pageSize = ref(10)
			const chosenIndex = ref(-1)
			const casProps = {
				expandTrigger: 'hover',
				multiple: true,
				emitPath: false,
				checkStrictly: false
			}
			const handleSizeChange = (val: number) => {
				console.log(`${val} items per page`)
			}
			const handleCurrentChange = (val: number) => {
				console.log(`current page: ${val}`)
			}
			const tableData = reactive(
					[
					{
						schedName: 'A车间三班三倒',
						schedPlan: '三班三倒',
						restType: ['每周公休假日'],
						team: 'A车间班组',
						startTime: '2022-07-14',
						endTime: '2022-07-16'
					},
					{
						schedName: 'B车间常白班',
						schedPlan: '常白班',
						restType: ['自定义休息日/每周'],
						team: 'B车间班组',
						startTime: '2022-07-16',
						endTime: '2022-07-20'
					},
				]
			)
			const addRef = ref<FormInstance>()
			const addRules = reactive<FormRules>({
				schedName:[{required: true, message: '该内容不能为空',trigger:'blur'}],
				schedPlan:[{required: true, message: '该内容不能为空',trigger:'blur'}],
				restType:[{required: true, message: '该内容不能为空',trigger:'blur'}],
				team:[{required: true, message: '该内容不能为空',trigger:'blur'}],
				timeRange:[{required: true, message: '该内容不能为空',trigger:'blur'}]
			})
			const dialogDetails = ref(false)
			const dialogAddRecord = ref(false)
			const deleteDialog = ref(false)
			const addRecord = ref({})
			const details = ref({})
			const viewRecord = (row) =>{
				details.value = JSON.parse(JSON.stringify(row))
				dialogDetails.value = true
			}
			const deleteRecord = (index) =>{
				chosenIndex.value = index
				deleteDialog.value = true
			}
			const conFirmDelete = ()=> {
				tableData.splice(chosenIndex.value,1)
				deleteDialog.value = false
			}
			const confirmAddRecord = async (formEl: FormInstance | undefined) =>{
				if (!formEl) return
				await formEl.validate((valid, fields) => {
					if (valid) {
						if(chosenIndex.value == -1){
							addRecord.value.startTime = JSON.parse(JSON.stringify(addRecord.value.timeRange))[0]
							addRecord.value.endTime = JSON.parse(JSON.stringify(addRecord.value.timeRange))[1]
							tableData.push(addRecord.value)
						}else{
							addRecord.value.startTime =  JSON.parse(JSON.stringify(addRecord.value.timeRange))[0]
							addRecord.value.endTimeTime =  JSON.parse(JSON.stringify(addRecord.value.timeRange))[1]
							tableData[chosenIndex.value] = addRecord.value
						}
						dialogAddRecord.value =false
					} else {
						console.log('error submit!', fields)
					}
				})

			}
			const closeAdd =()=>{
				addRecord.value={}
				chosenIndex.value = -1
			}
			const indexClear = ()=>{
				chosenIndex.value = -1
			}
			const editRecord =(index, row)=>{
				dialogAddRecord.value = true
				chosenIndex.value = index
				addRecord.value = JSON.parse(JSON.stringify(row))
				addRecord.value.timeRange= [addRecord.value.startTime,addRecord.value.endTime]
			}
			// 折线图
			const renderMenu = async (value: string) => {
				Session.set('projectId',value)
				userInfos.value.projectId = value
				await initBackEndControlRoutes();
			};
			// return {
			// 	renderMenu,
			// 	multipleTableRef,
			// 	tableData,
			// 	currentPage,
			// 	pageSize,
			// 	dialogDetails,
			// 	details,
			// 	deleteDialog,
			// 	dialogAddRecord,
			// 	viewRecord,
			// 	deleteRecord,
			// 	handleSizeChange,
			// 	handleCurrentChange,
			// 	Plus,
			// 	Edit,
			// 	Delete,
			// 	Search,
			// 	Download,
			// 	handleSelectionChange,
			// 	Refresh,
			// 	...toRefs(state),
			// };
	// 	},
	// });
</script>

<style scoped lang="scss">
	$homeNavLengh: 8;
	.home-container {
		height: 100%;
		overflow: hidden;
		padding: 20px;
		.homeCard{
			width: 100%;
			padding: 20px;
			background: #fff;
			border-radius: 4px;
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
		.mainPages{
			height: 100%;
			display: flex;
			flex-direction: column;
			justify-content: space-between;
		}
		.main-card{
			width: 100%;
			.cardTop{
				display: flex;
				align-items: center;
				justify-content: space-between;
				margin-bottom: 20px;
				.mainCardBtn{
					margin: 0;
				}
			}
		}
		.pageBtn{
			display: flex;
			align-items: center;
			justify-content: right;
			margin-top: 20px;

			.demo-pagination-block + .demo-pagination-block {
				margin-top: 10px;
			}
			.demo-pagination-block .demonstration {
				margin-bottom: 16px;
			}
		}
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
</style>
