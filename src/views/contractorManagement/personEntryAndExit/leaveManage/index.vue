<template>
  <div class="app-container">
    <!-- 表格数据 -->
    <el-table v-loading="loading" :data="dataList" :border="true">
      <el-table-column label="序号" type="index" align="center" width="80"/>
      <el-table-column label="登记时间" prop="createTime" align="center"/>
      <el-table-column label="姓名" prop="name" align="center"/>
      <el-table-column label="离职日期" prop="dimissionTime" align="center"/>
      <el-table-column label="所属承包商" prop="contractName" align="center"/>
      <el-table-column label="离职原因" prop="dimissionRespon" align="center"/>
      <el-table-column label="操作" align="center" class-name="small-padding fixed-width" >
        <template #default="scope">
          <el-button link type="primary" @click="openDialog('view',scope.row)">查看人员档案</el-button>
        </template>
      </el-table-column>
    </el-table>
    <div class="pageBtn">
      <el-pagination
          @size-change="onHandleSizeChange"
          @current-change="onHandleCurrentChange"
          class="page-position"
          :pager-count="5"
          :page-sizes="[10, 20, 30]"
          v-model:current-page="data.queryParams.pageIndex"
          background
          v-model:page-size="data.queryParams.pageSize"
          layout="total, sizes, prev, pager, next, jumper"
          :total="total">
      </el-pagination>
    </div>

    <edit-dialog ref="dialogRef" @getList=getList></edit-dialog>

  </div>
</template>

<script setup>
import {getCurrentInstance, onMounted, onUnmounted, reactive, ref, toRefs} from "vue";
import {ElMessage, ElMessageBox} from "element-plus";

import editDialog from '/@/views/contractorManagement/personEntryAndExit/applyAndApproval/components/editDialog.vue'
import Cookies from "js-cookie";
import {personEntryAndExitApi} from "/@/api/contractorManagement/personEntryAndExit";
import {contractBasicApi} from "/@/api/contractorManagement/contractInfo/basic";
const { proxy } = getCurrentInstance();
const loading = ref(false);
const dialogRef = ref();
const data = reactive({
  queryParams: {
    pageIndex: 1,
    pageSize: 10,
    searchParams: {
      status: 3,
      deptId: null
    }
  },
  total: 0,
  dataList: [],
  companyList: [],
  isAdmin: false,
  role:'',
  contractorList: []
});

const { queryParams, total, dataList,companyList, isAdmin } = toRefs(data);
const userInfo = ref()
const roles = ref()
onMounted(async ()=>{
  roles.value = Cookies.get('roles');
  if(roles.value.includes('admin')){
    data.role = 'admin'
  }else if(roles.value == '承包商负责人'){
    data.role = '承包商负责人'
    data.queryParams.searchParams.deptId = Number(Cookies.get('depId'))
  }
  await getList()
  await getAllDepartment()
})

onUnmounted(()=>{

})

const getList = async () => {
  loading.value = true
  const res = await personEntryAndExitApi().getPersonList(data.queryParams)
  if(res.data.code == 200){
    data.dataList = res.data.data.map(item => {
      return {
        ...item,
        createTime: item.createTime ? item.createTime.replace('T',' '):''
      }
    })
    data.total = res.data.total
  }else{
    ElMessage.warning(res.data.msg)
  }
  loading.value = false
}
const getAllDepartment = async () => {
  const param = {
    pageIndex: 1,
    pageSize: 9999,
    searchParams:{
      deptId:data.queryParams.searchParams.deptId
    }
  }
  let res = await contractBasicApi().getBasicList(param)
  if (res.data.code === '200') {
    data.contractorList = res.data.data
  } else {
    ElMessage({
      type: 'warning',
      message: res.data.msg
    });
  }
};
const openDialog = (type, value) => {
  dialogRef.value.openDialog(type, value, data.contractorList,data.role);
}

const handleDelete = (val) => {
  ElMessageBox.confirm(
      '确定删除此条数据？',
      '提示',
      {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      })
      .then( async() => {
        // const res = await delIndustry(val.id)
        // if(res.code == 200){
        //   ElMessage.success('数据删除成功')
        //   await getList()
        // }else{
        //   ElMessage.warning(res.message)
        // }
      })
}
// 分页改变
const onHandleSizeChange = (val) => {
  data.queryParams.pageSize = val;
  getList()
};
// 分页改变
const onHandleCurrentChange = (val) => {
  data.queryParams.pageIndex = val;
  getList()
};

</script>

<style lang="scss" scoped>
.pageBtn {
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: right;

  .demo-pagination-block + .demo-pagination-block {
    margin-top: 10px;
  }
  .demo-pagination-block .demonstration {
    margin-bottom: 16px;
  }
}
</style>
