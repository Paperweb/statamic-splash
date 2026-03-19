import { computed, getCurrentInstance } from 'vue'

// Fieldtype composable for Vue 3 compatibility
// This replaces the Vue 2 Fieldtype mixin
export function useFieldtype() {
  // In Statamic 6, meta data is passed as props to the component
  // We need to access it from the component instance
  
  return {
    meta: computed(() => {
      // Try to get meta from component props (Statamic 6 way)
      const instance = getCurrentInstance()
      if (instance && instance.props && instance.props.meta) {
        return instance.props.meta
      }
      
      // Fallback to global setup
      if (window.__STATAMIC_SPLASH_FIELDTYPE__) {
        return window.__STATAMIC_SPLASH_FIELDTYPE__.meta || {}
      }
      
      return {}
    }),
    config: computed(() => {
      const instance = getCurrentInstance()
      if (instance && instance.props && instance.props.config) {
        return instance.props.config
      }
      
      if (window.__STATAMIC_SPLASH_FIELDTYPE__) {
        return window.__STATAMIC_SPLASH_FIELDTYPE__.config || {}
      }
      
      return {}
    }),
    value: computed(() => {
      const instance = getCurrentInstance()
      if (instance && instance.props && instance.props.modelValue !== undefined) {
        return instance.props.modelValue
      }
      
      if (window.__STATAMIC_SPLASH_FIELDTYPE__) {
        return window.__STATAMIC_SPLASH_FIELDTYPE__.value || null
      }
      
      return null
    }),
  }
}

// Helper to set up the fieldtype instance
export function setupFieldtypeInstance(component) {
  window.__STATAMIC_SPLASH_FIELDTYPE__ = component
}
