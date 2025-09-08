<template>
  <div class="system-user-container">
    <el-card shadow="hover">
      <el-tabs v-model="activeName" class="demo-tabs" @tab-click="handleClick">
        <el-tab-pane
            v-for="item in editableTabs"
            :key="item.name"
            :label="item.title"
            :name="item.name"
        >
          <div class="button_Line">
            <div class="button_Left">
              <div style="display: flex;align-items: center;">
                <div class="basic-line" style="display:flex;white-space:nowrap;line-height: 40px;margin-right: 10px">
                  <span>关联部门：</span>
                  <el-select v-model="listQuery.searchParams.deptId"  placeholder="关联部门" :disabled="role == '承包商负责人'">
                    <el-option v-for="(item, index) in contractorList"  :key="index" :label="item.depName" :value="item.depId" />
                  </el-select>
                </div>
                <div style="margin-top: -10px">
                  <el-button type="primary" @click="listApi">查询</el-button>
                  <el-button plain @click="clearSearch">重置</el-button>
                </div>

              </div>
<!--              <el-button size="default" type="primary"  @click="onOpenAdd">-->
<!--                <el-icon>-->
<!--                  <Plus />-->
<!--                </el-icon>新建-->
<!--              </el-button>-->
<!--              <el-button size="default" type="warning" plain :disabled="warning" @click="onEdit('修改', deletAll[0])">-->
<!--                <el-icon>-->
<!--                  <Edit />-->
<!--                </el-icon>修改-->
<!--              </el-button>-->
<!--              <el-button size="default" type="danger" plain @click="onDeleteAll" :disabled="danger">-->
<!--                <el-icon>-->
<!--                  <Delete />-->
<!--                </el-icon>删除-->
<!--              </el-button>-->
            </div>
<!--            <div class="button_Right">-->
<!--              <el-button @click="upButton">-->
<!--                <el-icon>-->
<!--                  <Upload />-->
<!--                </el-icon>-->
<!--              </el-button>-->
<!--              <el-button>-->
<!--                <el-icon>-->
<!--                  <Download />-->
<!--                </el-icon>-->
<!--              </el-button>-->
<!--              <el-button>-->
<!--                <el-icon>-->
<!--                  <Refresh />-->
<!--                </el-icon>-->
<!--              </el-button>-->
<!--            </div>-->
          </div>
          <el-table
              :data="tableData"
              style="width: 100%"
              ref="multipleTableRef"
              @selection-change="handleSelectionChange"
          >
            <el-table-column
                type="selection"
                width="55"
            />
            <el-table-column prop="accidentName" label="事故名称" show-overflow-tooltip sortable></el-table-column>
            <el-table-column prop="deptName" label="事故部门" show-overflow-tooltip sortable></el-table-column>
            <el-table-column label="事故类别" show-overflow-tooltip sortable>
              <template #default="scope">
                <span v-if="scope.row.accidentType==1">人员伤亡事故</span>
                <span v-if="scope.row.accidentType==2">火灾爆炸事故</span>
                <span v-if="scope.row.accidentType==3">危险品泄露事故</span>
                <span v-if="scope.row.accidentType==4">设备事故</span>
                <span v-if="scope.row.accidentType==5">工艺事故</span>
              </template>
            </el-table-column>
            <el-table-column  label="事故等级" show-overflow-tooltip sortable>
              <template #default="scope">
                <span v-if="scope.row.accidentGrade==1">一级</span>
                <span v-if="scope.row.accidentGrade==2">二级</span>
                <span v-if="scope.row.accidentGrade==3">三级</span>
                <span v-if="scope.row.accidentGrade==4">四级</span>
              </template>
            </el-table-column>
            <el-table-column prop="occurrencePlace" label="发生地点" show-overflow-tooltip sortable></el-table-column>
            <el-table-column prop="occurrenceTime" label="发生时间" show-overflow-tooltip sortable></el-table-column>
            <el-table-column label="操作" width="260" align="center" fixed="right">
              <template #default="scope">
                <el-button size="small" text type="primary" @click="onEdit('详情',scope.row.id)">
                  <el-icon style="margin-right: 5px"> <View /> </el-icon>查看
                </el-button>
