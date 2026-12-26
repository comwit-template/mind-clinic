import { Suspense } from "react";
import { buildMetadata } from "@/lib/seo";
import { PageBones } from "@/services/app/_components";
import FirstDay from "@/services/app/page/first-day";

export const metadata = buildMetadata({ title: "처음 오는 날", description: "접수부터 귀가까지 첫 방문 절차와 예상 소요 시간을 안내합니다.", path: "/first-day" });

export default function Page() {
  return (
    <Suspense fallback={<PageBones />}>
      <FirstDay />
    </Suspense>
  );
}
