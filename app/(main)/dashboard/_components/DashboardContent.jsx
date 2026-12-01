"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { addAvailability, removeAvailability } from "@/actions/dashboard";
import { formatDate, formatTime } from "@/lib/helpers";
import { CATEGORY_LABEL } from "@/lib/data";
import { CalendarDays, Clock, Coins, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";

export default function DashboardContent({ user }) {
  const router = useRouter();
  const [adding, setAdding] = useState(false);
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [loading, setLoading] = useState(false);

  if (!user) {
    return (
      <p className="text-stone-500 text-center py-20">
        Unable to load dashboard data.
      </p>
    );
  }

  const handleAddAvailability = async () => {
    if (!startTime || !endTime) {
      toast.error("Please select both start and end times");
      return;
    }
    setLoading(true);
    try {
      await addAvailability({ startTime, endTime });
      toast.success("Availability added");
      setAdding(false);
      setStartTime("");
      setEndTime("");
      router.refresh();
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleRemove = async (id) => {
    try {
      await removeAvailability(id);
      toast.success("Availability removed");
      router.refresh();
    } catch (err) {
      toast.error(err.message);
    }
  };

  const upcomingBookings = user.bookingsAsInterviewer ?? [];
  const availabilities = user.availabilities ?? [];

  return (
    <div className="flex flex-col gap-8">
      {/* Stats row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="border-white/10">
          <CardContent className="flex items-center gap-4">
            <span className="w-10 h-10 rounded-xl bg-amber-400/10 border border-amber-400/20 flex items-center justify-center">
              <Coins size={18} className="text-amber-400" />
            </span>
            <div>
              <p className="text-2xl font-serif bg-linear-to-br from-amber-300 to-amber-500 bg-clip-text text-transparent">
                {user.creditBalance ?? 0}
              </p>
              <p className="text-xs text-stone-500">Credits earned</p>
            </div>
          </CardContent>
        </Card>

        <Card className="border-white/10">
          <CardContent className="flex items-center gap-4">
            <span className="w-10 h-10 rounded-xl bg-blue-400/10 border border-blue-400/20 flex items-center justify-center">
              <CalendarDays size={18} className="text-blue-400" />
            </span>
            <div>
              <p className="text-2xl font-serif text-stone-200">
                {upcomingBookings.length}
              </p>
              <p className="text-xs text-stone-500">Upcoming sessions</p>
            </div>
          </CardContent>
        </Card>

        <Card className="border-white/10">
          <CardContent className="flex items-center gap-4">
            <span className="w-10 h-10 rounded-xl bg-emerald-400/10 border border-emerald-400/20 flex items-center justify-center">
              <Clock size={18} className="text-emerald-400" />
            </span>
            <div>
              <p className="text-2xl font-serif text-stone-200">
                {availabilities.length}
              </p>
              <p className="text-xs text-stone-500">Available slots</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Profile card */}
      <Card className="border-white/10">
        <CardContent className="flex items-start gap-4">
          <Avatar className="w-14 h-14 border border-white/10 shrink-0">
            <AvatarImage src={user.imageUrl} alt={user.name} />
            <AvatarFallback className="bg-amber-400/10 border border-amber-400/20 text-amber-400 text-lg font-medium">
              {user.name?.[0] ?? "?"}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <p className="text-lg font-medium text-stone-200">{user.name}</p>
            {user.title && user.company && (
              <p className="text-sm text-stone-500">
                {user.title} · {user.company}
              </p>
            )}
            {user.bio && (
              <p className="text-sm text-stone-400 font-light mt-2 leading-relaxed">
                {user.bio}
              </p>
            )}
            {user.categories?.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mt-3">
                {user.categories.map((cat) => (
                  <span
                    key={cat}
                    className="text-xs px-2.5 py-1 rounded-lg border border-amber-400/20 bg-amber-400/5 text-amber-400"
                  >
                    {CATEGORY_LABEL[cat] ?? cat}
                  </span>
                ))}
              </div>
            )}
          </div>
          <Badge
            variant="outline"
            className="shrink-0 border-amber-400/20 text-amber-400"
          >
            {user.creditRate ?? 1} credits / session
          </Badge>
        </CardContent>
      </Card>

      <Separator />

      {/* Availability section */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-serif text-xl text-stone-200">Availability</h2>
          <Button
            variant="outline"
            size="sm"
            className="border-amber-400/20 text-amber-400 hover:bg-amber-400/10"
            onClick={() => setAdding(!adding)}
          >
            <Plus size={14} />
            Add slot
          </Button>
        </div>

        {adding && (
          <Card className="border-amber-400/20 mb-4">
            <CardContent className="flex flex-col sm:flex-row gap-4 items-end">
              <div className="flex flex-col gap-2 flex-1">
                <Label htmlFor="start" className="text-stone-400">
                  Start time
                </Label>
                <Input
                  id="start"
                  type="datetime-local"
                  value={startTime}
                  onChange={(e) => setStartTime(e.target.value)}
                />
              </div>
              <div className="flex flex-col gap-2 flex-1">
                <Label htmlFor="end" className="text-stone-400">
                  End time
                </Label>
                <Input
                  id="end"
                  type="datetime-local"
                  value={endTime}
                  onChange={(e) => setEndTime(e.target.value)}
                />
              </div>
              <Button
                variant="gold"
                disabled={loading}
                onClick={handleAddAvailability}
              >
                {loading ? "Adding…" : "Save"}
              </Button>
            </CardContent>
          </Card>
        )}

        {availabilities.length === 0 ? (
          <p className="text-sm text-stone-600 py-8 text-center">
            No availability set yet. Add a slot to start receiving bookings.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {availabilities.map((slot) => (
              <Card key={slot.id} className="border-white/10 group">
                <CardContent className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-stone-300">
                      {formatDate(slot.startTime)}
                    </p>
                    <p className="text-xs text-stone-500">
                      {formatTime(slot.startTime)} – {formatTime(slot.endTime)}
                    </p>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="opacity-0 group-hover:opacity-100 text-red-400 hover:text-red-300 hover:bg-red-400/10 transition-opacity"
                    onClick={() => handleRemove(slot.id)}
                  >
                    <Trash2 size={14} />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>

      <Separator />

      {/* Upcoming sessions */}
      <div>
        <h2 className="font-serif text-xl text-stone-200 mb-4">
          Upcoming sessions
        </h2>

        {upcomingBookings.length === 0 ? (
          <p className="text-sm text-stone-600 py-8 text-center">
            No upcoming sessions. Your slots will appear here once interviewees
            book you.
          </p>
        ) : (
          <div className="flex flex-col gap-3">
            {upcomingBookings.map((booking) => (
              <Card key={booking.id} className="border-white/10">
                <CardContent className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Avatar className="w-9 h-9 border border-white/10">
                      <AvatarImage
                        src={booking.interviewee.imageUrl}
                        alt={booking.interviewee.name}
                      />
                      <AvatarFallback className="bg-blue-400/10 text-blue-400 text-xs">
                        {booking.interviewee.name?.[0] ?? "?"}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="text-sm text-stone-200">
                        {booking.interviewee.name}
                      </p>
                      <p className="text-xs text-stone-500">
                        {formatDate(booking.startTime)} ·{" "}
                        {formatTime(booking.startTime)} –{" "}
                        {formatTime(booking.endTime)}
                      </p>
                    </div>
                  </div>
                  <Badge
                    variant="outline"
                    className="border-blue-500/20 bg-blue-500/10 text-blue-400"
                  >
                    Scheduled
                  </Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
