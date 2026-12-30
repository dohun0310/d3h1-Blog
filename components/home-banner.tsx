"use client";

import { Calendar } from "@dohun0310/components/calendar";
import { Checkbox } from "@dohun0310/components/checkbox";
import { Slider } from "@dohun0310/components/slider";
import { Switch } from "@dohun0310/components/switch";
import { Toggle } from "@dohun0310/components/toggle";

export interface HomeBannerProps {
  // 가장 최근에 글을 쓴 달에서 글을 쓴 날들
  postDays: { year: number; month: number; days: number[] };
}

export default function HomeBanner({ postDays }: HomeBannerProps) {
  const selected = postDays.days.map((day) => new Date(postDays.year, postDays.month - 1, day));

  return (
    // 장식이므로 inert로 두어 클릭, 키보드 초점, 스크린 리더에서 제외한다.
    <div inert className="relative h-56 lg:h-72 overflow-hidden rounded-xl bg-purple-50 dark:bg-purple-900/40">
      <Switch
        defaultChecked
        className="absolute left-[14%] top-12 lg:left-28 lg:top-16 scale-[2.6] lg:scale-[4] -rotate-12
          data-[state=checked]:bg-purple-400"
      />
      <Checkbox
        defaultChecked
        className="absolute left-[41%] top-8 lg:left-100 lg:top-18 scale-[2.4] lg:scale-[4] rotate-12
          data-[state=checked]:bg-purple-600 data-[state=checked]:border-purple-600
          data-[state=checked]:text-white dark:data-[state=checked]:bg-purple-600"
      />
      <div className="absolute left-[5%] top-31 lg:left-16 lg:top-46 flex gap-1.5 lg:scale-150 origin-left -rotate-6">
        {["월", "화", "수", "목", "금"].map((day, index) => (
          <Toggle
            key={day}
            variant="outline"
            defaultPressed={index < 2}
            className={index < 2 ? "bg-background" : "hidden sm:inline-flex bg-background"}
          >
            {day}
          </Toggle>
        ))}
      </div>
      <Calendar
        mode="multiple"
        selected={selected}
        month={selected[0]}
        // 기본값인 현재 날짜를 쓰면 빌드한 날과 접속한 날이 달라 서버와 브라우저의 결과가 어긋난다.
        today={selected[0]}
        hideNavigation
        className="absolute -right-14 sm:-right-4 -top-3 lg:right-10 lg:-top-6 rotate-10 rounded-2xl border
          border-purple-200 dark:border-purple-800 p-4 lg:p-5 [--cell-size:--spacing(6)] lg:[--cell-size:--spacing(10)]"
        classNames={{ month_caption: "hidden" }}
      />
      <Slider
        defaultValue={[60]}
        className="hidden sm:flex absolute left-[46%] top-40 lg:left-110 lg:top-50 w-24 lg:scale-150 rotate-8
          [&_[data-slot=slider-range]]:bg-purple-400 [&_[data-slot=slider-track]]:bg-purple-200
          dark:[&_[data-slot=slider-track]]:bg-purple-800 [&_[data-slot=slider-thumb]]:border-purple-400"
      />
    </div>
  );
}
