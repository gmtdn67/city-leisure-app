export interface EventCategoryDto {
    id: number;
    slug: string;
    name: string;
}

export interface EventVenueDto {
    id: number;
    name: string;
    address: string;
    city: string;
}

export interface EventOwnerDto {
    id: number;
    email: string;
}

export interface EventDto {
  id: number
  title: string
  description: string | null
  startsAt: string | null
  endsAt: string | null
  price: number | null
  ageRating: number | null
  city: string | null
  status: 'draft' | 'published' | 'hidden'
  hiddenReason: string | null
  ownerId: number
  venueId: number | null
  venue: EventVenueDto | null
  categories: EventCategoryDto[]
  owner: EventOwnerDto
  createdAt: string
  updatedAt: string
}

export interface EventsResponse {
  items: EventDto[]
  total: number
  page: number
  pageSize: number
}

export interface EventsQuery {
  dateFrom?: string
  dateTo?: string
  category?: string
  city?: string
  minPrice?: number
  maxPrice?: number
  sortBy?: 'date' | 'price'
  sortOrder?: 'asc' | 'desc'
  page?: number
  pageSize?: number
  search?: string
}