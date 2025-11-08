import { createApp } from "vue";
import App from "./app.vue";
import { router } from "./plugins";
import "./style.css";

const app = createApp(App);

app.use(router);

app.mount("#app");
