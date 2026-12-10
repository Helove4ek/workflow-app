<script setup lang="ts">
import type { TicketRequest } from '~/utils/types'
import { currentUser } from '~/data/mockRequests'

const props = defineProps<{ comments: TicketRequest['comments'] }>()
const newComment = ref('')

function addComment() {
  const text = newComment.value.trim()
  if (!text) return
  props.comments.push({
    id: `c-${Date.now()}`,
    author: currentUser.name,
    time: new Date().toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' }),
    text
  })
  newComment.value = ''
}
</script>

<template>
  <div class="comments">
    <form class="comment-form" @submit.prevent="addComment">
      <label class="field-label" for="new-comment">Ваш комментарий</label>
      <textarea id="new-comment" v-model="newComment" rows="2" class="comment-input"
        placeholder="Напишите сообщение…" @keydown.ctrl.enter="addComment"></textarea>
      <div class="comment-actions">
        <AppButton type="submit" size="md" :disabled="!newComment.trim()">Отправить комментарий</AppButton>
      </div>
    </form>

    <div v-if="comments.length" class="comment-list">
      <div v-for="c in comments" :key="c.id" class="comment">
        <div class="comment-head">
          <span class="comment-author">{{ c.author }}</span>
          <span class="comment-time">{{ c.time }}</span>
        </div>
        <p class="comment-text">{{ c.text }}</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.comments {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}
.comment-form {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  margin-bottom: var(--space-3);
}
.field-label {
  font-size: 12px;
  font-weight: 600;
  color: var(--text-secondary);
}
.comment-input {
  padding: var(--space-3);
  background: var(--surface);
  border: 1px solid var(--border-strong);
  border-radius: var(--radius-md);
  color: var(--text-primary);
  font-size: 14px;
  resize: vertical;
  min-height: 60px;
}
.comment-input::placeholder { color: var(--text-muted); }
.comment-input:focus { border-color: var(--accent-purple); outline: 1px solid var(--accent-purple); }
.comment-actions { display: flex; justify-content: flex-start; }
.comment-list {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}
.comment {
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.comment-head {
  display: flex;
  align-items: baseline;
  gap: var(--space-3);
}
.comment-author {
  font-weight: 600;
  font-size: 12px;
  color: var(--text-secondary);
}
.comment-time {
  font-size: 12px;
  color: var(--text-muted);
}
.comment-text {
  font-size: 14px;
  color: var(--text-primary);
  line-height: 1.5;
}
</style>