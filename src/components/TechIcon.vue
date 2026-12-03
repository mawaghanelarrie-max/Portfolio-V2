<script setup>
defineProps({ name: { type: String, required: true } })
</script>

<template>
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
    <g v-if="name === 'network'"><rect x="8" y="2.5" width="8" height="5" rx="1"/><path d="M12 7.5v4M5 16v-4h14v4"/><rect x="2" y="16" width="6" height="5" rx="1"/><rect x="16" y="16" width="6" height="5" rx="1"/></g>
    <g v-else-if="name === 'layers'"><path d="m12 2.5 9.5 5.2-9.5 5.2-9.5-5.2zM2.5 12l9.5 5.2 9.5-5.2M2.5 16.3l9.5 5.2 9.5-5.2"/></g>
    <g v-else-if="name === 'disk'"><ellipse cx="12" cy="5.5" rx="8.5" ry="3.3"/><path d="M3.5 5.5v12.7c0 1.8 3.8 3.3 8.5 3.3s8.5-1.5 8.5-3.3V5.5M3.5 12c0 1.8 3.8 3.3 8.5 3.3s8.5-1.5 8.5-3.3"/></g>
    <g v-else-if="name === 'folder'"><path d="M3 7V5a1 1 0 0 1 1-1h5l2 3h9a1 1 0 0 1 1 1v10a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18z"/></g>
    <g v-else-if="name === 'feed'"><circle cx="5" cy="19" r="1" fill="currentColor"/><path d="M4.5 11a8.5 8.5 0 0 1 8.5 8.5M4.5 4a15.5 15.5 0 0 1 15.5 15.5"/></g>
  </svg>
</template>
