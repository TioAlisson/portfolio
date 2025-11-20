'use client'

import HeaderActions from "../components/Header/HeaderActions";
import SwiperProject from "./SwiperProject";

export default function Project() {
  return (
    <section>
      <HeaderActions className="fixed top-0 left-0 me-2 flex mt-1" breakpoint={1024} operator="max" />
      <div className="mt-[108px] lg:mt-[128px]">
        <SwiperProject />
      </div>
    </section>
  );
}