import { createFileRoute, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/reciters")({
  component: RecitersLayout,
});

function RecitersLayout() {
  return <Outlet />;
}