<template>
  <div class="notice">
    <el-dialog
        v-model="dialogVisible"
        :title="state.title"
        width="730px"
        :before-close="handleClose"
        :close-on-press-escape="false"
        :close-on-click-modal="false"
    >
      <el-form :model="state.form" size="default" ref="busRef" :rules="state.formRules" label-width="130" >
        <el-row :gutter="24" style="margin-bottom: 15px">
          <el-col :span="24">
            <el-form-item label="所属承包商:" prop="contractId">
              <el-select v-model="state.form.contractId"  placeholder="请选择承包商" :disabled="state.title == '查看'" @change="handleContract">
                <el-option v-for="(item, index) in state.contractorList"  :key="index" :label="item.contractName" :value="item.id" />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="24" style="margin-bottom: 15px">
          <el-col :span="24">
            <el-form-item label="项目名称:" prop="projectName">
              <el-input v-model.trim="state.form.projectName" :disabled="state.title =='查看'" placeholder="项目名称"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="24" style="margin-bottom: 15px">
          <el-col :span="12">
            <el-form-item label="项目编号:" prop="num">
              <el-input v-model.trim="state.form.num" :disabled="state.title =='查看'" placeholder="项目编号"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="项目负责人:" prop="chargeUser">
              <el-input v-model.trim="state.form.chargeUser" :disabled="state.title =='查看'" placeholder="项目负责人"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="24" style="margin-bottom: 15px">
          <el-col :span="12">
            <el-form-item label="项目规模:" prop="scale">
              <el-input v-model.trim="state.form.scale" :disabled="state.title =='查看'" placeholder="项目规模"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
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
        <el-row :gutter="24" style="margin-bottom: 15px">
          <el-col :span="24">
            <el-form-item label="合同协议编号:" prop="contractNum">
              <el-input v-model.trim="state.form.contractNum" :disabled="state.title =='查看'" placeholder="合同协议编号"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="24" style="margin-bottom: 15px">
          <el-col :span="24">
            <el-form-item label="内容概述:" prop="message">
              <el-input v-model.trim="state.form.message" type="textarea" :rows="3" :disabled="state.title =='查看'" placeholder="内容概述"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="24" style="margin-bottom: 15px">
          <el-col :span="12">
            <el-form-item label="项目阶段:" prop="stage" >
              <el-select v-model="state.form.stage"  placeholder="项目阶段" :disabled="state.title == '查看'" >
                <el-option v-for="(item, index) in state.stageList"  :key="index" :label="item.name" :value="item.id" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="项目状态:" prop="status" >
              <el-select v-model="state.form.status"  placeholder="项目状态" :disabled="state.title == '查看'" >
                <el-option v-for="(item, index) in state.statusList"  :key="index" :label="item.name" :value="item.id" />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>

        <el-row :gutter="24" style="margin-bottom: 15px">
          <el-col :span="24">
            <el-form-item label="验收评价报告：(PDF)" prop="files">
              <el-upload
                  :disabled="state.title =='查看'"
                  accept=".pdf"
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
                  <div class="el-upload__tip">仅可上传PDF，尺寸小于5M</div>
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
import {projectManageApi} from "/@/api/contractorManagement/contractInfo/projectManage";

const emit = defineEmits(["getList"]);
const dialogVisible = ref(false)
const busRef = ref();

const state = reactive({
  title: '',
  form: {
    id: null,
    deptId:null,
    contractId: null,
    projectName: '',
    num: '',
    files: '',
    filesName: '',
    chargeUser: '',
    scale: '',
    stage: '',
    status: '',
    contractNum:'',
    startTime:'',
    endTime:'',
    message:'',
  },
  formRules:{
    contractId: [{ required: true, message: '请选择承包商', trigger: 'blur' }],
    projectName: [{ required: true, message: '请输入项目名称', trigger: 'blur' }],
    num: [{ required: true, message: '请输入项目编号', trigger: 'blur' }],
    chargeUser: [{ required: true, message: '请输入项目负责人', trigger: 'blur' }],
    scale: [{ required: true, message: '请输入规模', trigger: 'blur' }],
    stage: [{ required: true, message: '请选择阶段', trigger: 'blur' }],
    status: [{ required: true, message: '请选择状态', trigger: 'blur' }],
    contractNum:[{ required: true, message: '请输入合同协议编号', trigger: 'blur' }],
    startTime:[{ required: true, message: '请选择开始时间', trigger: 'blur' }],
    endTime:[{ required: true, message: '请选择结束时间', trigger: 'blur' }],
    // message:[{ required: true, message: '请输入内容概述', trigger: 'blur' }],
  },
  contractorList: [],
  contractTypeList: [],
  uploadUrl: import.meta.env.VITE_API_URL + '/account/file/upload',
  header: {
    uid: Cookies.get('uid'),
    Authorization: Cookies.get('token')
  },
  fileList: [],
  role: '',
  stageList: [
    {
      id: 1,
      name: '规划'
    },
    {
      id: 2,
      name: '启动'
    },
    {
      id: 3,
      name: '执行'
    },
    {
      id: 4,
      name: '收尾'
    },
    {
      id: 5,
      name: '完结归档'
    },
  ],
  statusList: [
    {
      id: 1,
      name: '待启动'
    },
    {
      id: 2,
      name: '进行中'
    },
    {
      id: 3,
      name: '暂停中'
    },
    {
      id: 4,
      name: '已完结'
    },
  ]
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
    state.form.stage = Number(state.form.stage)
    if (state.form.files && state.form.filesName) {
      state.fileList = state.form.files?.split(',').map((i, index) => {
        return {
          url: i,
          name: state.form.filesName?.split(',')[index]
        }
      })
    }
  }
  if(state.role == '承包商负责人'){
    state.form.deptId = Number(Cookies.get('depId'))
  }

  dialogVisible.value = true
}

const onSubmit = async () => {
  state.form.files = state.fileList?.map(i => i.response ?i.response :i.url).join(',')
  state.form.filesName = state.fileList?.map(i => i.name).join(',')
  const valid = await busRef.value.validate();
  if(valid){
    if(state.title === '新增'){
      const {id, ...data} = JSON.parse(JSON.stringify(state.form))
      const res = await projectManageApi().addProject(data)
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
      const res = await projectManageApi().updateProject(data)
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
    projectName: '',
    num: '',
    files: '',
    filesName: '',
    chargeUser: '',
    scale: '',
    stage: '',
    status: '',
    contractNum:'',
    startTime:'',
    endTime:'',
    message:'',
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

const handlePreview = (file) => {
  const [name, ext] = file.name.split('.');
  console.log('file',file)
  // if(ext == 'pdf'){
  window.open(file.url, '_blank')
  // }else {
  //
  // }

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
