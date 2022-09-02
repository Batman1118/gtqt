<template>
	<div class="home-container">
		<div style="height: 100%">
			<el-row class="homeCard">
				<el-col :span="6" style="display:flex;align-items: center">
					<span style="white-space: nowrap">作业证编号：</span>
					<div class="grid-content topInfo">
						<el-input v-model="searchWord"></el-input>
					</div>
				</el-col>
				<el-col :span="6" style="display:flex;align-items: center">
					<span style="white-space: nowrap">作业类型：</span>
					<div class="grid-content topInfo">
						<el-select v-model="searchType" placeholder="请选择作业类型">
							<el-option
									v-for="item in workTypeList"
									:key="item.id"
									:label="item.name"
									:value="item.id"
							/>
						</el-select>
					</div>
				</el-col>
				<el-col :span="6" style="display:flex;align-items: center">
					<span style="white-space: nowrap">预警类型：</span>
					<div class="grid-content topInfo">
						<el-select v-model="searchAlert" placeholder="请选择预警类型">
							<el-option
									v-for="item in alertTypeList"
									:key="item.id"
									:label="item.name"
									:value="item.id"
							/>
						</el-select>
					</div>
				</el-col>
				<el-button type="primary" @click="searchRecord">查询</el-button>
				<el-button plain @click="clearSearch">重置</el-button>
			</el-row>
			<div class="homeCard">
				<div class="main-card">
<!--					<el-row class="cardTop">-->
<!--						<el-col :span="12" class="mainCardBtn">-->
<!--							<el-button type="primary" :icon="Plus" size="default" @click="dialogAddRecord = true">新建</el-button>-->
<!--						</el-col>-->
<!--						<el-button type="primary" :icon="Refresh" size="default"/>-->
<!--					</el-row>-->
					<el-table
							ref="multipleTableRef"
							:data="tableData"
							style="width: 100%"
							height="calc(100% - 48px)"
							:header-cell-style="{background: '#fafafa'}"
					>
						<el-table-column type="index" label="序号" width="200"/>
						<el-table-column property="id" label="作业证编号" width="200"/>
						<el-table-column property="workType" label="作业类型" width="200"/>
						<el-table-column property="alertInfo" label="预警信息"/>
						<el-table-column property="alertType" label="预警类型"/>
						<el-table-column property="desc" label="描述" width="200"/>
						<el-table-column property="name" label="上报人"/>
						<el-table-column property="updateTime" label="上报时间"/>
						<el-table-column fixed="right" label="操作" align="center" width="250">
							<template #default="scope">
								<el-button link type="primary" size="small" :icon="View" @click="viewRecord(scope.row)">查看</el-button>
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
		<el-dialog v-model="dialogDetails" title="作业预警记录">
			<el-form :model="details" label-width="120px">
				<el-form-item label="作业证编号">
					<el-input v-model="details.id" readonly/>
				</el-form-item>
				<el-form-item label="作业类型">
					<el-input v-model="details.workType" readonly/>
				</el-form-item>
				<el-form-item label="预警信息">
					<el-input v-model="details.alertInfo" readonly/>
				</el-form-item>
				<el-form-item label="预警类型">
					<el-input v-model="details.alertType" readonly/>
				</el-form-item>
				<el-form-item label="描述">
					<el-input v-model="details.desc" type="textarea" readonly/>
				</el-form-item>
				<el-form-item label="上报人">
					<el-input v-model="details.name" readonly/>
				</el-form-item>
				<el-form-item label="上报时间">
					<el-input v-model="details.updateTime" readonly/>
				</el-form-item>
				<el-form-item>
					<el-button type="primary" @click="dialogDetails = false" size="default">确认</el-button>
				</el-form-item>
			</el-form>
		</el-dialog>
	</div>
</template>

