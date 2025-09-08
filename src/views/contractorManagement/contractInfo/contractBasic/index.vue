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
          <el-select v-model="data.queryParams.searchParams.typeId"  placeholder="承包商类型" style="width:150px;margin-right: 5px" >
            <el-option v-for="(item, index) in data.contractorTypeList"  :key="index" :label="item.contractTypeName" :value="item.id" />
          </el-select>
          <el-select v-model="data.queryParams.searchParams.status"  placeholder="资质临期" style="width:150px;margin-right: 5px" >
            <el-option v-for="(item, index) in data.statusList"  :key="index" :label="item.name" :value="item.id" />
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
        <div style="width: 350px;line-height: 30px;background-color: #FFDF25;border-radius: 10px;text-align: center" v-show="data.role=='承包商负责人' && data.isShow">
          <div style="font-size: 12px;color: red;display: flex;align-items: center;justify-content: center">资质临期提醒：您的资质距到期已不足30天，请及时更新。</div>
        </div>
      </el-form>
    </div>
    <!-- 表格数据 -->
    <el-table v-loading="loading" :data="dataList" :border="true" >
      <el-table-column label="序号" type="index" align="center" width="80"/>
      <el-table-column label="关联部门" prop="deptName" align="center"/>
      <el-table-column label="名称" prop="contractName" align="center"/>
      <el-table-column label="类型" prop="typeName" align="center"/>
      <el-table-column label="主要负责人" prop="chargeUser" align="center"/>
      <el-table-column label="联系方式" prop="phone" align="center"/>
      <el-table-column label="资质有效期" prop="name" align="center" width="190">
        <template #default="scope">
          {{scope.row.validityStartTime}} 至 {{scope.row.validityEndTime}}
        </template>
      </el-table-column>
      <el-table-column label="临期提醒" prop="days" align="center">
        <template #default="scope">
          <div v-if="scope.row.days <=30" style="color:red;">剩余{{scope.row.days}}天</div>
          <div v-else>--</div>
        </template>
      </el-table-column>
      <el-table-column label="状态" prop="status" align="center">
        <template #default="scope">
          {{scope.row.status == 0 ? '正常' : scope.row.status == 1 ? '停工' :''}}
        </template>
      </el-table-column>
      <el-table-column label="操作" align="center" class-name="small-padding fixed-width" width="250">
        <template #default="scope">
          <el-button link type="primary" @click="openDialog('view',scope.row)">查看</el-button>
          <el-button link type="danger" v-if="scope.row.status == 0" @click="checkPer(scope.row)">下发停工</el-button>
          <el-button link type="primary" @click="openDialog('edit',scope.row)">编辑</el-button>
          <el-button link type="danger" v-if="data.role === 'admin'" @click="handleDelete(scope.row)">删除</el-button>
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
    <el-dialog v-model="data.outDialog"  width="500px" >
      <el-form :model="data.outForm" :rules="data.outFormRules" ref="busRef">
        <el-form-item label="停工开始时间:" prop="lockoutTime">
          <el-date-picker
              v-model="data.outForm.lockoutTime"
              value-format="YYYY-MM-DD HH:mm:ss"
              type="datetime"
              placeholder="停工开始时间"
              style="width: 100%" />
        </el-form-item>
        <el-form-item label="停工原因:" prop="typeId">
          <el-select v-model="data.outForm.typeId"  placeholder="请选择停工原因" style="width: 100%" >
            <el-option v-for="(item, index) in data.stopTypeList"  :key="index" :label="item.lockoutTypeName" :value="item.id" />
          </el-select>
        </el-form-item>
        <el-form-item label="说明:" prop="respon">
          <el-input v-model.trim="data.outForm.respon" type="textarea" placeholder="停工说明"></el-input>
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
            <el-button @click="handleClose" size="default">取 消</el-button>
            <el-button type="primary"  @click="onSubmit" size="default">确认</el-button>
        </span>
      </template>
    </el-dialog>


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
      status: null,
      deptId: null
    }
  },
  total: 0,
  dataList: [],
  statusList: [
    {
      id: 0,
      name: '全部'
    },
    {
      id: 1,
      name: '不足30天'
    },
    {
      id: 2,
      name: '大于30天'
    },
  ],
  contractorTypeList: [],
  contractorList: [],
  stopTypeList: [],
  role: '',
  num: 0,
  outDialog: false,
  outForm: {
    contractId: null,
    deptId: null,
    typeId: null,
    lockoutTime: null,
    respon: '',
    status: 1
  },
  outFormRules: {
    lockoutTime: [{ required: true, message: '请选择停工时间', trigger: 'blur' }],
    typeId: [{ required: true, message: '请选择停工类型', trigger: 'blur' }],
  },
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
  await getContractTypeAll()
})

onUnmounted(()=>{

})

const getList = async () => {
  loading.value = true
  const res = await contractBasicApi().getBasicList(data.queryParams)
  if(res.data.code == 200){
    data.dataList = res.data.data
    data.total = res.data.total
    data.isShow = data.dataList.some(i => i.days<=30)
  }else{
    ElMessage.warning(res.data.msg)
  }
  loading.value = false
}

const getAllDepartment = async () => {
  let res = await teamManageApi().getAllDepartment();
  if (res.data.code === '200') {
    data.contractorList = JSON.parse(JSON.stringify(res.data.data[1].children))
  } else {
    ElMessage({
      type: 'warning',
      message: res.data.msg
    });
  }
};
const getContractTypeAll = async () => {
  let res = await contractTypeApi().getContractList({pageIndex: 1,pageSize: 1000});
  if (res.data.code === '200') {
    data.contractorTypeList = JSON.parse(JSON.stringify(res.data.data))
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
        const res = await contractBasicApi().delBasic(val.id)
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
      status: null,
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
