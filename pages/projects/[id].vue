<template>
  <div>
    <div class="container space-y-10">
      <div class="container space-y-2">
        <h1 class="text-2xl lg:text-4xl font-medium text-left text-base-content">
          {{ project.title }}
        </h1>
        <p class="text-base font-medium">
          {{ project.description }}
        </p>
        <p class="text-base">
          {{ project.semester }}
        </p>
        <div class="divider"></div>
      </div>
      <div class="container space-y-8">
        <p class="text-base mb-4 text-justify indent-8">
          {{ description.description }}
        </p>
        <div>
          <h2 class="text-lg font-medium mb-4">Tecnologias usadas:</h2>
          <ul>
            <li v-for="(technology, index) in project.technologies" :key="index" class="text-base list-disc ml-4">
              <p>
                {{ technology }}
              </p>
            </li>
          </ul>
        </div>
      </div>
      <div class="container" v-show="project.link">
        <h2 class="text-lg font-medium mb-4">
          Você pode acessar o projeto em:
        </h2>
        <a :href="project.link" target="_blank" class="btn btn-neutral dark:btn-primary">
          Acesse aqui
          <Icon name="mdi:link" class="w-4 h-4 ml-2" />
        </a>
      </div>
      <div class="container">
        <h2 class="text-lg font-medium mb-4">
          As áreas de conhecimento abordadas foram:
        </h2>
        <ul>
          <li v-for="(area, index) in project.areas" :key="index" class="list-disc ml-4">
            <p>
              {{ area }}
            </p>
          </li>
        </ul>
      </div>
      <div class="carousel w-full carousel-center p-4 space-x-4 bg-neutral rounded-box"
        v-if="project.quantityImages > 0">
        <div class="carousel-item relative w-full" v-for="n in project.quantityImages" :key="n" :id="`slide${n}`">
          <LazyNuxtImg :src="`/img/projects/${project.folder}/${n}.png`" alt="Imagem do projeto" />
          <div class="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
            <a :href="`#slide${n > 1 ? n - 1 : project.quantityImages}`" class="btn btn-circle">❮</a>
            <a :href="`#slide${n != project.quantityImages ? n + 1 : 1}`" class="btn btn-circle">❯</a>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
definePageMeta({
  title: "Projeto",
  description: "Conheça mais sobre o projeto",
  key: (route) => String(route.params.id),
});

const descriptions = import.meta.glob<{ id: number; description: string }>(
  "../../content/projects/*.project.json",
  { eager: true, import: "default" },
);

const id = useRoute().params.id;
const projectId = typeof id === "string" && /^[1-9]\d*$/.test(id) ? Number(id) : NaN;
const project = useProject().getProjectById(projectId);
const description = Object.values(descriptions).find(({ id }) => id === projectId);

if (!project || !description) {
  throw createError({ statusCode: 404, statusMessage: "Project not found", fatal: true });
}
</script>

<style scoped></style>
