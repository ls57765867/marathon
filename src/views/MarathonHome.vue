<template>
  <main class="marathon-page" @click="onImageClick">
    <section class="hero-banner" aria-label="配速7.5 海尔 2023 青岛马拉松">
      <img class="hero-image" :src="heroImage" alt="配速7.5 青岛马拉松传播海报" />
    </section>

    <nav class="tab-bar" aria-label="内容导航">
      <button
        v-for="tab in tabs"
        :key="tab.key"
        class="tab-button"
        :class="{ active: activeTab === tab.key }"
        type="button"
        @click="switchTab(tab.key)"
      >
        <span class="tab-icon">{{ tab.icon }}</span>
        <span>{{ tab.label }}</span>
      </button>
    </nav>

    <section class="content-shell">
      <template v-if="activeTab === 'data'">
        <Motion
          as="section"
          class="panel core-panel"
          :initial="fadeUpInitial"
          :animate="fadeUpAnimate"
          :transition="panelTransition(0)"
        >
          <div class="section-title tone-primary">
            <span></span>
            <h2>核心产出</h2>
          </div>

          <div class="metric-row main-metrics">
            <Motion
              as="article"
              v-for="(metric, index) in coreMetrics"
              :key="metric.label"
              class="metric-card"
              :initial="metricInitial"
              :animate="metricAnimate"
              :transition="metricTransition(index)"
            >
              <Motion
                as="span"
                class="metric-value"
                :initial="{ scale: 0.86, opacity: 0 }"
                :animate="{ scale: 1, opacity: 1 }"
                :transition="springTransition(index + 1)"
              >
                {{ metric.value }}
              </Motion>
              <span>{{ metric.label }}</span>
            </Motion>
          </div>
          <div class="metric-row secondary-metrics">
            <Motion
              as="article"
              v-for="(metric, index) in exposureMetrics"
              :key="metric.label"
              class="metric-card subtle"
              :initial="metricInitial"
              :animate="metricAnimate"
              :transition="metricTransition(index + 3)"
            >
              <Motion
                as="span"
                class="metric-value"
                :initial="{ y: 8, opacity: 0 }"
                :animate="{ y: 0, opacity: 1 }"
                :transition="panelTransition(index + 3)"
              >
                {{ metric.value }}
              </Motion>
              <span>{{ metric.label }}</span>
            </Motion>
          </div>
        </Motion>

        <Motion
          as="section"
          class="panel content-live-panel"
          :initial="fadeUpInitial"
          :animate="fadeUpAnimate"
          :transition="panelTransition(1)"
        >
          <div class="section-title tone-primary">
            <span></span>
            <h2>全媒体分发矩阵</h2>
          </div>
          <p class="muted-copy">
            《配速7.5》在央视文艺、央视体育、央视频、抖音、快手、微博、视频号、优酷视频、腾讯视频、百度、QQ
            等平台同步直播与短视频分发，实现国家级媒体与头部商业平台全覆盖，以体育精神融合城市人文，呈现高品质内容。
          </p>
          <div class="platform-grid">
            <Motion
              as="span"
              v-for="(platform, index) in platforms"
              :key="platform.name"
              class="platform-item"
              :initial="{ opacity: 0, y: 10 }"
              :animate="{ opacity: 1, y: 0 }"
              :transition="platformTransition(index)"
            >
              <i
                class="platform-icon"
                :style="{
                  color: platform.color,
                  backgroundColor: platform.bg
                }"
              >
                <img
                  v-if="platform.icon"
                  :src="platform.icon"
                  :alt="`${platform.name} icon`"
                  :style="{ filter: ('filter' in platform ? platform.filter : 'none') as string }"
                />
                <span v-else>{{ platform.mark }}</span>
              </i>
              <span class="platform-name">{{ platform.name }}</span>
            </Motion>
          </div>
        </Motion>

        <Motion
          as="section"
          class="panel"
          :initial="{ opacity: 0, y: 34 }"
          :whileInView="fadeUpAnimate"
          :viewport="inViewOptions"
          :transition="panelTransition(2)"
        >
          <div class="section-title tone-primary">
            <span></span>
            <h2>爆款单点数据</h2>
          </div>
          <div class="highlight-list">
            <Motion
              as="article"
              v-for="(item, index) in hotData"
              :key="item.title"
              class="media-highlight"
              :initial="{ opacity: 0, x: -24 }"
              :whileInView="{ opacity: 1, x: 0 }"
              :whileHover="highlightHover"
              :viewport="inViewOptions"
              :transition="panelTransition(index + 2)"
            >
              <img class="media-thumb" :src="item.image" alt="" />
              <div>
                <p class="eyebrow">{{ item.title }}</p>
                <strong>{{ item.value }}</strong>
              </div>
            </Motion>
          </div>
        </Motion>
      </template>

      <template v-if="activeTab === 'content'">
        <Motion
          as="section"
          class="panel content-live-panel"
          :initial="fadeUpInitial"
          :animate="fadeUpAnimate"
          :transition="panelTransition(0)"
        >
          <div class="section-title tone-primary">
            <span></span>
            <h2>一、品牌定制直播——沉浸式赛事狂欢</h2>
          </div>
          <div class="story-stack">
            <Motion
              as="article"
              v-for="(item, index) in liveStories"
              :key="item.title"
              class="accent-story"
              :initial="{ opacity: 0, x: -18 }"
              :animate="{ opacity: 1, x: 0 }"
              :transition="panelTransition(index + 1)"
            >
              <img class="story-image" :src="item.image" alt="" />
              <div class="story-content">
                <h3>
                  {{ item.title }}
                </h3>
                <p>{{ item.desc }}</p>
              </div>
            </Motion>
          </div>
        </Motion>

        <Motion
          as="section"
          class="panel content-video-panel"
          :initial="fadeUpInitial"
          :animate="fadeUpAnimate"
          :transition="panelTransition(1)"
        >
          <div class="section-title tone-primary">
            <span></span>
            <h2>二、系列短视频——多元主题叙事，覆盖跑者全场景</h2>
          </div>
          <Motion
            as="div"
            v-for="(group, index) in contentGroups"
            :key="group.title"
            :initial="{ opacity: 0, y: 16 }"
            :whileInView="{ opacity: 1, y: 0 }"
            :viewport="inViewOptions"
            :transition="panelTransition(index + 1)"
          >
            <div class="content-group">
              <h3>{{ group.title }}</h3>
              <p v-if="group.intro" class="muted-copy inset">{{ group.intro }}</p>

              <div
                v-if="group.items && group.items.length"
                :class="group.items.length === 4 ? 'small-card-grid' : 'content-card-list'"
              >
                <article
                  v-for="item in group.items"
                  :key="item.title"
                  class="content-card"
                  :class="{ 'card-horizontal': group.layout === 'horizontal' }"
                >
                  <template v-if="group.layout === 'horizontal'">
                    <div class="card-images" :class="{ 'grid-2': item.images.length >= 2 }">
                      <img
                        v-for="(img, i) in item.images"
                        :key="i"
                        class="wide-image compact"
                        :style="{ objectFit: group.imageFit || 'cover' }"
                        :src="img"
                        alt=""
                      />
                    </div>
                    <div class="card-text">
                      <h3>{{ item.title }}</h3>
                      <p>{{ item.desc }}</p>
                      <span v-if="item.year">{{ item.year }}</span>
                    </div>
                  </template>
                  <template v-else>
                    <h3>{{ item.title }}</h3>
                    <p>{{ item.desc }}</p>
                    <span v-if="item.year">{{ item.year }}</span>
                    <div class="card-images" :class="{ 'grid-2': item.images.length >= 2 }">
                      <img
                        v-for="(img, i) in item.images"
                        :key="i"
                        class="wide-image compact"
                        :style="{ objectFit: group.imageFit || 'cover' }"
                        :src="img"
                        alt=""
                      />
                    </div>
                  </template>
                </article>
              </div>

              <div v-if="group.quote && group.quote.length" class="quote-list">
                <article v-for="(quote, qIndex) in group.quote" :key="qIndex">
                  <p>{{ quote }}</p>
                </article>
              </div>
            </div>
          </Motion>
        </Motion>

        <Motion
          as="section"
          class="panel content-interview-panel"
          :initial="fadeUpInitial"
          :whileInView="fadeUpAnimate"
          :viewport="inViewOptions"
          :transition="panelTransition(2)"
        >
          <div class="section-title tone-primary">
            <span></span>
            <h2>三、高端访谈——精神共鸣</h2>
          </div>
          <div class="feature-grid">
            <Motion
              as="article"
              v-for="(item, index) in interviewStories"
              :key="item.title"
              class="feature-card"
              :initial="{ opacity: 0, y: 18 }"
              :whileInView="{ opacity: 1, y: 0 }"
              :viewport="inViewOptions"
              :transition="panelTransition(index + 1)"
            >
              <div class="card-images" :class="{ 'grid-2': item.images.length >= 2 }">
                <img
                  v-for="(img, i) in item.images"
                  :key="i"
                  class="wide-image compact"
                  :src="img"
                  alt=""
                />
              </div>
              <h3>
                {{ item.title }}
              </h3>
              <p>{{ item.desc }}</p>
            </Motion>
          </div>
        </Motion>
      </template>

      <template v-if="activeTab === 'brand'">
        <Motion
          as="div"
          v-for="(brand, index) in brands"
          :key="brand.title"
          :initial="fadeUpInitial"
          :animate="fadeUpAnimate"
          :transition="panelTransition(index)"
        >
          <section class="panel brand-card" :class="`brand-${brand.tone}`">
            <div class="section-title" :class="`tone-${brand.tone}`">
              <span></span>
              <h2>{{ brand.title }}</h2>
            </div>

            <span class="brand-badge">{{ brand.badge }}</span>
            <p v-if="brand.summary" class="brand-summary" v-html="formatBrandText(brand.summary)"></p>

            <div
              v-if="brand.timeline && brand.timeline.length"
              class="timeline"
              :class="brand.tone === 'primary' ? 'timeline-plain' : 'timeline-boxed'"
            >
              <article v-for="(item, tIndex) in brand.timeline" :key="tIndex">
                <h3>{{ item.title }}</h3>
                <p v-if="item.text" v-html="formatBrandText(item.text)"></p>
                <ul v-if="item.bullets">
                  <li v-for="(bullet, bIndex) in item.bullets" :key="bIndex" v-html="formatBrandText(bullet)"></li>
                </ul>
              </article>
            </div>

            <p v-if="brand.callout" class="brand-callout" v-html="formatBrandText(brand.callout)"></p>
            <p v-if="brand.closing" class="brand-closing">{{ brand.closing }}</p>
            <div v-if="brand.images && brand.images.length" class="brand-images" :class="{ 'grid-2': brand.images.length >= 2 }">
              <img
                v-for="(img, i) in brand.images"
                :key="i"
                class="brand-image"
                :src="img"
                :alt="brand.title"
              />
            </div>
          </section>
        </Motion>
      </template>

      <template v-if="activeTab === 'guest'">
        <Motion
          as="section"
          class="panel intro-panel guest-intro-panel"
          :initial="fadeUpInitial"
          :animate="fadeUpAnimate"
          :transition="panelTransition(0)"
        >
          <p>多元嘉宾矩阵，覆盖全年龄段与不同圈层，为品牌提供丰富的叙事视角。</p>
        </Motion>

        <Motion
          as="section"
          class="panel guest-host-panel"
          :initial="fadeUpInitial"
          :animate="fadeUpAnimate"
          :transition="panelTransition(1)"
        >
          <div class="section-title tone-primary">
            <span></span>
            <h2>总台主持人</h2>
          </div>
          <Motion
            as="article"
            class="host-card"
            :initial="{ opacity: 0, y: 18 }"
            :animate="{ opacity: 1, y: 0 }"
            :transition="panelTransition(2)"
          >
            <img class="host-image" :src="hostImage" alt="" />
            <div class="host-content">
              <h3>朱迅</h3>
              <p>
                连续4年主理人，不止是主持人，更是跑者。个人视频号产出《青马PB》《跑者说·迅》《石马安全PB》等爆款系列，真挚表达激励众多跑者。
              </p>
              <div class="tag-row">
                <span>主理人</span>
                <span>跑者</span>
                <span>金句制造机</span>
              </div>
            </div>
          </Motion>
        </Motion>

        <Motion
          as="section"
          class="panel guest-list-panel"
          :initial="fadeUpInitial"
          :whileInView="fadeUpAnimate"
          :viewport="inViewOptions"
          :transition="panelTransition(2)"
        >
          <div class="section-title tone-soft">
            <span></span>
            <h2>传奇跑者与企业家</h2>
          </div>
          <div class="guest-list">
            <Motion
              as="div"
              v-for="(guest, index) in guests"
              :key="guest.name"
              :initial="{ opacity: 0, x: -16 }"
              :whileInView="{ opacity: 1, x: 0 }"
              :viewport="inViewOptions"
              :transition="panelTransition(index + 1)"
            >
              <article class="guest-item">
                <img class="guest-avatar" :src="guest.image || guestImage" alt="" />
                <div>
                  <h3>{{ guest.name }}</h3>
                  <p>{{ guest.desc }}</p>
                  <span>{{ guest.tag }}</span>
                </div>
              </article>
            </Motion>
          </div>
        </Motion>

        <Motion
          as="section"
          class="panel guest-cheer-panel"
          :initial="fadeUpInitial"
          :whileInView="fadeUpAnimate"
          :viewport="inViewOptions"
          :transition="panelTransition(3)"
        >
          <div class="section-title tone-light">
            <span></span>
            <h2>元气加油团</h2>
          </div>
          <div class="quote-list">
            <Motion
              as="article"
              :initial="{ opacity: 0, y: 14 }"
              :whileInView="{ opacity: 1, y: 0 }"
              :viewport="inViewOptions"
              :transition="panelTransition(1)"
            >
              <h3>左琰、宋宇豪、苌道勤</h3>
              <p>2024海尔青岛马拉松加油团，年轻化表达，为赛道注入蓬勃朝气。</p>
            </Motion>
          </div>
          <Motion
            as="img"
            class="wide-image footer-image"
            :src="cheerImage"
            :initial="{ opacity: 0, scale: 0.98 }"
            :whileInView="{ opacity: 1, scale: 1 }"
            :viewport="inViewOptions"
            :transition="panelTransition(3)"
          ></Motion>
        </Motion>
      </template>
    </section>

    <Teleport to="body">
      <div v-if="lightboxImage" class="lightbox-overlay" @click="closeLightbox">
        <img :src="lightboxImage" class="lightbox-image" @click.stop alt="" />
      </div>
    </Teleport>

    <footer class="site-footer">
      <strong>配速<span>7.5</span></strong>
      <p>央视级体育内容IP × 城市马拉松 × 品牌营销解决方案</p>
      <p>中央广播电视总台 · 文艺节目中心</p>
      <small>© 2026 配速7.5 All rights reserved</small>
    </footer>
  </main>
