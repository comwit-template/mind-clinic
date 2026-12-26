import { Suspense } from "react";
import { buildMetadata } from "@/lib/seo";
import { PageBones } from "@/services/app/_components";
import Doctors from "@/services/app/page/doctors";

export const metadata = buildMetadata({ title: "의료진", description: "의료진별 진료 항목과 요일별 진료 시간을 안내합니다.", path: "/doctors" });

export default function Page() {
  return (
    <Suspense fallback={<PageBones />}>
      <Doctors />
    </Suspense>
  );
}
