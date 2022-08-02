<template>
	<div class="home-container">
		<div style="height: 100%">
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
					<el-table-column type="index" label="编号" width="80"/>
					<el-table-column property="month" label="所属月份"/>
					<el-table-column property="level" label="事故类型"/>
					<el-table-column property="amount" label="事故起数(起)"/>
					<el-table-column property="death" label="死亡人数(人)"/>
					<el-table-column property="injury" label="重伤人数(人)"/>
					<el-table-column property="wound" label="轻伤人数(人)"/>
					<el-table-column property="cost" label="直接经济损失(万)"/>
					<el-table-column property="updateTime" label="提交时间"/>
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
		<el-dialog v-model="dialogDetails" title="查看详情">
			<el-form :model="details" label-width="120px">
				<el-form-item label="所属月份">
					<el-input
							v-model="details.month"
							readonly
					/>
				</el-form-item>
				<el-form-item label="事故类型">
					<el-input
							v-model="details.level"
							readonly
					/>
				</el-form-item>
				<el-form-item label="事故起数(起)">
					<el-input
							v-model="details.amount"
							readonly
					/>
				</el-form-item>
				<el-form-item label="死亡人数(人)">
					<el-input
							v-model="details.death"
							readonly
					/>
				</el-form-item>
				<el-form-item label="重伤人数(人)">
					<el-input
							v-model="details.injury"
							readonly
					/>
				</el-form-item>
				<el-form-item label="轻伤人数(人)">
					<el-input
							v-model="details.wound"
							readonly
					/>
				</el-form-item>
				<el-form-item label="直接经济损失(万)">
					<el-input
							v-model="details.cost"
							readonly
					/>
				</el-form-item>
				<el-form-item label="提交时间">
					<el-input
							v-model="details.updateTime"
							readonly
					/>
				</el-form-item>
				<el-form-item>
					<el-button type="primary" @click="dialogDetails = false" size="default">确认</el-button>
				</el-form-item>
			</el-form>
		</el-dialog>
		<el-dialog v-model="dialogAddRecord" title="事故等级编辑" @close="closeAdd">
			<el-form :model="addRecord" label-width="120px" ref="addRef" :rules="addRules">
				<el-form-item label="所属时间" prop="month">
					<el-date-picker
							v-model="addRecord.month"
							type="month"
							placeholder="请选择日期"
							format="YYYY-MM" value-format="YYYY-MM"
					/>
				</el-form-item>
				<el-form-item label="事故类型" prop="level">
					<el-select v-model="addRecord.level" placeholder="请选择">
						<el-option label="特别重大事故" value="特别重大事故" />
						<el-option label="重大事故" value="重大事故" />
						<el-option label="较大事故" value="较大事故" />
						<el-option label="一般事故" value="一般事故" />
						<el-option label="未遂事故" value="未遂事故" />
					</el-select>
				</el-form-item>
				<el-form-item label="事故起数" prop="amount">
					<el-input
							v-model="addRecord.amount"
							placeholder="请填写事故次数"
							type="number"
					>
					</el-input>
				</el-form-item>
				<el-form-item label="死亡人数" prop="death">
					<el-input
							v-model="addRecord.death"
							placeholder="请填写死亡人数"
							type="number"
					>
					</el-input>
				</el-form-item>
				<el-form-item label="重伤人数" prop="injury">
					<el-input
							v-model="addRecord.injury"
							placeholder="请填写重伤人数"
							type="number"
					>
					</el-input>
				</el-form-item>
				<el-form-item label="轻伤人数" prop="wound">
					<el-input
							v-model="addRecord.wound"
							placeholder="请填写轻伤人数"
							type="number"
					>
					</el-input>
				</el-form-item>
				<el-form-item label="直接经济损失" prop="cost">
					<el-input
							v-model="addRecord.cost"
							placeholder="请填写直接经济损失"
							type="number"
					>
					</el-input>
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
	const tableData = reactive(
			[
			{
				month: '2022-07',
				level: '未遂事故',
				amount: 1,
				death: 0,
				injury: 0,
				wound: 0,
				cost: 1,
				updateTime: '2022-07-26 15:55:00'
			},
			{
				month: '2022-06',
				level: '未遂事故',
				amount: 2,
				death: 0,
				injury: 0,
				wound: 0,
				cost: 15,
				updateTime: '2022-07-26 15:55:00'
			},
			{
				month: '2022-05',
				level: '一般事故',
				amount: 1,
				death: 0,
				injury: 0,
				wound: 1,
				cost: 100,
				updateTime: '2022-07-26 15:55:00'
			}
		]
	)
	const addRef = ref<FormInstance>()
	const addRules = reactive<FormRules>({
		month:[{required: true, message: '该内容不能为空',trigger:'blur'}],
		level:[{required: true, message: '该内容不能为空',trigger:'blur'}],
		amount:[{required: true, message: '该内容不能为空',trigger:'blur'}],
		death:[{required: true, message: '该内容不能为空',trigger:'blur'}],
		injury:[{required: true, message: '该内容不能为空',trigger:'blur'}],
		wound:[{required: true, message: '该内容不能为空',trigger:'blur'}],
		cost:[{required: true, message: '该内容不能为空',trigger:'blur'}]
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
