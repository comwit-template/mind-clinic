import { Suspense } from "react";
import { buildMetadata } from "@/lib/seo";
import { PageBones } from "@/services/app/_components";
import Doctors from "@/services/app/page/doctors";

export const metadata = buildMetadata({ title: "의료진", description: "누가 어떤 진료를 보는지, 무슨 요일에 있는지 보고 예약하세요.", path: "/doctors" });

export default function Page() {
  return (
    <Suspense fallback={<PageBones />}>
      <Doctors />
    </Suspense>
  );
}
