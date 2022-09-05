<template>
	<div class="charts-cont">
		<div v-show="curTab === 1" class="train" :id="train1"></div>
		<div v-show="curTab === 2" class="train" :id="train2"></div>
		<div v-show="curTab === 3" class="train" :id="train3"></div>
	</div>
</template>

<script lang="ts">
	import {toRefs, reactive, defineComponent, ref, defineAsyncComponent, onMounted, nextTick, onBeforeUnmount} from 'vue';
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

	interface stateType {
		curTab: number
	}
	export default defineComponent({
		name: 'accident',
		components: {},
		props:{
			size: Number
		},
		setup(props) {
			const userInfo = useUserInfo()
			const { userInfos } = storeToRefs(userInfo);
			const train1 = ref("eChartTrain1" + Date.now() + Math.random())
			const train2 = ref("eChartTrain2" + Date.now() + Math.random())
			const train3 = ref("eChartTrain3" + Date.now() + Math.random())
			const state = reactive<stateType>({
				curTab: 1
			})

			// const changeTab=()=>{
			// 	setInterval(()=>{
			// 		if(state.curTab<3){
			// 			state.curTab = state.curTab + 1
			// 			if(state.curTab == 2){
			// 				nextTick(()=>{
			// 					initTrain2()
			// 				})
			// 			}else{
			// 				nextTick(()=>{
			// 					initTrain3()
			// 				})
			// 			}
			//
			// 		}else{
			// 			state.curTab = 1
			// 			nextTick(()=>{
			// 				initTrain1()
			// 			})
			// 		}
			// 	},5000)
			// }
			const changeTab = setInterval(()=>{
				if(state.curTab<3){
					state.curTab = state.curTab + 1
					if(state.curTab == 2){
						nextTick(()=>{
							initTrain2()
						})
					}else{
						nextTick(()=>{
							initTrain3()
						})
					}

				}else{
					state.curTab = 1
					nextTick(()=>{
						initTrain1()
					})
				}
			},5000)
			type EChartsOption = echarts.EChartsOption
			// 隐患整改情况
			const initTrain1 =()=>{
				let dom = document.getElementById(train1.value);
				let myChart = echarts.init(dom);
				let option: EChartsOption;

				option = {
					tooltip: {
						trigger: 'axis',
						axisPointer: {
							type: 'shadow'
						}
					},
					grid: {
						top: '1%',
						left: '2%',
						right: '2%',
						bottom: '2%',
						containLabel: true
					},
					xAxis: {
						type: 'value',
						boundaryGap: [0, 0.01],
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
					yAxis: {
						type: 'category',
						// data: ['一月', '二月', '三月', '四月', '五月', '六月','七月', '八月', '九月', '十月', '十一月', '十二月'],
						data: ['一月', '二月', '三月', '四月'],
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
					series: [
						{
							name: '2011',
							type: 'bar',
							// data: [18203, 23489, 29034, 104970, 131744, 630230, 18203, 23489, 29034, 104970, 131744, 630230]
							data: [18203, 23489, 29034, 104970],
							itemStyle:{
								color: {
									x: 0,
									y: 0,
									x2: 1,
									y2: 0,
									colorStops: [
										{
											offset: 0.1,
											color: "#2D74C0", // 线处的颜色
										},
										{
											offset: 0.9,
											color: "#21D9DC", // 坐标轴处的颜色
										},
									]
								},
								borderRadius: [0,99,99,0]
							},
							barCategoryGap: '50%',
							label:{
								show: true,
								position: 'outside',
								color: '#999',
								fontSize: fontSize(11)
							}
						}
					]
				};

				option && myChart.setOption(option);
				window.addEventListener("resize",function (){
					myChart.resize();
				});
				echarts.init(document.getElementById(train2.value)).dispose()
				echarts.init(document.getElementById(train3.value)).dispose()
			}

			const initTrain2 =()=>{
				let dom = document.getElementById(train2.value);
				let myChart = echarts.init(dom);
				let option: EChartsOption;

				option = {
					tooltip: {
						trigger: 'axis',
						axisPointer: {
							type: 'shadow'
						}
					},
					grid: {
						top: '1%',
						left: '2%',
						right: '2%',
						bottom: '2%',
						containLabel: true
					},
					xAxis: {
						type: 'value',
						boundaryGap: [0, 0.01],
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
					yAxis: {
						type: 'category',
						// data: ['一月', '二月', '三月', '四月', '五月', '六月','七月', '八月', '九月', '十月', '十一月', '十二月'],
						data: ['五月', '六月','七月', '八月'],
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
					series: [
						{
							name: '2011',
							type: 'bar',
							// data: [18203, 23489, 29034, 104970, 131744, 630230, 18203, 23489, 29034, 104970, 131744, 630230]
							data: [131744, 630230, 18203, 23489],
							barCategoryGap: '50%',
							itemStyle:{
								color: {
									x: 0,
									y: 0,
									x2: 1,
									y2: 0,
									colorStops: [
										{
											offset: 0.1,
											color: "#2D74C0", // 线处的颜色
										},
										{
											offset: 0.9,
											color: "#21D9DC", // 坐标轴处的颜色
										},
									]
								},
								borderRadius: [0,99,99,0]
							},
							label:{
								show: true,
								position: 'outside',
								color: '#999',
								fontSize: fontSize(11)
							}
						}
					]
				};

				option && myChart.setOption(option);
				window.addEventListener("resize",function (){
					myChart.resize();
				});
				echarts.init(document.getElementById(train1.value)).dispose()
				echarts.init(document.getElementById(train3.value)).dispose()
			}

			const initTrain3 =()=>{
				let dom = document.getElementById(train3.value);
				let myChart = echarts.init(dom);
				let option: EChartsOption;

				option = {
					tooltip: {
						trigger: 'axis',
						axisPointer: {
							type: 'shadow'
						}
					},
					grid: {
						top: '1%',
						left: '2%',
						right: '2%',
						bottom: '2%',
						containLabel: true
					},
					xAxis: {
						type: 'value',
						boundaryGap: [0, 0.01],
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
					yAxis: {
						type: 'category',
						// data: ['一月', '二月', '三月', '四月', '五月', '六月','七月', '八月', '九月', '十月', '十一月', '十二月'],
						data: ['九月', '十月', '十一月', '十二月'],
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
					series: [
						{
							name: '2011',
							type: 'bar',
							// data: [18203, 23489, 29034, 104970, 131744, 630230, 18203, 23489, 29034, 104970, 131744, 630230]
							data: [29034, 104970, 131744, 630230],
							barCategoryGap: '50%',
							itemStyle:{
								color: {
									x: 0,
									y: 0,
									x2: 1,
									y2: 0,
									colorStops: [
										{
											offset: 0.1,
											color: "#2D74C0", // 线处的颜色
										},
										{
											offset: 0.9,
											color: "#21D9DC", // 坐标轴处的颜色
										},
									]
								},
								borderRadius: [0,99,99,0]
							},
							label:{
								show: true,
								position: 'outside',
								color: '#999',
								fontSize: fontSize(11)
							}
						}
					]
				};

				option && myChart.setOption(option);
				window.addEventListener("resize",function (){
					myChart.resize();
				});
				echarts.init(document.getElementById(train1.value)).dispose()
				echarts.init(document.getElementById(train2.value)).dispose()
			}

			function fontSize(val){
				let nowClientWidth = document.documentElement.clientWidth;
				return val * (nowClientWidth/1920) * Number(props.size);
			}

			// 页面载入时执行方法
			onMounted(() => {
				initTrain1();
			});
			onBeforeUnmount(() =>{
				clearInterval(changeTab)
			})
			return {
				train1,
				train2,
				train3,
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
		padding: 1% 5% 5%;
		position: relative;

		.train{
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
