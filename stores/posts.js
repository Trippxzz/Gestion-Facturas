import { defineStore } from 'pinia';
import axios from 'axios';

export const usePostStore = defineStore('posts', {
  state: () => ({
    posts: [],
    loading: false,
  }),
  actions: {
    async fetchPosts() {
      this.loading = true;
      try {
        const res = await axios.get('https://jsonplaceholder.typicode.com/posts');
        this.posts = res.data; 
      } catch (error) {
        console.error(error);
      } finally {
        this.loading = false;
      }
    },

    deletePost(id) {
      this.posts = this.posts.filter(p => p.id !== id);
    },

    createPost(nuevoPost) {
      this.posts.unshift({ ...nuevoPost, id: Date.now(), userId: 1 });
    },

    updatePost(id, data) {
       const index = this.posts.findIndex(p => p.id === id);
       if (index !== -1) this.posts[index] = { ...this.posts[index], ...data };
    }
  }
});