</template>

<script setup lang="ts">
  import { ref } from 'vue'

  type ContentGroupItem = {
    title: string
    desc: string
    images: string[]
    year?: string
  }

  type ContentGroup = {
    title: string
    intro?: string
    items?: ContentGroupItem[]
    quote?: string[]
    imageFit?: 'cover' | 'contain'
    layout?: 'vertical' | 'horizontal'
  }

  type BrandTimelineItem = {
    title: string
    text?: string
    bullets?: string[]
  }

  type Brand = {
    title: string
    badge: string
    tone: 'primary' | 'soft' | 'light'
    summary?: string
    callout?: string
    closing?: string
    images?: string[]
    timeline: BrandTimelineItem[]
  }

  const heroImage = '/imgs/pace-7-5/home-hero/pace-7-5.webp'
  const hostImage = '/imgs/pace-7-5/new/4-1 朱迅大.jpeg'
  const guestImage = '/imgs/pace-7-5/new/4-2基普乔格大.jpeg'
  const cheerImage = '/imgs/pace-7-5/new/4-6加油团.jpg'
  const activeTab = ref('data')
  const switchTab = (key: string) => {
    activeTab.value = key
    const el = document.querySelector('.content-shell')
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 30
      window.scrollTo({ top })
    }
  }

  const lightboxImage = ref<string | null>(null)
  const onImageClick = (e: MouseEvent) => {
    const target = e.target as HTMLElement
    if (target.tagName === 'IMG') {
      lightboxImage.value = (target as HTMLImageElement).src
    }
  }
  const closeLightbox = () => {
    lightboxImage.value = null
  }
  const easeOut = [0.22, 1, 0.36, 1] as const
  const inViewOptions = { once: true, amount: 0.24 }
  const highlightHover = {
    y: -4,
    borderColor: '#f06292',
    boxShadow: '0 14px 32px rgba(233, 30, 99, 0.1)'
  }

  const fadeUpInitial = { opacity: 0, y: 22 }
  const fadeUpAnimate = { opacity: 1, y: 0 }
  const metricInitial = { opacity: 0, y: 14, scale: 0.96 }
  const metricAnimate = { opacity: 1, y: 0, scale: 1 }
  const panelTransition = (index: number) => ({ duration: 0.42, ease: easeOut, delay: index * 0.08 })
  const metricTransition = (index: number) => ({ duration: 0.38, ease: easeOut, delay: 0.1 + index * 0.06 })
  const platformTransition = (index: number) => ({ duration: 0.28, ease: easeOut, delay: 0.18 + index * 0.025 })
  const springTransition = (index: number) => ({
    type: 'spring' as const,
    stiffness: 380,
    damping: 24,
    delay: 0.08 + index * 0.05
  })

  const tabs = [
    { key: 'data', label: '超燃数据', icon: '📊' },
    { key: 'content', label: '内容矩阵', icon: '🎬' },
    { key: 'brand', label: '合作品牌', icon: '🤝' },
    { key: 'guest', label: '嘉宾阵容', icon: '⭐' }
  ]

  const coreMetrics = [
    { value: '3', label: '场直播' },
    { value: '30+', label: '条短视频' },
    { value: '2', label: '场高端对谈' }
  ]

  const exposureMetrics = [
    { value: '10亿+', label: '全网曝光总量' },
    { value: '850万+', label: '直播观看总量' },
    { value: '400万+', label: '短视频互动总量' }
  ]

  const platforms = [
    {
      name: '央视文艺',
      icon: '/imgs/pace-7-5/platform-logos/cctv-arts/cctv-arts-purple-logo.webp',
      color: '#d51f2a',
      bg: 'rgba(213, 31, 42, 0.1)'
    },
    {
      name: '央视体育',
      icon: '/imgs/pace-7-5/platform-logos/cctv-sports.webp',
      color: '#1f5fbf',
      bg: 'rgba(31, 95, 191, 0.1)'
    },
    { name: '央视频', mark: '央', color: '#d51f2a', bg: 'rgba(213, 31, 42, 0.1)' },
    {
      name: '抖音',
      icon: '/imgs/pace-7-5/platform-logos/douyin.webp',
      color: '#111111',
      bg: 'rgba(17, 17, 17, 0.08)'
    },
    {
      name: '快手',
      icon: '/imgs/pace-7-5/platform-logos/kuaishou.webp',
      color: '#ff4906',
      bg: 'rgba(255, 73, 6, 0.1)'
    },
    {
      name: '微博',
      icon: '/imgs/pace-7-5/platform-logos/weibo.webp',
      color: '#e6162d',
      bg: 'rgba(230, 22, 45, 0.1)'
    },
    {
      name: '视频号',
      icon: '/imgs/pace-7-5/platform-logos/wechat-channels.webp',
      color: '#07c160',
      bg: 'rgba(7, 193, 96, 0.1)'
    },
    {
      name: '优酷视频',
      icon: '/imgs/pace-7-5/platform-logos/youku-video.webp',
      color: '#00a1e9',
      bg: 'rgba(0, 161, 233, 0.1)'
    },
    {
      name: '腾讯视频',
      icon: '/imgs/pace-7-5/platform-logos/tencent-video.webp',
      color: '#20c56b',
      bg: 'rgba(32, 197, 107, 0.1)'
    },
    {
      name: '百度',
      icon: '/imgs/pace-7-5/platform-logos/baidu.webp',
      color: '#2932e1',
      bg: 'rgba(41, 50, 225, 0.1)'
    },
    {
      name: 'QQ',
      icon: '/imgs/pace-7-5/platform-logos/qq.webp',
      color: '#1ebafc',
      bg: 'rgba(30, 186, 252, 0.1)'
    }
  ]

  const hotData = [
    {
      title: '《配速7.5》"中国劲酒·健康跑中国"定制直播',
      value: '482.8万',
      image: '/imgs/pace-7-5/new/1-1直播  劲酒健康跑.jpg'
    },
    { title: '单条短视频最高互动', value: '179.7万', image: '/imgs/pace-7-5/new/1-2短视频 跑者说 迅大.jpeg' },
    { title: '单场访谈最高互动', value: '18.7万', image: '/imgs/pace-7-5/new/1-3《奔跑的奇迹》访谈.jpg' }
  ]

  const liveStories = [
    {
      title: '#与爱同行，共赴美好#',
      desc: '朱迅与跑友同跑，将品牌温情与健康理念融合，鼓励大家用跑步的方式陪伴亲友爱人，畅享与所爱之人相处的欢乐时光。',
      image: '/imgs/pace-7-5/new/2-1劲酒健康跑直播主视觉大.jpeg'
    },
    {
      title: '#奔跑海尔 乘风向上#',
      desc: '将海尔智慧家庭场景植入赛道，从赛事包揭秘到跑者之家，让品牌成为跑者的「隐形陪跑员」。',
      image: '/imgs/pace-7-5/new/2-2青马直播主视觉-竖大.jpeg'
    }
  ]

  const contentGroups: ContentGroup[] = [
    {
      title: '1、赛事纪实类：还原马拉松最真实的热血与陪伴',
      items: [
        {
          title: '赛事包”大揭秘”',
          desc: '朱迅开箱参赛包，突出品牌的专业补给。',
          images: ['/imgs/pace-7-5/new/2-3-1参赛包大.jpeg', '/imgs/pace-7-5/new/2-3-2参赛包2大.jpeg']
        },
        {
          title: '赛道群像',
          desc: '记录跑道上不同年龄跑者的热爱，传递品牌陪伴感。',
          images: ['/imgs/pace-7-5/new/2-4-1赛道群像.jpg', '/imgs/pace-7-5/new/2-4-2赛道群像大.jpeg']
        }
      ]
    },
    {
      title: '2、产品场景类：让功能自然种草',
      imageFit: 'cover',
      intro: '以"赛前-赛中-赛后"为主线，让智能家电成为跑者故事的一部分。',
      items: [
        {
          title: '洗护篇',
          desc: '赛前战袍分开洗护，焕新开跑。',
          images: ['/imgs/pace-7-5/new/2-5-1洗护篇大.jpeg']
        },
        {
          title: '沐浴篇',
          desc: '运动后健康用水，海尔热水器保驾护航。',
          images: ['/imgs/pace-7-5/new/2-5-2沐浴篇大.jpeg']
        },
        {
          title: '空气篇',
          desc: '赛前安睡妙招，海尔空调助你睡个好觉。',
          images: ['/imgs/pace-7-5/new/2-5-3空气篇大.jpeg']
        },
        {
          title: '饮食篇',
          desc: '赛前饮食健康攻略，海尔冰箱护航营养。',
          images: ['/imgs/pace-7-5/new/2-5-4饮食篇大.jpeg']
        }
      ]
    },
    {
      title: '3、科技体验类：科技赋能运动未来',
      imageFit: 'cover',
      items: [
        {
          title: '马博会奇遇记',
          desc: '朱迅探访海尔AI摄影馆、AI运动外骨骼机器人，解锁科技跑步新体验。',
          images: ['/imgs/pace-7-5/new/2-6-1马博会大.jpeg', '/imgs/pace-7-5/new/2-6-2马博会大.jpeg']
        },
        {
          title: '跑者之家探访',
          desc: '打卡海尔"智跑之家"，智能科技搞定跑后琐事。',
          images: ['/imgs/pace-7-5/new/2-7-1跑者之家大.jpeg', '/imgs/pace-7-5/new/2-7-2跑者之家大.jpeg']
        }
      ]
    },
    {
      title: '4、情感哲思类：用跑步金句破圈，打动人心',
      imageFit: 'cover',
      layout: 'horizontal',
      items: [
        {
          title: '《青马回顾》',
          desc: '”如果你被生活压得喘不过气，跑步会教会你呼吸；当你觉得无法呼吸的时候，就调整你的配速。慢下来，美好的东西都是缓慢生长的”。',
          images: ['/imgs/pace-7-5/new/2-8-1青马回顾大.jpeg']
        },
        {
          title: '《跑者说·迅》',
          desc: '”做人知行合一，做事知难而进，生活知足常乐””把自己活成一道光”等金句，引发情感共鸣。',
          images: ['/imgs/pace-7-5/new/2-8-2跑者说大.jpeg']
        },
        {
          title: '母亲节特别策划',
          desc: '”我将见你未见的世界，写你未写的诗篇”。将马拉松献给妈妈，情感穿透全网，抖音点赞25.9万。',
          images: ['/imgs/pace-7-5/new/2-8-3母亲节大.jpeg']
        }
      ]
    }
  ]

  const interviewStories = [
    {
      title: '《一场跑者之间的对话——60 70 80跑友漫谈》',
      desc: '60后企业家魏立华、70后朱迅、80后杨洪滨，三代跑者对话马拉松与人生，金句频出。',
      images: [
        '/imgs/pace-7-5/new/2-9-1 跑友漫谈大.jpeg',
        '/imgs/pace-7-5/new/2-9-2 跑友漫谈.jpg',
        '/imgs/pace-7-5/new/2-9-3跑友漫谈.jpg',
        '/imgs/pace-7-5/new/2-9-4跑友漫谈.jpg'
      ]
    },
    {
      title: '《奔跑的奇迹》',
      desc: '基普乔格、魏立华、励建安、朱迅同台，探讨"个体的奇迹、企业的奇迹、人类的奇迹"。',
      images: [
        '/imgs/pace-7-5/new/2-10-1 奔跑的奇迹大.jpeg',
        '/imgs/pace-7-5/new/2-10-2 奔跑的奇迹大.jpeg',
        '/imgs/pace-7-5/new/2-10-3奔跑的奇迹大.jpeg',
        '/imgs/pace-7-5/new/2-10-4奔跑的奇迹大.jpeg'
      ]
    }
  ]

  const brands: Brand[] = [
    {
      title: '海尔×青岛马拉松',
      badge: '2023年-2026年 | 科技让奔跑更美好',
      tone: 'primary',
      images: ['/imgs/pace-7-5/new/3-1-1海尔大.jpeg', '/imgs/pace-7-5/new/3-1-2海尔大.jpeg'],
      timeline: [
        {
          title: '2023年',
          text: '首次亮相即引爆话题，海尔智慧家庭场景与马拉松赛道深度融合。'
        },
        {
          title: '2024年',
          text: '定制直播《奔跑海尔 乘风向上》，以“赛事包揭秘”“跑者故事”为主线，将海尔智慧家庭概念融入赛道，让“家”的力量陪伴跑者。地方主流媒体倾力支持、全城联动，话题阅读量7.8亿，直播观看369万。'
        },
        {
          title: '2025年',
          text: '4条赛事定制短视频+4条品牌短视频，以“赛前-赛中-赛后”完整叙事，展现海尔家电如何为跑者保驾护航。'
        },
        {
          title: '2026年',
          text: '马博会沉浸式体验AI摄影馆、外骨骼机器人，与海尔高管共同体验跑后智慧生活。朱迅《青马PB》“三年之约，你可以放下了”，将跑步与人生和解深度绑定。'
        }
      ]
    },
    {
      title: '君乐宝×秦皇岛&石家庄',
      badge: '2025年-2026年 | 科学营养，冠军领跑',
      tone: 'soft',
      summary:
        '君乐宝与《配速7.5》的合作，跳脱出传统产品露出，转向高端对话与情感共鸣。两年来，君乐宝合作内容累计互动超400万，成功树立了乳业品牌在马拉松圈层中的领军地位。',
      images: ['/imgs/pace-7-5/new/3-2-1 君乐宝大.jpeg', '/imgs/pace-7-5/new/3-2-2君乐宝.jpg'],
      timeline: [
        {
          title: '2025年秦皇岛马拉松',
          text: '君乐宝独家呈现《一场跑者之间的对话——60 70 80跑者漫谈》，邀请60后企业家魏立华、70后朱迅、80后杨洪滨，在海边展开关于坚持、热爱与传承的跨龄对话，全网转发5.7万次，成为跑圈年度精神食粮。'
        },
        {
          title: '2026年石家庄马拉松',
          text: '推出《奔跑的奇迹》访谈，邀请基普乔格、魏立华、励建安、朱迅同台，探讨”个体的奇迹、企业的奇迹、人类的奇迹”。朱迅《家宴包饺子》《跑者说·迅》《石马安全PB》三条短视频接连成为爆款，”把自己活成一道光”激励无数跑者。'
        }
      ]
    },
    {
      title: '劲酒×青岛',
      badge: '2023年 | 与爱同行，共赴美好',
      tone: 'light',
      summary: '以“与爱同行，共赴美好”为活动主题，鼓励大家用跑步的方式陪伴亲友爱人，畅享与所爱之人相处的欢乐时光。',
      callout:
        '该场直播全网观看量达到482.8万，为后续所有品牌合作奠定了高标准的制作与传播范式。劲酒的先行者勇气与精准投入，成功验证了“总台IP+马拉松场景+品牌定制内容”的巨大商业价值，也为《配速7.5》后续三年爆发式增长打下坚实基础。',
      closing: '项目不仅实现了品牌声量的短期爆发，更沉淀了可复用的体育营销方法论，成为行业经典案例。',
      images: ['/imgs/pace-7-5/new/3-3-1劲酒.jpg', '/imgs/pace-7-5/new/3-3-2劲酒.jpg'],

      timeline: []
    }
  ]

  const guests = [
    {
      name: '埃鲁德·基普乔格',
      desc: '马拉松世界纪录保持者。',
      tag: '世界纪录保持者',
      image: '/imgs/pace-7-5/new/4-2基普乔格大.jpeg'
    },
    {
      name: '魏立华',
      desc: '60后跑者，企业家真实跑者形象，跨龄对话代表。',
      tag: '60后企业家',
      image: '/imgs/pace-7-5/new/4-3魏立华大.jpeg'
    },
    {
      name: '杨洪滨',
      desc: '80后跑者代表，拉近品牌距离。',
      tag: '80后跑者',
      image: '/imgs/pace-7-5/new/4-4杨洪滨.jpg'
    },
    {
      name: '励建安',
      desc: '著名康复医学专家，为运动健康板块加持。',
      tag: '康复医学专家',
      image: '/imgs/pace-7-5/new/4-5励建安大.jpeg'
    }
  ]

  // 改写文本渲染，返回 HTML 字符串以供 v-html 使用
  const brandHighlightTexts = [
    '话题阅读量7.8亿，直播观看369万',
    '全网转发5.7万次',
    '抖音点赞25.9万',
    '全网观看量达到482.8万'
  ]
  const formatBrandText = (text: string) => {
    if (!text) return ''
    let result = text
    brandHighlightTexts.forEach(highlight => {
      result = result.replace(new RegExp(highlight, 'g'), `<strong>${highlight}</strong>`)
    })
    return result
  }
