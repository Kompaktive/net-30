import { SocketInitializer } from "@/components/atoms/SocketInitializer";

export default function RoomsLayout({ children }: LayoutProps<"/rooms">) {
  return (
    <>
      <SocketInitializer />
      {children}
    </>
  );
}
