<template>
	<div class="home-container">
		<el-scrollbar height="100%">
		<el-row class="homeCard">
			<el-col :span="8">
				<div class="grid-content topInfo">
					<el-input v-model="searchWord" placeholder="作业证编号"></el-input>
					<el-button type="primary">查询</el-button>
					<el-button plain>重置</el-button>
				</div>
			</el-col>
		</el-row>
		<div class="homeCard">
			<div class="main-card">
				<el-row class="cardTop">
					<el-col :span="12" class="mainCardBtn">
						<el-button type="primary" :icon="Plus" size="default">新建</el-button>
						<el-button type="warning" :icon="Edit" size="default" plain>修改</el-button>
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
					<el-table-column property="date" label="日期" width="180" sortable/>
					<el-table-column property="combustible" label="可燃气%" sortable/>
					<el-table-column property="oxygen" label="氧气%" sortable/>
					<el-table-column property="co" label="一氧化碳ppm" sortable/>
					<el-table-column property="hs" label="硫化氢ppm" sortable/>
					<el-table-column property="updateTime" label="更新时间" sortable/>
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
		<el-dialog v-model="dialogDetails" title="签到记录" @close="dialogColse">
			<el-form :model="details" label-width="120px">
				<el-form-item label="作业证编号">
					<el-input v-model="details.id" readonly/>
				</el-form-item>
				<el-form-item label="签到人">
					<el-input
						v-model="details.worker"
						class="input-with-select"
						readonly
					>
						<template #append>
							<el-button :icon="Search" />
						</template>
					</el-input>
				</el-form-item>
<!--				<el-form-item label="签到状态">-->
<!--					<el-select v-model="details.status" readonly>-->
<!--						<el-option label="已签到" value="已签到" />-->
<!--						<el-option label="未签到" value="未签到" />-->
<!--					</el-select>-->
<!--				</el-form-item>-->
				<el-form-item label="签到时间">
					<el-input v-model="details.checkinTime" readonly/>
				</el-form-item>
				<el-form-item label="备注">
					<el-input v-model="details.remark" type="textarea" readonly/>
				</el-form-item>
				<el-form-item>
					<el-button type="primary" @click="dialogDetails = false" size="default">确认</el-button>
				</el-form-item>
			</el-form>
		</el-dialog>
		</el-scrollbar>
	</div>
</template>

<script lang="ts">
	import { toRefs, reactive, defineComponent, ref } from 'vue';
	import { storeToRefs } from 'pinia';
	import { initBackEndControlRoutes } from '/@/router/backEnd';
	import {useUserInfo} from "/@/stores/userInfo";
	import { Session } from '/@/utils/storage';
	import { Plus, Edit, Delete, Refresh, Search } from '@element-plus/icons-vue'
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
	interface User {
		date: string
		name: string
		address: string
	}
	export default defineComponent({
		name: 'gasCheckAnalyze',
		setup() {
			const userInfo = useUserInfo()
			const { userInfos } = storeToRefs(userInfo);
			const state  = reactive<stateType>({});
			const multipleTableRef = ref<InstanceType<typeof ElTable>>()
			const multipleSelection = ref<User[]>([])
			const handleSelectionChange = (val: User[]) => {
				multipleSelection.value = val
			}
			const currentPage = ref(1)
			const pageSize = ref(10)
			const handleSizeChange = (val: number) => {
				console.log(`${val} items per page`)
			}
			const handleCurrentChange = (val: number) => {
				console.log(`current page: ${val}`)
			}
			const tableData: User[] = [
				{
					id: '11011',
					date: '2021-04-22 15:21:31',
					combustible: 0,
					oxygen: 21,
					co: 0,
					hs: 0,
					updateTime: '2021-04-22 15:21:31',
				},
				{
					id: '11011',
					date: '2021-04-22 15:21:31',
					combustible: 1,
					oxygen: 21,
					co: 0,
					hs: 0,
					updateTime: '2021-04-22 15:21:31',
				}
			]
			const dialogDetails = ref(false)
			const details = ref({})
			const viewDetails = (row)=> {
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
			return {
				renderMenu,
				multipleTableRef,
				tableData,
				currentPage,
				pageSize,
				dialogDetails,
				details,
				viewDetails,
				handleSizeChange,
				handleCurrentChange,
				Plus,
				Edit,
				Delete,
				Search,
				handleSelectionChange,
				Refresh,
				...toRefs(state),
			};
		},
	});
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
