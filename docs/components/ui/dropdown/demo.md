<pre><div class="relative group/copy rounded-lg"><div class=""><pre class="code-block__code !my-0 !rounded-lg !text-sm !leading-relaxed"><code><span><span># Dropdown Demos
</span></span><span>
</span><span><script setup>
</span><span>import { ref } from 'vue'
</span><span>
</span><span>// Single value selection
</span><span>const singleValue = ref(null)
</span><span>
</span><span>// Multiple selection
</span><span>const multipleValue = ref([])
</span><span>
</span><span>// Hover trigger
</span><span>const hoverValue = ref(null)
</span><span>
</span><span>// Custom data structure
</span><span>const customSelected = ref(null)
</span><span>
</span><span>// Searchable dropdown
</span><span>const searchTerm = ref('')
</span><span>const searchResults = ref(null)
</span><span>
</span><span>// Basic options - standard format
</span><span>const fruitOptions = [
</span><span>  { label: 'Apple', value: 'apple' },
</span><span>  { label: 'Banana', value: 'banana' },
</span><span>  { label: 'Cherry', value: 'cherry' },
</span><span>  { label: 'Orange', value: 'orange' },
</span><span>  { label: 'Strawberry', value: 'strawberry' },
</span><span>]
</span><span>
</span><span>// Options with icons
</span><span>const userOptions = [
</span><span>  { label: 'John Doe', value: 'john', icon: '👨' },
</span><span>  { label: 'Jane Smith', value: 'jane', icon: '👩' },
</span><span>  { label: 'Bob Johnson', value: 'bob', icon: '👨' },
</span><span>  { label: 'Alice Brown', value: 'alice', icon: '👩' },
</span><span>  { label: 'Sam Wilson (Disabled)', value: 'sam', disabled: true, icon: '👨' },
</span><span>]
</span><span>
</span><span>// Custom data structure
</span><span>const customUsers = [
</span><span>  { id: 1, fullName: "John Doe", role: "Admin", avatar: "👨‍💼" },
</span><span>  { id: 2, fullName: "Jane Smith", role: "Developer", avatar: "👩‍💻" },
</span><span>  { id: 3, fullName: "Alex Johnson", role: "Designer", avatar: "🎨" },
</span><span>  { id: 4, fullName: "Sam Wilson", role: "Manager", avatar: "👨‍💼" }
</span><span>]
</span><span>
</span><span>// For searchable dropdown
</span><span>const countries = [
</span><span>  { label: 'United States', value: 'us' },
</span><span>  { label: 'Canada', value: 'ca' },
</span><span>  { label: 'United Kingdom', value: 'uk' },
</span><span>  { label: 'Australia', value: 'au' },
</span><span>  { label: 'Germany', value: 'de' },
</span><span>  { label: 'France', value: 'fr' },
</span><span>  { label: 'Italy', value: 'it' },
</span><span>  { label: 'Japan', value: 'jp' },
</span><span>  { label: 'China', value: 'cn' },
</span><span>  { label: 'Brazil', value: 'br' },
</span><span>  { label: 'India', value: 'in' },
</span><span>  { label: 'Mexico', value: 'mx' },
</span><span>  { label: 'South Korea', value: 'kr' },
</span><span>  { label: 'Russia', value: 'ru' },
</span><span>  { label: 'Spain', value: 'es' },
</span><span>]
</span><span>
</span><span>// Computed for search filtering
</span><span>const filteredCountries = computed(() => {
</span><span>  if (!searchTerm.value) return countries
</span><span>  return countries.filter(country => 
</span><span>    country.label.toLowerCase().includes(searchTerm.value.toLowerCase())
</span><span>  )
</span><span>})
</span><span>
</span><span>// Methods
</span><span>const openSearchDropdown = () => {
</span><span>  // This would normally reference a dropdown ref
</span><span>  // In real usage: searchDropdownRef.value?.openDropdown()
</span><span>}
</span><span></script>
</span><span>
</span><span>## Basic Dropdown
</span><span>
</span><span>A simple dropdown with standard options.
</span><span>
</span><span><div class="demo-container">
</span><span>  <p>Selected fruit: {{ singleValue }}</p>
</span><span>  <ODropdown
</span><span>    v-model="singleValue"
</span><span>    :items="fruitOptions"
</span><span>    label="Select a fruit"
</span><span>  />
</span><span></div>
</span><span>
</span><span>```vue
</span><span><template>
</span><span>  <ODropdown
</span><span>    v-model="selected"
</span><span>    :items="options"
</span><span>    label="Select a fruit"
</span><span>  />
</span><span></template>
</span><span>
</span><span><script setup>
</span><span>import { ref } from 'vue'
</span><span>
</span><span>const selected = ref(null)
</span><span>const options = [
</span><span>  { label: 'Apple', value: 'apple' },
</span><span>  { label: 'Banana', value: 'banana' },
</span><span>  { label: 'Cherry', value: 'cherry' },
</span><span>  // ...more options
</span><span>]
</span><span></script></span></code></pre></div></div></pre>

## Multiple Selection

Allow selecting multiple options with the `multiple` prop.

<div class="demo-container">
  <p>Selected fruits: {{ multipleValue }}</p>
  <ODropdown
    v-model="multipleValue"
    :items="fruitOptions"
    label="Select fruits"
    :multiple="true"
  />
</div>
<pre><div class="relative group/copy rounded-lg"><div class="sticky opacity-0 group-hover/copy:opacity-100 top-2 py-2 h-12 w-0 float-right"><div class="absolute right-0 h-8 px-2 items-center inline-flex"><button class="inline-flex
  items-center
  justify-center
  relative
  shrink-0
  can-focus
  select-none
  disabled:pointer-events-none
  disabled:opacity-50
  disabled:shadow-none
  disabled:drop-shadow-none text-text-300
          border-transparent
          transition
          font-styrene
          duration-300
          ease-[cubic-bezier(0.165,0.85,0.45,1)]
          hover:bg-bg-400
          aria-pressed:bg-bg-400
          aria-checked:bg-bg-400
          aria-expanded:bg-bg-300
          hover:text-text-100
          aria-pressed:text-text-100
          aria-checked:text-text-100
          aria-expanded:text-text-100 h-8 w-8 rounded-md active:scale-95 backdrop-blur-md" type="button" aria-label="Copy to clipboard" data-state="closed"><div class="relative"><svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="currentColor" viewBox="0 0 256 256" class="transition-all opacity-100 scale-100"><path d="M200,32H163.74a47.92,47.92,0,0,0-71.48,0H56A16,16,0,0,0,40,48V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V48A16,16,0,0,0,200,32Zm-72,0a32,32,0,0,1,32,32H96A32,32,0,0,1,128,32Zm72,184H56V48H82.75A47.93,47.93,0,0,0,80,64v8a8,8,0,0,0,8,8h80a8,8,0,0,0,8-8V64a47.93,47.93,0,0,0-2.75-16H200Z"></path></svg><svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="currentColor" viewBox="0 0 256 256" class="absolute top-0 left-0 transition-all opacity-0 scale-50"><path d="M229.66,77.66l-128,128a8,8,0,0,1-11.32,0l-56-56a8,8,0,0,1,11.32-11.32L96,188.69,218.34,66.34a8,8,0,0,1,11.32,11.32Z"></path></svg></div></button></div></div><div class="text-text-500 text-xs p-3.5 pb-0">vue</div><div class=""><pre class="code-block__code !my-0 !rounded-lg !text-sm !leading-relaxed"><code class="language-vue"><span><span><template>
</span></span><span>  <ODropdown
</span><span>    v-model="selected"
</span><span>    :items="options"
</span><span>    label="Select fruits"
</span><span>    :multiple="true"
</span><span>  />
</span><span></template>
</span><span>
</span><span><script setup>
</span><span>import { ref } from 'vue'
</span><span>
</span><span>const selected = ref([])
</span><span>const options = [
</span><span>  // options here
</span><span>]
</span><span></script></span></code></pre></div></div></pre>

## Hover Trigger

Open the dropdown on hover instead of click.

<div class="demo-container">
  <p>Selected: {{ hoverValue }}</p>
  <ODropdown
    v-model="hoverValue"
    :items="fruitOptions"
    label="Hover to open"
    triggerType="hover"
  />
</div>
<pre><div class="relative group/copy rounded-lg"><div class="sticky opacity-0 group-hover/copy:opacity-100 top-2 py-2 h-12 w-0 float-right"><div class="absolute right-0 h-8 px-2 items-center inline-flex"><button class="inline-flex
  items-center
  justify-center
  relative
  shrink-0
  can-focus
  select-none
  disabled:pointer-events-none
  disabled:opacity-50
  disabled:shadow-none
  disabled:drop-shadow-none text-text-300
          border-transparent
          transition
          font-styrene
          duration-300
          ease-[cubic-bezier(0.165,0.85,0.45,1)]
          hover:bg-bg-400
          aria-pressed:bg-bg-400
          aria-checked:bg-bg-400
          aria-expanded:bg-bg-300
          hover:text-text-100
          aria-pressed:text-text-100
          aria-checked:text-text-100
          aria-expanded:text-text-100 h-8 w-8 rounded-md active:scale-95 backdrop-blur-md" type="button" aria-label="Copy to clipboard" data-state="closed"><div class="relative"><svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="currentColor" viewBox="0 0 256 256" class="transition-all opacity-100 scale-100"><path d="M200,32H163.74a47.92,47.92,0,0,0-71.48,0H56A16,16,0,0,0,40,48V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V48A16,16,0,0,0,200,32Zm-72,0a32,32,0,0,1,32,32H96A32,32,0,0,1,128,32Zm72,184H56V48H82.75A47.93,47.93,0,0,0,80,64v8a8,8,0,0,0,8,8h80a8,8,0,0,0,8-8V64a47.93,47.93,0,0,0-2.75-16H200Z"></path></svg><svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="currentColor" viewBox="0 0 256 256" class="absolute top-0 left-0 transition-all opacity-0 scale-50"><path d="M229.66,77.66l-128,128a8,8,0,0,1-11.32,0l-56-56a8,8,0,0,1,11.32-11.32L96,188.69,218.34,66.34a8,8,0,0,1,11.32,11.32Z"></path></svg></div></button></div></div><div class="text-text-500 text-xs p-3.5 pb-0">vue</div><div class=""><pre class="code-block__code !my-0 !rounded-lg !text-sm !leading-relaxed"><code class="language-vue"><span><span><ODropdown
</span></span><span>  v-model="selected"
</span><span>  :items="options"
</span><span>  label="Hover to open"
</span><span>  triggerType="hover"
</span><span>/></span></code></pre></div></div></pre>

## With Icons

Add icons to dropdown items for better visual indication.

<div class="demo-container">
  <ODropdown
    :items="userOptions"
    label="Select user"
  />
</div>
<pre><div class="relative group/copy rounded-lg"><div class="sticky opacity-0 group-hover/copy:opacity-100 top-2 py-2 h-12 w-0 float-right"><div class="absolute right-0 h-8 px-2 items-center inline-flex"><button class="inline-flex
  items-center
  justify-center
  relative
  shrink-0
  can-focus
  select-none
  disabled:pointer-events-none
  disabled:opacity-50
  disabled:shadow-none
  disabled:drop-shadow-none text-text-300
          border-transparent
          transition
          font-styrene
          duration-300
          ease-[cubic-bezier(0.165,0.85,0.45,1)]
          hover:bg-bg-400
          aria-pressed:bg-bg-400
          aria-checked:bg-bg-400
          aria-expanded:bg-bg-300
          hover:text-text-100
          aria-pressed:text-text-100
          aria-checked:text-text-100
          aria-expanded:text-text-100 h-8 w-8 rounded-md active:scale-95 backdrop-blur-md" type="button" aria-label="Copy to clipboard" data-state="closed"><div class="relative"><svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="currentColor" viewBox="0 0 256 256" class="transition-all opacity-100 scale-100"><path d="M200,32H163.74a47.92,47.92,0,0,0-71.48,0H56A16,16,0,0,0,40,48V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V48A16,16,0,0,0,200,32Zm-72,0a32,32,0,0,1,32,32H96A32,32,0,0,1,128,32Zm72,184H56V48H82.75A47.93,47.93,0,0,0,80,64v8a8,8,0,0,0,8,8h80a8,8,0,0,0,8-8V64a47.93,47.93,0,0,0-2.75-16H200Z"></path></svg><svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="currentColor" viewBox="0 0 256 256" class="absolute top-0 left-0 transition-all opacity-0 scale-50"><path d="M229.66,77.66l-128,128a8,8,0,0,1-11.32,0l-56-56a8,8,0,0,1,11.32-11.32L96,188.69,218.34,66.34a8,8,0,0,1,11.32,11.32Z"></path></svg></div></button></div></div><div class="text-text-500 text-xs p-3.5 pb-0">vue</div><div class=""><pre class="code-block__code !my-0 !rounded-lg !text-sm !leading-relaxed"><code class="language-vue"><span><span><template>
</span></span><span>  <ODropdown
</span><span>    v-model="selected"
</span><span>    :items="users"
</span><span>    label="Select user"
</span><span>  />
</span><span></template>
</span><span>
</span><span><script setup>
</span><span>const users = [
</span><span>  { label: 'John Doe', value: 'john', icon: '👨' },
</span><span>  { label: 'Jane Smith', value: 'jane', icon: '👩' },
</span><span>  { label: 'Bob Johnson', value: 'bob', icon: '👨' },
</span><span>  { label: 'Sam Wilson', value: 'sam', disabled: true, icon: '👨' },
</span><span>]
</span><span></script></span></code></pre></div></div></pre>

## Custom Trigger

Customize the dropdown trigger using slots.

<div class="demo-container">
  <ODropdown
    :items="fruitOptions"
    label="Select fruit"
  >
    <template #trigger>
      <button style="padding: 8px 16px; background: #8B5CF6; color: white; border: none; border-radius: 4px;">
        Custom Trigger ▼
      </button>
    </template>
  </ODropdown>
</div>
<pre><div class="relative group/copy rounded-lg"><div class="sticky opacity-0 group-hover/copy:opacity-100 top-2 py-2 h-12 w-0 float-right"><div class="absolute right-0 h-8 px-2 items-center inline-flex"><button class="inline-flex
  items-center
  justify-center
  relative
  shrink-0
  can-focus
  select-none
  disabled:pointer-events-none
  disabled:opacity-50
  disabled:shadow-none
  disabled:drop-shadow-none text-text-300
          border-transparent
          transition
          font-styrene
          duration-300
          ease-[cubic-bezier(0.165,0.85,0.45,1)]
          hover:bg-bg-400
          aria-pressed:bg-bg-400
          aria-checked:bg-bg-400
          aria-expanded:bg-bg-300
          hover:text-text-100
          aria-pressed:text-text-100
          aria-checked:text-text-100
          aria-expanded:text-text-100 h-8 w-8 rounded-md active:scale-95 backdrop-blur-md" type="button" aria-label="Copy to clipboard" data-state="closed"><div class="relative"><svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="currentColor" viewBox="0 0 256 256" class="transition-all opacity-100 scale-100"><path d="M200,32H163.74a47.92,47.92,0,0,0-71.48,0H56A16,16,0,0,0,40,48V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V48A16,16,0,0,0,200,32Zm-72,0a32,32,0,0,1,32,32H96A32,32,0,0,1,128,32Zm72,184H56V48H82.75A47.93,47.93,0,0,0,80,64v8a8,8,0,0,0,8,8h80a8,8,0,0,0,8-8V64a47.93,47.93,0,0,0-2.75-16H200Z"></path></svg><svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="currentColor" viewBox="0 0 256 256" class="absolute top-0 left-0 transition-all opacity-0 scale-50"><path d="M229.66,77.66l-128,128a8,8,0,0,1-11.32,0l-56-56a8,8,0,0,1,11.32-11.32L96,188.69,218.34,66.34a8,8,0,0,1,11.32,11.32Z"></path></svg></div></button></div></div><div class="text-text-500 text-xs p-3.5 pb-0">vue</div><div class=""><pre class="code-block__code !my-0 !rounded-lg !text-sm !leading-relaxed"><code class="language-vue"><span><span><ODropdown :items="options" label="Select fruit">
</span></span><span>  <template #trigger>
</span><span>    <button class="custom-button">
</span><span>      Custom Trigger ▼
</span><span>    </button>
</span><span>  </template>
</span><span></ODropdown></span></code></pre></div></div></pre>

## Placement Options

Control the dropdown placement with the `placement` prop.

<div class="demo-container" style="display: flex; gap: 10px; flex-wrap: wrap;">
  <ODropdown
    :items="fruitOptions"
    label="Bottom"
    placement="bottom"
  />
<ODropdown
 :items="fruitOptions"
 label="Top"
 placement="top"
/>

`<ODropdown
 :items="fruitOptions"
 label="Right"
 placement="right"
