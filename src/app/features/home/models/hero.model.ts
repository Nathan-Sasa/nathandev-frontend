import { IMedia } from "../../../shared/models/media.model"
import { ITools } from "../../../shared/models/tools.model"

export interface IHeroContent {
    avatar: string
    description: string
    status: string
    firstName: string
    fullName: string
    lastName: string
    pseudo: string
    title: string
    salutation: string
    media: IMedia[]
    tools: ITools[]
}