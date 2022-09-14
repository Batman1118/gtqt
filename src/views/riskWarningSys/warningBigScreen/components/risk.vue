<template>
	<div class="charts-cont">
		<el-select :class="selector" v-model="month" placeholder="Select" :teleported="false" size="default">
			<el-option
					v-for="item in optionList"
					:key="item.value"
					:label="item.label"
					:value="item.value"
			/>
		</el-select>
		<div v-show="curValue===true" class="risk" :id="risk1"></div>
		<div v-show="curValue===false" class="risk" :id="risk2"></div>
	</div>
</template>

<script lang="ts">
	import { toRefs, reactive, defineComponent, ref, defineAsyncComponent, onMounted, nextTick, onBeforeUnmount, watchEffect } from 'vue';
	import { storeToRefs } from 'pinia';
	import { initBackEndControlRoutes } from '/@/router/backEnd';
	import {useUserInfo} from "/@/stores/userInfo";
	import { Session } from '/@/utils/storage';
	import { Search } from '@element-plus/icons-vue'
	import { ElMessage } from 'element-plus'
	import type { FormInstance, FormRules } from 'element-plus'
	import { workApplyApi } from '/@/api/specialWorkSystem/workApply';
	import * as echarts from 'echarts';
	import '/@/theme/bigScreen.css'
	import {useScreenTheme} from "/@/stores/screenTheme";


	interface stateType {
		curValue: boolean,
		month: number,
		optionList: Array<any>,
		selector: string
	}
	export default defineComponent({
		name: 'risk',
		components: {},
		props:{
			size: Number,
			theme: Boolean
		},
		setup(props) {
			const userInfo = useUserInfo()
			const { userInfos } = storeToRefs(userInfo);
			const screenThemes = useScreenTheme()
			const { screenTheme }  = storeToRefs(screenThemes);
			const risk1 = ref("eChartRisk1" + Date.now() + Math.random())
			const risk2 = ref("eChartRisk2" + Date.now() + Math.random())
			const state = reactive<stateType>({
				curValue: true,
				month: 0,
				optionList: [
					{
						label: '年度',
						value: 0
					},
					{
						label: '一月',
						value: 1
					},
					{
						label: '二月',
						value: 2
					},
					{
						label: '三月',
						value: 3
					},
					{
						label: '四月',
						value: 4
					},
					{
						label: '五月',
						value: 5
					},
					{
						label: '六月',
						value: 6
					},
					{
						label: '七月',
						value: 7
					},
					{
						label: '八月',
						value: 8
					},
					{
						label: '九月',
						value: 9
					},
					{
						label: '十月',
						value: 10
					}
				],
				selector: 'select-dark'
			})

			const swi = setInterval(()=>{
				state.curValue = !state.curValue
				if(state.curValue == true){
					nextTick(()=>{
						initRisk1()
					})
				}else{
					nextTick(()=>{
						initRisk2()
					})
				}

			},5000)

			type EChartsOption = echarts.EChartsOption
			// 隐患整改情况
			const initRisk1 =()=>{
				let dom = document.getElementById(risk1.value);
				let myChart = echarts.init(dom);

				let option: EChartsOption;

				option = {
					tooltip: {
						trigger: 'axis',
						axisPointer: {
							// Use axis to trigger tooltip
							type: 'shadow' // 'shadow' as default; can also be 'line' or 'shadow'
						}
					},
					legend: {
						top: '1%',
						left: 'center',
						itemWidth: fontSize(10),
						itemHeight: fontSize(8),
						textStyle:{
							color: 'auto',
							fontSize: fontSize(12)
						}
					},
					grid: {
						left: '2%',
						right: '4%',
						bottom: '0',
						containLabel: true
					},
					xAxis: {
						type: 'category',
						// data: ['一月', '二月', '三月', '四月', '五月', '六月', '七月', '八月', '九月', '十月', '十一月', '十二月'],
						data: ['企业总', 'A部门', 'B部门', 'C部门', 'D部门', 'E部门'],
						axisLine:{
							show: true,
							lineStyle:{
								color: '#999'
							}
						},
						axisLabel:{
							color: '#999'
						}
					},
					yAxis: {
						type: 'value',
						axisLine:{
							show: true,
							lineStyle:{
								type: 'dotted'
							}
						},
						axisLabel:{
							color: '#999'
						},
						splitLine:{
							show: false
						}
					},
					series: [
						{
							name: '可能造成死亡的',
							type: 'bar',
							stack: 'total',
							label: {
								show: false
							},
							emphasis: {
								focus: 'series'
							},
							// data: [320, 302, 301, 334, 390, 330, 320, 301, 334, 390, 330, 320]
							data: [320, 302, 301, 334, 390, 330],
							barCategoryGap: '50%'
						},
						{
							name: '可能造成重伤的',
							type: 'bar',
							stack: 'total',
							label: {
								show: false
							},
							emphasis: {
								focus: 'series'
							},
							// data: [120, 132, 101, 134, 90, 230, 210, 132, 101, 134, 90, 230]
							data: [120, 132, 101, 134, 90, 230],
							barCategoryGap: '50%'
						},
						{
							name: '可能造成轻伤的',
							type: 'bar',
							stack: 'total',
							label: {
								show: false
							},
							emphasis: {
								focus: 'series'
							},
							// data: [220, 182, 191, 234, 290, 330, 310, 191, 234, 290, 330, 310]
							data: [220, 182, 191, 234, 290, 330],
							barCategoryGap: '50%'
						}
					]
				};

				option && myChart.setOption(option);
				window.addEventListener("resize",function (){
					myChart.resize();
				});
				echarts.init(document.getElementById(risk2.value)).dispose()
			}

			const initRisk2 =()=>{
				let dom = document.getElementById(risk2.value);
				let myChart = echarts.init(dom);

				let option: EChartsOption;

				option = {
					tooltip: {
						trigger: 'axis',
						axisPointer: {
							// Use axis to trigger tooltip
							type: 'shadow' // 'shadow' as default; can also be 'line' or 'shadow'
						}
					},
					legend: {
						top: '1%',
						left: 'center',
						itemWidth: fontSize(10),
						itemHeight: fontSize(8),
						textStyle:{
							color: 'auto',
							fontSize: fontSize(12)
						}
					},
					grid: {
						left: '2%',
						right: '4%',
						bottom: '0',
						containLabel: true
					},
					xAxis: {
						type: 'category',
						// data: ['一月', '二月', '三月', '四月', '五月', '六月', '七月', '八月', '九月', '十月', '十一月', '十二月'],
						data: ['F部门', 'G部门', 'H部门', 'I部门', 'J部门', 'K部门'],
						axisLine:{
							show: true,
							lineStyle:{
								color: '#999'
							}
						},
						axisLabel:{
							color: '#999'
						}
					},
					yAxis: {
						type: 'value',
						axisLine:{
							show: true,
							lineStyle:{
								type: 'dotted'
							}
						},
						axisLabel:{
							color: '#999'
						},
						splitLine:{
							show: false
						}
					},
					series: [
						{
							name: '可能造成死亡的',
							type: 'bar',
							stack: 'total',
							label: {
								show: false
							},
							emphasis: {
								focus: 'series'
							},
							// data: [320, 302, 301, 334, 390, 330, 320, 301, 334, 390, 330, 320]
							data: [320, 301, 334, 390, 330, 320],
							barCategoryGap: '50%'
						},
						{
							name: '可能造成重伤的',
							type: 'bar',
							stack: 'total',
							label: {
								show: false
							},
							emphasis: {
								focus: 'series'
							},
							// data: [120, 132, 101, 134, 90, 230, 210, 132, 101, 134, 90, 230]
							data: [90, 230, 210, 132, 101, 134],
							barCategoryGap: '50%'
						},
						{
							name: '可能造成轻伤的',
							type: 'bar',
							stack: 'total',
							label: {
								show: false
							},
							emphasis: {
								focus: 'series'
							},
							// data: [220, 182, 191, 234, 290, 330, 310, 191, 234, 290, 330, 310]
							data: [290, 330, 310, 191, 234, 290],
							barCategoryGap: '50%'
						}
					]
				};

				option && myChart.setOption(option);
				window.addEventListener("resize",function (){
					myChart.resize();
				});
				echarts.init(document.getElementById(risk1.value)).dispose()
			}

			const getTheme =()=>{
				if(screenTheme.value.isDark){
					state.selector =  'select-dark'
				}else{
					state.selector =  'select-light'
				}
			}

			watchEffect(() => {
				if(props.theme){
					state.selector =  'select-dark'
				}else{
					state.selector =  'select-light'
				}
			})

			function fontSize(val){
				let nowClientWidth = document.documentElement.clientWidth;
				return val * (nowClientWidth/1920) * Number(props.size);
			}

			// 页面载入时执行方法
			onMounted(() => {
				initRisk1();
				getTheme();
			});

			onBeforeUnmount(() =>{
				clearInterval(swi)
			})

			return {
				risk1,
				risk2,
				Search,
				fontSize,
				...toRefs(state)
			};
		},
	});
