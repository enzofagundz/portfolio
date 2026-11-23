// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  srcDir: ".",
  devtools: { enabled: true },
  css: ["~/assets/css/tailwind.css"],
  ssr: true,
  hooks: {
    "prerender:routes"({ routes }) {
      routes.clear();
    },
  },

  modules: [
    "@nuxtjs/tailwindcss",
    "@nuxtjs/google-fonts",
    "@nuxt/icon",
    "@nuxt/image",
    "@nuxtjs/seo",
    "nuxt-svgo",
  ],

  icon: {
    provider: "server",
    fallbackToApi: false,
    serverBundle: {
      collections: ["basil", "brandico", "eva", "heroicons-solid", "mdi", "simple-icons"],
    },
  },
  ogImage: { enabled: false },
  linkChecker: { enabled: false },
  aiReady: false,
  skewProtection: false,

  svgo: {
    autoImportPath: "./assets/img/",
  },

  postcss: {
    plugins: {
      autoprefixer: {},
      "tailwindcss/nesting": false,
    },
  },

  googleFonts: {
    families: {
      "Tenor Sans": true,
      Inter: [100, 200, 300, 400, 500, 600, 700, 800, 900],
      Montserrat: [100, 200, 300, 400, 500, 600, 700, 800, 900],
      Poppins: [100, 200, 300, 400, 500, 600, 700, 800, 900],
    },
  },

  site: {
    url: "https://enzofagundz.vercel.app/",
    name: "Portfólio | Enzo Fagundes",
    description: "Portfólio de Enzo Fagundes, desenvolvedor web fullstack",
    defaultLocale: "pt-BR",
  },

  app: {
    head: {
      titleTemplate: "%s - Portfólio | Enzo Fagundes",
    },
  },

  routeRules: {
    "/dashboard": { prerender: false, robots: false },
  },
  runtimeConfig: {
    dashboardUsername: "",
    dashboardPassword: "",
  },

  compatibilityDate: "2024-07-29",
});
