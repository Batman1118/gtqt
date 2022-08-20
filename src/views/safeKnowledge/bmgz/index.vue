<template>
    <div class="home-container">
        <iframe src="http://39.104.85.193/bmgz"></iframe>
    </div>
</template>

<script>
export default {
    name: 'safeKnowledgeSys',
    props: {},
    data() {
        return {};
    },
    created() {},
    methods: {}
};
</script>

<!-- Add "scoped" attribute to limit CSS to this components only -->
<style scoped lang="scss">
.home-container {
    height: calc(100vh - 144px);
    box-sizing: border-box;
    overflow: hidden;
    iframe {
        width: 100%;
        height: 100%;
        border: none;
    }
}
</style>
