<template>
  <div>
    <h2>Fetch User by ID</h2>
    <form @submit.prevent="fetchUser">
      <div class="mb-3">
        <label for="userId" class="form-label">User ID</label>
        <input v-model="userId" id="userId" type="number" class="form-control" />
        <div v-if="error" class="text-danger mt-2">{{ error }}</div>
      </div>
      <button class="btn btn-success" type="submit">Fetch User</button>
    </form>

    <div v-if="user" class="mt-4">
      <h4>User Info:</h4>
      <p><strong>Name:</strong> {{ user.name }}</p>
      <p><strong>Email:</strong> {{ user.email }}</p>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      userId: '',
      user: null,
      error: ''
    }
  },
  methods: {
    async fetchUser() {
      this.error = ''
      this.user = null
      if (!this.userId || this.userId < 1) {
        this.error = 'Please enter a valid user ID.'
        return
      }

      try {
        const res = await fetch(`https://jsonplaceholder.typicode.com/users/${this.userId}`)
        if (!res.ok) throw new Error('User not found')
        this.user = await res.json()
      } catch (err) {
        this.error = err.message
      }
    }
  }
}
</script>
