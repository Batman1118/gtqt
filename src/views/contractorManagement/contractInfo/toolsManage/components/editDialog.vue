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
            <el-form-item label="工器具类型:" prop="projectName">
              <el-select v-model="state.form.typeId"  placeholder="工器具类型" style="width: 100%;margin-right: 5px" :disabled="state.title == '查看'">
                <el-option v-for="(item, index) in state.toolTypeList"  :key="index" :label="item.toolTypeName" :value="item.id" />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="24" style="margin-bottom: 15px">
          <el-col :span="24">
            <el-form-item label="名称:" prop="toolName">
              <el-input v-model.trim="state.form.toolName" :disabled="state.title =='查看'" placeholder="名称"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="24" style="margin-bottom: 15px">
          <el-col :span="24">
            <el-form-item label="数量:" prop="acount">
              <el-input v-model.number="state.form.acount" :disabled="state.title =='查看'" placeholder="数量"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="24" style="margin-bottom: 15px">
          <el-col :span="24">
            <el-form-item label="起止时间:" prop="startTime">
              <div style="display: flex;align-items: center">
                <el-date-picker
                    :disabled="state.title =='查看'"
                    v-model="state.form.startTime"
                    value-format="YYYY-MM-DD HH:mm:ss"
                    type="datetime"
                    placeholder="开始时间"
                    style="width: 100%" />
                <el-date-picker
                    :disabled="state.title =='查看'"
                    v-model="state.form.endTime"
                    value-format="YYYY-MM-DD HH:mm:ss"
                    type="datetime"
                    placeholder="结束时间"
                    style="width: 100%;margin-left: 10px"
                />
              </div>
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

const emit = defineEmits(["getList"]);
const dialogVisible = ref(false)
const busRef = ref();

const state = reactive({
  title: '',
  form: {
    id: null,
    deptId:null,
    contractId: null,
    typeId: null,
    toolName: '',
    acount: '',
    startTime:'',
    endTime:'',
  },
  formRules:{
    contractId: [{ required: true, message: '请选择承包商', trigger: 'blur' }],
    typeId: [{ required: true, message: '请选择工器具类型', trigger: 'blur' }],
    toolName: [{ required: true, message: '请输入名称', trigger: 'blur' }],
    acount: [{ required: true, message: '请输入数量', trigger: 'blur' }],
  },
  contractorList: [],
  toolTypeList: [],
  role: '',
})
onMounted(() => {

});

const openDialog = async (type, value,contractorList,role,status) => {
  await getToolsTypeAll()
  state.role = role
  state.contractorList = contractorList
  state.title = type === 'add' ? '新增' : type ==='edit' ? '编辑' : '查看'
  if(state.title == '编辑'||state.title == '查看'){
    Object.keys(state.form).forEach(key => {
      if (key in value) {
        state.form[key] = value[key]
      }
    })
  }
  if(state.role == '承包商负责人'){
    state.form.deptId = Number(Cookies.get('depId'))
  }

  dialogVisible.value = true
}

const onSubmit = async () => {
  const valid = await busRef.value.validate();
  if(valid){
    if(state.title === '新增'){
      const {id, ...data} = JSON.parse(JSON.stringify(state.form))
      const res = await toolsApi().addTools(data)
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
      const res = await toolsApi().updateTools(data)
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
const getToolsTypeAll = async () => {
  let res = await toolTypeApi().getToolList({pageIndex: 1,pageSize: 1000});
  if (res.data.code === '200') {
    state.toolTypeList = JSON.parse(JSON.stringify(res.data.data))
  } else {
    ElMessage({
      type: 'warning',
      message: res.data.msg
    });
  }
};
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
    typeId: null,
    toolName: '',
    acount: '',
    startTime:'',
    endTime:'',
  }
}

const handleContract = (val) => {
  state.contractorList.forEach(item => {
    if(item.id == val){
      state.form.deptId = item.deptId
    }
  })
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
