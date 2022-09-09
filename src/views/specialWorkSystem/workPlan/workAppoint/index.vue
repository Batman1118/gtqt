<template>
	<div class="home-container">
		<div style="height: 100%">
			<el-row class="homeCard">
				<el-col :span="6" style="display:flex;align-items: center">
					<span style="white-space: nowrap">申请部门：</span>
					<div class="grid-content topInfo">
						<el-input v-model="workPermitNo" placeholder="请输入部门名称"></el-input>
					</div>
				</el-col>
				<el-col :span="6" style="display:flex;align-items: center">
					<span style="white-space: nowrap">预约日期：</span>
					<div class="grid-content topInfo">
						<el-select v-model="workType" placeholder="请选择作业类型">
							<el-option
									v-for="item in workTypeList"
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
<!--							<el-button type="primary" :icon="Plus" size="default" @click="dialogAddRecord = true">新增</el-button>-->
<!--						</el-col>-->
<!--						<el-button type="primary" :icon="Refresh" size="default" @click="reLoadData"/>-->
<!--					</el-row>-->
					<el-table
							:data="tableData"
							style="width: 100%"
							height="calc(100% - 100px)"
							:header-cell-style="{background: '#fafafa'}"
					>
<!--						<el-table-column type="selection" width="55" />-->
						<el-table-column type="index" label="序号" width="80" />
						<el-table-column prop="department" label="申请部门"/>
						<el-table-column prop="time" label="预约时间"/>
						<el-table-column prop="fireWork" label="动火作业"/>
						<el-table-column prop="spaceWork" label="受限空间作业"/>
						<el-table-column prop="hangWork" label="吊装作业"/>
						<el-table-column prop="dirtyWork" label="动土作业"/>
						<el-table-column prop="cut" label="断路作业"/>
						<el-table-column prop="high" label="高处作业" />
						<el-table-column prop="tempUse" label="临时用电作业"/>
						<el-table-column prop="block" label="盲板抽堵作业"/>
						<el-table-column fixed="right" label="操作" align="center" width="250">
							<template #default="scope">
								<el-button link type="primary" size="small" :icon="View" @click="viewRecord(scope.row)">查看</el-button>
								<el-button link type="primary" size="small" :icon="Edit" @click="editRecordBtn(scope.$index, scope.row)">修改</el-button>
								<el-button link type="danger" size="small" :icon="Delete" @click="deleteRecordBtn(scope.row)">删除</el-button>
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
								:total="totalSize"
								@size-change="handleSizeChange"
								@current-change="handleCurrentChange"
						/>
					</div>
				</div>
			</div>
		</div>
		<el-dialog v-model="dialogDetails" title="作业预约">
			<el-form :model="details" label-width="120px">
				<el-form-item label="申请部门">
					<el-input
							v-model="details.department"
							readonly
					/>
				</el-form-item>
				<el-form-item label="预约时间">
					<el-input
							v-model="details.time"
							readonly
					/>
				</el-form-item>
				<el-form-item label="动火作业">
					<el-input
							v-model="details.fireWork"
							readonly
					/>
				</el-form-item>
				<el-form-item label="受限空间作业">
					<el-input
							v-model="details.spaceWork"
							readonly
					/>
				</el-form-item>
				<el-form-item label="吊装作业">
					<el-input
							v-model="details.hangWork"
							readonly
					/>
				</el-form-item>
				<el-form-item label="动土作业">
					<el-input
							v-model="details.dirtyWork"
							readonly
					/>
				</el-form-item>
				<el-form-item label="断路作业">
					<el-input
							v-model="details.cut"
							readonly
					/>
				</el-form-item>
				<el-form-item label="高处作业">
					<el-input
							v-model="details.high"
							readonly
					/>
				</el-form-item>
				<el-form-item label="临时用电作业">
					<el-input
							v-model="details.tempUse"
							readonly
					/>
				</el-form-item>
				<el-form-item label="盲板抽堵作业">
					<el-input
							v-model="details.block"
							readonly
					/>
				</el-form-item>
			</el-form>
			<template #footer>
			  <span class="dialog-footer">
				<el-button type="primary" @click="dialogDetails = false">确认</el-button>
			  </span>
			</template>
		</el-dialog>
		<el-dialog v-model="dialogAddRecord" title="作业预约编辑" @close="closeAdd" @open="openAdd">
			<el-form :model="addRecord" label-width="120px" ref="addRef" :rules="addRules">
				<el-form-item label="申请部门" prop="department">
					<el-cascader v-model="addRecord.department" :options="departmentList" :props="casProps" :show-all-levels="false" @change="handleChange" />
				</el-form-item>
				<el-form-item label="预约时间" prop="time">
					<el-date-picker
							v-model="addRecord.time"
							type="datetime"
							format="YYYY/MM/DD HH:mm:ss" value-format="YYYY-MM-DD HH:mm:ss"
					/>
				</el-form-item>
				<el-form-item label="动火作业">
					<el-input
							v-model="addRecord.fireWork"
					/>
				</el-form-item>
				<el-form-item label="受限空间作业">
					<el-input
							v-model="addRecord.spaceWork"
					/>
				</el-form-item>
				<el-form-item label="吊装作业">
					<el-input
							v-model="addRecord.hangWork"
					/>
				</el-form-item>
				<el-form-item label="动土作业">
					<el-input
							v-model="addRecord.dirtyWork"
					/>
				</el-form-item>
				<el-form-item label="断路作业">
					<el-input
							v-model="addRecord.cut"
					/>
				</el-form-item>
				<el-form-item label="高处作业">
					<el-input
							v-model="addRecord.high"
					/>
				</el-form-item>
				<el-form-item label="临时用电作业">
					<el-input
							v-model="addRecord.tempUse"
					/>
				</el-form-item>
				<el-form-item label="盲板抽堵作业">
					<el-input
							v-model="addRecord.block"
					/>
				</el-form-item>
			</el-form>
			<template #footer>
			  <span class="dialog-footer">
				<el-button type="warning" @click="dialogAddRecord = false" size="default" plain>取消</el-button>
				<el-button type="primary" @click="confirmAddRecord(addRef)" size="default">确认</el-button>
			  </span>
			</template>
		</el-dialog>
	</div>
