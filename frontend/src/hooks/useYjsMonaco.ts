import { useCallback, useEffect, useRef, useState } from "react";
import * as Y from "yjs";
import { WebsocketProvider } from "y-websocket";
import { MonacoBinding } from "y-monaco";
import type { editor as MonacoEditorType } from "monaco-editor";
import type { Participant } from "../types.js";

interface UseYjsMonacoProps {
  roomId: string | null;
  editor: MonacoEditorType.IStandaloneCodeEditor | null;
  currentUser: Participant | null;
}

export function useYjsMonaco({
  roomId,
  editor,
  currentUser,
}: UseYjsMonacoProps) {
  const [isSynced, setIsSynced] = useState<boolean>(false);
  const [providerStatus, setProviderStatus] = useState<
    "connecting" | "connected" | "disconnected"
  >("disconnected");

  const docRef = useRef<Y.Doc | null>(null);
  const providerRef = useRef<WebsocketProvider | null>(null);
  const bindingRef = useRef<MonacoBinding | null>(null);

  useEffect(() => {
    if (!roomId || !editor) {
      return;
    }

    const doc = new Y.Doc();
    docRef.current = doc;

    const protocol =
      window.location.protocol === "https:" ? "wss:" : "ws:";
    const serverUrl = `${protocol}//${window.location.host}/yws`;

    const provider = new WebsocketProvider(serverUrl, roomId, doc, {
      connect: true,
      maxBackoffTime: 5000,
    });
    providerRef.current = provider;

    provider.on("status", (event: { status: "connecting" | "connected" | "disconnected" }) => {
      setProviderStatus(event.status);
    });

    provider.on("sync", (synced: boolean) => {
      setIsSynced(synced);
    });

    const model = editor.getModel();
    if (model) {
      const yText = doc.getText("monaco");
      const binding = new MonacoBinding(
        yText,
        model,
        new Set([editor]),
        provider.awareness,
      );
      bindingRef.current = binding;
    }

    return () => {
      if (bindingRef.current) {
        bindingRef.current.destroy();
        bindingRef.current = null;
      }
      if (providerRef.current) {
        providerRef.current.destroy();
        providerRef.current = null;
      }
      if (docRef.current) {
        docRef.current.destroy();
        docRef.current = null;
      }
      setIsSynced(false);
      setProviderStatus("disconnected");
    };
  }, [roomId, editor]);

  useEffect(() => {
    if (providerRef.current && currentUser) {
      providerRef.current.awareness.setLocalStateField("user", {
        name: currentUser.username,
        color: currentUser.color,
        colorLight: `${currentUser.color}33`,
      });
    }
  }, [currentUser]);

  const getDoc = useCallback(() => docRef.current, []);

  return {
    isSynced,
    providerStatus,
    getDoc,
  };
}