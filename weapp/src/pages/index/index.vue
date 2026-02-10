<template>
  <view class="page">
    <view class="header">
      <view class="user">
        <image class="avatar" src="/static/logo.png" mode="aspectFill" />
        <view class="user-text">
          <text class="greeting">晚上好</text>
          <text class="username">创意大师 Alex</text>
        </view>
      </view>
      <view class="status">
        <view class="dot"></view>
        <view class="ring"></view>
      </view>
    </view>

    <view class="search">
      <text class="search-icon">🔍</text>
      <input class="search-input" placeholder="搜索表情包 / 关键词" placeholder-class="search-placeholder" />
    </view>

    <view class="section">
      <view class="section-title">
        <text class="title">热门表情</text>
        <text class="link">查看全部</text>
      </view>
      <view class="hot-box">
        <view class="hot-header">
          <text class="hot-title">TOP 10 热门表情</text>
          <text class="hot-sub">占位展示</text>
        </view>
        <view class="hot-preview">
          <text v-for="item in topEmojiPreview" :key="item" class="emoji-item">{{ item }}</text>
        </view>
      </view>
    </view>

    <view class="section">
      <view class="section-title">
        <text class="title">表情包</text>
        <text class="link">更多分类</text>
      </view>
      <view class="category-grid">
        <view
          v-for="item in categories"
          :key="item.category_name"
          class="category-item"
          @click="handleCategoryClick(item)"
        >
          <view class="category-icon" :style="{ background: item.bg, color: item.color }">
            <text class="category-emoji">{{ item.icon }}</text>
          </view>
          <text class="category-name">{{ item.label }}</text>
          <text class="category-count">{{ item.image_count }} 张</text>
        </view>
      </view>
    </view>

    <view class="divider">
      <text class="divider-text">AI 创作工坊</text>
    </view>

    <view class="section ai-panel">
      <view class="ai-header">
        <text class="ai-title">AI 创作</text>
        <text class="ai-sub">一句话生成表情灵感</text>
      </view>

      <view class="ai-tools">
        <view v-for="tool in aiTools" :key="tool.id" class="ai-tool">
          <view class="ai-icon" :style="{ background: tool.bg, color: tool.color }">{{ tool.icon }}</view>
          <view class="ai-info">
            <text class="ai-name">{{ tool.title }}</text>
            <text class="ai-desc">{{ tool.desc }}</text>
          </view>
          <text class="ai-arrow">→</text>
        </view>
      </view>
    </view>

    <view class="bottom-nav">
      <view v-for="item in navs" :key="item.id" class="nav-item" :class="{ active: item.active }">
        <text class="nav-icon">{{ item.icon }}</text>
        <text class="nav-label">{{ item.label }}</text>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'

const topEmojiPreview = ['😂', '🥹', '🤯', '🥳', '😵‍💫', '😮‍💨', '🫠', '😤', '🐱', '🎉']

const API_BASE = 'http://127.0.0.1:8000'

const categoryPalette = [
  { bg: '#EEF2FF', color: '#5B6CF6', icon: '🐱' },
  { bg: '#FFF7E6', color: '#F5A524', icon: '🐶' },
  { bg: '#EAF7F3', color: '#1C9C84', icon: '✨' },
  { bg: '#FFEFF1', color: '#F0435D', icon: '🎀' }
]

const categories = ref([])

const fetchCategories = () => {
  uni.request({
    url: `${API_BASE}/emoji/categories`,
    method: 'GET',
    success: (res) => {
      const data = res?.data?.data || []
      categories.value = data.map((item, index) => {
        const style = categoryPalette[index % categoryPalette.length]
        return {
          ...item,
          label: item.category_name,
          bg: style.bg,
          color: style.color,
          icon: style.icon
        }
      })
    },
    fail: () => {
      uni.showToast({ title: '加载分类失败', icon: 'none' })
    }
  })
}

const aiTools = [
  { id: '1', title: '风格转绘', desc: '一键切换表情风格', icon: '🎨', bg: '#EAF2FF', color: '#4F7DF5' },
  { id: '2', title: '魔力编辑', desc: '局部内容智能改写', icon: '✨', bg: '#F6ECFF', color: '#8B5CF6' },
  { id: '3', title: '智能修复', desc: '提升清晰度与细节', icon: '🩹', bg: '#FFEFF1', color: '#EF4444' }
]

const navs = [
  { id: '1', label: '首页', icon: '🏠', active: true },
  { id: '2', label: '表情', icon: '😆' },
  { id: '3', label: '创作', icon: '✨' },
  { id: '4', label: '我的', icon: '👤' }
]

