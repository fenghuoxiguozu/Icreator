<template>
  <view class="page">
    <view class="header">
      <view class="header-left">
        <button class="back-btn" @click="handleBack">←</button>
        <text class="title">{{ pageTitle }}</text>
      </view>
      <view class="status">
        <view class="dot"></view>
        <view class="ring"></view>
      </view>
    </view>

    <view class="filter">
      <button class="filter-btn active">❤️ 收藏优先</button>
      <button class="filter-btn">🕒 最新发布</button>
    </view>

    <view class="content">
      <view class="grid">
        <view v-for="item in cuteEmojis" :key="item.id" class="card">
          <view class="image-wrap" :style="{ background: item.bg }">
            <image class="emoji-img" :src="item.image_url || item.image" mode="aspectFill" />
            <view class="fav">
              <text class="fav-icon">{{ item.fav ? '❤' : '♡' }}</text>
            </view>
          </view>
          <view class="card-footer">
            <text class="card-title">{{ item.title }}</text>
            <view class="likes">
              <text class="likes-icon">❤</text>
              <text class="likes-text">{{ item.likes || item.favorite_count }}</text>
            </view>
          </view>
        </view>
      </view>

      <view class="loading">
        <view class="spinner"></view>
      </view>
    </view>

    <view class="bottom-nav">
      <view class="nav-item active">
        <text class="nav-icon">🏠</text>
        <text class="nav-label">首页</text>
      </view>
      <view class="nav-center">＋</view>
      <view class="nav-item">
        <text class="nav-icon">🗂️</text>
        <text class="nav-label">我的</text>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'
import { onLoad } from '@dcloudio/uni-app'

const sampleImages = [
  'https://lh3.googleusercontent.com/aida-public/AB6AXuDarW-DgCgIsvAzEYoWM3NGkeI0wz_0hrqXKzb1VhL-_jDEd3bT9qT1pwM7OUvI34Jzwr4dQc6gWQYbVTz8nAe1Rq-6VOm2XNJjuh6JuP_R4R1tiYcDLNLtnl8ByE7ulQMETrxM-nF3ZmIVHtMR8qHS0fKt5Lr-HVWMV2NWXTCFOIq_H2X6XTwViFX415UtH2JPSzWDEWZwkxV3acha5wo7ek0xIPK41VTIBy51Ujbv8xDfCyeiPVrysv6cnjeuI3NpvvJ87H6WmoyQ',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuDgtoCBrbDa0wpVjgZPMn9Hp7FzW2VVtDYWDxhrGjQTmrtBY7uaJrzuNNkaqhiLPrQEarKP4fBTtP7HqnfFfEL4pf3Lzg-X7u6kzojuMoszEOH7Ar9hBrUgZdscA9RxhIDL9gru9waIBMdom1kgXPORScBdWQf9bafTlwsfpqqkdpC3dSVaI5tyvlrHWT9ilkT93ImmIcC_ojdpQ8OvmJKjPpGLGHBdkzATU7jNjf5AYmRsyVwHbjhRQRKVtPaJ9HSTA-1FctFjvPy5',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuCa8Iv3rDehgXArYJDj4uAS2cW9UCgs3J0kaLZnKSCRjkmRBBYkWh0i6vEgVlwkCKr9kRUrxxjc0-bJ8Xa2RDkol0KLdI78hrC1pL5xclYczu99wk-t5cIMnwaWj-E7z1PrVBr7eiff7qmg1DSg-XPmsGDZ-XEEaJgGTGnR63fgJKt-Xr84uo6mQLZwzierxz9eMawWHHSGG8UX3gqJUJEQS3XtLRRlYn_oYoWpMvGbmzN4zIyqNbefVELGrgY6eNhbdUJguAxfsFUX',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuAeA-KJOv-WeCmBYyIp2cMe3Lffy0eBEB1Ep-FifpMnLg9SwvaaxSrfJwBl0rxEXNlF_9uCnzSbQaYG4bUjSQ-xq-Ft9eawNaolpaaMxVuFj8C4omwQaquv4H8DIDU9bhpbhAnWhsv-0WSoGoOtmZgYstBd1BXMfseXF7CEQ1hibChW6eclo9PivcUNT0laCTK7A8oce80YMjTbatblRo4jfUzHq4TIBlNmNC64KiLpg1Rf6z9f586zoLEFi0hrtDcLXW7RnyC7Xo-n',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuA1iQYJcxjLqjtWntFVXKpEpYTdTI-mJ2o1tyt-Vrc4AhkZzQI7Fiw0_rhzhnqB-kkpLdQOzNn-xfc3pyq0PSHiPlGC2HPzKKGNGW3YYHCLqBDE-ZpF82bLTfjzDRfbp5VgkRc5aylv8RXRHVhtsXWShzfVPKzBqOcWuP3-AMMJj6kZJuL5XXYCLWt5O0Flo1Cp_0xOZgAMk4k5UmsbRoP7z2wlcHC84b-6vtllW25i9nkmRYPu2rJuR9mm7zTyTzj73bKxSGRz_BuV',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuB-8FHHoCqTgZvnfnvEiFBqU6Ly1HxGbszZPqVJNSp32iHuaYYNfVm3tehWWBHyusbICrTe835WcJmFVM1-lPp_Ho_zlD2nhAhHUOjmYefofG1we319pOVNvqqy5RSl9kd1OmrLlukIpLHXP1wgImLa20fETiQtlgXIDY-WwHUhcUSR8r-CnKztQOTT0OBEjFO3niX4uGdU5D8K0l5bUm7f_d9oEsRmOmNso3gImH3l_5EadHADbHOZ3Qkk5z8osBv3K-aI2bS8Tq-x'
]

