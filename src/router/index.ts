import { createRouter, createWebHistory } from "vue-router";
import Home from "../pages/Home.vue";
import Login from "../pages/Login.vue";
import Register from "../pages/Register.vue";
import ForgotPass from "../pages/ForgotPass.vue";
import axios from "axios";
import { useUserStore } from "../store/user";

const routes = [
  {
    path: "/",
    name: "Home",
    component: Home,
    meta: {
      requiresAuth: true,
    },
  },
  {
    path: "/login",
    name: "Login",
    component: Login,
  },
  {
    path: "/register",
    name: "Register",
    component: Register,
  },
  {
    path: "/forgot-pass",
    name: "ForgotPass",
    component: ForgotPass,
  },
];

const history = createWebHistory();
const router = createRouter({
  history,
  routes,
});

router.beforeEach(async (to, _from, next) => {
  const token = sessionStorage.getItem("token");
  const baseUrl = import.meta.env.VITE_API_BASE_URL;
  const url = `${baseUrl}/api/auth/me`;
  const userStore = useUserStore();

  if (token) {
    axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    try {
      const res = await axios.get(url);
      userStore.setUser(res.data);
      next();
    } catch (error) {
      console.error("Invalid or expired token:", error);
      sessionStorage.removeItem("token");
      delete axios.defaults.headers.common["Authorization"];
      userStore.clearUser();
      next({ name: "Login" });
    }
  } else {
    delete axios.defaults.headers.common["Authorization"];
    userStore.clearUser();
    if (to.meta.requiresAuth) {
      next({ name: "Login" });
    } else {
      next();
    }
  }
});

export default router;
