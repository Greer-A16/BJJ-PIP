import type { Dayjs } from "dayjs";

export function generateSessionName(
    sessionDate: Dayjs,
    attire: string,
    sessionType: string
): string {
    const totalMinutes =
        sessionDate.hour() * 60 + sessionDate.minute();

    const timeOfDay =
        totalMinutes <= 720
            ? "Morning"
            : totalMinutes <= 1019
              ? "Afternoon"
              : "Evening";

    return `${sessionDate.format("dddd")} ${timeOfDay} ${attire} ${sessionType}`;
}