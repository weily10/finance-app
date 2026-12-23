<script setup lang="ts">
import { ref, onMounted, computed } from "vue";
const password = ref('')
const confirmPass = ref('')

async function confirm(){

}
</script>
<template>
    <div>
        <h1>
            Change your pass
        </h1>
        <div>
            <form @submit.prevent="confirm">
                <Input type="password" label="password" v-model:model="password" class="mt-3"
                    :placeholder="'minimun 8 digits'"></Input>
                <Input type="password" label="password" v-model:model="confirmPass" class="mt-3"
                    :placeholder="'minimun 8 digits'"></Input>
            </form>
        </div>
    </div>
</template>
<style></style>