const cardPalette = ['#EEF2FF', '#FFEFF1', '#F3E8FF', '#FEF9C3', '#DCFCE7', '#FFEDD5']

const categoryDataMap = {
  可爱: [
    {
      id: '1',
      title: '快乐猫猫',
      likes: '1.2w',
      fav: true,
      bg: '#EEF2FF',
      image:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuDarW-DgCgIsvAzEYoWM3NGkeI0wz_0hrqXKzb1VhL-_jDEd3bT9qT1pwM7OUvI34Jzwr4dQc6gWQYbVTz8nAe1Rq-6VOm2XNJjuh6JuP_R4R1tiYcDLNLtnl8ByE7ulQMETrxM-nF3ZmIVHtMR8qHS0fKt5Lr-HVWMV2NWXTCFOIq_H2X6XTwViFX415UtH2JPSzWDEWZwkxV3acha5wo7ek0xIPK41VTIBy51Ujbv8xDfCyeiPVrysv6cnjeuI3NpvvJ87H6WmoyQ'
    },
    {
      id: '2',
      title: '微笑柴犬',
      likes: '8.5k',
      fav: false,
      bg: '#FFEFF1',
      image:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuDgtoCBrbDa0wpVjgZPMn9Hp7FzW2VVtDYWDxhrGjQTmrtBY7uaJrzuNNkaqhiLPrQEarKP4fBTtP7HqnfFfEL4pf3Lzg-X7u6kzojuMoszEOH7Ar9hBrUgZdscA9RxhIDL9gru9waIBMdom1kgXPORScBdWQf9bafTlwsfpqqkdpC3dSVaI5tyvlrHWT9ilkT93ImmIcC_ojdpQ8OvmJKjPpGLGHBdkzATU7jNjf5AYmRsyVwHbjhRQRKVtPaJ9HSTA-1FctFjvPy5'
    },
    {
      id: '3',
      title: '害羞小兔',
      likes: '5.3k',
      fav: true,
      bg: '#F3E8FF',
      image:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuCa8Iv3rDehgXArYJDj4uAS2cW9UCgs3J0kaLZnKSCRjkmRBBYkWh0i6vEgVlwkCKr9kRUrxxjc0-bJ8Xa2RDkol0KLdI78hrC1pL5xclYczu99wk-t5cIMnwaWj-E7z1PrVBr7eiff7qmg1DSg-XPmsGDZ-XEEaJgGTGnR63fgJKt-Xr84uo6mQLZwzierxz9eMawWHHSGG8UX3gqJUJEQS3XtLRRlYn_oYoWpMvGbmzN4zIyqNbefVELGrgY6eNhbdUJguAxfsFUX'
    },
    {
      id: '4',
      title: '加油鸭鸭',
      likes: '3.1k',
      fav: false,
      bg: '#FEF9C3',
      image:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuAeA-KJOv-WeCmBYyIp2cMe3Lffy0eBEB1Ep-FifpMnLg9SwvaaxSrfJwBl0rxEXNlF_9uCnzSbQaYG4bUjSQ-xq-Ft9eawNaolpaaMxVuFj8C4omwQaquv4H8DIDU9bhpbhAnWhsv-0WSoGoOtmZgYstBd1BXMfseXF7CEQ1hibChW6eclo9PivcUNT0laCTK7A8oce80YMjTbatblRo4jfUzHq4TIBlNmNC64KiLpg1Rf6z9f586zoLEFi0hrtDcLXW7RnyC7Xo-n'
    },
    {
      id: '5',
      title: '功夫熊猫',
      likes: '10.2w',
      fav: true,
      bg: '#DCFCE7',
      image:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuA1iQYJcxjLqjtWntFVXKpEpYTdTI-mJ2o1tyt-Vrc4AhkZzQI7Fiw0_rhzhnqB-kkpLdQOzNn-xfc3pyq0PSHiPlGC2HPzKKGNGW3YYHCLqBDE-ZpF82bLTfjzDRfbp5VgkRc5aylv8RXRHVhtsXWShzfVPKzBqOcWuP3-AMMJj6kZJuL5XXYCLWt5O0Flo1Cp_0xOZgAMk4k5UmsbRoP7z2wlcHC84b-6vtllW25i9nkmRYPu2rJuR9mm7zTyTzj73bKxSGRz_BuV'
    },
    {
      id: '6',
      title: '吃货仓鼠',
      likes: '2.4k',
      fav: false,
      bg: '#FFEDD5',
      image:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuB-8FHHoCqTgZvnfnvEiFBqU6Ly1HxGbszZPqVJNSp32iHuaYYNfVm3tehWWBHyusbICrTe835WcJmFVM1-lPp_Ho_zlD2nhAhHUOjmYefofG1we319pOVNvqqy5RSl9kd1OmrLlukIpLHXP1wgImLa20fETiQtlgXIDY-WwHUhcUSR8r-CnKztQOTT0OBEjFO3niX4uGdU5D8K0l5bUm7f_d9oEsRmOmNso3gImH3l_5EadHADbHOZ3Qkk5z8osBv3K-aI2bS8Tq-x'
    }
  ],
  情绪: [
    { id: '1', title: '情绪爆炸', likes: '9.1k', fav: true, bg: '#FEE2E2', image: sampleImages[0] },
    { id: '2', title: '小委屈', likes: '6.6k', fav: false, bg: '#E0F2FE', image: sampleImages[1] }
  ],
  热梗: [
    { id: '1', title: '互联网嘴替', likes: '12.4k', fav: true, bg: '#FFE4E6', image: sampleImages[2] },
    { id: '2', title: '爆梗名场面', likes: '7.8k', fav: false, bg: '#FEF9C3', image: sampleImages[3] }
  ],
  二次元: [
    { id: '1', title: '超元气', likes: '5.2k', fav: true, bg: '#EDE9FE', image: sampleImages[4] },
    { id: '2', title: '高光时刻', likes: '4.1k', fav: false, bg: '#E0F2FE', image: sampleImages[5] }
  ],
  萌宠: [
    { id: '1', title: '猫咪挤眼', likes: '6.9k', fav: true, bg: '#F0F9FF', image: sampleImages[1] },
    { id: '2', title: '奶狗起飞', likes: '3.9k', fav: false, bg: '#FEF3C7', image: sampleImages[0] }
  ],
  节日: [
    { id: '1', title: '节日快乐', likes: '2.8k', fav: true, bg: '#F8FAFC', image: sampleImages[3] },
    { id: '2', title: '庆祝时刻', likes: '3.3k', fav: false, bg: '#FEE2E2', image: sampleImages[4] }
  ],
  文字: [
    { id: '1', title: '今天也要加油', likes: '4.7k', fav: true, bg: '#E5E7EB', image: sampleImages[2] },
    { id: '2', title: '别卷了', likes: '5.5k', fav: false, bg: '#F1F5F9', image: sampleImages[5] }
  ],
  更多: [
    { id: '1', title: '敬请期待', likes: '0', fav: false, bg: '#F3F4F6', image: sampleImages[0] }
  ]
}