/>`

`<ODropdown
 :items="fruitOptions"
 label="Left"
 placement="left"
/>`

</div>
<pre><div class="relative group/copy rounded-lg"><div class="sticky opacity-0 group-hover/copy:opacity-100 top-2 py-2 h-12 w-0 float-right"><div class="absolute right-0 h-8 px-2 items-center inline-flex"><button class="inline-flex
  items-center
  justify-center
  relative
  shrink-0
  can-focus
  select-none
  disabled:pointer-events-none
  disabled:opacity-50
  disabled:shadow-none
  disabled:drop-shadow-none text-text-300
          border-transparent
          transition
          font-styrene
          duration-300
          ease-[cubic-bezier(0.165,0.85,0.45,1)]
          hover:bg-bg-400
          aria-pressed:bg-bg-400
          aria-checked:bg-bg-400
          aria-expanded:bg-bg-300
          hover:text-text-100
          aria-pressed:text-text-100
          aria-checked:text-text-100
          aria-expanded:text-text-100 h-8 w-8 rounded-md active:scale-95 backdrop-blur-md" type="button" aria-label="Copy to clipboard" data-state="closed"><div class="relative"><svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="currentColor" viewBox="0 0 256 256" class="transition-all opacity-100 scale-100"><path d="M200,32H163.74a47.92,47.92,0,0,0-71.48,0H56A16,16,0,0,0,40,48V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V48A16,16,0,0,0,200,32Zm-72,0a32,32,0,0,1,32,32H96A32,32,0,0,1,128,32Zm72,184H56V48H82.75A47.93,47.93,0,0,0,80,64v8a8,8,0,0,0,8,8h80a8,8,0,0,0,8-8V64a47.93,47.93,0,0,0-2.75-16H200Z"></path></svg><svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="currentColor" viewBox="0 0 256 256" class="absolute top-0 left-0 transition-all opacity-0 scale-50"><path d="M229.66,77.66l-128,128a8,8,0,0,1-11.32,0l-56-56a8,8,0,0,1,11.32-11.32L96,188.69,218.34,66.34a8,8,0,0,1,11.32,11.32Z"></path></svg></div></button></div></div><div class="text-text-500 text-xs p-3.5 pb-0">vue</div><div class=""><pre class="code-block__code !my-0 !rounded-lg !text-sm !leading-relaxed"><code class="language-vue"><span><span><ODropdown :items="options" label="Bottom" placement="bottom" />
</span></span><span><ODropdown :items="options" label="Top" placement="top" />
</span><span><ODropdown :items="options" label="Right" placement="right" />
</span><span><ODropdown :items="options" label="Left" placement="left" /></span></code></pre></div></div></pre>





## Custom Data Structure

Use custom object properties with `textKey` and `valueKey`.

<div class="demo-container">
  <p>Selected User ID: {{ customSelected }}</p>
  <ODropdown
    v-model="customSelected"
    :items="customUsers"
    label="Select a user"
    textKey="fullName"
    valueKey="id"
  >
    <template #item="{ item, active }">
      <div style="display: flex; align-items: center;">
        <span style="margin-right: 8px;">{{ item.avatar }}</span>
        <div>
          <div>{{ item.fullName }}</div>
          <div style="font-size: 0.75rem; color: #6B7280;">{{ item.role }}</div>
        </div>
      </div>
    </template>
  </ODropdown>
</div>
<pre><div class="relative group/copy rounded-lg"><div class="sticky opacity-0 group-hover/copy:opacity-100 top-2 py-2 h-12 w-0 float-right"><div class="absolute right-0 h-8 px-2 items-center inline-flex"><button class="inline-flex
  items-center
  justify-center
  relative
  shrink-0
  can-focus
  select-none
  disabled:pointer-events-none
  disabled:opacity-50
  disabled:shadow-none
  disabled:drop-shadow-none text-text-300
          border-transparent
          transition
          font-styrene
          duration-300
          ease-[cubic-bezier(0.165,0.85,0.45,1)]
          hover:bg-bg-400
          aria-pressed:bg-bg-400
          aria-checked:bg-bg-400
          aria-expanded:bg-bg-300
          hover:text-text-100
          aria-pressed:text-text-100
          aria-checked:text-text-100
          aria-expanded:text-text-100 h-8 w-8 rounded-md active:scale-95 backdrop-blur-md" type="button" aria-label="Copy to clipboard" data-state="closed"><div class="relative"><svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="currentColor" viewBox="0 0 256 256" class="transition-all opacity-100 scale-100"><path d="M200,32H163.74a47.92,47.92,0,0,0-71.48,0H56A16,16,0,0,0,40,48V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V48A16,16,0,0,0,200,32Zm-72,0a32,32,0,0,1,32,32H96A32,32,0,0,1,128,32Zm72,184H56V48H82.75A47.93,47.93,0,0,0,80,64v8a8,8,0,0,0,8,8h80a8,8,0,0,0,8-8V64a47.93,47.93,0,0,0-2.75-16H200Z"></path></svg><svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="currentColor" viewBox="0 0 256 256" class="absolute top-0 left-0 transition-all opacity-0 scale-50"><path d="M229.66,77.66l-128,128a8,8,0,0,1-11.32,0l-56-56a8,8,0,0,1,11.32-11.32L96,188.69,218.34,66.34a8,8,0,0,1,11.32,11.32Z"></path></svg></div></button></div></div><div class="text-text-500 text-xs p-3.5 pb-0">vue</div><div class=""><pre class="code-block__code !my-0 !rounded-lg !text-sm !leading-relaxed"><code class="language-vue"><span><span><template>
</span></span><span>  <ODropdown
</span><span>    v-model="selected"
</span><span>    :items="users"
</span><span>    label="Select a user"
</span><span>    textKey="fullName"
</span><span>    valueKey="id"
</span><span>  >
</span><span>    <template #item="{ item, active }">
</span><span>      <div class="user-item">
</span><span>        <span class="avatar">{{ item.avatar }}</span>
</span><span>        <div class="user-info">
</span><span>          <div class="name">{{ item.fullName }}</div>
</span><span>          <div class="role">{{ item.role }}</div>
</span><span>        </div>
</span><span>      </div>
</span><span>    </template>
</span><span>  </ODropdown>
</span><span></template>
</span><span>
</span><span><script setup>
</span><span>const users = [
</span><span>  { id: 1, fullName: "John Doe", role: "Admin", avatar: "👨‍💼" },
</span><span>  { id: 2, fullName: "Jane Smith", role: "Developer", avatar: "👩‍💻" },
</span><span>  // ...more users
</span><span>]
</span><span></script></span></code></pre></div></div></pre>

## Searchable Dropdown

Create a searchable dropdown by customizing the trigger slot.

<div class="demo-container">
  <p>Selected country: {{ searchResults }}</p>
  <ODropdown
    v-model="searchResults"
    :items="filteredCountries"
    label="Search countries"
    placement="bottom-start"
  >
    <template #trigger>
      <div style="position: relative;">
        <input
          type="text"
          v-model="searchTerm"
          placeholder="Type to search countries..."
          style="padding: 8px 12px; border: 1px solid #d1d5db; border-radius: 4px; width: 250px;"
          @focus="openSearchDropdown"
        />
      </div>
    </template>
  </ODropdown>
</div>
<pre><div class="relative group/copy rounded-lg"><div class="sticky opacity-0 group-hover/copy:opacity-100 top-2 py-2 h-12 w-0 float-right"><div class="absolute right-0 h-8 px-2 items-center inline-flex"><button class="inline-flex
  items-center
  justify-center
  relative
  shrink-0
  can-focus
  select-none
  disabled:pointer-events-none
  disabled:opacity-50
  disabled:shadow-none
  disabled:drop-shadow-none text-text-300
          border-transparent
          transition
          font-styrene
          duration-300
          ease-[cubic-bezier(0.165,0.85,0.45,1)]
          hover:bg-bg-400
          aria-pressed:bg-bg-400
          aria-checked:bg-bg-400
          aria-expanded:bg-bg-300
          hover:text-text-100
          aria-pressed:text-text-100
          aria-checked:text-text-100
          aria-expanded:text-text-100 h-8 w-8 rounded-md active:scale-95 backdrop-blur-md" type="button" aria-label="Copy to clipboard" data-state="closed"><div class="relative"><svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="currentColor" viewBox="0 0 256 256" class="transition-all opacity-100 scale-100"><path d="M200,32H163.74a47.92,47.92,0,0,0-71.48,0H56A16,16,0,0,0,40,48V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V48A16,16,0,0,0,200,32Zm-72,0a32,32,0,0,1,32,32H96A32,32,0,0,1,128,32Zm72,184H56V48H82.75A47.93,47.93,0,0,0,80,64v8a8,8,0,0,0,8,8h80a8,8,0,0,0,8-8V64a47.93,47.93,0,0,0-2.75-16H200Z"></path></svg><svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="currentColor" viewBox="0 0 256 256" class="absolute top-0 left-0 transition-all opacity-0 scale-50"><path d="M229.66,77.66l-128,128a8,8,0,0,1-11.32,0l-56-56a8,8,0,0,1,11.32-11.32L96,188.69,218.34,66.34a8,8,0,0,1,11.32,11.32Z"></path></svg></div></button></div></div><div class="text-text-500 text-xs p-3.5 pb-0">vue</div><div class=""><pre class="code-block__code !my-0 !rounded-lg !text-sm !leading-relaxed"><code class="language-vue"><span><span><template>
</span></span><span>  <ODropdown
</span><span>    v-model="selected"
</span><span>    :items="filteredItems"
</span><span>    label="Search"
</span><span>    ref="dropdownRef"
</span><span>  >
</span><span>    <template #trigger>
</span><span>      <div class="search-container">
</span><span>        <input
</span><span>          type="text"
</span><span>          v-model="searchTerm"
</span><span>          placeholder="Type to search..."
</span><span>          @focus="openDropdown"
</span><span>        />
</span><span>      </div>
</span><span>    </template>
</span><span>  </ODropdown>
</span><span></template>
</span><span>
</span><span><script setup>
</span><span>import { ref, computed } from 'vue'
</span><span>
</span><span>const searchTerm = ref('')
</span><span>const selected = ref(null)
</span><span>const dropdownRef = ref(null)
</span><span>
</span><span>const allItems = [
</span><span>  { label: 'Option 1', value: 1 },
</span><span>  { label: 'Option 2', value: 2 },
</span><span>  // More items...
</span><span>]
</span><span>
</span><span>const filteredItems = computed(() => {
</span><span>  if (!searchTerm.value) return allItems
</span><span>  return allItems.filter(item => 
</span><span>    item.label.toLowerCase().includes(searchTerm.value.toLowerCase())
</span><span>  )
</span><span>})
</span><span>
</span><span>const openDropdown = () => {
</span><span>  dropdownRef.value?.openDropdown()
</span><span>}
</span><span></script></span></code></pre></div></div></pre>
