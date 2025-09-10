<template>
  <div class="app-container">
      <el-form  >
        <el-form-item>
          <div style="display:flex;align-items: center;margin-bottom: 10px">
            <el-select v-model="data.queryParams.searchParams.contractId"  placeholder="承包商" style="width:200px;margin-right: 5px" >
              <el-option v-for="(item, index) in data.contractorList"  :key="index" :label="item.contractName" :value="item.id" />
            </el-select>
            <el-select v-model="data.queryParams.searchParams.typeId"  placeholder="请选择停工原因" style="width: 200px;margin-right: 5px" >
              <el-option v-for="(item, index) in data.stopTypeList"  :key="index" :label="item.lockoutTypeName" :value="item.id" />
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
          </div>
        </el-form-item>
      </el-form>
    <!-- 表格数据 -->
    <el-table v-loading="loading" :data="dataList" :border="true">
      <el-table-column label="序号" type="index" align="center" width="80"/>
      <el-table-column label="停工下发时间" prop="issueTime" align="center"/>
      <el-table-column label="停工类型" prop="lockoutTypeName" align="center"/>
      <el-table-column label="停工日期" prop="lockoutTime" align="center"/>
      <el-table-column label="复工日期" prop="resumeTime" align="center">
        <template #default="scope">
          <div v-if="scope.row.status == 2">{{scope.row.updateTime}}</div>
          <div v-else>{{scope.row.resumeTime ?scope.row.resumeTime: '--' }}</div>
        </template>
      </el-table-column>
      <el-table-column label="承包商" prop="contractName" align="center"/>
      <el-table-column label="原因" prop="respon" align="center"/>
      <el-table-column label="状态" prop="status" align="center" >
        <template #default="scope">
          {{scope.row.status == 0 ? '待处理' :scope.row.status == 1 ? '待审批' :scope.row.status == 2 ? '申请通过' :scope.row.status == 3 ? '申请驳回' : '' }}
        </template>
      </el-table-column>
      <el-table-column label="审批时间" prop="updateTime" align="center"/>
      <el-table-column label="操作" align="center" class-name="small-padding fixed-width" width="180">
        <template #default="scope">
          <div v-if="scope.row.status == 0">
            <el-button link type="primary" v-if="data.role == '承包商负责人'" @click="openDialog('add',scope.row)">申请复工</el-button>
            <div v-else>--</div>
          </div>
          <div v-if="scope.row.status == 1">
            <div v-if="data.role == 'admin'">
              <el-button link type="primary"  @click="openDialog('view',scope.row)">查看</el-button>
              <el-button link type="primary"  @click="checkWork('pass',scope.row)">通过</el-button>
              <el-button link type="danger"  @click="checkWork('back',scope.row)">驳回</el-button>
            </div>
            <div v-else>--</div>
          </div>
          <div v-if="scope.row.status == 2">
            <el-button link type="primary"  @click="openDialog('view',scope.row)">查看</el-button>
          </div>
          <div v-if="scope.row.status == 3">
<!--            <el-button link type="primary"  @click="openDialog('edit',scope.row)">修改</el-button>-->
            <el-button link type="primary" v-if="data.role == '承包商负责人'" @click="openDialog('add',scope.row)">申请复工</el-button>
            <div v-else>--</div>
          </div>

        </template>
      </el-table-column>
    </el-table>
    <div class="pageBtn">
      <el-pagination
          v-show="total>0"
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
import {contractTypeApi} from "/@/api/contractorManagement/basicInfo/contractorType";
import {personTypeApi} from "/@/api/contractorManagement/basicInfo/peopleType";
import {toolTypeApi} from "/@/api/contractorManagement/basicInfo/toolType";
import {stopTypeApi} from "/@/api/contractorManagement/basicInfo/stopType";
import {workStopApi} from "/@/api/workManage/stopAndReturnWork";
import {contractBasicApi} from "/@/api/contractorManagement/contractInfo/basic";
const { proxy } = getCurrentInstance();
const loading = ref(false);
const dialogRef = ref();
const data = reactive({
  queryParams: {
    pageIndex: 1,
    pageSize: 10,
    searchParams: {
      deptId: null,
      contractId:null,
      typeId: null

    }
  },
  total: 0,
  dataList: [],
  companyList: [],
  stopTypeList: [],
  contractorList: [],
  isAdmin: false,
  role: ''
});

const { queryParams, total, dataList, isAdmin } = toRefs(data);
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
  await getStopList()
  await getContractList()
})

onUnmounted(()=>{

})
const getStopList = async () => {
  const res = await stopTypeApi().getStopList({pageIndex: 1, pageSize: 9999,})
  if(res.data.code == 200){
    data.stopTypeList = res.data.data
  }else{
    ElMessage.warning(res.data.msg)
  }
}
const getContractList = async () => {
  const param = {
    pageIndex: 1,
    pageSize: 9999,
    searchParams:{
      deptId:data.queryParams.searchParams.deptId
    }
  }
  const res = await contractBasicApi().getBasicList(param)
  if(res.data.code == 200){
    data.contractorList = res.data.data
  }else{
    ElMessage.warning(res.data.msg)
  }
}
const getList = async () => {
  loading.value = true
  const res = await workStopApi().getWorkStopList(data.queryParams)
  if(res.data.code == 200){
    data.dataList = res.data.data.map(item => {
      return {
        ...item,
        updateTime: item.updateTime ? item.updateTime.replace('T',' ') : '--'
      }
    })
    data.total = res.data.total
  }else{
    ElMessage.warning(res.data.msg)
  }
  loading.value = false
}

const openDialog = (type, value) => {
  dialogRef.value.openDialog(type, value);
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
        const res = await stopTypeApi().delStop(val.id)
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

const checkWork = (type,val) => {
  let msg = ''
  let param = {
    id: val.id,
    contractId: val.contractId,
    status: null
  }
  if(type === 'pass'){
    param.status = 2
    msg = '审核通过'
  }else if(type === 'back'){
    param.status =3
    msg = '审核驳回'
  }
  ElMessageBox.confirm(
      `确定${msg}此条数据？`,
      '提示',
      {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      })
      .then( async() => {
        const res = await workStopApi().checkWorkStop(param)
        if(res.data.code == 200){
          ElMessage.success('操作成功')
          await getList()
        }else{
          ElMessage.warning(res.data.msg)
        }
      })
}
const reset = () => {
  data.queryParams = {
    pageIndex: 1,
    pageSize: 10,
    searchParams: {
      typeId: null,
      deptId: null,
      contractId:null
    }
  }
  if(data.role == '承包商负责人'){
    data.queryParams.searchParams.deptId =  Number(Cookies.get('depId'))
  }
  getList()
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