const API_BASE = 'http://127.0.0.1:8000'

const pageTitle = ref('可爱表情')
const cuteEmojis = ref([])

onLoad((options) => {
  const name = options?.category ? decodeURIComponent(options.category) : '可爱'
  pageTitle.value = `${name}表情`
  fetchDetails(name)
})

const fetchDetails = (category) => {
  uni.request({
    url: `${API_BASE}/emoji/details`,
    method: 'GET',
    data: { category },
    success: (res) => {
      const data = res?.data?.data || []
      if (data.length) {
        cuteEmojis.value = data.map((item, index) => ({
          id: `${item.category_name}-${item.emoji_name}-${index}`,
          title: item.emoji_name,
          favorite_count: item.favorite_count,
          fav: item.favorite_count > 0,
          bg: cardPalette[index % cardPalette.length],
          image_url: item.image_url
        }))
        return
      }

      cuteEmojis.value = categoryDataMap[category] || categoryDataMap['可爱']
    },
    fail: () => {
      uni.showToast({ title: '加载详情失败', icon: 'none' })
      cuteEmojis.value = categoryDataMap[category] || categoryDataMap['可爱']
    }
  })
}

const handleBack = () => {
  uni.navigateBack({ delta: 1 })
}
</script>

<style>
.page {
  min-height: 100vh;
  background: #f0f7ff;
  padding: 24px 20px 110px;
  box-sizing: border-box;
  color: #1f2937;
  font-family: "PingFang SC", "Microsoft YaHei", sans-serif;
}

