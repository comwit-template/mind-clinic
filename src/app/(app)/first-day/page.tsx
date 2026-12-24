import { Suspense } from "react";
import { buildMetadata } from "@/lib/seo";
import { PageBones } from "@/services/app/_components";
import FirstDay from "@/services/app/page/first-day";

export const metadata = buildMetadata({ title: "처음 오는 날", description: "문을 열고 나갈 때까지 무엇이 기다리는지 차례로 보세요.", path: "/first-day" });

export default function Page() {
  return (
    <Suspense fallback={<PageBones />}>
      <FirstDay />
    </Suspense>
  );
}
