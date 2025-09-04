<template>
  <div class="app-container">
    <div style="display: flex;flex-direction: column">
      <el-button
          type="primary"
          style="width: 80px;"
          size="default"
          @click="openDialog('add',{})"
      >新增</el-button>
      <el-form  style="display: flex;align-items: center;flex-wrap: wrap;margin: 10px 0" >
        <el-form-item>
          <el-select v-model="data.queryParams.searchParams.contractId"  placeholder="请选择承包商" style="width:150px;margin-right: 10px" >
            <el-option v-for="(item, index) in data.contractorList"  :key="index" :label="item.contractName" :value="item.id" />
          </el-select>
<!--          <el-select v-model="data.queryParams.searchParams.status"  placeholder="请选择审批状态" style="width:150px;margin-right: 10px">-->
<!--            <el-option v-for="(item, index) in data.statusList" :key="index" :label="item.name" :value="item.id" />-->
<!--          </el-select>-->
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
      <el-table-column label="承包商" prop="contractName" align="center"/>
      <el-table-column label="项目编号" prop="num" align="center"/>
      <el-table-column label="项目名称" prop="projectName" align="center"/>
      <el-table-column label="项目规模" prop="scale" align="center"/>
<!--      <el-table-column label="备案机关" prop="" align="center"/>-->
      <el-table-column label="项目阶段" prop="stage" align="center">
        <template #default="scope">
          <span>{{scope.row.stage == 1?'规划':scope.row.stage == 2?'启动':scope.row.stage == 3?'收尾':scope.row.stage == 4?'完结归档':''}}</span>
        </template>
      </el-table-column>
      <el-table-column label="项目状态" prop="status" align="center">
        <template #default="scope">
          <span>{{scope.row.status == 1?'待启动':scope.row.status == 2?'进行中':scope.row.status == 3?'暂停中':scope.row.status == 4?'已完结':''}}</span>
        </template>
      </el-table-column>
      <el-table-column label="起止时间" prop="" align="center" width="180">
        <template #default="scope">
          {{scope.row.startTime}} 至 {{scope.row.endTime}}
        </template>
      </el-table-column>
      <el-table-column label="验收评价" prop="files" align="center" width="150">
        <template #default="scope">
          <div v-if="scope.row.files">
            <div v-for="(i,index) in scope.row.filesName.split(',')">
              <el-link @click="viewFile(scope.row.files,index)"  type="primary">{{i}}</el-link>
            </div>
          </div>
          <div v-else>--</div>
        </template>
      </el-table-column>
      <el-table-column label="合同协议编号" prop="contractNum" align="center"/>
      <el-table-column label="操作" align="center" class-name="small-padding fixed-width" width="160">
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
import {projectManageApi} from "/@/api/contractorManagement/contractInfo/projectManage";
const { proxy } = getCurrentInstance();
const loading = ref(false);
const dialogRef = ref();
const data = reactive({
  queryParams: {
    pageIndex: 1,
    pageSize: 10,
    searchParams: {
      deptId: null,
      contractId: null
    }
  },
  total: 0,
  dataList: [],
  statusList: [
    {
      id: 0,
      name: '待审核'
    },
    {
      id: 1,
      name: '已通过'
    },
    {
      id: 2,
      name: '已驳回'
    },
  ],
  contractorList: [],
  role: '',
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
  const res = await projectManageApi().getProjectList(data.queryParams)
  if(res.data.code == 200){
    data.dataList = res.data.data.map(item => {
      return {
        ...item,
        createTime: item.createTime.replace('T',' ')
      }
    })
    data.dataList = data.dataList
    data.total = res.data.total
  }else{
    ElMessage.warning(res.data.msg)
  }
  loading.value = false
}

// 获取部门列表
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
  dialogRef.value.openDialog(type, value, data.contractorList,data.role,'approval');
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
        const res = await projectManageApi().delProject(val.id)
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
      name: '',
      contractId: null,
      status: null,
      deptId: null
    }
  }
  if(data.role == '承包商负责人'){
    data.queryParams.searchParams.deptId =  Number(Cookies.get('depId'))
  }
  getList()
}
const checkPer = (type,val) => {
  let msg = ''
  const param = {
    id: val.id,
    status: null
  }
  if(type === 'pass'){
    msg = '审批通过'
    param.status = 1

  }else if(type === 'back'){
    msg = '驳回'
    param.status = 2
  }else if (type === 'submit'){
    msg = '提交审批'
    param.status = 0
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
        const res = await personEntryAndExitApi().checkPerson(param)
        if(res.data.code == 200){
          ElMessage.success('成功')
          await getList()
        }else{
          ElMessage.warning(res.data.msg)
        }
      })

}
const viewFile = (file,index) => {
  const f = file.split(',')
  window.open(f[index], '_blank')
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
