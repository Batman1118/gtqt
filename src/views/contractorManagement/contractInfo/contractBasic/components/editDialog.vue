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

        <el-row :gutter="24"  style="margin-bottom: 15px">
          <el-col :span="12">
            <el-form-item label="名称:" prop="contractName">
              <el-input v-model.trim="state.form.contractName" :disabled="state.title =='查看'" placeholder="名称"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="关联部门:" prop="deptId">
              <el-select v-model="state.form.deptId"  placeholder="请选择关联部门" :disabled="state.role == '承包商负责人' || state.title == '查看'">
                <el-option v-for="(item, index) in state.contractorList"  :key="index" :label="item.depName" :value="item.depId" />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-form-item label="类型:" prop="typeId">
          <el-select v-model="state.form.typeId"  placeholder="请选择承包商类型" :disabled="state.title =='查看'">
            <el-option v-for="(item, index) in state.contractTypeList"  :key="index" :label="item.contractTypeName" :value="item.id" />
          </el-select>
        </el-form-item>
        <el-row :gutter="24" style="margin-bottom: 15px">
          <el-col :span="12">
            <el-form-item label="主要负责人:" prop="chargeUser">
              <el-input v-model.trim="state.form.chargeUser" :disabled="state.title =='查看'" placeholder="主要负责人"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12" >
            <el-form-item label="联系电话:" prop="phone" >
              <el-input v-model.trim="state.form.phone" :disabled="state.title =='查看'" placeholder="联系电话"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-form-item label="资质有效期:" prop="validityStartTime">
          <div style="display: flex;align-items: center">
            <el-date-picker
                :disabled="state.title =='查看'"
                v-model="state.form.validityStartTime"
                value-format="YYYY-MM-DD HH:mm:ss"
                type="datetime"
                placeholder="开始时间"
                style="width: 100%" />
            <el-date-picker
                :disabled="state.title =='查看'"
                v-model="state.form.validityEndTime"
                value-format="YYYY-MM-DD HH:mm:ss"
                type="datetime"
                placeholder="结束时间"
                style="width: 100%;margin-left: 10px"
            />
          </div>
        </el-form-item>
        <el-row :gutter="24" style="margin-top: 15px">
          <el-col :span="24">
            <el-form-item label="资质证书：" prop="certifityFiles">
              <el-upload
                  :disabled="state.title =='查看'"
                  accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                  :action="state.uploadUrl"
                  :headers="state.header"
                  method="post"
                  :on-exceed="showTip"
                  :on-success="handleAvatarSuccess"
                  v-model:file-list="state.fileListCertFiles"
                  :before-upload="picSize"
                  :on-remove="(file, uploadFiles)=>handleRemove(file, uploadFiles,'cert')"
                  :on-preview="handlePreview"
                  :limit="1"
                  style="width: 200px"
              >
                <el-button type="primary">点击上传</el-button>
                <template #tip>
                  <div class="el-upload__tip">仅可上传1份，尺寸小于5M</div>
                </template>
              </el-upload>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="24" style="margin-top: 15px">
          <el-col :span="24">
            <el-form-item label="类似业绩（PDF）：" prop="performanceFiles">
              <el-upload
                  :disabled="state.title =='查看'"
                  accept=".pdf"
                  :action="state.uploadUrl"
                  :headers="state.header"
                  method="post"
                  :on-exceed="showTip"
                  :on-success="handleAvatarSuccess"
                  v-model:file-list="state.fileListPerformanceFiles"
                  :before-upload="picSize"
                  :on-remove="(file, uploadFiles)=>handleRemove(file, uploadFiles,'performance')"
                  :on-preview="handlePreview"
                  style="width: 200px"

                  >
                <el-button type="primary">点击上传</el-button>
                <template #tip>
                  <div class="el-upload__tip">仅支持上传pdf文件，尺寸小于5M</div>
                </template>
              </el-upload>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="24" style="margin-top: 15px">
          <el-col :span="24">
            <el-form-item label="安全协议（PDF）：" prop="securityFiles">
              <el-upload
                  :disabled="state.title =='查看'"
                  accept=".pdf"
                  :action="state.uploadUrl"
                  :headers="state.header"
                  method="post"
                  :on-exceed="showTip"
                  :on-success="handleAvatarSuccess"
                  v-model:file-list="state.fileListSecurityFiles"
                  :before-upload="picSize"
                  :on-remove="(file, uploadFiles)=>handleRemove(file, uploadFiles,'security')"
                  :on-preview="handlePreview"
                  style="width: 200px"
              >
                <el-button type="primary">点击上传</el-button>
                <template #tip>
                  <div class="el-upload__tip">仅支持上传pdf文件，尺寸小于5M</div>
                </template>
              </el-upload>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="24" style="margin-top: 15px" >
          <el-col :span="24">
            <el-form-item label="安全管理制度（PDF）：" prop="manageFiles">
              <el-upload
                  :disabled="state.title =='查看'"
                  accept=".pdf"
                  :action="state.uploadUrl"
                  :headers="state.header"
                  method="post"
                  :on-exceed="showTip"
                  :on-success="handleAvatarSuccess"
                  v-model:file-list="state.fileListManageFiles"
                  :before-upload="picSize"
                  :on-remove="(file, uploadFiles)=>handleRemove(file, uploadFiles,'manage')"
                  :on-preview="handlePreview"
                  style="width: 200px"
              >
                <el-button type="primary">点击上传</el-button>
                <template #tip>
                  <div class="el-upload__tip">仅支持上传pdf文件，尺寸小于5M</div>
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