<!--                <el-button size="small" text type="primary" @click="onEdit('修改',scope.row.id)">-->
<!--                  <el-icon style="margin-right: 5px"> <EditPen /> </el-icon>修改-->
<!--                </el-button>-->
<!--                <el-button size="small" text type="primary" @click="onRowDel(scope.row.id)"> 删除 </el-button>-->
              </template>
            </el-table-column>
          </el-table>
          <div class="pages">
            <el-pagination
                v-if="tableData.length == 0 ? false : true"
                v-model:currentPage="pageIndex"
                v-model:page-size="pageSize"
                :page-sizes="[10, 20, 30]"
                :pager-count="5"
                layout="total, sizes, prev, pager, next, jumper"
                :total="total"
                @size-change="handleSizeChange"
                @current-change="handleCurrentChange"
            />
          </div>
        </el-tab-pane>
        <!--<el-tab-pane label="已处理" name="second"></el-tab-pane>-->
      </el-tabs>
    </el-card>
    <OpenAdd ref="addRef" @myAdd="onMyAdd" />
    <!--    <upData ref="upShow"></upData>-->
  </div>
</template>

<script lang="ts">
import {
  // toRefs,
  reactive,
  onMounted,
  ref,
  defineComponent
} from 'vue';
import {
  // ElTable,
  ElMessageBox,
  ElMessage,
  TabsPaneContext,
} from 'element-plus';
import {
  Plus,
  Upload,
  Download,
  Refresh,
  EditPen,
  View,
  Delete,
  Edit,
} from '@element-plus/icons-vue'
import OpenAdd from '/@/views/accidentManagementSystem/accidentReport/component/openAdd.vue'
import UpData from '/@/views/contingencyManagement/panManagement/component/upData.vue';
import {accidentManagementSystemApi} from "/@/api/workInjuryDeclaration";
import Cookies from "js-cookie";
import {teamManageApi} from "/@/api/systemManage/basicDateManage/personShiftManage/teamManage";


