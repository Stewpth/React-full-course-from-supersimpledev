import type axios from "axios";

// we can access the axios on the browser but it needs to determine the type of axios.
// instead of declaring the type of axios every file. we declare it as a global.
declare global {
  interface Window {
    axios: typeof axios;
  }
}

export {};
