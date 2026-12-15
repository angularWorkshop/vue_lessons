<template>
<main class="screen">
  <article class="panel stack">
    <h1>Home</h1>
    <nav class="row links">
      <RouterLink to="/admin" class="to-admin">Admin</RouterLink>
      <RouterLink to="/admin/reports?period=month" class="to-reports">Monthly report</RouterLink>
    </nav>
  </article>
</main>
</template>
