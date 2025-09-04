<template>
  <div class="notice">
    <el-dialog
        v-model="dialogVisible"
        :title="state.title"
        width="500px"
        :before-close="handleClose"
        :close-on-press-escape="false"
        :close-on-click-modal="false"
    >
      <el-form :model="state.form" size="default" ref="busRef" :rules="state.formRules" label-width="130" >
        <el-row :gutter="24" style="margin-bottom: 15px">
          <el-col :span="24">
            <el-form-item label="所属承包商:" prop="contractId">
              <el-select v-model="state.form.contractId"  placeholder="请选择承包商" style="width: 100%;" :disabled="state.title == '查看'" @change="handleContract">
                <el-option v-for="(item, index) in state.contractorList"  :key="index" :label="item.contractName" :value="item.id" />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="24" style="margin-bottom: 15px">
          <el-col :span="24">
            <el-form-item label="违章人:" prop="breakPerson">
              <el-select
                  placeholder="请输入姓名"
                  style="width: 100%"
                  multiple
                  v-model="state.persons"
                  filterable
                  remote
                  :remote-method="loadOptions"
              >
                <el-option
                    v-for="item in state.peopleList"
                    :key="item.id"
                    :label="item.name"
                    :value="item.id"
                />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="24" style="margin-bottom: 15px">
          <el-col :span="24">
            <el-form-item label="违章日期:" prop="breakTime">
                <el-date-picker
                    :disabled="state.title =='查看'"
                    v-model="state.form.breakTime"
                    value-format="YYYY-MM-DD HH:mm:ss"
                    type="datetime"
                    placeholder="违章日期"
                    style="width: 100%" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="24" style="margin-bottom: 15px">
          <el-col :span="24">
            <el-form-item label="违章描述:" prop="breakMess">
              <el-input v-model.trim="state.form.breakMess" type="textarea" :rows="3" :disabled="state.title =='查看'" placeholder="违章描述"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="24" style="margin-bottom: 15px">
          <el-col :span="24">
            <el-form-item label="是否已处理:" prop="status" @change="changeRadio" >
              <el-radio-group v-model="state.form.status" :disabled="state.title =='查看'">
                <el-radio :label="1">是</el-radio>
                <el-radio :label="2">否</el-radio>
              </el-radio-group>
            </el-form-item>
          </el-col>
        </el-row>

        <el-row :gutter="24" style="margin-bottom: 15px" v-if="state.form.status == 1">
          <el-col :span="24">
            <el-form-item label="处理结果:" prop="dispose">
              <el-input v-model.number="state.form.dispose" :disabled="state.title =='查看'" placeholder="处理结果"></el-input>
            </el-form-item>
          </el-col>
        </el-row>

      </el-form>
      <template #footer v-if="state.title !='查看'">
        <span class="dialog-footer">
            <el-button @click="handleClose" size="default">取 消</el-button>
            <el-button type="primary"  @click="onSubmit" size="default">确认</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>
<script setup>
import {reactive, ref, toRefs, defineEmits, nextTick, onMounted} from 'vue'
import {ElMessage} from "element-plus";
import Cookies from "js-cookie";
import {teamManageApi} from "/@/api/systemManage/basicDateManage/personShiftManage/teamManage";
import {personEntryAndExitApi} from "/@/api/contractorManagement/personEntryAndExit";
import {verifyIdCard, verifyPhone} from "/@/utils/toolsValidate";
import {contractTypeApi} from "/@/api/contractorManagement/basicInfo/contractorType";
import {contractBasicApi} from "/@/api/contractorManagement/contractInfo/basic";
import {workStopApi} from "/@/api/workManage/stopAndReturnWork";
import {projectManageApi} from "/@/api/contractorManagement/contractInfo/projectManage";
import {toolTypeApi} from "/@/api/contractorManagement/basicInfo/toolType";
import {toolsApi} from "/@/api/contractorManagement/tools";
import {breakRecordApi} from "/@/api/contractorManagement/record";

