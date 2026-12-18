import { renderToString } from "react-dom/server";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { MotionConfig } from "framer-motion";
import { StaticRouter } from "react-router-dom/server";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AppRoutes } from "./App";

export function render(url = "/sonkarsonu/") {
  const queryClient = new QueryClient();
  return renderToString(
    <QueryClientProvider client={queryClient}>
      <MotionConfig reducedMotion="user">
        <TooltipProvider>
          <StaticRouter basename="/sonkarsonu" location={url}>
            <AppRoutes />
          </StaticRouter>
        </TooltipProvider>
      </MotionConfig>
    </QueryClientProvider>
  );
}
