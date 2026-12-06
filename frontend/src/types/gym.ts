export interface Gym {
    "_id": string,
    "access_code": string,
    "address": string,
    "created_at": string,
    "name": string,
    "owner_user_id": string,
    "postcode": string,
    "updated_at": string
}

export interface CreateGym {
    name: string,
    address: string,
    postcode: string,
    access_code: string,
}