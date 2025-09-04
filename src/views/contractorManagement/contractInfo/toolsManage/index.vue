<template>
  <div class="app-container">
    <div style="display: flex;flex-direction: column;">
      <div style="display: flex">
        <el-button
            type="primary"
            style="width: 80px;"
            size="default"
            @click="openDialog('add',{})"
        >新增</el-button>
      </div>
      <el-form  style="display: flex;align-items: center;flex-wrap: wrap;justify-content: space-between;margin-bottom: 10px" >
        <el-form-item style="display:flex;margin-top: 10px;">
          <el-select v-model="data.queryParams.searchParams.contractId"  placeholder="承包商" style="width:150px;margin-right: 5px" >
            <el-option v-for="(item, index) in data.contractorList"  :key="index" :label="item.contractName" :value="item.id" />
          </el-select>
          <el-select v-model="data.queryParams.searchParams.typeId"  placeholder="工器具类型" style="width:150px;margin-right: 5px" >
            <el-option v-for="(item, index) in data.toolTypeList"  :key="index" :label="item.toolTypeName" :value="item.id" />
          </el-select>
          <el-button
              type="primary"
              style="width: 80px;"
              plain
              @click="reset"
              size="default"
          >重置</el-button>
          <el-button
              type="primary"
              style="width: 80px;"
              @click="getList"
              size="default"
          >查询</el-button>
        </el-form-item>
      </el-form>
    </div>
    <!-- 表格数据 -->
    <el-table v-loading="loading" :data="dataList" :border="true" >
      <el-table-column label="序号" type="index" align="center" width="80"/>
      <el-table-column label="所属承包商" prop="contractName" align="center"/>
      <el-table-column label="类型" prop="toolTypeName" align="center"/>
      <el-table-column label="名称" prop="toolName" align="center"/>
      <el-table-column label="数量" prop="acount" align="center"/>
      <el-table-column label="检验检测有效期" prop="" align="center" width="190">
        <template #default="scope">
          {{scope.row.startTime}} 至 {{scope.row.endTime}}
        </template>
      </el-table-column>
      <el-table-column label="操作" align="center" class-name="small-padding fixed-width" width="250">
        <template #default="scope">
          <el-button link type="primary" @click="openDialog('view',scope.row)">查看</el-button>
          <el-button link type="primary" @click="openDialog('edit',scope.row)">编辑</el-button>
          <el-button link type="danger" @click="handleDelete(scope.row)">删除</el-button>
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
import Cookies from "js-cookie";
import editDialog from './components/editDialog.vue'
import {teamManageApi} from "/@/api/systemManage/personShiftManage/teamManage";
import {personEntryAndExitApi} from "/@/api/contractorManagement/personEntryAndExit";
import {contractBasicApi} from "/@/api/contractorManagement/contractInfo/basic";
import {contractTypeApi} from "/@/api/contractorManagement/basicInfo/contractorType";
import {stopTypeApi} from "/@/api/contractorManagement/basicInfo/stopType";
import {toolsApi} from "/@/api/contractorManagement/tools";
import {toolTypeApi} from "/@/api/contractorManagement/basicInfo/toolType";
const { proxy } = getCurrentInstance();
const loading = ref(false);
const dialogRef = ref();
const busRef = ref();
const uploadRef = ref();

const data = reactive({
  queryParams: {
    pageIndex: 1,
    pageSize: 10,
    searchParams: {
      typeId: null,
      contractId: null,
      deptId: null
    }
  },
  total: 0,
  dataList: [],
  toolTypeList: [],
  contractorList: [],
  stopTypeList: [],
  role: '',
  num: 0,
  isShow:false
});

const { queryParams, total, dataList } = toRefs(data);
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
  await getToolsTypeAll()
})

onUnmounted(()=>{

})

const getList = async () => {
  loading.value = true
  const res = await toolsApi().getToolsList(data.queryParams)
  if(res.data.code == 200){
    data.dataList = res.data.data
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
    data.contractorList =res.data.data
  } else {
    ElMessage({
      type: 'warning',
      message: res.data.msg
    });
  }
};
const getToolsTypeAll = async () => {
  let res = await toolTypeApi().getToolList({pageIndex: 1,pageSize: 1000});
  if (res.data.code === '200') {
    data.toolTypeList = JSON.parse(JSON.stringify(res.data.data))
  } else {
    ElMessage({
      type: 'warning',
      message: res.data.msg
    });
  }
};

const openDialog = (type, value) => {
  dialogRef.value.openDialog(type, value, data.contractorList,data.role,'pass');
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
        const res = await toolsApi().delTools(val.id)
        if(res.data.code == 200){
          ElMessage.success('数据删除成功')
          await getList()
        }else{
          ElMessage.warning(res.data.msg)
        }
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
const reset = () => {
  data.queryParams = {
    pageIndex: 1,
    pageSize: 10,
    searchParams: {
      typeId: null,
      contractId: null,
      deptId: null
    }
  }
  if(data.role == '承包商负责人'){
    data.queryParams.searchParams.deptId =  Number(Cookies.get('depId'))
  }
  getList()
}
const checkPer = async (val) => {
  await getStopList()
  data.outForm.contractId = val.id
  data.outForm.deptId = val.deptId
  data.outDialog = true

}
const getStopList = async () => {
  const res = await stopTypeApi().getStopList({pageIndex: 1, pageSize: 9999,})
  if(res.data.code == 200){
    data.stopTypeList = res.data.data
  }else{
    ElMessage.warning(res.data.msg)
  }
}
const handleClose = () => {
  busRef.value.clearValidate();
  data.outForm = {
    contractId: null,
    deptId: null,
    typeId: null,
    lockoutTime: null,
    respon: '',
    status: 1
  }
  data.outDialog = false
}

const onSubmit = async () => {
  const valid = await busRef.value.validate();
  if(valid){
    const param = {
      contractId: data.outForm.contractId,
      typeId: data.outForm.typeId,
      deptId: data.outForm.deptId,
      status: 1,
      lockoutTime: data.outForm.lockoutTime,
      respon: data.outForm.respon
    }
    const res = await contractBasicApi().lockoutBasic(param)
    if(res.data.code == 200){
      ElMessage.success('成功')
      handleClose()
      await getList()
    }else{
      ElMessage.warning(res.data.msg)
    }
  }
}
const openExportDialog = () => {
  uploadRef.value.open();
}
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
