<template>
  <div class="dashboard-home">
    <el-row :gutter="20" style="margin-bottom: 24px">
      <el-col :span="6">
        <el-card>
          <div class="stat-title">客户总数</div>
          <div class="stat-value">{{ stats.customers }}</div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card>
          <div class="stat-title">供应商总数</div>
          <div class="stat-value">{{ stats.suppliers }}</div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card>
          <div class="stat-title">产品总数</div>
          <div class="stat-value">{{ stats.products }}</div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card>
          <div class="stat-title">订单总数</div>
          <div class="stat-value">{{ stats.orders }}</div>
        </el-card>
      </el-col>
    </el-row>
    <el-card>
      <div style="font-size: 20px; font-weight: bold; margin-bottom: 12px;">欢迎使用昊旺管理系统！</div>
      <div>本系统集成了客户、供应商、产品、订单、库存、采购、质检、发货等全流程管理功能，助力企业高效运营。</div>
    </el-card>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import { getCustomerCount } from '../api/customer'
import { getSupplierCount } from '../api/supplier'
import { getProductCount } from '../api/product'
import { getOrderCount } from '../api/order'

const stats = ref({
  customers: 0,
  suppliers: 0,
  products: 0,
  orders: 0
})

onMounted(async () => {
  try {
    const [c, s, p, o] = await Promise.all([
      getCustomerCount(),
      getSupplierCount(),
      getProductCount(),
      getOrderCount()
    ])
    stats.value.customers = c.data.count
    stats.value.suppliers = s.data.count
    stats.value.products = p.data.count
    stats.value.orders = o.data.count
  } catch (e) {
    ElMessage.error('获取统计数据失败')
  }
})
</script>

<style scoped>
.dashboard-home {
  padding: 24px;
}
.stat-title {
  color: #888;
  font-size: 14px;
}
.stat-value {
  font-size: 28px;
  font-weight: bold;
  margin-top: 8px;
}
</style>
