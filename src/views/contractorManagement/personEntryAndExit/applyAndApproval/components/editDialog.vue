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
      <el-form :model="state.form" size="default" ref="busRef" :rules="state.formRules" label-width="150px" >
        <el-form-item label="所属承包商:" prop="contractId">
          <el-select v-model="state.form.contractId"  placeholder="请选择承包商" :disabled="state.role == '承包商负责人' || state.title == '查看'" @change="handleContract">
            <el-option v-for="(item, index) in state.contractorList"  :key="index" :label="item.contractName" :value="item.id" />
          </el-select>
        </el-form-item>
        <el-row :gutter="24"  style="margin-bottom: 15px">
          <el-col :span="12">
            <el-form-item label="姓名:" prop="name">
              <el-input v-model.trim="state.form.name" :disabled="state.title =='查看'" placeholder="姓名"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="工器具名称:" >
              <el-input v-model.trim="state.form.toolName" :disabled="state.title =='查看'" placeholder="工器具名称"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="24" style="margin-bottom: 15px">
          <el-col :span="12">
            <el-form-item label="身份证号:" prop="idcard">
              <el-input v-model.trim="state.form.idcard" :disabled="state.title =='查看'" placeholder="身份证号"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12" >
            <el-form-item label="工器具数量:" >
              <el-input v-model.trim="state.form.toolNum" :disabled="state.title =='查看'" placeholder="工器具数量"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-form-item label="人员类型:" prop="userTypeId">
          <el-select v-model="state.form.userTypeId"  placeholder="请选择人员类型" :disabled="state.title =='查看'">
            <el-option v-for="(item, index) in state.peopleTypeList"  :key="index" :label="item.userTypeName" :value="item.id" />
          </el-select>
        </el-form-item>
        <el-form-item label="手机号:" prop="phone">
          <el-input v-model.trim="state.form.phone" :disabled="state.title =='查看'" placeholder="手机号"></el-input>
        </el-form-item>
        <el-form-item label="许可证期限申请:" prop="name">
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
        <el-row :gutter="24">
          <el-col :span="24">
            <el-form-item label="免冠照片" prop="photoFiles">
              <el-upload
                  :disabled="state.title =='查看'"
                  accept="image/*"
                  :action="state.uploadUrl"
                  list-type="picture-card"
                  :headers="state.header"
                  method="post"
                  :on-success="(res, uploadFile)=>handleAvatarSuccess(res, uploadFile)"
                  :on-exceed="showTip"
                  :on-preview="handlePictureCardPreview"
                  :limit='10'
                  v-model:file-list="state.fileListImg"
                  :before-upload="picSize"
                  :on-remove="(file, uploadFiles)=>handleRemove(file, uploadFiles,'img')"
              >
                <el-icon><Plus /></el-icon>
                <template #tip>
                  <div class="el-upload__tip">上传照片尺寸小于5M,最多可上传10张</div>
                </template>
              </el-upload>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="24" style="margin-top: 15px">
          <el-col :span="24">
            <el-form-item label="劳动合同（PDF）：" prop="pactFiles">
              <el-upload
                  :disabled="state.title =='查看'"
                  accept=".pdf"
                  :action="state.uploadUrl"
                  :headers="state.header"
                  method="post"
                  :on-exceed="showTip"
                  :on-success="handleAvatarSuccess"
                  v-model:file-list="state.fileListPactFiles"
                  :before-upload="picSize"
                  :on-remove="(file, uploadFiles)=>handleRemove(file, uploadFiles,'pact')"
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
            <el-form-item label="保险（PDF）：" prop="insuranceFiles">
              <el-upload
                  :disabled="state.title =='查看'"
                  accept=".pdf"
                  :action="state.uploadUrl"
                  :headers="state.header"
                  method="post"
                  :on-exceed="showTip"
                  :on-success="handleAvatarSuccess"
                  v-model:file-list="state.fileListInsuranceFiles"
                  :before-upload="picSize"
                  :on-remove="(file, uploadFiles)=>handleRemove(file, uploadFiles,'insurance')"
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
            <el-form-item label="体检记录（PDF）：" prop="physicalFiles">
              <el-upload
                  :disabled="state.title =='查看'"
                  accept=".pdf"
                  :action="state.uploadUrl"
                  :headers="state.header"
                  method="post"
                  :on-exceed="showTip"
                  :on-success="handleAvatarSuccess"
                  v-model:file-list="state.fileListPhysicalFiles"
                  :before-upload="picSize"
                  :on-remove="(file, uploadFiles)=>handleRemove(file, uploadFiles,'physical')"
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
          <el-col :span="12">
            <el-form-item label="资质证书：" prop="certificationFiles">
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
          <el-col :span="12" >
            <el-form-item label="资质证书名称:" prop="certificationName">
              <el-input v-model.trim="state.form.certificationName" :disabled="state.title =='查看'" placeholder="资质证书名称"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-form-item label="资质有效期:">
          <el-date-picker
              :disabled="state.title =='查看'"
              v-model="state.form.certificationTime"
              value-format="YYYY-MM-DD HH:mm:ss"
              type="datetime"
              placeholder="开始时间"
              style="width: 200px" />
        </el-form-item>
      </el-form>
      <el-dialog v-model="state.imgDialog">
        <div style="display: flex;align-items: center;justify-content: center">
          <el-image style="width: 500px; height: 500px;text-align: center"  :src="state.imageUrl" fit="scale-down" />
        </div>
      </el-dialog>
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
import {personTypeApi} from "/@/api/contractorManagement/basicInfo/peopleType";
import {verifyIdCard, verifyPhone} from "/@/utils/toolsValidate";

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
    contractId: null,
    deptId: null,
    name: "",
    idcard: "",
    userTypeId: "",
    phone: "",
    startTime: "",
    endTime: "",
    tools: '',
    toolName: '',
    toolNum: '',
    photoFiles: "",
    photoName: '',
    pactFiles: "",
    pactName:'',
    insuranceFiles: "",
    insuranceName:'',
    physicalFiles: "",
    physicalName: '',
    certificationFiles: "",
    certificationName: '',
    certificationTime: "",
    status: null //人员状态 0待审批  1通过  2驳回  3离职
  },
  formRules:{
    name: [{ required: true, message: '请输入姓名', trigger: 'blur' }],
    contractId: [{ required: true, message: '请选择承包商', trigger: 'blur' }],
    userTypeId: [{ required: true, message: '请选择人员类型', trigger: 'blur' }],
    idcard: [{ required: true, validator: checkCode, trigger: 'blur'}],
    phone: [{ required: true, validator: checkPhone, trigger: 'blur' }],
    startTime: [{ required: true, message: '请输入开始时间', trigger: 'blur' }],
    endTime: [{ required: true, message: '请输入结束时间', trigger: 'blur' }],
    photoFiles: [{ required: true, message: '请上传免冠照片', trigger: 'blur' }],
  },
  contractorList: [],
  peopleTypeList: [],
  uploadUrl: import.meta.env.VITE_API_URL + '/account/file/upload',
  header: {
    uid: Cookies.get('uid'),
    Authorization: Cookies.get('token')
  },
  imgDialog: false,
  imageUrl: '',
  fileListImg: [],
  fileListPactFiles: [],
  fileListInsuranceFiles: [],
  fileListPhysicalFiles: [],
  fileListCertFiles: [],
  role: ''
})
onMounted(() => {

});

