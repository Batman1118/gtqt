<template>
	<div class="home-container">
		<el-scrollbar height="100%">
		<el-row class="homeCard">
			<el-col :span="12">
				<div class="grid-content topInfo">
					<el-date-picker
							v-model="searchTime"
							type="datetime"
							placeholder="预约时间"
							size="large"
							style="width: 100%;white-space: nowrap;margin-right: 20px"
					/>
					<el-select v-model="typeValue" placeholder="请选择预约类型" style="width: 100%">
						<el-option label="类型1" value="类型1"/>
						<el-option label="类型2" value="类型2"/>
						<el-option label="类型3" value="类型3"/>
					</el-select>
					<el-button type="primary">查询历史</el-button>
					<el-button plain>重置</el-button>
					<el-button type="primary" @click="dialogChartsVisible = true">查看统计图表</el-button>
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
					<el-table-column type="index" label="序号" width="120" />
					<el-table-column prop="time" label="预约时间" width="150" />
					<el-table-column prop="department" label="预约部门" width="180" />
					<el-table-column prop="dirtyWork" label="动土作业" width="100" />
					<el-table-column prop="fireWork" label="动火作业" width="100" />
					<el-table-column prop="hangWork" label="吊装作业" width="100" />
					<el-table-column prop="spaceWork" label="受限空间作业"/>
					<el-table-column prop="cut" label="断路作业"/>
					<el-table-column prop="high" label="高处作业" />
					<el-table-column prop="block" label="盲板抽堵作业"/>
					<el-table-column prop="tempUse" label="临时用电作业"/>
					<el-table-column fixed="right" label="操作" align="center" width="250">
						<template #default="scope">
							<el-button link type="primary" size="small" :icon="View" @click="viewRecord(scope.row)">查看</el-button>
							<el-button link type="primary" size="small" :icon="Edit" @click="editRecord(scope.$index ,scope.row)">修改</el-button>
							<el-button link type="danger" size="small" :icon="Delete" @click="deleteRecord(scope.$index)">删除</el-button>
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
		<el-dialog v-model="dialogChartsVisible" title="统计图表" @opened="openChart">
			<el-row>
				<div class="grid-content">
					<div style="margin-bottom: 10px">日期查询：</div>
					<div class="block">
						<el-date-picker
								v-model="dateRange"
								type="daterange"
								unlink-panels
								range-separator="至"
								start-placeholder="开始日期"
								end-placeholder="截止日期"
								:shortcuts="shortcuts"
								size="large"
						/>
					</div>
				</div>
			</el-row>
			<el-row>
				<div class="grid-content">
					<div style="margin-bottom: 10px">部门查询：</div>
					<div>
						<el-cascader
								v-model="departmentName"
								:options="departmentOptions"
								:props="{expandTrigger: 'hover'}"
								@change="handleChange"
						/>
					</div>
				</div>
			</el-row>
			<div ref="myChart" style="width: 100%;height:400px;"></div>
		</el-dialog>
		<el-dialog v-model="dialogDetails" title="作业预约">
			<el-form :model="details" label-width="120px">
				<el-form-item label="预约时间">
					<el-input
							v-model="details.time"
							readonly
					/>
				</el-form-item>
				<el-form-item label="预约部门">
					<el-input
							v-model="details.department"
							readonly
					/>
				</el-form-item>
				<el-form-item label="动土作业">
					<el-input
							v-model="details.dirtyWork"
							readonly
					/>
				</el-form-item>
				<el-form-item label="动火作业">
					<el-input
							v-model="details.fireWork"
							readonly
					/>
				</el-form-item>
				<el-form-item label="吊装作业">
					<el-input
							v-model="details.hangWork"
							readonly
					/>
				</el-form-item>
				<el-form-item label="受限空间作业">
					<el-input
							v-model="details.spaceWork"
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
				<el-form-item label="盲板抽堵作业">
					<el-input
							v-model="details.block"
							readonly
					/>
				</el-form-item>
				<el-form-item label="临时用电作业">
					<el-input
							v-model="details.tempUse"
							readonly
					/>
				</el-form-item>
				<el-form-item>
					<el-button type="primary" @click="dialogDetails = false" size="default">确认</el-button>
				</el-form-item>
			</el-form>
		</el-dialog>
		<el-dialog v-model="dialogAddRecord" title="作业预约编辑" @close="closeAdd">
			<el-form :model="addRecord" label-width="120px" ref="addRef" :rules="addRules">
				<el-form-item label="预约时间" prop="time">
					<el-date-picker
							v-model="addRecord.time"
							type="datetime"
							format="YYYY/MM/DD HH:mm:ss" value-format="YYYY-MM-DD HH:mm:ss"
					/>
				</el-form-item>
				<el-form-item label="预约部门" prop="department">
					<el-select v-model="addRecord.department" placeholder="请选择">
						<el-option label="部门一" value="部门一" />
						<el-option label="部门二" value="部门二" />
					</el-select>
				</el-form-item>
				<el-form-item label="动土作业">
					<el-input
							v-model="addRecord.dirtyWork"
					/>
				</el-form-item>
				<el-form-item label="动火作业">
					<el-input
							v-model="addRecord.fireWork"
					/>
				</el-form-item>
				<el-form-item label="吊装作业">
					<el-input
							v-model="addRecord.hangWork"
					/>
				</el-form-item>
				<el-form-item label="受限空间作业">
					<el-input
							v-model="addRecord.spaceWork"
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
				<el-form-item label="盲板抽堵作业">
					<el-input
							v-model="addRecord.block"
					/>
				</el-form-item>
				<el-form-item label="临时用电作业">
					<el-input
							v-model="addRecord.tempUse"
					/>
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
	import * as echarts from 'echarts/core';
	import { TooltipComponent, TooltipComponentOption, GridComponent, GridComponentOption, LegendComponent, LegendComponentOption } from 'echarts/components';
	import { BarChart, BarSeriesOption } from 'echarts/charts';
	import { CanvasRenderer } from 'echarts/renderers';
	echarts.use([
		TooltipComponent,
		GridComponent,
		LegendComponent,
		BarChart,
		CanvasRenderer
	]);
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
			const typeValue = ref('')
			const dialogChartsVisible = ref(false);
			const dateRange = ref('')
			const departmentName = ref('')
			const departmentOptions = [
				{
					value: 'guide',
					label: 'Guide',
					children: [
						{
							value: 'disciplines',
							label: 'Disciplines',
							children: [
								{
									value: 'consistency',
									label: 'Consistency',
								},
								{
									value: 'feedback',
									label: 'Feedback',
								}
							],
						},
						{
							value: 'navigation',
							label: 'Navigation',
							children: [
								{
									value: 'side nav',
									label: 'Side Navigation',
								},
								{
									value: 'top nav',
									label: 'Top Navigation',
								},
							],
						},
					],
				},
				{
					value: 'component',
					label: 'Component',
				},
				{
					value: 'resource',
					label: 'Resource',
					children: [
						{
							value: 'axure',
							label: 'Axure Components',
						},
						{
							value: 'sketch',
							label: 'Sketch Templates',
						},
						{
							value: 'docs',
							label: 'Design Documentation',
						},
					],
				},
			]
			const handleChange = (value) => {
				console.log(value)
			}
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
							time: '2022-06-29 12:32:52',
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
							time: '2022-06-29 12:32:52',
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
							time: '2022-06-29 12:32:52',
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
				]
			)
			const addRef = ref<FormInstance>()
			const addRules = reactive<FormRules>({
				time:[{required: true, message: '该内容不能为空',trigger:'blur'}],
				department:[{required: true, message: '该内容不能为空',trigger:'blur'}]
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
							tableData.unshift(addRecord.value)
						}else{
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
			const myChart = ref<HTMLElement>()
			const myCharts = ref<any>()
			const openChart =()=>{
				type EChartsOption = echarts.ComposeOption<
						| TooltipComponentOption
						| GridComponentOption
						| LegendComponentOption
						| BarSeriesOption
						>;
				myCharts.value = echarts.init(myChart.value!);
				const option: EChartsOption = {
					tooltip: {
						trigger: 'axis',
						axisPointer: {
							// Use axis to trigger tooltip
							type: 'shadow' // 'shadow' as default; can also be 'line' or 'shadow'
						}
					},
					legend: {},
					grid: {
						left: '3%',
						right: '3%',
						bottom: '3%',
						containLabel: true
					},
					xAxis: {
						type: 'value'
					},
					yAxis: {
						type: 'category',
						data: ['部门A', '部门B', '部门C', '部门D', '部门E', '部门F', '部门G']
					},
					series: [
						{
							name: '动火作业',
							type: 'bar',
							stack: 'total',
							label: {
								show: true
							},
							emphasis: {
								focus: 'series'
							},
							data: [320, 302, 301, 334, 390, 330, 320]
						},
						{
							name: '受限空间作业',
							type: 'bar',
							stack: 'total',
							label: {
								show: true
							},
							emphasis: {
								focus: 'series'
							},
							data: [120, 132, 101, 134, 90, 230, 210]
						},
						{
							name: '吊装作业',
							type: 'bar',
							stack: 'total',
							label: {
								show: true
							},
							emphasis: {
								focus: 'series'
							},
							data: [220, 182, 191, 234, 290, 330, 310]
						},
						{
							name: '动土作业',
							type: 'bar',
							stack: 'total',
							label: {
								show: true
							},
							emphasis: {
								focus: 'series'
							},
							data: [150, 212, 201, 154, 190, 330, 410]
						},
						{
							name: '断路作业',
							type: 'bar',
							stack: 'total',
							label: {
								show: true
							},
							emphasis: {
								focus: 'series'
							},
							data: [820, 832, 901, 934, 1290, 1330, 1320]
						},
						{
							name: '高处作业',
							type: 'bar',
							stack: 'total',
							label: {
								show: true
							},
							emphasis: {
								focus: 'series'
							},
							data: [820, 832, 901, 934, 1290, 1330, 1320]
						},
						{
							name: '临时用电作业',
							type: 'bar',
							stack: 'total',
							label: {
								show: true
							},
							emphasis: {
								focus: 'series'
							},
							data: [820, 832, 901, 934, 1290, 1330, 1320]
						},
						{
							name: '盲板抽堵作业',
							type: 'bar',
							stack: 'total',
							label: {
								show: true
							},
							emphasis: {
								focus: 'series'
							},
							data: [820, 832, 901, 934, 1290, 1330, 1320]
						}
					]
				};

				option && myCharts.value.setOption(option);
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