const emit = defineEmits(["getList"]);
const dialogVisible = ref(false)
const busRef = ref();

const state = reactive({
  title: '',
  form: {
    id: null,
    deptId:null,
    contractId: null,
    breakPerson: null,
    breakNames: '',
    breakTime: '',
    breakMess:'',
    status:2,
    dispose: ''
  },
  formRules:{
    contractId: [{ required: true, message: '请选择承包商', trigger: 'blur' }],
    breakPerson: [{ required: true, message: '请选择违章人', trigger: 'blur' }],
    breakTime: [{ required: true, message: '请选择违章时间', trigger: 'blur' }],
    breakMess: [{ required: true, message: '请输入违章描述', trigger: 'blur' }],
    dispose: [{ required: true, message: '请输入处理结果', trigger: 'blur' }],
    status: [{ required: true, message: '', trigger: 'blur' }],
  },
  contractorList: [],
  peopleList: [],
  persons: [],
  role: '',
})
onMounted(() => {

});
const loadOptions = async (query) => {
  if (!query) query = ''
  await getPeopleList(query)

}

const openDialog = async (type, value,contractorList,role,status) => {

  state.role = role
  state.contractorList = contractorList
  state.title = type === 'add' ? '新增' : type ==='edit' ? '编辑' : '查看'
  if(state.title == '编辑'||state.title == '查看'){
    Object.keys(state.form).forEach(key => {
      if (key in value) {
        state.form[key] = value[key]
      }
    })
    state.persons = state.form.breakPerson.split(',').map(Number)
  }
  if(state.role == '承包商负责人'){
    state.form.deptId = Number(Cookies.get('depId'))
  }
  await getPeopleList()

  dialogVisible.value = true
}

const onSubmit = async () => {
  state.form.breakPerson = state.persons.join(',')
  const valid = await busRef.value.validate();
  if(valid){
    if(state.title === '新增'){
      const {id, ...data} = JSON.parse(JSON.stringify(state.form))
      const res = await breakRecordApi().addBreakRecord(data)
      if(res.data.code == 200){
        ElMessage({
          type: 'success',
          message: '新增成功'
        });
      }else{
        ElMessage.warning(res.data.msg)
      }
      emit("getList")
      busRef.value.clearValidate();
      reset();
      dialogVisible.value = false;
    }else if(state.title === '编辑'){
      const {...data} = JSON.parse(JSON.stringify(state.form))
      const res = await breakRecordApi().updateBreakRecord(data)
      if(res.data.code == 200){
        ElMessage({
          type: 'success',
          message: '编辑成功'
        });
      }else{
        ElMessage.warning(res.data.msg)
      }
      emit("getList")
      busRef.value.clearValidate();
      reset();
      dialogVisible.value = false;
    }
  }
}
const handleClose = () => {
  busRef.value.clearValidate();
  reset();
  dialogVisible.value = false;
  emit("getList")
}
const reset = () => {
  state.form = {
    id: null,
    deptId:null,
    contractId: null,
    breakPerson: null,
    breakNames: '',
    breakTime: '',
    breakMess:'',
    status:2,
    dispose: ''
  }
  state.persons = []
}

const handleContract = async (val) => {
  state.contractorList.forEach(item => {
    if(item.id == val){
      state.form.deptId = item.deptId
    }
  })
  state.persons = []
  await getPeopleList()
}
const getPeopleList = async (query) => {
  if(!state.form.contractId) return;
  const  queryParams =  {
    pageIndex: 1,
    pageSize: 10,
    searchParams: {
      name: query ? query: '',
      contractId: state.form.contractId,
      deptId: state.form.deptId,
      status: 1
    }
  }
  const res = await personEntryAndExitApi().getPersonList(queryParams)
  if(res.data.code == 200){
    state.peopleList = res.data.data
    state.total = res.data.total
  }else{
    ElMessage.warning(res.data.msg)
  }
}
const changeRadio = () => {
  state.form.dispose = ''
}
defineExpose({
  openDialog
});

</script>

<style scoped lang="scss">
.notice{
  .file {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>
