import { api } from "@/shared/api/api";
import type { EventsQuery, EventsResponse } from "../model/api.types";

export const eventsApi = {
    async getAll(params: EventsQuery = {}): Promise<EventsResponse> {
        const { data } = await api.get<EventsResponse>('/events', {
            params
        })

        return data
    }
}
