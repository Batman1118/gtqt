<template>
  <div class="system-add-user-container">
    <el-dialog :title="title" v-model="isShowDialog" width="500px">
      <el-form :model="form" size="default" ref="formRef" :rules="rules" label-width="120px">
        <el-row :gutter="35">
          <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24" class="mb20">
            <el-form-item label="模板">
              <el-button type="primary" @click="downloadFile">点击下载模板</el-button>
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24" class="mb20">
            <el-form-item label="文件上传">
              <el-upload accept=".xlsx,.xls" :auto-upload="false" method="post" :on-exceed="showTip" :limit='1' v-model:file-list="fileList" :before-upload="picSize" :on-remove="handleRemove" >
                <el-button type="primary">点击上传</el-button>
                <template #tip>
                  <div class="el-upload__tip">尺寸小于2M,最多可上传1份</div>
                </template>
              </el-upload>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
            <el-button @click="isShowDialog = !isShowDialog" size="default">取 消</el-button>
            <el-button type="primary" v-throttle @click="onSubmit" size="default">确认导入</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<script lang="ts">
import { reactive, toRefs, onMounted, defineComponent, ref } from 'vue';
import { ElMessageBox, ElMessage } from 'element-plus';
import axios from "axios";
import Cookies from "js-cookie";
import * as XLSX from "xlsx";
import {judgeReportApi} from "/@/api/dataUpload/saftyBaseInfo/judgeReport";
import { lineApi } from "/@/api/intelligentLine/index";
import {personEntryAndExitApi} from "/@/api/contractorManagement/personEntryAndExit";

// 定义接口来定义对象的类型
interface DataState {
  title: string;
  isShowDialog: boolean;
  form: {
    files: any
  }
  rules:{},
  fileList: [],
  uploadUrl: string,
  header: {}
}

export default defineComponent({
  name: 'reportDialog',
  setup(props, context) {
    const formRef = ref()
    const state = reactive<DataState>({
      title: '',
      isShowDialog: false,
      form: {
        files: ''
      },
      rules:{
      },
      fileList: [],
      uploadUrl: '',
      header: {
        uid: Cookies.get('uid'),
        Authorization: Cookies.get('token')
      }
    })

    // 页面加载时
    onMounted(() => {

    })
    // 打开弹窗
    const open = (type: string) => {
      state.isShowDialog = true;
      state.title = '导入';
      state.form = {
        files: ''
      }
      state.fileList = []
    };

    // 图片上传
    const showTip =()=>{
      ElMessage({
        type: 'warning',
        message: '超出文件上传数量'
      });
    }

    const picSize = async(rawFile: any) => {
      if(rawFile.size / 1024 / 1024 > 2){
        ElMessage({
          type: 'warning',
          message: '文件大小不能超过2M'
        });
        return false
      }
    }


    const handleRemove = (file, uploadFiles,type) => {
      state.fileList = []
    }

    const downloadFile=()=>{
      let filePath = ''
      let name = ''
      filePath = 'excelFiles/peopleExample.xlsx'
      name = '人员信息导入模板.xlsx'
      const link = document.createElement('a')
      link.href = filePath
      link.target = '_blank'
      link.download = name
      link.click()
    }

    // 新增修改
    const onSubmit = async () => {
      if(state.fileList.length == 0){
        ElMessage({
          type: 'warning',
          message: '请先选择导入文件'
        })
        return
      }else{
        const formData = new FormData();
        state.fileList.forEach((file) => {
          formData.append('file', file.raw)
        })
        const res = await personEntryAndExitApi().exportPerson(formData)
        if(res.data.code == 200){
          ElMessage({
            type: 'success',
            message: res.data.msg,
            duration: 4000
          })
          state.fileList = []
          state.isShowDialog = false
          context.emit('getList')
        }else{
          ElMessage({
            type: 'warning',
            message: res.data.msg,
            duration: 4000
          })
        }
      }
    }

    return {
      formRef,
      downloadFile,
      showTip,
      picSize,
      handleRemove,
      open,
      onSubmit,
      ...toRefs(state)
    };
  }
});
</script>
