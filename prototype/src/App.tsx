import { lazy, Suspense } from "react";
import { Store } from "./app/Store";
import { Workspace } from "./features/workspace/Workspace";
const ModuleReview = lazy(() => import("./features/module-review/ModuleReview").then(
  (module) => ({ default: module.ModuleReview }),
));

export default function App() {
  if (new URLSearchParams(window.location.search).get("review") === "modules") {
    return (
      <Suspense fallback={<p role="status">正在载入新模块评审…</p>}>
        <ModuleReview />
      </Suspense>
    );
  }
  return (
    <Store>
      <Workspace />
    </Store>
  );
}