</template>

<script lang="ts">
	import {toRefs, reactive, ref, onMounted, defineAsyncComponent} from 'vue';
	import { storeToRefs } from 'pinia';
	import { initBackEndControlRoutes } from '/@/router/backEnd';
	import { useUserInfo } from '/@/stores/userInfo';
	import { Session } from '/@/utils/storage';
	import { Edit, View, Plus, Delete, Refresh, Search, Download } from '@element-plus/icons-vue';
	import { ElTable, ElMessage, ElMessageBox } from 'element-plus'
	import type { FormInstance, FormRules, UploadProps, UploadUserFile } from 'element-plus'
	import { teamManageApi } from '/@/api/systemManage/basicDateManage/personShiftManage/teamManage';

	// 定义接口来定义对象的类型
	interface stateType {
		tableData: Array<any>;
		departmentList: Array<any>;
		department:string;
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
		workPermitNo: string;
		workType: number | null;
		totalSize: number;
		addRecord: {

		};
		details: {

		};
		workTypeList: Array<any>
	}

	export default {
		name: 'workReservation',
		components: {},
		setup() {
			const userInfo = useUserInfo();
			const { userInfos } = storeToRefs(userInfo);
			const state = reactive<stateType>({
				pageIndex: 1,
				pageSize: 10,
				totalSize: 0,
				chosenIndex: null,
				workPermitNo: '',
				workType: null,
				tableData: [],
				departmentList: [],
				department: '',
				casProps: {
					expandTrigger: 'hover',
					emitPath: false,
					value: 'depId',
					label: 'depName',
					checkStrictly: true
				},
				multipleSelection: [],
				dialogDetails: false,
				dialogAddRecord: false,
				deleteDialog: false,
				deleteSetDialog: false,
				addRecord: {},
				details: {},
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
				]
			});

			const addRef = ref<FormInstance>();
			const addRules = reactive<FormRules>({
				workPermitNo: [{ required: true, message: '该内容不能为空', trigger: 'blur' }],
				workType: [{ required: true, message: '该内容不能为空', trigger: 'blur' }],
				combustible: [{ required: true, message: '该内容不能为空', trigger: 'blur' }],
				oxygen: [{ required: true, message: '该内容不能为空', trigger: 'blur' }],
				carbonMonoxide: [{ required: true, message: '该内容不能为空', trigger: 'blur' }],
				hydrogenSulfide: [{ required: true, message: '该内容不能为空', trigger: 'blur' }],
				info: [{ required: true, message: '该内容不能为空', trigger: 'blur' }]
			});

			// 页面载入时执行方法
			onMounted(() => {
				// getListByPage()
				getAllDepartment()
			});

			// 获取部门列表
			const getAllDepartment = async () => {
				let res = await teamManageApi().getAllDepartment();
				if (res.data.code === '200') {
					state.departmentList = JSON.parse(JSON.stringify(res.data.data))
				} else {
					ElMessage({
						type: 'warning',
						message: res.data.msg
					});
				}
			};

			// 分页获取气体检测列表
			const getListByPage = async () => {
				getAll()
				const data = { pageSize: state.pageSize, pageIndex: state.pageIndex, searchParams: { workType: state.workType, workPermitNo: state.workPermitNo } };
				let res = await workProcessApi().getDetectionListPage(data);
				if (res.data.code === '200') {
					state.tableData = JSON.parse(JSON.stringify(res.data.data))
					state.totalSize = res.data.total;
				} else {
					ElMessage({
						type: 'warning',
						message: res.data.msg
					});
				}
			};

			// 获取用户列表
			const getAll = async ()=>{
				const res = await workApplyApi().getAllUsers()
				if (res.data.code === '200') {
					state.workerList = JSON.parse(JSON.stringify(res.data.data))
				} else {
					ElMessage({
						type: 'warning',
						message: res.data.msg
					});
				}
			};

			// 关键词查询记录
			const searchRecord = async () => {
				if (state.workPermitNo == ''&& state.workType == null) {
					ElMessage({
						type: 'warning',
						message: '请输入查询关键词'
					});
				} else {
					getListByPage();
				}
			};

			const clearSearch = async () => {
				state.workPermitNo = '';
				state.workType = null;
				getListByPage();
			};

			// 添加气体检测方法
			const addRecord = async (data: any) => {
				let res = await workProcessApi().postDetectionReport(data);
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

			// 点击修改
			const editRecordBtn = (index, row) => {
				state.dialogAddRecord = true;
				state.chosenIndex = index;
				state.addRecord = JSON.parse(JSON.stringify(row));
				console.log(state.addRecord, 'state.addRecord');
			};

			// 新增修改记录
			const confirmAddRecord = async (formEl: FormInstance | undefined) => {
				if (!formEl) return;
				await formEl.validate(async (valid, fields) => {
					if (valid) {
						const data = {
							workPermitNo: state.addRecord.workPermitNo,
							info: state.addRecord.info,
							combustible: Number(state.addRecord.combustible),
							oxygen: Number(state.addRecord.oxygen),
							carbonMonoxide: Number(state.addRecord.carbonMonoxide),
							hydrogenSulfide: Number(state.addRecord.hydrogenSulfide),
							source: 2,
						};
						await addRecord(data);
						state.dialogAddRecord = false;
						getListByPage();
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


			// 删除班组策略方法
			const deleteRecord = async (data: any) => {
				let res = await teamStrategyApi().deleteRecord(data);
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

			const deleteRecordBtn = (row) => {
				state.deleteId = row.groupStrategyId;
				state.deleteDialog = true;
			};

			const conFirmDelete = () => {
				deleteRecord({ groupStrategyId: state.deleteId });
				state.deleteDialog = false;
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
				searchRecord,
				clearSearch,
				viewRecord,
				editRecordBtn,
				deleteRecordBtn,
				conFirmDelete,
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
	::v-deep(.el-date-editor){
		width: 100%;
	}
	.el-select{
		width: 100%;
	}
	:deep(.el-cascader){
		width: 100% !important;
	}
</style>
