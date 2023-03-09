<template>
  <el-dialog v-model="videoDetailDialog" title="实时监控" width="80%" center>

  </el-dialog>
</template>

<script lang="ts">
	import { toRefs, reactive, defineComponent, ref, defineAsyncComponent } from 'vue';
	import { storeToRefs } from 'pinia';
	import { initBackEndControlRoutes } from '/@/router/backEnd';
	import {useUserInfo} from "/@/stores/userInfo";
	import { Session } from '/@/utils/storage';
	import { ElMessage } from 'element-plus'
	import type { FormInstance, FormRules } from 'element-plus'
	import { workApplyApi } from '/@/api/specialWorkSystem/workApply';


	interface stateType {
    videoDetailDialog:boolean
	}
	export default defineComponent({
		name: 'videoDetail',
		components: {},
		props:[],
		setup() {
			const userInfo = useUserInfo()
			const { userInfos } = storeToRefs(userInfo);
      const state = reactive<stateType>({
        videoDetailDialog: false
      })
      const openDialog = ()=>{
        state.videoDetailDialog = true
      }
			return {
        openDialog,
        ...toRefs(state)
			};
		},
	});
</script>

<style scoped lang="scss">

</style>