</script>

<style lang="scss">
  .marathon-page {
    min-height: 100vh;
    background: #f5f5f5;
    color: #333;
    font-family: Inter, 'Noto Sans SC', 'PingFang SC', 'Microsoft YaHei', Arial, sans-serif;
  }

  .hero-banner {
    background: #fff;
    display: flex;
    justify-content: center;
    padding: 0 24px;
  }

  .hero-image {
    width: min(100%, 1440px);
    height: min(78vh, 760px);
    min-height: 420px;
    object-fit: cover;
    object-position: top center;
    display: block;
  }

  .tab-bar {
    position: sticky;
    top: 0;
    z-index: 10;
    display: flex;
    justify-content: center;
    gap: 28px;
    height: 52px;
    background: #fff;
    border-bottom: 1px solid #e0e0e0;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
    overflow-y: hidden;
  }

  .tab-button {
    height: 52px;
    padding: 0 4px;
    border: 0;
    border-bottom: 2px solid transparent;
    border-radius: 0;
    background: transparent;
    color: #999;
    font-size: 14px;
    font-weight: 600;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    gap: 4px;
    white-space: nowrap;

    &:focus,
    &:focus-visible {
      outline: none;
    }

    &.active {
      color: #e91e63;
      border-bottom-color: #e91e63;
    }
  }

  .content-shell {
    width: min(100% - 48px, 1320px);
    margin: 0 auto;
    padding: 42px 0;
    display: flex;
    flex-direction: column;
    gap: 21px;
  }

  .panel {
    background: #fff;
    border-radius: 7px;
    padding: 28px;
    display: flex;
    flex-direction: column;
    gap: 21px;
  }

  .section-title {
    display: flex;
    align-items: center;
    gap: 7px;

    span {
      width: 4px;
      height: 21px;
      background: #e91e63;
      flex: 0 0 auto;
    }

    h2 {
      margin: 0;
      color: #333;
      font-size: 18px;
      font-weight: 700;
      line-height: 1.4;
    }

    &.tone-soft span {
      background: #f06292;
    }

    &.tone-light span {
      background: #f48fb1;
    }
  }

  .metric-row {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 21px;
  }

  .core-panel {
    gap: 28px;
  }

  .main-metrics {
    min-height: 68px;
    align-items: center;
    padding: 0 0 22px;
    border-bottom: 1px solid #e0e0e0;
  }

  .metric-card {
    min-height: 66px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 7px;
    text-align: center;

    strong,
    .metric-value {
      color: #e91e63;
      font-size: 42px;
      font-weight: 800;
      line-height: 1;
      letter-spacing: 0;
      display: block;
    }

    span {
      color: #999;
      font-size: 12.25px;
      line-height: 17.5px;
    }

    &.subtle {
      min-height: 77px;
      border-radius: 7px;
      background: rgba(252, 228, 236, 0.2);

      strong,
      .metric-value {
        font-size: 26px;
        line-height: 31.5px;
      }

      span {
        font-size: 10.5px;
        line-height: 14px;
      }
    }
  }

  .muted-copy {
    margin: 0;
    color: #999;
    font-size: 13px;
    line-height: 1.7;
  }

  .platform-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 10px;

    .platform-item {
      height: 37px;
      border: 1px solid #e0e0e0;
      border-radius: 7px;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 7px;
      color: #333;
      font-size: 12px;
    }
  }

  .platform-icon {
    width: 18px;
    height: 18px;
    border-radius: 5px;
    background: rgba(252, 228, 236, 0.35);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex: 0 0 auto;
    font-style: normal;
    font-size: 9px;
    font-weight: 800;
    line-height: 1;

    img {
      width: 13px;
      height: 13px;
      display: block;
      object-fit: contain;
    }
  }

  .platform-name {
    min-width: 0;
    line-height: 1;
  }

  .highlight-list,
  .story-stack,
  .content-card-list,
  .guest-list,
  .quote-list,
  .timeline {
    display: flex;
    flex-direction: column;
    gap: 14px;
  }

  .media-highlight {
    min-height: 114px;
    border: 1px solid #e0e0e0;
    border-radius: 7px;
    overflow: hidden;
    display: grid;
    grid-template-columns: minmax(220px, 34%) 1fr;
    align-items: stretch;

    > div:last-child {
      padding: 28px;
      display: flex;
      flex-direction: column;
      justify-content: center;
    }

    strong {
      display: block;
      color: #e91e63;
      font-size: 28px;
      line-height: 1.2;
    }

    span {
      display: block;
      color: #999;
      font-size: 12px;
      margin-top: 4px;
    }
  }

  .eyebrow {
    margin: 0 0 4px;
    color: #999;
    font-size: 12px;
  }

  .media-thumb,
  .wide-image,
  .host-image,
  .guest-avatar {
    object-fit: cover;
    object-position: center;
    display: block;
    width: 100%;
  }

  .media-thumb {
    height: 100%;
    min-height: 112px;
    max-height: 300px;
    object-fit: contain;
    background: #f7f7f7;
  }

  .wide-image {
    height: 168px;
    border-radius: 7px;

    &.compact {
      height: auto;
      min-height: 220px;
      max-height: none;
      margin-top: 10.5px;
      border-radius: 4px;
      object-fit: cover;
    }
  }

  .host-image {
    min-height: 785.766px;
    object-position: center top;
  }

  .guest-avatar {
    width: 70px;
    height: 70px;
    border-radius: 7px;
    flex: 0 0 auto;
  }

  .content-live-panel {
    min-height: 275px;
  }

  .content-interview-panel {
    min-height: 614px;
  }

  .accent-story {
    border-left: 4px solid #e91e63;
    padding-left: 14px;
    min-height: 300px;
    display: grid;
    grid-template-columns: minmax(220px, 38%) 1fr;
    gap: 18px;
    align-items: center;

    &:nth-child(2) {
      border-left-color: #f06292;
    }

    .story-image {
      width: 100%;
      height: 100%;
      min-height: 280px;
      max-height: none;
      border-radius: 7px;
      object-fit: cover;
      object-position: center;
      display: block;
    }

    .story-content {
      display: flex;
      flex-direction: column;
      justify-content: center;
      gap: 10px;
    }

    h3,
    p {
      margin: 0 0 10px;
    }

    h3 {
      font-size: 14px;
      font-weight: bold;
      line-height: 21px;
      color: #444;
    }

    small {
      color: #999;
      font-size: 12.25px;
      font-weight: 400;
      line-height: 17.5px;
    }

    p {
      color: #999;
      font-size: 12.25px;
      line-height: 19.906px;
    }
  }

  .content-group {
    display: flex;
    flex-direction: column;
    gap: 11px;

    > h3 {
      margin: 0;
      font-size: 14px;
      line-height: 21px;
    }

    .inset {
      padding-left: 14px;
    }
  }

  .content-card {
    border: 1px solid #e0e0e0;
    border-radius: 7px;
    padding: 14px;
    min-height: 120px;
    overflow: hidden;

    &.card-horizontal {
      display: grid;
      grid-template-columns: minmax(220px, 48%) 1fr;
      gap: 14px;
      align-items: start;
      min-height: 240px;

      .card-images {
        margin-top: 0;
        height: 100%;
      }

      .card-text {
        display: flex;
        flex-direction: column;
        justify-content: center;
        height: 100%;
      }
    }

    h3,
    h4,
    p {
      margin: 0;
    }

    h3,
    h4 {
      font-size: 12.25px;
      line-height: 17.5px;
    }

    p,
    span {
      color: #999;
      font-size: 10.5px;
      line-height: 14px;
    }
  }

  .small-card-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 8px;

    .content-card {
      min-height: auto;
      padding: 7px 8px;
    }

    .card-images {
      margin-top: 6px;
      gap: 4px;
    }

    .wide-image.compact {
      height: auto;
      min-height: 160px;
      max-height: none;
      object-fit: cover;
    }
  }

  .card-images {
    display: grid;
    grid-template-columns: 1fr;
    gap: 6px;
    margin-top: 10.5px;

    &.grid-2 {
      grid-template-columns: repeat(2, 1fr);
    }

    .wide-image.compact {
      margin-top: 0;
      min-height: 200px;
      max-height: none;
      height: 100%;
    }
  }

  .feature-grid {
    display: flex;
    flex-direction: column;
    gap: 21px;
  }

  .feature-card {
    border: 1px solid #e0e0e0;
    border-radius: 7px;
    overflow: hidden;
    min-height: 246px;

    h3,
    p {
      margin: 0;
      padding: 0 14px;
    }

    h3 {
      padding-top: 14px;
      font-size: 14px;
      line-height: 21px;
    }

    small,
    p {
      color: #999;
      font-size: 12.25px;
    }

    p {
      padding-top: 7px;
      padding-bottom: 14px;
      line-height: 19.906px;
    }
  }

  .brand-card {
    gap: 21px;
    min-height: 535px;

    &.brand-primary {
      min-height: 619px;
    }

    &.brand-soft {
      min-height: 706px;
    }

    .brand-badge {
      align-self: flex-start;
      border-radius: 999px;
      min-height: 31.5px;
      padding: 7px 14px;
      background: rgba(233, 30, 99, 0.1);
      color: #e91e63;
      font-size: 12.25px;
      font-weight: 500;
      line-height: 17.5px;
    }

    &.brand-soft .brand-badge {
      background: rgba(240, 98, 146, 0.1);
      color: #f06292;
    }

    &.brand-light .brand-badge {
      background: rgba(244, 143, 177, 0.1);
      color: #f48fb1;
    }
  }

  .brand-summary {
    border-radius: 7px;
    background: rgba(252, 228, 236, 0.2);
    padding: 14px;
    color: #333;
  }

  .brand-images {
    display: grid;
    grid-template-columns: 1fr;
    gap: 8px;
    margin-top: 14px;

    &.grid-2 {
      grid-template-columns: repeat(2, 1fr);
    }
  }

  .brand-image {
    display: block;
    width: 100%;
    height: 100;
    max-height: 100%;
    border-radius: 7px;
    object-fit: cover;
    object-position: center top;
    background: #f7f7f7;
  }

  .brand-callout,
  .quote-list article {
    border-radius: 7px;
    background: rgba(252, 228, 236, 0.2);
    padding: 14px;
  }

  .content-group .quote-list article {
    min-height: 66.5px;
  }

  .guest-cheer-panel .quote-list article:first-child {
    min-height: 70px;
  }

  .guest-cheer-panel .quote-list article:nth-child(2) {
    min-height: 101.5px;
  }

  .brand-summary,
  .brand-callout,
  .brand-closing,
  .timeline p,
  .timeline li,
  .quote-list p {
    margin: 0;
    color: #999;
    font-size: 12.25px;
    line-height: 17.5px;
    letter-spacing: 0;

    strong {
      color: #e91e63;
      font-weight: 700;
    }
  }

  .quote-list h3 {
    margin: 0 0 7px;
    color: #333;
    font-size: 12.25px;
    line-height: 17.5px;
  }

  .brand-summary,
  .brand-callout {
    color: #333;
  }

  .timeline {
    gap: 14px;
  }

  .timeline-plain {
    max-width: 100%;

    article {
      min-height: 44px;
      border-left: 4px solid #e91e63;
      padding-left: 18px;
      display: flex;
      flex-direction: column;
      gap: 7px;
    }
  }

  .timeline-boxed {
    article {
      border: 1px solid #e0e0e0;
      border-radius: 7px;
      padding: 15px;
      display: flex;
      flex-direction: column;
      gap: 10.5px;
    }
  }

  .brand-soft .timeline-boxed article {
    border-left-color: #e0e0e0;
  }

  .timeline article {
    background: #fff;

    h3 {
      margin: 0;
      color: #333;
      font-size: 12.25px;
      font-weight: 700;
      line-height: 17.5px;
    }

    ul {
      list-style: none;
      padding: 0;
      margin: 0;
      display: flex;
      flex-direction: column;
      gap: 7px;
    }

    li {
      position: relative;
      padding-left: 12px;

      &::before {
        content: '•';
        position: absolute;
        left: 0;
        top: 0;
        color: #e91e63;
      }
    }
  }

  .intro-panel {
    text-align: center;
    color: #999;
    font-size: 12.25px;
    line-height: 19.906px;

    p {
      margin: 0;
    }
  }

  .guest-intro-panel {
    min-height: 75.906px;
    justify-content: center;
  }

  .guest-host-panel {
    min-height: 889px;
  }

  .guest-list-panel {
    min-height: 567px;
  }

  .guest-cheer-panel {
    min-height: 469px;
  }

  .host-card {
    border: 1px solid #e0e0e0;
    border-radius: 7px;
    overflow: hidden;
    display: grid;
    grid-template-columns: 442px 1fr;
    align-items: center;
    min-height: 787.766px;
  }

  .host-content {
    padding: 21px;

    h3 {
      margin: 0 0 10.5px;
      font-size: 15.75px;
      line-height: 24.5px;
    }

    p {
      margin: 0 0 14px;
      color: #999;
      font-size: 12.25px;
      line-height: 19.906px;
    }

    strong {
      color: #e91e63;
    }
  }

  .tag-row {
    display: flex;
    flex-wrap: wrap;
    gap: 7px;

    span {
      border-radius: 999px;
      height: 21px;
      padding: 3.5px 10.5px;
      background: rgba(233, 30, 99, 0.1);
      color: #e91e63;
      font-size: 10.5px;
      line-height: 14px;
    }

    &.soft span {
      background: rgba(244, 143, 177, 0.1);
      color: #f48fb1;
    }
  }

  .guest-item {
    border: 1px solid #e0e0e0;
    border-radius: 7px;
    padding: 15px;
    display: flex;
    gap: 14px;
    align-items: flex-start;
    min-height: 105.906px;

    h3,
    p {
      margin: 0 0 7px;
    }

    h3 {
      font-size: 14px;
      line-height: 21px;
    }

    p {
      color: #999;
      font-size: 12.25px;
      line-height: 19.906px;
    }

    span {
      display: inline-block;
      border-radius: 999px;
      height: 19px;
      padding: 3.5px 10.5px;
      background: rgba(240, 98, 146, 0.1);
      color: #f06292;
      font-size: 10.5px;
      line-height: 14px;
    }
  }

  .footer-image {
    margin-top: 0;
    height: 100%;
  }

  .site-footer {
    border-top: 1px solid #e0e0e0;
    background: #fff;
    padding: 28px 24px;
    text-align: center;
    color: #999;

    strong {
      display: block;
      color: #333;
      font-size: 16px;
      margin-bottom: 6px;

      span {
        color: #e91e63;
      }
    }

    p,
    small {
      display: block;
      margin: 0 0 6px;
      font-size: 12px;
    }
  }

  @media (max-width: 1100px) {
    .small-card-grid {
      grid-template-columns: repeat(2, 1fr);
    }

    .card-images.grid-2 {
      grid-template-columns: repeat(2, 1fr);
    }
  }

  @media (max-width: 820px) {
    .hero-banner {
      padding: 0;
    }

    .hero-image {
      height: auto;
      min-height: 0;
      object-fit: contain;
    }

    .tab-bar {
      justify-content: center;
      gap: 18px;
      overflow-x: auto;
      overflow-y: hidden;
      padding: 0 16px;
      scrollbar-width: none;
      -ms-overflow-style: none;
    }

    .tab-bar::-webkit-scrollbar {
      display: none;
    }

    .tab-button {
      flex: 0 0 auto;
    }

    .content-shell {
      width: min(100% - 24px, 1320px);
      padding: 24px 0;
    }

    .panel {
      padding: 18px;
    }

    .platform-grid {
      grid-template-columns: repeat(3, 1fr);

      .platform-item {
        justify-content: flex-start;
        padding-left: 16px;
      }
    }

    .feature-grid {
      grid-template-columns: 1fr;
    }

    .small-card-grid {
      grid-template-columns: 1fr;
    }

    .card-images.grid-2 {
      grid-template-columns: 1fr;
    }

    .brand-images.grid-2 {
      grid-template-columns: 1fr;
    }

    .card-horizontal {
      grid-template-columns: 1fr;
    }

    .content-card-list,
    .accent-story,
    .highlight-list,
    .story-stack,
    .guest-list {
      grid-template-columns: 1fr;
    }

    .metric-row {
      gap: 10px;
    }

    .main-metrics,
    .secondary-metrics {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }

    .metric-card {
      min-height: 62px;

      strong,
      .metric-value {
        font-size: 30px;
      }

      span {
        font-size: 11px;
      }

      &.subtle {
        min-height: 70px;

        strong,
        .metric-value {
          font-size: 22px;
        }
      }
    }

    .media-highlight,
    .host-card {
      grid-template-columns: 1fr;
    }

    .host-image {
      min-height: 320px;
    }

    .media-thumb {
      max-height: 240px;
    }

    .accent-story {
      grid-template-columns: 1fr;
    }
  }

  .lightbox-overlay {
    position: fixed;
    inset: 0;
    z-index: 9999;
    background: rgba(0, 0, 0, 0.72);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    padding: 24px;
  }

  .lightbox-image {
    max-width: 90vw;
    max-height: 90vh;
    object-fit: contain;
    border-radius: 7px;
    box-shadow: 0 24px 64px rgba(0, 0, 0, 0.4);
    cursor: default;
  }
</style>
