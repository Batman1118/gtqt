<template>
  <div class="system-edit-user-container">
    <el-dialog
        :title="titles"
        v-model="isShowDialog"
        width="769px"
        draggable
        :fullscreen="full"
        @close="resetForm(ruleFormRef)"
    >
      <el-button @click="toggleFullscreen" size="small" class="pot" :icon="FullScreen"></el-button>
      <el-form
          ref="ruleFormRef"
          :model="ruleForm"
          size="default"
          label-width="120px"
          :disabled="disabled"
      >
        <el-row :gutter="35">
          <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
            <el-form-item label="演练名称" prop="drillName">
              <el-input v-model="ruleForm.drillName" placeholder="请填写演练名称"></el-input>
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
            <el-form-item label="演练地点" prop="drillAddress">
              <el-input v-model="ruleForm.drillAddress" placeholder="请填写演练地点"></el-input>
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
            <el-form-item label="主办部门"  placeholder="请选择" prop="departmentId">
              <el-tree-select
                  v-model="ruleForm.departmentId"
                  :data="data"
                  check-strictly
                  class="w100"
                  :props="propse"
                  clearable
                  placeholder="请选择"/>
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
            <el-form-item label="演练方式" prop="drillWay">
              <el-select v-model="ruleForm.drillWay" class="w100" placeholder="请选择">
                <el-option label="综合" value="1"></el-option>
                <el-option label="桌面" value="2"></el-option>
                <el-option label="专项" value="3"></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
            <el-form-item label="应急预案" prop="planName" >
              <el-input
                  v-model="ruleForm.planName"
                  placeholder="请选择"
                  class="input-with-select"
              >
                <template #append>
                  <el-button :icon="Search" @click="daiInpt"/>
                </template>
              </el-input>
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
            <el-form-item label="演练级别" prop="drillLevel">
              <el-select v-model="ruleForm.drillLevel" class="w100" placeholder="请选择">
                <el-option label="公司级" value="1"></el-option>
                <el-option label="分厂级" value="2"></el-option>
                <el-option label="车间级" value="3"></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
            <el-form-item label="计划定制日期" prop="makingPlanDate">
              <el-date-picker v-model="ruleForm.makingPlanDate" value-format="YYYY-MM-DD HH:mm:ss" type="datetime" placeholder="选择日期时间" style="width: 100%" />
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
            <el-form-item label="计划演练日期" prop="drillPlanDate">
              <el-date-picker v-model="ruleForm.drillPlanDate" value-format="YYYY-MM-DD HH:mm:ss" type="datetime" placeholder="选择日期时间" style="width: 100%" />
            </el-form-item>
          </el-col>
          <!--<el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">-->
            <!--<el-form-item label="修改时间" prop="gmtModitify">-->
              <!--<el-date-picker v-model="ruleForm.gmtModitify" value-format="YYYY-MM-DD HH:mm:ss" type="datetime" placeholder="选择日期时间" style="width: 100%" />-->
            <!--</el-form-item>-->
          <!--</el-col>-->
          <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
            <el-form-item label="计划定制人" prop="makingUserName">
              <el-input v-model="ruleForm.makingUserName" placeholder="请填写计划定制人" disabled></el-input>
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
            <el-form-item label="制定部门" prop="makingDepartmentId">
              <el-tree-select
                  v-model="ruleForm.makingDepartmentId"
                  check-strictly
                  :data="data"
                  class="w100"
                  :props="propse"
                  clearable
                  placeholder="请选择"/>
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
            <el-form-item label="演练人员" prop="userListString" >
              <el-input
                  v-model="ruleForm.userListString"
                  placeholder="请选择"
                  class="input-with-select"
              >
                <template #append>
                  <el-button :icon="Search" @click="openUser(0)"/>
                </template>
              </el-input>
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24" class="mb20">
            <el-form-item label="演练目的" prop="purpose">
              <el-input
                  v-model="ruleForm.purpose"
                  placeholder="请填写演练目的"
                  class="input-with-select textarea"
                  type="textarea"
              >
              </el-input>
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
            <el-form-item label="演练负责人" prop="chargeUserListString" >
              <el-input
                  v-model="ruleForm.chargeUserListString"
                  placeholder="请选择"
                  class="input-with-select"
              >
                <template #append>
                  <el-button :icon="Search" @click="openUser(1)"/>
                </template>
              </el-input>
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
            <el-form-item label="保险措施" prop="insuranceMeasures">
              <el-input v-model="ruleForm.insuranceMeasures" placeholder="请填写保险措施"></el-input>
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="12" class="mb20">
            <el-form-item label="演练经费" prop="drillExpense">
              <el-input v-model="ruleForm.drillExpense" placeholder="请填写演练经费"></el-input>
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24" class="mb20">
            <el-form-item label="备注信息" prop="remark">
              <el-input
                  v-model="ruleForm.remark"
                  placeholder="请填写备注信息"
                  class="input-with-select textarea"
                  type="textarea"
              >
              </el-input>
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24" class="mb20" style="margin-bottom: 0!important;">
            <el-form-item label="预案附件">
              <uploaderFile :fileList="fileList" :systemName="'EMERGENCY'" :disabled="disabled"
                            @successUploader="successUploader"></uploaderFile>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <template #footer>
				<span class="dialog-footer">
					<el-button @click="resetForm(ruleFormRef)" size="default">关闭</el-button>
          <el-button size="default" v-if="disabled == true ? false : true" type="primary" @click="submitForm(titles, ruleFormRef)">确定</el-button>
				</span>
      </template>
    </el-dialog>
    <RegionsDialog ref="Shows" @SearchUser="onUser" />
    <DailogSearchUser ref="userRef" @SearchUser="SearchUser" />
    <DailogSearchUser ref="userFZRef" @SearchUser="SearchFZUser" />
  </div>