const emit = defineEmits(["getList"]);
const dialogVisible = ref(false)
const busRef = ref();
const checkCode = (rule, value, callback) => {
  if (value == '') {
    return callback(new Error('身份证不能为空'))
  }
  setTimeout(() => {
    if (!verifyIdCard(value)) {
      callback(new Error('身份证格式不正确'))
    }else callback();
  }, 400)
}
const checkPhone = (rule, value, callback) => {
  if (value == '') {
    return callback(new Error('手机号不能为空'))
  }
  setTimeout(() => {
    if (!verifyPhone(value)) {
      callback(new Error('手机号格式不正确'))
    }else callback();
  }, 400)
}
const state = reactive({
  title: '',
  form: {
    id: null,
    contractName: '',
    deptId: null,
    typeId: "",
    phone: "",
    chargeUser:'',
    validityStartTime: "",
    validityEndTime: "",
    performanceFiles: "",
    performanceName: '',
    securityFiles: "",
    securityName:'',
    manageFiles: "",
    manageName:'',
    certifityFiles: "",
    certifityName: '',
    certificationTime: "",
    status: 0 //状态 0正常 1停工
  },
  formRules:{
    contractName: [{ required: true, message: '请输入名称', trigger: 'blur' }],
    deptId: [{ required: true, message: '请选择关联部门', trigger: 'blur' }],
    typeId: [{ required: true, message: '请选择承包商类型', trigger: 'blur' }],
    phone: [{ required: true, validator: checkPhone, trigger: 'blur' }],
    chargeUser: [{ required: true, message: '请输入负责人', trigger: 'blur' }],
    validityStartTime: [{ required: true, message: '请选择开始时间', trigger: 'blur' }],
    validityEndTime: [{ required: true, message: '请选择结束时间', trigger: 'blur' }],
    certifityFiles: [{ required: true, message: '请上传资质证书', trigger: 'blur' }],
  },
  contractorList: [],
  contractTypeList: [],
  uploadUrl: import.meta.env.VITE_API_URL + '/account/file/upload',
  header: {
    uid: Cookies.get('uid'),
    Authorization: Cookies.get('token')
  },
  fileListImg: [],
  fileListPerformanceFiles: [],
  fileListSecurityFiles: [],
  fileListManageFiles: [],
  fileListCertFiles: [],
  role: ''
})
onMounted(() => {

});

