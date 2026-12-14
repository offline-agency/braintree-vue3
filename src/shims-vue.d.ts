// Lets plain `tsc` consumers (e.g. TypeDoc) resolve `.vue` imports.
// vue-tsc and the declaration build use the real component types instead.
declare module '*.vue' {
  import type { DefineComponent } from 'vue'
  const component: DefineComponent<object, object, unknown>
  export default component
}
