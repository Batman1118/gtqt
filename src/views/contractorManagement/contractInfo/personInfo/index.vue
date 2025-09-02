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
        <el-button
            type="primary"
            style="width: 80px;"
            size="default"
            @click="openExportDialog()"
        >批量导入</el-button>
      </div>

      <el-form  style="display: flex;align-items: center;flex-wrap: wrap;justify-content: space-between" >
        <el-form-item style="display:flex;margin-top: 20px">
          <el-select v-model="data.queryParams.searchParams.contractId"  placeholder="请选择承包商" style="width:150px;margin-right: 5px" >
            <el-option v-for="(item, index) in data.contractorList"  :key="index" :label="item.contractName" :value="item.id" />
          </el-select>
          <el-input v-model.trim="data.queryParams.searchParams.name" style="width: 150px;margin-right: 10px" placeholder="请输入姓名"></el-input>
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
        <div style="width: 300px;line-height: 30px;background-color: #FFDF25;border-radius: 10px;text-align: center">
          <div style="font-size: 12px;color: red;display: flex;align-items: center;justify-content: center">资质临期提醒：资质距到期已不足30天的有 <el-button @click="getCountNum('click')" link>{{data.num}}</el-button> 人。</div>
        </div>
      </el-form>
    </div>
    <!-- 表格数据 -->
    <el-table v-loading="loading" :data="dataList" :border="true" style="margin-top: -10px">
      <el-table-column label="序号" type="index" align="center" width="80"/>
      <el-table-column label="所属承包商" prop="contractName" align="center"/>
      <el-table-column label="姓名" prop="name" align="center"/>
      <el-table-column label="身份证号" prop="idcard" align="center"/>
      <el-table-column label="免冠照片" align="center" width="150">
        <template #default="scope">
          <div v-if="scope.row.imgs.length >0">
            <el-image

                style="width: 100px; height: 100px"
                :src="scope.row.imgs[0]"
                :zoom-rate="1.2"
                :max-scale="7"
                :min-scale="0.2"
                :preview-src-list="scope.row.imgs"
                show-progress
                :initial-index="4"
                fit="cover"
                :append-to-body="true"
                :preview-teleported= true
            />
          </div>

        </template>
      </el-table-column>
      <el-table-column label="人员类型" prop="userTypeName" align="center"/>
      <el-table-column label="手机号" prop="phone" align="center"/>
      <el-table-column label="入场许可期限" prop="name" align="center">
        <template #default="scope">
          {{scope.row.startTime.substring(0,10)}} 至 {{scope.row.endTime.substring(0,10)}}
        </template>
      </el-table-column>
      <el-table-column label="距资质到期" prop="days" align="center"/>
      <el-table-column label="操作" align="center" class-name="small-padding fixed-width" width="280">
      <template #default="scope">
        <el-button link type="primary" @click="openDialog('view',scope.row)">查看</el-button>
        <el-button link type="primary" @click="openDialog('edit',scope.row)">编辑</el-button>
        <el-button link type="primary" @click="checkPer(scope.row)">离职退厂</el-button>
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
    <el-dialog v-model="data.outDialog"  width="500px" >
      <el-form :model="data.outForm" :rules="data.outFormRules" ref="busRef">
        <el-form-item label="离职退厂时间:" prop="dimissionTime">
          <el-date-picker
              v-model="data.outForm.dimissionTime"
              value-format="YYYY-MM-DD HH:mm:ss"
              type="datetime"
              placeholder="离职退厂时间"
              style="width: 100%" />
        </el-form-item>
        <el-form-item label="离职原因:" prop="dimissionRespon">
          <el-input v-model.trim="data.outForm.dimissionRespon" type="textarea" placeholder="离职原因"></el-input>
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
            <el-button @click="handleClose" size="default">取 消</el-button>
            <el-button type="primary"  @click="onSubmit" size="default">确认</el-button>
        </span>
      </template>
    </el-dialog>
    <upload-dialog ref="uploadRef" @getList=getList></upload-dialog>

  </div>
</template>

<script setup>
import {getCurrentInstance, onMounted, onUnmounted, reactive, ref, toRefs} from "vue";
import {ElMessage, ElMessageBox} from "element-plus";
import Cookies from "js-cookie";
import uploadDialog from './components/upload.vue'
import editDialog from '/@/views/contractorManagement/personEntryAndExit/applyAndApproval/components/editDialog.vue'
import {teamManageApi} from "/@/api/systemManage/personShiftManage/teamManage";
import {personEntryAndExitApi} from "/@/api/contractorManagement/personEntryAndExit";
import {contractBasicApi} from "/@/api/contractorManagement/contractInfo/basic";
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
      name: '',
      contractId: null,
      status: 1,
      deptId: null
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
  num: 0,
  outDialog: false,
  outForm: {
    id: null,
    dimissionTime: null,
    dimissionRespon: ''
  },
  outFormRules: {
    dimissionTime: [{ required: true, message: '请选择离职时间', trigger: 'blur' }],
  }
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
  const res = await personEntryAndExitApi().getPersonList(data.queryParams)
  if(res.data.code == 200){
    data.dataList = res.data.data.map(item => {
      return {
        ...item,
        createTime: item.createTime.replace('T',' '),
        imgs:item.photoFiles  ?item.photoFiles.split(",").filter(Boolean):[]
      }
    })
    data.dataList = data.dataList.filter(i => i.status != 3)
    data.total = res.data.total
    await getCountNum()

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
    data.contractorList = res.data.data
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
        const res = await personEntryAndExitApi().delPerson(val.id)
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
      status: 1,
      deptId: null
    }
  }
  if(data.role == '承包商负责人'){
    data.queryParams.searchParams.deptId =  Number(Cookies.get('depId'))
  }
  getList()
}
const checkPer = (val) => {
  data.outForm.id = val.id
  data.outDialog = true

}
const getCountNum = async (type) => {
  const res = await personEntryAndExitApi().countPerson()
  if(res.data.code == 200){
    if(res.data.data && res.data.data.length > 0){
      data.num = res.data.data.length
    }else {
      data.num = 0
    }
    if(type == 'click'){
      data.dataList = res.data.data.map(item => {
        return {
          ...item,
          createTime: item.createTime.replace('T',' '),
          imgs:item.photoFiles  ?item.photoFiles.split(",").filter(Boolean):[]
        }
      })
    }
  }else{
    ElMessage.warning(res.data.msg)
  }
}
const handleClose = () => {
  busRef.value.clearValidate();
  data.outForm = {
    id: null,
    dimissionTime: null,
    dimissionRespon: ''
  }
  data.outDialog = false
}

const onSubmit = async () => {
  const valid = await busRef.value.validate();
  if(valid){
    const param = {
      id: data.outForm.id,
      status: 3,
      dimissionTime: data.outForm.dimissionTime,
      dimissionRespon: data.outForm.dimissionRespon
    }
    const res = await personEntryAndExitApi().checkPerson(param)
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