</script>

<style scoped lang="scss">
	.charts-cont{
		width: 100%;
		height: 100%;
		padding: 5% 5% 2%;
		position: relative;
		.select-dark{
			position: absolute;
			z-index: 999;
			top: -20px;
			right: 1.5rem;
			width: 30%;
			height: 20px;
			margin-right: 0.8rem;

			::v-deep(.el-popper){
				background-color: rgba(10,31,92,1);
				border: 1px solid rgba(17,254,238,.4);
				color: #11FEEE;
				.el-select-dropdown__item{
					color: #11FEEE;
				}
				.el-select-dropdown__item.hover{
					background: #0049af;
				}
			}
			::v-deep(.el-popper__arrow){
				&::before{
					background-color: rgba(10,31,92,.6) !important;
					border: 1px solid rgba(17,254,238,.4);
				}
			}
			::v-deep(.el-input__wrapper){
				box-shadow: none;
				border: 1px solid rgba(17,254,238,.2);
				background: rgba(10,31,92,.6) !important;
				height: 1.5rem;
				color: #11FEEE;

				input{
					font-size: 0.8rem;
					color: #11FEEE;
				}
				.el-icon{
					color: #11FEEE;
				}
			}
		}

		.select-light{
			position: absolute;
			z-index: 999;
			top: -20px;
			right: 1.5rem;
			width: 30%;
			height: 20px;
			margin-right: 0.8rem;

			::v-deep(.el-popper){
				background-color: rgba(255,255,255,1);
				border: 1px solid #ccc;
				color: #fff;
				.el-select-dropdown__item{
					color: #000;
				}
				.el-select-dropdown__item.hover{
					background: #ccc;
				}
			}
			::v-deep(.el-popper__arrow){
				&::before{
					background-color: rgba(255,255,255,.6) !important;
					border: 1px solid #ccc;
				}
			}
			::v-deep(.el-input__wrapper){
				box-shadow: none;
				border: 1px solid #ccc;
				background: #fff !important;
				height: 1.5rem;
				color: #fff;

				input{
					font-size: 0.8rem;
					color: #000;
				}
				.el-icon{
					color: #000;
				}
			}
		}

		.risk{
			width: 100%;
			height: 100%;
		}
	}
	.home-container {
		height: 100%;
		overflow: hidden;
		position: relative;
		.el-row{
			margin-bottom: 20px;
		}
		.el-row:last-child {
			margin-bottom: 0;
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
		.el-cascader{
			width: 100% !important;
		}
	}
</style>
