"use client";

import { useEffect, useState } from "react";
import { socket } from "@/socket";

export default function Home() {
  const [isConnected, setIsConnected] = useState<boolean>(false);
  const [transport, setTransport] = useState<string>("N/A");

  const [response, setResponse] = useState<string>("-");
  // const res = await fetch("http://localhost:3000/");
  // const text = await res.text();

  useEffect(() => {
    const onConnect = () => {
      setIsConnected(true);
      setTransport(socket.io.engine.transport.name);

      socket.io.engine.on("upgrade", (transport) => {
        setTransport(transport.name);
      });
    };

    const onDisconnect = () => {
      setIsConnected(false);
      setTransport("N/A");
    };

    if (socket.connected) onConnect();

    socket.on("connect", onConnect);
    socket.on("disconnect", onDisconnect);

    return () => {
      socket.off("connect", onConnect);
      socket.off("disconnect", onDisconnect);
    };
  }, []);

  useEffect(() => {
    const onHandshake = (msg: string) => {
      setResponse(msg);
    };
    socket.on("handshake", onHandshake);

    return () => {
      socket.off("handshake", onHandshake);
    };
  }, []);

  return (
    <div>
      <main>
        <div>
          <p>Status: {isConnected ? "connected" : "disconnected"}</p>
          <p>Transport: {transport}</p>
        </div>

        <button
          className="p-2 rounded-lg bg-amber-100 text-black"
          onClick={() => {
            socket.emit("handshake", "Hello from http://localhost:3000/👋");
          }}
        >
          Test Websocket
        </button>
        <div>
          <p>Websocket response: {response}</p>
        </div>
      </main>
    </div>
  );
}
