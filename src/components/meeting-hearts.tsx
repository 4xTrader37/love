"use client";

import { Heart } from "lucide-react";

export function MeetingHearts() {
  return (
    <div className="relative w-48 h-48 flex items-center justify-center">
      <div className="absolute animate-meet-left">
        <Heart className="w-16 h-16 text-primary fill-primary" />
      </div>
      <div className="absolute animate-meet-right">
        <Heart className="w-16 h-16 text-primary fill-primary" />
      </div>
    </div>
  );
}