<script lang="ts">
	import { toRefs, reactive, ref, onMounted } from 'vue';
	import { storeToRefs } from 'pinia';
	import { initBackEndControlRoutes } from '/@/router/backEnd';
	import { useUserInfo } from '/@/stores/userInfo';
	import { Session } from '/@/utils/storage';
	import { Edit, View, Plus, Delete, Refresh, Search, Download } from '@element-plus/icons-vue';
	import { ElTable } from 'element-plus';
	import { FormInstance, FormRules, ElMessage } from 'element-plus';
	import { teamManageApi } from '/@/api/systemManage/basicDateManage/personShiftManage/teamManage';

	// 定义接口来定义对象的类型
	interface stateType {
		tableData: Array<any>;
		departmentList: Array<any>;
		department:string;
		workerList: Array<string>;
		casProps: {};
		multipleSelection: Array<any>;
		deleteArr: Array<any>;
		dialogDetails: boolean;
		dialogAddRecord: boolean;
		deleteDialog: boolean;
		deleteSetDialog: boolean;
		pageIndex: number;
		pageSize: number;
		chosenIndex: null | number;
		deleteId: null | number;
		searchWord: string;
		searchType: number | null;
		searchAlert: number | null;
		totalSize: number;
		addRecord: {

		};
		details: {

		};
		workTypeList: Array<any>;
		alertTypeList: Array<any>
	}

	export default {
		name: 'alertRecord',
		components: {},
		setup() {
			const userInfo = useUserInfo();
			const { userInfos } = storeToRefs(userInfo);

			const state = reactive<stateType>({
				pageIndex: 1,
				pageSize: 10,
				totalSize: 0,
				chosenIndex: null,
				searchWord: '',
				searchType: null,
				searchAlert: null,
				tableData: [
					{
						id: 'GTXH-0000001',
						workType: '动火作业',
						alertInfo: '可燃气检查超标',
						alertType: '气体分析',
						desc: 'A车间动火作业过程检查',
						name: '李羽飞',
						updateTime: '2022-08-31 12:00:00'
					},
					{
						id: 'GTXH-0000002',
						workType: '动火作业',
						alertInfo: '作业现场检查异常',
						alertType: '作业检查',
						desc: 'B车间动火作业过程气体检查',
						name: '李羽飞',
						updateTime: '2022-08-31 16:31:44'
					},
					{
						id: 'GTXH-0000003',
						workType: '动火作业',
						alertInfo: '可燃气检查超标',
						alertType: '气体分析',
						desc: '',
						name: '李羽飞',
						updateTime: '2022-08-31 17:05:20'
					}
				],
				departmentList: [],
				department: '',
				workerList: [],
				casProps: {
					expandTrigger: 'hover',
					emitPath: false,
					value: 'depId',
					label: 'depName'
				},
				multipleSelection: [],
				dialogDetails: false,
				dialogAddRecord: false,
				deleteDialog: false,
				deleteSetDialog: false,
				addRecord: {

				},
				details: {

				},
				deleteId: null,
				deleteArr: [],
				workTypeList: [
					{ id: 1, name: '动火作业' },
					{ id: 2, name: '受限空间作业' },
					{ id: 3, name: '吊装作业' },
					{ id: 4, name: '动土作业' },
					{ id: 5, name: '断路作业' },
					{ id: 6, name: '高处作业' },
					{ id: 7, name: '临时用电作业' },
					{ id: 8, name: '盲板抽堵作业' }
				],
				alertTypeList: [
					{ id: 1, name: '气体分析' },
					{ id: 2, name: '作业检查' }
				]
			});

			// 页面载入时执行方法
			onMounted(() => {
				// getListByPage();
				// getAllDepartment();
			});

			// 分页获取班组管理列表
			const getListByPage = async () => {
				const data = { pageSize: state.pageSize, pageIndex: state.pageIndex, searchParams: { groupName: state.searchWord, containGroupMemberEnable: true } };
				let res = await teamManageApi().getRecordPage(data);
				if (res.data.code === '200') {
					state.tableData = res.data.data.map((item) => {
						if (!item.groupMembers || item.groupMembers == null) {
							item.groupMembers = [];
						} else {
							item.groupMembers = Array.from(item.groupMembers, ({ username }) => username);
						}
						return item;
					});
					state.totalSize = res.data.total;
				} else {
					ElMessage({
						type: 'warning',
						message: res.data.msg
					});
				}
			};

			// 获取部门列表
			const getAllDepartment = async () => {
				let res = await teamManageApi().getAllDepartment();
				if (res.data.code === '200') {
					state.departmentList = res.data.data;
				} else {
					ElMessage({
						type: 'warning',
						message: res.data.msg
					});
				}
			};

			const handleChange = async (value) => {
				state.addRecord.depId = value;
				console.log(state.addRecord.department, 'de');
				let res = await teamManageApi().getAllMember(value);
				if (res.data.code === '200') {
					state.workerList = res.data.data;
				} else {
					ElMessage({
						type: 'warning',
						message: res.data.msg
					});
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

			const handleSizeChange = (val: number) => {
				state.pageSize = val;
				getListByPage();
			};

			const handleCurrentChange = (val: number) => {
				state.pageIndex = val;
				getListByPage();
			};

			// 查看记录
			const viewRecord = (row) => {
				state.details = JSON.parse(JSON.stringify(row));
				state.dialogDetails = true;
			};

			// 刷新
			const reLoadData = async () => {
				getListByPage();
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
				handleChange,
				searchRecord,
				clearSearch,
				viewRecord,
				getListByPage,
				reLoadData,
				handleSizeChange,
				handleCurrentChange,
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
		.homeCard {
			width: 100%;
			padding: 20px;
			box-sizing: border-box;
			background: #fff;
			border-radius: 4px;

			.main-card {
				width: 100%;
				height: 100%;
				.cardTop {
					display: flex;
					align-items: center;
					justify-content: space-between;
					margin-bottom: 20px;
					.mainCardBtn {
						margin: 0;
					}
				}
				.pageBtn {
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
			&:last-of-type {
				height: calc(100% - 100px);
			}
		}
		.el-row {
			display: flex;
			align-items: center;
			margin-bottom: 20px;
			&:last-child {
				margin-bottom: 0;
			}
			.grid-content {
				align-items: center;
				min-height: 36px;
			}

			.topInfo {
				width: 100%;
				display: flex;
				align-items: center;
				font-size: 16px;
				font-weight: bold;

				& > div {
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
