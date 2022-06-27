<template>
    <div>
        <button @click="toLink">跳转</button>
    </div>
</template>

<script lang="ts">
    import {useRoute, useRouter} from "vue-router";

    export default {
        name: "index",
        setup() {
            const route = useRoute();
            const router = useRouter();
            const toLink = () => {
                if (route.query?.redirect) {
                    router.push('/dashboard');
                    // router.push({
                    // 	path: <string>route.query?.redirect,
                    // 	query: Object.keys(<string>route.query?.params).length > 0 ? JSON.parse(<string>route.query?.params) : '',
                    // });
                } else {
                    router.push('/');
                }
            };
            return {
                toLink,
            }
        }
    }
</script>

<style scoped>

</style>
