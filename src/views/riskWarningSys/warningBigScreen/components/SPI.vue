<template>
	<div class="charts-cont">
		<div class="spi" :id="spi">

		</div>
	</div>
</template>

<script lang="ts">
	import {toRefs, reactive, defineComponent, ref, defineAsyncComponent, onMounted, watchEffect} from 'vue';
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
	import {teamManageApi} from "/@/api/systemManage/basicDateManage/personShiftManage/teamManage";
	import {riskWarningApi} from "/@/api/riskWarning";

	interface stateType {
		spiData: Array<any>;
		year: string;
		monthList: Array<string>;
		valueList: Array<string>
	}
	export default defineComponent({
		name: 'SPI',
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
			const spi = ref("eChartSpi" + Date.now() + Math.random())
			const state = reactive<stateType>({
				spiData: [],
				year: '',
				monthList: [],
				valueList: [],
			})

			// 获取spi数据
			const getSpiData = async () => {
				let res = await riskWarningApi().getSpiData(screenTheme.value.depId);
				if (res.data.code === '200') {
					state.spiData = JSON.parse(JSON.stringify(res.data.data))
					state.monthList = Array.from(state.spiData, ({ month }) => month + '月');
					state.valueList = Array.from(state.spiData, ({ spiVal }) => spiVal);
					state.year = res.data.data[0].year
					initSpi()
				} else {
					ElMessage({
						type: 'warning',
						message: res.data.msg
					});
				}
			};
			type EChartsOption = echarts.EChartsOption
			// 隐患整改情况
			const initSpi =()=>{
				let dom = document.getElementById(spi.value);
				let myChart = echarts.init(dom);

				let option: EChartsOption;

				option = {
					legend: {
						data: ['注意线', '警告线', '危险线', 'SPI预警指数值'],
						top: '2%',
						right: '6%',
						textStyle:{
							color: '#999',
							fontSize: fontSize(14)
						}
					},
					color: ['rgba(216,55,55)','rgba(235,194,80)','rgba(147,208,81)'],
					tooltip: {
						trigger: 'axis'
					},
					grid: {
						left: '8%',
						right: '8%',
						bottom: '5%',
					},
					xAxis: [
						{
							type: 'category',
							boundaryGap: false,
							data: state.monthList,
							axisLine:{
								show: true,
								lineStyle:{
									color: '#999'
								}
							},
							splitLine:{
								show: true,
								lineStyle:{
									type: 'dashed',
									color: '#999'
								}
							},
							axisLabel:{
								color: '#999',
							}
						}
					],
					yAxis: [
						{
							type: 'value',
							axisLine:{
								show: true,
								lineStyle:{
									type: 'dotted'
								}
							},
							axisLabel:{
								color: '#ccc'
							},
							splitLine:{
								show: true,
								lineStyle:{
									type: 'dashed',
									color: 'rgba(255,255,255,.4)'
								}
							}
						}
					],
					series: [
						// {
						// 	name: '危险线',
						// 	data: [1000, 1000, 1000, 1000, 1000, 1000, 1000, 1000, 1000, 1000, 1000, 1000],
						// 	type: 'line',
						// 	lineStyle:{
						// 		width: 0
						// 	},
						// 	areaStyle: {
						// 		color: {
						// 			x: 0,
						// 			y: 0,
						// 			x2: 0,
						// 			y2: 1,
						// 			colorStops: [
						// 				{
						// 					offset: 0.1,
						// 					color: "rgba(216,55,55)", // 线处的颜色
						// 				},
						// 				{
						// 					offset: 0.9,
						// 					color: "rgba(216,55,55,.1)", // 坐标轴处的颜色
						// 				},
						// 			],
						// 		}
						// 	},
						// 	showSymbol: false,
						// 	// stack: 'Total',
						// 	smooth: true
						// },
						// {
						// 	name: '警告线',
						// 	data: [750, 750, 750, 750, 750, 750, 750, 750, 750, 750, 750, 750],
						// 	type: 'line',
						// 	lineStyle:{
						// 		width: 0
						// 	},
						// 	areaStyle: {
						// 		color: {
						// 			x: 0,
						// 			y: 0,
						// 			x2: 0,
						// 			y2: 1,
						// 			colorStops: [
						// 				{
						// 					offset: 0.1,
						// 					color: "rgba(235,194,80)", // 线处的颜色
						// 				},
						// 				{
						// 					offset: 0.9,
						// 					color: "rgba(235,194,80,.1)", // 坐标轴处的颜色
						// 				},
						// 			],
						// 		}
						// 	},
						// 	showSymbol: false,
						// 	// stack: 'Total',
						// 	smooth: true
						// },
						// {
						// 	name: '注意线',
						// 	data: [500, 500, 500, 500, 500, 500, 500,500, 500, 500, 500, 500],
						// 	type: 'line',
						// 	lineStyle:{
						// 		width: 0
						// 	},
						// 	areaStyle: {
						// 		color: {
						// 			x: 0,
						// 			y: 0,
						// 			x2: 0,
						// 			y2: 1,
						// 			colorStops: [
						// 				{
						// 					offset: 0.1,
						// 					color: "rgba(147,208,81)", // 线处的颜色
						// 				},
						// 				{
						// 					offset: 0.9,
						// 					color: "rgba(147,208,81,.2)", // 坐标轴处的颜色
						// 				},
						// 			]
						// 		},
						// 	},
						// 	showSymbol: false,
						// 	// stack: 'Total',
						// 	smooth: true
						// },
						{
							name: 'SPI预警指数值',
							data: state.valueList,
							type: 'line',
							triggerLineEvent: true,
							label:{
								show: true,
								color: '#23E5E5',
								fontSize: fontSize(12)
							},
							lineStyle:{
								width: 2,
								color: '#23E5E5'
							},
							areaStyle: {
								color: {
									x: 0,
									y: 0,
									x2: 0,
									y2: 1,
									colorStops: [
										{
											offset: 0.1,
											color: "rgba(147,208,81)", // 线处的颜色
										},
										{
											offset: 0.9,
											color: "rgba(147,208,81,.2)", // 坐标轴处的颜色
										},
									],
								}
							},
							itemStyle:{
								color: '#23E5E5',
								borderColor: '#fff',
								borderWidth: 4
							},
							smooth: true
						}
					]
				};

				option && myChart.setOption(option);
				window.addEventListener("resize",function (){
					myChart.resize();
				});
			}


			watchEffect(() => {
				getSpiData()
			})

			function fontSize(val){
				let nowClientWidth = document.documentElement.clientWidth;
				return val * (nowClientWidth/1920) * Number(props.size);
			}

			// 页面载入时执行方法
			onMounted(() => {
				getSpiData();
				initSpi();
			});

			return {
				spi,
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
		padding: 2%;
		position: relative;

		.spi{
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
