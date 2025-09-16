import React from "react";
import Marquee from "react-fast-marquee";

export default function MyMarquee() {
  return (
    <Marquee speed={50} gradient={false} pauseOnHover={true} className="mt-50 md:mb-20">
      {/* Yahan apna content dalo */}
      <img src="/mask-group.png" alt="..." className="mx-8" />
      <img src="/mask-group2.png" alt="..." className="mx-8" />
      <img src="/mask-group1.png" alt="..." className="mx-8" />

      <img src="/mask-group3.png" alt="..." className="mx-8" />
      <img src="/mask-group.png" alt="..." className="mx-8" />

    </Marquee>
  );
}