const openDialog = async (type, value,contractorList,role,status) => {
  if(status === 'approval'){
    state.form.status = 0
  }else if(status === 'pass'){
    state.form.status = 1
  }
  state.role = role
  await getPeopleType()
  state.contractorList = contractorList
  state.title = type === 'add' ? '新增' : type ==='edit' ? '编辑' : '查看'
  if(state.title == '编辑'||state.title == '查看'){
    Object.keys(state.form).forEach(key => {
      if (key in value) {
        state.form[key] = value[key]
      }
    })
    const tools = state.form.tools?.split('-')
    state.form.toolName = tools ?tools[0]:''
    state.form.toolNum = tools ?tools[1]:''
    if (state.form.photoFiles && state.form.photoName) {
      state.fileListImg = state.form.photoFiles?.split(',').map((i, index) => {
        return {
          url: i,
          name: state.form.photoName?.split(',')[index]
        }
      })
    }

    if (state.form.pactFiles && state.form.pactName) {
      state.fileListPactFiles = state.form.pactFiles?.split(',').map((i, index) => {
        return {
          url: i,
          name: state.form.pactName?.split(',')[index]
        }
      })
    }
    if (state.form.insuranceFiles  && state.form.insuranceName) {
      state.fileListInsuranceFiles = state.form.insuranceFiles?.split(',').map((i, index) => {
        return {
          url: i,
          name: state.form.insuranceName?.split(',')[index]
        }
      })
    }
    if (state.form.physicalFiles  && state.form.physicalName) {
      state.fileListPhysicalFiles = state.form.physicalFiles?.split(',').map((i, index) => {
        return {
          url: i,
          name: state.form.physicalName?.split(',')[index]
        }
      })
    }
    if (state.form.certificationFiles && state.form.certificationName) {
      state.fileListCertFiles = state.form.certificationFiles?.split(',').map((i, index) => {
        return {
          url: i,
          name: state.form.certificationName?.split(',')[index]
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
  state.form.photoFiles = state.fileListImg?.map(i => i.response ?i.response :i.url ).join(',')
  state.form.photoName = state.fileListImg?.map(i => i.name).join(',')
  state.form.certificationFiles = state.fileListCertFiles?.map(i => i.response ?i.response :i.url).join(',')
  state.form.certificationName = state.fileListCertFiles?.map(i => i.name).join(',')
  state.form.insuranceFiles = state.fileListInsuranceFiles?.map(i => i.response ?i.response :i.url).join(',')
  state.form.insuranceName = state.fileListInsuranceFiles?.map(i => i.name).join(',')
  state.form.pactFiles = state.fileListPactFiles?.map(i => i.response ?i.response :i.url).join(',')
  state.form.pactName = state.fileListPactFiles?.map(i => i.name).join(',')
  state.form.physicalFiles = state.fileListPhysicalFiles?.map(i => i.response ?i.response :i.url).join(',')
  state.form.physicalName = state.fileListPhysicalFiles?.map(i => i.name).join(',')
  state.form.tools = state.form.toolName + '-'+state.form.toolNum
  const valid = await busRef.value.validate();
  if(valid){
    if(state.title === '新增'){
      const {id, ...data} = JSON.parse(JSON.stringify(state.form))
      const res = await personEntryAndExitApi().addPerson(data)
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
      const res = await personEntryAndExitApi().updatePerson(data)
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
    contractId: null,
    deptId: null,
    name: "",
    idcard: "",
    userTypeId: "",
    phone: "",
    startTime: "",
    endTime: "",
    tools: '',
    toolName: '',
    toolNum: '',
    photoFiles: "",
    photoName: '',
    pactFiles: "",
    pactName:'',
    insuranceFiles: "",
    insuranceName:'',
    physicalFiles: "",
    physicalName: '',
    certificationFiles: "",
    certificationName: '',
    certificationTime: "",
    status: null //人员状态 0待审批  1通过  2驳回  3离职
  }
  state.imgDialog = false
  state.imageUrl = ''
  state.fileListImg = []
  state.fileListPactFiles = []
  state.fileListInsuranceFiles = []
  state.fileListPhysicalFiles = []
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
    console.log('2',state.fileListImg)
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
    case "img": state.fileListImg = uploadFiles; break;
    case "pact":state.fileListPactFiles = uploadFiles; break;
    case "cert": state.fileListCertFiles = uploadFiles;break;
    case "insurance": state.fileListInsuranceFiles = uploadFiles;break;
    case "physical": state.fileListPhysicalFiles = uploadFiles;break;
  }
}
// 获取人员类型
const getPeopleType = async () => {
  let res = await personTypeApi().getPersonList({pageIndex: 1,pageSize: 1000});
  if (res.data.code === '200') {
    state.peopleTypeList = JSON.parse(JSON.stringify(res.data.data))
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
