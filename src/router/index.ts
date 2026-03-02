import { createRouter, createWebHashHistory } from 'vue-router'
import SplashView from '../views/SplashView.vue'
import HomeView from '../views/HomeView.vue'
import AboutView from '../views/AboutView.vue'
import CameraView from '../views/CameraView.vue'
import AnalysisView from '../views/AnalysisView.vue'
import ResultView from '../views/ResultView.vue'
import HistoryView from '../views/HistoryView.vue'
import SettingsView from '../views/SettingsView.vue'

const router = createRouter({
    history: createWebHashHistory(),
    routes: [
        {
            path: '/',
            name: 'splash',
            component: SplashView,
            meta: { transition: 'fade' }
        },
        {
            path: '/home',
            name: 'home',
            component: HomeView,
            meta: { transition: 'fade', showNav: true }
        },
        {
            path: '/about',
            name: 'about',
            component: AboutView,
            meta: { transition: 'fade', showNav: true }
        },
        {
            path: '/camera',
            name: 'camera',
            component: CameraView,
            meta: { transition: 'slide-left' }
        },
        {
            path: '/analyzing',
            name: 'analyzing',
            component: AnalysisView,
            meta: { transition: 'slide-left' }
        },
        {
            path: '/result',
            name: 'result',
            component: ResultView,
            meta: { transition: 'slide-left', showNav: true }
        },
        {
            path: '/history',
            name: 'history',
            component: HistoryView,
            meta: { transition: 'fade', showNav: true }
        },
        {
            path: '/settings',
            name: 'settings',
            component: SettingsView,
            meta: { transition: 'fade', showNav: true }
        },
    ],
    scrollBehavior() {
        return { top: 0 }
    }
})

export default router
