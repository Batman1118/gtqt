<template>
	<div class="charts-cont">
		<div :class="choose" >
			<div :class="cur===1?'act':''" @click="changeTab(1)">月度</div>
			<div :class="cur===2?'act':''" @click="changeTab(2)">年度</div>
		</div>
		<div v-show="cur===1" class="month" :id="accidentMonth"></div>
		<div v-show="cur===2" class="month" :id="accidentYear"></div>
	</div>
</template>

<script lang="ts">
	import {toRefs, reactive, defineComponent, ref, defineAsyncComponent, onMounted, nextTick, onUnmounted, watchEffect} from 'vue';
	import { storeToRefs } from 'pinia';
	import { initBackEndControlRoutes } from '/@/router/backEnd';
	import {useUserInfo} from "/@/stores/userInfo";
	import { Session } from '/@/utils/storage';
	import { Search } from '@element-plus/icons-vue'
	import { ElMessage } from 'element-plus'
	import type { FormInstance, FormRules } from 'element-plus'
	import { workApplyApi } from '/@/api/specialWorkSystem/workApply';
	import * as echarts from "echarts";
	import '/@/theme/bigScreen.css'
	import {useScreenTheme} from "/@/stores/screenTheme"

	interface stateType {
		cur: number,
		curColor: string,
		choose: string
	}
	export default defineComponent({
		name: 'accident',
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
			const accidentMonth = ref("eChartFix" + Date.now() + Math.random())
			const accidentYear = ref("eChartFix" + Date.now() + Math.random())
			const state = reactive<stateType>({
				cur: 1,
				curColor: '#fff',
				choose: 'choose-dark'
			})

			const changeTab =(i)=>{
				state.cur = i
				nextTick(()=>{
					initAccidentByYear();
				})
			}
			type EChartsOption = echarts.EChartsOption
			// 隐患整改情况
			const initAccidentByMonth =()=>{
				let dom = document.getElementById(accidentMonth.value);
				let myChart = echarts.init(dom);

				let option: EChartsOption;

				option = {
					tooltip: {
						trigger: 'item'
					},
					legend: {
						top: '0',
						left: 'center',
						itemWidth: fontSize(10),
						itemHeight: fontSize(8),
						textStyle:{
							color: 'auto',
							fontSize: fontSize(11)
						}
					},
					series: [
						{
							name: '月度数据',
							type: 'pie',
							radius: ['50%', '80%'],
							avoidLabelOverlap: false,
							itemStyle: {
								borderRadius: fontSize(2)
							},
							label: {
								show: false,
								position: 'outer',
								fontSize: fontSize(10),
								textBorderWidth: 0,
								width: fontSize(40),
								overflow: 'break'
							},
							// labelLine: {
							// 	show: true,
							// 	length: fontSize(10),
							// 	length2: fontSize(10)
							// },
							emphasis: {
								label: {
									show: true,
									fontSize: fontSize(22),
									fontWeight: 'bold'
								}
							},
							data: [
								{ value: 1, name: '特别重大事故' },
								{ value: 10, name: '重大事故' },
								{ value: 20, name: '较大事故' },
								{ value: 33, name: '一般事故' },
								{ value: 50, name: '未遂事故' }
							],
							center: ['50%','60%']
						}
					]
				};

				option && myChart.setOption(option);

				window.addEventListener("resize",function (){
					myChart.resize();
				});
			}
			// 隐患整改情况
			const initAccidentByYear =()=>{
				let dom = document.getElementById(accidentYear.value);
				let myChart = echarts.init(dom);

				let option: EChartsOption;

				option = {
					tooltip: {
						trigger: 'item'
					},
					legend: {
						top: '0',
						left: 'center',
						itemWidth: fontSize(10),
						itemHeight: fontSize(8),
						textStyle:{
							color: 'auto',
							fontSize: fontSize(11)
						}
					},
					series: [
						{
							name: '年度数据',
							type: 'pie',
							radius: ['50%', '80%'],
							avoidLabelOverlap: false,
							itemStyle: {
								borderRadius: fontSize(2)
							},
							label: {
								show: false,
								position: 'outer',
								fontSize: fontSize(10),
								textBorderWidth: 0,
								width: fontSize(40),
								overflow: 'break'
							},
							// labelLine: {
							// 	show: true,
							// 	length: fontSize(10),
							// 	length2: fontSize(10)
							// },
							emphasis: {
								label: {
									show: true,
									fontSize: fontSize(22),
									fontWeight: 'bold'
								}
							},
							data: [
								{ value: 10, name: '特别重大事故' },
								{ value: 20, name: '重大事故' },
								{ value: 100, name: '较大事故' },
								{ value: 130, name: '一般事故' },
								{ value: 150, name: '未遂事故' }
							],
							center: ['50%','60%']
						}
					]
				};

				option && myChart.setOption(option);

				window.addEventListener("resize",function (){
					myChart.resize();
				});
			}

			function fontSize(val){
				let nowClientWidth = document.documentElement.clientWidth;
				return val * (nowClientWidth/1920) * Number(props.size);
			}
			const getTheme =()=>{
				if(screenTheme.value.isDark){
					state.choose =  'choose-dark'
				}else{
					state.choose =  'choose-light'
				}
			}

			watchEffect(() => {
				if(props.theme){
					state.choose =  'choose-dark'
				}else{
					state.choose =  'choose-light'
				}
			})


			// 页面载入时执行方法
			onMounted(() => {
				initAccidentByMonth();
				getTheme()
				// initAccidentByYear();
			});

			onUnmounted(() =>{

			})

			return {
				accidentMonth,
				accidentYear,
				Search,
				changeTab,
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
		padding: 5%;
		position: relative;

		.choose-dark{
			position: absolute;
			right: 4%;
			bottom: 4%;
			z-index: 999;
			display: flex;
			align-items: center;
			font-size: 0.75rem;
			justify-content: space-between;

			div{
				padding: 2px 6px;
				box-sizing: border-box;
				color: rgba(17,254,238,.4);
				border: 1px solid rgba(17,254,238,.4);
				border-radius: 2px;
				cursor: pointer;
			}
			div:hover{
				color: #11FEEE;
				border: 1px solid #11FEEE;
			}
			.act{
				color: #11FEEE;
				border: 1px solid #11FEEE;
			}
		}
		.choose-light{
			position: absolute;
			right: 4%;
			bottom: 4%;
			z-index: 999;
			display: flex;
			align-items: center;
			font-size: 0.75rem;
			justify-content: space-between;

			div{
				padding: 2px 6px;
				box-sizing: border-box;
				color: #ccc;
				border: 1px solid #ccc;
				border-radius: 2px;
				cursor: pointer;
			}
			div:hover{
				color: #333;
				border: 1px solid #333;
			}
			.act{
				color: #333;
				border: 1px solid #333;
			}
		}
		.month{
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
