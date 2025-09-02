<template>
  <div class="notice">
    <el-dialog
        v-model="dialogVisible"
        :title="state.title"
        width="700px"
        :before-close="handleClose"
        :close-on-press-escape="false"
        :close-on-click-modal="false"
    >
      <el-form :model="state.form" size="default" ref="busRef" :rules="state.formRules" label-width="140px" >

        <el-row :gutter="24" >
          <el-col :span="12">
            <el-form-item label="承包商:">
              <span>{{state.form.contractName}}</span>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="24" >
          <el-col :span="12">
            <el-form-item label="停工类型:">
              <span>{{state.form.lockoutTypeName}}</span>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="24" >
          <el-col :span="12">
            <el-form-item label="停工说明:">
              <span>{{state.form.respon}}</span>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="24" >
          <el-col :span="12">
            <el-form-item label="下发时间:" >
              <span>{{state.form.issueTime}}</span>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="24" >
          <el-col :span="12">
            <el-form-item label="停工日期:">
              <span>{{state.form.lockoutTime}}</span>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="24" style="margin-top: 10px">
          <el-col :span="24">
            <el-form-item label="整改情况说明:" prop="explains" >
              <el-input v-model.trim="state.form.explains" style="width: 100%" type="textarea" :rows="3" :disabled="state.title =='查看'" placeholder="整改情况说明"></el-input>
            </el-form-item>
          </el-col>
        </el-row>

        <el-row :gutter="24" style="margin-top: 15px">
          <el-col :span="24">
            <el-form-item label="附件材料：" prop="files">
              <el-upload
                  :disabled="state.title =='查看'"
                  accept=".pdf,.jpg,.jpeg,.png"
                  :action="state.uploadUrl"
                  :headers="state.header"
                  method="post"
                  :on-exceed="showTip"
                  :on-success="handleAvatarSuccess"
                  v-model:file-list="state.fileList"
                  :before-upload="picSize"
                  :on-remove="(file, uploadFiles)=>handleRemove(file, uploadFiles,'cert')"
                  :on-preview="handlePreview"
                  style="width: 200px"
              >
                <el-button type="primary">点击上传</el-button>
                <template #tip>
                  <div class="el-upload__tip">仅可上传PDF或图片，尺寸小于5M</div>
                </template>
              </el-upload>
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

const emit = defineEmits(["getList"]);
const dialogVisible = ref(false)
const busRef = ref();

const state = reactive({
  title: '',
  form: {
    id: null,
    contractId: null,
    explains: '',
    files: '',
    filesName: '',
    contractName: '',
    issueTime: '',
    lockoutTime: '',
    respon: '',
    lockoutTypeName:''
  },
  formRules:{
    explains: [{ required: true, message: '请输入整改说明', trigger: 'blur' }],
  },
  contractorList: [],
  contractTypeList: [],
  uploadUrl: import.meta.env.VITE_API_URL + '/account/file/upload',
  header: {
    uid: Cookies.get('uid'),
    Authorization: Cookies.get('token')
  },
  fileList: [],

  role: ''
})
onMounted(() => {

});

const openDialog = async (type, value,contractorList,role,status) => {

  state.role = role
  await getContractType()
  state.contractorList = contractorList
  state.title = type === 'add' ? '申请复工' : type ==='edit' ? '编辑' : '查看'

    Object.keys(state.form).forEach(key => {
      if (key in value) {
        state.form[key] = value[key]
      }
    })

    if (state.form.files && state.form.filesName) {
      state.fileList = state.form.files?.split(',').map((i, index) => {
        return {
          url: i,
          name: state.form.filesName?.split(',')[index]
        }
      })
    }

  if(state.role == '承包商负责人'){
    state.form.contractId = Number(Cookies.get('depId'))
  }
  dialogVisible.value = true
}

const onSubmit = async () => {
  state.form.files = state.fileList?.map(i => i.response ?i.response :i.url).join(',')
  state.form.filesName = state.fileList?.map(i => i.name).join(',')
  const valid = await busRef.value.validate();
  if(valid){
      const {contractName,issueTime,lockoutTime,lockoutTypeName,respon,...data} = JSON.parse(JSON.stringify(state.form))

      const res = await workStopApi().applyWorkStop(data)
      if(res.data.code == 200){
        ElMessage({
          type: 'success',
          message: '成功'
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

const handleClose = () => {
  busRef.value.clearValidate();
  reset();
  dialogVisible.value = false;
  emit("getList")
}
const reset = () => {
  state.form = {
    id: null,
    contractId: null,
    explains: '',
    files: '',
    filesName: '',
    contractName: '',
    issueTime: '',
    lockoutTime: '',
    respon: '',
    lockoutTypeName:''
  }

  state.fileList = []

}
const showTip = () => {
  ElMessage({
    type: 'warning',
    message: '超出文件上传数量'
  });
}


const picSize = async (rawFile) => {
  if (rawFile.size / 1024 / 1024 > 5) {
    ElMessage({
      type: 'warning',
      message: '文件大小不能超过5M'
    });
    return false
  }
}
const handleAvatarSuccess = (res, uploadFile) => {
  if (res) {
    console.log('s',state.fileList)

    // uploadFile.name = res
    // debugger
  } else {
    ElMessage({
      type: 'warning',
      message: '文件上传失败'
    })
  }
}

const handleRemove = (file, uploadFiles,type) =>{
   state.fileList = uploadFiles
}
// 获取承包商类型
const getContractType = async () => {
  let res = await contractTypeApi().getContractList({pageIndex: 1,pageSize: 1000});
  if (res.data.code === '200') {
    state.contractTypeList = JSON.parse(JSON.stringify(res.data.data))
  } else {
    ElMessage({
      type: 'warning',
      message: res.data.msg
    });
  }
};
const handlePreview = (file) => {
  const [name, ext] = file.name.split('.');
  console.log('file',file)
  // if(ext == 'pdf'){
  window.open(file.url, '_blank')
  // }else {
  //
  // }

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
