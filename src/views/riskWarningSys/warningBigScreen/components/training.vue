<template>
	<div class="charts-cont">
		<div class="train" :id="train1"></div>
	</div>
</template>

<script lang="ts">
import {
  toRefs,
  reactive,
  defineComponent,
  ref,
  defineAsyncComponent,
  onMounted,
  nextTick,
  onBeforeUnmount,
  watchEffect
} from 'vue';
	import { storeToRefs } from 'pinia';
	import { initBackEndControlRoutes } from '/@/router/backEnd';
	import {useUserInfo} from "/@/stores/userInfo";
	import { Session } from '/@/utils/storage';
	import { Search } from '@element-plus/icons-vue'
  import {useScreenTheme} from "/@/stores/screenTheme"
	import { ElMessage } from 'element-plus'
	import type { FormInstance, FormRules } from 'element-plus'
	import { workApplyApi } from '/@/api/specialWorkSystem/workApply';
  import { riskWarningApi } from '/@/api/riskWarning';
	import * as echarts from 'echarts';
	import '/@/theme/bigScreen.css'

	interface stateType {
    traData: Array<any>,
    changeChart: any
	}
	export default defineComponent({
		name: 'accident',
		components: {},
		props:{
			size: Number,
      theme: Boolean
		},
		setup(props,context) {
			const userInfo = useUserInfo()
			const { userInfos } = storeToRefs(userInfo);
      const screenThemes = useScreenTheme()
      const { screenTheme }  = storeToRefs(screenThemes);
			const train1 = ref("eChartTrain1" + Date.now() + Math.random())
			const state = reactive<stateType>({
        traData: [],
        changeChart: null
			})

      const getDataById = async () => {
        let res = await riskWarningApi().getSafeCheckTask();
        if (res.data.code === '200') {
          state.traData = res.data.data
          const chartData = state.traData.reduce((acc, curr, index) => {
            if (index % 4 === 0) acc.push([]);
            acc[acc.length - 1].push(curr);
            return acc;
          }, [])
          let curIndex = 0
          const renderCharts = () => {
            const data = chartData[curIndex]
            initTrain1(data)
            curIndex = (curIndex + 1) % chartData.length
          }
          renderCharts()
          state.changeChart = setInterval(renderCharts,5000)
          context.emit('getData',state.traData)
        } else {
          ElMessage({
            type: 'warning',
            message: res.data.msg
          });
        }
      }

      const getTheme =()=>{

      }

			type EChartsOption = echarts.EChartsOption
			// 隐患整改情况
			const initTrain1 =(data)=>{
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
						data: data.map(i=>i.year+ '.' + i.month),
						axisLine:{
							show: true,
							lineStyle:{
								color: '#999'
							}
						},
						axisLabel:{
							color: '#fff'
						}
					},
					series: [
						{
							name: '2011',
							type: 'bar',
							data: data.map(i=>i.count),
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
			}

			function fontSize(val){
				let nowClientWidth = document.documentElement.clientWidth;
				return val * (nowClientWidth/1920) * Number(props.size);
			}


      watchEffect(() => {
        // getDataById()
      })

			// 页面载入时执行方法
			onMounted(() => {
        getTheme();
        getDataById()
			});
			onBeforeUnmount(() =>{
        clearInterval(state.changeChart)
			})
			return {
				train1,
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
  .tip-dark{
    display: block;
    font-size: 0.8rem;
    color: #11feee;
    height: 1rem;
  }
  .tip-light{
    display: block;
    font-size: 0.8rem;
    color: #333;
    height: 1rem;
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
