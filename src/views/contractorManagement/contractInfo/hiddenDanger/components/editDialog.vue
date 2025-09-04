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
            <el-form-item label="排查时间:" prop="checkTime">
              <el-date-picker
                  :disabled="state.title =='查看'"
                  v-model="state.form.checkTime"
                  value-format="YYYY-MM-DD HH:mm:ss"
                  type="datetime"
                  placeholder="排查时间"
                  style="width: 100%" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="24" style="margin-bottom: 15px">
          <el-col :span="24">
            <el-form-item label="责任人:" prop="checkUser">
              <el-input v-model.trim="state.form.checkUser"  :disabled="state.title =='查看'" placeholder="责任人"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="24" style="margin-bottom: 15px">
          <el-col :span="24">
            <el-form-item label="问题描述:" prop="problemMess">
              <el-input v-model.trim="state.form.problemMess" type="textarea" :rows="3" :disabled="state.title =='查看'" placeholder="问题描述"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="24" style="margin-bottom: 15px">
          <el-col :span="24">
            <el-form-item label="整改期限:" prop="rectifyTime">
              <el-date-picker
                  :disabled="state.title =='查看'"
                  v-model="state.form.rectifyTime"
                  value-format="YYYY-MM-DD HH:mm:ss"
                  type="datetime"
                  placeholder="整改期限"
                  style="width: 100%" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="24" style="margin-bottom: 15px">
          <el-col :span="24">
            <el-form-item label="整改状态:" prop="rectifyStatus" @change="changeRadio" >
              <el-radio-group v-model="state.form.rectifyStatus" :disabled="state.title =='查看'">
                <el-radio :label="1">未整改</el-radio>
                <el-radio :label="2">整改中</el-radio>
                <el-radio :label="3">已整改</el-radio>
              </el-radio-group>
            </el-form-item>
          </el-col>
        </el-row>

        <el-row :gutter="24" style="margin-bottom: 15px">
          <el-col :span="24">
            <el-form-item label="整改描述:" prop="rectifyMess">
              <el-input v-model.trim="state.form.rectifyMess" type="textarea" :rows="3" :disabled="state.title =='查看'" placeholder="整改描述"></el-input>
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
import {hiddenDangerApi} from "/@/api/contractorManagement/danger";

const emit = defineEmits(["getList"]);
const dialogVisible = ref(false)
const busRef = ref();

const state = reactive({
  title: '',
  form: {
    id: null,
    deptId:null,
    contractId: null,
    checkTime: null,
    checkUser: '',
    problemMess: '',
    rectifyTime: '',
    rectifyStatus:'',
    rectifyMess:'',
  },
  formRules:{
    contractId: [{ required: true, message: '请选择承包商', trigger: 'blur' }],
    checkTime: [{ required: true, message: '请选择排查时间', trigger: 'blur' }],
    checkUser: [{ required: true, message: '请输入责任人', trigger: 'blur' }],
    problemMess: [{ required: true, message: '请输入问题描述', trigger: 'blur' }],
    rectifyTime: [{ required: true, message: '请选择整改期限', trigger: 'blur' }],
    rectifyStatus: [{ required: true, message: '请选择整改状态', trigger: 'blur' }],
    // rectifyMess: [{ required: true, message: '请输入整改描述', trigger: 'blur' }],
  },
  contractorList: [],
  peopleList: [],
  persons: [],
  role: '',
})
onMounted(() => {

});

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
      const res = await hiddenDangerApi().addDanger(data)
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
      const res = await hiddenDangerApi().updateDanger(data)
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
    checkTime: null,
    checkUser: '',
    problemMess: '',
    rectifyTime: '',
    rectifyStatus:'',
    rectifyMess:'',
  }

}

const handleContract = async (val) => {
  state.contractorList.forEach(item => {
    if(item.id == val){
      state.form.deptId = item.deptId
    }
  })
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
