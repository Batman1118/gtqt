<template>
	<div class="home-container">
		<el-tabs v-model="activeName" class="demo-tabs" @tab-click="handleClick">
			<el-tab-pane label="申请中" name="1">
				<div style="height: 100%">
					<el-row class="homeCard">
							<el-col :span="8">
								<div class="grid-content topInfo">
									<el-input v-model="searchWord" placeholder="作业证名称"></el-input>
									<el-button type="primary">查询</el-button>
									<el-button plain>重置</el-button>
								</div>
							</el-col>
					</el-row>
					<div class="homeCard">
						<div class="main-card">
							<el-row class="cardTop">
								<el-col :span="12" class="mainCardBtn">
									<el-button type="primary" :icon="Plus" size="default" @click="toApply()">申请</el-button>
<!--									<el-button type="danger" :icon="Delete" size="default">删除</el-button>-->
<!--									<el-button type="success" size="default">设置分类</el-button>-->
								</el-col>
								<el-button type="primary" :icon="Refresh" size="default" @click="reLoadData()"/>
							</el-row>
							<el-table
									ref="multipleTableRef"
									:data="applyData"
									style="width: 100%"
									height="calc(100% - 100px)"
									:header-cell-style="{background: '#fafafa'}"
							>
								<el-table-column property="workPermitNo" label="作业申请单号" width="180"/>
								<el-table-column property="applyUname" label="申请人"/>
								<el-table-column property="depName" label="部门名称"/>
								<el-table-column property="operators" label="作业人"/>
								<el-table-column property="workTypeDesc" label="作业类型"/>
								<el-table-column property="workLevelDesc" label="作业等级"/>
								<el-table-column property="applyTime" label="申请时间" width="180"/>
								<el-table-column label="申请状态" width="180">
									<template #default="scope">
										<el-tag type="success">{{ scope.row.statusDesc}}</el-tag>
									</template>
								</el-table-column>
								<el-table-column fixed="right" label="操作" align="center" width="250">
									<template #default="scope">
										<el-button link type="primary" size="small" :icon="View" @click="viewRecord(scope.row)">查看</el-button>
										<el-button link type="success" size="small" :icon="View" @click="viewStatus(scope.row)">进度</el-button>
										<el-button link type="warning" size="small" :icon="Delete" @click="deleteRecordBtn(scope.row)">取消</el-button>
									</template>
								</el-table-column>
							</el-table>
							<div class="pageBtn">
								<el-pagination v-model:currentPage="pageIndex1" v-model:page-size="pageSize1" :page-sizes="[10, 15]" small="false" background layout="total, sizes, prev, pager, next, jumper" :total="totalSize1" @size-change="handleSizeChange1" @current-change="handleCurrentChange1" />
							</div>
						</div>
					</div>
				</div>
				<el-dialog v-model="dialogDetails" title="作业申请详情">
					<el-form :model="details" label-width="120px">
						<el-form-item label="作业申请单号">
							<el-input
									v-model="details.workPermitNo"
									readonly
							/>
						</el-form-item>
						<el-form-item label="申请人">
							<el-input
									v-model="details.applyUname"
									readonly
							/>
						</el-form-item>
						<el-form-item label="部门名称">
							<el-input
									v-model="details.depName"
									readonly
							/>
						</el-form-item>
						<el-form-item label="作业人">
							<el-input
									v-model="details.operators"
									readonly
									type="textarea"
							/>
						</el-form-item>
						<el-form-item label="作业类型">
							<el-input
									v-model="details.workTypeDesc"
									readonly
							/>
						</el-form-item>
						<el-form-item label="作业等级">
							<el-input
									v-model="details.workLevelDesc"
									readonly
							/>
						</el-form-item>
						<el-form-item label="期望开始时间">
							<el-input
									v-model="details.expStartTime"
									readonly
							/>
						</el-form-item>
						<el-form-item label="期望结束时间">
							<el-input
									v-model="details.expEndTime"
									readonly
							/>
						</el-form-item>
						<el-form-item label="申请时间">
							<el-input
									v-model="details.applyTime"
									readonly
							/>
						</el-form-item>
						<el-form-item label="当前状态">
							<el-input
									v-model="details.statusDesc"
									readonly
							/>
						</el-form-item>
						<el-form-item>
							<el-button type="primary" @click="dialogDetails = false" size="default">确认</el-button>
						</el-form-item>
					</el-form>
				</el-dialog>
				<el-dialog v-model="dialogStatus" title="作业申请进度">
					<el-form :model="statusInfo" label-width="120px">
						<el-form-item label="作业申请单号">
							<el-input
									v-model="details.workPermitNo"
									readonly
							/>
						</el-form-item>
						<el-form-item label="申请人">
							<el-input
									v-model="details.applyUname"
									readonly
							/>
						</el-form-item>
						<el-form-item label="部门名称">
							<el-input
									v-model="details.depName"
									readonly
							/>
						</el-form-item>
						<el-form-item label="作业人">
							<el-input
									v-model="details.operators"
									readonly
							/>
						</el-form-item>
						<el-form-item label="作业类型">
							<el-input
									v-model="details.workTypeDesc"
									readonly
							/>
						</el-form-item>
						<el-form-item label="作业等级">
							<el-input
									v-model="details.workLevelDesc"
									readonly
							/>
						</el-form-item>
						<el-form-item label="期望开始时间">
							<el-input
									v-model="details.expStartTime"
									readonly
							/>
						</el-form-item>
						<el-form-item label="期望结束时间">
							<el-input
									v-model="details.expEndTime"
									readonly
							/>
						</el-form-item>
						<el-form-item label="申请时间">
							<el-input
									v-model="details.applyTime"
									readonly
							/>
						</el-form-item>
						<el-form-item label="当前状态">
							<el-input
									v-model="details.statusDesc"
									readonly
							/>
						</el-form-item>
						<el-form-item>
							<el-button type="primary" @click="dialogDetails = false" size="default">确认</el-button>
						</el-form-item>
					</el-form>
				</el-dialog>
				<el-dialog v-model="deleteDialog" title="提示" width="30%" center @close="indexClear">
					<span>您确定要取消该条申请吗？</span>
					<template #footer>
                <span class="dialog-footer">
                    <el-button @click="deleteDialog = false" size="default">取消</el-button>
                    <el-button type="primary" @click="conFirmDelete" size="default">确认</el-button>
                </span>
					</template>
				</el-dialog>
			</el-tab-pane>
			<el-tab-pane label="已通过" name="2">
				<div style="height: 100%">
					<el-row class="homeCard">
						<el-col :span="8">
							<div class="grid-content topInfo">
								<el-input v-model="searchWord" placeholder="作业证名称"></el-input>
								<el-button type="primary">查询</el-button>
								<el-button plain>重置</el-button>
							</div>
						</el-col>
					</el-row>
					<div class="homeCard">
						<div class="main-card">
							<el-table
									ref="multipleTableRef"
									:data="passedData"
									style="width: 100%"
									height="calc(100% - 48px)"
									:header-cell-style="{background: '#fafafa'}"
									@selection-change="handleSelectionChange"
							>
								<el-table-column type="selection" width="55" />
								<el-table-column type="index" label="编号" width="200"/>
								<el-table-column property="level" label="作业证等级" width="180" sortable />
								<el-table-column property="applyDate" label="申请日期" sortable />
								<el-table-column property="name" label="申请人" width="180"/>
								<el-table-column property="department" label="申请部门" width="180" />
								<el-table-column label="申请状态" width="180">
									<template #default="scope">
										<el-tag type="success">{{ scope.row.status }}</el-tag>
									</template>
								</el-table-column>
							</el-table>
							<div class="pageBtn">
								<el-pagination v-model:currentPage="pageIndex2" v-model:page-size="pageSize2" :page-sizes="[10, 15]" small="false" background layout="total, sizes, prev, pager, next, jumper" :total="totalSize2" @size-change="handleSizeChange2" @current-change="handleCurrentChange2" />
							</div>
						</div>
					</div>
				</div>
			</el-tab-pane>
		</el-tabs>
	</div>
