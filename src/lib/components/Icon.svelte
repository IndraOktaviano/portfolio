<script>
  import Icon from '@iconify/svelte';

  let {
    icon,
    width = '1em',
    height = '1em',
    class: className = '',
    style = '',
    ...rest
  } = $props();
</script>

<Icon
  {icon}
  {width}
  {height}
  class={className}
  {style}
  {...rest}
/>