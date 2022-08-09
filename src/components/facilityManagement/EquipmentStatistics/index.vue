<template>
	<div class="box">
		<div class="title">设备设施统计</div>
		<div ref="main" style="width: 100%; height: 400px"></div>
	</div>
</template>
<script lang="ts">
import { defineComponent, onMounted, ref } from 'vue';
import * as echarts from 'echarts';
import { ElMessage } from 'element-plus';
import { facilityManagementApi } from '/@/api/facilityManagement';
export default defineComponent({
	setup() {
		const listApi = () => {
			facilityManagementApi()
				.getequipmentInfoStatistics()
				.then((res) => {
					if (res.data.code == 200) {
						let arr=[]
						arr=res.data.data
						let date=[]
						for (let i = 0; i < arr.length; i++) {
							date.push(arr[i].count)
						}
						init(date);
					} else {
						ElMessage({
							showClose: true,
							message: res.data.msg,
							type: 'error',
						});
					}
				});
		};
		onMounted(() => {
			listApi();
		});
		const main = ref();
		const init = (data:any) => {
			var myChart = echarts.init(main.value);
			var option = {
				tooltip: {},
				grid: {
					left: '3%',
					right: '4%',
					bottom: '5%',
					containLabel: true,
				},
				xAxis: {
					type: 'category',
					data: ['在用数', '报废数', '维修数', '停用数'],
				},
				yAxis: {
					type: 'value',
					name: '数量',
					nameTextStyle: {
						color: '#aaa',
						nameLocation: 'start',
					},
				},
				color: ['#6394f9'],
				series: [
					{
						data: data,
						type: 'bar',
					},
				],
			};

			myChart.setOption(option);
		};
		return {
			init,
			onMounted,
			main,
			listApi,
		};
	},
});
</script>
<style scoped>
.box {
	background-color: #fff;
	box-shadow: 0 2px 12px 0 rgb(0 0 0 / 10%);
}
.title {
	font-size: 16px;
	border-bottom: 1px solid #eee;
	padding: 20px;
}
</style>
