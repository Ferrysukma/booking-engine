<template>
  <UPopover mode="hover" enable-touch :close-delay="300" :content="{
      align: 'start',
      side: 'right',
    }">
    <div class="flex items-center cursor-pointer text-xs text_primary mt-1" label="Open" color="neutral" variant="subtle">
      <UIcon name="line-md:alert-circle mr-1" class="size-4" /> Info Facility
    </div>

    <template #content>
      <slot />
    </template>
  </UPopover>
</template>