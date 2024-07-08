<template>
	<div class="charts-cont">
		<div class="pro" :id="pro">

		</div>
<!--		<dv-active-ring-chart :config="config" style="width:100%;height:100%" />-->
	</div>
</template>

<script lang="ts">
	import {toRefs, reactive, defineComponent, ref, defineAsyncComponent, onMounted} from 'vue';
	import { storeToRefs } from 'pinia';
	import {useUserInfo} from "/@/stores/userInfo";
	import { Session } from '/@/utils/storage';
	import { Search } from '@element-plus/icons-vue'
	import { ElMessage } from 'element-plus'
	import type { FormInstance, FormRules } from 'element-plus'
	import * as echarts from 'echarts';
	import '/@/theme/bigScreen.css'
  import {riskWarningApi} from "/@/api/riskWarning";


	interface stateType {
    proData: []
	}
	export default defineComponent({
		name: 'profession',
		components: {},
		props:{
			size: Number
		},
		setup(props,context) {
			const userInfo = useUserInfo()
			const { userInfos } = storeToRefs(userInfo);
			const pro = ref("eChartPro" + Date.now() + Math.random())
			const state = reactive<stateType>({
        proData: []
      })

      const getUserCount = async () => {
        let res = await riskWarningApi().getUserCount();
        if (res.data.code === '200') {
          state.proData = res.data.data
          initPro(state.proData)
          context.emit('getData',state.proData)
        } else {
          ElMessage({
            type: 'warning',
            message: res.data.msg
          });
        }
      }

			type EChartsOption = echarts.EChartsOption
			// 隐患整改情况
			const initPro =(data)=>{
				let dom = document.getElementById(pro.value);
				let myChart = echarts.init(dom);
				let option: EChartsOption;
				option = {
					tooltip: {
						trigger: 'item'
					},
					legend: {
						top: '0',
						left: 'center',
						textStyle:{
							color: '#999',
							fontSize: fontSize(11)
						}
					},
					series: [
						{
							name: '人员专业度分布',
							type: 'pie',
							radius: ['45%', '70%'],
							avoidLabelOverlap: false,
							itemStyle: {
								borderRadius: 2
							},
							label: {
								show: true,
								position: 'outer',
								fontSize: fontSize(8),
								color: '#999',
								textBorderWidth: 0,
								width: 30,
								overflow: 'break'
							},
							labelLine: {
								show: true,
								length: 10,
								length2: 10
							},
							emphasis: {
								label: {
									show: true,
									fontSize: fontSize(22),
									fontWeight: 'bold'
								}
							},
							data: data.map(i=>{
                const obj = {
                  name: i.name,
                  value: i.count
                }
                return obj
              }),
							center: ['50%','55%']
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

			// 页面载入时执行方法
			onMounted(() => {
        getUserCount()
			});

			return {
				pro,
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
		padding: 4% 4% 0;
		position: relative;

		.pro{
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
