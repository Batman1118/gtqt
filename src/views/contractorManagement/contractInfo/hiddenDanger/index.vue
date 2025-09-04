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
      <el-form  style="display: flex;align-items: center;flex-wrap: wrap;" >
        <el-form-item label="承包商:" style="margin-top: 18px">
          <el-select v-model="data.queryParams.searchParams.contractId"  placeholder="承包商" style="width:150px;margin-right: 10px" >
            <el-option v-for="(item, index) in data.contractorList"  :key="index" :label="item.contractName" :value="item.id" />
          </el-select>
        </el-form-item>
        <el-form-item label="时间范围:">
          <div style="display: flex;align-items: center">
            <el-date-picker
                v-model="data.queryParams.searchParams.startTime"
                value-format="YYYY-MM-DD HH:mm:ss"
                type="datetime"
                placeholder="开始时间"
                style="width: 200px" />
            <el-date-picker
                v-model="data.queryParams.searchParams.endTime"
                value-format="YYYY-MM-DD HH:mm:ss"
                type="datetime"
                placeholder="结束时间"
                style="width: 200px;margin: 0 10px"
            />
          </div>
        </el-form-item>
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

      </el-form>
    </div>
    <!-- 表格数据 -->
    <el-table v-loading="loading" :data="dataList" :border="true" >
      <el-table-column label="序号" type="index" align="center" width="80"/>
      <el-table-column label="登记时间" prop="createTime" align="center"/>
      <el-table-column label="排查时间" prop="checkTime" align="center"/>
      <el-table-column label="所属承包商" prop="contractName" align="center"/>
      <el-table-column label="责任人" prop="checkUser" align="center"/>
      <el-table-column label="问题描述" prop="problemMess" align="center"/>
      <el-table-column label="整改期限" prop="rectifyTime" align="center"/>
      <el-table-column label="整改情况" prop="rectifyStatus" align="center" width="190">
        <template #default="scope">
          {{scope.row.rectifyStatus == 1? '未整改':scope.row.rectifyStatus == 2 ? '整改中' :scope.row.rectifyStatus == 3 ?'已整改':''}}
        </template>
      </el-table-column>
      <el-table-column label="整改描述" prop="rectifyMess" align="center"/>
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
import {breakRecordApi} from "/@/api/contractorManagement/record";
import {hiddenDangerApi} from "/@/api/contractorManagement/danger";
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
      startTime: null,
      endTime: null,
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
})

onUnmounted(()=>{

})

const getList = async () => {
  loading.value = true
  const res = await hiddenDangerApi().getDangerList(data.queryParams)
  if(res.data.code == 200){
    data.dataList = res.data.data.map(item => {
      return {
        ...item,
        createTime: item.createTime?item.createTime.replace('T',' '):''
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
    data.contractorList =res.data.data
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
        const res = await hiddenDangerApi().delDanger(val.id)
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
      startTime: null,
      endTime: null,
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
