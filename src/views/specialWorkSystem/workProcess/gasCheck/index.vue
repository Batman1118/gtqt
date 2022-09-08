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
									v-for="item in workType"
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
					<el-row class="cardTop">
						<el-col :span="12" class="mainCardBtn">
							<el-button type="primary" :icon="Plus" size="default" @click="dialogAddRecord = true">新增</el-button>
						</el-col>
						<el-button type="primary" :icon="Refresh" size="default"/>
					</el-row>
					<el-table
							ref="multipleTableRef"
							:data="tableData"
							style="width: 100%"
							height="calc(100% - 100px)"
							:header-cell-style="{background: '#fafafa'}"
					>
						<el-table-column type="index" label="序号" width="200"/>
						<el-table-column property="id" label="作业证编号" width="200"/>
						<el-table-column property="workType" label="作业类型" width="200"/>
<!--						<el-table-column property="combustible" label="可燃气%"/>-->
						<el-table-column property="combustible" label="可燃气%">
							<template #default="scope">
								<span :class="scope.row.combustible > 0 ? 'red': ''">{{ scope.row.combustible }}</span>
							</template>
						</el-table-column>
						<el-table-column property="oxygen" label="氧气%"/>
						<el-table-column property="co" label="一氧化碳ppm"/>
						<el-table-column property="hs" label="硫化氢ppm"/>
						<el-table-column property="desc" label="描述" width="200"/>
						<el-table-column property="name" label="分析人"/>
						<el-table-column property="updateTime" label="分析时间"/>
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
		<el-dialog v-model="dialogDetails" title="检测记录">
			<el-form :model="details" label-width="120px">
				<el-form-item label="作业证编号">
					<el-input v-model="details.id" readonly/>
				</el-form-item>
				<el-form-item label="作业类型">
					<el-input v-model="details.workType" readonly/>
				</el-form-item>
				<el-form-item label="可燃气%">
					<el-input v-model="details.combustible" readonly/>
				</el-form-item>
				<el-form-item label="氧气%">
					<el-input v-model="details.oxygen" readonly/>
				</el-form-item>
				<el-form-item label="一氧化碳ppm">
					<el-input v-model="details.co" readonly/>
				</el-form-item>
				<el-form-item label="硫化氢ppm">
					<el-input v-model="details.hs" readonly/>
				</el-form-item>
				<el-form-item label="描述">
					<el-input v-model="details.desc" type="textarea" readonly/>
				</el-form-item>
				<el-form-item label="分析人">
					<el-input v-model="details.name" readonly/>
				</el-form-item>
				<el-form-item label="分析时间">
					<el-input v-model="details.updateTime" readonly/>
				</el-form-item>
				<el-form-item>
					<el-button type="primary" @click="dialogDetails = false" size="default">确认</el-button>
				</el-form-item>
			</el-form>
		</el-dialog>
		<el-dialog v-model="dialogAddRecord" title="新增" @close="closeAdd" @open="openAdd">
			<el-form :model="addRecord" label-width="120px" ref="addRef" :rules="addRules">
				<el-form-item label="作业证编号" prop="id">
					<el-input v-model="addRecord.id">
						<template #append>
							<el-button :icon="Search" />
						</template>
					</el-input>
				</el-form-item>
				<el-form-item label="作业类型" prop="groupMembers">
					<el-select v-model="addRecord.groupMembers">
						<el-option
								v-for="item in workType"
								:key="item.id"
								:label="item.name"
								:value="item.id"
						/>
					</el-select>
				</el-form-item>
				<el-form-item label="可燃气%" prop="combustible">
					<el-input v-model="addRecord.combustible"/>
				</el-form-item>
				<el-form-item label="氧气%" prop="oxygen">
					<el-input v-model="addRecord.oxygen"/>
				</el-form-item>
				<el-form-item label="一氧化碳ppm" prop="combustible">
					<el-input v-model="addRecord.co"/>
				</el-form-item>
				<el-form-item label="硫化氢ppm" prop="oxygen">
					<el-input v-model="addRecord.hs"/>
				</el-form-item>
				<el-form-item label="描述" prop="desc">
					<el-input v-model="addRecord.desc" type="textarea"> </el-input>
				</el-form-item>
				<el-form-item>
					<el-button type="warning" @click="dialogAddRecord = false" size="default" plain>取消</el-button>
					<el-button type="primary" @click="confirmAddRecord(addRef)" size="default">确认</el-button>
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
	import type { FormInstance, FormRules } from 'element-plus'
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
		totalSize: number;
		addRecord: {

		};
		details: {

		};
		workType: Array<any>
	}

	export default {
		name: 'gasCheck',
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
				tableData: [
					{
						id: 'GTXH-0000001',
						workType: '动火作业',
						combustible: 5,
						oxygen: 20,
						co: 0,
						hs: 0,
						desc: 'A车间动火作业过程气体检测异常',
						name: '李羽飞',
						updateTime: '2022-08-32 12:00:00'
					},
					{
						id: 'GTXH-0000002',
						workType: '动火作业',
						combustible: 0,
						oxygen: 20.8,
						co: 0,
						hs: 0,
						desc: 'B车间动火作业过程气体检查',
						name: '李羽飞',
						updateTime: '2022-08-32 16:31:44'
					},
					{
						id: 'GTXH-0000003',
						workType: '动火作业',
						combustible: 0,
						oxygen: 21,
						co: 0,
						hs: 0,
						desc: 'C车间动火作业过程气体检测异常',
						name: '李羽飞',
						updateTime: '2022-08-32 17:05:20'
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
				workType: [
					{ id: 1, name: '动火作业' },
					{ id: 2, name: '受限空间作业' },
					{ id: 3, name: '吊装作业' },
					{ id: 4, name: '动土作业' },
					{ id: 5, name: '断路作业' },
					{ id: 6, name: '高处作业' },
					{ id: 7, name: '临时用电作业' },
					{ id: 8, name: '盲板抽堵作业' }
				]
			});

			const addRef = ref<FormInstance>();
			const addRules = reactive<FormRules>({
				id: [{ required: true, message: '该内容不能为空', trigger: 'blur' }],
				workType: [{ required: true, message: '该内容不能为空', trigger: 'blur' }],
				combustible: [{ required: true, message: '该内容不能为空', trigger: 'blur' }],
				oxygen: [{ required: true, message: '该内容不能为空', trigger: 'blur' }],
				co: [{ required: true, message: '该内容不能为空', trigger: 'blur' }],
				hs: [{ required: true, message: '该内容不能为空', trigger: 'blur' }],
				desc: [{ required: true, message: '该内容不能为空', trigger: 'blur' }],
				name: [{ required: true, message: '该内容不能为空', trigger: 'blur' }],
				updateTime: [{ required: true, message: '该内容不能为空', trigger: 'blur' }]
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

			// 添加班组管理方法
			const addRecord = async (data: any) => {
				let res = await teamManageApi().addRecord(data);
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

			// 新增修改记录
			const confirmAddRecord = async (formEl: FormInstance | undefined) => {
				if (!formEl) return;
				await formEl.validate(async (valid, fields) => {
					if (valid) {
						const data = {
							groupName: state.addRecord.groupName,
							groupInfo: state.addRecord.groupInfo,
							depId: state.addRecord.depId,
							groupMemberIds: state.addRecord.groupMembers
						};
						if (state.chosenIndex == null) {
							await addRecord(data);
						} else {
							data.groupId = JSON.stringify(state.addRecord.groupId);
							await editRecord(data);
						}
						state.dialogAddRecord = false;
					} else {
						console.log('error submit!', fields);
					}
				});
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

			const closeAdd = () => {
				state.addRecord = {};
				state.chosenIndex = null;
			};

			const openAdd = () => {
				if (state.chosenIndex == null) {
					state.addRecord.info = '';
				}
			};
			const indexClear = () => {
				state.deleteId = null;
			};

			// 折线图
			const renderMenu = async (value: string) => {
				Session.set('projectId', value);
				userInfos.value.projectId = value;
				await initBackEndControlRoutes();
			};
			return {
				addRef,
				addRules,
				View,
				Edit,
				Delete,
				Refresh,
				Plus,
				Search,
				handleChange,
				searchRecord,
				clearSearch,
				viewRecord,
				getListByPage,
				reLoadData,
				handleSizeChange,
				handleCurrentChange,
				confirmAddRecord,
				closeAdd,
				openAdd,
				indexClear,
				...toRefs(state)
			};
		}
	};
</script>

<style scoped lang="scss">
	$homeNavLengh: 8;
	.red{
		color: red;
	}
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
