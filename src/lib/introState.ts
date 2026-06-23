export let isInitialLoad = true;

if (typeof window !== "undefined") {
  // Deshabilitar isInitialLoad después de que la aplicación haya montado inicialmente.
  // Cualquier navegación SPA posterior verá esto como false.
  setTimeout(() => {
    isInitialLoad = false;
  }, 100);
}
