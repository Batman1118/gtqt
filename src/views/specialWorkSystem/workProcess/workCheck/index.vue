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
						<el-table-column property="checkInfo" label="检查内容"/>
						<el-table-column property="result" label="检查结果">
							<template #default="scope">
								<span :class="scope.row.result == '异常' ? 'red': ''">{{ scope.row.result }}</span>
							</template>
						</el-table-column>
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
		<el-dialog v-model="dialogDetails" title="检查记录">
			<el-form :model="details" label-width="120px">
				<el-form-item label="作业证编号">
					<el-input v-model="details.id" readonly/>
				</el-form-item>
				<el-form-item label="作业类型">
					<el-input v-model="details.workType" readonly/>
				</el-form-item>
				<el-form-item label="检查内容">
					<el-input v-model="details.checkInfo" readonly/>
				</el-form-item>
				<el-form-item label="检查结果">
					<el-input v-model="details.result" readonly/>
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
				<el-form-item label="作业类型" prop="workType">
					<el-select v-model="addRecord.workType">
						<el-option
								v-for="item in workTypeList"
								:key="item.id"
								:label="item.name"
								:value="item.id"
						/>
					</el-select>
				</el-form-item>
				<el-form-item label="检查内容" prop="checkInfo">
					<el-input v-model="addRecord.checkInfo"> </el-input>
				</el-form-item>
				<el-form-item label="检查结果" prop="result">
					<el-select v-model="addRecord.result">
						<el-option label="正常" value="0"/>
						<el-option label="异常" value="1"/>
					</el-select>
				</el-form-item>
				<el-form-item label="现场照片" prop="photos">
					<el-upload accept="image/*" :on-exceed="showTip" :on-preview="handlePictureCardPreview" :limit='imgLimit' v-model:file-list="fileList" :http-request="upload" :action="uploadUrl" list-type="picture-card" :on-remove="handleRemove" :before-remove="beforeRemove" :before-upload="getUploadUrl">
						<el-icon><Plus /></el-icon>
						<template #tip>
							<div class="el-upload__tip">上传jpg/png图片尺寸小于500KB,最多可上传3张</div>
						</template>
					</el-upload>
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
		<el-dialog v-model="dialogVisible">
			<img w-full :src="dialogImageUrl" alt="Preview Image" />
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
	import { ElTable, ElMessage, ElMessageBox } from 'element-plus'
	import type { FormInstance, FormRules, UploadProps, UploadUserFile } from 'element-plus'
	import { teamManageApi } from '/@/api/systemManage/basicDateManage/personShiftManage/teamManage';
	import {workApplyApi} from "/@/api/specialWorkSystem/workApply";
	import axios from "axios";

	// 定义接口来定义对象的类型
	interface stateType {
		tableData: Array<any>;
		imgLimit: number;
		fileList: Array<file>,
		uploadUrl: string,
		isOverSize: Boolean,
		dialogVisible: Boolean,
		dialogImageUrl: string | null,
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
		searchType: number | null
		totalSize: number;
		addRecord: {};
		details: {};
		workTypeList: Array<any>
	}
	interface file {
		url: string;
	}
	export default {
		name: 'workCheck',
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
				isOverSize: false,
				fileList: [],
				imgLimit: 3,
				uploadUrl: '',
				dialogVisible: false,
				dialogImageUrl: null,
				tableData: [
					{
						id: 'GTXH-0000001',
						workType: '动火作业',
						checkInfo: '动火作业检查',
						result: '正常',
						desc: 'A车间动火作业过程检查',
						name: '李羽飞',
						updateTime: '2022-08-31 12:00:00'
					},
					{
						id: 'GTXH-0000002',
						workType: '动火作业',
						checkInfo: '动火作业检查',
						result: '正常',
						desc: 'B车间动火作业过程气体检查',
						name: '李羽飞',
						updateTime: '2022-08-31 16:31:44'
					},
					{
						id: 'GTXH-0000003',
						workType: '动火作业',
						checkInfo: '动火作业检查',
						result: '异常',
						desc: '',
						name: '李羽飞',
						updateTime: '2022-08-31 17:05:20'
					}
				],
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
				]
			});

			const addRef = ref<FormInstance>();
			const addRules = reactive<FormRules>({
				id: [{ required: true, message: '该内容不能为空', trigger: 'blur' }],
				workType: [{ required: true, message: '该内容不能为空', trigger: 'blur' }],
				checkInfo: [{ required: true, message: '该内容不能为空', trigger: 'blur' }],
				result: [{ required: true, message: '该内容不能为空', trigger: 'blur' }],
				photos: [{ required: true, message: '该内容不能为空', trigger: 'blur' }],
				desc: [{ required: true, message: '该内容不能为空', trigger: 'blur' }],
				name: [{ required: true, message: '该内容不能为空', trigger: 'blur' }],
				updateTime: [{ required: true, message: '该内容不能为空', trigger: 'blur' }]
			});

			// 页面载入时执行方法
			onMounted(() => {
				// getListByPage();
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

			// 图片上传
			const showTip =()=>{
				ElMessage({
					type: 'warning',
					message: '超出文件上传数量'
				});
			}

			const handlePreview: UploadProps['onPreview'] = (uploadFile) => {
				console.log(uploadFile);
			};

			const handlePictureCardPreview = (uploadFile: { url: string }) => {
				state.dialogImageUrl = uploadFile.url!;
				state.dialogVisible = true;
			};

			const getUploadUrl = async (rawFile: any) => {
				const fileSize = rawFile.size / 1024 < 500 ? '1' : '0'
				if(fileSize === '0'){
					ElMessage({
						type: 'warning',
						message: '文件大小不能超过500k。'
					});
					state.isOverSize = true
					return false
				}else{
					const res = await workApplyApi().getUploadUrl(rawFile.name);
					state.addRecord.photos.push(res.data.data.fileName)
					state.uploadUrl = res.data.data.uploadUrl;
				}
			};

			const upload = async (params: any) => {
				let reader = new FileReader();
				reader.readAsArrayBuffer(params.file);
				reader.onload = async () => {
					axios
							.put(state.uploadUrl, reader.result, {
								header: { 'Content-Type': 'multipart/form-data' }
							})
							.then(() => {
								// if (state.fileList.length === 2) {
								// 	state.fileList.splice(0, 1);
								// }
								// console.log(state.form.workDetail.photos,'photos')
							});
				};
			};

			const beforeRemove = (file: {}, fileList: []) => {
				const result = new Promise((resolve, reject) => {
					if(!state.isOverSize){
						ElMessageBox.confirm('此操作将删除该图片, 是否继续?', '提示', {
							confirmButtonText: '确定',
							cancelButtonText: '取消',
							type: 'warning'
						})
								.then(() => {
									// console.log(state.workDetail.photos,'path')
									const list = JSON.parse(JSON.stringify(state.addRecord.photos))
									fileList.map((item,index)=>{
										if(item.uid === file.uid){
											fileList.splice(index,1)
											state.addRecord.photos.splice(index,1)
											// 请求删除接口
											deletePic(false,list[index])
										}
									})
								})
								.catch(() => {
									reject(false);
								});
					}else{
						const list = JSON.parse(JSON.stringify(state.addRecord.photos))
						fileList.map((item,index)=>{
							if(item.uid === file.uid){
								fileList.splice(index,1)
								state.addRecord.photos.splice(index,1)
								deletePic(true,list[index])
							}
						})
						state.isOverSize = false
					}
				});
				return result;
			};

			// 删除图片接口
			const deletePic = async(isOverSize:boolean,fileName:string)=>{
				const res = await workApplyApi().deleteFile({fileName: fileName})
				if (res.data.code === '200') {
					ElMessage({
						type: isOverSize ? 'error' : 'success',
						message: isOverSize ? '上传失败':'删除成功！'
					});
				} else {
					ElMessage({
						type: 'warning',
						message: res.data.msg
					});
				}
			}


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
				showTip,
				handlePreview,
				handlePictureCardPreview,
				getUploadUrl,
				upload,
				beforeRemove,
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
