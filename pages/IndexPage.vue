<template>
  <q-page class="q-pa-md bg-grey-2">
    
    <q-card class="q-mb-md" flat bordered>
      <q-card-section>
        <div class="text-h6 q-mb-md text-grey-8">Filtros de Búsqueda</div>
        
        <div class="row q-col-gutter-md">
          <div class="col-12 col-md-4">
            <q-input outlined label="Estado" dense bg-color="white"/>
          </div>
          <div class="col-12 col-md-4">
            <q-input outlined label="DT" dense bg-color="white"/>
          </div>
          <div class="col-12 col-md-4">
            <q-input outlined label="Nro. Entrega" dense bg-color="white"/>
          </div>
        </div>

        <div class="row justify-end q-mt-md q-gutter-sm">
          <q-btn label="Limpiar" outline color="grey-8" />
          <q-btn label="Buscar Datos" color="black" text-color="white" @click="store.fetchPosts" icon="search" />
        </div>
      </q-card-section>
    </q-card>

    <q-table
      title="Formulario de consulta"
      :rows="store.posts"
      :columns="columns"
      row-key="id"
      :loading="store.loading"
      flat
      bordered
      class="bg-white"
    >
      <template v-slot:top-right>
        <q-btn color="primary" label="Nuevo Post" icon="add" @click="abrirModalCrear" unelevated />
      </template>

      <template v-slot:body-cell-id="props">
        <q-td :props="props">
          <q-badge color="blue" rounded>
            {{ props.row.id }}
          </q-badge>
        </q-td>
      </template>

      <template v-slot:body-cell-op="props">
        <q-td :props="props" class="text-right">
          <q-btn flat round size="sm" icon="visibility" color="blue" @click="verDetalle(props.row)" />
          <q-btn flat round size="sm" icon="edit" color="grey-7" @click="editarItem(props.row)" />
          <q-btn flat round size="sm" icon="delete" color="red" @click="borrarItem(props.row.id)" />
        </q-td>
      </template>

    </q-table>



    <q-dialog v-model="dialogoVisible">
      <q-card style="min-width: 400px">
        <q-card-section>
          <div class="text-h6">{{ esEdicion ? 'Editar' : 'Crear' }} Post</div>
        </q-card-section>

        <q-card-section>
          <q-input outlined v-model="formulario.title" label="Título (Title)" class="q-mb-md" />
          <q-input outlined v-model="formulario.body" label="Contenido (Body)" type="textarea" />
        </q-card-section>

        <q-card-actions align="right">
          <q-btn flat label="Cancelar" v-close-popup />
          <q-btn color="primary" label="Guardar" @click="guardarCambios" />
        </q-card-actions>
      </q-card>
    </q-dialog>

    <q-dialog v-model="modalDetalle">
  <q-card style="min-width: 400px">
    <q-card-section class="row items-center bg-blue text-white">
      <div class="text-h6">Detalle del Post #{{ postSeleccionado.id }}</div>
      <q-space />
      <q-btn icon="close" flat round dense v-close-popup class="text-white" />
    </q-card-section>

    <q-card-section class="q-pt-md">
      <div class="text-subtitle2 text-grey">Título:</div>
      <div class="text-body1 q-mb-md">{{ postSeleccionado.title }}</div>

      <q-separator class="q-mb-md" />

      <div class="text-subtitle2 text-grey">Contenido:</div>
      <div class="text-body2">{{ postSeleccionado.body }}</div>
      
      <div class="q-mt-md text-caption text-right text-grey-8">
        Publicado por Usuario ID: {{ postSeleccionado.userId }}
      </div>
    </q-card-section>

    <q-card-actions align="right">
      <q-btn flat label="Cerrar" color="primary" v-close-popup />
    </q-card-actions>
  </q-card>
</q-dialog>

  </q-page>
</template>

<script setup>
import { ref, onMounted, reactive } from 'vue';
import { usePostStore } from 'stores/posts'; 

const store = usePostStore();
const dialogoVisible = ref(false);
const esEdicion = ref(false);
const formulario = reactive({ id: null, title: '', body: '' });


const columns = [
  { name: 'id', align: 'left', label: 'ID', field: 'id', sortable: true },
  { name: 'title', align: 'left', label: 'TÍTULO DEL POST', field: 'title', sortable: true },
  { name: 'body', align: 'left', label: 'CONTENIDO', field: 'body' },
  { name: 'userId', align: 'center', label: 'Usuario ID', field: 'userId', sortable: true },
  { name: 'op', align: 'right', label: 'ACCIONES', field: 'op' } 
];

onMounted(() => {
  store.fetchPosts();
});

// Funciones simples del CRUD
function borrarItem(id) {
  if(confirm('¿Borrar?')) store.deletePost(id);
}

function abrirModalCrear() {
  esEdicion.value = false;
  formulario.title = '';
  formulario.body = '';
  dialogoVisible.value = true;
}

function editarItem(row) {
  esEdicion.value = true;
  formulario.id = row.id;
  formulario.title = row.title; 
  formulario.body = row.body;
  dialogoVisible.value = true;
}

function guardarCambios() {
  if (esEdicion.value) {
    store.updatePost(formulario.id, { title: formulario.title, body: formulario.body });
  } else {
    store.createPost({ title: formulario.title, body: formulario.body });
  }
  dialogoVisible.value = false;
}

const modalDetalle = ref(false);

const postSeleccionado = ref({}); 

function verDetalle(row) {
  postSeleccionado.value = row;
  modalDetalle.value = true;
}
</script>