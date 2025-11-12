import { Thread } from "@/components/assistant-ui/thread";
import { AssistantRuntimeProvider } from "@assistant-ui/react";
import { AssistantChatTransport, useChatRuntime } from "@assistant-ui/react-ai-sdk"

export default function ConsumeAssistant() {
    const runtime = useChatRuntime({
        transport: new AssistantChatTransport({
            api: "/api/chat"
        })
    });

    return <AssistantRuntimeProvider runtime={runtime}>
        <div className="h-full">
            <Thread />
        </div>
    </AssistantRuntimeProvider>
}