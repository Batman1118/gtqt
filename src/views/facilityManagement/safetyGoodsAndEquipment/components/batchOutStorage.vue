<template>
    <div>
        <el-dialog :title="batchOutStorageState.title" :close-on-click-modal="false"  v-model="batchOutStorageState.batchOutStorageDialogVisible" width="30%">
            <el-form
                :model="batchOutStorageState.outStorageData"
                :rules="batchOutStorageState.outStorageDataRules"
                ref="outStorageDataRef"
                size="default"
                v-loading="batchOutStorageState.loading"
                element-loading-text="Loading..."
                label-width="150px">
                <el-row>
                    <el-col :span="24" class="mb20">
                        <el-form-item label="当前所选物资/设备:">
                            <el-input v-model="batchOutStorageState.materialName" :readonly="true" class="input-add">
                            </el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="24" class="mb20">
                        <el-form-item label="按RFID标记:" prop="rfid">
                            <el-input v-model="batchOutStorageState.outStorageData.rfid" placeholder="选填" class="input-add">
                            </el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="24" class="mb20">
                        <el-form-item label="出库数量:" prop="count">
                            <el-input @Output="onVerifiyNumberInteger($event, 'noticeTime')"  v-model="batchOutStorageState.outStorageData.count" placeholder="输入出库数量" class="input-add">
                            </el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="24" class="mb20">
                        <el-form-item label="认领人:" prop="claimantId">
                            <el-select class="input-add" v-model="batchOutStorageState.outStorageData.claimantId" placeholder="选择认领人">
                                <el-option
                                v-for="item in batchOutStorageState.userList"
                                :key="item.uid"
                                :value="item.uid"
                                :label="item.realName"
                                ></el-option>
                            </el-select>
                        </el-form-item>
                    </el-col>
                </el-row>
            </el-form>
            <template #footer>
                <span class="dialog-footer">
                    <el-button :disabled="batchOutStorageState.loading" @click="batchOutStorageState.batchOutStorageDialogVisible = !batchOutStorageState.batchOutStorageDialogVisible" size="default">取 消</el-button>
                    <el-button :disabled="batchOutStorageState.loading" type="primary" @click="submitOutStorageData" v-throttle size="default">确 定</el-button>
                </span>
            </template>
        </el-dialog>
    </div>
</template>

<script setup lang="ts">
import {onMounted, reactive, ref} from 'vue'
import {BatchOutStorageStateType, DataType} from "/@/views/facilityManagement/safetyGoodsAndEquipment/index";
import {verifiyNumberInteger} from "/@/utils/toolsValidate";
import {ElMessage} from "element-plus";
import { goodsAndEquipmentApi } from '../../../../api/facilityManagement/safetyGoodsAndEquipment/index'
import {teamManageApi} from "/@/api/systemManage/basicDateManage/personShiftManage/teamManage";

const outStorageDataRef = ref()

const batchOutStorageState = reactive<BatchOutStorageStateType>({
    title: '批量出库',
    loading: false,
    materialName: '',
    batchOutStorageDialogVisible: false,
    outStorageData:{
        smId: null,
        count: null,
        claimantId: null,
        rfid: null,
    },
    outStorageDataRules: {
        count: [{ required: true, message: '请填写出库数量', trigger: 'blur' }],
        claimantId: [{ required: true, message: '请选择认领人', trigger: 'change' }],
    },
    userList: [],
})

const openBatchOutStorageDialog = (value: DataType) => {
    batchOutStorageState.batchOutStorageDialogVisible = true
    batchOutStorageState.outStorageData.smId = value.id
    batchOutStorageState.materialName = value.materialName
}

const submitOutStorageData = () => {
    outStorageDataRef.value.validate(async (valid: boolean) => {
        if(valid){
            batchOutStorageState.loading = true;
            let res = await goodsAndEquipmentApi().batchOutStorageGoods(batchOutStorageState.outStorageData);
            if(res.data.code === '200'){
                batchOutStorageState.batchOutStorageDialogVisible = false;
                emit('refreshData')
                ElMessage({
                    type: 'success',
                    message: '出库成功',
                    duration: 2000
                });
            }else{
                ElMessage({
                    type: 'warning',
                    message:res.data.msg
                });
            }
            batchOutStorageState.loading = false
        }else{
            ElMessage({
                type: 'warning',
                message: '请完善基本信息'
            });
        }
    });
};

const emit = defineEmits(['refreshData',]);

defineExpose({
    openBatchOutStorageDialog,
})

const onVerifiyNumberInteger = (val: number, title: string) => {
    batchOutStorageState.outStorageData.count = Number(verifiyNumberInteger(val.toString())) === 0 ? null : Number(verifiyNumberInteger(val.toString()));

};

const getUserByDepartment = async () => {
    let res = await teamManageApi().getAllMember(1);
    if (res.data.code === '200') {
        batchOutStorageState.userList = JSON.parse(JSON.stringify(res.data.data));
    } else {
        ElMessage({
            type: 'warning',
            message: res.data.msg
        });
    }
}

onMounted(() => {
    getUserByDepartment()
})
</script>

<style scoped>
:deep(.el-dialog__header) {
    paddOutg: var(--el-dialog-padding-primary);
    paddOutg-bottom: 10px;
    margOut-right: 16px;
    word-break: break-all;
    text-align: center !important;
}
</style>