</template>

<script lang="ts">
	import { toRefs, reactive, ref, onMounted } from 'vue';
	import { storeToRefs } from 'pinia';
	import { initBackEndControlRoutes } from '/@/router/backEnd';
	import { useUserInfo } from '/@/stores/userInfo';
	import { Session } from '/@/utils/storage';
	import { useRouter } from 'vue-router';
	import { Edit, View, Plus, Delete, Refresh, Search, Download } from '@element-plus/icons-vue';
	import { ElTable } from 'element-plus';
	import { FormInstance, FormRules, ElMessage } from 'element-plus';
	import { workApplyApi } from '/@/api/specialWorkSystem/workApply';
	import type { TabsPaneContext } from 'element-plus'

	// 定义接口来定义对象的类型
	interface stateType {
		applyData: Array<string>;
		workTimeList: Array<string>;
		multipleSelection: Array<any>;
		deleteArr: Array<any>;
		dialogDetails: boolean;
		dialogStatus: boolean;
		deleteDialog: boolean;
		pageIndex1: number;
		pageSize1: number;
		chosenIndex: null | number;
		deleteId: null | number;
		searchWord: string;
		totalSize1: number;
		activeName:string;
		addRecord: {};
		details: {};
		statusInfo:{}
	}

	export default {
		name: 'myApply',
		components: {},
		setup() {
			const userInfo = useUserInfo();
			const { userInfos } = storeToRefs(userInfo);
			const router = useRouter();
			const state = reactive<stateType>({
				pageIndex1: 1,
				pageSize1: 10,
				totalSize1: 0,
				activeName: '1',
				chosenIndex: null,
				searchWord: '',
				applyData: [],
				workTimeList: [],
				multipleSelection: [],
				dialogDetails: false,
				dialogStatus: false,
				deleteDialog: false,
				addRecord: {},
				details: {},
				statusInfo:{},
				deleteId: null,
				deleteArr: []
			});
			interface User {
				name: string;
				list: [];
				info: string;
			}

			// 页面载入时执行方法
			onMounted(() => {
				getListByPage();
			});

			// 刷新
			const reLoadData = async () => {
				getListByPage();
			};

			// 填写表单
			const toApply =()=>{
				router.push({
					path: 'workTicket',
				});
			}

			const handleClick = (tab: TabsPaneContext, event: Event) => {
				console.log(tab, event)
			}

			// 分页获取工作时间组列表
			const getListByPage = async () => {
				const data = { pageSize: state.pageSize1, pageIndex: state.pageIndex1, searchParams: { name: state.searchWord } };
				let res = await workApplyApi().getApplyListtPage(data);
				if (res.data.code === '200') {
					state.applyData = JSON.parse(JSON.stringify(res.data.data))
					state.applyData = state.applyData.map((item) => {
						if (item.operators == null || item.operators == []){
							item.operators = [];
						} else {
							item.operators = Array.from(item.operators, ({ operatorUname }) => operatorUname);
						}
						return item;
					});
					state.totalSize1 = res.data.total
				} else {
					ElMessage({
						type: 'warning',
						message: res.data.msg
					});
				}
			};

			// 表格数据格式化
			const toNames = (row, column, cellValue, index) => {
				if (row.list == []) {
					return [];
				} else {
					const nameList = [];
					for (let i = 0; i < row.list.length; i++) {
						for (let t = 0; t < state.workTimeList.length; t++) {
							if (row.list[i] == state.workTimeList[t].id) {
								nameList.push(state.workTimeList[t].name);
							}
						}
					}
					return nameList.join();
				}
			};

			// 关键词查询记录
			const searchRecord = async () => {
				if (state.searchWord == '') {
					ElMessage({
						type: 'warning',
						message: '请输入查询关键词'
					});
				} else {
					getListByPage();
				}
			};

			const clearSearch = async () => {
				state.searchWord = '';
				getListByPage();
			};

			// 查看进度
			const viewStatus = (row)=>{
				getStatus({ workApplyId: row.workApplyId });
				state.dialogStatus = true
			};

			// 查询进度方法
			const getStatus = async (data: any) => {
				let res = await workApplyApi().getStatus(data);
				if (res.data.code === '200') {
					state.statusInfo = JSON.parse(JSON.stringify(res.data.data))
					console.log(state.statusInfo,'info')
				} else {
					ElMessage({
						type: 'warning',
						message: res.data.msg
					});
				}
			};

			const deleteRecordBtn = (row) => {
				state.deleteId = row.workApplyId;
				state.deleteDialog = true;
			};

			// 取消申请方法
			const deleteRecord = async (data: any) => {
				let res = await workApplyApi().cancelApply(data);
				if (res.data.code === '200') {
					ElMessage({
						type: 'success',
						message: res.data.msg
					});
					getListByPage();
				} else {
					ElMessage({
						type: 'warning',
						message: res.data.msg
					});
				}
			};

			const conFirmDelete = () => {
				deleteRecord({ workApplyId: state.deleteId });
				state.deleteDialog = false;
			};

			const handleSizeChange1 = (val: number) => {
				state.pageSize1 = val;
				getListByPage();
			};
			const handleCurrentChange1 = (val: number) => {
				state.pageIndex1 = val;
				getListByPage();
			};

			// 查看记录
			const viewRecord = (row) => {
				state.details = JSON.parse(JSON.stringify(row));
				state.dialogDetails = true;
			};


			// 折线图
			const renderMenu = async (value: string) => {
				Session.set('projectId', value);
				userInfos.value.projectId = value;
				await initBackEndControlRoutes();
			};
			return {
				View,
				Edit,
				Delete,
				Refresh,
				Plus,
				reLoadData,
				toApply,
				handleClick,
				toNames,
				searchRecord,
				clearSearch,
				viewRecord,
				viewStatus,
				deleteRecordBtn,
				conFirmDelete,
				getListByPage,
				handleSizeChange1,
				handleCurrentChange1,
				...toRefs(state)
			};
		}
	};
</script>

<style scoped lang="scss">
	$homeNavLengh: 8;
	.home-container {
		height: calc(100vh - 144px);
		box-sizing: border-box;
		overflow: hidden;
		.demo-tabs{
			width: 100%;
			height: 100%;

			&::v-deep(.el-tabs__content){
				height: calc(100% - 60px);
			}

			.el-tab-pane{
				height: 100%;
			}
		}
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
</style>
