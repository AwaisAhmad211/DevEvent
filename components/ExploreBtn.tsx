'use client';

import Image from "next/image";

const ExploreBtn = () => {
  return (
      <button className="text-center mt-7 mx-auto " id="explore-btn" type="button" onClick={() => console.log("Explore Button")}>
      <a href="#event" className="mx-3">
      Explore Events</a>
      <Image src="/icons/arrow-down.svg" alt="Explore Icon" width={24} height={24} />
      </button>
  )
}

export default ExploreBtn
