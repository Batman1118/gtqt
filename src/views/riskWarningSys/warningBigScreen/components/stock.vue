<template>
	<div class="charts-cont">
		<div class="stock" :id="stock1"></div>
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
  import {riskWarningApi} from "/@/api/riskWarning";

	interface stateType {
    stockData: []
    changeCharts: any
	}
	export default defineComponent({
		name: 'stock',
		components: {},
		props:{
			size: Number
		},
		setup(props,context) {
			const userInfo = useUserInfo()
			const { userInfos } = storeToRefs(userInfo);
			const stock1 = ref("eChartStock1" + Date.now() + Math.random())
			const state = reactive<stateType>({
        stockData: [],
        changeCharts: null
			})

      const getSupplies = async () => {
        let res = await riskWarningApi().getEmergencySupplies();
        if (res.data.code === '200') {
          state.stockData = res.data.data
          const chartData = state.stockData.reduce((acc, curr, index) => {
            if (index % 4 === 0) acc.push([]);
            acc[acc.length - 1].push(curr);
            return acc;
          }, [])
          const maxNum = Math.max(...state.stockData.map(i=>i.count))
          let curIndex = 0
          const renderCharts = () => {
            const data = chartData[curIndex]
            initStock(data,maxNum)
            curIndex = (curIndex + 1) % chartData.length
          }
          renderCharts()
          state.changeCharts = setInterval(renderCharts,5000)
          context.emit('getData',state.stockData)
        } else {
          ElMessage({
            type: 'warning',
            message: res.data.msg
          });
        }
      }


			type EChartsOption = echarts.EChartsOption
			// 隐患整改情况
			const initStock =(data,maxNum)=>{
				let dom = document.getElementById(stock1.value);
				let myChart = echarts.init(dom);

				let option: EChartsOption;

				option = {
          series: data.map((item,index)=>{
            const centerList = [
              ['30%','25%'],['70%','25%'],['30%','75%'],['70%','75%']
            ]
            const i = {
              type: 'gauge',
              radius: '40%',
              startAngle: 90,
              endAngle: -270,
              pointer: {
                show: false
              },
              progress: {
                show: true,
                overlap: false,
                roundCap: true,
                clip: false,
                itemStyle: {
                  borderWidth: 0,
                  borderColor: '#464646'
                },
              },
              axisLine: {
                lineStyle: {
                  width: fontSize(10),
                  color: [[1,'#666']]
                },
                show: true
              },
              splitLine: {
                show: false,
                distance: 0,
                length: 10
              },
              axisTick: {
                show: false
              },
              axisLabel: {
                show: false,
                distance: 50
              },
              data: [
                {
                  value: item.count,
                  name: item.name,
                  title: {
                    offsetCenter: ['0%', '-25%'],
                    color: '#fff'
                  },
                },
              ],
              center: centerList[index],
              // max: maxNum,
              title: {
                fontSize: fontSize(11),
              },
              detail: {
                width: 50,
                height: fontSize(20),
                fontSize: fontSize(24),
                color: 'inherit',
                borderColor: 'inherit',
                borderRadius: 20,
                borderWidth: 0,
                formatter: '{value}'
              }
            }
            return i
          })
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

			// 页面载入时执行方法
			onMounted(() => {
				getSupplies()
			});
			onBeforeUnmount(() =>{
				clearInterval(state.changeCharts)
			})
			return {
				stock1,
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

		.stock{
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
