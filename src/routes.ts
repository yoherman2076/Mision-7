import MainLayout from './modules/common/layouts/MainLayout.vue'
import AuthLayout from './modules/common/layouts/AuthLayout.vue'

export const routes = [
  {
    path: '/',
    component: MainLayout,
    children: [
      {
        path: "",
        name: "home",
        component: () => import("./modules/common/pages/HomeView.vue"),
        meta: {
          requiresAuth: true,
        },
      },
      {
        path: "dashboard",
        name: "dashboard",
        component: () => import('./modules/common/pages/DashBoard.vue'),
        meta: {
          requiresAuth: true,
        },
      },
      {
        path: "profile",
        name: "profile",
        component: () => import('./modules/common/pages/Profile.vue'),
        meta: {
          requiresAuth: true,
        },
      },
    ],
  },

  {
    path: "/auth",
    component: AuthLayout,
    children: [
      {
        path: "login",
        name: "login",
        component: () => import('./modules/auth/components/Login.vue')
      },
      {
        path: "register",
        name: "register",
        component: () => import("./modules/auth/components/Register.vue")
      },
    ],
  },
]