const handleCategoryClick = (item) => {
  const category = encodeURIComponent(item.category_name || item.label)
  uni.navigateTo({ url: `/pages/emoji-detail/index?category=${category}` })
}

fetchCategories()

</script>

<style>
.page {
  min-height: 100vh;
  background: linear-gradient(180deg, #f7f9ff 0%, #ffffff 40%, #f7f9ff 100%);
  padding: 24px 20px 110px;
  box-sizing: border-box;
  color: #1f2937;
  font-family: "PingFang SC", "Microsoft YaHei", sans-serif;
}

.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 18px;
}

.user {
  display: flex;
  align-items: center;
  gap: 12px;
}

.avatar {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  border: 2px solid rgba(79, 125, 245, 0.3);
  background: #fff;
}

.user-text {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.greeting {
  font-size: 12px;
  color: #6b7280;
}

.username {
  font-size: 18px;
  font-weight: 700;
}

.status {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 56px;
  height: 28px;
  border-radius: 999px;
  border: 1px solid #e5e7eb;
  background: rgba(255, 255, 255, 0.8);
  gap: 6px;
}

.status .dot {
  width: 6px;
  height: 6px;
  background: #111827;
  border-radius: 50%;
}

.status .ring {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  border: 2px solid #111827;
}

.search {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 14px;
  border-radius: 14px;
  background: #ffffff;
  border: 1px solid #eef0f4;
  box-shadow: 0 10px 30px rgba(15, 23, 42, 0.06);
  margin-bottom: 22px;
}

.search-icon {
  font-size: 16px;
}

.search-input {
  flex: 1;
  font-size: 14px;
}

.search-placeholder {
  color: #9ca3af;
}

.section {
  margin-bottom: 24px;
}

.section-title {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
}

.title {
  font-size: 18px;
  font-weight: 700;
}

.link {
  font-size: 12px;
  color: #4f7df5;
}

.hot-box {
  background: #ffffff;
  border-radius: 18px;
  padding: 16px;
  box-shadow: 0 12px 24px rgba(15, 23, 42, 0.08);
  border: 1px solid #eef0f4;
}

.hot-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
}

.hot-title {
  font-size: 14px;
  font-weight: 700;
}

.hot-sub {
  font-size: 11px;
  color: #9ca3af;
}

.hot-preview {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.emoji-item {
  font-size: 20px;
}


.category-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
}

.category-item {
  width: 72px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}

.category-icon {
  width: 56px;
  height: 56px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  box-shadow: 0 10px 20px rgba(15, 23, 42, 0.08);
}

.category-name {
  font-size: 12px;
  color: #6b7280;
}

.category-count {
  font-size: 10px;
  color: #9ca3af;
}

.divider {
  position: relative;
  height: 1px;
  background: linear-gradient(90deg, transparent, #c7d2fe, transparent);
  margin: 28px 0 18px;
}

.divider-text {
  position: absolute;
  top: -10px;
  left: 50%;
  transform: translateX(-50%);
  padding: 0 10px;
  font-size: 11px;
  color: #4f7df5;
  background: #f7f9ff;
  letter-spacing: 1px;
}

.ai-panel {
  background: #ffffff;
  border-radius: 22px;
  padding: 18px;
  box-shadow: 0 16px 36px rgba(79, 125, 245, 0.12);
  border: 1px solid #edf0ff;
}

.ai-header {
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-bottom: 16px;
}

.ai-title {
  font-size: 18px;
  font-weight: 700;
}

.ai-sub {
  font-size: 12px;
  color: #6b7280;
}

.ai-tools {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 18px;
}

.ai-tool {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  border-radius: 16px;
  background: #f8f9ff;
}

.ai-icon {
  width: 44px;
  height: 44px;
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
}

.ai-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.ai-name {
  font-size: 14px;
  font-weight: 700;
}

.ai-desc {
  font-size: 12px;
  color: #6b7280;
}

.ai-arrow {
  font-size: 16px;
  color: #9ca3af;
}


.bottom-nav {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  padding: 12px 24px 22px;
  background: #ffffff;
  border-top: 1px solid #eef0f4;
  display: flex;
  justify-content: space-around;
}

.nav-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  color: #9ca3af;
  font-size: 11px;
}

.nav-item.active {
  color: #4f7df5;
  font-weight: 600;
}

.nav-icon {
  font-size: 18px;
}
</style>