const openDialog = async (type, value,contractorList,role,status) => {
  state.role = role
  await getContractType()
  state.contractorList = contractorList
  state.title = type === 'add' ? '新增' : type ==='edit' ? '编辑' : '查看'
  if(state.title == '编辑'||state.title == '查看'){
    Object.keys(state.form).forEach(key => {
      if (key in value) {
        state.form[key] = value[key]
      }
    })
    if (state.form.performanceFiles !== '' && state.form.performanceName != '') {
      state.fileListPerformanceFiles = state.form.performanceFiles?.split(',').map((i, index) => {
        return {
          url: i,
          name: state.form.performanceName?.split(',')[index]
        }
      })
    }
    if (state.form.securityFiles !== '' && state.form.securityName != '') {
      state.fileListSecurityFiles = state.form.securityFiles?.split(',').map((i, index) => {
        return {
          url: i,
          name: state.form.securityName?.split(',')[index]
        }
      })
    }
    if (state.form.manageFiles !== '' && state.form.manageName != '') {
      state.fileListManageFiles = state.form.manageFiles?.split(',').map((i, index) => {
        return {
          url: i,
          name: state.form.manageName?.split(',')[index]
        }
      })
    }
    if (state.form.certifityFiles !== '' && state.form.certifityName != '') {
      state.fileListCertFiles = state.form.certifityFiles?.split(',').map((i, index) => {
        return {
          url: i,
          name: state.form.certifityName?.split(',')[index]
        }
      })
    }
  }
  if(state.role == '承包商负责人'){
    state.form.contractId = Number(Cookies.get('depId'))
  }
  dialogVisible.value = true
}

const onSubmit = async () => {
  state.form.certifityFiles = state.fileListCertFiles?.map(i => i.response ?i.response :i.url).join(',')
  state.form.certifityName = state.fileListCertFiles?.map(i => i.name).join(',')
  state.form.performanceFiles = state.fileListPerformanceFiles?.map(i => i.response ?i.response :i.url).join(',')
  state.form.performanceName = state.fileListPerformanceFiles?.map(i => i.name).join(',')
  state.form.securityFiles = state.fileListSecurityFiles?.map(i => i.response ?i.response :i.url).join(',')
  state.form.securityName = state.fileListSecurityFiles?.map(i => i.name).join(',')
  state.form.manageFiles = state.fileListManageFiles?.map(i => i.response ?i.response :i.url).join(',')
  state.form.manageName = state.fileListManageFiles?.map(i => i.name).join(',')
  const valid = await busRef.value.validate();
  if(valid){
    if(state.title === '新增'){
      const {id, ...data} = JSON.parse(JSON.stringify(state.form))
      const res = await contractBasicApi().addBasic(data)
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
      const res = await contractBasicApi().updateBasic(data)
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
    contractName: '',
    deptId: null,
    typeId: "",
    phone: "",
    chargeUser:'',
    validityStartTime: "",
    validityEndTime: "",
    performanceFiles: "",
    performanceName: '',
    securityFiles: "",
    securityName:'',
    manageFiles: "",
    manageName:'',
    certifityFiles: "",
    certifityName: '',
    certificationTime: "",
    status: 0 //状态 0正常 1停工
  }

  state.fileListManageFiles = []
  state.fileListPerformanceFiles = []
  state.fileListSecurityFiles = []
  state.fileListCertFiles = []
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

    // uploadFile.name = res
    // debugger
  } else {
    ElMessage({
      type: 'warning',
      message: '文件上传失败'
    })
  }
}
const handlePictureCardPreview = (uploadFile) => {
    state.imageUrl = uploadFile.url
    state.imgDialog = true;
}
const handleRemove = (file, uploadFiles,type) => {
  switch (type) {
    case "performance":state.fileListPerformanceFiles = uploadFiles; break;
    case "manage": state.fileListManageFiles = uploadFiles;break;
    case "security": state.fileListSecurityFiles = uploadFiles;break;
    case "cert": state.fileListCertFiles = uploadFiles;break;
  }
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
