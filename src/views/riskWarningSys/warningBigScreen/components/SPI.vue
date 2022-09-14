<template>
	<div class="charts-cont">
		<div :class="spiChart">
			<el-cascader
				class="spiSe"
				:teleported="false"
				v-model="spiValue"
				:options="spiOptions"
				:props="spiProps"
				:show-all-levels="false"
				@change="handleChange"
			/>
		</div>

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

	interface stateType {
		spiValue: number;
		spiOptions: Array<any>;
		spiChart: string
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
				spiValue: 0,
				spiOptions: [
					{
						value: 0,
						label: '公司级别SPI'
					},
					{
						value: 1,
						label: 'A事业部SPI',
						children: [
							{
								value: 11,
								label: 'A车间SPI'
							},
							{
								value: 12,
								label: 'B车间SPI'
							},
							{
								value: 13,
								label: 'C车间SPI'
							}
						]
					},
					{
						value: 2,
						label: 'B事业部SPI',
						children: [
							{
								value: 21,
								label: 'D车间SPI'
							},
							{
								value: 22,
								label: 'E车间SPI'
							},
							{
								value: 23,
								label: 'F车间SPI'
							}
						]
					}
				],
				spiChart: 'spi-dark'
			})
			const spiProps = {
				expandTrigger: 'hover',
				checkStrictly: true
			}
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
						bottom: '4%',
					},
					xAxis: [
						{
							type: 'category',
							boundaryGap: false,
							data: ['一月', '二月', '三月', '四月', '五月', '六月', '七月', '八月', '九月', '十月', '十一月', '十二月'],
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
						{
							name: '危险线',
							data: [1000, 1000, 1000, 1000, 1000, 1000, 1000, 1000, 1000, 1000, 1000, 1000],
							type: 'line',
							lineStyle:{
								width: 0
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
											color: "rgba(216,55,55)", // 线处的颜色
										},
										{
											offset: 0.9,
											color: "rgba(216,55,55,.1)", // 坐标轴处的颜色
										},
									],
								}
							},
							showSymbol: false,
							// stack: 'Total',
							smooth: true
						},
						{
							name: '警告线',
							data: [750, 750, 750, 750, 750, 750, 750, 750, 750, 750, 750, 750],
							type: 'line',
							lineStyle:{
								width: 0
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
											color: "rgba(235,194,80)", // 线处的颜色
										},
										{
											offset: 0.9,
											color: "rgba(235,194,80,.1)", // 坐标轴处的颜色
										},
									],
								}
							},
							showSymbol: false,
							// stack: 'Total',
							smooth: true
						},
						{
							name: '注意线',
							data: [500, 500, 500, 500, 500, 500, 500,500, 500, 500, 500, 500],
							type: 'line',
							lineStyle:{
								width: 0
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
									]
								},
							},
							showSymbol: false,
							// stack: 'Total',
							smooth: true
						},
						{
							name: 'SPI预警指数值',
							data: [450, 632, 501, 434, 390, 530, 520,750, 632, 401, 634, 590],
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

			const getTheme =()=>{
				if(screenTheme.value.isDark){
					state.spiChart =  'spi-dark'
				}else{
					state.spiChart =  'spi-light'
				}
			}

			watchEffect(() => {
				if(props.theme){
					state.spiChart =  'spi-dark'
				}else{
					state.spiChart =  'spi-light'
				}
			})

			function fontSize(val){
				let nowClientWidth = document.documentElement.clientWidth;
				return val * (nowClientWidth/1920) * Number(props.size);
			}

			// 页面载入时执行方法
			onMounted(() => {
				initSpi();
				getTheme();
			});

			return {
				spi,
				Search,
				spiProps,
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

		.spi-dark{
			position: absolute;
			width: 25% !important;
			top: 0;
			left: 2rem;
			z-index: 99999;

			::v-deep(.el-cascader){
				width: 100% !important;
			}
			::v-deep(.el-popper){
				background-color: rgba(10,31,92,1);
				border: 1px solid rgba(17,254,238,.4);
				color: #11FEEE;
				.el-cascader-node__label{
					color: #11FEEE;
				}
				.el-icon{
					color: #11FEEE;
				}
				.el-cascader-node{
					&:hover{
						background: #0049af;
					}
				}
			}
			::v-deep(.el-popper__arrow){
				&::before{
					background-color: rgba(10,31,92,.6) !important;
					border: 1px solid rgba(17,254,238,.4);
				}
			}
			::v-deep(.el-input__wrapper){
				width: 20%;
				box-shadow: none;
				border: 1px solid rgba(17,254,238,.2);
				background: rgba(10,31,92,.6) !important;
				height: 2.5rem;
				color: #11FEEE;

				input{
					font-size: 1.25rem;
					color: #11FEEE;
				}
				.el-icon{
					color: #11FEEE;
				}
			}
		}

		.spi-light{
			position: absolute;
			width: 25% !important;
			top: 0;
			left: 2rem;
			z-index: 99999;

			::v-deep(.el-cascader){
				width: 100% !important;
			}
			::v-deep(.el-popper){
				background-color: #fff;
				border: 1px solid #ccc;
				color: #000;
				.el-cascader-node__label{
					color: #000;
				}
				.el-icon{
					color: #000;
				}
				.el-cascader-node{
					&:hover{
						background: #ccc;
					}
				}
			}
			::v-deep(.el-popper__arrow){
				&::before{
					background-color: #fff !important;
					border: 1px solid #ccc;
				}
			}
			::v-deep(.el-input__wrapper){
				width: 20%;
				box-shadow: none;
				border: 1px solid #ccc;
				background: #fff !important;
				height: 2.5rem;
				color: #000;

				input{
					font-size: 1.25rem;
					color: #000;
				}
				.el-icon{
					color: #000;
				}
			}
		}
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
