<template>
  <section id="about" class="py-24 overflow-hidden bg-hero-pattern" style="background-color: #FDFAF4">
    <div class="max-w-6xl mx-auto px-6">
      <!-- Site guide video (downloads only when played) -->
      <div data-aos="fade-up" class="max-w-3xl mx-auto mb-20">
        <video src="@/assets/video/wedding-site-guide.mp4" poster="@/assets/video/wedding-site-guide-poster.webp"
          controls playsinline preload="none" width="1920" height="1080" aria-label="婚禮網站操作教學影片"
          class="block w-full h-auto rounded-3xl shadow-xl border-8 border-white"></video>
      </div>

      <!-- Section Header -->
      <div data-aos="fade-up">
        <h2 class="section-title font-serif">我們的故事</h2>
        <p class="section-subtitle">OUR STORY</p>
        <div class="flex items-center justify-center gap-3 mb-16">
          <span class="block h-px w-16 opacity-40" style="background:#D4B87A"></span>
          <span style="color:#D4B87A">✦</span>
          <span class="block h-px w-16 opacity-40" style="background:#D4B87A"></span>
        </div>
      </div>

      <!-- Couple intro -->
      <div class="grid md:grid-cols-2 gap-12 items-center mb-20">
        <!-- Groom -->
        <div data-aos="fade-right" data-aos-duration="900" class="text-center">
          <div class="relative inline-block mb-6">
            <div class="w-60 h-60 mx-auto flex items-center justify-center">
              <div class="relative w-[168px] h-[168px] rotate-45 rounded-3xl overflow-hidden shadow-xl ring-4 ring-offset-4"
                style="--tw-ring-color: #B1C97A">
                <!-- Counter-rotated so the photo stays upright; 240px covers the diamond's diagonal -->
                <div class="absolute top-1/2 left-1/2 w-60 h-60 -translate-x-1/2 -translate-y-1/2 -rotate-45">
                  <img src="@/assets/images/leyin4.jpg" alt="新郎 Leyin" class="w-full h-full object-cover"
                    style="transform: scale(1.2) translate(-8.3%, 11%); filter: grayscale(0.20);" />
                </div>
              </div>
            </div>
            <div class="absolute -bottom-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-white text-sm"
              style="background:#D4B87A">新郎</div>
          </div>
          <h3 class="font-serif text-2xl mt-6 mb-2" style="color:#B1C97A">Leyin（宗毅）</h3>
          <p class="text-gray-500 text-sm leading-relaxed max-w-xs mx-auto">
            熱愛攝影與旅行<br />
            習慣用工程人的理性規劃人生<br />
            用攝影人的角度體驗生活<br />
            每一張照片都藏著對生活的熱忱
          </p>
        </div>

        <!-- Bride -->
        <div data-aos="fade-left" data-aos-duration="900" class="text-center">
          <div class="relative inline-block mb-6">
            <div class="w-60 h-60 mx-auto flex items-center justify-center">
              <div class="relative w-[168px] h-[168px] rotate-45 rounded-3xl overflow-hidden shadow-xl ring-4 ring-offset-4"
                style="--tw-ring-color: #D4B87A">
                <!-- Counter-rotated so the photo stays upright; 240px covers the diamond's diagonal -->
                <div class="absolute top-1/2 left-1/2 w-60 h-60 -translate-x-1/2 -translate-y-1/2 -rotate-45">
                  <img src="@/assets/images/Risa4.jpg" alt="新娘 Risa" class="w-full h-full object-cover"
                    style="transform: translate(2%, 8%) rotate(32deg) scale(0.94);" />
                </div>
              </div>
            </div>
            <div class="absolute -bottom-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-white text-sm"
              style="background:#D4B87A">新娘</div>
          </div>
          <h3 class="font-serif text-2xl mt-6 mb-2" style="color:#B1C97A">Risa（怡雯）</h3>
          <p class="text-gray-500 text-sm leading-relaxed max-w-xs mx-auto">
            一位熱愛畫畫的J人軟體工程師！<br />
            喜歡用色彩繽紛的畫筆描繪生活的美好<br />
            座右銘是「Enjoy every moment as it comes.」<br />
            <span class="text-xs text-gray-400">＊說不定你會在婚禮上某些地方看到她的畫作喔！</span>
          </p>
        </div>
      </div>

      <!-- Timeline -->
      <div data-aos="fade-up" class="mb-8">
        <h3 class="font-serif text-2xl text-center mb-10" style="color:#6E8F3C">相遇的足跡</h3>
      </div>

      <div class="relative">
        <!-- Center line -->
        <div class="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-0.5 hidden md:block"
          style="background: #D4B87A"></div>

        <div v-for="(event, i) in timeline" :key="i" :data-aos="i % 2 === 0 ? 'fade-right' : 'fade-left'"
          :data-aos-delay="i * 100" class="relative flex md:items-center mb-10 md:mb-16"
          :class="i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'">
          <!-- Content -->
          <div class="md:w-5/12 bg-white rounded-2xl shadow-md p-6 border border-gray-100"
            :class="i % 2 === 0 ? 'md:mr-auto md:pr-12' : 'md:ml-auto md:pl-12'">
            <p class="text-xs tracking-widest font-medium mb-1" style="color:#D4B87A">{{ event.year }}</p>
            <h4 class="font-serif text-lg mb-2" style="color:#6E8F3C">{{ event.title }}</h4>
            <div class="text-sm text-gray-500 leading-relaxed">
              <p v-for="(line, li) in event.desc.split('\n')" :key="li"
                :class="isAside(line) ? 'text-xs text-gray-400' : ''">{{ line }}</p>
            </div>
          </div>
          <!-- Dot -->
          <div
            class="absolute left-1/2 -translate-x-1/2 hidden md:flex items-center justify-center w-10 h-10 rounded-full shadow"
            style="background: #B1C97A">
            <component :is="event.icon" class="w-5 h-5 text-white" />
          </div>
        </div>
      </div>
    </div>
  </section>

  <PhotoCarousel />
