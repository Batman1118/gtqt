<template>
	<div class="home-container">
		<el-scrollbar height="100%">
		<el-row class="homeCard">
			<el-col :span="8">
				<div class="grid-content topInfo">
					<el-input v-model="searchWord" placeholder="作业证编号"></el-input>
					<el-button type="primary">查询</el-button>
					<el-button plain>重置</el-button>
					<el-button plain :icon="Download"></el-button>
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
					<el-table-column property="id" label="作业证编号" width="200" sortable/>
					<el-table-column property="cardName" label="作业证名称" width="180" />
					<el-table-column property="checkinTime" label="抽检日期" sortable/>
					<el-table-column property="name" label="抽检人"/>
					<el-table-column property="result" label="抽检结果"/>
					<el-table-column property="remark" label="抽检意见"/>
					<el-table-column fixed="right" label="操作" width="180">
						<template #default="scope">
							<el-button link type="primary" size="small" @click="viewRecord(scope.row)">查看</el-button>
							<el-button link type="danger" size="small" @click="deleteRecord(scope.row)">删除</el-button>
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
		<el-dialog v-model="dialogDetails" title="作业票抽检" @close="dialogColse">
			<el-form :model="details" label-width="120px">
				<el-form-item label="作业证编号">
					<el-input
							v-model="details.id"
							class="input-with-select"
							readonly
					/>
				</el-form-item>
				<el-form-item label="抽检人">
					<el-input
							v-model="details.name"
							class="input-with-select"
							readonly
					/>
				</el-form-item>
				<el-form-item label="抽检结果">
					<el-input
							v-model="details.result"
							class="input-with-select"
							readonly
					/>
				</el-form-item>
				<el-form-item label="抽检时间">
					<el-input
							v-model="details.checkinTime"
							class="input-with-select"
							readonly
					/>
				</el-form-item>
				<el-form-item label="抽检意见">
					<el-input v-model="details.remark" type="textarea" readonly/>
				</el-form-item>
				<el-form-item>
					<el-button type="primary" @click="dialogDetails = false" size="default">确认</el-button>
				</el-form-item>
			</el-form>
		</el-dialog>
		<el-dialog v-model="dialogAddRecord" title="新建作业票抽检" @close="dialogColse">
			<el-form :model="AddRecord" label-width="120px">
				<el-form-item label="作业证编号">
					<el-input
							v-model="AddRecord.id"
							class="input-with-select"
					>
						<template #append>
							<el-button :icon="Search"/>
						</template>
					</el-input>
				</el-form-item>
				<el-form-item label="作业证名称">
					<el-input
							v-model="AddRecord.cardName"
							class="input-with-select"
					>
						<template #append>
							<el-button :icon="Search"/>
						</template>
					</el-input>
				</el-form-item>
				<el-form-item label="抽检人">
					<el-input
							v-model="AddRecord.name"
							class="input-with-select"
					>
						<template #append>
							<el-button :icon="Search"/>
						</template>
					</el-input>
				</el-form-item>
				<el-form-item label="抽检结果">
					<el-select v-model="AddRecord.result">
						<el-option label="合格" value="合格" />
						<el-option label="不合格" value="不合格" />
					</el-select>
				</el-form-item>
				<el-form-item label="抽检时间">
					<el-date-picker
							v-model="AddRecord.checkinTime"
							type="datetime"
							placeholder="请选择"
					/>
				</el-form-item>
				<el-form-item label="抽检意见">
					<el-input v-model="AddRecord.remark" type="textarea"/>
				</el-form-item>
				<el-form-item>
					<el-button type="warning" @click="dialogDetails = false" size="default" plain>取消</el-button>
					<el-button type="primary" @click="addRecord" size="default">确认</el-button>
				</el-form-item>
			</el-form>
		</el-dialog>
		<el-dialog v-model="deleteDialog" title="提示" width="30%" center>
			<span>您确定要删除该条记录吗？</span>
			<template #footer>
		  <span class="dialog-footer">
			<el-button type="primary" @click="conFirmDelete" size="default">确认</el-button>
			<el-button @click="deleteDialog = false" size="default">取消</el-button>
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
	import { Edit, Plus, Delete, Refresh, Search, Download } from '@element-plus/icons-vue'
	import { ElTable } from 'element-plus'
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
			const handleSizeChange = (val: number) => {
				console.log(`${val} items per page`)
			}
			const handleCurrentChange = (val: number) => {
				console.log(`current page: ${val}`)
			}
			const tableData = ref(
					[
					{
						id: '11011',
						cardName: '动火作业证',
						checkinTime: '2021-04-22 15:21:31',
						name: '吴海涛',
						result: '合格',
						remark: '没意见'
					},
					{
						id: '11012',
						cardName: '动火作业证',
						checkinTime: '2021-04-22 15:21:31',
						name: '吴沈峰',
						result: '合格',
						remark: '有点意见'
					},
				]
			)
			const dialogDetails = ref(false)
			const dialogAddRecord = ref(false)
			const deleteDialog = ref(false)
			const AddRecord = ref({})
			const details = ref({})
			const viewRecord = (row) =>{
				details.value = JSON.parse(JSON.stringify(row))
				dialogDetails.value = true
			}
			const deleteRecord = (row) =>{
				deleteDialog.value = true
			}
			const conFirmDelete = (row)=> {
				console.log(row,'row')
				details.value = JSON.parse(JSON.stringify(row))
				console.log(details,'details')
				dialogDetails.value = true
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
</style>
