import { StoryDetail } from "@/components/StoryDetail";

export default function Page({
                                 params,
                             }: {
    params: { id: string };
}) {
    return <StoryDetail id={params.id} />;
}
