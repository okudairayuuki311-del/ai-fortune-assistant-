import { handleCalendarRequest } from "@/lib/calendar-handler";

export async function POST(request: Request) {
  return handleCalendarRequest(request, "monthly");
}
