<template>
  <div class="notice">
    <el-dialog
        v-model="dialogVisible"
        :title="state.title"
        width="550px"
        :before-close="handleClose"
        :close-on-press-escape="false"
        :close-on-click-modal="false"
    >
      <el-form :model="state.form" size="default" ref="busRef" :rules="state.formRules" label-width="150px" >
        <el-form-item label="承包商类型名称:" prop="contractTypeName">
          <el-input v-model.trim="state.form.contractTypeName" :disabled="state.title =='查看'" placeholder="承包商类型名称"></el-input>
        </el-form-item>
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
import {contractTypeApi} from "/@/api/contractorManagement/basicInfo/contractorType";

const emit = defineEmits(["getList"]);
const dialogVisible = ref(false)
const busRef = ref();
const state = reactive({
  title: '',
  form: {
    id: null,
    contractTypeName: '',
  },
  formRules:{
    contractTypeName: [{ required: true, message: '请输入承包商类型名称', trigger: 'blur' }],
  }
})
onMounted(() => {

});

const openDialog = async (type, value) => {
  state.title = type === 'add' ? '新增' : type ==='edit' ? '编辑' : '查看'
  if(state.title == '编辑'||state.title == '查看'){
    Object.keys(state.form).forEach(key => {
      if (key in value) {
        state.form[key] = value[key]
      }
    })
  }
  dialogVisible.value = true
}


const onSubmit = async () => {
  const valid = await busRef.value.validate();
  if(valid){
    if(state.title === '新增'){
      const {id, ...data} = JSON.parse(JSON.stringify(state.form))
      const res = await contractTypeApi().addContract(data)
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
      const res = await contractTypeApi().updateContract(data)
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
    contractTypeName: '',
  }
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
