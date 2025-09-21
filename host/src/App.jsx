import "./App.css";
import { Suspense, lazy } from "react";
const RemoteApp = lazy(() => import("remote_app/App"));


export function App() {
  return (
    <main className="host">
      <h1 className="heading">Rspack Host</h1>
      <Suspense fallback={<p className="loading_message">Loading remote module...</p>}>
        <RemoteApp />
      </Suspense>
    </main>
  );
}