.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 6px;
  margin-bottom: 16px;
  position: sticky;
  top: 0;
  background: rgba(240, 247, 255, 0.95);
  backdrop-filter: blur(6px);
  z-index: 10;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 12px;
}

.back-btn {
  width: 40px;
  height: 40px;
  border-radius: 999px;
  background: #ffffff;
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  box-shadow: 0 6px 12px rgba(15, 23, 42, 0.08);
}

.title {
  font-size: 20px;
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
  background: rgba(255, 255, 255, 0.9);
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

.filter {
  display: flex;
  gap: 12px;
  margin-bottom: 16px;
}

.filter-btn {
  flex: 1;
  padding: 10px 12px;
  border-radius: 999px;
  border: 1px solid transparent;
  background: #ffffff;
  font-size: 12px;
  color: #6b7280;
  box-shadow: 0 6px 12px rgba(15, 23, 42, 0.06);
}

.filter-btn.active {
  color: #2563eb;
  border-color: rgba(37, 99, 235, 0.2);
  font-weight: 700;
}

.content {
  padding-bottom: 24px;
}

.grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
}

.card {
  background: #ffffff;
  padding: 12px;
  border-radius: 18px;
  box-shadow: 0 8px 18px rgba(148, 163, 184, 0.2);
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.image-wrap {
  border-radius: 14px;
  overflow: hidden;
  position: relative;
  aspect-ratio: 1;
  display: flex;
  align-items: center;
  justify-content: center;
}

.emoji-img {
  width: 100%;
  height: 100%;
}

.fav {
  position: absolute;
  top: 8px;
  right: 8px;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.85);
  display: flex;
  align-items: center;
  justify-content: center;
}

.fav-icon {
  font-size: 14px;
  color: #f87171;
}

.card-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.card-title {
  font-size: 13px;
  font-weight: 700;
}

.likes {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 11px;
  color: #6b7280;
}

.likes-icon {
  font-size: 12px;
  color: #f87171;
}

.loading {
  display: flex;
  justify-content: center;
  padding: 20px 0;
}

.spinner {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  border: 2px solid rgba(37, 99, 235, 0.2);
  border-top-color: #2563eb;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

.bottom-nav {
  position: fixed;
  left: 20px;
  right: 20px;
  bottom: 20px;
  padding: 12px 18px;
  background: rgba(255, 255, 255, 0.92);
  border-radius: 999px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  box-shadow: 0 14px 32px rgba(15, 23, 42, 0.18);
}

.nav-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  font-size: 10px;
  color: #9ca3af;
  width: 60px;
}

.nav-item.active {
  color: #2563eb;
}

.nav-icon {
  font-size: 20px;
}

.nav-center {
  width: 52px;
  height: 52px;
  border-radius: 50%;
  background: #2563eb;
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 28px;
  margin-top: -18px;
  box-shadow: 0 10px 24px rgba(37, 99, 235, 0.35);
}
</style>