export default defineComponent({
  name: 'systemUser',
  components: {
    EditPen,
    Plus,
    Upload,
    Download,
    Refresh,
    UpData,
    Edit,
    Delete,
    OpenAdd,
    View,
  },
  setup() {
    const activeName = ref('first')
    const statusDisabledFlag = ref('first')//控制弹窗中的事件状态是否可以修改
    const handleClick = (tab: TabsPaneContext, event: Event) => {
      if(tab.props.name=='first'){
        listQuery.searchParams.status=1
        statusDisabledFlag.value = 'first'
        listApi()
      }else if(tab.props.name=='second'){
        listQuery.searchParams.status=2
        statusDisabledFlag.value = 'second'
        listApi()
      }
    }

    const editableTabs = ref([
      {
        title: '处理中',
        name: 'first',
      },
      {
        title: '已处理',
        name: 'second',
      },
    ])
    // 列表参数
    let listQuery = reactive({
      pageIndex: 1,
      pageSize: 10,
      searchParams: {
        status: 1,
        deptId: null
      },
    });
    const role = ref('')
    const contractorList = ref([])
    // 定义表格数据
    const tableData = ref([]);
    // 请求列表数据
    const listApi = async () => {
      let res = await accidentManagementSystemApi().getAccidentReportList(listQuery);
      // console.log(res);
      if (res.data.code == 200) {
        tableData.value = res.data.data;
        pageIndex.value = res.data.pageIndex;
        pageSize.value = res.data.pageSize;
        total.value = res.data.total;
      } else {
        ElMessage.error(res.data.msg);
      }
    };
    const warning = ref(true);
    const danger = ref(true);
    const deletAll = ref();
    const handleSelectionChange = (val: any) => {
      let valId = JSON.parse(JSON.stringify(val));
      let arr = [];
      for (let i = 0; i < valId.length; i++) {
        arr.push(valId[i].id);
      }
      deletAll.value = arr;
      console.log(deletAll.value);
      if (val.length == 1) {
        warning.value = false;
        danger.value = false;
      } else if (val.length == 0) {
        warning.value = true;
        danger.value = true;
      } else {
        warning.value = true;
        danger.value = false;
      }
    };
    // 页面加载时
    onMounted(() => {
      const da = Cookies.get('roles');
      if(da.includes('admin')){
        role.value = 'admin'
      }else if(da == '承包商负责人'){
        role.value = '承包商负责人'
        listQuery.searchParams.deptId = Number(Cookies.get('depId'))
      }
      listApi();
      getAllDepartment()

    });
    // 打开新建用户弹窗
    const addRef = ref();
    const onOpenAdd = () => {
      addRef.value.openDialog('新建事故报告','',false,statusDisabledFlag);
    };
    // 新增后刷新
    const onMyAdd = (e: boolean) => {
      if (e) {
        listApi();
      } else {
        listApi();
      }
    };
    // 打开修改用户弹窗
    const onEdit = (val: string, row: object) => {
      if (val == '详情') {
        addRef.value.openDialog('查看事故报告',row,true,statusDisabledFlag);
      } else {
        addRef.value.openDialog('修改事故报告',row,false,statusDisabledFlag);
      }
    };
    // 上传
    // const upShow=ref()
    // const upButton=()=>{
    //   upShow.value.openDialog()
    // }
    // 删除用户
    const onRowDel = (data: any) => {
      var deleteList = [data]
      ElMessageBox.confirm('确定删除所选项吗?', '提示', {
        confirmButtonText: '确认',
        cancelButtonText: '取消',
        type: 'warning',
      })
          .then(() => {
            accidentManagementSystemApi()
                .deleteAccidentReport(deleteList)
                .then((res) => {
                  if (res.data.code == 200) {
                    ElMessage({
                      showClose: true,
                      message: res.data.msg,
                      type: 'success',
                    });
                    listApi();
                  } else {
                    ElMessage({
                      showClose: true,
                      message: res.data.msg,
                      type: 'error',
                    });
                    listApi();
                  }
                });
          })
          .catch(() => {});
    };
    // 多选删除
    const onDeleteAll = () => {
      ElMessageBox.confirm('确定删除所选项吗?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      })
          .then(() => {
            accidentManagementSystemApi()
                .deleteAccidentReport(deletAll.value)
                .then((res) => {
                  if (res.data.code == 200) {
                    ElMessage({
                      showClose: true,
                      message: res.data.msg,
                      type: 'success',
                    });
                    listApi();
                  } else {
                    ElMessage({
                      showClose: true,
                      message: res.data.msg,
                      type: 'error',
                    });
                    listApi();
                  }
                });
          })
          .catch(() => {});
    };
    // 分页
    const pageIndex = ref();
    const pageSize = ref();
    const total = ref();
    // 分页改变
    const handleSizeChange = (val: number) => {
      listQuery.pageSize = val;
    };
    // 分页未改变
    const handleCurrentChange = (val: number) => {
      listQuery.pageIndex = val;
    };
    // 获取部门列表
    const getAllDepartment = async () => {
      let res = await teamManageApi().getAllDepartment();
      if (res.data.code === '200') {
        contractorList.value = JSON.parse(JSON.stringify(res.data.data[1].children))
      } else {
        ElMessage({
          type: 'warning',
          message: res.data.msg
        });
      }
    }
    const clearSearch = async () => {
      listQuery.pageIndex = 1
      listQuery.pageSize = 10
      listQuery.searchParams.deptId = null
      listApi()
    };
    return {
      onOpenAdd,
      addRef,
      activeName,
      handleClick,
      // upButton,
      // upShow,
      tableData,
      pageIndex,
      pageSize,
      handleSizeChange,
      handleCurrentChange,
      listApi,
      handleSelectionChange,
      warning,
      danger,
      listQuery,
      onRowDel,
      total,
      onMyAdd,
      onDeleteAll,
      onEdit,
      editableTabs,
      deletAll,
      role,
      contractorList,
      clearSearch
    };
  },
});
</script>
<style scoped lang="scss">
.table_Box{
  padding: 20px;
  background-color: #fff;
}
.tableForm{
  margin-top: 10px;
}
/*按钮行*/
.button_Line{
  display: flex;
  flex-direction: row;
  justify-content: space-between;
}
//分页
.pages{
  display: flex;
  justify-content: flex-end;
  margin-top: 15px;
}
::v-deep .el-pagination .el-pager li {
  margin: 0 5px;
  background-color: #f4f4f5;
  color: #606266;
  min-width: 30px;
  border-radius: 2px;
}
::v-deep .el-pagination .el-pager li.is-active {
  background-color: #409eff;
  color: #fff;
}
::v-deep .el-pagination .btn-prev {
  margin: 0 5px;
  background-color: #f4f4f5;
  color: #606266;
  min-width: 30px;
  border-radius: 2px;
}
::v-deep .el-pagination button:disabled{
  color: #c0c4cc;
}
::v-deep .el-pagination .btn-next{
  margin: 0 5px;
  background-color: #f4f4f5;
  color: #606266;
  min-width: 30px;
  border-radius: 2px;
}
</style>