</template>

<script lang="ts">
import {
  // reactive,
  ref,
  defineComponent,
  onMounted,
} from 'vue';

import type {
  UploadUserFile,
  FormInstance,
} from 'element-plus'
import { ElMessage } from 'element-plus';
import {
  Search,
  FullScreen
} from '@element-plus/icons-vue'
import DailogSearchUser from "/@/components/DailogSearchUser/index.vue"
import RegionsDialog from "/@/views/contingencyManagement/emergencyDrill/releaseOfDrillPlan/component/regionsDialog.vue"
import {releaseDrillPlanApi} from "/@/api/contingencyManagement/emergencyDrillPlan";
import {goalManagementApi} from "/@/api/goalManagement";
import { Session } from '/@/utils/storage';
import uploaderFile from '/@/components/uploaderFile/index.vue';
export default defineComponent({
  name: 'openAdd',
  components: {
    RegionsDialog,
    DailogSearchUser,
    uploaderFile
  },
  setup(props, { emit }) {
    const isShowDialog = ref(false)

    const ruleFormRef = ref<FormInstance>()
    //定义表单
    const ruleForm = ref ({
      makingPlanDate: '', // 计划制定日期
      drillPlanDate: '', //计划演练日期
      makingUserUid: '', //计划制定人ID
      makingUserName: '', //计划制定人Name
      makingDepartmentId: '', // 计划制定部门ID
      planId: '', // 应急预案ID
      planName: '', // 应急预案name
      departmentId: '', // 主办部门ID
      drillExpense: '', // 演练经费
      drillLevel: '', //演练级别
      drillAddress: '', //演练地点
      drillName: '', // 演练名称
      drillWay: '', // 演练方式
      insuranceMeasures: '', // 保险措施
      remark: '', // 备注
      purpose: '', // 演练目的
      fileList: [
      ],
      userList: [
      ],
      chargeUserList:[],
      userListString:'',//演练人员字段(回填使用)
      chargeUserListString:'',//演练负责人字段(回填使用)
    });
    const titles = ref();
    const disabled = ref();
    // 打开弹窗
    const openDialog = (title: string, id: number, type: boolean) => {
      ruleForm.value.makingUserUid = Session.get('uid');
      ruleForm.value.makingUserName = Session.get('realName');
      isShowDialog.value = true;
      titles.value = title;
      disabled.value = type;
      if (title == '查看应急演练计划发布' || title == '修改应急演练计划发布') {
        releaseDrillPlanApi()
            .seeReleaseDrillPlan(id)
            .then((res) => {
              if (res.data.code == 200) {
                ruleForm.value = res.data.data;
                ruleForm.value.userListString=''
                ruleForm.value.chargeUserListString=''
                for(var a = 0;a<res.data.data.userList.length;a++){
                  if(res.data.data.userList[a].type==1){
                    ruleForm.value.userListString += res.data.data.userList[a].userName+';'
                  }
                  // if(res.data.data.userList[a].type==2){
                  //   ruleForm.value.chargeUserListString += res.data.data.userList[a].userName+';'
                  // }
                }
                // alert(res.data.data.chargeUserList.length)
                for(var a = 0;a<res.data.data.chargeUserList.length;a++){
                  ruleForm.value.chargeUserListString += res.data.data.chargeUserList[a].userName+';'
                }
                fileList.value = (res.data.data.fileList?res.data.data.fileList:[])
                initFileListData()
              }
            });
      }
    };
    const initFileListData = async () => {
      for(var a = 0;a<fileList.value.length;a++){
        fileList.value[a].name = fileList.value[a].fileName
      }
    }
    // 上传成功组装数据
    const successUploader = (list) =>{
      fileList.value = list
      const formFileList = []
      for(var a = 0;a<fileList.value.length;a++){
        formFileList.push(
                {
                  fileName:fileList.value[a].fileName,
                  fileUrl:''
                }
        )
      }
      ruleForm.value.fileList = formFileList
    }
    //日期选择器
    const value1 = ref('')
    // 上传附件
    const fileList = ref([])
    // 可选择树
    const treeSelect = ref()
    const tree = [
    ]
    //部门树
    const department = () => {
      goalManagementApi()
          .getTreedepartment()
          .then((res) => {
            if (res.data.code == 200) {
              data.value = res.data.data;
            } else {
              ElMessage.error(res.data.msg);
            }
          });
    };
    //定义树形下拉框
    const responsibleDepartment = ref()
    const data = ref()
    const propse = {
      label: 'depName',
      children: 'children',
      value: 'depId',
    };
    onMounted(() => {
      department();
    });
    // 表单提交验证必填项
    const submitForm = async (title: string, formEl: FormInstance | undefined) => {
      if(!ruleForm.value.fileList){
        ruleForm.value.fileList = []
      }
      ruleForm.value.userList = ruleForm.value.userList.concat(ruleForm.value.chargeUserList)
      delete ruleForm.value.planName
      delete ruleForm.value.chargeUserListString
      delete ruleForm.value.userListString
      delete ruleForm.value.chargeUserList
      delete ruleForm.value.gmtModitify
      if (title == '新建应急演练计划发布') {
        if (!formEl) return;
        await formEl.validate((valid, fields) => {
          if (valid) {
            isShowDialog.value = false;
            releaseDrillPlanApi()
                .addReleaseDrillPlan(ruleForm.value)
                .then((res) => {
                  if (res.data.code == 200) {
                    ElMessage({
                      showClose: true,
                      message: res.data.msg,
                      type: 'success',
                    });
                    emit('myAdd', true);
                  } else {
                    ElMessage({
                      showClose: true,
                      message: res.data.msg,
                      type: 'error',
                    });
                    emit('myAdd', true);
                  }
                  formEl.resetFields();
                });
          } else {
            console.log('error submit!', fields);
          }
        });
      }
      else if (title == '修改应急演练计划发布') {
        if (!formEl) return;
        await formEl.validate((valid, fields) => {
          if (valid) {
            isShowDialog.value = false;
            releaseDrillPlanApi()
                .editReleaseDrillPlan(ruleForm.value)
                .then((res) => {
                  if (res.data.code == 200) {
                    ElMessage({
                      showClose: true,
                      message: '修改成功',
                      type: 'success',
                    });
                    emit('myAdd', true);
                  } else {
                    ElMessage({
                      showClose: true,
                      message: res.data.msg,
                      type: 'error',
                    });
                    emit('myAdd', true);
                  }
                  formEl.resetFields();
                });
          } else {
            console.log('error submit!', fields);
          }
        });
        formEl.resetFields();
        ruleForm.value = {
          makingPlanDate: '', // 计划制定日期
          drillPlanDate: '', //计划演练日期
          makingUserUid: '', //计划制定人ID
          makingDepartmentId: '', // 计划制定部门ID
          planId: '', // 应急预案ID
          planName: '', // 应急预案name
          departmentId: '', // 主办部门ID
          drillExpense: '', // 演练经费
          drillLevel: '', //演练级别
          drillAddress: '', //演练地点
          drillName: '', // 演练名称
          drillWay: '', // 演练方式
          insuranceMeasures: '', // 保险措施
          remark: '', // 备注
          purpose: '', // 演练目的
          fileList: [
          ],
          userList: [
          ],
          chargeUserList:[],
          userListString:'',//演练人员字段(回填使用)
          chargeUserListString:'',//演练负责人字段(回填使用)
        };
      }
    }
    const resetForm = (formEl: FormInstance | undefined) => {
      isShowDialog.value = false;
      fileList.value=[]
      if (!formEl) return;
      ruleForm.value = {
        makingPlanDate: '', // 计划制定日期
        drillPlanDate: '', //计划演练日期
        makingUserUid: '', //计划制定人ID
        makingDepartmentId: '', // 计划制定部门ID
        planId: '', // 应急预案ID
        planName: '', // 应急预案name
        departmentId: '', // 主办部门ID
        drillExpense: '', // 演练经费
        drillLevel: '', //演练级别
        drillAddress: '', //演练地点
        drillName: '', // 演练名称
        drillWay: '', // 演练方式
        insuranceMeasures: '', // 保险措施
        remark: '', // 备注
        purpose: '', // 演练目的
        fileList: [
        ],
        userList: [
        ],
        chargeUserList:[],
        userListString:'',//演练人员字段(回填使用)
        chargeUserListString:'',//演练负责人字段(回填使用)
      };
      formEl.resetFields();
    };
    // 应急队伍弹窗
    const Shows=ref()
    const daiInpt = () => {
      Shows.value.openDailog()
    }
    const onUser = (e:any) => {
      ruleForm.value.planId=e.id
      ruleForm.value.planName=e.name
    };
    // 打开用户选择弹窗
    const userRef = ref();
    const userFZRef = ref();
    //打开演练人员和演练负责人弹窗  type 0 演练人员  1 演练负责人
    const openUser = (type:number) => {
      if(type==0){
        userRef.value.openDailog(0);
      }else if(type==1){
        userFZRef.value.openDailog(0);
      }
    };
    const SearchUser = (e:any) => {
      console.log('演练人员',e)
      ruleForm.value.userListString=''
      ruleForm.value.userList=[]
      for(var a = 0;a<e.length;a++){
        ruleForm.value.userList.push(
          {
            type: 1,
            userName: e[a].realName,
            userUid: e[a].uid,
          }
        )
        ruleForm.value.userListString+=e[a].realName+';'
      }
    };
    const SearchFZUser = (e:any) => {
      console.log('演练负责人员',e[0].userName)
      ruleForm.value.chargeUserListString=''
      ruleForm.value.chargeUserList=[]
      // ruleForm.value.chargeUserList = []
      for(var a = 0;a<e.length;a++){
        ruleForm.value.chargeUserList.push(
          {
            type: 2,
            userName: e[a].realName,
            userUid: e[a].uid,
          }
        )
        ruleForm.value.chargeUserListString+=e[a].realName+';'
      }
    };
    // 计划定制日期
    const datetime = ref('');
    //全屏
    const full = ref(false);
    const toggleFullscreen = () => {
      if (full.value == false) {
        full.value = true;
      } else {
        full.value = false;
      }
    };
    return {
      openDialog,
      isShowDialog,
      fileList,
      responsibleDepartment,
      data,
      department,
      propse,
      Search,
      ruleForm,
      value1,
      treeSelect,
      tree,
      daiInpt,
      Shows,
      ruleFormRef,
      submitForm,
      openUser,
      userRef,
      datetime,
      toggleFullscreen,
      FullScreen,
      full,
      titles,
      disabled,
      resetForm,
      emit,
      onUser,
      userFZRef,
      SearchUser,
      SearchFZUser,
      successUploader,
      initFileListData
    };
  },
});
</script>
<style scoped lang="scss">
.textarea{
  height: 168px!important;
}
.textarea ::v-deep .el-textarea__inner{
  height: 168px!important;
}
::v-deep .el-table__cell {
  font-weight: 400;
}
.el-divider--horizontal{
  height: 0;
  margin: 0;
  border-top: transparent;
}
.el-select{
  width: 100%;
}
//多行文本框
.textarea{
  height: 70px!important;
}
.textarea ::v-deep .el-textarea__inner{
  height: 70px!important;
}
//弹窗底部边框线
::v-deep .el-dialog__footer{
  border-top: 1px solid #e8e8e8;
  border-radius: 0 0 4px 4px;
}
//弹窗顶部边框线
::v-deep .el-dialog__header {
  border-bottom: 1px solid #e8e8e8;
  margin-right: 0;
  border-radius: 4px 4px 0 0;
}
</style>
