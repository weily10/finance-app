<script setup lang="ts">
import { ref, onMounted, computed, reactive } from "vue";
import Input from "../components/inputs/Input.vue";
import Button from "../components/buttons/Button.vue";
import axios from "axios";
import { toastStore } from "../store";

const loading = ref(false);
const request = reactive({
  email: "",
  newPass: "",
  confirmPass: "",
});
const store = toastStore();

async function confirm() {
  loading.value = true;
  const baseUrl = import.meta.env.VITE_API_BASE_URL;
  const url = `${baseUrl}/api/auth/change-password`;
  axios
    .post(url, request)
    .then((res) => {
      store.message = "Sign in successful";
      store.showModal = true;
      store.icon = "check";
      store.iconColor = "text-green-500";
      loading.value = false;
    })
    .catch((e) => {
      console.log(e);

      store.message = e.response.data.error;
      store.showModal = true;
      store.icon = "warning";
      store.iconColor = "text-red-500";
      loading.value = false;
    });
}
</script>
<template>
  <div>
    <h1>Change your pass</h1>
    <div>
      <form @submit.prevent="confirm">
        <Input
          type="text"
          label="email"
          v-model:model="request.email"
          class="mt-3"
          :placeholder="'Input your username or email'"
        ></Input>

        <Input
          type="password"
          label="New password"
          v-model:model="request.newPass"
          class="mt-3"
          :placeholder="'minimun 8 digits'"
        ></Input>
        <Input
          type="password"
          label="Confirm new password"
          v-model:model="request.confirmPass"
          class="mt-3"
          :placeholder="'minimun 8 digits'"
        ></Input>
        <Button
          label="Confirm"
          :type="'submit'"
          :disabled="false"
          color="bg-purple-700 hover:bg-purple-900 mt-3"
          :loading="false"
        ></Button>
      </form>
    </div>
  </div>
</template>
<style></style>
