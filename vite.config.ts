import { defineConfig, type Plugin } from "vite";
import { dispatch } from "./lib/http";

function attachApi(server: { middlewares: { use: Function } }): void {
  server.middlewares.use(
    (req: { url?: string; method?: string }, res: { statusCode: number; setHeader: Function; end: Function }, next: () => void) => {
      const result = dispatch(req.url ?? "", req.method ?? "GET");
      if (!result) {
        next();
        return;
      }
      res.statusCode = result.status;
      for (const [key, value] of Object.entries(result.headers)) {
        res.setHeader(key, value);
      }
      res.end(result.body);
    }
  );
}

function inconvenienceApi(): Plugin {
  return {
    name: "mild-inconvenience-api",
    configureServer(server) {
      attachApi(server);
    },
    configurePreviewServer(server) {
      attachApi(server);
    },
  };
}

export default defineConfig({
  base: "./",
  plugins: [inconvenienceApi()],
});
