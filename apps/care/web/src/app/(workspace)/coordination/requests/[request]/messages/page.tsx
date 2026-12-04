import {ConversationDetail} from "../../../../../../features/coordination/conversation-detail";
import {pageRegistry} from "../../../../../../config/navigation";
export const metadata={title:pageRegistry.browserTitle("records.requestMessages")};
export default async function Page({params}:{params:Promise<{request:string}>}){const {request}=await params;return <ConversationDetail key={request} publicId={request} section="messages" />;}
