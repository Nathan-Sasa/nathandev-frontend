import { IMedia } from "../../../shared/models/media.model"
import { ITechnologies } from "../../../shared/models/technologies.model"

export interface IHeroContent {
    bio: bioHero
    media: IMedia[]
    technologies: ITechnologies[]
}

interface bioHero {
    name: string
    lastName: string
    fullName: string
    pseudo: string
    title: string
    status: string
    bio: string
    salutation: string
    avatar: string
}
