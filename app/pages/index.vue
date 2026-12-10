<script setup lang="ts">
definePageMeta({ layout: 'public' })
useSeoMeta({
  title: 'WorkFlow — поддержка, в которой ничего не теряется',
  description: 'Управляйте заявками, назначайте исполнителей и держите сроки под контролем'
})
</script>

<template>
  <div class="home">
    <section class="hero container">
      <div class="hero-inner">
        <div class="hero-text">
          <div class="hero-eyebrow">ЗАЯВКИ · КОМАНДА · РЕЗУЛЬТАТ</div>
          <h1 class="hero-title">Поддержка, в которой<br />ничего не теряется</h1>
          <p class="hero-subtitle">
            От первого обращения до решения — управляйте заявками, назначайте исполнителей и держите сроки под контролем.
          </p>
          <div class="hero-actions">
            <AppButton variant="primary" size="md" @click="navigateTo('/login')">Начать работу</AppButton>
          </div>
        </div>
        <div class="hero-visual" aria-hidden="true">
          <div class="octagon-ring">
            <div class="octagon octagon-top"></div>
            <div class="octagon octagon-bottom"></div>
          </div>
        </div>
      </div>
    </section>

    <section class="steps container">
      <div class="step-card"><span class="step-num">01</span> Создайте заявку</div>
      <div class="step-card"><span class="step-num">02</span> Назначьте исполнителя</div>
      <div class="step-card"><span class="step-num">03</span> Подтвердите решение</div>
    </section>

    <section class="features container">
      <h2 class="features-title">Одна система для всей команды</h2>
      <div class="features-grid">
        <div class="feature-card">
          <h3 class="feature-title">Все обращения рядом</h3>
          <p class="feature-text">Статусы, приоритеты и история общения.</p>
        </div>
        <div class="feature-card">
          <h3 class="feature-title">Понятная ответственность</h3>
          <p class="feature-text">У каждой заявки есть исполнитель.</p>
        </div>
        <div class="feature-card">
          <h3 class="feature-title">Контроль сроков</h3>
          <p class="feature-text">Сроки реакции и решения всегда видны.</p>
        </div>
      </div>
    </section>

    <footer class="home-footer container">
      <span>WorkFlow © 2026</span>
      <span>Помощь · FAQ</span>
    </footer>
  </div>
</template>

<style scoped>
.home {
  display: flex;
  flex-direction: column;
  flex: 1;
}
.hero {
  padding-top: var(--space-7);
  padding-bottom: var(--space-6);
}
.hero-inner {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-6);
  align-items: center;
}
.hero-eyebrow {
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.12em;
  color: var(--text-secondary);
  margin-bottom: var(--space-4);
}
.hero-title {
  font-size: clamp(34px, 6vw, 52px);
  font-weight: 700;
  color: var(--text-white);
  line-height: 1.08;
  margin-bottom: var(--space-4);
}
.hero-subtitle {
  font-size: 14px;
  color: var(--text-secondary);
  max-width: 460px;
  line-height: 1.6;
  margin-bottom: var(--space-6);
}
.hero-visual {
  display: none;
  justify-content: center;
}
.octagon-ring { position: relative; width: 240px; height: 240px; }
.octagon { position: absolute; width: 160px; height: 160px; left: 40px; }
.octagon-top {
  top: 20px;
  clip-path: polygon(30% 0, 70% 0, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0 70%, 0 30%);
  background: linear-gradient(135deg, #79cee8, #5b8def);
}
.octagon-bottom {
  top: 60px;
  clip-path: polygon(30% 0, 70% 0, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0 70%, 0 30%);
  background: linear-gradient(135deg, #7b61ff, #e14ed2);
  opacity: 0.85;
}
.steps {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-3);
  padding-bottom: var(--space-6);
}
.step-card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  padding: var(--space-4) var(--space-5);
  font-size: 16px;
  font-weight: 600;
  color: var(--text-white);
}
.step-num {
  margin-right: 8px;
  color: var(--text-muted);
}
.features {
  padding-bottom: var(--space-7);
}
.features-title {
  font-size: 28px;
  color: var(--text-white);
  margin-bottom: var(--space-5);
}
.features-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-3);
}
.feature-card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  padding: var(--space-5);
}
.feature-title {
  font-size: 16px;
  font-weight: 600;
  color: var(--text-white);
  margin-bottom: 4px;
}
.feature-text {
  font-size: 14px;
  color: var(--text-secondary);
}
.home-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: var(--space-4);
  padding-bottom: var(--space-4);
  border-top: 1px solid var(--border);
  color: var(--text-secondary);
  font-size: 12px;
}

@media (min-width: 768px) {
  .hero-inner { grid-template-columns: 1.2fr 0.8fr; }
  .hero-visual { display: flex; }
  .steps { grid-template-columns: repeat(3, 1fr); }
  .features-grid { grid-template-columns: repeat(3, 1fr); }
}
</style>