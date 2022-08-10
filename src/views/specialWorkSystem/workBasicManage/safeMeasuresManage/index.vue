<template>
	<div class="home-container">
		<div style="height: 100%">
		<el-row class="homeCard">
			<el-col :span="16">
				<div class="grid-content topInfo">
					<el-select v-model="searchType" placeholder="请选择作业类型" style="width: 100%">
						<el-option label="临时用电" value="临时用电"/>
						<el-option label="设备检修" value="设备检修"/>
					</el-select>
					<el-select v-model="checkType" placeholder="请选择检查类型" style="width: 100%">
						<el-option label="临时用电" value="临时用电"/>
						<el-option label="设备检修" value="设备检修"/>
					</el-select>
					<el-input v-model="searchWord" placeholder="输入检查内容"></el-input>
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
						height="calc(100% - 100px)"
						:header-cell-style="{background: '#fafafa'}"
						@selection-change="handleSelectionChange"
				>
					<el-table-column type="selection" width="55" />
					<el-table-column property="jobType" label="作业类型" width="200" sortable/>
					<el-table-column property="type" label="类型" width="180" />
					<el-table-column property="checkType" label="检查类型"/>
					<el-table-column property="checkContent" label="检查内容" sortable/>
					<el-table-column property="judgement" label="参考判断"/>
					<el-table-column property="sort" label="排序" sortable/>
					<el-table-column property="remark" label="备注"/>
					<el-table-column property="updater" label="更新人"/>
					<el-table-column property="updateTime" label="更新时间" sortable/>
					<el-table-column fixed="right" label="操作" align="center" width="250">
						<template #default="scope">
							<el-button link type="primary" size="small" :icon="View" @click="viewRecord(scope.row)">查看</el-button>
							<el-button link type="primary" size="small" :icon="Edit" @click="editRecord(scope.$index ,scope.row)">修改</el-button>
							<el-button link type="danger" size="small" :icon="Delete" @click="deleteRecord(scope.$index)">删除</el-button>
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
		<el-dialog v-model="dialogDetails" title="安全措施">
			<el-form :model="details" label-width="120px">
				<el-form-item label="作业类型">
					<el-input
							v-model="details.jobType"
							readonly
					/>
				</el-form-item>
				<el-form-item label="类型">
					<el-input
							v-model="details.type"
							readonly
					/>
				</el-form-item>
				<el-form-item label="检查类型">
					<el-input
							v-model="details.checkType"
							readonly
					/>
				</el-form-item>
				<el-form-item label="检查内容">
					<el-input
							v-model="details.checkContent"
							type="textarea"
							readonly
					/>
				</el-form-item>
				<el-form-item label="参考判断">
					<el-input v-model="details.judgement" readonly/>
				</el-form-item>
				<el-form-item label="排序">
					<el-input v-model="details.sort" readonly/>
				</el-form-item>
				<el-form-item label="备注">
					<el-input v-model="details.remark" type="textarea" readonly/>
				</el-form-item>
				<el-form-item label="更新人">
					<el-input v-model="details.updater" readonly/>
				</el-form-item>
				<el-form-item label="更新时间">
					<el-input v-model="details.updateTime" readonly/>
				</el-form-item>
				<el-form-item>
					<el-button type="primary" @click="dialogDetails = false" size="default">确认</el-button>
				</el-form-item>
			</el-form>
		</el-dialog>
		<el-dialog v-model="dialogAddRecord" title="安全措施编辑" @close="closeAdd">
			<el-form :model="addRecord" label-width="120px" ref="addRef" :rules="addRules">
				<el-form-item label="作业类型" prop="jobType">
					<el-select v-model="addRecord.jobType">
						<el-option label="动火作业" value="动火作业" />
						<el-option label="动土作业" value="动土作业" />
					</el-select>
				</el-form-item>
				<el-form-item label="类型" prop="type">
					<el-select v-model="addRecord.type">
						<el-option label="施工单位负责检查项" value="施工单位负责检查项" />
						<el-option label="施工单位不负责检查项" value="施工单位不负责检查项" />
					</el-select>
				</el-form-item>
				<el-form-item label="检查类型" prop="checkType">
					<el-select v-model="addRecord.checkType">
						<el-option label="判断" value="判断" />
						<el-option label="填空" value="填空" />
					</el-select>
				</el-form-item>
				<el-form-item label="检查内容" prop="checkContent">
					<el-input
							v-model="addRecord.checkContent"
							type="textarea"
					>
					</el-input>
				</el-form-item>
				<el-form-item label="参考判断" prop="judgement">
					<el-radio-group v-model="addRecord.judgement">
						<el-radio label="Y" size="large">Y</el-radio>
						<el-radio label="N" size="large">N</el-radio>
					</el-radio-group>
				</el-form-item>
				<el-form-item label="排序值" prop="sort">
					<el-input-number v-model="addRecord.sort" :min="1" :max="100" @change="handleChange" />
				</el-form-item>
				<el-form-item label="备注">
					<el-input v-model="addRecord.remark" type="textarea"/>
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
	import { Edit, View, Plus, Delete, Refresh, Search, Upload } from '@element-plus/icons-vue'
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
			const handleSizeChange = (val: number) => {
				console.log(`${val} items per page`)
			}
			const handleCurrentChange = (val: number) => {
				console.log(`current page: ${val}`)
			}
			const tableData = reactive(
					[
					{
						jobType: '动火作业',
						type: '施工单位负责检查项',
						checkType: '判断',
						checkContent: '断开与动火设备相连接的所有管线',
						judgement: 'Y',
						sort: '2',
						remark: '666',
						updater: 'admin',
						updateTime: '2021-04-22 15:21:31'
					},
					{
						jobType: '动火作业',
						type: '施工单位负责检查项',
						checkType: '填空',
						checkContent: '动火点周围易燃物已清除',
						judgement: 'N',
						sort: '4',
						remark: '666',
						updater: 'admin',
						updateTime: '2021-04-22 15:21:31'
					}
				]
			)
			const addRef = ref<FormInstance>()
			const timeForm = {
				hour12: false,
				year: 'numeric',
				month: '2-digit',
				day: '2-digit',
				hour: '2-digit',
				minute: '2-digit',
				second: '2-digit'
			}
			const addRules = reactive<FormRules>({
				jobType:[{required: true, message: '该内容不能为空',trigger:'blur'}],
				type:[{required: true, message: '该内容不能为空',trigger:'blur'}],
				checkType:[{required: true, message: '该内容不能为空',trigger:'blur'}],
				checkContent:[{required: true, message: '该内容不能为空',trigger:'blur'}],
				judgement:[{required: true, message: '该内容不能为空',trigger:'blur'}],
				sort:[{required: true, message: '该内容不能为空',trigger:'blur'}]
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
							addRecord.value.updateTime = new Date().toLocaleString('zh', timeForm).replace(/\//g,'-')
							tableData.unshift(addRecord.value)
						}else{
							addRecord.value.updateTime = new Date().toLocaleString('zh', timeForm).replace(/\//g,'-')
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
		height: calc(100vh - 114px);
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
				height: calc(100% - 100px);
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
