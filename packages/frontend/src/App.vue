<template>
  <template v-if="route.path === '/login'">
    <router-view/>
  </template>
  <template v-else>
    <el-container style="min-height: 100vh">
      <el-header>
        <div style="display:flex;align-items:center;justify-content:space-between">
          <span style="font-size:22px;font-weight:bold;cursor:pointer" @click="goHome">昊旺管理系统</span>
          <router-link to="/profile">
            <el-button type="text">个人中心</el-button>
          </router-link>
        </div>
      </el-header>
      <el-container>
        <el-aside width="200px">
          <el-menu :router="true" :default-active="activeMenu">
            <el-menu-item index="/">首页</el-menu-item>
            <el-menu-item index="/customers">客户管理</el-menu-item>
            <el-menu-item index="/suppliers">供应商管理</el-menu-item>
            <el-menu-item index="/products">产品管理</el-menu-item>
            <el-menu-item index="/orders">订单管理</el-menu-item>
            <el-menu-item index="/stocks">库存管理</el-menu-item>
            <el-menu-item index="/purchases">采购管理</el-menu-item>
            <el-menu-item index="/quality-checks">质检管理</el-menu-item>
            <el-menu-item index="/shipments">发货管理</el-menu-item>
          </el-menu>
        </el-aside>
        <el-main>
          <router-view/>
        </el-main>
      </el-container>
    </el-container>
  </template>
</template>

<script setup>
import { computed, watchEffect } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import 'element-plus/dist/index.css';

const router = useRouter();
const route = useRoute();
const activeMenu = computed(() => {
  if (route.path === '/') return '/';
  const map = [
    '/customers', '/suppliers', '/products', '/orders', '/stocks', '/purchases', '/quality-checks', '/shipments'
  ];
  return map.find(i => route.path.startsWith(i)) || route.path;
});

const goHome = () => {
  router.push('/');
};

// 登录拦截，避免 SSR/构建时执行
if (typeof window !== 'undefined') {
  watchEffect(() => {
    if (!localStorage.getItem('token') && route.path !== '/login') {
      router.push('/login');
    }
  });
}
</script>