</template>

<script setup>
import { SparklesIcon, HeartIcon, PaperAirplaneIcon, StarIcon } from '@heroicons/vue/24/outline'
import PhotoCarousel from './PhotoCarousel.vue'

// 補充說明（e.g. 開頭）用淺灰小字，避免搶走主要敘述的視覺重量
const isAside = line => /^e\.g\./i.test(line.trim())

const timeline = [
  {
    year: '2017 · 秋',
    title: '初次相遇',
    desc: '怡雯畢業後第一份工作剛好遇到了宗毅，雖然此時還只是同事，但也因此展開了我們的故事。',
    icon: SparklesIcon,
    photos: [],
  },
  {
    year: '2020 · 秋',
    title: '交往',
    desc: '偶然的機緣讓兩人更加認識，慢慢開始到處約會旅遊更加認識彼此。',
    icon: HeartIcon,
    photos: [],
  },
  {
    year: '2023 · 秋',
    title: '求婚登記',
    desc: '在一個平凡的日子裡，宗毅訂了一間景觀餐廳和一束花要慶祝紀念日，飯後兩人散步時宗毅帶著戒指和滿滿的誠意求婚，怡雯也答應了！',
    icon: PaperAirplaneIcon,
    photos: [],
  },
  {
    year: '2024 · 春',
    title: '蜜月旅行',
    desc: '疫情後宗毅和怡雯第一次一起出國旅行，兩人一起出國去日本渡蜜月，體驗了當地生活。\ne.g.凌晨跟清水寺的阿公阿嬤一起跳早操😂\n不論是美食、文化還是風景都留下了美好的回憶，也仗著蜜月在各個景點收到很多祝福跟贈品。\n之後也讓我們更期待未來一起探索世界的日子！',
    icon: StarIcon,
    photos: [],
  },
  {
    year: '2027 · 春',
    title: '永結同心',
    desc: '從認識到交往再到結婚也已經10年了！\n雖然兩人各有固執的地方，接下來也會繼續相互扶持、一起成長，迎接人生的下一個階段！',
    icon: SparklesIcon,
    photos: [],
  },
]
</script>
