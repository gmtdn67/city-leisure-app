import type { EventDto } from "./api.types"
import type { Event } from "./types"

function formatDate(value: string | null): string {
    if (!value) return 'Дата не указана'

    return new Intl.DateTimeFormat('ru-RU', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    }).format(new Date(value))
} 

function formatTime(value: string | null): string {
    if (!value) return ''

    return Intl.DateTimeFormat('ru-RU', {
        hour: '2-digit',
        minute: '2-digit'
    }).format(new Date(value))
}

export function mapEventToCard(dto: EventDto): Event {
    return {
        id: dto.id,
        title: dto.title,
        description: dto.description ?? '',
        date: formatDate(dto.startsAt),
        time: formatTime(dto.startsAt),
        city: dto.city ?? dto.venue?.city ?? 'Город не указан',
        venue: dto.venue?.name ?? 'Место проведения не указано',
        price: (dto.price ?? 0) / 100,
        ageRating: `${dto.ageRating ?? 0}+`,
        category: dto.categories[0]?.name ?? 'Без категории',
    }
}