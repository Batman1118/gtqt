<template>
	<div class="home-container">
		<el-scrollbar height="100%">
		<el-row class="homeCard">
			<el-col :span="16">
				<div class="grid-content topInfo">
					<div>当前所属部门：<span>电工部</span></div>
					<el-date-picker
							v-model="searchTime"
							type="datetime"
							placeholder="预约时间"
							size="large"
							style="width: 100%;white-space: nowrap;margin-right: 20px"
					/>
					<el-select v-model="typeValue" placeholder="请选择预约类型" style="width: 100%">
						<el-option
								v-for="item in reserveOptions"
								:key="item.value"
								:label="item.label"
								:value="item.value"
						/>
					</el-select>
					<el-button type="primary">查询</el-button>
					<el-button plain>重置</el-button>
				</div>
			</el-col>
		</el-row>
		<div class="homeCard">
			<div class="main-card">
				<el-row class="cardTop">
					<el-col :span="12" class="mainCardBtn">
						<el-button type="primary" :icon="Plus" size="default" @click="dialogFormVisible = true">新增预约</el-button>
					</el-col>
				</el-row>
				<el-table :data="tableData" border style="width: 100%" :header-cell-style="{background: '#fafafa'}">
					<el-table-column prop="id" label="编号" width="120" />
					<el-table-column prop="time" label="预约时间" width="150" />
					<el-table-column prop="department" label="预约部门" width="180" />
					<el-table-column prop="dirtyWork" label="动土作业" width="100" />
					<el-table-column prop="fireWork" label="动火作业" width="100" />
					<el-table-column prop="hangWork" label="吊装作业" width="100" />
					<el-table-column prop="spaceWork" label="受限空间作业"/>
					<el-table-column prop="cut" label="断路"/>
					<el-table-column prop="high" label="高处" />
					<el-table-column prop="block" label="盲板抽堵"/>
					<el-table-column prop="tempUse" label="临时用电"/>
					<el-table-column fixed="right" label="操作" align="center" width="180">
						<template #default>
							<el-button link type="primary" size="small">操作</el-button>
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
		<el-dialog v-model="dialogFormVisible" title="新增预约">
			<el-form :model="reservationForm">
				<el-form-item label="我的当前部门" :label-width="formLabelWidth">
					<el-input v-model="reservationForm.department" placeholder="" />
				</el-form-item>
				<el-form-item label="预约作业时间" :label-width="formLabelWidth">
					<el-date-picker
							v-model="reservationForm.time"
							type="date"
							placeholder=""
							size="large"
					/>
				</el-form-item>
				<el-form-item label="预约作业类型" :label-width="formLabelWidth">
					<el-select v-model="reservationForm.type">
						<el-option label="类型1" value="type1" />
						<el-option label="类型2" value="type2" />
					</el-select>
				</el-form-item>
				<el-form-item label="对应作业数量" :label-width="formLabelWidth">
					<el-input v-model="reservationForm.amount" placeholder="" />
				</el-form-item>
			</el-form>
			<template #footer>
			  <span class="dialog-footer">
				<el-button @click="dialogFormVisible = false" size="default">取消</el-button>
				<el-button type="primary" @click="dialogFormVisible = false" size="default">确认</el-button>
			  </span>
			</template>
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
	import { Edit, View, Plus, Delete, Refresh, Search, Upload } from '@element-plus/icons-vue'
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
	export default defineComponent({
		name: 'home',
		setup() {
			const userInfo = useUserInfo()
			const searchTime = ref('')
			const typeValue = ref('')
			const reserveOptions = [
				{
					value: 'Option1',
					label: 'Option1',
				},
				{
					value: 'Option2',
					label: 'Option2',
				},
				{
					value: 'Option3',
					label: 'Option3',
				},
				{
					value: 'Option4',
					label: 'Option4',
				},
				{
					value: 'Option5',
					label: 'Option5',
				},
			];
			const tableData = [
				{
					id: '10801920',
					time: '2022-06-29',
					department: '电工部',
					dirtyWork: '',
					fireWork: '',
					hangWork: '',
					spaceWork: '',
					cut: '',
					high: '',
					block: '',
					tempUse: ''
				},
				{
					id: '10801920',
					time: '2022-06-29',
					department: '电工部',
					dirtyWork: '',
					fireWork: '',
					hangWork: '',
					spaceWork: '',
					cut: '',
					high: '',
					block: '',
					tempUse: ''
				},
				{
					id: '10801920',
					time: '2022-06-29',
					department: '土木',
					dirtyWork: '',
					fireWork: '',
					hangWork: '',
					spaceWork: '',
					cut: '',
					high: '',
					block: '',
					tempUse: ''
				}
			];
			const dialogFormVisible = ref(false);
			const formLabelWidth = '140px';
			const reservationForm = reactive({
				department: '',
				time: '',
				type: '',
				amount: ''
			});
			const { userInfos } = storeToRefs(userInfo);
			const state  = reactive<stateType>({
				homeOne:[{id:1,name:'基础数据权限管理系统'},{id:2,name:'双重预防系统'},{id:3,name:'系统2'},{id:4,name:'系统3'},{id:5,name:'系统4'}],
			});
			// 折线图
			const renderMenu = async (value: string) => {
				Session.set('projectId',value)
				userInfos.value.projectId = value
				await initBackEndControlRoutes();
			};
			return {
				renderMenu,
				searchTime,
				typeValue,
				reserveOptions,
				tableData,
				Plus,
				dialogFormVisible,
				formLabelWidth,
				reservationForm,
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
